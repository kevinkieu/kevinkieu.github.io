/* ==========================================================================
   Jarvis AI - Gist Sync Merge Core Module
   Tách khỏi js/sync.js (Wave C god-file split): 3-way merge primitives
   (readSyncMap, writeSyncMap, normVal, decVal, resolveSyncValue), snapshot và
   merge key cấu hình (collectKeySnapshot, collectRemoteKeyMap, applySyncedKey,
   mergeRemoteKeySettings), bump timestamp settings/key và danh sách vector id
   đã xoá. Dùng dependency injection từ js/sync.js để giữ nguyên hành vi:
   key JVENC_/ENC_ được giải mã trước khi so sánh, không đổi thứ tự merge và
   không ghi đè model của phiên đang hoạt động (settings merge lo phần đó).
   ========================================================================== */

(function () {
  'use strict';

  let deps = null;

  function configure(next) {
    deps = next || {};
    // Settings merge (Wave C) vẫn ở js/sync-settings-merge.js, nạp trước module này.
    const s = window.JarvisSyncSettingsMerge;
    if (s && typeof s.configure === 'function') {
      s.configure({
        ls: deps.ls,
        getDOM: deps.getDOM,
        normVal,
        resolveSyncValue,
        readSyncMap,
        writeSyncMap,
      });
    }
  }

  function requireDeps() {
    if (!deps) throw new Error('[SyncMergeCore] chưa được configure từ js/sync.js');
    return deps;
  }

  // ===== 3-WAY MERGE CHO CẤU HÌNH & KEY (thay luật "ô trống thì nhận") =====
  const readSyncMap = key => {
    try {
      const o = JSON.parse(requireDeps().ls.getItem(key) || '{}');
      return o && typeof o === 'object' ? o : {};
    } catch (_) {
      return {};
    }
  };
  const writeSyncMap = (key, obj) => {
    try {
      requireDeps().ls.setItem(key, JSON.stringify(obj || {}));
    } catch (_) {}
  };
  const normVal = v => (v === undefined || v === null ? '' : String(v));
  const decVal = v => {
    let s = normVal(v);
    if (s.startsWith('JVENC_') || s.startsWith('ENC_'))
      s = String(requireDeps().deobfuscateKey(s) || '').trim();
    return s;
  };
  const resolveSyncValue = (local, remote, base, localTs, remoteTs) => {
    const L = normVal(local),
      R = normVal(remote),
      B = base === undefined || base === null ? null : normVal(base);
    if (L === R) return { value: L, changed: false };
    if (B === null) {
      if (R) return { value: R, changed: true };
      return { value: L, changed: false };
    }
    if (L === B) return { value: R, changed: true };
    if (R === B) return { value: L, changed: false };
    if ((remoteTs || 0) > (localTs || 0)) return { value: R, changed: true };
    return { value: L, changed: false };
  };
  // Settings merge (Wave C): tách sang js/sync-settings-merge.js, nạp trước sync.js
  // trong module-loader. Model đồng bộ chỉ ghi jarvis_global_model (mặc định cho
  // phiên mới), KHÔNG ghi đè #model-select của phiên đang hoạt động.
  const syncSettingsMerge = () => window.JarvisSyncSettingsMerge;
  const collectSettingsSnapshot = () => syncSettingsMerge().collectSettingsSnapshot();
  const applySyncedSetting = (key, value) => syncSettingsMerge().applySyncedSetting(key, value);
  const mergeRemoteSettings = (remoteSettings, remoteTs) =>
    syncSettingsMerge().mergeRemoteSettings(remoteSettings, remoteTs);

  const BUILTIN_KEY_PROVIDERS = ['openrouter', 'explabs', 'nvidia', 'cohere', 'sensenova'];
  function collectKeySnapshot() {
    const d = requireDeps();
    const out = {};
    for (let i = 1; i <= 10; i++) {
      out['jarvis_api_' + i] = normVal(
        d.ls.getItem('jarvis_api_' + i) || d.ls.getItem('huanmu_api_' + i) || ''
      );
      out['jarvis_api_name_' + i] = normVal(
        d.ls.getItem('jarvis_api_name_' + i) || d.ls.getItem('huanmu_api_name_' + i) || ''
      );
    }
    BUILTIN_KEY_PROVIDERS.forEach(pid => {
      const cnt = d.getProviderKeyCount(pid);
      const kp = d.getProviderKeyPrefix(pid);
      const np = d.getProviderKeyNamePrefix(pid);
      for (let i = 1; i <= cnt; i++) {
        out[kp + '_' + i] = normVal(d.ls.getItem(kp + '_' + i) || '');
        out[np + '_' + i] = normVal(d.ls.getItem(np + '_' + i) || '');
      }
    });
    try {
      const dp = window.DynamicProviders?.exportConfig?.(false) || {};
      Object.entries(dp.providers || {}).forEach(([id, p]) => {
        const cnt = Math.min(Math.max(parseInt(p.keyCount, 10) || 0, 0), 10);
        const kp = p.keyPrefix || 'jarvis_provider_' + id + '_api';
        const np = p.keyNamePrefix || 'jarvis_provider_' + id + '_name';
        for (let i = 1; i <= cnt; i++) {
          out[kp + '_' + i] = normVal(d.ls.getItem(kp + '_' + i) || '');
          out[np + '_' + i] = normVal(d.ls.getItem(np + '_' + i) || '');
        }
      });
    } catch (_) {}
    try {
      Object.entries(d.getExternalConfigsObj(false) || {}).forEach(([k, v]) => {
        out[k] = normVal(v);
      });
    } catch (_) {}
    return out;
  }
  function collectRemoteKeyMap(settings) {
    const d = requireDeps();
    const out = {};
    const s = settings || {};
    for (let i = 0; i < 10; i++) {
      out['jarvis_api_' + (i + 1)] = decVal((s.keys || [])[i]);
      out['jarvis_api_name_' + (i + 1)] = normVal((s.keyNames || [])[i]);
    }
    const builtinMap = {
      openrouter: { keys: s.openRouterKeys, names: s.openRouterKeyNames, pid: 'openrouter' },
      explabs: { keys: s.explabsKeys, names: s.explabsKeyNames, pid: 'explabs' },
      nvidia: { keys: s.nvidiaKeys, names: s.nvidiaKeyNames, pid: 'nvidia' },
      cohere: { keys: s.cohereKeys, names: s.cohereKeyNames, pid: 'cohere' },
      sensenova: { keys: s.sensenovaKeys, names: s.sensenovaKeyNames, pid: 'sensenova' },
    };
    Object.values(builtinMap).forEach(({ keys, names, pid }) => {
      const cnt = d.getProviderKeyCount(pid);
      const kp = d.getProviderKeyPrefix(pid);
      const np = d.getProviderKeyNamePrefix(pid);
      for (let i = 0; i < cnt; i++) {
        out[kp + '_' + (i + 1)] = decVal((keys || [])[i]);
        out[np + '_' + (i + 1)] = normVal((names || [])[i]);
      }
    });
    const dp = s.dynamicProviders || {};
    Object.entries(dp.providers || {}).forEach(([id, p]) => {
      const cnt = Math.min(Math.max(parseInt(p.keyCount, 10) || 0, 0), 10);
      const kp = p.keyPrefix || 'jarvis_provider_' + id + '_api';
      const np = p.keyNamePrefix || 'jarvis_provider_' + id + '_name';
      const keys = p.keys || [];
      const names = p.keyNames || [];
      for (let i = 0; i < cnt; i++) {
        out[kp + '_' + (i + 1)] = decVal(keys[i]);
        out[np + '_' + (i + 1)] = normVal(names[i]);
      }
    });
    const ext = s.externalConfigs || {};
    Object.entries(ext).forEach(([k, v]) => {
      out[k] = decVal(v);
    });
    return out;
  }
  function applySyncedKey(storageKey, value) {
    const ls = requireDeps().ls;
    const v = normVal(value);
    ls.setItem(storageKey, v);
    if (/^jarvis_api_(\d+)$/.test(storageKey)) {
      const i = +RegExp.$1;
      ls.setItem('huanmu_api_' + i, v);
    }
    if (/^jarvis_api_name_(\d+)$/.test(storageKey)) {
      const i = +RegExp.$1;
      ls.setItem('huanmu_api_name_' + i, v);
    }
  }
  function mergeRemoteKeySettings(settings, remoteTs) {
    const local = collectKeySnapshot();
    const base = readSyncMap('jarvis_key_snapshot');
    const localTs = readSyncMap('jarvis_key_updated_at');
    const remote = collectRemoteKeyMap(settings);
    const rt = remoteTs || {};
    let changedLocal = 0;
    let localAhead = false;
    Object.keys(local).forEach(k => {
      if (!(k in remote)) remote[k] = '';
    });
    Object.keys(remote).forEach(k => {
      if (!(k in local)) local[k] = '';
    });
    Object.keys(local).forEach(k => {
      const r = resolveSyncValue(local[k], remote[k], base[k], localTs[k], rt[k]);
      if (r.value !== normVal(local[k])) {
        applySyncedKey(k, r.value);
        changedLocal++;
      }
      if (r.value !== normVal(remote[k])) localAhead = true;
    });
    Object.keys(remote).forEach(k => {
      if (k in local) return;
      const r = resolveSyncValue('', remote[k], undefined, 0, rt[k]);
      if (r.value !== '') {
        applySyncedKey(k, r.value);
        changedLocal++;
      }
      if (r.value !== normVal(remote[k])) localAhead = true;
    });
    const newLocal = collectKeySnapshot();
    const newBase = Object.assign({}, base);
    const newTs = Object.assign({}, localTs);
    Object.keys(newLocal).forEach(k => {
      newBase[k] = newLocal[k];
      if (rt[k] && rt[k] > (newTs[k] || 0)) newTs[k] = rt[k];
    });
    writeSyncMap('jarvis_key_snapshot', newBase);
    writeSyncMap('jarvis_key_updated_at', newTs);
    if (changedLocal > 0) {
      if (typeof window.initAPIKeys === 'function') window.initAPIKeys();
      if (typeof window.initExternalConfigs === 'function') window.initExternalConfigs();
    }
    return { changedLocal, localAhead };
  }
  function bumpKeyTimestamps() {
    const cur = collectKeySnapshot();
    const snap = readSyncMap('jarvis_key_snapshot');
    const ts = readSyncMap('jarvis_key_updated_at');
    const hasSnap = Object.keys(snap).length > 0;
    Object.keys(cur).forEach(k => {
      if (!hasSnap) {
        snap[k] = cur[k];
        if (ts[k] === undefined) ts[k] = 0;
        return;
      }
      if (normVal(snap[k]) !== normVal(cur[k])) {
        ts[k] = Date.now();
        snap[k] = cur[k];
      }
    });
    writeSyncMap('jarvis_key_snapshot', snap);
    writeSyncMap('jarvis_key_updated_at', ts);
    return ts;
  }
  function bumpSettingsTimestamps() {
    const cur = collectSettingsSnapshot();
    const snap = readSyncMap('jarvis_settings_snapshot');
    const ts = readSyncMap('jarvis_settings_updated_at');
    const hasSnap = Object.keys(snap).length > 0;
    Object.keys(cur).forEach(k => {
      if (!hasSnap) {
        snap[k] = cur[k];
        if (ts[k] === undefined) ts[k] = 0;
        return;
      }
      if (normVal(snap[k]) !== normVal(cur[k])) {
        ts[k] = Date.now();
        snap[k] = cur[k];
      }
    });
    writeSyncMap('jarvis_settings_snapshot', snap);
    writeSyncMap('jarvis_settings_updated_at', ts);
    return ts;
  }
  function readDeletedVectorIds() {
    try {
      return new Set(JSON.parse(requireDeps().ls.getItem('jarvis_deleted_vector_ids') || '[]'));
    } catch (_) {
      return new Set();
    }
  }
  function writeDeletedVectorIds(set) {
    try {
      requireDeps().ls.setItem(
        'jarvis_deleted_vector_ids',
        JSON.stringify(Array.from(set).slice(-500))
      );
    } catch (_) {}
  }

  window.JarvisSyncMergeCore = {
    configure,
    readSyncMap,
    writeSyncMap,
    normVal,
    decVal,
    resolveSyncValue,
    collectSettingsSnapshot,
    applySyncedSetting,
    mergeRemoteSettings,
    collectKeySnapshot,
    collectRemoteKeyMap,
    applySyncedKey,
    mergeRemoteKeySettings,
    bumpKeyTimestamps,
    bumpSettingsTimestamps,
    readDeletedVectorIds,
    writeDeletedVectorIds,
  };
})();
