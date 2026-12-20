/* ==========================================================================
   Jarvis AI - Modal Lifecycle
   Trích từ js/app.js: closeModals + backdrop/close-btn/Escape + focus trap
   (lines ~1336-1524) và closeActiveModal (lines ~2779-2947).
   Pure move, zero behavior change.
   Module tự cài listeners khi load (điều hướng qua module-loader).
   ========================================================================== */

export function closeModals() {
  if (typeof closeModals !== 'undefined') window.closeModals = closeModals;
  document
    .querySelectorAll(
      '.modal-box, #command-palette-modal, #daily-briefing-modal, #share-target-modal'
    )
    .forEach(m => {
      if (m.tagName === 'DIALOG') window.__jarvisCloseModalDialog?.(m);
      else m.style.display = 'none';
    });
  const overlay = window.oLay;
  if (overlay) overlay.style.display = 'none';
  if (typeof window.closeTTSStudioModal === 'function') window.closeTTSStudioModal();
}

export function setupModalLifecycle() {
  window.oLay = $('modal-overlay');
  const oLay = window.oLay;
  document.addEventListener('click', e => {
    const t = /** @type {any} */ (e.target);
    const closeButton = t && typeof t.closest === 'function' ? t.closest('.close-btn') : null;
    if (!closeButton) return;
    const dialog = closeButton.closest('dialog');
    if (dialog) {
      e.preventDefault();
      e.stopPropagation();
      if (
        window.__jarvisTopModalDialog?.() === dialog &&
        typeof window.closeActiveModal === 'function'
      ) {
        window.closeActiveModal();
      }
      return;
    }
    closeModals();
  });
  if (oLay)
    oLay.onclick = () => {
      if (window.__jarvisTopModalDialog?.()) window.closeActiveModal?.();
      else closeModals();
    };

  // Accessibility (Phase 7): Escape đóng modal đang mở, giống phím Back của Android.
  // closeActiveModal() trả về false khi không có modal nào mở nên không cản trở
  // các handler Escape khác (Command Palette, thanh hành động tin nhắn…).
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || e.defaultPrevented) return;
    if (typeof window.closeActiveModal === 'function' && window.closeActiveModal()) {
      e.preventDefault();
      return;
    }
    // Fallback: đóng bất kỳ role="dialog" nào còn hiển thị (file library, camera,
    // bulk edit… chưa có hàm close riêng trong closeActiveModal).
    const dlg = window.__jarvisFindOpenDialog && window.__jarvisFindOpenDialog();
    if (dlg) {
      e.preventDefault();
      if (dlg.tagName === 'DIALOG') window.__jarvisCloseModalDialog?.(dlg);
      else {
        dlg.style.display = 'none';
        const ov = $('modal-overlay');
        if (ov) ov.style.display = 'none';
      }
      if (window.__jarvisRefreshDialogTrap) window.__jarvisRefreshDialogTrap();
    }
  });

  // ==========================================================================
  // FOCUS TRAP cho modal role="dialog" (Phase 7 slice 2)
  // - Tab / Shift+Tab luân chuyển trong modal đang mở.
  // - Escape: xử lý ở handler phía trên (closeActiveModal + fallback).
  // - Khi modal đóng: trả focus về phần tử đã focus trước khi mở.
  // ==========================================================================
  const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  let activeDialog = null;
  let previouslyFocused = null;
  let scheduled = false;

  function isVisible(el) {
    if (!el || el.hasAttribute('hidden')) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  }

  function findOpenDialog() {
    // Ưu tiên dialog cuối cùng trong stack native; các modal cũ giữ focus trap hiện tại.
    const topModal = window.__jarvisTopModalDialog?.();
    if (topModal) return topModal;
    // Chỉ trap các modal hệ thống (.modal-box role="dialog"). Các overlay do Svelte
    // quản lý (Command palette .cp-overlay, ConfirmModal .cm-overlay, Model picker
    // popover) tự xử lý focus/Escape của chúng.
    const dialogs = document.querySelectorAll('.modal-box[role="dialog"]');
    for (let i = dialogs.length - 1; i >= 0; i--) {
      if (isVisible(dialogs[i])) return dialogs[i];
    }
    return null;
  }

  function focusables(dlg) {
    return Array.from(dlg.querySelectorAll(FOCUSABLE))
      .filter(isVisible)
      .filter(
        el =>
          !el.hasAttribute('data-focus-skip') &&
          !el.classList.contains('cp-backdrop') &&
          !el.classList.contains('cm-backdrop')
      );
  }

  function refresh() {
    scheduled = false;
    const dlg = findOpenDialog();
    if (dlg === activeDialog) return;
    if (!dlg) {
      // modal đã đóng -> trả focus
      const prev = previouslyFocused;
      activeDialog = null;
      previouslyFocused = null;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
        try {
          prev.focus();
        } catch (_) {
          /* noop */
        }
      }
      return;
    }
    if (!activeDialog) previouslyFocused = document.activeElement;
    activeDialog = dlg;
    if (!dlg.contains(document.activeElement)) {
      const list = focusables(dlg);
      if (list.length) {
        try {
          list[0].focus();
        } catch (_) {
          /* noop */
        }
      } else {
        try {
          dlg.setAttribute('tabindex', '-1');
          dlg.focus();
        } catch (_) {
          /* noop */
        }
      }
    }
  }

  function scheduleRefresh() {
    if (scheduled) return;
    scheduled = true;
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(refresh);
    else setTimeout(refresh, 16);
  }

  window.__jarvisFindOpenDialog = findOpenDialog;
  window.__jarvisRefreshDialogTrap = scheduleRefresh;

  document.addEventListener(
    'keydown',
    e => {
      if (e.key !== 'Tab' || !activeDialog) return;
      const list = focusables(activeDialog);
      if (!list.length) {
        e.preventDefault();
        return;
      }
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;
      const inside = activeDialog.contains(active);
      if (e.shiftKey) {
        if (!inside || active === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (!inside || active === last) {
        e.preventDefault();
        first.focus();
      }
    },
    true
  );

  const mo = new MutationObserver(scheduleRefresh);
  mo.observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class', 'hidden'],
  });
}

