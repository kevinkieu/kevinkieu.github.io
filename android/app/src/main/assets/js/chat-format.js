/* ==========================================================================
   Jarvis AI - Định dạng nội dung trả lời (stream renderer, thinking, lỗi API)

   Tách khỏi js/app.js để app.js bớt nặng. Các hàm thuần, không giữ trạng thái
   riêng: createStreamRenderer / formatThinkingResponse / formatFinalThinkingResponse
   / formatUpstreamError.
   ========================================================================== */
function createStreamRenderer(targetEl) {
  let pending = false,
    latest = '',
    rafId = null,
    fallbackTimerId = null,
    hasRendered = false;
  // Bám đáy khi stream: câu trả lời dài không bị khuất dưới khung chat.
  // Chỉ ngừng bám khi người dùng chủ động cuộn lên (scrollTop khác giá trị mình vừa đặt).
  const chatEl =
    (typeof window !== 'undefined' && window.DOM && window.DOM.chat) ||
    document.getElementById('chat-container');
  let followBottom = true;
  let lastAppliedTop = null;
  const followTail = () => {
    if (!chatEl) return;
    if (lastAppliedTop !== null && Math.abs(chatEl.scrollTop - lastAppliedTop) > 4) {
      followBottom = false;
    }
    if (!followBottom) return;
    chatEl.scrollTop = chatEl.scrollHeight;
    lastAppliedTop = chatEl.scrollTop;
  };
  const clearScheduled = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (fallbackTimerId) {
      clearTimeout(fallbackTimerId);
      fallbackTimerId = null;
    }
    pending = false;
  };
  const doRender = async () => {
    clearScheduled();
    try {
      if (typeof window.ensureSanitizer === 'function') await window.ensureSanitizer();
      if (typeof window.sanitizeHtml !== 'function') {
        targetEl.textContent = latest;
        return;
      }
      let toRender = latest;
      const hideThinking =
        typeof window.isThinkingHidden === 'function' ? window.isThinkingHidden() : false;
      if (hideThinking) {
        toRender = toRender
          .replace(
            /<(?:think|thinking|thought|question|query)>[\s\S]*?<\/(?:think|thinking|thought|question|query)>/gi,
            ''
          )
          .replace(/<details class="thinking-block">[\s\S]*?<\/details>/gi, '');
      } else {
        const buildDetails =
          typeof window.buildThinkingDetailsHtml === 'function'
            ? window.buildThinkingDetailsHtml
            : s => s;
        toRender = toRender.replace(
          /<(?:think|thinking|thought|question|query)>([\s\S]*?)<\/(?:think|thinking|thought|question|query)>/gi,
          (m, p1) => buildDetails(p1)
        );
        if (typeof window.mergeAdjacentThinkingBlocks === 'function') {
          toRender = window.mergeAdjacentThinkingBlocks(toRender);
        }
      }
      // Giữ trạng thái mở của khối suy luận nếu người dùng đã bấm xem trong lúc đang stream
      const wasThinkingOpen = !!targetEl.querySelector('details.thinking-block[open]');
      // Nội dung từ formatThinkingResponse/formatFinalThinkingResponse đã là HTML (có thẻ <div>, <details>, <em>…)
      // Không được escapeHtml hay parse như markdown. Nếu marked chưa load, chỉ truyền qua để sanitizeHtml xử lý.
      const mdParse =
        typeof window.marked?.parse === 'function'
          ? window.marked.parse.bind(window.marked)
          : s => s;
      const parsed = mdParse(toRender);
      targetEl.innerHTML =
        typeof window.sanitizeHtml === 'function' ? window.sanitizeHtml(parsed) : parsed;
      if (wasThinkingOpen) {
        const det = targetEl.querySelector('details.thinking-block');
        if (det) det.setAttribute('open', '');
      }
      hasRendered = true;
      followTail();
    } catch (err) {
      console.warn('[StreamRenderer] doRender error:', err);
      try {
        targetEl.textContent = latest;
      } catch (_) {}
    }
  };
  return {
    push: text => {
      latest = text;
      // Render ngay lập tức cho khung đầu tiên để thanh suy nghĩ/chữ đầu hiện ra không trễ
      if (!hasRendered && text) {
        doRender();
        return;
      }
      // Dùng requestAnimationFrame để batch render, kèm setTimeout dự phòng nếu rAF bị throttle
      if (!pending) {
        pending = true;
        rafId = requestAnimationFrame(doRender);
        fallbackTimerId = setTimeout(doRender, 50);
      }
    },
    flush: async finalText => {
      clearScheduled();
      await renderMsgContent(targetEl, finalText);
      followTail();
    },
  };
}

