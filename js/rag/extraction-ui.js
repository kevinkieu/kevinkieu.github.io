/* ==========================================================================
   Jarvis AI - Semi-automatic Knowledge Graph extraction suggestion (Wave 2B)
   Hiện thẻ gợi ý khi phiên dài (chỉ hiện gợi ý, KHÔNG gọi LLM/ghi dữ liệu).
   Người dùng bấm "Xem trước & lưu" → gọi pipeline trích xuất thủ công (xem
   trước, chưa lưu) → duyệt facts/entities trong modal → bấm Lưu mới ghi vào
   Memory Tiers / Knowledge Graph (IndexedDB v10). Tôn trọng flag
   jarvis_memory_tiers_enabled; secret filter + confidence >= 0.5 nằm ở
   parseExtractionJSON (memory-graph.js) và được kiểm lại khi lưu.
   ========================================================================== */
(function () {
  'use strict';

  const STATE_KEY = 'jarvis_kg_suggest_state';
  const DEFAULT_MIN_MESSAGES = 12;
  const DEFAULT_MIN_MODEL = 4;
  const RESHOW_STEP = 20;

  const ls = () => {
    try {
      return window.ls || localStorage;
    } catch (_) {
      return null;
    }
  };

  function tierEnabled() {
    const s = ls();
    if (!s) return true;
    return s.getItem('jarvis_memory_tiers_enabled') !== 'false';
  }

  function escapeHtml(str) {
    if (typeof window.escapeHtml === 'function') return window.escapeHtml(str);
    return String(str == null ? '' : str).replace(
      /[&<>"']/g,
      m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]
    );
  }

  function toast(msg, type) {
    if (typeof window.showToast === 'function') window.showToast(msg, type || 'info');
  }

  function validMessages(history) {
    const list = Array.isArray(history) ? history : [];
    return list.filter(
      m =>
        m &&
        (m.role === 'user' || m.role === 'model') &&
        String(m.text || m.content || '').trim().length > 0
    );
  }

  function countMessages(history) {
    return validMessages(history).length;
  }

  function isLongSession(history, opts) {
    const o = opts || {};
    const minMessages = Number.isFinite(o.minMessages) ? o.minMessages : DEFAULT_MIN_MESSAGES;
    const minModel = Number.isFinite(o.minModel) ? o.minModel : DEFAULT_MIN_MODEL;
    const msgs = validMessages(history);
    if (msgs.length < minMessages) return false;
    let modelCount = 0;
    for (const m of msgs) if (m.role === 'model') modelCount++;
    return modelCount >= minModel;
  }

  function readState() {
    const s = ls();
    if (!s) return {};
    try {
      const raw = JSON.parse(s.getItem(STATE_KEY) || '{}');
      return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    } catch (_) {
      return {};
    }
  }

  function writeState(state) {
    const s = ls();
    if (!s) return;
    try {
      s.setItem(STATE_KEY, JSON.stringify(state || {}));
    } catch (_) {}
  }

  function getSessionState(sessionId) {
    const all = readState();
    const st = all[String(sessionId || '')];
    return st && typeof st === 'object' ? st : {};
  }

  function setSessionState(sessionId, patch) {
    const key = String(sessionId || '');
    if (!key) return;
    const all = readState();
    const prev = all[key] && typeof all[key] === 'object' ? all[key] : {};
    all[key] = Object.assign({}, prev, patch || {});
    writeState(all);
  }

  function shouldSuggestExtraction(history, opts) {
    const o = opts || {};
    if (!tierEnabled()) return false;
    const sessionId = String(
      o.sessionId || (typeof window !== 'undefined' && window.activeId) || ''
    );
    if (
      typeof window !== 'undefined' &&
      o.sessionId &&
      window.activeId &&
      o.sessionId !== window.activeId
    ) {
      return false;
    }
    if (!isLongSession(history, o)) return false;
    if (o.force) return true;
    const total = countMessages(history);
    const st = getSessionState(sessionId);
    if (Number.isFinite(st.approvedAtCount) && total < st.approvedAtCount + RESHOW_STEP)
      return false;
    if (Number.isFinite(st.dismissedAtCount) && total < st.dismissedAtCount + RESHOW_STEP)
      return false;
    if (st.shownAtCount === total) return false;
    return true;
  }

  function entitiesFromPlan(plan) {
    const facts = plan && Array.isArray(plan.facts) ? plan.facts : [];
    const seen = new Set();
    const out = [];
    for (const f of facts) {
      for (const name of [f && f.subject, f && f.object]) {
        const n = String(name || '').trim();
        if (!n) continue;
        const key = n.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(n);
        if (out.length >= 30) return out;
      }
    }
    return out;
  }

  function removeCard(card) {
    try {
      if (card && card.parentNode) card.parentNode.removeChild(card);
      else {
        const el = document.getElementById('kg-extract-suggestion');
        if (el) el.remove();
      }
    } catch (_) {}
  }

  function currentCount() {
    return countMessages(
      typeof window !== 'undefined' && Array.isArray(window.chatHistory) ? window.chatHistory : []
    );
  }

  function buildSuggestionCard(sessionId, total, history) {
    const card = document.createElement('div');
    card.id = 'kg-extract-suggestion';
    card.className = 'kg-extract-suggestion';
    card.dataset.sessionId = String(sessionId || '');

    const text = document.createElement('div');
    text.className = 'kg-suggestion-text';
    text.textContent = `🧠 Phiên này đã khá dài (${total} tin). Trích xuất trí nhớ & đồ thị tri thức?`;

    const actions = document.createElement('div');
    actions.className = 'kg-suggestion-actions';
    const previewBtn = document.createElement('button');
    previewBtn.type = 'button';
    previewBtn.className = 'btn primary kg-suggestion-preview';
    previewBtn.textContent = '👁️ Xem trước & lưu';
    const laterBtn = document.createElement('button');
    laterBtn.type = 'button';
    laterBtn.className = 'btn kg-suggestion-dismiss';
    laterBtn.textContent = 'Để sau';

    laterBtn.addEventListener('click', () => {
      const cnt = currentCount() || total;
      setSessionState(sessionId, { dismissedAtCount: cnt, dismissedAt: Date.now() });
      removeCard(card);
    });
    previewBtn.addEventListener('click', () => {
      handlePreviewClick(card, sessionId, previewBtn, history);
    });
    actions.append(previewBtn, laterBtn);
    card.append(text, actions);
    return card;
  }

  async function handlePreviewClick(card, sessionId, btn, history) {
    if (btn && btn.disabled) return;
    if (!tierEnabled()) {
      toast('Trí nhớ dài hạn đang tắt. Bật lại để trích xuất.', 'warning');
      removeCard(card);
      return;
    }
    const oldText = btn ? btn.textContent : '';
    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳ Đang phân tích...';
    }
    try {
      if (!window.JarvisRAG && typeof window.ensureModule === 'function') {
        await window.ensureModule('rag');
      }
      const R = window.JarvisRAG;
      if (!R || typeof R.extractPreviewFromSession !== 'function') {
        toast('Chưa tải được module trí nhớ — thử lại sau.', 'danger');
        return;
      }
      const plan = await R.extractPreviewFromSession(sessionId);
      if (!plan) return;
      openPreviewModal(plan, { card, sessionId, history });
    } catch (e) {
      toast('Lỗi xem trước trích xuất: ' + (e && e.message ? e.message : e), 'danger');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = oldText || '👁️ Xem trước & lưu';
      }
    }
  }

  function openPreviewModal(plan, ctx) {
    if (typeof document === 'undefined' || !plan) return null;
    const context = ctx || {};
    const sessionId = context.sessionId || plan.sessionId || '';
    const facts = Array.isArray(plan.facts) ? plan.facts : [];
    const entities = entitiesFromPlan(plan);
    const topics = Array.isArray(plan.topics) ? plan.topics : [];

    // Dọn modal cũ nếu có
    for (const id of ['kg-extract-preview-modal', 'kg-extract-preview-backdrop']) {
      const old = document.getElementById(id);
      if (old) old.remove();
    }

    const backdrop = document.createElement('div');
    backdrop.id = 'kg-extract-preview-backdrop';
    backdrop.className = 'kg-preview-backdrop';

    const modal = document.createElement('div');
    modal.id = 'kg-extract-preview-modal';
    modal.className = 'modal-box kg-preview-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Xem trước trích xuất trí nhớ');

    let onKey = null;
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      modal.remove();
      backdrop.remove();
      if (onKey) document.removeEventListener('keydown', onKey);
    };
    const cancel = () => {
      const cnt = currentCount();
      if (sessionId) {
        setSessionState(sessionId, { dismissedAtCount: cnt, dismissedAt: Date.now() });
      }
      if (context.card) removeCard(context.card);
      close();
    };

    const header = document.createElement('div');
    header.className = 'modal-header';
    const title = document.createElement('h3');
    title.textContent = '🧠 Xem trước trích xuất trí nhớ';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'close-btn icon-btn';
    closeBtn.setAttribute('aria-label', 'Đóng xem trước');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', cancel);
    header.append(title, closeBtn);

    const body = document.createElement('div');
    body.className = 'modal-scroll-body kg-preview-body';

    if (plan.summary) {
      const sec = document.createElement('div');
      sec.className = 'kg-preview-section';
      const label = document.createElement('div');
      label.className = 'kg-preview-label';
      label.textContent = 'Tóm tắt phiên';
      const val = document.createElement('div');
      val.className = 'kg-preview-summary';
      val.textContent = plan.summary;
      sec.append(label, val);
      body.appendChild(sec);
    }

    if (topics.length) {
      const sec = document.createElement('div');
      sec.className = 'kg-preview-section';
      const label = document.createElement('div');
      label.className = 'kg-preview-label';
      label.textContent = `Chủ đề (${topics.length})`;
      const wrap = document.createElement('div');
      wrap.className = 'kg-preview-topics';
      topics.slice(0, 12).forEach(t => {
        const span = document.createElement('span');
        span.className = 'kg-preview-topic';
        span.textContent = String(t);
        wrap.appendChild(span);
      });
      sec.append(label, wrap);
      body.appendChild(sec);
    }

    const entSec = document.createElement('div');
    entSec.className = 'kg-preview-section';
    const entLabel = document.createElement('div');
    entLabel.className = 'kg-preview-label';
    entLabel.textContent = `Thực thể (${entities.length})`;
    const entList = document.createElement('div');
    entList.className = 'kg-preview-entities';
    if (entities.length) {
      entities.forEach(name => {
        const span = document.createElement('span');
        span.className = 'kg-preview-entity';
        span.textContent = name;
        entList.appendChild(span);
      });
    } else {
      const muted = document.createElement('div');
      muted.className = 'kg-preview-muted';
      muted.textContent = 'Không có thực thể nào.';
      entList.appendChild(muted);
    }
    entSec.append(entLabel, entList);
    body.appendChild(entSec);

    const factSec = document.createElement('div');
    factSec.className = 'kg-preview-section';
    const factLabel = document.createElement('div');
    factLabel.className = 'kg-preview-label';
    factLabel.textContent = `Sự kiện / Facts (${facts.length})`;
    const factList = document.createElement('div');
    factList.className = 'kg-preview-facts';
    if (facts.length) {
      facts.forEach((f, idx) => {
        const row = document.createElement('label');
        row.className = 'kg-preview-fact';
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.className = 'kg-fact-check';
        check.checked = true;
        check.dataset.factIndex = String(idx);
        const info = document.createElement('div');
        info.className = 'kg-preview-fact-info';
        const main = document.createElement('div');
        main.className = 'kg-preview-fact-text';
        main.textContent = String(f.fact || '');
        const meta = document.createElement('div');
        meta.className = 'kg-preview-fact-meta';
        const conf = Math.round(
          (Number.isFinite(Number(f.confidence)) ? Number(f.confidence) : 0) * 100
        );
        meta.textContent = `${f.subject || ''} → ${f.object || ''} · ${f.relation || ''} · ${conf}%`;
        info.append(main, meta);
        row.append(check, info);
        factList.appendChild(row);
      });
    } else {
      const muted = document.createElement('div');
      muted.className = 'kg-preview-muted';
      muted.textContent = 'Không có sự kiện durable nào vượt ngưỡng tin cậy 0.5.';
      factList.appendChild(muted);
    }
    factSec.append(factLabel, factList);
    body.appendChild(factSec);

    const footer = document.createElement('div');
    footer.className = 'kg-preview-footer';
    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'btn kg-preview-cancel';
    cancelBtn.textContent = 'Huỷ';
    cancelBtn.addEventListener('click', cancel);
    const saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.className = 'btn primary kg-preview-save';
    const updateSaveLabel = () => {
      const count = modal.querySelectorAll('.kg-fact-check:checked').length;
      saveBtn.textContent = `💾 Lưu vào Trí nhớ (${count} sự kiện)`;
    };
    saveBtn.textContent = `💾 Lưu vào Trí nhớ (${facts.length} sự kiện)`;
    factList.addEventListener('change', updateSaveLabel);
    saveBtn.addEventListener('click', async () => {
      if (saveBtn.disabled) return;
      if (!tierEnabled()) {
        toast('Trí nhớ dài hạn đang tắt. Bật lại để lưu.', 'warning');
        return;
      }
      const R = window.JarvisRAG;
      if (!R || typeof R.saveExtractionPlan !== 'function') {
        toast('Chưa tải được module trí nhớ — chưa lưu được.', 'danger');
        return;
      }
      const selected = Array.from(modal.querySelectorAll('.kg-fact-check:checked')).map(el =>
        Number(el.dataset.factIndex)
      );
      saveBtn.disabled = true;
      const oldLabel = saveBtn.textContent;
      saveBtn.textContent = '⏳ Đang lưu...';
      try {
        const res = await R.saveExtractionPlan(plan, { selectedFactIndexes: selected });
        if (res && res.episodes > 0) {
          const cnt = currentCount();
          if (sessionId) {
            setSessionState(sessionId, { approvedAtCount: cnt, approvedAt: Date.now() });
          }
          if (context.card) removeCard(context.card);
          close();
          return;
        }
        saveBtn.disabled = false;
        saveBtn.textContent = oldLabel;
      } catch (e) {
        toast('Lỗi lưu trích xuất: ' + (e && e.message ? e.message : e), 'danger');
        saveBtn.disabled = false;
        saveBtn.textContent = oldLabel;
      }
    });
    footer.append(cancelBtn, saveBtn);
    modal.append(header, body, footer);

    onKey = ev => {
      if (ev.key === 'Escape') cancel();
    };
    document.addEventListener('keydown', onKey);
    backdrop.addEventListener('click', cancel);
    document.body.append(backdrop, modal);
    try {
      saveBtn.focus();
    } catch (_) {}
    return modal;
  }

  function maybeSuggest(opts) {
    if (typeof document === 'undefined') return null;
    const o = opts || {};
    const history = Array.isArray(o.history)
      ? o.history
      : typeof window !== 'undefined' && Array.isArray(window.chatHistory)
        ? window.chatHistory
        : [];
    const sessionId = String(
      o.sessionId || (typeof window !== 'undefined' && window.activeId) || ''
    );
    if (!shouldSuggestExtraction(history, Object.assign({}, o, { sessionId }))) return null;
    const existing = document.getElementById('kg-extract-suggestion');
    if (existing) return existing;
    const total = countMessages(history);
    const card = buildSuggestionCard(sessionId, total, history);
    const host =
      document.getElementById('chat-container') ||
      (typeof window !== 'undefined' && window.DOM && window.DOM.chat);
    if (!host) return null;
    const sentinel = host.querySelector('.virtual-scroll-sentinel');
    if (sentinel && sentinel.parentNode === host) host.insertBefore(card, sentinel);
    else host.appendChild(card);
    setSessionState(sessionId, { shownAtCount: total, shownAt: Date.now() });
    return card;
  }

  const api = {
    STATE_KEY,
    DEFAULT_MIN_MESSAGES,
    tierEnabled,
    isLongSession,
    shouldSuggestExtraction,
    entitiesFromPlan,
    maybeSuggest,
    openPreviewModal,
    // export escapeHtml để tránh lint unused (và tiện cho chỗ khác nếu cần)
    escapeHtml,
  };

  if (typeof window !== 'undefined') {
    window.JarvisExtractionSuggestion = api;
    window.maybeSuggestKgExtraction = maybeSuggest;
  }
})();