export function closeActiveModal() {
  // Native dialog stack: chỉ đóng top dialog, không để Settings/cha còn inert.
  const topDialog = window.__jarvisTopModalDialog?.();
  if (topDialog) {
    if (typeof topDialog.__jarvisCloseHandler === 'function') {
      topDialog.__jarvisCloseHandler();
    } else if (
      topDialog.classList.contains('jarvis-confirm-dialog') &&
      typeof window.__jarvisCancelConfirmDialog === 'function'
    ) {
      window.__jarvisCancelConfirmDialog();
    } else {
      window.__jarvisCloseModalDialog?.(topDialog);
    }
    return true;
  }
  // Fallback cho DOM cũ trong lúc partial/module chưa được nâng cấp.
  const editPersona = $('persona-edit-modal');
  if (editPersona && editPersona.style.display === 'flex') {
    if (
      window.JarvisPersonaStore &&
      typeof window.JarvisPersonaStore.closeEditModal === 'function'
    ) {
      window.JarvisPersonaStore.closeEditModal();
    } else {
      editPersona.style.display = 'none';
      const ov = $('modal-overlay');
      if (ov) ov.style.display = 'none';
    }
    return true;
  }
  const personas = $('personas-modal');
  if (personas && personas.style.display === 'flex') {
    if (
      window.JarvisPersonaStore &&
      typeof window.JarvisPersonaStore.closePersonasModal === 'function'
    ) {
      window.JarvisPersonaStore.closePersonasModal();
    } else {
      personas.style.display = 'none';
      const ov = $('modal-overlay');
      if (ov) ov.style.display = 'none';
    }
    return true;
  }
  const maxFormModalEl = $('max-form-modal');
  if (maxFormModalEl && (maxFormModalEl.open || maxFormModalEl.style.display === 'flex')) {
    if (typeof window.closeMaxFormModal === 'function') window.closeMaxFormModal();
    else {
      window.__jarvisCloseModalDialog?.(maxFormModalEl);
    }
    return true;
  }
  const maxMedModalEl = $('max-medication-modal');
  if (maxMedModalEl && (maxMedModalEl.open || maxMedModalEl.style.display === 'flex')) {
    if (typeof window.closeMedicationModal === 'function') window.closeMedicationModal();
    else {
      window.__jarvisCloseModalDialog?.(maxMedModalEl);
    }
    return true;
  }
  const ttsModalEl = $('tts-studio-modal');
  if (ttsModalEl && (ttsModalEl.open || ttsModalEl.style.display === 'flex')) {
    if (typeof window.closeTTSStudioModal === 'function') window.closeTTSStudioModal();
    else {
      window.__jarvisCloseModalDialog?.(ttsModalEl);
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  if ($('knowledge-modal') && $('knowledge-modal').style.display === 'flex') {
    if (typeof window.closeKnowledgeModal === 'function') window.closeKnowledgeModal();
    else {
      $('knowledge-modal').style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  if ($('settings-modal') && $('settings-modal').style.display === 'flex') {
    $('settings-modal').style.display = 'none';
    $('modal-overlay').style.display = 'none';
    return true;
  }
  if ($('key-quota-modal') && $('key-quota-modal').style.display === 'block') {
    if (typeof window.closeKeyQuotaModal === 'function') window.closeKeyQuotaModal();
    else $('key-quota-modal').style.display = 'none';
    return true;
  }
  const fileLibraryModalEl = $('file-library-modal');
  if (
    fileLibraryModalEl &&
    (fileLibraryModalEl.open || fileLibraryModalEl.style.display === 'flex')
  ) {
    if (fileLibraryModalEl.open) window.__jarvisCloseModalDialog?.(fileLibraryModalEl);
    else {
      fileLibraryModalEl.style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  const searchModalEl = $('search-modal');
  if (searchModalEl && (searchModalEl.open || searchModalEl.style.display === 'flex')) {
    if (searchModalEl.open) window.__jarvisCloseModalDialog?.(searchModalEl);
    else {
      searchModalEl.style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  if (
    $('daily-briefing-modal') &&
    ($('daily-briefing-modal').style.display === 'flex' ||
      $('daily-briefing-modal').style.display === 'block')
  ) {
    $('daily-briefing-modal').style.display = 'none';
    $('modal-overlay').style.display = 'none';
    return true;
  }
  const promptLibraryModalEl = $('prompt-library-modal');
  if (
    promptLibraryModalEl &&
    (promptLibraryModalEl.open || promptLibraryModalEl.style.display === 'flex')
  ) {
    if (promptLibraryModalEl.open) window.__jarvisCloseModalDialog?.(promptLibraryModalEl);
    else {
      promptLibraryModalEl.style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  const shareTargetModalEl = $('share-target-modal');
  if (
    shareTargetModalEl &&
    (shareTargetModalEl.open || shareTargetModalEl.style.display === 'block')
  ) {
    if (shareTargetModalEl.open) window.__jarvisCloseModalDialog?.(shareTargetModalEl);
    else {
      shareTargetModalEl.style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  if ($('command-palette-modal') && $('command-palette-modal').style.display === 'block') {
    $('command-palette-modal').style.display = 'none';
    $('modal-overlay').style.display = 'none';
    return true;
  }
  const liveCallModalEl = $('live-call-modal');
  if (liveCallModalEl && (liveCallModalEl.open || liveCallModalEl.style.display === 'flex')) {
    if (typeof window.endLiveCall === 'function') window.endLiveCall();
    else {
      window.__jarvisCloseModalDialog?.(liveCallModalEl);
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  const liveTranslateModalEl = $('live-translate-modal');
  if (
    liveTranslateModalEl &&
    (liveTranslateModalEl.open || liveTranslateModalEl.style.display === 'flex')
  ) {
    if (typeof window.closeLiveTranslateModal === 'function') window.closeLiveTranslateModal();
    else {
      window.__jarvisCloseModalDialog?.(liveTranslateModalEl);
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  return false;
}

// ---------------------------------------------------------------------------
// Tự khởi tạo khi module load: cài listeners + gắn window references.
// (Tương đương với việc app.js cũ chạy trực tiếp các khối này.)
// ---------------------------------------------------------------------------
window.closeModals = closeModals;
window.closeActiveModal = closeActiveModal;
if (typeof document !== 'undefined' && document.body) {
  setupModalLifecycle();
} else if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => setupModalLifecycle(), { once: true });
}
