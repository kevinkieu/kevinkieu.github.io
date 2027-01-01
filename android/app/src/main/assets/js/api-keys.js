/* ==========================================================================
   Jarvis AI - API Keys Management (js/api-keys.js)
   Quản lý 10 Google API keys, validation, checking status và cấu hình ngoài.
   Load sau js/app.js (giữ proxy window.apiKeys/globalKeyIndex/liveKeyIndex/
   liveRetryCount để live.js & rag.js/translate.js đọc được).

   Single Source of Truth: provider-registry.js (nạp TRƯỚC file này)
   ========================================================================== */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const ls = window.ls || localStorage;
  const deobfuscateKey = k =>
    typeof window.deobfuscateKey === 'function' ? window.deobfuscateKey(k) : k;
  const showToast = (m, t) =>
    typeof window.showToast === 'function'
      ? window.showToast(m, t)
      : console.log(`[toast:${t}] ${m}`);

  // --- cfgMap từ PROVIDER_REGISTRY + config hệ thống ---
  // provider-registry.js export window.buildCfgMap() cho OpenAI-compat providers
  // System configs (global context, search engines, proxy) vẫn khai báo ở đây
  // Single source of truth: shared with key-config-sync.js (loaded earlier)
  const SYSTEM_CFG_MAP =
    window.SYSTEM_CFG_MAP && window.SYSTEM_CFG_MAP.length ? window.SYSTEM_CFG_MAP : [];

  // Lấy cfgMap đầy đủ: system + dynamic providers
  function getFullCfgMap() {
    const providerMap = typeof window.buildCfgMap === 'function' ? window.buildCfgMap() : [];
    return [...SYSTEM_CFG_MAP, ...providerMap];
  }

  // Key counts từ PROVIDER_REGISTRY
  const getKeyCount = providerId => {
    const p = typeof window.getProvider === 'function' ? window.getProvider(providerId) : null;
    return p ? p.keyCount : 0;
  };
  const OR_KEY_COUNT = () => getKeyCount('openrouter');
  const EL_KEY_COUNT = () => getKeyCount('explabs');
  const NV_KEY_COUNT = () => getKeyCount('nvidia');
  const CO_KEY_COUNT = () => getKeyCount('cohere');
  const SN_KEY_COUNT = () => getKeyCount('sensenova') || 3;

  // --- READ HELPERS ---
  const readRawKey = i =>
    (
      ls.getItem(`jarvis_api_${i}`) ||
      ls.getItem(`huanmu_api_${i}`) ||
      ls.getItem(`javiss_api_${i}`) ||
      ''
    ).trim();
  const readRawName = i =>
    (ls.getItem(`jarvis_api_name_${i}`) || ls.getItem(`huanmu_api_name_${i}`) || '').trim();

  function makeReadHelpers(providerId, keyPrefix, namePrefix, keyCount) {
    const readKey = i => (ls.getItem(`${keyPrefix}_${i}`) || '').trim();
    const readName = i => (ls.getItem(`${namePrefix}_${i}`) || '').trim();
    const findSlot = key => {
      if (!key) return 1;
      for (let i = 1; i <= keyCount; i++) {
        let k = readKey(i);
        if (k.startsWith('JVENC_') || k.startsWith('ENC_')) k = deobfuscateKey(k);
        if (k === key) return i;
      }
      return 1;
    };
    return { readKey, readName, findSlot };
  }

  // Built-in providers: keyPrefix/namePrefix từ registry hoặc fallback
  // Single source of truth: provider-registry.js (fallback chỉ khi registry chưa nạp, e.g. test isolated)
  const getProviderMeta = providerId => {
    const p = typeof window.getProvider === 'function' ? window.getProvider(providerId) : null;
    if (p) return p;
    const fallbacks = {
      openrouter: {
        keyPrefix: 'jarvis_openrouter_keys',
        keyNamePrefix: 'jarvis_openrouter_keys_name',
        keyCount: 5,
      },
      explabs: {
        keyPrefix: 'jarvis_explabs_api',
        keyNamePrefix: 'jarvis_explabs_api_name',
        keyCount: 5,
      },
      nvidia: {
        keyPrefix: 'jarvis_nvidia_keys',
        keyNamePrefix: 'jarvis_nvidia_keys_name',
        keyCount: 3,
      },
      cohere: {
        keyPrefix: 'jarvis_cohere_keys',
        keyNamePrefix: 'jarvis_cohere_keys_name',
        keyCount: 3,
      },
      sensenova: {
        keyPrefix: 'jarvis_sensenova_keys',
        keyNamePrefix: 'jarvis_sensenova_keys_name',
        keyCount: 3,
      },
    };
    return fallbacks[providerId] || fallbacks.openrouter;
  };

  const OR_META = getProviderMeta('openrouter');
  const EL_META = getProviderMeta('explabs');
  const NV_META = getProviderMeta('nvidia');
  const CO_META = getProviderMeta('cohere');
  const SN_META = getProviderMeta('sensenova');

  const {
    readKey: readRawOrKey,
    readName: readRawOrName,
    findSlot: findOpenRouterSlotIndexForKey,
  } = makeReadHelpers('openrouter', OR_META.keyPrefix, OR_META.keyNamePrefix, OR_META.keyCount);
  const {
    readKey: readRawElKey,
    readName: readRawElName,
    findSlot: findExplabsSlotIndexForKey,
  } = makeReadHelpers('explabs', EL_META.keyPrefix, EL_META.keyNamePrefix, EL_META.keyCount);
  const {
    readKey: readRawNvKey,
    readName: readRawNvName,
    findSlot: findNvidiaSlotIndexForKey,
  } = makeReadHelpers('nvidia', NV_META.keyPrefix, NV_META.keyNamePrefix, NV_META.keyCount);
  const {
    readKey: readRawCoKey,
    readName: readRawCoName,
    findSlot: findCohereSlotIndexForKey,
  } = makeReadHelpers('cohere', CO_META.keyPrefix, CO_META.keyNamePrefix, CO_META.keyCount);
  const {
    readKey: readRawSnKey,
    readName: readRawSnName,
    findSlot: findSenseNovaSlotIndexForKey,
  } = makeReadHelpers('sensenova', SN_META.keyPrefix, SN_META.keyNamePrefix, SN_META.keyCount);

  // --- KEY POOL UI & SLOT SELECTS (Wave C vòng 2): tách sang js/api-key-pool-ui.js ---
  const poolUi = window.JarvisApiKeyPoolUI;
  if (!poolUi) throw new Error('[api-keys] thiếu js/api-key-pool-ui.js');
  poolUi.configure({
    $,
    ls,
    deobfuscateKey,
    getKeyCount,
    readRawKey,
    readRawName,
    readRawOrKey,
    readRawOrName,
    readRawElKey,
    readRawElName,
    readRawNvKey,
    readRawNvName,
    readRawCoKey,
    readRawCoName,
    readRawSnKey,
    readRawSnName,
    OR_META,
    EL_META,
    NV_META,
    CO_META,
    SN_META,
  });
  const {
    renderAllKeyContainers,
    SLOT_SELECT_GROUPS,
    renderSlotSelects,
    refreshSlotKeySelects,
    renderKeyPoolMenu,
  } = poolUi;
  renderAllKeyContainers();

  // --- VALIDATION UX CHO GOOGLE API KEY ---
  function validateGoogleKeyFormat(raw) {
    const k = String(raw || '').trim();
    if (!k) return { valid: false, empty: true, message: '' };
    if (k.startsWith('AIza') && k.length >= 35) {
      return { valid: true, empty: false, message: '✅ Định dạng hợp lệ (AIza…)' };
    }
    if (k.startsWith('AQ.') && k.length >= 20) {
      return { valid: true, empty: false, message: '✅ Định dạng hợp lệ (AQ.…)' };
    }
    if (/^(sk-|nvapi-|co-|xpl_|tvly-|serper)/i.test(k)) {
      return {
        valid: false,
        empty: false,
        message: '⚠️ Đây là key của nhà cung cấp khác — dán vào đúng ô bên dưới.',
      };
    }
    return {
      valid: false,
      empty: false,
      message: '⚠️ Key Google thường bắt đầu bằng "AIza" hoặc "AQ." — kiểm tra lại.',
    };
  }
  window.validateGoogleKeyFormat = validateGoogleKeyFormat;

  function applyKeyValidationHint(i) {
    const input = $(`api-key-${i}`);
    if (!input) return;
    const res = validateGoogleKeyFormat(input.value);
    input.setAttribute('aria-invalid', !res.valid && !res.empty ? 'true' : 'false');
    input.style.borderColor = res.empty ? '' : res.valid ? 'var(--success)' : '#f59e0b';

    const row = input.closest('.api-key-row');
    if (!row) return;
    row.style.flexWrap = 'wrap';
    let hint = $(`api-key-hint-${i}`);
    if (!hint) {
      hint = document.createElement('span');
      hint.id = `api-key-hint-${i}`;
      hint.className = 'key-validate-hint';
      hint.style.cssText =
        'flex:1 0 100%;margin-left:36px;font-size:0.68rem;font-weight:600;line-height:1.3;';
      hint.setAttribute('aria-live', 'polite');
      row.appendChild(hint);
    }
    hint.innerText = res.empty ? '' : res.message;
    hint.style.color = res.valid ? 'var(--success)' : '#f59e0b';
  }

  function wireGoogleKeyValidation() {
    for (let i = 1; i <= 10; i++) {
      const input = $(`api-key-${i}`);
      if (!input || input.dataset.validationWired === '1') continue;
      input.dataset.validationWired = '1';
      input.addEventListener('input', () => applyKeyValidationHint(i));
    }
    for (let i = 1; i <= 10; i++) applyKeyValidationHint(i);
  }

  // --- INIT API KEYS FROM LOCALSTORAGE ---
  function initAPIKeys() {
    const keys = [];
    for (let i = 1; i <= 10; i++) {
      let k = readRawKey(i);
      const n = readRawName(i);
      if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
        k = deobfuscateKey(k);
        ls.setItem(`jarvis_api_${i}`, k);
      }
      const el = $(`api-key-${i}`);
      if (el) el.value = k;
      const nameEl = $(`api-key-name-${i}`);
      if (nameEl) nameEl.value = n;
      if (k) keys.push(k);
    }
    // app.js giữ `let apiKeys` + proxy defineProperty → gán qua window để
    // live.js (assign bare) và rag.js/translate.js (window.apiKeys) đọc chung 1 array
    window.apiKeys = keys;
    window.globalKeyIndex = 0;
    window.liveKeyIndex = 0;
    window.liveRetryCount = 0;

    const s = $('key-status-msg');
    if (s) {
      s.innerText = keys.length ? `✅ Có ${keys.length} Google Key` : '⚠️ Chưa có Key';
      s.style.color = keys.length ? 'var(--success)' : 'var(--danger)';
    }
    const liveSel = $('live-key-select');
    if (liveSel) {
      const cur = liveSel.value;
      liveSel.innerHTML = '<option value="auto">🔄 Tự động xoay Key</option>';
      for (let i = 1; i <= 10; i++) {
        let k = readRawKey(i);
        const n = readRawName(i);
        if (k.startsWith('JVENC_') || k.startsWith('ENC_')) k = deobfuscateKey(k);
        if (k) {
          const label = n
            ? `🔑 ${n} (${k.substring(0, 5)}...)`
            : `🔑 Key ${i} (${k.substring(0, 5)}...)`;
          liveSel.innerHTML += `<option value="${i - 1}">${label}</option>`;
        }
      }
      if ([...liveSel.options].some(o => o.value === cur)) liveSel.value = cur;
    }
    renderKeyPoolMenu();
    wireGoogleKeyValidation();
    if (typeof window.updateKeyQuotaUI === 'function') window.updateKeyQuotaUI();
  }

  // --- INIT OPENROUTER KEYS FROM LOCALSTORAGE ---
  function initOpenRouterKeys() {
    const keys = [];
    const count = OR_META.keyCount;
    for (let i = 1; i <= count; i++) {
      let k = readRawOrKey(i);
      const n = readRawOrName(i);
      if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
        k = deobfuscateKey(k);
        ls.setItem(`${OR_META.keyPrefix}_${i}`, k);
      }
      const el = $(`openrouter-key-${i}`);
      if (el) el.value = k;
      const nameEl = $(`openrouter-key-name-${i}`);
      if (nameEl) nameEl.value = n;
      if (k) keys.push(k);
    }
    window.openRouterKeys = keys;
    window.openRouterKeyIndex = 0;

    const s = $('openrouter-key-status-msg');
    if (s) {
      s.innerText = keys.length ? `✅ Có ${keys.length} OpenRouter Key` : '⚠️ Chưa có Key';
      s.style.color = keys.length ? 'var(--success)' : 'var(--danger)';
    }
    renderSlotSelects(SLOT_SELECT_GROUPS[0]);
    if (typeof window.updateOpenRouterQuotaUI === 'function') window.updateOpenRouterQuotaUI();
  }

  // --- INIT EXPERIENTIAL LABS KEYS FROM LOCALSTORAGE ---
  function initExplabsKeys() {
    // Di trú key đơn cũ (explabs_api_key) sang ô #1 nếu 5 ô còn trống
    let hasAnySlot = false;
    for (let i = 1; i <= EL_META.keyCount; i++) if (readRawElKey(i)) hasAnySlot = true;
    if (!hasAnySlot) {
      let legacy = (ls.getItem('explabs_api_key') || '').trim();
      if (legacy.startsWith('JVENC_') || legacy.startsWith('ENC_')) legacy = deobfuscateKey(legacy);
      if (legacy) {
        ls.setItem(`${EL_META.keyPrefix}_1`, legacy);
        ls.removeItem('explabs_api_key');
      }
    }

    const keys = [];
    for (let i = 1; i <= EL_META.keyCount; i++) {
      let k = readRawElKey(i);
      const n = readRawElName(i);
      if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
        k = deobfuscateKey(k);
        ls.setItem(`${EL_META.keyPrefix}_${i}`, k);
      }
      const el = $(`explabs-key-${i}`);
      if (el) el.value = k;
      const nameEl = $(`explabs-key-name-${i}`);
      if (nameEl) nameEl.value = n;
      if (k) keys.push(k);
    }
    window.explabsKeys = keys;
    window.explabsKeyIndex = 0;

    const s = $('explabs-key-status-msg');
    if (s) {
      s.innerText = keys.length ? `✅ Có ${keys.length} Experiential Labs Key` : '⚠️ Chưa có Key';
      s.style.color = keys.length ? 'var(--success)' : 'var(--danger)';
    }
    renderSlotSelects(SLOT_SELECT_GROUPS[1]);
    if (typeof window.updateExplabsQuotaUI === 'function') window.updateExplabsQuotaUI();
  }

  // --- INIT NVIDIA KEYS FROM LOCALSTORAGE ---
  function initNvidiaKeys() {
    // Di trú key đơn cũ (nvidia_api_key) sang ô #1 nếu 3 ô còn trống
    let hasAnySlot = false;
    for (let i = 1; i <= NV_META.keyCount; i++) if (readRawNvKey(i)) hasAnySlot = true;
    if (!hasAnySlot) {
      let legacy = (ls.getItem('nvidia_api_key') || '').trim();
      if (legacy.startsWith('JVENC_') || legacy.startsWith('ENC_')) legacy = deobfuscateKey(legacy);
      if (legacy) {
        ls.setItem(`${NV_META.keyPrefix}_1`, legacy);
        ls.removeItem('nvidia_api_key');
      }
    }

    const keys = [];
    for (let i = 1; i <= NV_META.keyCount; i++) {
      let k = readRawNvKey(i);
      const n = readRawNvName(i);
      if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
        k = deobfuscateKey(k);
        ls.setItem(`${NV_META.keyPrefix}_${i}`, k);
      }
      const el = $(`nvidia-key-${i}`);
      if (el) el.value = k;
      const nameEl = $(`nvidia-key-name-${i}`);
      if (nameEl) nameEl.value = n;
      if (k) keys.push(k);
    }
    window.nvidiaKeys = keys;
    window.nvidiaKeyIndex = 0;

    const s = $('nvidia-key-status-msg');
    if (s) {
      s.innerText = keys.length ? `✅ Có ${keys.length} NVIDIA Key` : '⚠️ Chưa có Key';
      s.style.color = keys.length ? 'var(--success)' : 'var(--danger)';
    }
    renderSlotSelects(SLOT_SELECT_GROUPS.find(g => g.kind === 'nvidia'));
    if (typeof window.updateNvidiaQuotaUI === 'function') window.updateNvidiaQuotaUI();
  }

  // --- INIT COHERE KEYS FROM LOCALSTORAGE ---
  function initCohereKeys() {
    const keys = [];
    for (let i = 1; i <= CO_META.keyCount; i++) {
      let k = readRawCoKey(i);
      const n = readRawCoName(i);
      if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
        k = deobfuscateKey(k);
        ls.setItem(`${CO_META.keyPrefix}_${i}`, k);
      }
      const el = $(`cohere-key-${i}`);
      if (el) el.value = k;
      const nameEl = $(`cohere-key-name-${i}`);
      if (nameEl) nameEl.value = n;
      if (k) keys.push(k);
    }
    window.cohereKeys = keys;
    window.cohereKeyIndex = 0;

    const s = $('cohere-key-status-msg');
    if (s) {
      s.innerText = keys.length ? `✅ Có ${keys.length} Cohere Key` : '⚠️ Chưa có Key';
      s.style.color = keys.length ? 'var(--success)' : 'var(--danger)';
    }
    renderSlotSelects(SLOT_SELECT_GROUPS.find(g => g.kind === 'cohere'));
    if (typeof window.updateCohereQuotaUI === 'function') window.updateCohereQuotaUI();
  }

  // --- INIT SENSENOVA KEYS FROM LOCALSTORAGE ---
  function initSenseNovaKeys() {
    const keys = [];
    for (let i = 1; i <= SN_META.keyCount; i++) {
      let k = readRawSnKey(i);
      const n = readRawSnName(i);
      if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
        k = deobfuscateKey(k);
        ls.setItem(`${SN_META.keyPrefix}_${i}`, k);
      }
      const el = $(`sensenova-key-${i}`);
      if (el) el.value = k;
      const nameEl = $(`sensenova-key-name-${i}`);
      if (nameEl) nameEl.value = n;
      if (k) keys.push(k);
    }
    window.sensenovaKeys = keys;
    window.sensenovaKeyIndex = 0;
    const s = $('sensenova-key-status-msg');
    if (s) {
      s.innerText = keys.length ? `✅ Có ${keys.length} SenseNova Key` : '⚠️ Chưa có Key';
      s.style.color = keys.length ? 'var(--success)' : 'var(--danger)';
    }
    renderSlotSelects(SLOT_SELECT_GROUPS.find(g => g.kind === 'sensenova'));
    if (typeof window.updateSenseNovaQuotaUI === 'function') window.updateSenseNovaQuotaUI();
  }

  // --- ASYNC DECRYPT PASS (Phase 1.1, opt-in encrypted at-rest) ---
  // Khi có passphrase, giải mã các slot JVKS_ đã lưu và cập nhật window.* + input.
  async function decryptStoredKeys() {
    if (!window.secureKeyStorage) {
      try {
        await import('./crypto/key-storage.js');
      } catch (_) {}
    }
    const sks = window.secureKeyStorage;
    if (!sks) return;
    const pass = sks.getPassphrase();
    if (!pass) return;

    // Google
    try {
      const keys = [];
      for (let i = 1; i <= 10; i++) {
        let k = readRawKey(i);
        if (k.startsWith('JVKS_')) {
          try {
            k = await sks.loadKey(`jarvis_api_${i}`, k);
          } catch {
            k = '';
          }
          const el = $(`api-key-${i}`);
          if (el) el.value = k;
        }
        if (k) keys.push(k);
      }
      window.apiKeys = keys;
      window.globalKeyIndex = 0;
    } catch (e) {
      console.warn('[keys] decrypt google failed:', e);
    }

    const decryptPool = async (meta, readRaw, keyElPrefix, windowArr, windowIdx, inputPrefix) => {
      try {
        const keys = [];
        for (let i = 1; i <= meta.keyCount; i++) {
          let k = readRaw(i);
          if (k.startsWith('JVKS_')) {
            try {
              k = await sks.loadKey(`${meta.keyPrefix}_${i}`, k);
            } catch {
              k = '';
            }
            const el = $(`${keyElPrefix}-${i}`);
            if (el) el.value = k;
          }
          if (k) keys.push(k);
        }
        const win = /** @type {any} */ (window);
        win[windowArr] = keys;
        win[windowIdx] = 0;
      } catch (e) {
        console.warn(`[keys] decrypt ${windowArr} failed:`, e);
      }
    };
    await decryptPool(
      OR_META,
      readRawOrKey,
      'openrouter-key',
      'openRouterKeys',
      'openRouterKeyIndex'
    );
    await decryptPool(EL_META, readRawElKey, 'explabs-key', 'explabsKeys', 'explabsKeyIndex');
    await decryptPool(NV_META, readRawNvKey, 'nvidia-key', 'nvidiaKeys', 'nvidiaKeyIndex');
    await decryptPool(CO_META, readRawCoKey, 'cohere-key', 'cohereKeys', 'cohereKeyIndex');
    await decryptPool(SN_META, readRawSnKey, 'sensenova-key', 'sensenovaKeys', 'sensenovaKeyIndex');
  }

  // --- INIT EXTERNAL CONFIGURATIONS ---
  function initExternalConfigs() {
    const cfgMap = getFullCfgMap();
    cfgMap.forEach(([id, k, def = '']) => {
      const el = $(id);
      if (el) {
        let val =
          ls.getItem(k) ||
          (k === 'jarvis_global_context'
            ? ls.getItem('huanmu_global_context') || ls.getItem('javiss_global_context') || ''
            : '') ||
          def;
        if (typeof val === 'string' && (val.startsWith('JVENC_') || val.startsWith('ENC_'))) {
          val = deobfuscateKey(val);
        }
        el.value = val;
      }
    });
    if ($('live-temp-val')) $('live-temp-val').innerText = ls.getItem('live_temperature') || '0.7';
    if ($('lite-fallback-enabled'))
      $('lite-fallback-enabled').checked = ls.getItem('jarvis_lite_fallback_enabled') !== 'false';
    if ($('live-toggle-search'))
      $('live-toggle-search').checked = ls.getItem('live_search_enabled') !== 'false';
    if ($('toggle-url-scrape')) {
      $('toggle-url-scrape').checked = ls.getItem('jarvis_url_scrape_enabled') === 'true';
      $('toggle-url-scrape').onchange = e =>
        ls.setItem('jarvis_url_scrape_enabled', e.target.checked ? 'true' : 'false');
    }
    if ($('toggle-fact-check')) {
      $('toggle-fact-check').checked = ls.getItem('jarvis_fact_check_enabled') !== 'false';
      $('toggle-fact-check').onchange = e =>
        ls.setItem('jarvis_fact_check_enabled', e.target.checked ? 'true' : 'false');
    }
    if ($('live-toggle-context'))
      $('live-toggle-context').checked = ls.getItem('live_context_enabled') !== 'false';
    if ($('hide-deepseek-thinking-checkbox')) {
      $('hide-deepseek-thinking-checkbox').checked =
        ls.getItem('jarvis_hide_deepseek_thinking') === 'true';
      $('hide-deepseek-thinking-checkbox').onchange = e => {
        ls.setItem('jarvis_hide_deepseek_thinking', e.target.checked ? 'true' : 'false');
      };
    }
    if ($('hide-thinking-checkbox')) {
      $('hide-thinking-checkbox').checked = ls.getItem('jarvis_hide_thinking') === 'true';
      $('hide-thinking-checkbox').onchange = e => {
        ls.setItem('jarvis_hide_thinking', e.target.checked ? 'true' : 'false');
      };
    }
  }

  // --- LIVE TEMPERATURE + GLOBAL CONTEXT INPUT LISTENERS ---
  function wireSettingsKeyInputs() {
    const tempInput = $('live-temperature');
    if (tempInput) {
      tempInput.oninput = e => {
        if ($('live-temp-val')) $('live-temp-val').innerText = e.target.value;
      };
    }
    const ctxInput = $('global-context-input');
    if (ctxInput) {
      let _gcTimer = null;
      ctxInput.oninput = e => {
        ls.setItem('jarvis_global_context', e.target.value);
        ls.setItem('huanmu_global_context', e.target.value);
        // Debounced push lên Cloud Gist để không mất khi cài lại / đổi máy
        if (_gcTimer) clearTimeout(_gcTimer);
        _gcTimer = setTimeout(() => {
          if (window.JarvisSync && typeof window.JarvisSync.scheduleAutoSync === 'function') {
            window.JarvisSync.scheduleAutoSync(3000);
          }
        }, 2000);
      };
    }
  }

  // --- SAVE KEYS BUTTON HANDLER ---
  async function handleSaveKeys() {
    if (!window.secureKeyStorage) {
      try {
        await import('./crypto/key-storage.js');
      } catch (_) {}
    }
    const sks = window.secureKeyStorage;
    const pass = sks ? sks.getPassphrase() : '';
    // Google 10 keys
    for (let i = 1; i <= 10; i++) {
      const val = $(`api-key-${i}`)?.value.trim() || '';
      const nameVal = $(`api-key-name-${i}`)?.value.trim() || '';
      const stored = pass && val ? await sks.storeKey(`jarvis_api_${i}`, val) : val;
      ls.setItem(`jarvis_api_${i}`, stored);
      ls.setItem(`huanmu_api_${i}`, stored);
      ls.setItem(`jarvis_api_name_${i}`, nameVal);
      ls.setItem(`huanmu_api_name_${i}`, nameVal);
    }
    // System configs
    getFullCfgMap().forEach(([id, k]) => ls.setItem(k, $(id)?.value.trim() || ''));
    ls.setItem(
      'jarvis_lite_fallback_enabled',
      $('lite-fallback-enabled')?.checked ? 'true' : 'false'
    );
    ls.setItem('live_search_enabled', $('live-toggle-search')?.checked ? 'true' : 'false');
    ls.setItem('jarvis_url_scrape_enabled', $('toggle-url-scrape')?.checked ? 'true' : 'false');
    ls.setItem('jarvis_fact_check_enabled', $('toggle-fact-check')?.checked ? 'true' : 'false');
    ls.setItem('live_context_enabled', $('live-toggle-context')?.checked ? 'true' : 'false');
    ls.setItem(
      'jarvis_hide_deepseek_thinking',
      $('hide-deepseek-thinking-checkbox')?.checked ? 'true' : 'false'
    );

    // OpenRouter keys
    for (let i = 1; i <= OR_META.keyCount; i++) {
      const orVal = $(`openrouter-key-${i}`)?.value.trim() || '';
      const orName = $(`openrouter-key-name-${i}`)?.value.trim() || '';
      const orStored =
        pass && orVal && sks ? await sks.storeKey(`${OR_META.keyPrefix}_${i}`, orVal) : orVal;
      ls.setItem(`${OR_META.keyPrefix}_${i}`, orStored);
      ls.setItem(`${OR_META.keyNamePrefix}_${i}`, orName);
    }
    // Experiential Labs keys
    for (let i = 1; i <= EL_META.keyCount; i++) {
      const elVal = $(`explabs-key-${i}`)?.value.trim() || '';
      const elName = $(`explabs-key-name-${i}`)?.value.trim() || '';
      const elStored =
        pass && elVal && sks ? await sks.storeKey(`${EL_META.keyPrefix}_${i}`, elVal) : elVal;
      ls.setItem(`${EL_META.keyPrefix}_${i}`, elStored);
      ls.setItem(`${EL_META.keyNamePrefix}_${i}`, elName);
    }
    // NVIDIA keys
    for (let i = 1; i <= NV_META.keyCount; i++) {
      const nvVal = $(`nvidia-key-${i}`)?.value.trim() || '';
      const nvName = $(`nvidia-key-name-${i}`)?.value.trim() || '';
      const nvStored =
        pass && nvVal && sks ? await sks.storeKey(`${NV_META.keyPrefix}_${i}`, nvVal) : nvVal;
      ls.setItem(`${NV_META.keyPrefix}_${i}`, nvStored);
      ls.setItem(`${NV_META.keyNamePrefix}_${i}`, nvName);
    }
    // Cohere keys
    for (let i = 1; i <= CO_META.keyCount; i++) {
      const coVal = $(`cohere-key-${i}`)?.value.trim() || '';
      const coName = $(`cohere-key-name-${i}`)?.value.trim() || '';
      const coStored =
        pass && coVal && sks ? await sks.storeKey(`${CO_META.keyPrefix}_${i}`, coVal) : coVal;
      ls.setItem(`${CO_META.keyPrefix}_${i}`, coStored);
      ls.setItem(`${CO_META.keyNamePrefix}_${i}`, coName);
    }

    // SenseNova keys
    for (let i = 1; i <= SN_META.keyCount; i++) {
      const snVal = $(`sensenova-key-${i}`)?.value.trim() || '';
      const snName = $(`sensenova-key-name-${i}`)?.value.trim() || '';
      const snStored =
        pass && snVal && sks ? await sks.storeKey(`${SN_META.keyPrefix}_${i}`, snVal) : snVal;
      ls.setItem(`${SN_META.keyPrefix}_${i}`, snStored);
      ls.setItem(`${SN_META.keyNamePrefix}_${i}`, snName);
    }

    initAPIKeys();
    initExternalConfigs();
    initOpenRouterKeys();
    initExplabsKeys();
    initNvidiaKeys();
    initCohereKeys();
    initSenseNovaKeys();

    // Đẩy ngay API key ngoài lên Cloud Gist
    if (window.JarvisSync && typeof window.JarvisSync.scheduleAutoSync === 'function') {
      window.JarvisSync.scheduleAutoSync(3000);
    }
    const badSlots = [];
    for (let i = 1; i <= 10; i++) {
      const v = $(`api-key-${i}`)?.value.trim() || '';
      if (!v) continue;
      if (!validateGoogleKeyFormat(v).valid) badSlots.push(i);
    }
    if (badSlots.length) {
      showToast(
        `Đã lưu! ⚠️ Google Key #${badSlots.join(', #')} sai định dạng — kiểm tra lại.`,
        'warning'
      );
    } else {
      showToast('Đã lưu cấu hình Google & Hệ thống!');
    }
  }

  // --- PER-PROVIDER SAVE (khôi phục lưu riêng từng nhà cung cấp) ---
  const PROVIDER_SAVE_CONFIG = {
    openrouter: {
      meta: OR_META,
      inputPrefix: 'openrouter-key',
      init: () => initOpenRouterKeys(),
      label: 'OpenRouter',
    },
    explabs: {
      meta: EL_META,
      inputPrefix: 'explabs-key',
      init: () => initExplabsKeys(),
      label: 'Experiential Labs',
    },
    nvidia: {
      meta: NV_META,
      inputPrefix: 'nvidia-key',
      init: () => initNvidiaKeys(),
      label: 'NVIDIA',
    },
    cohere: {
      meta: CO_META,
      inputPrefix: 'cohere-key',
      init: () => initCohereKeys(),
      label: 'Cohere',
    },
    sensenova: {
      meta: SN_META,
      inputPrefix: 'sensenova-key',
      init: () => initSenseNovaKeys(),
      label: 'SenseNova',
    },
  };

  // --- AUTOSAVE 500ms (thay các nút Lưu từng provider) ---
  const AUTOSAVE_DELAY_MS = 500;
  const autosaveTimers = {};
  const autosaveHideTimers = {};
  let googleAutosaveTimer = null;

  function captureFocus() {
    const el = document.activeElement;
    if (!el || !el.id || typeof el.selectionStart !== 'number') return null;
    return { id: el.id, start: el.selectionStart, end: el.selectionEnd };
  }

  function restoreFocus(snap) {
    if (!snap) return;
    const el = $(snap.id);
    if (!el) return;
    try {
      el.focus({ preventScroll: true });
      el.setSelectionRange(snap.start, snap.end);
    } catch (_) {}
  }

  function showAutosaveCheck(kind) {
    let el = document.querySelector(`[data-autosave-status="${kind}"]`);
    if (!el) {
      const anchor = $(`${kind}-key-status-msg`) || $('key-status-msg');
      if (!anchor || !anchor.parentNode) return;
      el = document.createElement('span');
      el.className = 'key-autosave-status';
      el.dataset.autosaveStatus = kind;
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      anchor.parentNode.insertBefore(el, anchor.nextSibling);
    }
    el.textContent = 'Đã lưu';
    el.classList.add('show');
    if (autosaveHideTimers[kind]) clearTimeout(autosaveHideTimers[kind]);
    autosaveHideTimers[kind] = setTimeout(() => {
      el.classList.remove('show');
      el.textContent = '';
    }, 1800);
  }

  async function saveProviderKeys(kind, opts) {
    const cfg = PROVIDER_SAVE_CONFIG[kind];
    if (!cfg) return;
    const silent = !!(opts && opts.silent);
    if (!window.secureKeyStorage) {
      try {
        await import('./crypto/key-storage.js');
      } catch (_) {}
    }
    const sks = window.secureKeyStorage;
    const pass = sks ? sks.getPassphrase() : '';
    for (let i = 1; i <= cfg.meta.keyCount; i++) {
      const val = $(`${cfg.inputPrefix}-${i}`)?.value.trim() || '';
      const nameVal = $(`${cfg.inputPrefix}-name-${i}`)?.value.trim() || '';
      const stored =
        pass && val && sks ? await sks.storeKey(`${cfg.meta.keyPrefix}_${i}`, val) : val;
      ls.setItem(`${cfg.meta.keyPrefix}_${i}`, stored);
      ls.setItem(`${cfg.meta.keyNamePrefix}_${i}`, nameVal);
    }
    const focusSnap = silent ? captureFocus() : null;
    cfg.init();
    if (pass) await decryptStoredKeys();
    restoreFocus(focusSnap);
    if (window.JarvisSync && typeof window.JarvisSync.scheduleAutoSync === 'function') {
      window.JarvisSync.scheduleAutoSync(3000);
    }
    if (silent) showAutosaveCheck(kind);
    else showToast(`Đã lưu ${cfg.label} Key!`);
  }

  function scheduleProviderAutosave(kind) {
    if (autosaveTimers[kind]) clearTimeout(autosaveTimers[kind]);
    autosaveTimers[kind] = setTimeout(() => {
      autosaveTimers[kind] = null;
      void saveProviderKeys(kind, { silent: true });
    }, AUTOSAVE_DELAY_MS);
  }

  async function saveGoogleKeysSilent() {
    if (!window.secureKeyStorage) {
      try {
        await import('./crypto/key-storage.js');
      } catch (_) {}
    }
    const sks = window.secureKeyStorage;
    const pass = sks ? sks.getPassphrase() : '';
    for (let i = 1; i <= 10; i++) {
      const val = $(`api-key-${i}`)?.value.trim() || '';
      const nameVal = $(`api-key-name-${i}`)?.value.trim() || '';
      const stored = pass && val && sks ? await sks.storeKey(`jarvis_api_${i}`, val) : val;
      ls.setItem(`jarvis_api_${i}`, stored);
      ls.setItem(`huanmu_api_${i}`, stored);
      ls.setItem(`jarvis_api_name_${i}`, nameVal);
      ls.setItem(`huanmu_api_name_${i}`, nameVal);
    }
    const snap = captureFocus();
    initAPIKeys();
    restoreFocus(snap);
    if (window.JarvisSync && typeof window.JarvisSync.scheduleAutoSync === 'function') {
      window.JarvisSync.scheduleAutoSync(3000);
    }
    showAutosaveCheck('google');
  }

  function scheduleGoogleAutosave() {
    if (googleAutosaveTimer) clearTimeout(googleAutosaveTimer);
    googleAutosaveTimer = setTimeout(() => {
      googleAutosaveTimer = null;
      void saveGoogleKeysSilent();
    }, AUTOSAVE_DELAY_MS);
  }

  function wireKeyAutosave() {
    if (window.__jarvisKeyAutosaveWired) return;
    window.__jarvisKeyAutosaveWired = true;
    document.addEventListener('input', e => {
      const t = /** @type {HTMLElement} */ (e.target);
      if (!t || !t.id) return;
      const pm = /^(openrouter|explabs|nvidia|cohere|sensenova)-key(?:-name)?-\d+$/.exec(t.id);
      if (pm) {
        scheduleProviderAutosave(pm[1]);
        return;
      }
      if (/^api-key(?:-name)?-\d+$/.test(t.id)) scheduleGoogleAutosave();
    });
  }

  // --- KEY CHECK HANDLERS (Wave C): tách sang js/api-key-checks.js,
  // nạp trước file này trong index.html. Dùng DI để giữ nguyên hành vi cũ.
  const keyChecks = window.JarvisApiKeyChecks;
  if (!keyChecks) throw new Error('[api-keys] thiếu js/api-key-checks.js');
  keyChecks.configure({ $, ls, showToast, deobfuscateKey, OR_META, EL_META, NV_META, CO_META });
  const {
    handleCheckKeys,
    handleCheckOpenRouterKeys,
    handleCheckOpenRouterDuplicates,
    handleCheckNvidiaDuplicates,
    handleCheckExplabsDuplicates,
    handleCheckCohereDuplicates,
    handleCheckDuplicates,
    testNvidiaConnection,
  } = keyChecks;

  // Wiring buttons (guarded - chỉ chạy khi DOM đã có; chạy lại khi partial settings được nạp)
  const modelSelEl = $('model-select');
  if (modelSelEl) modelSelEl.addEventListener('change', () => renderKeyPoolMenu());

  function wireSettingsKeyButtons() {
    const saveBtn = $('btn-save-keys');
    if (saveBtn) saveBtn.onclick = () => handleSaveKeys();
    const checkBtn = $('btn-check-keys');
    if (checkBtn) checkBtn.onclick = async () => await handleCheckKeys();
    const dupBtn = $('btn-check-duplicates');
    if (dupBtn) dupBtn.onclick = () => handleCheckDuplicates();
    const checkOrBtn = $('btn-check-openrouter-keys');
    if (checkOrBtn) checkOrBtn.onclick = async () => await handleCheckOpenRouterKeys();
    const dupOrBtn = $('btn-check-openrouter-duplicates');
    if (dupOrBtn) dupOrBtn.onclick = () => handleCheckOpenRouterDuplicates();
    const dupElBtn = $('btn-check-explabs-duplicates');
    if (dupElBtn) dupElBtn.onclick = () => handleCheckExplabsDuplicates();
    const dupNvBtn = $('btn-check-nvidia-duplicates');
    if (dupNvBtn) dupNvBtn.onclick = () => handleCheckNvidiaDuplicates();
    const dupCoBtn = $('btn-check-cohere-duplicates');
    if (dupCoBtn) dupCoBtn.onclick = () => handleCheckCohereDuplicates();
    const testNvBtn = $('btn-test-nvidia');
    if (testNvBtn) testNvBtn.onclick = async () => await testNvidiaConnection();
  }

  // --- PUBLIC API ---
  window.initAPIKeys = initAPIKeys;
  window.initExternalConfigs = initExternalConfigs;
  window.initOpenRouterKeys = initOpenRouterKeys;
  window.findOpenRouterSlotIndexForKey = findOpenRouterSlotIndexForKey;
  window.initExplabsKeys = initExplabsKeys;
  window.findExplabsSlotIndexForKey = findExplabsSlotIndexForKey;
  window.initNvidiaKeys = initNvidiaKeys;
  window.findNvidiaSlotIndexForKey = findNvidiaSlotIndexForKey;
  window.initCohereKeys = initCohereKeys;
  window.findCohereSlotIndexForKey = findCohereSlotIndexForKey;
  window.initSenseNovaKeys = initSenseNovaKeys;
  window.findSenseNovaSlotIndexForKey = findSenseNovaSlotIndexForKey;
  window.refreshSlotKeySelects = refreshSlotKeySelects;
  window.renderKeyPoolMenu = renderKeyPoolMenu;
  window.handleCheckExplabsDuplicates = handleCheckExplabsDuplicates;
  window.handleCheckNvidiaDuplicates = handleCheckNvidiaDuplicates;
  window.handleCheckCohereDuplicates = handleCheckCohereDuplicates;
  window.handleSaveKeys = handleSaveKeys;
  window.saveProviderKeys = saveProviderKeys;
  window.saveOpenRouterKeys = () => saveProviderKeys('openrouter');
  window.saveExplabsKeys = () => saveProviderKeys('explabs');
  window.saveNvidiaKeys = () => saveProviderKeys('nvidia');
  window.saveCohereKeys = () => saveProviderKeys('cohere');
  window.saveSenseNovaKeys = () => saveProviderKeys('sensenova');
  window.decryptStoredKeys = decryptStoredKeys;
  window.handleCheckKeys = handleCheckKeys;
  window.handleCheckDuplicates = handleCheckDuplicates;
  window.handleCheckOpenRouterKeys = handleCheckOpenRouterKeys;
  window.handleCheckOpenRouterDuplicates = handleCheckOpenRouterDuplicates;

  function initSettingsKeysUI() {
    renderAllKeyContainers();
    initAPIKeys();
    initExternalConfigs();
    initOpenRouterKeys();
    initExplabsKeys();
    initNvidiaKeys();
    initCohereKeys();
    initSenseNovaKeys();
    wireSettingsKeyInputs();
    wireSettingsKeyButtons();
    wireKeyAutosave();
    wireKeystoreUI();
    wireSqliteMigrationUI();
    // Lazy-load keystore module on demand (không chặn boot)
    import('./crypto/key-storage.js')
      .then(() => {
        try {
          wireKeystoreUI();
        } catch (_) {}
        if (typeof decryptStoredKeys === 'function') decryptStoredKeys();
      })
      .catch(() => {});
    // Phase 1.1: async decrypt pass (opt-in, no-op nếu không có passphrase)
    if (typeof decryptStoredKeys === 'function') decryptStoredKeys();
  }

  function wireSqliteMigrationUI() {
    const status = $('sqlite-migration-status');
    const setMsg = (t, c) => {
      if (status) {
        status.innerText = t;
        status.style.color = c || 'var(--text-muted)';
      }
    };
    // Câu trạng thái feature flag trong Cài đặt (thay thanh nổi "SQLite off" ngoài màn hình chat)
    const flagNote = $('sqlite-flag-status');
    const renderFlagNote = () => {
      if (!flagNote) return;
      const on =
        typeof window.useSqliteSessions === 'function' ? window.useSqliteSessions() : false;
      flagNote.innerHTML = on
        ? 'SQLite: <strong>ON</strong> — phiên chat đọc/ghi từ SQLite (OPFS), IndexedDB vẫn ghi song song (feature flag <code>jarvis_use_sqlite</code>).'
        : 'SQLite: <strong>OFF</strong> — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).';
    };
    renderFlagNote();
    const toggleSqlite = $('toggle-use-sqlite');
    if (toggleSqlite && !toggleSqlite.dataset.wired) {
      toggleSqlite.dataset.wired = '1';
      toggleSqlite.checked =
        typeof window.useSqliteSessions === 'function' ? window.useSqliteSessions() : false;
      toggleSqlite.onchange = () => {
        if (typeof window.setUseSqliteSessions === 'function')
          window.setUseSqliteSessions(toggleSqlite.checked);
        const msg = $('sqlite-migration-status');
        if (msg)
          msg.innerText = toggleSqlite.checked ? '✅ SQLite phiên: BẬT' : '⏸️ SQLite phiên: TẮT';
        renderFlagNote();
      };
    }
    const btnMig = $('btn-migrate-sqlite');
    if (btnMig && !btnMig.dataset.wired) {
      btnMig.dataset.wired = '1';
      btnMig.onclick = async () => {
        if (!window.migrationImporter) {
          try {
            await import('./storage/migration-importer.js');
          } catch (e) {
            setMsg('⚠️ Module chưa nạp', 'var(--danger)');
            return;
          }
        }
        if (!window.migrationImporter) {
          setMsg('⚠️ Module chưa nạp', 'var(--danger)');
          return;
        }
        setMsg('⏳ Đang migrate...', 'var(--text-muted)');
        try {
          const res = await window.migrationImporter.run();
          if (res.skipped) setMsg('ℹ️ Đã migrate trước đó', 'var(--text-muted)');
          else
            setMsg(
              `✅ ${res.sessions} phiên, ${res.messages} tin, ${res.memories} ký ức, ${res.files} tệp`,
              'var(--success)'
            );
        } catch (e) {
          setMsg('❌ ' + (e && e.message ? e.message : e), 'var(--danger)');
        }
      };
    }
    const btnStatus = $('btn-sqlite-status');
    if (btnStatus && !btnStatus.dataset.wired) {
      btnStatus.dataset.wired = '1';
      btnStatus.onclick = async () => {
        if (!window.sqliteAdapter) {
          try {
            const mod = await import('./storage/sqlite.js');
            window.sqliteAdapter = window.sqliteAdapter || mod.default || mod;
          } catch (e) {
            setMsg('⚠️ SQLite chưa nạp', 'var(--danger)');
            return;
          }
        }
        const adapter = window.sqliteAdapter;
        if (!adapter) {
          setMsg('⚠️ SQLite chưa nạp', 'var(--danger)');
          return;
        }
        if (!adapter.isSqliteSupported()) {
          setMsg('⚠️ OPFS/WASM không hỗ trợ', 'var(--danger)');
          return;
        }
        try {
          const h = await adapter.openOpfsDb('jarvis.db');
          const rows = await adapter.querySql(h, 'SELECT key,value FROM meta');
          const meta = {};
          rows.forEach(r => (meta[r.key] = r.value));
          await adapter.closeSqlite(h);
          setMsg(
            meta.migrated_from_idb === '1'
              ? `✅ Đã migrate (${meta.counts || ''})`
              : 'ℹ️ Chưa migrate',
            'var(--text-muted)'
          );
        } catch (e) {
          setMsg('❌ ' + (e && e.message ? e.message : e), 'var(--danger)');
        }
      };
    }
  }

  function wireKeystoreUI() {
    const input = $('keystore-passphrase-input');
    const status = $('keystore-status-msg');
    if (!window.secureKeyStorage) {
      import('./crypto/key-storage.js')
        .then(() => {
          try {
            wireKeystoreUI();
          } catch (_) {}
        })
        .catch(() => {});
      return;
    }
    const sks = window.secureKeyStorage;
    if (!sks) return;
    const current = sks.getPassphrase();
    if (input && current) input.value = current;
    const setMsg = (t, c) => {
      if (status) {
        status.innerText = t;
        status.style.color = c;
      }
    };
    const btnSet = $('btn-set-passphrase');
    if (btnSet && !btnSet.dataset.wired) {
      btnSet.dataset.wired = '1';
      btnSet.onclick = () => {
        const p = input ? input.value.trim() : '';
        if (!p) {
          setMsg('⚠️ Passphrase trống', 'var(--danger)');
          return;
        }
        sks.setPassphrase(p);
        setMsg('✅ Đã đặt passphrase', 'var(--success)');
      };
    }
    const btnMig = $('btn-migrate-encrypted');
    if (btnMig && !btnMig.dataset.wired) {
      btnMig.dataset.wired = '1';
      btnMig.onclick = async () => {
        const p = sks.getPassphrase();
        if (!p) {
          setMsg('⚠️ Đặt passphrase trước', 'var(--danger)');
          return;
        }
        let total = 0;
        for (const prefix of ['jarvis', 'openrouter', 'explabs', 'nvidia', 'cohere', 'sensenova']) {
          // map provider → keyPrefix actually used
        }
        total += await sks.migratePlainToEncrypted('jarvis_api', 10);
        total += await sks.migratePlainToEncrypted('jarvis_openrouter_keys', OR_META.keyCount);
        total += await sks.migratePlainToEncrypted('jarvis_explabs_api', EL_META.keyCount);
        total += await sks.migratePlainToEncrypted('jarvis_nvidia_keys', NV_META.keyCount);
        total += await sks.migratePlainToEncrypted('jarvis_cohere_keys', CO_META.keyCount);
        total += await sks.migratePlainToEncrypted('jarvis_sensenova_keys', SN_META.keyCount);
        setMsg(`✅ Đã migrate ${total} slot`, 'var(--success)');
        if (typeof window.initAPIKeys === 'function') window.initAPIKeys();
      };
    }
    const btnClear = $('btn-clear-passphrase');
    if (btnClear && !btnClear.dataset.wired) {
      btnClear.dataset.wired = '1';
      btnClear.onclick = () => {
        sks.setPassphrase('');
        if (input) input.value = '';
        setMsg('✅ Đã tắt mã hoá (key còn JVKS_ cũ, giải mã không được)', 'var(--warning)');
      };
    }
  }

  // Tự khởi tạo khi module chạy và khi partial settings được nạp
  initSettingsKeysUI();
  document.addEventListener('jarvis:partial-injected', e => {
    if (e.detail?.name === 'settings') initSettingsKeysUI();
  });
})();
