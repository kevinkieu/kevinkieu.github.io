/* ==========================================================================
   Jarvis AI - Thông báo (toast + Notification API) tách từ app.js (Giai đoạn 6)
   ========================================================================== */
(function () {
  'use strict';
  let tTO;

  function showToast(m, t = 'success') {
    clearTimeout(tTO);
    const toast = DOM.toast;
    toast.innerText = m;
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
