/* ==========================================================================
   Jarvis AI - Gist Sync 3-Way Settings Merge Module
   Tách khỏi js/sync.js (Wave C god-file split): merge 3 chiều cho cấu hình
   (SETTINGS_SYNC_KEYS, collectSettingsSnapshot, applySyncedSetting,
   mergeRemoteSettings). Dùng dependency injection từ js/sync.js để giữ nguyên
   hành vi cũ: không bao giờ ghi đè #model-select của phiên đang hoạt động
   (model chỉ lưu làm mặc định cho phiên mới qua jarvis_global_model).
   ========================================================================== */

(function () {
  'use strict';

  let deps = null;

  function configure(next) {
    deps = next || null;
  }

  function requireDeps() {
    if (!deps) throw new Error('[SyncSettingsMerge] chưa được configure từ js/sync.js');
    return deps;
  }

  const SETTINGS_SYNC_KEYS = [
    'model',
    'searchEngine',
    'systemInstruction',
    'theme',
    'personaConfig',
    'personaProfile',
    'personas', // P3: multiple personas
    'activePersonaId', // P3: active persona ID
    'factsStore',
    'uiDensity',
    'readingPrefs',
    'bubbleStyle',
    'focusMode',
    'themePack',
    'ragEnabled',
    'autoLearnMemory',
    'voiceMotionPrefs', // P4: Voice & Motion
    'homeLayout', // P6: Home dashboard layout
  ];

  function collectSettingsSnapshot() {
    const { getDOM, ls } = requireDeps();
    const d = getDOM();
    const modelProv = window.DynamicProviders?.getSelectedModelProvider?.() || '';
    const model = (d.model?.value || 'gemini-3.6-flash') + '||' + modelProv;
    return {
      model,
      searchEngine: d.searchEngineSel?.value || 'tavily',
      systemInstruction: d.sysInst?.value || '',
      theme: ls.getItem('jarvis_theme') || 'auto',
      personaConfig: ls.getItem('jarvis_persona_config') || '',
      personaProfile: ls.getItem('jarvis_persona_profile') || '',
      personas: ls.getItem('jarvis_personas_v1') || '',
      activePersonaId: ls.getItem('jarvis_active_persona_id') || 'default',
      factsStore: ls.getItem('jarvis_facts') || '',
      uiDensity: ls.getItem('jarvis_ui_density') || '',
      readingPrefs: ls.getItem('jarvis_reading_prefs') || '',
      bubbleStyle: ls.getItem('jarvis_bubble_style') || '',
      focusMode: ls.getItem('jarvis_focus_mode') || '',
      themePack: ls.getItem('jarvis_theme_pack_v1') || 'default',
      ragEnabled: ls.getItem('jarvis_rag_enabled') || 'true',
      autoLearnMemory: ls.getItem('jarvis_auto_learn_memory') || 'true',
      voiceMotionPrefs: ls.getItem('jarvis_voice_motion_prefs') || '',
      homeLayout: ls.getItem('jarvis_home_layout_v1') || '',
    };
  }

  function applySyncedSetting(key, value) {
    const { getDOM, ls, normVal } = requireDeps();
    const d = getDOM();
    const v = normVal(value);
    switch (key) {
      case 'model': {
        // Global synced model serves only as default for NEW sessions.
        // Never override the active session's #model-select here.
        if (!v) return false;
        const parts = v.split('||');
        const mid = parts[0];
        const prov = parts[1] || null;
        if (!mid) return false;
        try {
          ls.setItem('jarvis_global_model', mid);
          if (prov) ls.setItem('jarvis_global_model_provider', prov);
          else ls.removeItem('jarvis_global_model_provider');
        } catch (_) {}
        return true;
      }
      case 'searchEngine':
        if (!d.searchEngineSel) return false;
        d.searchEngineSel.value = v;
        return true;
      case 'systemInstruction':
        if (!d.sysInst) return false;
        d.sysInst.value = v;
        return true;
      case 'theme':
        ls.setItem('jarvis_theme', v);
        ls.setItem('theme', v);
        if (window.ThemeScheduler && typeof window.ThemeScheduler.setMode === 'function')
          window.ThemeScheduler.setMode(v);
        return true;
      case 'personaConfig':
        ls.setItem('jarvis_persona_config', v);
        if (window.PersonaConfig && typeof window.PersonaConfig.refreshUI === 'function')
          window.PersonaConfig.refreshUI();
        return true;
      case 'personaProfile':
        ls.setItem('jarvis_persona_profile', v);
        return true;
      case 'personas':
        ls.setItem('jarvis_personas_v1', v);
        if (
          window.JarvisPersonaStore &&
          typeof window.JarvisPersonaStore.applyActivePersonaToUI === 'function'
        ) {
          window.JarvisPersonaStore.applyActivePersonaToUI();
        }
        return true;
      case 'activePersonaId':
        if (v && v !== 'default') {
          ls.setItem('jarvis_active_persona_id', v);
          if (
            window.JarvisPersonaStore &&
            typeof window.JarvisPersonaStore.applyActivePersonaToUI === 'function'
          ) {
            window.JarvisPersonaStore.applyActivePersonaToUI();
          }
        }
        return true;
      case 'factsStore':
        ls.setItem('jarvis_facts', v);
        return true;
      case 'uiDensity':
        ls.setItem('jarvis_ui_density', v);
        if (window.Personalization && typeof window.Personalization.setDensity === 'function')
          window.Personalization.setDensity(v);
        return true;
      case 'readingPrefs':
        if (!v) return false;
        ls.setItem('jarvis_reading_prefs', v);
        if (window.JarvisReadingPrefs && typeof window.JarvisReadingPrefs.applyAll === 'function')
          window.JarvisReadingPrefs.applyAll();
        return true;
      case 'bubbleStyle':
        if (!v) return false;
        ls.setItem('jarvis_bubble_style', v);
        if (window.JarvisBubbleStyle && typeof window.JarvisBubbleStyle.applyStyle === 'function')
          window.JarvisBubbleStyle.applyStyle(v, false);
        return true;
      case 'focusMode':
        ls.setItem('jarvis_focus_mode', v);
        if (window.JarvisFocusMode && typeof window.JarvisFocusMode.applyMode === 'function')
          window.JarvisFocusMode.applyMode(v === 'true' || v === '1', false);
        return true;
      case 'themePack':
        if (!v) return false;
        ls.setItem('jarvis_theme_pack_v1', v);
        if (window.JarvisThemePack && typeof window.JarvisThemePack.applyConfig === 'function')
          window.JarvisThemePack.applyConfig(v, false);
        else if (window.JarvisThemePack && typeof window.JarvisThemePack.applyPack === 'function')
          window.JarvisThemePack.applyPack(v, false);
        return true;
      case 'ragEnabled':
        ls.setItem('jarvis_rag_enabled', v);
        return true;
      case 'autoLearnMemory':
        ls.setItem('jarvis_auto_learn_memory', v);
        return true;
      case 'voiceMotionPrefs':
        if (!v) return false;
        ls.setItem('jarvis_voice_motion_prefs', v);
        if (
          window.JarvisVoiceMotionPrefs &&
          typeof window.JarvisVoiceMotionPrefs.importPrefs === 'function'
        ) {
          try {
            window.JarvisVoiceMotionPrefs.importPrefs(JSON.parse(v));
          } catch (e) {
            console.warn('[Sync] import voiceMotionPrefs lỗi:', e);
          }
        }
        return true;
      case 'homeLayout':
        if (!v) return false;
        ls.setItem('jarvis_home_layout_v1', v);
        return true;
    }
    return false;
  }

  function mergeRemoteSettings(remoteSettings, remoteTs) {
    const { readSyncMap, writeSyncMap, resolveSyncValue, normVal } = requireDeps();
    const local = collectSettingsSnapshot();
    const base = readSyncMap('jarvis_settings_snapshot');
    const localTs = readSyncMap('jarvis_settings_updated_at');
    const rt = remoteTs || {};
    let changedLocal = 0;
    let localAhead = false;
    SETTINGS_SYNC_KEYS.forEach(key => {
      const remoteVal =
        key === 'model'
          ? remoteSettings.model
            ? remoteSettings.model + '||' + (remoteSettings.modelProvider || '')
            : ''
          : remoteSettings[key];
      const r = resolveSyncValue(local[key], remoteVal, base[key], localTs[key], rt[key]);
      if (r.value !== normVal(local[key])) {
        applySyncedSetting(key, r.value);
        changedLocal++;
      }
      if (r.value !== normVal(remoteVal)) localAhead = true;
    });
    const newLocal = collectSettingsSnapshot();
    const newBase = Object.assign({}, base);
    const newTs = Object.assign({}, localTs);
    SETTINGS_SYNC_KEYS.forEach(key => {
      newBase[key] = newLocal[key];
      if (rt[key] && rt[key] > (newTs[key] || 0)) newTs[key] = rt[key];
    });
    writeSyncMap('jarvis_settings_snapshot', newBase);
    writeSyncMap('jarvis_settings_updated_at', newTs);
    return { changedLocal, localAhead };
  }

  window.JarvisSyncSettingsMerge = {
    configure,
    SETTINGS_SYNC_KEYS,
    collectSettingsSnapshot,
    applySyncedSetting,
    mergeRemoteSettings,
  };
})();
