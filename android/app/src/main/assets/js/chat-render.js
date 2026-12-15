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
    t = t || '';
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

    m.innerHTML = `
      <div class="message-header">
        <span>${sd === 'user' ? '👤 Bạn' : '✨ Jarvis AI'}</span>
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
    a.innerHTML = `
      <button class="action-btn" onclick="copy(this)" title="Sao chép toàn bộ">📋 Copy</button>
      <button class="action-btn ${isPinned ? 'pinned-active' : ''}" onclick="togglePinMsg(${i})" title="${isPinned ? 'Bỏ ghim tin nhắn' : 'Ghim tin nhắn này để AI luôn nhớ'}">${isPinned ? '📌 Bỏ ghim' : '📌 Ghim'}</button>
      <button class="action-btn" onclick="forkSessionAt(${i})" title="Rẽ nhánh tạo phiên mới từ điểm này">🌿 Rẽ nhánh</button>
      ${sd !== 'user' ? `<button class="action-btn tts-btn" onclick="toggleSpeakMsg(this, ${i})" title="Đọc to bằng giọng nói">🔊 Nghe</button><button class="action-btn" onclick="openMsgInTTSStudio(this, ${i})" title="Chuyển nội dung vào Gemini TTS Studio">🎙️ Studio</button>` : ''}
      ${sd === 'user' ? `<button class="action-btn" onclick="editMsg(${i})" title="Chỉnh sửa câu hỏi này">✏️ Sửa</button>` : `<button class="action-btn" onclick="retryMsg(${i})" title="Tạo lại câu trả lời này">🔄 Thử lại</button><button class="action-btn" onclick="factCheckMsg(${i})" title="Kiểm chứng thông tin trong câu trả lời">✅ Kiểm chứng</button>`}
      <button class="action-btn" style="color:var(--danger);" onclick="deleteMsg(${i})" title="Xóa tin nhắn này">🗑️ Xóa</button>
    `;

    c.append(m, a);
    (targetHost || DOM.chat).appendChild(c);

    if (!iHL && sd === 'user') DOM.chat.scrollTop = DOM.chat.scrollHeight;
    const contentEl = m.querySelector('.msg-content');
    if (sd === 'user') {
      contentEl.innerHTML = escapeHtml(t).replace(/\n/g, '<br>');
    } else {
      await renderMsgContent(contentEl, t);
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

    for (let i = renderedRange.end; i < nextEnd; i++) {
      const msg = history[i];
      const c = document.createElement('div');
      c.className = 'message-container';
      c.dataset.index = String(i);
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

      m.innerHTML = `
        <div class="message-header">
          <span>${msg.role === 'model' ? '✨ Jarvis AI' : '👤 Bạn'}</span>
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
      a.innerHTML = `
        <button class="action-btn" onclick="copy(this)" title="Sao chép toàn bộ">📋 Copy</button>
        <button class="action-btn ${msg.pinned ? 'pinned-active' : ''}" onclick="togglePinMsg(${i})" title="${msg.pinned ? 'Bỏ ghim tin nhắn' : 'Ghim tin nhắn này để AI luôn nhớ'}">${msg.pinned ? '📌 Bỏ ghim' : '📌 Ghim'}</button>
        <button class="action-btn" onclick="forkSessionAt(${i})" title="Rẽ nhánh tạo phiên mới từ điểm này">🌿 Rẽ nhánh</button>
        ${msg.role === 'model' ? `<button class="action-btn tts-btn" onclick="toggleSpeakMsg(this, ${i})" title="Đọc to bằng giọng nói">🔊 Nghe</button><button class="action-btn" onclick="openMsgInTTSStudio(this, ${i})" title="Chuyển nội dung vào Gemini TTS Studio">🎙️ Studio</button>` : ''}
        ${msg.role === 'user' ? `<button class="action-btn" onclick="editMsg(${i})" title="Chỉnh sửa câu hỏi này">✏️ Sửa</button>` : `<button class="action-btn" onclick="retryMsg(${i})" title="Tạo lại câu trả lời này">🔄 Thử lại</button><button class="action-btn" onclick="factCheckMsg(${i})" title="Kiểm chứng thông tin trong câu trả lời">✅ Kiểm chứng</button>`}
        <button class="action-btn" style="color:var(--danger);" onclick="deleteMsg(${i})" title="Xóa tin nhắn này">🗑️ Xóa</button>
      `;

      c.append(m, a);
      frag.appendChild(c);

      const contentEl = m.querySelector('.msg-content');
      if (msg.role === 'user') {
        contentEl.innerHTML = escapeHtml(msg.text || '').replace(/\n/g, '<br>');
      } else {
        // Defer heavy rendering
        setTimeout(() => renderMsgContent(contentEl, msg.text || ''), 0);
      }
    }

    // Remove sentinel, append batch, re-add sentinel
    if (sentinel && sentinel.parentNode) sentinel.parentNode.removeChild(sentinel);
    DOM.chat.appendChild(frag);
    DOM.chat.appendChild(sentinel);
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
  // Virtual scroll controls
  window.initVirtualScroll = initVirtualScroll;
  window.virtualScrollEnabled = () => virtualScrollEnabled;
  window.setVirtualScrollEnabled = v => {
    virtualScrollEnabled = !!v;
  };
})();
