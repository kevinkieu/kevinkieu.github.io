/* ==========================================================================
   Jarvis AI - Fact-Check Pipeline (Phase 3)
   Pure logic (prompt builders, parsers, aggregation) + orchestration UI.
   ========================================================================== */

const VERDICTS = ['supported', 'contradicted', 'unverified'];

function _escapeHtml(str) {
  if (typeof window !== 'undefined' && typeof window.escapeHtml === 'function')
    return window.escapeHtml(str);
  return String(str == null ? '' : str).replace(
    /[&<>"']/g,
    m =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[m]
  );
}

function _stripFence(text) {
  return String(text == null ? '' : text)
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
}

function _extractJson(text) {
  const t = _stripFence(text);
  const start = t.indexOf('{');
  const end = t.lastIndexOf('}');
  if (start >= 0 && end > start) return t.slice(start, end + 1);
  return t;
}

export function buildClaimExtractionPrompt(answer) {
  const a = String(answer == null ? '' : answer).slice(0, 8000);
  return (
    'You are a fact-checker. Extract up to 5 distinct, verifiable factual claims ' +
    'from the answer below. Each claim should be a single concise sentence. ' +
    'Return ONLY valid JSON, no markdown, no explanation: {"claims":["..."]}. ' +
    'If there are no verifiable factual claims, return {"claims":[]}. ' +
    'Answer:\n' +
    a
  );
}

export function parseClaimsJSON(raw) {
  if (raw == null) return [];
  let text = _extractJson(raw);
  let obj;
  try {
    obj = JSON.parse(text);
  } catch (_) {
    return [];
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return [];
  let arr = [];
  if (Array.isArray(obj.claims)) arr = obj.claims;
  else if (Array.isArray(obj.statements)) arr = obj.statements;
  else if (Array.isArray(obj)) arr = obj;
  const out = [];
  const seen = new Set();
  for (const c of arr) {
    let s = '';
    if (typeof c === 'string') s = c.trim();
    else if (c && typeof c === 'object') {
      s = String(c.claim || c.text || c.statement || c.fact || '').trim();
    }
    if (!s) continue;
    const key = s.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(s);
    if (out.length >= 5) break;
  }
  return out;
}

export function buildVerdictPrompt(items) {
  const list = Array.isArray(items) ? items : [];
  const body = list
    .map((it, idx) => {
      const claim = String((it && it.claim) || '').trim();
      const snippets = String((it && it.snippets) || '').trim() || '(no search results)';
      return `Claim ${idx + 1}: ${claim}\nSearch snippets:\n${snippets}`;
    })
    .join('\n\n---\n\n');
  return (
    'You are a fact-checker. For each claim, judge whether the search snippets ' +
    'support, contradict, or leave it unverified. Return ONLY valid JSON, no ' +
    'markdown, no explanation: {"results":[{"claim":"...","verdict":"supported|contradicted|unverified","sources":[{"title":"...","url":"..."}]}]}. ' +
    'Use only source links found in the snippets. If a snippet has no link, omit sources for that claim.\n\n' +
    body
  );
}

function _normalizeVerdict(v) {
  const s = String(v == null ? '' : v)
    .toLowerCase()
    .trim();
  if (VERDICTS.indexOf(s) >= 0) return s;
  if (s.indexOf('support') >= 0) return 'supported';
  if (s.indexOf('contradict') >= 0 || s.indexOf('refute') >= 0 || s.indexOf('false') >= 0)
    return 'contradicted';
  return 'unverified';
}

export function parseVerdictsJSON(raw) {
  if (raw == null) return [];
  let text = _extractJson(raw);
  let obj;
  try {
    obj = JSON.parse(text);
  } catch (_) {
    return [];
  }
  if (!obj || typeof obj !== 'object') return [];
  let arr = [];
  if (Array.isArray(obj.results)) arr = obj.results;
  else if (Array.isArray(obj.verdicts)) arr = obj.verdicts;
  else if (Array.isArray(obj.claims)) arr = obj.claims;
  else if (Array.isArray(obj)) arr = obj;
  const out = [];
  for (const v of arr) {
    if (!v || typeof v !== 'object') continue;
    const claim = String(v.claim || v.statement || v.text || v.fact || '').trim();
    if (!claim) continue;
    const verdict = _normalizeVerdict(v.verdict || v.status || v.result);
    const sources = [];
    const srcArr = Array.isArray(v.sources) ? v.sources : [];
    for (const s of srcArr) {
      if (typeof s === 'string') {
        const u = s.trim();
        if (u) sources.push({ title: '', url: u });
      } else if (s && typeof s === 'object') {
        const url = String(s.url || s.link || s.href || '').trim();
        const title = String(s.title || s.name || '').trim();
        if (url) sources.push({ title, url });
      }
    }
    out.push({ claim, verdict, sources });
  }
  return out;
}

export function aggregateVerdicts(verdicts) {
  const list = Array.isArray(verdicts) ? verdicts : [];
  let supported = 0;
  let contradicted = 0;
  let unverified = 0;
  for (const v of list) {
    if (v && v.verdict === 'supported') supported++;
    else if (v && v.verdict === 'contradicted') contradicted++;
    else unverified++;
  }
  const total = list.length;
  let badge = 'none';
  if (total > 0) {
    if (contradicted > 0) badge = 'warning';
    else if (supported === total) badge = 'ok';
    else badge = 'mixed';
  }
  return { supported, contradicted, unverified, total, badge };
}

/**
 * Chuẩn hoá dữ liệu fact-check trước khi lưu/sync/khôi phục.
 * Tin nhắn cũ không có factCheck -> null (không đổi gì). Dữ liệu hỏng/sai
 * shape cũng trả null để không vẽ badge rác; nguồn chỉ nhận link http(s).
 */
export function normalizeFactCheck(fc) {
  if (!fc || typeof fc !== 'object') return null;
  const rawVerdicts = Array.isArray(fc.verdicts) ? fc.verdicts : [];
  const verdicts = [];
  for (const v of rawVerdicts) {
    if (!v || typeof v !== 'object') continue;
    const claim = String(v.claim || '').trim();
    if (!claim) continue;
    const rawVerdict = String(v.verdict || '')
      .toLowerCase()
      .trim();
    const verdict = VERDICTS.indexOf(rawVerdict) >= 0 ? rawVerdict : 'unverified';
    const sources = [];
    const srcArr = Array.isArray(v.sources) ? v.sources : [];
    for (const s of srcArr) {
      const url = String(
        typeof s === 'string' ? s : s && typeof s === 'object' ? s.url || s.link || '' : ''
      ).trim();
      if (!url || !/^https?:\/\//i.test(url)) continue;
      const title = s && typeof s === 'object' ? String(s.title || s.name || '') : '';
      sources.push({ title, url });
      if (sources.length >= 8) break;
    }
    verdicts.push({ claim: claim.slice(0, 1000), verdict, sources });
    if (verdicts.length >= 20) break;
  }
  if (!verdicts.length) return null;
  const claims = Array.isArray(fc.claims)
    ? fc.claims
        .filter(c => typeof c === 'string' && c.trim())
        .map(c => c.trim().slice(0, 1000))
        .slice(0, 20)
    : verdicts.map(v => v.claim);
  return {
    claims: claims.length ? claims : verdicts.map(v => v.claim),
    verdicts,
    agg: aggregateVerdicts(verdicts),
    checkedAt: Number(fc.checkedAt) || 0,
  };
}

// ---------- ORCHESTRATION (browser only) ----------

function getActiveApiKey() {
  if (typeof window === 'undefined') return '';
  if (window.apiKeys && Array.isArray(window.apiKeys) && window.apiKeys.length) {
    for (const k of window.apiKeys) {
      if (typeof k === 'string' && k.trim()) return k.trim();
    }
  }
  const ls =
    (typeof window !== 'undefined' && window.ls) ||
    (typeof localStorage !== 'undefined' ? localStorage : null);
  if (!ls) return '';
  for (let i = 1; i <= 10; i++) {
    let k = (
      ls.getItem(`jarvis_api_${i}`) ||
      ls.getItem(`huanmu_api_${i}`) ||
      ls.getItem(`javiss_api_${i}`) ||
      ''
    ).trim();
    if (k) {
      if (
        typeof window.deobfuscateKey === 'function' &&
        (k.startsWith('JVENC_') || k.startsWith('ENC_'))
      ) {
        k = window.deobfuscateKey(k);
      }
      return k;
    }
  }
  return '';
}

async function ensureGoogle() {
  if (typeof window === 'undefined') return null;
  if (typeof window.ensureGoogleGenAI === 'function') {
    try {
      await window.ensureGoogleGenAI();
    } catch (_) {}
  }
  return window.GoogleGenAI || null;
}

async function callModel(prompt) {
  const GoogleGenAI = await ensureGoogle();
  if (!GoogleGenAI) throw new Error('Chưa tải được Google GenAI.');
  const key = getActiveApiKey();
  if (!key) throw new Error('Chưa có API key Gemini.');
  const ai = new GoogleGenAI({ apiKey: key });
  const models =
    window.AUX_FALLBACK_MODELS &&
    Array.isArray(window.AUX_FALLBACK_MODELS) &&
    window.AUX_FALLBACK_MODELS.length
      ? window.AUX_FALLBACK_MODELS.slice()
      : [window.FLASH_LITE_MODEL || 'gemini-3.5-flash-lite'];
  const tryCall = async cfg => {
    let raw = '';
    for (const m of models) {
      try {
        const res = await ai.models.generateContent({
          model: m,
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          config: cfg,
        });
        raw = res && res.text ? res.text : '';
        if (raw) break;
      } catch (_) {
        // try next model
      }
    }
    return raw;
  };
  let raw = '';
  try {
    raw = await tryCall({
      maxOutputTokens: 2048,
      thinkingConfig: { thinkingLevel: 'minimal' },
      safetySettings: (window.SAFETY && window.SAFETY) || [],
    });
  } catch (_) {}
  if (!raw) {
    raw = await tryCall({
      maxOutputTokens: 2048,
      safetySettings: (window.SAFETY && window.SAFETY) || [],
    });
  }
  if (!raw) throw new Error('Model không trả về kết quả.');
  return raw;
}

function verdictLabel(v) {
  if (v === 'supported') return '✅ Hỗ trợ';
  if (v === 'contradicted') return '⚠️ Mâu thuẫn';
  return '❓ Chưa xác minh';
}

function renderPanel(panel, fc) {
  if (!panel) return;
  const normalized = normalizeFactCheck(fc);
  if (!normalized) return;
  const { verdicts, agg } = normalized;
  const summary =
    `✅ Kiểm chứng: ${agg.supported}/${agg.total} hỗ trợ` +
    (agg.contradicted ? ` · ⚠️ ${agg.contradicted} mâu thuẫn` : '') +
    (agg.unverified ? ` · ❓ ${agg.unverified} chưa xác minh` : '');
  const details = (verdicts || [])
    .map(v => {
      const color =
        v.verdict === 'supported'
          ? '#10b981'
          : v.verdict === 'contradicted'
            ? '#ef4444'
            : '#9ca3af';
      const srcs = (v.sources || [])
        .map(s => {
          const url = _escapeHtml(s.url || '');
          const title = _escapeHtml(s.title || s.url || '');
          if (!s.url) return '';
          return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline;">${title}</a>`;
        })
        .filter(Boolean)
        .join(' · ');
      return `<li style="margin:6px 0;">
        <div style="font-weight:600;font-size:0.78rem;color:${color};">${verdictLabel(v.verdict)}</div>
        <div style="font-size:0.8rem;margin:2px 0;">${_escapeHtml(v.claim)}</div>
        ${srcs ? `<div style="font-size:0.72rem;color:var(--text-muted);">${srcs}</div>` : ''}
      </li>`;
    })
    .join('');
  panel.innerHTML = `
    <div style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:8px;background:var(--bg-card);">
      <button type="button" class="fact-check-toggle" aria-expanded="false" style="background:none;border:none;cursor:pointer;font-size:0.8rem;font-weight:600;color:var(--primary);padding:0;text-align:left;">${_escapeHtml(summary)} (bấm để xem chi tiết)</button>
      <div class="fact-check-details" style="display:none;margin-top:6px;">
        <ul style="margin:0;padding-left:16px;">${details}</ul>
      </div>
    </div>
  `;
  const btn = panel.querySelector('.fact-check-toggle');
  const det = panel.querySelector('.fact-check-details');
  if (btn && det) {
    btn.addEventListener('click', () => {
      const open = det.style.display === 'none';
      det.style.display = open ? 'block' : 'none';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
}

/**
 * Gắn kết quả fact-check vào tin nhắn và lưu phiên xuống storage hiện có
 * (session JSON trong IndexedDB + SQLite song song + fast-boot snapshot).
 * Không đổi schema; tin nhắn cũ không có factCheck giữ nguyên.
 */
export async function saveFactCheckResult(index, msg, record) {
  if (!msg) return false;
  const normalized = normalizeFactCheck(record);
  if (!normalized) return false;
  msg.factCheck = normalized;
  if (typeof window === 'undefined') return false;
  const sessions = Array.isArray(window.sessions) ? window.sessions : [];
  const activeId = window.activeId;
  const session =
    sessions.find(s => s && s.id === activeId) ||
    sessions.find(s => s && Array.isArray(s.his) && s.his[index] === msg);
  if (!session) return false;
  if (!Array.isArray(session.his)) session.his = [];
  if (session.his[index] && session.his[index] !== msg) {
    session.his[index].factCheck = normalized;
  } else {
    session.his[index] = msg;
  }
  if (typeof window.saveToDB !== 'function') return false;
  try {
    await window.saveToDB(session);
  } catch (e) {
    console.warn('[FactCheck] Không lưu được kết quả kiểm chứng:', e);
    return false;
  }
  return true;
}

export async function factCheckMsg(index) {
  const ls =
    (typeof window !== 'undefined' && window.ls) ||
    (typeof localStorage !== 'undefined' ? localStorage : null);
  if (ls && ls.getItem('jarvis_fact_check_enabled') === 'false') {
    if (typeof window.showToast === 'function')
      window.showToast('Đã tắt kiểm chứng trong Cài đặt.', 'warning');
    return;
  }
  const history = (typeof window !== 'undefined' && window.chatHistory) || [];
  const msg = history[index];
  if (!msg || msg.role !== 'model') {
    if (typeof window.showToast === 'function')
      window.showToast('Chỉ kiểm chứng câu trả lời của Jarvis.', 'warning');
    return;
  }
  const answer = String(msg.text || '').trim();
  if (!answer) {
    if (typeof window.showToast === 'function') window.showToast('Tin nhắn trống.', 'warning');
    return;
  }

  const container =
    typeof document !== 'undefined'
      ? document.querySelector(`.message-container[data-index="${index}"]`)
      : null;
  let panel = container ? container.querySelector('.fact-check-panel') : null;
  if (!panel && container) {
    panel = document.createElement('div');
    panel.className = 'fact-check-panel';
    container.appendChild(panel);
  }
  if (panel)
    panel.innerHTML =
      '<div style="font-size:0.8rem;color:var(--text-muted);">⏳ Đang kiểm chứng...</div>';

  if (typeof window.showToast === 'function') window.showToast('Đang kiểm chứng...', 'info');

  try {
    const claims = parseClaimsJSON(await callModel(buildClaimExtractionPrompt(answer)));
    if (!claims.length) {
      if (panel)
        panel.innerHTML =
          '<div style="font-size:0.8rem;color:var(--text-muted);">Không trích xuất được mệnh đề nào.</div>';
      if (typeof window.showToast === 'function')
        window.showToast('Không trích xuất được mệnh đề nào.', 'warning');
      return;
    }

    const items = [];
    for (const c of claims) {
      let snippet = '';
      try {
        if (typeof window.executeLiveSearch === 'function') {
          snippet = await window.executeLiveSearch(c);
        }
      } catch (_) {
        snippet = 'Không thể lấy dữ liệu tìm kiếm';
      }
      if (!snippet) snippet = 'Không thể lấy dữ liệu tìm kiếm';
      items.push({ claim: c, snippets: snippet });
    }

    const verdicts = parseVerdictsJSON(await callModel(buildVerdictPrompt(items)));
    const byClaim = new Map(verdicts.map(v => [v.claim, v]));
    const aligned = claims.map(c => {
      const v = byClaim.get(c) || verdicts.find(x => x.claim === c);
      if (v) return v;
      return { claim: c, verdict: 'unverified', sources: [] };
    });
    const agg = aggregateVerdicts(aligned);
    const saved = await saveFactCheckResult(index, msg, {
      claims,
      verdicts: aligned,
      agg,
      checkedAt: Date.now(),
    });

    if (panel) renderPanel(panel, msg.factCheck);
    if (!saved && typeof window.showToast === 'function') {
      window.showToast('Đã kiểm chứng nhưng chưa lưu được vào lịch sử phiên.', 'warning');
    }
    const toastMsg =
      agg.contradicted > 0
        ? `Kiểm chứng: ${agg.supported}/${agg.total} hỗ trợ, ${agg.contradicted} mâu thuẫn.`
        : `Kiểm chứng: ${agg.supported}/${agg.total} được hỗ trợ.`;
    if (typeof window.showToast === 'function')
      window.showToast(toastMsg, agg.contradicted > 0 ? 'warning' : 'success');
  } catch (e) {
    const m = e && e.message ? e.message : e;
    if (panel)
      panel.innerHTML = `<div style="font-size:0.8rem;color:var(--danger);">Lỗi: ${_escapeHtml(m)}</div>`;
    if (typeof window.showToast === 'function') window.showToast('Lỗi kiểm chứng: ' + m, 'danger');
  }
}

const api = {
  buildClaimExtractionPrompt,
  parseClaimsJSON,
  buildVerdictPrompt,
  parseVerdictsJSON,
  aggregateVerdicts,
  normalizeFactCheck,
  saveFactCheckResult,
  factCheckMsg,
};

if (typeof window !== 'undefined') {
  window.JarvisFactCheck = api;
  window.factCheckMsg = factCheckMsg;
}

export default api;
