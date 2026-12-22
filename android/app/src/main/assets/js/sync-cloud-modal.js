/* ==========================================================================
   Jarvis AI - Gist Cloud Sync Modal & Auto-Sync Module (Wave C, round 6)
   Tách từ js/sync.js: modal cloud-sync (open/close + wiring), scheduleAutoSync,
   updateSyncHeaderStatus init/setInterval, startup auto-sync setTimeout.
   Classic IIFE, LAZY trong build-web. Pure move, zero behavior change.
   ========================================================================== */

(function () {
  'use strict';

  const $ = id => document.getElementById(id);

  let _deps = null;
  let _autoSyncTimer = null;

  function configure(opts) {
    _deps = opts;
  }

  // Tự động lên lịch đồng bộ ngầm (Debounced Auto-Sync)
  function scheduleAutoSync(delay = 10000) {
    const d = _deps;
    if (!d) return;
    if (d.isSyncing()) return;
    if (d.gistRateLimitedUntil() && Date.now() < d.gistRateLimitedUntil()) return;
    if (d.gistRateLimitedUntil() && Date.now() >= d.gistRateLimitedUntil()) {
      d.clearGistRateLimited();
    }
    if (d.ls.getItem('jarvis_auto_sync_cloud') === 'false') return;
    const pat = (d.ls.getItem('jarvis_gist_pat') || '').trim();
    const gistId = (d.ls.getItem('jarvis_gist_id') || '').trim();
    if (!pat || !gistId) return;

    clearTimeout(_autoSyncTimer);
    _autoSyncTimer = setTimeout(() => {
      if (d.isSyncing()) return;
      console.log('[Auto-Sync] Đang tự động đồng bộ ngầm dữ liệu mới lên Cloud...');
      d.performSmartSync({ silent: true }).catch(() => {});
    }, delay);
  }

  function closeCloudSyncModal() {
    const d = _deps;
    if (!d) return false;
    if (!d.cloudSyncModal) return false;
    if (d.cloudSyncModal.open && window.__jarvisTopModalDialog?.() !== d.cloudSyncModal)
      return false;
    return window.__jarvisCloseModalDialog?.(d.cloudSyncModal);
  }

  const openCloudSyncModal = () => {
    const d = _deps;
    if (!d) return;
    const {
      cloudSyncModal,
      oLay,
      gistPatInput,
      gistIdInput,
      gistAutoSyncToggle,
      gistStatusText,
      gistLastTime,
      ls,
      showToast,
    } = d;

    if (!cloudSyncModal.__jarvisDialogEventsBound) {
      cloudSyncModal.__jarvisDialogEventsBound = true;
      cloudSyncModal.addEventListener('click', e => {
        if (e.target === cloudSyncModal && window.__jarvisTopModalDialog?.() === cloudSyncModal)
          closeCloudSyncModal();
      });
      cloudSyncModal.addEventListener('cancel', e => {
        e.preventDefault();
        if (window.__jarvisTopModalDialog?.() === cloudSyncModal) closeCloudSyncModal();
      });
      const closeBtn = cloudSyncModal.querySelector('.close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          if (window.__jarvisTopModalDialog?.() === cloudSyncModal) closeCloudSyncModal();
        });
      }
    }

    window.__jarvisOpenModalDialog?.(cloudSyncModal);
    if (oLay && cloudSyncModal.dataset.jarvisDialogFallback === 'true')
      oLay.style.display = 'block';
    gistPatInput.value = ls.getItem('jarvis_gist_pat') || '';
    gistIdInput.value = ls.getItem('jarvis_gist_id') || '';

    if (gistAutoSyncToggle) {
      gistAutoSyncToggle.checked = ls.getItem('jarvis_auto_sync_cloud') !== 'false';
      gistAutoSyncToggle.onchange = () => {
        ls.setItem('jarvis_auto_sync_cloud', gistAutoSyncToggle.checked ? 'true' : 'false');
        showToast(
          gistAutoSyncToggle.checked
            ? 'Đã bật tự động đồng bộ 2 chiều ngầm!'
            : 'Đã tắt tự động đồng bộ ngầm',
          'info'
        );
        if (gistAutoSyncToggle.checked) scheduleAutoSync(5000);
      };
    }

    const last = ls.getItem('jarvis_gist_last_sync');
    if (last) {
      gistStatusText.innerText = 'Đã kết nối Gist';
      gistStatusText.style.color = '#10b981';
      gistLastTime.innerText = `Lần cuối: ${last}`;
    } else {
      gistStatusText.innerText = 'Chưa đồng bộ';
      gistStatusText.style.color = 'var(--text-muted)';
      gistLastTime.innerText = '--:--';
    }
  };

  // Wiring button open/close modal cloud-sync
  function wireCloudModal() {
    const d = _deps;
    if (!d) return;
    window.openCloudSyncModal = openCloudSyncModal;
    window.closeCloudSyncModal = closeCloudSyncModal;

    if ($('btn-open-cloud-sync')) $('btn-open-cloud-sync').onclick = openCloudSyncModal;
    if ($('btn-cloud-sync-header')) $('btn-cloud-sync-header').onclick = openCloudSyncModal;
    if ($('btn-cloud-sync-chip')) $('btn-cloud-sync-chip').onclick = openCloudSyncModal;

    const wireCloudFromSettings = () => {
      const btn = $('btn-open-cloud-from-settings');
      if (btn) {
        btn.onclick = () => {
          if (typeof window.closeSettingsModal === 'function') window.closeSettingsModal();
          else {
            const sm = $('settings-modal');
            if (sm) sm.style.display = 'none';
          }
          openCloudSyncModal();
        };
      }
    };
    wireCloudFromSettings();
    document.addEventListener('jarvis:partial-injected', e => {
      if (e.detail?.name === 'settings') wireCloudFromSettings();
    });

    // Tự động cập nhật nhãn thời gian đồng bộ trên thanh tiêu đề
    d.updateSyncHeaderStatus();
    setInterval(d.updateSyncHeaderStatus, 60000);

    // Startup auto-sync (1 lần duy nhất sau 5 giây)
    setTimeout(() => {
      if (
        d.ls.getItem('jarvis_auto_sync_cloud') !== 'false' &&
        d.ls.getItem('jarvis_gist_pat') &&
        d.ls.getItem('jarvis_gist_id')
      ) {
        console.log('[Auto-Sync] Kiểm tra và đồng bộ ngầm khi mở app...');
        d.performSmartSync({ silent: true })
          .catch(() => {})
          .finally(() => {
            window.__jarvisStartupSyncDone = true;
            window.dispatchEvent(new Event('jarvis:startup-sync-done'));
          });
      } else {
        window.__jarvisStartupSyncDone = true;
        window.dispatchEvent(new Event('jarvis:startup-sync-done'));
      }
    }, 5000);
  }

  window.JarvisSyncCloudModal = {
    configure,
    wireCloudModal,
    openCloudSyncModal,
    closeCloudSyncModal,
    scheduleAutoSync,
  };
})();
