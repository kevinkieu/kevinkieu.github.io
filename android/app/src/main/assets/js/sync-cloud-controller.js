/* ==========================================================================
   Jarvis AI - Gist Cloud Sync Controller (DOM refs, state, header status,
   mergeDynamicProviders). Wave C round 7: pure move from js/sync.js.
   Expose window.JarvisSyncCloudController = { configure, modalRefs,
   updateSyncHeaderStatus, mergeDynamicProviders, fetchGistData, pushGistData }
   ========================================================================== */

(function () {
  'use strict';

  let _cfg = null;
  function requireCfg() {
    if (!_cfg) throw new Error('sync-cloud-controller: configure() chưa gọi');
    return _cfg;
  }

  function configure(opts) {
    _cfg = opts;
  }

  // Modal DOM refs (lazily resolved from cfg)
  function modalRefs() {
    const c = requireCfg();
    return {
      cloudSyncModal: c.cloudSyncModal,
      gistPatInput: c.gistPatInput,
      gistIdInput: c.gistIdInput,
      gistStatusText: c.gistStatusText,
      gistLastTime: c.gistLastTime,
      gistAutoSyncToggle: c.gistAutoSyncToggle,
    };
  }

  /**
   * Cập nhật trạng thái đồng bộ Cloud Gist trên header (read-only: ls + DOM).
   */
  function updateSyncHeaderStatus() {
    const c = requireCfg();
    const $ = c.$;
    const ls = c.ls;
    const headerSyncBtn = $('btn-cloud-sync-header');
    const timeSpan = $('header-sync-time');
    if (!timeSpan) return;

    const rawTs = ls.getItem('jarvis_gist_last_sync_timestamp');
    if (!rawTs) {
      timeSpan.innerText = '';
      return;
    }

    const ts = parseInt(rawTs, 10);
    if (isNaN(ts) || ts <= 0) {
      timeSpan.innerText = '';
      return;
    }

    const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    let text = '';
    if (diffSec < 60) {
      text = 'Vừa xong';
    } else if (diffSec < 3600) {
      const mins = Math.floor(diffSec / 60);
      text = `${mins}p trước`;
    } else if (diffSec < 86400) {
      const hours = Math.floor(diffSec / 3600);
      text = `${hours}h trước`;
    } else {
      const days = Math.floor(diffSec / 86400);
      text = `${days}d trước`;
    }

    timeSpan.innerText = `(${text})`;
    const fullDate = ls.getItem('jarvis_gist_last_sync') || new Date(ts).toLocaleString('vi-VN');
    if (headerSyncBtn) {
      headerSyncBtn.title = `Đồng bộ Cloud Gist · Lần cuối: ${fullDate}`;
    }
  }

  /**
   * Hợp nhất Dynamic Providers 2 chiều (Cloud vs Local).
   * Trả true nếu đã import data từ Cloud.
   */
  function mergeDynamicProviders(remoteDP) {
    const c = requireCfg();
    const ls = c.ls;
    if (
      !remoteDP ||
      typeof remoteDP !== 'object' ||
      typeof window.DynamicProviders?.importConfig !== 'function'
    ) {
      return false;
    }
    const localTs =
      typeof window.DynamicProviders?.getUpdatedAt === 'function'
        ? window.DynamicProviders.getUpdatedAt()
        : parseInt(ls.getItem('jarvis_dynamic_providers_updated_at') || '0', 10) || 0;
    const cloudTs = parseInt(remoteDP.updatedAt || '0', 10) || 0;
    const cloudHasData =
      Object.keys(remoteDP.providers || {}).length > 0 ||
      Object.keys(remoteDP.models || {}).length > 0;

    // Cloud mới hơn: thay thế toàn bộ (additions + modifications + deletions).
    if (cloudHasData && cloudTs > 0 && cloudTs > localTs) {
      window.DynamicProviders.importConfig(remoteDP, { merge: false });
      return true;
    }

    // Legacy: cả hai phía đều không có timestamp -> chỉ thêm mục Cloud có mà máy chưa có.
    if (cloudHasData && localTs === 0 && cloudTs === 0) {
      const localDP =
        (typeof window.DynamicProviders.exportConfig === 'function'
          ? window.DynamicProviders.exportConfig(false)
          : null) || {};
      const localProv = localDP.providers || {};
      const localModels = localDP.models || {};
      const missingDP = { providers: {}, models: {} };
      Object.entries(remoteDP.providers || {}).forEach(([id, p]) => {
        if (!localProv[id]) missingDP.providers[id] = p;
        else if (p.usage && typeof window.saveProviderUsage === 'function') {
          window.saveProviderUsage(id, p.usage);
        }
      });
      Object.entries(remoteDP.models || {}).forEach(([id, m]) => {
        if (!localModels[id]) missingDP.models[id] = m;
      });
      const nProv = Object.keys(missingDP.providers).length;
      const nModel = Object.keys(missingDP.models).length;
      if (nProv || nModel) {
        window.DynamicProviders.importConfig(missingDP, { merge: true });
        return true;
      }
      return false;
    }

    // Local mới hơn hoặc bằng: không import provider/model từ Cloud; giữ trạng thái local.
    // Chỉ restore usage cho provider đã có (không import providers/models).
    if (remoteDP.providers) {
      Object.entries(remoteDP.providers).forEach(([id, p]) => {
        if (
          typeof window.DynamicProviders?.getProvider === 'function' &&
          window.DynamicProviders.getProvider(id) &&
          p.usage &&
          typeof window.saveProviderUsage === 'function'
        ) {
          window.saveProviderUsage(id, p.usage);
        }
      });
    }
    return false;
  }

  // Aliases for gist transport (delegated from sync.js via cfg)
  function fetchGistData() {
    return requireCfg().fetchGistData.apply(null, arguments);
  }
  function pushGistData() {
    return requireCfg().pushGistData.apply(null, arguments);
  }

  window.JarvisSyncCloudController = {
    configure,
    modalRefs,
    updateSyncHeaderStatus,
    mergeDynamicProviders,
    fetchGistData,
    pushGistData,
  };
})();