function formatThinkingResponse(currentThinking, currentContent, modelDisplayName = 'AI') {
  const hideThinking = isThinkingHidden();

  // Gộp mọi đoạn suy luận (reasoning_content + thinking/thought trong content) về một chuỗi duy nhất
  const mergedSegments = mergeThinkingSegments(currentThinking, currentContent);
  let displayThinking = mergedSegments.thinking;
  let displayContent = mergedSegments.content;

  const safeModelName =
    typeof window.escapeHtml === 'function'
      ? window.escapeHtml(modelDisplayName)
      : String(modelDisplayName || 'AI');

  if (hideThinking) {
    if (displayContent) {
      return displayContent;
    } else {
      return `<div class="thinking-streaming"><span class="thinking-spinner">⏳</span> <em>${safeModelName} đang suy nghĩ...</em></div>`;
    }
  } else {
    const clean = displayThinking.trim();
    const { words, tokens } = thinkingStats(clean);

    if (displayContent) {
      const thinkingBlock = buildThinkingDetailsHtml(clean);
      return mergeAdjacentThinkingBlocks(
        thinkingBlock ? thinkingBlock + '\n\n' + displayContent : displayContent
      );
    } else if (clean) {
      return `<div class="thinking-streaming"><span class="thinking-spinner">⏳</span> <em>${safeModelName} đang suy luận (${words.toLocaleString('vi-VN')} từ • ~${tokens.toLocaleString('vi-VN')} tokens)...</em></div>`;
    }
    return '';
  }
}

function formatFinalThinkingResponse(currentThinking, currentContent, modelDisplayName = 'AI') {
  const hideThinking = isThinkingHidden();

  // Gộp mọi đoạn suy luận (reasoning_content + thinking/thought trong content) về một chuỗi duy nhất
  const mergedSegments = mergeThinkingSegments(currentThinking, currentContent);
  let displayThinking = mergedSegments.thinking;
  let displayContent = mergedSegments.content;

  // FAIL-SAFE CHỐNG LỖI CHỈ CÓ SUY LUẬN MÀ KHÔNG CÓ CÂU TRẢ LỜI:
  // Nếu mô hình chỉ xuất phần suy luận mà quên xuất câu trả lời người dùng,
  // chuyển ngay nội dung suy luận thành câu trả lời để người dùng luôn nhận được kết quả hoàn chỉnh!
  if (!displayContent.trim() && displayThinking.trim()) {
    displayContent = displayThinking.trim();
    displayThinking = '';
  }

  if (hideThinking) {
    return displayContent;
  } else {
    const thinkingBlock = buildThinkingDetailsHtml(displayThinking);
    return mergeAdjacentThinkingBlocks(
      thinkingBlock ? thinkingBlock + '\n\n' + displayContent : displayContent
    );
  }
}

function formatUpstreamError(raw, httpStatus) {
  const text = String(raw || '').trim();
  if (!text) return httpStatus ? `HTTP ${httpStatus}` : '';
  let msg = '';
  let code = '';
  try {
    const j = JSON.parse(text);
    msg = j?.error?.message || j?.message || j?.detail || '';
    const c = j?.error?.code ?? j?.error?.status ?? j?.code ?? j?.status;
    if (c !== undefined && c !== null && c !== '') code = String(c);
  } catch (_) {
    // Không phải JSON: bắt cặp "message"/"code" dạng text, còn lại coi là message
    const mMsg = text.match(/"message"\s*:\s*"([^"]+)"/i);
    const mCode = text.match(/"code"\s*:\s*"?([A-Za-z0-9_.-]+)"?/i);
    msg = mMsg ? mMsg[1] : text;
    if (mCode) code = mCode[1];
  }
  msg = String(msg).replace(/\s+/g, ' ').trim();
  if (msg.length > 300) msg = msg.slice(0, 297) + '…';
  if (!code && httpStatus) code = String(httpStatus);
  if (!msg) return code ? `HTTP ${code}` : '';
  return code ? `${msg} (${code})` : msg;
}

window.createStreamRenderer = createStreamRenderer;
window.formatThinkingResponse = formatThinkingResponse;
window.formatFinalThinkingResponse = formatFinalThinkingResponse;
window.formatUpstreamError = formatUpstreamError;

export {};
