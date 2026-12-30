/* ==========================================================================
   Jarvis AI - Dynamic Provider Runtime Registry Module
   (js/dynamic-providers-runtime.js)
   Tách khỏi js/dynamic-providers.js (Wave C god-file split): dựng runtime
   registry (COMPAT_PROVIDERS/COMPAT_MODEL_OPTS/EXPLABS_MODELS), đồng bộ
   provider/model built-in còn thiếu và init(). Classic IIFE expose
   window.JarvisDynamicProvidersRuntime; nhận deps qua configure() từ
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
      throw new Error('[DynamicProvidersRuntime] chưa được configure từ js/dynamic-providers.js');
    return deps;
  }

  function buildRuntimeRegistry() {
    const { getProviders, getModels, getProvider, normalizeCompatBaseUrl, getDefaultProviders } =
      requireDeps();
    const DEFAULT_PROVIDERS = getDefaultProviders();
    const providers = getProviders();
    const models = getModels(); // keyed by composite key "provider/modelId"

    // COMPAT_PROVIDERS cho gateway OpenAI-compatible
    const compatProviders = {};
    Object.values(providers).forEach(p => {
      if (p.type === 'gemini' || p.type === 'image_gen' || p.id === 'explabs') return; // Google + Experiential Labs + SenseNova tạo ảnh không qua gateway chat OpenAI-compatible
      const keyPrefix = p.keyPrefix;
      const keyCount = p.keyCount;
      // Get model IDs for this provider (user-facing model IDs)
      const providerModelIds = Object.values(models)
        .filter(m => m.provider === p.id)
        .map(m => m.id);
      compatProviders[p.id] = {
        id: p.id,
        label: p.label,
        baseUrl: p.baseUrl,
        keyStorage: keyPrefix + '_1', // legacy compat
        keyNamePrefix: p.keyNamePrefix, // prefix tên gợi nhớ từng ô key (jarvis_<provider>_api_name)
        // Trả tên các ô localStorage của provider (hoạt động với provider động
        // và cả NVIDIA/OpenRouter/Cohere sẵn có)
        keyStorageMultiple: (function (prefix, count) {
          return function () {
            return Array.from({ length: count }, (_, i) => `${prefix}_${i + 1}`);
          };
        })(keyPrefix, keyCount),
        keyCount: keyCount,
        keyIndexVar: `${p.id}KeyIndex`,
        keyLabel: p.label,
        // Chuẩn hoá base URL lúc dùng: base trỏ thẳng gateway chặn CORS (Kilo) tự đi qua proxy
        getBaseUrl: (() => {
          const raw = typeof p.baseUrl === 'function' ? p.baseUrl : () => p.baseUrl;
          return () => normalizeCompatBaseUrl(raw());
        })(),
        models: providerModelIds,
        extraHeaders:
          p.extraHeaders ||
          (DEFAULT_PROVIDERS[p.id] && DEFAULT_PROVIDERS[p.id].extraHeaders) ||
          null,
        includeReasoning: p.includeReasoning,
        unsupportedParams: p.unsupportedParams,
        reasoningEffortParam: p.reasoningEffortParam,
        modelLabel: mId => {
          // Find model by user-facing ID in this provider
          const m = Object.values(models).find(m => m.provider === p.id && m.id === mId);
          return m ? m.label : mId;
        },
      };
    });

    // COMPAT_MODEL_OPTS - keyed by user-facing model ID
    // If same model ID exists in multiple providers, last one wins (usually same model)
    const compatModelOpts = {};
    Object.values(models).forEach(m => {
      if (getProvider(m.provider)?.type === 'gemini') return; // Gemini dùng THINKING_LEVELS_BY_MODEL
      compatModelOpts[m.id] = {
        maxTokens: m.maxTokens,
        contextWindow: m.contextWindow,
        maxOutputTokens: m.maxTokens,
        inputModalities: m.inputModalities,
        noReasoning: m.noReasoning,
        reasoningToggle: m.reasoningToggle,
        reasoningAlwaysOn: m.reasoningAlwaysOn,
        canDisable: m.canDisable,
        reasoningBudgets: m.reasoningBudgets,
        nvThinking: m.nvThinking,
        offEffort: m.offEffort,
        efforts: m.efforts,
        levels: m.levels,
        defaultEffort: m.defaultEffort,
        apiMaxCompletionTokens: m.apiMaxCompletionTokens,
        notes: m.notes,
      };
    });

    // EXPLABS_MODELS — gộp cả model built-in trong DEFAULT_PROVIDERS.explabs
    // (vì models map seed từ DEFAULT_MODELS không chứa model Explabs).
    const explabsProvider = providers.explabs;
    const explabsModels = explabsProvider
      ? [
          ...new Set([
            ...Object.values(models)
              .filter(m => m.provider === 'explabs')
              .map(m => m.id),
            ...(Array.isArray(explabsProvider.models) ? explabsProvider.models.map(m => m.id) : []),
          ]),
        ]
      : [];

    // Also expose a map from composite key to model for internal use
    const modelsByCompositeKey = {};
    Object.entries(models).forEach(([key, m]) => {
      modelsByCompositeKey[key] = m;
    });

    return {
      providers,
      models: modelsByCompositeKey, // internal: composite key -> model
      compatProviders,
      compatModelOpts,
      explabsModels,
      flashLiteModel: window.FLASH_LITE_MODEL || 'gemini-3.5-flash-lite',
      auxFallbackModels:
        window.AUX_FALLBACK_MODELS && window.AUX_FALLBACK_MODELS.length
          ? window.AUX_FALLBACK_MODELS.slice()
          : ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'],
    };
  }

  // --- ĐỒNG BỘ BUILT-IN CÒN THIẾU ---
  // init() chỉ seed DEFAULT_* khi localStorage CHƯA có key, nên máy đã lưu cấu hình từ bản
  // cũ sẽ không bao giờ nhận provider/model built-in thêm sau (vd Experiential Labs):
  // #model-select thiếu hẳn optgroup "🌐 Experiential Labs" và window.EXPLABS_MODELS rỗng.
  // Hàm này CHỈ THÊM mục còn thiếu (không ghi đè provider/model người dùng đã sửa).
  // Không dùng cờ toàn cục duy nhất (jarvis_builtin_sync_tag) nữa: cờ đó dễ bị "khóa" khi
  // storage bị thay thế bởi snapshot cũ (Gist import / khôi phục) mà không được xóa cờ,
  // khiến model mới (gemini-helium) không bao giờ được bổ sung. Thay vào đó, ghi nhận
  // riêng từng provider/model built-in người dùng chủ động xoá (deleted set) để không
  // hồi sinh lại, còn mọi builtin còn thiếu đều được bổ sung mỗi lần init().
  const DELETED_BUILTIN_PROVIDERS = 'jarvis_deleted_builtin_providers';
  const DELETED_BUILTIN_MODELS = 'jarvis_deleted_builtin_models';
  function getDeletedBuiltinProviders() {
    const { ls } = requireDeps();
    try {
      return new Set(JSON.parse(ls.getItem(DELETED_BUILTIN_PROVIDERS) || '[]'));
    } catch (_) {
      return new Set();
    }
  }
  function saveDeletedBuiltinProviders(set) {
    const { ls } = requireDeps();
    try {
      ls.setItem(DELETED_BUILTIN_PROVIDERS, JSON.stringify(Array.from(set || [])));
    } catch (_) {}
  }
  function getDeletedBuiltinModels() {
    const { ls } = requireDeps();
    try {
      return new Set(JSON.parse(ls.getItem(DELETED_BUILTIN_MODELS) || '[]'));
    } catch (_) {
      return new Set();
    }
  }
  function saveDeletedBuiltinModels(set) {
    const { ls } = requireDeps();
    try {
      ls.setItem(DELETED_BUILTIN_MODELS, JSON.stringify(Array.from(set || [])));
    } catch (_) {}
  }

  function syncMissingBuiltins() {
    const {
      getProviders,
      getModels,
      setProviders,
      setModels,
      makeModelKey,
      getDefaultProviders,
      getDefaultModels,
    } = requireDeps();
    const DEFAULT_PROVIDERS = getDefaultProviders();
    const DEFAULT_MODELS = getDefaultModels();
    const deletedProviders = getDeletedBuiltinProviders();
    const deletedModels = getDeletedBuiltinModels();
    const providers = getProviders();
    const models = getModels();
    let changed = false;

    // 1. Provider built-in (kèm danh sách model cho bảng chọn trong Cài đặt) còn thiếu — vd Explabs
    //    thêm sau khi máy đã lưu cấu hình. Provider đã có thì chỉ BỔ SUNG model còn thiếu.
    Object.entries(DEFAULT_PROVIDERS).forEach(([id, p]) => {
      if (deletedProviders.has(id)) return;
      const builtin = Array.isArray(p.models) ? p.models : [];
      const prov = providers[id];
      if (!prov) {
        // Không dùng deepClone: extraHeaders là function, JSON sẽ làm mất.
        providers[id] = {
          ...p,
          models: builtin.filter(m => !deletedModels.has(id + '/' + m.id)).map(m => ({ ...m })),
        };
        changed = true;
        return;
      }
      if (!builtin.length) return;
      const list = Array.isArray(prov.models) ? prov.models : [];
      const existing = new Set(list.map(m => m.id));
      const missing = builtin.filter(
        m => !existing.has(m.id) && !deletedModels.has(id + '/' + m.id)
      );
      if (missing.length) {
        prov.models = [...list, ...missing.map(m => ({ ...m }))];
        changed = true;
      }
    });

    // 2. Model built-in còn thiếu trong map runtime (nguồn của #model-select)
    Object.entries(DEFAULT_MODELS).forEach(([key, m]) => {
      const isCompositeKey = key.includes('/') && m.id && key.startsWith(m.provider + '/');
      const modelId = isCompositeKey ? m.id : key;
      const compositeKey = isCompositeKey ? key : makeModelKey(m.provider, modelId);
      if (deletedModels.has(compositeKey)) return;
      if (models[compositeKey]) return;
      models[compositeKey] = { ...m, id: modelId };
      changed = true;
    });

    if (changed) {
      setProviders(providers);
      setModels(models);
      console.log('[DynamicProviders] Đã bổ sung provider/model built-in còn thiếu');
    }
    return changed;
  }

  // --- INIT / REBUILD ---
  function init() {
    const {
      ls,
      STORAGE_KEYS,
      setProviders,
      setModels,
      deepClone,
      getDefaultProviders,
      getDefaultModels,
      makeModelKey,
      rebuildModelSelect,
      setupDynamicProvidersUI,
    } = requireDeps();
    const DEFAULT_PROVIDERS = getDefaultProviders();
    const DEFAULT_MODELS = getDefaultModels();
    // Ensure defaults exist
    if (!ls.getItem(STORAGE_KEYS.PROVIDERS)) setProviders(deepClone(DEFAULT_PROVIDERS));
    if (!ls.getItem(STORAGE_KEYS.MODELS)) {
      // DEFAULT_MODELS từ provider-registry.js đã dùng composite key (provider/modelId).
      // Cần xử lý cả 2 format: key đã là composite, hoặc key là model id phẳng.
      const seeded = {};
      Object.entries(deepClone(DEFAULT_MODELS)).forEach(([key, m]) => {
        const isCompositeKey = key.includes('/') && m.id && key.startsWith(m.provider + '/');
        const modelId = isCompositeKey ? m.id : key;
        const compositeKey = isCompositeKey ? key : makeModelKey(m.provider, modelId);
        seeded[compositeKey] = { ...m, id: modelId };
      });
      setModels(seeded);
    }

    // Máy đã lưu cấu hình từ bản cũ vẫn phải nhận provider/model built-in mới
    syncMissingBuiltins();

    const registry = buildRuntimeRegistry();
    window.DYNAMIC_PROVIDERS = registry.providers;
    window.DYNAMIC_MODELS = registry.models;
    window.COMPAT_PROVIDERS = registry.compatProviders;
    window.COMPAT_MODEL_OPTS = registry.compatModelOpts;
    window.EXPLABS_MODELS = registry.explabsModels;
    window.FLASH_LITE_MODEL = registry.flashLiteModel;
    window.AUX_FALLBACK_MODELS = registry.auxFallbackModels;

    // Expose key arrays for ALL OpenAI-compatible providers (static + dynamic)
    // This enables the generic retry logic in app.js
    // Use same naming convention as api-keys.js for known static providers
    const keyVarMap = {
      nvidia: 'nvidiaKeys',
      openrouter: 'openRouterKeys', // api-keys.js uses camelCase with capital R
      cohere: 'cohereKeys',
    };
    const keyIndexVarMap = {
      nvidia: 'nvidiaKeyIndex',
      openrouter: 'openRouterKeyIndex',
      cohere: 'cohereKeyIndex',
    };
    Object.values(registry.compatProviders).forEach(p => {
      const keyNames = p.keyStorageMultiple();
      const keys = keyNames
        .map(name => {
          let v = (ls.getItem(name) || '').trim();
          if (v.startsWith('JVENC_') || v.startsWith('ENC_'))
            v = window.deobfuscateKey ? window.deobfuscateKey(v) : v;
          return v;
        })
        .filter(Boolean);
      const varName = keyVarMap[p.id] || p.id + 'Keys';
      const indexVarName = keyIndexVarMap[p.id] || p.keyIndexVar;
      window[varName] = keys;
      /** @type {any} */ (window)[indexVarName] = 0;
      if (typeof window.registerDynamicProviderUsage === 'function')
        window.registerDynamicProviderUsage(p.id);
    });

    // Rebuild model select options in UI
    rebuildModelSelect();

    // Nếu trang có bảng quản lý provider/model (Settings) thì vẽ ra
    setupDynamicProvidersUI();

    console.log(
      '[DynamicProviders] Initialized:',
      Object.keys(registry.providers).length,
      'providers,',
      Object.keys(registry.models).length,
      'models'
    );
    return registry;
  }

  window.JarvisDynamicProvidersRuntime = {
    configure,
    buildRuntimeRegistry,
    getDeletedBuiltinProviders,
    saveDeletedBuiltinProviders,
    getDeletedBuiltinModels,
    saveDeletedBuiltinModels,
    syncMissingBuiltins,
    init,
  };
})();
