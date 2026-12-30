/* ==========================================================================
   Jarvis AI - Chat History Renderer (v2.0 with Virtual Scroll)
   Phần hiển thị lịch sử chat: khối suy luận 💭, render Markdown (KaTeX, highlight),
   bong bóng tin nhắn + thanh action, vẽ lại lịch sử, giữ vị trí cuộn.
   ========================================================================== */
(function () {
  'use strict';
  const ls = localStorage;

  /** @type {any} */
  const DOM = new Proxy({}, { get: (_t, k) => (window.DOM ? window.DOM[k] : undefined) });
  const chatHistory = () => window.chatHistory || [];

  const isThinkingHidden = () =>
    ls.getItem('jarvis_hide_deepseek_thinking') === 'true' ||
    ls.getItem('jarvis_hide_thinking') === 'true';

  const escapeHtml = str =>
    typeof window.escapeHtml === 'function'
      ? window.escapeHtml(str)
      : String(str == null ? '' : str).replace(
          /[&<>"']/g,
          m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]
        );
  const getKeyBadgeHtml = (slot, model) =>
    typeof window.getKeyBadgeHtml === 'function' ? window.getKeyBadgeHtml(slot, model) : '';
  const getNowTime24h = () =>
    typeof window.getNowTime24h === 'function' ? window.getNowTime24h() : '';
  const showToast = (msg, type) =>
    typeof window.showToast === 'function' ? window.showToast(msg, type) : undefined;
  const copyRawText = (text, msg) =>
    typeof window.copyRawText === 'function' ? window.copyRawText(text, msg) : undefined;
  const saveToDB = s =>
    typeof window.saveToDB === 'function' ? window.saveToDB(s) : Promise.resolve();
  const sanitizeHtml = html => {
    if (typeof window.sanitizeHtml === 'function') return window.sanitizeHtml(html);
    return escapeHtml(html);
  };

  // --- LIVE ARTIFACTS PREVIEW (Wave 2A) ---
  const PREVIEW_LANGS = new Set(['html', 'htm', 'svg', 'xml', 'xhtml']);
  function looksLikeMarkup(code) {
    return /^\s*(?:<\?xml[^>]*>\s*)?(?:<!doctype\s+html[^>]*>\s*)?<[a-z][\w:-]*[\s>]/i.test(
      String(code || '')
    );
  }
  function isPreviewableArtifact(lang, code) {
    const l = String(lang || '')
      .trim()
      .toLowerCase()
      .replace(/^language-/, '');
    if (PREVIEW_LANGS.has(l)) return true;
    return looksLikeMarkup(code);
  }
  function extractArtifactFromMarkdown(text) {
    const src = String(text || '');
    const fenceRe = /(?:```|~~~)([a-zA-Z0-9_+-]*)[ \t]*\r?\n([\s\S]*?)(?:```|~~~)/g;
    let m;
    while ((m = fenceRe.exec(src))) {
      const lang = (m[1] || '').trim();
      const code = String(m[2] || '').trim();
      if (code && isPreviewableArtifact(lang, code))
        return { html: code, lang: lang.toLowerCase() };
    }
    return null;
  }

  // --- FACT-CHECK PERSISTENCE UI (Wave 2A) ---
  const FACT_VERDICTS = new Set(['supported', 'contradicted', 'unverified']);

  function normalizeFactCheck(fc) {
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
      const verdict = FACT_VERDICTS.has(rawVerdict) ? rawVerdict : 'unverified';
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
    let supported = 0;
    let contradicted = 0;
    let unverified = 0;
    for (const v of verdicts) {
      if (v.verdict === 'supported') supported++;
      else if (v.verdict === 'contradicted') contradicted++;
      else unverified++;
    }
    const total = verdicts.length;
    let badge = 'none';
    if (total > 0) {
      if (contradicted > 0) badge = 'warning';
      else if (supported === total) badge = 'ok';
      else badge = 'mixed';
    }
    return {
      claims: claims.length ? claims : verdicts.map(v => v.claim),
      verdicts,
      agg: { supported, contradicted, unverified, total, badge },
      checkedAt: Number(fc.checkedAt) || 0,
    };
  }

  function factCheckVerdictLabel(v) {
    if (v === 'supported') return '✅ Hỗ trợ';
    if (v === 'contradicted') return '⚠️ Mâu thuẫn';
    return '❓ Chưa xác minh';
  }

  function renderFactCheckPanel(container, rawFc) {
    if (!container) return null;
    const fc = normalizeFactCheck(rawFc);
    if (!fc) return null;
    let panel = container.querySelector ? container.querySelector('.fact-check-panel') : null;
    if (!panel) {
      panel = document.createElement('div');
      panel.className = 'fact-check-panel';
      container.appendChild(panel);
    }
    const { verdicts, agg } = fc;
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
            if (!s || !s.url) return '';
            const url = escapeHtml(s.url);
            const title = escapeHtml(s.title || s.url || '');
            return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color:var(--primary);text-decoration:underline;">${title}</a>`;
          })
          .filter(Boolean)
          .join(' · ');
        return `<li style="margin:6px 0;">
        <div style="font-weight:600;font-size:0.78rem;color:${color};">${factCheckVerdictLabel(v.verdict)}</div>
        <div style="font-size:0.8rem;margin:2px 0;">${escapeHtml(v.claim)}</div>
        ${srcs ? `<div style="font-size:0.72rem;color:var(--text-muted);">${srcs}</div>` : ''}
      </li>`;
      })
      .join('');
    panel.innerHTML = `
      <div style="margin-top:8px;padding:8px;border:1px solid var(--border);border-radius:8px;background:var(--bg-card);">
        <button type="button" class="fact-check-toggle" aria-expanded="false" style="background:none;border:none;cursor:pointer;font-size:0.8rem;font-weight:600;color:var(--primary);padding:0;text-align:left;">${escapeHtml(summary)} (bấm để xem chi tiết)</button>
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
    return panel;
  }

  function attachCodePreviewButtons(el) {
    if (!el || typeof el.querySelectorAll !== 'function') return;
    el.querySelectorAll('.code-block-wrapper').forEach(wrapper => {
      const header = wrapper.querySelector('.code-block-header');
      const pre = wrapper.querySelector('pre');
      if (!header || !pre || header.querySelector('.code-preview-btn')) return;
      const span = header.querySelector('span');
      const lang = (span && span.textContent ? span.textContent : '').trim().toLowerCase();
      const code = pre.innerText || pre.textContent || '';
      if (!isPreviewableArtifact(lang, code)) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-copy-btn code-preview-btn';
      btn.textContent = '👁️ Xem trước';
      btn.title = 'Mở trong tab Xem trước (panel bên phải)';
      btn.addEventListener('click', () => {
        if (typeof window.openArtifactPreview === 'function')
          window.openArtifactPreview(code, { title: lang || 'artifact' });
      });
      const copyBtn = header.querySelector('.code-copy-btn');
      if (copyBtn && copyBtn.parentNode === header) header.insertBefore(btn, copyBtn);
      else header.appendChild(btn);
    });
  }

  // --- VIRTUAL SCROLL STATE ---
  let virtualScrollEnabled = true;
  let renderBatchSize = 20;
  let renderedRange = { start: 0, end: 0 };
  let observer = null;
  let sentinel = null;

  // --- MARKDOWN WORKER (lazy init) ---
  let markdownWorker = null;
  let workerToken = 0;
  const workerPending = new Map();

  function getMarkdownWorker() {
    if (markdownWorker) return markdownWorker;
    try {
      markdownWorker = new Worker('./js/markdown.worker.js');
      markdownWorker.onmessage = e => {
        const { token, success, html, error } = e.data;
        const resolve = workerPending.get(token);
        if (resolve) {
          workerPending.delete(token);
          if (success) resolve({ html });
          else resolve({ error: new Error(error) });
        }
      };
      markdownWorker.onerror = e => {
        console.warn('Markdown worker error:', e);
        for (const [, resolve] of workerPending) resolve({ error: new Error('Worker error') });
        workerPending.clear();
      };
    } catch (e) {
      console.warn('Cannot create markdown worker:', e);
      markdownWorker = null;
    }
    return markdownWorker;
  }

  async function renderMarkdownInWorker(markdown) {
    const worker = getMarkdownWorker();
    if (!worker) return { error: new Error('No worker') };
    const token = ++workerToken;
    return new Promise(resolve => {
      workerPending.set(token, resolve);
      worker.postMessage({ token, type: 'RENDER', markdown });
      setTimeout(() => {
        if (workerPending.has(token)) {
          workerPending.delete(token);
          resolve({ error: new Error('Worker timeout') });
        }
      }, 5000);
    });
  }

  // --- THINKING BLOCK HELPERS ---
  const thinkingStats = clean => {
    const words = clean ? clean.split(/\s+/).filter(Boolean).length : 0;
    return { words, tokens: Math.max(1, Math.round(clean.length / 4)) };
  };

  const buildThinkingDetailsHtml = raw => {
    const clean = (raw || '').trim();
    if (!clean) return '';
    const { words, tokens } = thinkingStats(clean);
    // Không có attribute `open` -> mặc định thu gọn (closed)
    return `<details class="thinking-block"><summary class="thinking-summary"><span class="thinking-icon">💭</span> Quá trình suy luận <span class="thinking-count">(${words.toLocaleString('vi-VN')} từ • ~${tokens.toLocaleString('vi-VN')} tokens - bấm để xem)</span></summary><div class="thinking-content">${escapeHtml(clean)}</div></details>`;
  };

  function mergeThinkingSegments(thinking, content) {
    let merged = (thinking || '').trim();
    const rest = String(content || '')
      // Các thẻ thinking truyền thống
      .replace(
        /<(?:think|thinking|thought|question|query)>([\s\S]*?)(?:<\/(?:think|thinking|thought|question|query)>|$)/gi,
        (m, seg) => {
          const clean = (seg || '').trim();
          if (clean) merged = merged ? `${merged}\n\n${clean}` : clean;
          return '';
        }
      )
      // reasoning_content từ NVIDIA/OpenRouter (plain text trong content)
      .replace(
        /\[REASONING[_\s]CONTENT\]:\s*([\s\S]*?)(?=\n\n|\n?$|\[END_REASONING\])/gi,
        (m, seg) => {
          const clean = (seg || '').trim();
          if (clean) merged = merged ? `${merged}\n\n${clean}` : clean;
          return '';
        }
      )
      .trim();
    return { thinking: merged, content: rest };
  }

  const mergeAdjacentThinkingBlocks = html => {
    if (!html || html.indexOf('class="thinking-block"') < 0) return html;
    const unescapeOnce = s =>
      String(s)
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, '&');
    return html.replace(
      /(?:<details class="thinking-block">[\s\S]*?<\/details>(?:[ \t]*\r?\n)*[ \t]*){2,}/gi,
      run => {
        const parts = [];
        run.replace(/<div class="thinking-content">([\s\S]*?)<\/div>/gi, (m, inner) => {
          const seg = unescapeOnce(inner).trim();
          if (seg) parts.push(seg);
          return m;
        });
        const mergedBlock = buildThinkingDetailsHtml(parts.join('\n\n'));
        return mergedBlock ? mergedBlock + '\n\n' : '';
      }
    );
  };

  // --- MARKDOWN & SYNTAX HIGHLIGHTING RENDERER ---
  async function renderMsgContent(el, t) {
    const rawText = String(t == null ? '' : t);
    if (typeof window.ensureSanitizer === 'function') {
      try {
        await window.ensureSanitizer();
      } catch (error) {
        console.warn('[ChatRenderer] Không tải được DOMPurify; hiển thị dạng text:', error);
        el.textContent = rawText;
        return;
      }
    }
    if (typeof window.sanitizeHtml !== 'function') {
      el.textContent = rawText;
      return;
    }
    t = rawText;
    if (/\$\$?[^\s$]|\\\(/.test(t) && typeof window.ensureLib === 'function') {
      window.ensureLib('katexCss').catch(() => {});
    }
    if (/```|~~~/.test(t) && typeof window.ensureLib === 'function') {
      window.ensureLib('highlightCss').catch(() => {});
    }

    let thinkingHtml = '';
    const hideThinking = isThinkingHidden();
    if (hideThinking) {
      t = t
        .replace(
          /<(?:think|thinking|thought|question|query)>[\s\S]*?<\/(?:think|thinking|thought|question|query)>/gi,
          ''
        )
        .replace(/<details class="thinking-block">[\s\S]*?<\/details>/gi, '');
    } else {
      t = t.replace(
        /<(?:think|thinking|thought|question|query)>([\s\S]*?)<\/(?:think|thinking|thought|question|query)>/gi,
        (m, p1) => buildThinkingDetailsHtml(p1)
      );
      t = t.replace(/<details class="thinking-block">[\s\S]*?<\/details>/gi, m => {
        thinkingHtml += m;
        return '';
      });
      thinkingHtml = mergeAdjacentThinkingBlocks(thinkingHtml);
    }

    const markdownForWorker = t.replace(
      /\[URL:\s*(https?:\/\/[^\s]+)\]/g,
      '<a href="$1" target="_blank" style="color:var(--primary);text-decoration:underline;">$1</a>'
    );

    let html = '';
    // Boot render: render markdown on main thread to avoid worker cold-start latency.
    const __bootRender = !!window.__jarvisBootRender;
    const workerResult = __bootRender
      ? { error: new Error('boot-no-worker') }
      : await renderMarkdownInWorker(markdownForWorker);
    if (workerResult.error) {
      if (window.marked && typeof window.marked.parse === 'function') {
        html = window.marked.parse(markdownForWorker);
      } else if (typeof marked !== 'undefined' && typeof marked.parse === 'function') {
        html = marked.parse(markdownForWorker);
      } else {
        html = escapeHtml(markdownForWorker);
      }
      html = html.replace(/<img\b/g, '<img loading="lazy" decoding="async"');
      el.innerHTML = sanitizeHtml(html);
      if (thinkingHtml) el.insertAdjacentHTML('afterbegin', thinkingHtml);

      if (!window.hljs && typeof window.ensureLib === 'function') {
        try {
          await window.ensureLib('highlight');
        } catch (_) {}
      }
      el.querySelectorAll('pre code').forEach(block => {
        if (window.hljs && typeof hljs.highlightElement === 'function')
          hljs.highlightElement(block);
        const pre = block.parentElement;
        if (!pre.parentElement.classList.contains('code-block-wrapper')) {
          const wrapper = document.createElement('div');
          wrapper.className = 'code-block-wrapper';
          const lang = (block.className.match(/language-(\w+)/) || [, 'code'])[1];
          const header = document.createElement('div');
          header.className = 'code-block-header';
          header.innerHTML = `<span>${lang}</span><button class="code-copy-btn">📋 Copy Code</button>`;
          header.querySelector('.code-copy-btn').onclick = function () {
            copyRawText(block.innerText, '📋 Đã copy đoạn mã!');
            this.innerText = '✅ Copied!';
            setTimeout(() => (this.innerText = '📋 Copy Code'), 2000);
          };
          pre.parentNode.insertBefore(wrapper, pre);
          wrapper.appendChild(header);
          wrapper.appendChild(pre);
        }
      });
    } else {
      el.innerHTML = sanitizeHtml(
        (workerResult.html || '').replace(/<img\b/g, '<img loading="lazy" decoding="async"')
      );
      if (thinkingHtml) el.insertAdjacentHTML('afterbegin', thinkingHtml);
      el.querySelectorAll('.code-copy-btn').forEach(btn => {
        btn.onclick = () => {
          const codeText = btn.getAttribute('data-code') || '';
          copyRawText(codeText, '📋 Đã copy đoạn mã!');
          btn.innerText = '✅ Copied!';
          setTimeout(() => (btn.innerText = '📋 Copy Code'), 2000);
        };
      });
    }

    if (!window.renderMathInElement && /\$\$?[^\s$]|\\\(/.test(t)) {
      try {
        await window.ensureLib?.('katexAutoRender');
      } catch (_) {}
    }
    window.renderMathInElement?.(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
    });
    attachCodePreviewButtons(el);
  }

  function renderGeneratedImage(contentEl, msg, idx) {
    if (!contentEl || !msg) return false;
    if (msg.imagePending) {
      contentEl.innerHTML = '<div class="chat-image-loading">Đang tạo ảnh bằng SenseNova...</div>';
      return true;
    }
    const img = msg.image;
    if (!img || typeof img.dataUrl !== 'string' || !img.dataUrl.startsWith('data:image/'))
      return false;
    const safePrompt = escapeHtml(img.prompt || msg.imagePrompt || '');
    const refs = Array.isArray(img.referenceImages)
      ? img.referenceImages.filter(
          r => r && typeof r.dataUrl === 'string' && r.dataUrl.startsWith('data:image/')
        )
      : [];
    const refsHtml = refs.length
      ? `
        <div class="chat-gen-refs">
          <div class="chat-gen-refs-label">🖼️ Ảnh tham chiếu (${refs.length})</div>
          <div class="chat-gen-refs-list">
            ${refs
              .map((r, i) => {
                const rName = r.name || `Ảnh tham chiếu ${i + 1}`;
                return `<img class="chat-gen-ref-thumb" src="${escapeHtml(r.dataUrl)}" alt="${escapeHtml(rName)}" title="${escapeHtml(rName)}" loading="lazy" decoding="async" />`;
              })
              .join('')}
          </div>
        </div>`
      : '';
    contentEl.innerHTML = `
      <div class="chat-gen-image-wrap">
        <img class="chat-gen-image" src="${escapeHtml(img.dataUrl)}" alt="${safePrompt || 'Ảnh tạo bởi SenseNova'}" data-idx="${idx}" data-action="view-image" loading="lazy" decoding="async" />
        <div class="chat-gen-image-caption">🎨 ${safePrompt || 'Ảnh SenseNova'} · ${escapeHtml(img.aspect || '1:1')}</div>
        ${refsHtml}
        <div class="chat-gen-image-actions">
          <button class="action-btn" data-idx="${idx}" data-action="view-image" title="Nhấn để xem ảnh đầy đủ">🔍 Xem đầy đủ</button>
          <button class="action-btn" data-idx="${idx}" data-action="download-image" title="Tải ảnh về máy">⬇️ Tải ảnh</button>
        </div>
      </div>
    `;
    return true;
  }

  // --- APPEND SINGLE MESSAGE ---
  async function appendMsg(sd, t, i, iHL = false, targetHost = null) {
    t = t || '';
    // Khi có tin nhắn đầu tiên, gỡ màn hình rỗng (empty-state suggestions)
    const empty = document.getElementById('chat-empty-state');
    if (empty) empty.remove();
    const c = document.createElement('div');
    c.className = 'message-container';
    c.dataset.index = String(i);
    if (
      window.JarvisMessageGrouping &&
      typeof window.JarvisMessageGrouping.markMessage === 'function'
    ) {
      window.JarvisMessageGrouping.markMessage(c, sd === 'user' ? 'user' : 'model');
    }
    const isPinned = !!chatHistory()[i]?.pinned;
    if (isPinned) c.classList.add('pinned-msg');

    const m = document.createElement('div');
    m.className = sd === 'user' ? 'user-message' : 'bot-message';
    m.setAttribute('data-raw', t);

    const ixId = chatHistory()[i]?.interactionId;
    const safeIxId = ixId ? escapeHtml(String(ixId)) : '';
    const kNum = chatHistory()[i]?.keyIndex || chatHistory()[i]?.pinnedKey;
    const msgModel = chatHistory()[i]?.model;
    const keyBadge = sd !== 'user' && kNum ? getKeyBadgeHtml(kNum, msgModel) : '';
    const ixBadge =
      sd !== 'user' && safeIxId
        ? `<span class="interaction-id-badge" title="Interaction ID: ${safeIxId}">⚡ ID: ${safeIxId.slice(0, 8)}...</span>`
        : '';
    const pinnedBadge = isPinned ? `<span class="pinned-tag">📌 ĐÃ GHIM</span>` : '';
    const liveBadge = chatHistory()[i]?.isLiveCall
      ? `<span style="font-size:0.68rem;padding:2px 7px;border-radius:10px;background:rgba(16,185,129,0.15);color:#10b981;font-weight:600;margin-left:4px;border:1px solid rgba(16,185,129,0.3);">📞 Thoại Live</span>`
      : '';

    // Get active persona for bot message header
    const activePersona =
      window.JarvisPersonaStore && typeof window.JarvisPersonaStore.getActive === 'function'
        ? window.JarvisPersonaStore.getActive()
        : { name: 'Jarvis AI', avatarEmoji: '✨' };
    const botLabel = activePersona?.name || 'Jarvis AI';
    const botAvatarSrc = activePersona?.avatarImage;
    const botAvatarHtml =
      typeof botAvatarSrc === 'string' &&
      (botAvatarSrc.startsWith('data:') ||
        botAvatarSrc.startsWith('http') ||
        botAvatarSrc.startsWith('blob:'))
        ? `<img src="${escapeHtml(botAvatarSrc)}" alt="" class="persona-chat-avatar-img" />`
        : escapeHtml(activePersona?.avatarEmoji || '✨');

    m.innerHTML = `
      <div class="message-header">
        <span>${sd === 'user' ? '👤 Bạn' : botAvatarHtml + ' ' + escapeHtml(botLabel)}</span>
        <span style="font-size:0.72rem;opacity:0.75;margin-left:4px;">🕒 ${escapeHtml(chatHistory()[i]?.time || getNowTime24h())}</span>
        ${keyBadge}
        ${liveBadge}
        ${pinnedBadge}
        ${ixBadge}
      </div>
      <div class="msg-content"></div>
    `;

    const a = document.createElement('div');
    a.className = 'msg-actions';
    const previewArtifact = sd !== 'user' ? extractArtifactFromMarkdown(t) : null;
    a.innerHTML = `
      <button class="action-btn" data-action="copy-msg" title="Sao chép toàn bộ">📋 Copy</button>
      <button class="action-btn ${isPinned ? 'pinned-active' : ''}" data-idx="${i}" data-action="toggle-pin-msg" title="${isPinned ? 'Bỏ ghim tin nhắn' : 'Ghim tin nhắn này để AI luôn nhớ'}">${isPinned ? '📌 Bỏ ghim' : '📌 Ghim'}</button>
      <button class="action-btn" data-idx="${i}" data-action="fork-session" title="Rẽ nhánh tạo phiên mới từ điểm này">🌿 Rẽ nhánh</button>
      ${sd !== 'user' ? `<button class="action-btn tts-btn" data-idx="${i}" data-action="toggle-speak-msg" title="Đọc to bằng giọng nói">🔊 Nghe</button><button class="action-btn" data-idx="${i}" data-action="open-msg-tts-studio" title="Chuyển nội dung vào Gemini TTS Studio">🎙️ Studio</button>` : ''}
      ${sd === 'user' ? `<button class="action-btn" data-idx="${i}" data-action="edit-msg" title="Chỉnh sửa câu hỏi này">✏️ Sửa</button>` : `<button class="action-btn" data-idx="${i}" data-action="retry-msg" title="Tạo lại câu trả lời này">🔄 Thử lại</button><button class="action-btn" data-idx="${i}" data-action="fact-check-msg" title="Kiểm chứng thông tin trong câu trả lời">✅ Kiểm chứng</button>`}
      ${previewArtifact ? `<button class="action-btn artifact-btn" data-idx="${i}" data-action="preview-msg" title="Xem trước HTML/SVG trong panel bên phải">👁️ Xem trước</button>` : ''}
      ${sd !== 'user' ? `<button class="action-btn" data-idx="${i}" data-action="open-reader-mode" title="Mở chế độ đọc toàn chiều rộng">📖 Đọc</button>` : ''}

      <button class="action-btn" style="color:var(--danger);" data-idx="${i}" data-action="delete-msg" title="Xóa tin nhắn này">🗑️ Xóa</button>
    `;

    c.append(m, a);
    (targetHost || DOM.chat).appendChild(c);
    if (
      window.JarvisMessageGrouping &&
      typeof window.JarvisMessageGrouping.refreshAdjacent === 'function'
    ) {
      window.JarvisMessageGrouping.refreshAdjacent(c);
    }

    if (!iHL && sd === 'user') DOM.chat.scrollTop = DOM.chat.scrollHeight;
    const contentEl = m.querySelector('.msg-content');
    if (sd === 'user') {
      contentEl.innerHTML = escapeHtml(t).replace(/\n/g, '<br>');
    } else if (!renderGeneratedImage(contentEl, chatHistory()[i], i)) {
      await renderMsgContent(contentEl, t);
    }
    if (sd !== 'user' && chatHistory()[i]?.factCheck) {
      renderFactCheckPanel(c, chatHistory()[i].factCheck);
    }
    if (sd !== 'user' && chatHistory()[i]?.citations) {
      const C = window.JarvisCitations;
      if (C && typeof C.applyCitationChips === 'function') {
        C.applyCitationChips(contentEl, chatHistory()[i].citations);
      }
    }
  }

  // --- VIRTUAL SCROLL IMPLEMENTATION ---
  function createSentinel() {
    if (sentinel) return sentinel;
    sentinel = document.createElement('div');
    sentinel.className = 'virtual-scroll-sentinel';
    sentinel.style.cssText = 'height: 1px; width: 100%;';
    sentinel.setAttribute('aria-hidden', 'true');
    return sentinel;
  }

  function setupVirtualScroll() {
    if (!virtualScrollEnabled || !DOM.chat) return;
    if (observer) observer.disconnect();

    const chatEl = DOM.chat;
    const sentinelEl = createSentinel();
    chatEl.appendChild(sentinelEl);

    observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.target === sentinelEl && entry.isIntersecting) {
            loadMoreMessages();
            break;
          }
        }
      },
      { root: chatEl, rootMargin: '200px', threshold: 0.1 }
    );

    observer.observe(sentinelEl);
  }

  function loadMoreMessages() {
    const history = chatHistory();
    const total = history.length;
    if (renderedRange.end >= total) return;

    const nextEnd = Math.min(renderedRange.end + renderBatchSize, total);
    const frag = document.createDocumentFragment();
    const batchContainers = [];

    for (let i = renderedRange.end; i < nextEnd; i++) {
      const msg = history[i];
      const c = document.createElement('div');
      c.className = 'message-container';
      c.dataset.index = String(i);
      if (
        window.JarvisMessageGrouping &&
        typeof window.JarvisMessageGrouping.markMessage === 'function'
      ) {
        window.JarvisMessageGrouping.markMessage(c, msg.role === 'user' ? 'user' : 'model');
      }
      if (msg.pinned) c.classList.add('pinned-msg');

      const m = document.createElement('div');
      m.className = msg.role === 'model' ? 'bot-message' : 'user-message';
      m.setAttribute('data-raw', msg.text || '');

      const ixId = msg.interactionId;
      const safeIxId = ixId ? escapeHtml(String(ixId)) : '';
      const kNum = msg.keyIndex || msg.pinnedKey;
      const msgModel = msg.model;
      const keyBadge = msg.role === 'model' && kNum ? getKeyBadgeHtml(kNum, msgModel) : '';
      const ixBadge =
        msg.role === 'model' && safeIxId
          ? `<span class="interaction-id-badge" title="Interaction ID: ${safeIxId}">⚡ ID: ${safeIxId.slice(0, 8)}...</span>`
          : '';
      const pinnedBadge = msg.pinned ? `<span class="pinned-tag">📌 ĐÃ GHIM</span>` : '';
      const liveBadge = msg.isLiveCall
        ? `<span style="font-size:0.68rem;padding:2px 7px;border-radius:10px;background:rgba(16,185,129,0.15);color:#10b981;font-weight:600;margin-left:4px;border:1px solid rgba(16,185,129,0.3);">📞 Thoại Live</span>`
        : '';

      // Get active persona for bot message header
      const activePersona =
        window.JarvisPersonaStore && typeof window.JarvisPersonaStore.getActive === 'function'
          ? window.JarvisPersonaStore.getActive()
          : { name: 'Jarvis AI', avatarEmoji: '✨' };
      const botLabel = activePersona?.name || 'Jarvis AI';
      const botAvatarSrc = activePersona?.avatarImage;
      const botAvatarHtml =
        typeof botAvatarSrc === 'string' &&
        (botAvatarSrc.startsWith('data:') ||
          botAvatarSrc.startsWith('http') ||
          botAvatarSrc.startsWith('blob:'))
          ? `<img src="${escapeHtml(botAvatarSrc)}" alt="" class="persona-chat-avatar-img" />`
          : escapeHtml(activePersona?.avatarEmoji || '✨');

      m.innerHTML = `
        <div class="message-header">
          <span>${msg.role === 'model' ? botAvatarHtml + ' ' + escapeHtml(botLabel) : '👤 Bạn'}</span>
          <span style="font-size:0.72rem;opacity:0.75;margin-left:4px;">🕒 ${escapeHtml(msg.time || getNowTime24h())}</span>
          ${keyBadge}
          ${liveBadge}
          ${pinnedBadge}
          ${ixBadge}
        </div>
        <div class="msg-content"></div>
      `;

      const a = document.createElement('div');
      a.className = 'msg-actions';
      const previewArtifact =
        msg.role === 'model' ? extractArtifactFromMarkdown(msg.text || '') : null;
      a.innerHTML = `
        <button class="action-btn" data-action="copy-msg" title="Sao chép toàn bộ">📋 Copy</button>
        <button class="action-btn ${msg.pinned ? 'pinned-active' : ''}" data-idx="${i}" data-action="toggle-pin-msg" title="${msg.pinned ? 'Bỏ ghim tin nhắn' : 'Ghim tin nhắn này để AI luôn nhớ'}">${msg.pinned ? '📌 Bỏ ghim' : '📌 Ghim'}</button>
        <button class="action-btn" data-idx="${i}" data-action="fork-session" title="Rẽ nhánh tạo phiên mới từ điểm này">🌿 Rẽ nhánh</button>
        ${msg.role === 'model' ? `<button class="action-btn tts-btn" data-idx="${i}" data-action="toggle-speak-msg" title="Đọc to bằng giọng nói">🔊 Nghe</button><button class="action-btn" data-idx="${i}" data-action="open-msg-tts-studio" title="Chuyển nội dung vào Gemini TTS Studio">🎙️ Studio</button>` : ''}
        ${msg.role === 'user' ? `<button class="action-btn" data-idx="${i}" data-action="edit-msg" title="Chỉnh sửa câu hỏi này">✏️ Sửa</button>` : `<button class="action-btn" data-idx="${i}" data-action="retry-msg" title="Tạo lại câu trả lời này">🔄 Thử lại</button><button class="action-btn" data-idx="${i}" data-action="fact-check-msg" title="Kiểm chứng thông tin trong câu trả lời">✅ Kiểm chứng</button>`}
        ${previewArtifact ? `<button class="action-btn artifact-btn" data-idx="${i}" data-action="preview-msg" title="Xem trước HTML/SVG trong panel bên phải">👁️ Xem trước</button>` : ''}
        ${msg.role !== 'user' ? `<button class="action-btn" data-idx="${i}" data-action="open-reader-mode" title="Mở chế độ đọc toàn chiều rộng">📖 Đọc</button>` : ''}

        <button class="action-btn" style="color:var(--danger);" data-idx="${i}" data-action="delete-msg" title="Xóa tin nhắn này">🗑️ Xóa</button>
      `;

      c.append(m, a);
      if (msg.role === 'model' && msg.factCheck) renderFactCheckPanel(c, msg.factCheck);
      frag.appendChild(c);
      batchContainers.push(c);

      const contentEl = m.querySelector('.msg-content');
      if (msg.role === 'user') {
        contentEl.innerHTML = escapeHtml(msg.text || '').replace(/\n/g, '<br>');
      } else if (renderGeneratedImage(contentEl, msg, i)) {
        // Ảnh SenseNova: render trực tiếp, không cần markdown worker
      } else {
        // Defer heavy rendering
        setTimeout(async () => {
          await renderMsgContent(contentEl, msg.text || '');
          if (msg.citations) {
            const C = window.JarvisCitations;
            if (C && typeof C.applyCitationChips === 'function') {
              C.applyCitationChips(contentEl, msg.citations);
            }
          }
        }, 0);
      }
    }

    // Remove sentinel, append batch, re-add sentinel
    if (sentinel && sentinel.parentNode) sentinel.parentNode.removeChild(sentinel);
    DOM.chat.appendChild(frag);
    DOM.chat.appendChild(sentinel);
    if (
      window.JarvisMessageGrouping &&
      typeof window.JarvisMessageGrouping.refreshAdjacent === 'function'
    ) {
      batchContainers.forEach(el => window.JarvisMessageGrouping.refreshAdjacent(el));
    }
    renderedRange.end = nextEnd;
  }

  function initVirtualScroll() {
    if (!virtualScrollEnabled) return;
    renderedRange = { start: 0, end: 0 };
    if (observer) observer.disconnect();
    if (sentinel && sentinel.parentNode) sentinel.parentNode.removeChild(sentinel);
    setupVirtualScroll();
    loadMoreMessages();
  }

  // --- SCROLL POSITION MANAGEMENT ---
  function captureChatScroll() {
    const el = DOM.chat;
    if (!el) return null;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
    return { top: el.scrollTop, atBottom };
  }

  function restoreChatScroll(state) {
    const el = DOM.chat;
    if (!el || !state) return;
    const apply = () => {
      el.scrollTop = state.atBottom ? el.scrollHeight : state.top;
    };
    apply();
    requestAnimationFrame(apply);
    setTimeout(apply, 60);
  }

  // --- FULL RERENDER (with virtual scroll init) ---
  async function reRenderHistory() {
    const s = (window.sessions || []).find(x => x.id === window.activeId);
    const ch = chatHistory();
    if (s) {
      // Bảo vệ: không ghi đè lịch sử phiên bằng mảng rỗng nếu phiên còn dữ liệu
      // (tránh mất sạch chat khi state chưa đồng bộ).
      if (Array.isArray(ch) && ch.length > 0) {
        s.his = ch;
      } else if (!Array.isArray(s.his) || s.his.length === 0) {
        s.his = Array.isArray(ch) ? ch : [];
      } else {
        // chatHistory rỗng nhưng phiên còn dữ liệu: khôi phục chatHistory từ phiên
        window.chatHistory = s.his.slice();
      }
      await saveToDB(s);
      window.renderSel?.();
    }
    DOM.chat.innerHTML = '';
    renderedRange = { start: 0, end: 0 };
    initVirtualScroll();
  }

  // --- UTILS ---
  function stripThinkingForCopy(text) {
    if (!text) return '';
    return text
      .replace(/<details\b[^>]*class="[^"]*thinking-block[^"]*"[^>]*>[\s\S]*?<\/details>\s*/gi, '')
      .replace(
        /<details\b[^>]*>\s*<summary\b[^>]*class="[^"]*thinking-summary[^"]*"[^>]*>[\s\S]*?<\/details>\s*/gi,
        ''
      )
      .replace(/<div\b[^>]*class="[^"]*thinking-streaming[^"]*"[^>]*>[\s\S]*?<\/div>\s*/gi, '')
      .replace(/<(?:think|thinking|thought)>[\s\S]*?<\/(?:think|thinking|thought)>\s*/gi, '')
      .replace(/<(?:think|thinking|thought)>[\s\S]*$/i, '')
      .trim();
  }

  function getCopyText(el) {
    if (!el) return '';
    const raw = el.getAttribute('data-raw');
    const isBot = el.classList.contains('bot-message');
    if (!isBot) return raw || el.innerText || '';
    if (raw && raw.trim()) return stripThinkingForCopy(raw);
    const clone = el.cloneNode(true);
    clone
      .querySelectorAll(
        '.thinking-block, .thinking-streaming, .msg-actions, .code-copy-btn, .message-header'
      )
      .forEach(n => n.remove());
    return (clone.innerText || '').trim();
  }

  function copy(b) {
    const c = b.closest('.message-container').querySelector('.user-message, .bot-message');
    const text = getCopyText(c);
    if (!text) return showToast('Nội dung trống!', 'warning');
    copyRawText(text);
  }

  // ---- Expose to window ----
  window.thinkingStats = thinkingStats;
  window.buildThinkingDetailsHtml = buildThinkingDetailsHtml;
  window.mergeThinkingSegments = mergeThinkingSegments;
  window.mergeAdjacentThinkingBlocks = mergeAdjacentThinkingBlocks;
  window.renderMsgContent = renderMsgContent;
  window.appendMsg = appendMsg;
  window.captureChatScroll = captureChatScroll;
  window.restoreChatScroll = restoreChatScroll;
  window.reRenderHistory = reRenderHistory;
  window.stripThinkingForCopy = stripThinkingForCopy;
  window.copy = copy;
  window.isThinkingHidden = isThinkingHidden;
  window.extractArtifactFromMarkdown = extractArtifactFromMarkdown;
  window.isPreviewableArtifact = isPreviewableArtifact;
  window.normalizeFactCheck = normalizeFactCheck;
  window.renderFactCheckPanel = renderFactCheckPanel;
  window.previewMsg = function (index) {
    const msg = chatHistory()[index];
    const artifact = extractArtifactFromMarkdown(msg && msg.text ? msg.text : '');
    if (!artifact) {
      return showToast('Không tìm thấy khối code HTML/SVG để xem trước.', 'warning');
    }
    window.openArtifactPreview?.(artifact.html, { title: artifact.lang || `Tin #${index + 1}` });
  };
  window.openArtifactPreview = function (html, opts) {
    const raw = String(html == null ? '' : html);
    if (!raw.trim()) return false;
    try {
      if (window.JarvisUI && typeof window.JarvisUI.setPanelTab === 'function')
        window.JarvisUI.setPanelTab('preview');
      if (window.JarvisUI && typeof window.JarvisUI.setRightPanelOpen === 'function')
        window.JarvisUI.setRightPanelOpen(true);
    } catch (_) {}
    try {
      window.dispatchEvent(
        new CustomEvent('jarvis:artifact-open', {
          detail: { html: raw, title: opts && opts.title ? String(opts.title) : '' },
        })
      );
    } catch (_) {}
    return true;
  };
  // Virtual scroll controls
  window.initVirtualScroll = initVirtualScroll;
  window.virtualScrollEnabled = () => virtualScrollEnabled;
  window.setVirtualScrollEnabled = v => {
    virtualScrollEnabled = !!v;
  };

  document.addEventListener('click', e => {
    const viewImgBtn = e.target.closest('[data-action="view-image"]');
    if (viewImgBtn) {
      const idx = Number(viewImgBtn.dataset.idx);
      if (typeof window.viewChatImage === 'function') window.viewChatImage(idx);
      return;
    }
    const dlImgBtn = e.target.closest('[data-action="download-image"]');
    if (dlImgBtn) {
      const idx = Number(dlImgBtn.dataset.idx);
      if (typeof window.downloadChatImage === 'function') window.downloadChatImage(idx);
      return;
    }
    const copyBtn = e.target.closest('[data-action="copy-msg"]');
    if (copyBtn) {
      if (typeof window.copy === 'function') window.copy(copyBtn);
      return;
    }
    const pinBtn = e.target.closest('[data-action="toggle-pin-msg"]');
    if (pinBtn) {
      const idx = Number(pinBtn.dataset.idx);
      if (typeof window.togglePinMsg === 'function') window.togglePinMsg(idx);
      return;
    }
    const forkBtn = e.target.closest('[data-action="fork-session"]');
    if (forkBtn) {
      const idx = Number(forkBtn.dataset.idx);
      if (typeof window.forkSessionAt === 'function') window.forkSessionAt(idx);
      return;
    }
    const speakBtn = e.target.closest('[data-action="toggle-speak-msg"]');
    if (speakBtn) {
      const idx = Number(speakBtn.dataset.idx);
      if (typeof window.toggleSpeakMsg === 'function') window.toggleSpeakMsg(speakBtn, idx);
      return;
    }
    const studioBtn = e.target.closest('[data-action="open-msg-tts-studio"]');
    if (studioBtn) {
      const idx = Number(studioBtn.dataset.idx);
      if (typeof window.openMsgInTTSStudio === 'function')
        window.openMsgInTTSStudio(studioBtn, idx);
      return;
    }
    const editBtn = e.target.closest('[data-action="edit-msg"]');
    if (editBtn) {
      const idx = Number(editBtn.dataset.idx);
      if (typeof window.editMsg === 'function') window.editMsg(idx);
      return;
    }
    const retryBtn = e.target.closest('[data-action="retry-msg"]');
    if (retryBtn) {
      const idx = Number(retryBtn.dataset.idx);
      if (typeof window.retryMsg === 'function') window.retryMsg(idx);
      return;
    }
    const factBtn = e.target.closest('[data-action="fact-check-msg"]');
    if (factBtn) {
      const idx = Number(factBtn.dataset.idx);
      if (typeof window.factCheckMsg === 'function') window.factCheckMsg(idx);
      return;
    }
    const previewBtn = e.target.closest('[data-action="preview-msg"]');
    if (previewBtn) {
      const idx = Number(previewBtn.dataset.idx);
      if (typeof window.previewMsg === 'function') window.previewMsg(idx);
      return;
    }
    const readerBtn = e.target.closest('[data-action="open-reader-mode"]');
    if (readerBtn) {
      const idx = Number(readerBtn.dataset.idx);
      if (typeof window.openReaderMode === 'function') window.openReaderMode(idx);
      return;
    }
    const delBtn = e.target.closest('[data-action="delete-msg"]');
    if (delBtn) {
      const idx = Number(delBtn.dataset.idx);
      if (typeof window.deleteMsg === 'function') window.deleteMsg(idx);
    }
  });
})();
