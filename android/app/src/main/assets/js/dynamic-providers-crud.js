/* ==========================================================================
   Jarvis AI - Dynamic Provider/Model CRUD Module (js/dynamic-providers-crud.js)
   Tách khỏi js/dynamic-providers.js (Wave C god-file split): quản lý provider
   và model (get/add/update/delete) trên localStorage. Classic IIFE expose
   window.JarvisDynamicProvidersCrud; nhận deps qua configure() từ
   js/dynamic-providers.js để giữ nguyên hành vi cũ. Không đụng logic JVENC_
   hay export/import Gist/backup (vẫn ở js/dynamic-providers.js).
   ========================================================================== */

(function () {
  'use strict';

  let deps = null;

  function configure(next) {
    deps = next || null;
  }

  function requireDeps() {
    if (!deps)
      throw new Error('[DynamicProvidersCrud] chưa được configure từ js/dynamic-providers.js');
    return deps;
  }

  // --- PROVIDER MANAGEMENT ---
  function getProviders() {
    const { ls, STORAGE_KEYS, getDefaultProviders, deepClone } = requireDeps();
    try {
      const data = ls.getItem(STORAGE_KEYS.PROVIDERS);
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn('[DynamicProviders] Lỗi đọc providers:', e);
    }
    return deepClone(getDefaultProviders());
  }

  function setProviders(providers) {
    const { ls, STORAGE_KEYS } = requireDeps();
    ls.setItem(STORAGE_KEYS.PROVIDERS, JSON.stringify(providers));
    window.DYNAMIC_PROVIDERS = providers;
  }

  function getProvider(id) {
    const providers = getProviders();
    return providers[id] || null;
  }

  function addProvider(provider) {
    const { generateId, canonicalKeyMeta, bumpUpdatedAt } = requireDeps();
    const providers = getProviders();
    const id = provider.id || generateId('prov');
    if (providers[id]) throw new Error('Provider ID đã tồn tại: ' + id);
    // Provider có bảng key riêng -> luôn dùng prefix của provider-registry
    const meta = canonicalKeyMeta(id);
    const newProvider = {
      id,
      label: provider.label || id,
      type: provider.type || 'openai_compat',
      baseUrl: provider.baseUrl || '',
      keyCount: meta ? meta.keyCount : Math.min(Math.max(provider.keyCount || 5, 1), 10),
      keyPrefix: meta ? meta.keyPrefix : provider.keyPrefix || `jarvis_provider_${id}_api`,
      keyNamePrefix: meta
        ? meta.keyNamePrefix
        : provider.keyNamePrefix || `jarvis_provider_${id}_name`,
      extraHeaders: provider.extraHeaders || null,
      includeReasoning: provider.includeReasoning !== false,
      unsupportedParams: provider.unsupportedParams || [],
      reasoningEffortParam: provider.reasoningEffortParam || 'reasoning_effort',
      models: [],
    };
    providers[id] = newProvider;
    setProviders(providers);
    bumpUpdatedAt();
    return newProvider;
  }

  function updateProvider(id, updates) {
    const { canonicalKeyMeta, bumpUpdatedAt } = requireDeps();
    const providers = getProviders();
    if (!providers[id]) throw new Error('Provider không tồn tại: ' + id);
    const allowed = [
      'label',
      'type',
      'baseUrl',
      'keyCount',
      'extraHeaders',
      'includeReasoning',
      'unsupportedParams',
      'reasoningEffortParam',
    ];
    allowed.forEach(k => {
      if (updates[k] !== undefined) providers[id][k] = updates[k];
    });
    if (updates.keyCount) providers[id].keyCount = Math.min(Math.max(updates.keyCount, 1), 10);
    // Không cho lệch kho key: provider có bảng key riêng luôn theo provider-registry
    const meta = canonicalKeyMeta(id);
    if (meta) {
      providers[id].keyPrefix = meta.keyPrefix;
      providers[id].keyNamePrefix = meta.keyNamePrefix;
      providers[id].keyCount = meta.keyCount;
    }
    setProviders(providers);
    bumpUpdatedAt();
    return providers[id];
  }

  function deleteProvider(id) {
    const {
      ls,
      STORAGE_KEYS,
      getDefaultProviders,
      isSharedKeyProvider,
      getDeletedBuiltinProviders,
      saveDeletedBuiltinProviders,
      bumpUpdatedAt,
    } = requireDeps();
    const DEFAULT_PROVIDERS = getDefaultProviders();
    // Ghi nhận provider built-in bị người dùng xoá để syncMissingBuiltins không hồi sinh lại.
    if (DEFAULT_PROVIDERS && DEFAULT_PROVIDERS[id]) {
      const deleted = getDeletedBuiltinProviders();
      deleted.add(id);
      saveDeletedBuiltinProviders(deleted);
    }
    const providers = getProviders();
    if (!providers[id]) return false;
    // Xóa key storage của provider này — trừ provider có bảng key riêng (NVIDIA/OpenRouter/
    // Cohere): kho key đó dùng chung với bảng trong Cài đặt, xoá provider không được xoá key.
    if (!isSharedKeyProvider(id)) {
      const prefix = providers[id].keyPrefix;
      const namePrefix = providers[id].keyNamePrefix;
      const keyCount = providers[id].keyCount;
      for (let i = 1; i <= keyCount; i++) {
        ls.removeItem(`${prefix}_${i}`);
        ls.removeItem(`${namePrefix}_${i}`);
      }
    }
    // Xóa usage
    const usageKey = STORAGE_KEYS.PROVIDER_USAGE_PREFIX.replace('<providerId>', id);
    ls.removeItem(usageKey);
    delete providers[id];
    setProviders(providers);
    bumpUpdatedAt();
    // Cần xóa model thuộc provider này
    const models = getModels();
    Object.keys(models).forEach(mid => {
      if (models[mid].provider === id) delete models[mid];
    });
    setModels(models);
    return true;
  }

  // --- MODEL MANAGEMENT ---
  // Internal storage uses composite key: "provider/modelId" to allow same model name across providers
  function makeModelKey(providerId, modelId) {
    return providerId + '/' + modelId;
  }

  function parseModelKey(key) {
    const idx = key.indexOf('/');
    if (idx < 0) return { provider: '', modelId: key };
    return { provider: key.slice(0, idx), modelId: key.slice(idx + 1) };
  }

  function getModels() {
    const { ls, STORAGE_KEYS, getDefaultModels, deepClone } = requireDeps();
    try {
      const data = ls.getItem(STORAGE_KEYS.MODELS);
      if (data) {
        const parsed = JSON.parse(data);
        // Chuẩn hoá dữ liệu model cũ:
        // - DEFAULT_MODELS seed bằng key CHÍNH LÀ model id (vd "nvidia/nemotron-3.5-bolt-e4b")
        //   và record không có `id` -> thiếu `id` thì buildRuntimeRegistry trả [null],
        //   option của select thành "undefined" và badge key không nhận ra provider.
        // - Chuẩn mới: key = "provider/modelId", record luôn có `id` = model id thật.
        let repaired = false;
        const normalized = {};
        Object.entries(parsed).forEach(([key, m]) => {
          if (!m || typeof m !== 'object') {
            normalized[key] = m;
            return;
          }
          const id = m.id || key; // dữ liệu cũ: key chính là model id
          const wantKey = m.provider ? makeModelKey(m.provider, id) : key;
          if (!m.id || wantKey !== key) repaired = true;
          normalized[wantKey] = { ...m, id };
        });
        if (repaired) setModels(normalized);
        return normalized;
      }
    } catch (e) {
      console.warn('[DynamicProviders] Lỗi đọc models:', e);
    }
    // Migrate old format (flat modelId keys) to new composite format
    // DEFAULT_MODELS từ provider-registry.js đã dùng composite key, nhưng để tương thích
    // với dữ liệu cũ (key là model id phẳng), ta xử lý cả hai trường hợp.
    const oldModels = deepClone(getDefaultModels());
    const newModels = {};
    Object.entries(oldModels).forEach(([key, m]) => {
      // Nếu key đã là composite (chứa '/') và m.id khớp, giữ nguyên
      // Nếu key là model id phẳng (vd "nvidia/nemotron-3.5-bolt-e4b"), tạo composite key
      const isCompositeKey = key.includes('/') && m.id && key.startsWith(m.provider + '/');
      const modelId = isCompositeKey ? m.id : key;
      const provider = m.provider;
      const compositeKey = isCompositeKey ? key : makeModelKey(provider, modelId);
      newModels[compositeKey] = { ...m, id: modelId };
    });
    return newModels;
  }

  function setModels(models) {
    const { ls, STORAGE_KEYS } = requireDeps();
    ls.setItem(STORAGE_KEYS.MODELS, JSON.stringify(models));
    window.DYNAMIC_MODELS = models;
  }

  function getModelByKey(key) {
    const models = getModels();
    return models[key] || null;
  }

  function getModel(providerId, modelId) {
    return getModelByKey(makeModelKey(providerId, modelId));
  }

  function findModelById(modelId) {
    // Find model by user-facing ID across all providers (returns first match)
    const models = getModels();
    for (const [key, m] of Object.entries(models)) {
      if (m.id === modelId) return { key, model: m };
    }
    return null;
  }

  function addModel(model) {
    const { bumpUpdatedAt } = requireDeps();
    const models = getModels();
    const providerId = model.provider;
    const modelId = model.id;
    if (!modelId) throw new Error('Model ID là bắt buộc');
    if (!providerId) throw new Error('Provider là bắt buộc');
    const key = makeModelKey(providerId, modelId);
    if (models[key]) throw new Error('Model đã tồn tại trong provider này: ' + key);
    const provider = getProvider(providerId);
    if (!provider) throw new Error('Provider không tồn tại: ' + providerId);
    const newModel = {
      id: modelId,
      provider: providerId,
      label: model.label || modelId,
      maxTokens: model.maxTokens || 65536,
      contextWindow: model.contextWindow || 100000,
      inputModalities: model.inputModalities || ['text'],
      // Reasoning / thinking config
      noReasoning: model.noReasoning || false,
      reasoningToggle: model.reasoningToggle || false,
      reasoningAlwaysOn: model.reasoningAlwaysOn || false,
      canDisable: model.canDisable !== false,
      reasoningBudgets: model.reasoningBudgets || null,
      nvThinking: model.nvThinking || null,
      offEffort: model.offEffort || null,
      efforts: model.efforts || null,
      levels: model.levels || null,
      defaultEffort: model.defaultEffort || 'high',
      apiMaxCompletionTokens: model.apiMaxCompletionTokens || null,
      notes: model.notes || '',
    };
    models[key] = newModel;
    setModels(models);
    bumpUpdatedAt();
    return newModel;
  }

  function updateModel(key, updates) {
    const { bumpUpdatedAt } = requireDeps();
    const models = getModels();
    if (!models[key]) throw new Error('Model không tồn tại: ' + key);
    const allowed = [
      'label',
      'provider',
      'maxTokens',
      'contextWindow',
      'inputModalities',
      'noReasoning',
      'reasoningToggle',
      'reasoningAlwaysOn',
      'canDisable',
      'reasoningBudgets',
      'nvThinking',
      'offEffort',
      'efforts',
      'levels',
      'defaultEffort',
      'apiMaxCompletionTokens',
      'notes',
    ];
    allowed.forEach(k => {
      if (updates[k] !== undefined) models[key][k] = updates[k];
    });
    // Nếu đổi provider, kiểm tra provider mới tồn tại
    if (updates.provider && !getProvider(updates.provider))
      throw new Error('Provider mới không tồn tại: ' + updates.provider);
    // Nếu đổi model id (id field), cần đổi key storage
    if (updates.id && updates.id !== models[key].id) {
      const newKey = makeModelKey(models[key].provider, updates.id);
      if (models[newKey]) throw new Error('Model ID mới đã tồn tại trong provider này: ' + newKey);
      models[newKey] = { ...models[key], id: updates.id };
      delete models[key];
      setModels(models);
      bumpUpdatedAt();
      return models[newKey];
    }
    setModels(models);
    bumpUpdatedAt();
    return models[key];
  }

  function deleteModel(key) {
    const { getDefaultModels, getDeletedBuiltinModels, saveDeletedBuiltinModels, bumpUpdatedAt } =
      requireDeps();
    const DEFAULT_MODELS = getDefaultModels();
    // Ghi nhận model built-in bị người dùng xoá để syncMissingBuiltins không hồi sinh lại.
    if (DEFAULT_MODELS && DEFAULT_MODELS[key]) {
      const deleted = getDeletedBuiltinModels();
      deleted.add(key);
      saveDeletedBuiltinModels(deleted);
    }
    const models = getModels();
    if (!models[key]) return false;
    delete models[key];
    setModels(models);
    bumpUpdatedAt();
    return true;
  }

  window.JarvisDynamicProvidersCrud = {
    configure,
    getProviders,
    setProviders,
    getProvider,
    addProvider,
    updateProvider,
    deleteProvider,
    makeModelKey,
    parseModelKey,
    getModels,
    setModels,
    getModelByKey,
    getModel,
    findModelById,
    addModel,
    updateModel,
    deleteModel,
  };
})();
