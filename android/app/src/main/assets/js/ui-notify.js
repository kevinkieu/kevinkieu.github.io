/* ==========================================================================
   Jarvis AI - Thông báo (toast + Notification API) tách từ app.js (Giai đoạn 6)
   ========================================================================== */
(function () {
  'use strict';
  let tTO;

  // Ánh xạ mã lỗi API (HTTP status) sang câu ngắn gọn tiếng Việt.
  // Chỉ ánh xạ lỗi DAI (> LONG_ERROR_LEN): toast hiển thị "Lỗi <mã>, <câu ngắn>."
  // Tin nhắn ngắn (UI thông thường) giữ nguyên, không ánh xạ.
  // Raw error luôn được ghi console.error và toàn bộ văn bản gốc giữ trong toast.title.
  const LONG_ERROR_LEN = 100;

  const ERROR_TEXT_BY_CODE = {
    400: 'yêu cầu không hợp lệ',
    401: 'key không có quyền',
    403: 'key không có quyền',
    404: 'không tìm thấy model',
    408: 'hết thời gian chờ',
    413: 'nội dung quá dài',
    419: 'quá giới hạn, thử lại sau',
    429: 'quá giới hạn, thử lại sau',
    500: 'máy chủ lỗi',
    502: 'máy chủ lỗi',
    503: 'máy chủ lỗi',
    504: 'hết thời gian chờ',
  };

  const ERROR_CODE_RE = /\b(400|401|403|404|408|413|419|429|500|502|503|504)\b/;

  function mapFriendlyError(msg) {
    const s = String(msg || '');
    // Tin nhắn ngắn: hiển thị nguyên bản, không ánh xạ sang mã lỗi.
    if (s.length <= LONG_ERROR_LEN) return null;
    const m = s.match(ERROR_CODE_RE);
    const code = m ? m[1] : null;
    const text = code ? ERROR_TEXT_BY_CODE[Number(code)] : null;
    console.error('[Gemini API] raw error (giữ nguyên, không hiển thị lên UI):', s);
    if (text) return `Lỗi ${code}, ${text}.`;
    // Mã có nhưng không trong bảng (hoặc không có mã): thông báo chung, ngắn gọn.
    return `Lỗi ${code ? code : 'không rõ'}, thử lại sau.`;
  }

  function showToast(m, t = 'success') {
    clearTimeout(tTO);
    const toast = DOM.toast;
    let msg = String(m || '');
    // Toast loại danger: ánh xạ friendly nếu khớp; raw luôn được lưu trong console (trên) và trong title.
    if (t === 'danger') {
      const friendly = mapFriendlyError(msg);
      if (friendly) msg = friendly;
    }
    toast.innerText = msg;
    toast.title = String(m || ''); // toàn bộ văn bản gốc, truy cập qua tooltip / long-press
    toast.className = `toast ${t} show`;
    // Đưa toast về cuối <body>: trong top layer (Popover API) các phần tử xếp
    // theo thứ tự tài liệu, nên toast cuối cùng sẽ vẽ sau mọi native <dialog>
    // (bao gồm cả backdrop) thay vì bị ẩn sau panel dialog. z-index allein
    // không thắng top-layer backdrop của dialog.
    document.body.appendChild(toast);
    if (typeof toast.showPopover === 'function') toast.showPopover();
    tTO = setTimeout(() => {
      toast.classList.remove('show');
      if (typeof toast.hidePopover === 'function') toast.hidePopover();
    }, 3200);
  }

  async function notifyUser(title, body, tag) {
    try {
      if (!('Notification' in window)) return false;
      if (Notification.permission === 'default') {
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') return false;
      }
      if (Notification.permission !== 'granted') return false;
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({
          type: 'SHOW_NOTIFICATION',
          title: title || 'Jarvis AI',
          body: body || '',
          tag: tag || 'jarvis',
        });
        return true;
      }
      new Notification(title || 'Jarvis AI', { body: body || '', tag: tag || 'jarvis' });
      return true;
    } catch (e) {
      console.warn('[notifyUser] lỗi:', e);
      return false;
    }
  }

  window.showToast = showToast;
  window.notifyUser = notifyUser;
})();
