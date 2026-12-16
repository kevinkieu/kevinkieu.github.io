/* ==========================================================================
   Jarvis AI - View Transitions helper (Wave 3A)
   Wrapper an toàn quanh document.startViewTransition:
     - feature-detect; trình duyệt/WebView cũ không có API -> chạy update ngay
     - tôn trọng prefers-reduced-motion
     - không bao giờ để lỗi transition làm hỏng thay đổi theme/panel
   ========================================================================== */
(function () {
  'use strict';

  function supported() {
    return typeof document !== 'undefined' && typeof document.startViewTransition === 'function';
  }

  function prefersReducedMotion() {
    try {
      return (
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    } catch (_) {
      return false;
    }
  }

  // Giữ quyết định 2026-12-01: không chạy cross-fade toàn document trên mobile/cảm ứng/APK.
  function isMobileOrTouch() {
    try {
      if (typeof window === 'undefined') return false;
      if (window.JarvisNativeBridge && window.JarvisNativeBridge.isNativeApp) return true;
      if (window.location && window.location.origin === 'https://appassets.androidplatform.net') {
        return true;
      }
      if (typeof window.matchMedia === 'function') {
        if (window.matchMedia('(pointer: coarse)').matches) return true;
        if (window.matchMedia('(hover: none)').matches) return true;
        if (window.matchMedia('(max-width: 768px)').matches) return true;
      }
      return typeof window.innerWidth === 'number' && window.innerWidth <= 768;
    } catch (_) {
      return false;
    }
  }

  function run(update, opts) {
    if (typeof update !== 'function') return undefined;
    const options = opts || {};
    if (options.enabled === false || !supported() || prefersReducedMotion() || isMobileOrTouch()) {
      return update();
    }
    let applied = false;
    const applyOnce = () => {
      if (applied) return undefined;
      applied = true;
      try {
        return update();
      } catch (err) {
        console.warn('[ViewTransition] update lỗi, đã áp dụng fallback:', err);
        return undefined;
      }
    };
    try {
      const vt = document.startViewTransition(applyOnce);
      if (vt && typeof vt === 'object') {
        // ready/updateCallbackDone/finished có thể reject khi browser skip transition
        // (vd. bấm đổi theme liên tiếp) — nuốt để không thành unhandled rejection/pageerror.
        const swallow = p => {
          if (p && typeof p.catch === 'function') p.catch(() => {});
        };
        swallow(vt.ready);
        swallow(vt.updateCallbackDone);
        if (vt.finished && typeof vt.finished.then === 'function') {
          // Chốt an toàn: nếu transition bị skip trước khi updateCallback chạy, vẫn áp thay đổi.
          vt.finished.then(
            () => applyOnce(),
            () => applyOnce()
          );
        }
      }
      return vt;
    } catch (err) {
      return applyOnce();
    }
  }

  const api = { supported, prefersReducedMotion, isMobileOrTouch, run };
  if (typeof window !== 'undefined') window.JarvisViewTransition = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
