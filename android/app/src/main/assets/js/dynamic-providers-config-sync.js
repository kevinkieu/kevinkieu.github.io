/* ==========================================================================
   Jarvis AI - Dynamic Provider Config Sync & Migration Module
   (js/dynamic-providers-config-sync.js)
   Tách khỏi js/dynamic-providers.js (Wave C god-file split): export/import
   cấu hình provider/model cho backup + Gist sync và các migration một lần
   (static config, hợp nhất prefix key provider). Classic IIFE expose
   window.JarvisDynamicProvidersConfigSync; nhận deps qua configure() từ
   js/dynamic-providers.js để giữ nguyên hành vi cũ.
   ========================================================================== */

(function () {
  'use strict';

  let deps = null;

  function configure(next) {
    deps = next || null;
  }

  function requireDeps() {
    if (!deps)
      throw new Error(
        '[DynamicProvidersConfigSync] chưa được configure từ js/dynamic-providers.js'
      );
    return deps;
  }

  // --- EXPORT / IMPORT FOR BACKUP & SYNC ---
  function exportConfig(obfuscate = false) {
    const { ls, getProviders, getModels, loadProviderUsage, getUpdatedAt } = requireDeps();
    const providers = getProviders();
    const models = getModels();
    const exportedProviders = {};
    const exportedModels = {};

    Object.entries(providers).forEach(([id, p]) => {
      exportedProviders[id] = { ...p };
      // Include keys + names
      const count = p.keyCount;
      const keyPrefix = p.keyPrefix;
      const namePrefix = p.keyNamePrefix;
      exportedProviders[id].keys = Array.from({ length: count }, (_, i) => {
        let key = (ls.getItem(`${keyPrefix}_${i + 1}`) || '').trim();
        if (key.startsWith('JVENC_') || key.startsWith('ENC_'))
          key = window.deobfuscateKey ? window.deobfuscateKey(key) : key;
        return obfuscate && key ? (window.obfuscateKey ? window.obfuscateKey(key) : key) : key;
      });
      exportedProviders[id].keyNames = Array.from({ length: count }, (_, i) =>
        (ls.getItem(`${namePrefix}_${i + 1}`) || '').trim()
      );
      // Usage
      exportedProviders[id].usage = loadProviderUsage(id);
    });

    Object.entries(models).forEach(([id, m]) => {
      exportedModels[id] = { ...m };
    });

    return { providers: exportedProviders, models: exportedModels, updatedAt: getUpdatedAt() };
  }

  function importConfig(data, { merge = true } = {}) {
    if (!data || typeof data !== 'object') return false;

    const {
      ls,
      STORAGE_KEYS,
      getProviders,
      setProviders,
      getModels,
      setModels,
      isSharedKeyProvider,
      saveProviderUsage,
      getDefaultProviders,
      init,
    } = requireDeps();

    if (data.providers) {
      const replacing = !merge;
      const existingProviders = getProviders();
      const currentProviders = merge ? { ...existingProviders } : {};

      // Khi ghi đè hoàn toàn (merge:false): dọn key slot + usage của provider đã bị xóa
      // ở máy kia, tránh key cũ sót lại trong localStorage và có thể hồi sinh sau này.
      if (replacing) {
        Object.keys(existingProviders).forEach(id => {
          if (data.providers && data.providers[id]) return;
          const oldP = existingProviders[id];
          if (!oldP) return;
          if (!isSharedKeyProvider(id)) {
            const prefix = oldP.keyPrefix;
            const namePrefix = oldP.keyNamePrefix;
            const keyCount = oldP.keyCount || 0;
            for (let i = 1; i <= keyCount; i++) {
              try {
                ls.removeItem(`${prefix}_${i}`);
              } catch (_) {}
              try {
                ls.removeItem(`${namePrefix}_${i}`);
              } catch (_) {}
            }
          }
          const usageKey = STORAGE_KEYS.PROVIDER_USAGE_PREFIX.replace('<providerId>', id);
          try {
            ls.removeItem(usageKey);
          } catch (_) {}
        });
      }

      Object.entries(data.providers).forEach(([id, p]) => {
        // Don't overwrite Google/Experiential Labs defaults unless forced
        if (merge && (id === 'google' || id === 'explabs') && currentProviders[id]) return;
        // Re-apply extraHeaders (functions dropped by JSON serialization in sync/backup)
        const defaults = getDefaultProviders();
        if (!p.extraHeaders && defaults[id]?.extraHeaders) {
          p.extraHeaders = defaults[id].extraHeaders;
        }
        currentProviders[id] = p;
        // Restore keys
        if (p.keys && Array.isArray(p.keys)) {
          const count = p.keyCount || p.keys.length;
          const keyPrefix = p.keyPrefix || `jarvis_provider_${id}_api`;
          const namePrefix = p.keyNamePrefix || `jarvis_provider_${id}_name`;
          const oldCount = (existingProviders[id] && existingProviders[id].keyCount) || 0;
          const totalCount = Math.max(oldCount, count);

          // Khi ghi đè hoàn toàn: xóa trước các slot cũ để key đã xoá không sót lại.
          if (replacing) {
            for (let i = 1; i <= totalCount; i++) {
              try {
                ls.removeItem(`${keyPrefix}_${i}`);
              } catch (_) {}
              try {
                ls.removeItem(`${namePrefix}_${i}`);
              } catch (_) {}
            }
          }

          p.keys.forEach((key, i) => {
            if (i >= count) return;
            let k = key;
            if (k.startsWith('JVENC_') || k.startsWith('ENC_'))
              k = window.deobfuscateKey ? window.deobfuscateKey(k) : k;
            ls.setItem(`${keyPrefix}_${i + 1}`, k);
          });
          if (p.keyNames && Array.isArray(p.keyNames)) {
            p.keyNames.forEach((name, i) => {
              if (i >= count) return;
              const np = p.keyNamePrefix || `jarvis_provider_${id}_name`;
              ls.setItem(`${np}_${i + 1}`, name || '');
            });
          }
          // Clear các slot còn thừa (nếu cloud có ít key hơn máy cũ) khi ghi đè.
          if (replacing) {
            for (let i = count + 1; i <= totalCount; i++) {
              try {
                ls.removeItem(`${keyPrefix}_${i}`);
              } catch (_) {}
              try {
                ls.removeItem(`${namePrefix}_${i}`);
              } catch (_) {}
            }
          }
        }
        // Restore usage
        if (p.usage) saveProviderUsage(id, p.usage);
      });
      setProviders(currentProviders);
    }

    if (data.models) {
      const currentModels = merge ? getModels() : {};
      Object.entries(data.models).forEach(([id, m]) => {
        if (merge && currentModels[id]) return; // Keep local edits
        currentModels[id] = m;
      });
      setModels(currentModels);
    }

    // Restore updatedAt timestamp if present
    if (data && data.updatedAt) {
      try {
        ls.setItem(STORAGE_KEYS.UPDATED_AT, String(data.updatedAt));
      } catch (_) {}
    }

    // Rebuild runtime registry; syncMissingBuiltins() sẽ bổ sung builtin còn thiếu (gemini-helium)
    // nếu snapshot cloud cũ hơn, trừ khi người dùng đã chủ động xoá.
    init();
    return true;
  }

  // --- MIGRATION FROM OLD STATIC CONFIG ---
  function migrateFromStatic() {
    // Called once to move from hardcoded COMPAT_PROVIDERS/COMPAT_MODEL_OPTS to dynamic
    const { ls, getProviders, setProviders, canonicalKeyMeta } = requireDeps();
    const migrated = ls.getItem('jarvis_dynamic_migrated');
    if (migrated) return;

    const providers = getProviders();

    // Add NVIDIA, OpenRouter, Cohere if not exist
    if (!providers.nvidia) {
      providers.nvidia = {
        id: 'nvidia',
        label: 'NVIDIA',
        type: 'openai_compat',
        baseUrl: 'https://integrate.api.nvidia.com/v1',
        keyCount: 3,
        keyPrefix: 'jarvis_nvidia_keys',
        keyNamePrefix: 'jarvis_nvidia_keys_name',
        extraHeaders: null,
        includeReasoning: true,
        unsupportedParams: [],
        reasoningEffortParam: 'reasoning_effort',
      };
    }
    if (!providers.openrouter) {
      providers.openrouter = {
        id: 'openrouter',
        label: 'OpenRouter',
        type: 'openai_compat',
        baseUrl: 'https://openrouter.ai/api/v1',
        keyCount: 5,
        keyPrefix: 'jarvis_openrouter_keys',
        keyNamePrefix: 'jarvis_openrouter_keys_name',
        extraHeaders: () => ({ 'HTTP-Referer': location.origin, 'X-Title': 'Jarvis AI' }),
        includeReasoning: true,
        unsupportedParams: [],
        reasoningEffortParam: 'reasoning_effort',
      };
    }
    if (!providers.cohere) {
      providers.cohere = {
        id: 'cohere',
        label: 'Cohere',
        type: 'openai_compat',
        baseUrl: 'https://api.cohere.ai/compatibility/v1',
        keyCount: 3,
        keyPrefix: 'jarvis_cohere_keys',
        keyNamePrefix: 'jarvis_cohere_keys_name',
        extraHeaders: () => ({ 'HTTP-Referer': location.origin, 'X-Title': 'Jarvis AI' }),
        includeReasoning: true,
        unsupportedParams: ['top_k', 'stream_options'],
        reasoningEffortParam: 'reasoning_effort',
      };
    }
    // Provider do provider-registry quản lý key (NVIDIA/OpenRouter/Cohere) dùng đúng prefix
    // của registry để không tạo kho key thứ hai (_api vs _keys)
    ['nvidia', 'openrouter', 'cohere', 'sensenova'].forEach(id => {
      const meta = canonicalKeyMeta(id);
      if (meta && providers[id]) {
        providers[id].keyPrefix = meta.keyPrefix;
        providers[id].keyNamePrefix = meta.keyNamePrefix;
        providers[id].keyCount = meta.keyCount;
      }
    });
    setProviders(providers);

    // Models already in DEFAULT_MODELS cover all static ones
    // No need to add again since DEFAULT_MODELS is used as fallback

    ls.setItem('jarvis_dynamic_migrated', 'true');
    console.log('[DynamicProviders] Migrated from static config');
  }

  // --- MIGRATION MỘT LẦN: HỢP NHẤT KHO KEY PROVIDER ---
  // Bản cũ lưu key NVIDIA/OpenRouter/Cohere ở jarvis_<provider>_api_*, còn bảng key trong
  // Cài đặt + sync/backup dùng jarvis_<provider>_keys_* của provider-registry. Hàm này
  // chuyển prefix của provider về registry và copy key/tên cũ sang kho chuẩn (ô chuẩn còn
  // trống mới copy, không ghi đè key người dùng đã nhập).
  const KEY_PREFIX_MIGRATION_FLAG = 'jarvis_key_prefix_v2';
  const LEGACY_KEY_PREFIXES = {
    nvidia: ['jarvis_nvidia_api', 'jarvis_nvidia_api_name'],
    openrouter: ['jarvis_openrouter_api', 'jarvis_openrouter_api_name'],
    cohere: ['jarvis_cohere_api', 'jarvis_cohere_api_name'],
    sensenova: ['jarvis_sensenova_api', 'jarvis_sensenova_api_name'],
  };
  function migrateKeyPrefixes() {
    const { ls, getProviders, setProviders, canonicalKeyMeta } = requireDeps();
    if (ls.getItem(KEY_PREFIX_MIGRATION_FLAG) === 'true') return false;

    const providers = getProviders();
    let changed = false;
    Object.keys(providers).forEach(id => {
      const meta = canonicalKeyMeta(id);
      if (!meta) return;
      const p = providers[id];
      if (p.keyPrefix !== meta.keyPrefix || p.keyNamePrefix !== meta.keyNamePrefix) {
        p.keyPrefix = meta.keyPrefix;
        p.keyNamePrefix = meta.keyNamePrefix;
        p.keyCount = meta.keyCount;
        changed = true;
      }
    });
    if (changed) setProviders(providers);

    Object.entries(LEGACY_KEY_PREFIXES).forEach(([id, [legacyPrefix, legacyNamePrefix]]) => {
      const meta = canonicalKeyMeta(id);
      if (!meta) return;
      for (let i = 1; i <= meta.keyCount; i++) {
        const keyName = `${meta.keyPrefix}_${i}`;
        const nameKey = `${meta.keyNamePrefix}_${i}`;
        if (!(ls.getItem(keyName) || '').trim()) {
          const legacy = (ls.getItem(`${legacyPrefix}_${i}`) || '').trim();
          if (legacy) ls.setItem(keyName, legacy);
        }
        if (!(ls.getItem(nameKey) || '').trim()) {
          const legacyName = (ls.getItem(`${legacyNamePrefix}_${i}`) || '').trim();
          if (legacyName) ls.setItem(nameKey, legacyName);
        }
      }
    });

    ls.setItem(KEY_PREFIX_MIGRATION_FLAG, 'true');
    console.log('[DynamicProviders] Đã hợp nhất prefix key provider về provider-registry');
    return true;
  }

  window.JarvisDynamicProvidersConfigSync = {
    configure,
    exportConfig,
    importConfig,
    migrateFromStatic,
    migrateKeyPrefixes,
  };
})();
