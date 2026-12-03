// Phase 5 send pipeline (ES Module)
// Nạp sau app.js (DOM đã sẵn sàng). Export initSendPipeline() để index.html gọi.

import { state } from './state.js';

// Re-export state properties to window for backward compatibility with classic scripts
// This maintains compatibility with globals.js and other modules that read from window.*
Object.defineProperty(window, 'sessions', {
  get: () => state.sessions,
  set: (v) => { state.sessions = v; },
  configurable: true,
});
Object.defineProperty(window, 'activeId', {
  get: () => state.activeId,
  set: (v) => { state.activeId = v; },
  configurable: true,
});
Object.defineProperty(window, 'chatHistory', {
  get: () => state.chatHistory,
  set: (v) => { state.chatHistory = v; },
  configurable: true,
});
Object.defineProperty(window, 'filesData', {
  get: () => state.filesData,
  set: (v) => { state.filesData = v; },
  configurable: true,
});
Object.defineProperty(window, 'txtContent', {
  get: () => state.txtContent,
  set: (v) => { state.txtContent = v; },
  configurable: true,
});
Object.defineProperty(window, 'isProcessing', {
  get: () => state.isProcessing,
  set: (v) => { state.isProcessing = v; },
  configurable: true,
});
Object.defineProperty(window, 'abortController', {
  get: () => state.abortController,
  set: (v) => { state.abortController = v; },
  configurable: true,
});
Object.defineProperty(window, 'apiKeys', {
  get: () => state.apiKeys,
  set: (v) => { state.apiKeys = v; },
  configurable: true,
});
Object.defineProperty(window, 'globalKeyIndex', {
  get: () => state.globalKeyIndex,
  set: (v) => { state.globalKeyIndex = v; },
  configurable: true,
});
Object.defineProperty(window, 'liveKeyIndex', {
  get: () => state.liveKeyIndex,
  set: (v) => { state.liveKeyIndex = v; },
  configurable: true,
});
Object.defineProperty(window, 'liveRetryCount', {
  get: () => state.liveRetryCount,
  set: (v) => { state.liveRetryCount = v; },
  configurable: true,
});
Object.defineProperty(window, 'folders', {
  get: () => state.folders,
  set: (v) => { state.folders = v; },
  configurable: true,
});
Object.defineProperty(window, 'activeFolder', {
  get: () => state.activeFolder,
  set: (v) => { state.activeFolder = v; },
  configurable: true,
});
Object.defineProperty(window, 'customPrompts', {
  get: () => state.customPrompts,
  set: (v) => { state.customPrompts = v; },
  configurable: true,
});
Object.defineProperty(window, 'openTabs', {
  get: () => state.openTabs,
  set: (v) => { state.openTabs = v; },
  configurable: true,
});
Object.defineProperty(window, 'oLay', {
  get: () => state.oLay,
  set: (v) => { state.oLay = v; },
  configurable: true,
});
Object.defineProperty(window, 'currentSelectedText', {
  get: () => state.currentSelectedText,
  set: (v) => { state.currentSelectedText = v; },
  configurable: true,
});
Object.defineProperty(window, 'openRouterKeys', {
  get: () => state.openRouterKeys,
  set: (v) => { state.openRouterKeys = v; },
  configurable: true,
});
Object.defineProperty(window, 'openRouterKeyIndex', {
  get: () => state.openRouterKeyIndex,
  set: (v) => { state.openRouterKeyIndex = v; },
  configurable: true,
});
Object.defineProperty(window, 'nvidiaKeys', {
  get: () => state.nvidiaKeys,
  set: (v) => { state.nvidiaKeys = v; },
  configurable: true,
});
Object.defineProperty(window, 'nvidiaKeyIndex', {
  get: () => state.nvidiaKeyIndex,
  set: (v) => { state.nvidiaKeyIndex = v; },
  configurable: true,
});
Object.defineProperty(window, 'cohereKeys', {
  get: () => state.cohereKeys,
  set: (v) => { state.cohereKeys = v; },
  configurable: true,
});
Object.defineProperty(window, 'cohereKeyIndex', {
  get: () => state.cohereKeyIndex,
  set: (v) => { state.cohereKeyIndex = v; },
  configurable: true,
});
Object.defineProperty(window, 'explabsKeys', {
  get: () => state.explabsKeys,
  set: (v) => { state.explabsKeys = v; },
  configurable: true,
});
Object.defineProperty(window, 'explabsKeyIndex', {
  get: () => state.explabsKeyIndex,
  set: (v) => { state.explabsKeyIndex = v; },
  configurable: true,
});
Object.defineProperty(window, 'cfgMap', {
  get: () => state.cfgMap,
  set: (v) => { state.cfgMap = v; },
  configurable: true,
});
Object.defineProperty(window, 'SAFETY', {
  get: () => state.SAFETY,
  set: (v) => { state.SAFETY = v; },
  configurable: true,
});
Object.defineProperty(window, 'FLASH_LITE_MODEL', {
  get: () => state.FLASH_LITE_MODEL,
  set: (v) => { state.FLASH_LITE_MODEL = v; },
  configurable: true,
});
Object.defineProperty(window, 'DOM', {
  get: () => state.DOM,
  set: (v) => { state.DOM = v; },
  configurable: true,
});
Object.defineProperty(window, 'autoSummaryThreshold', {
  get: () => state.autoSummaryThreshold,
  set: (v) => { state.autoSummaryThreshold = v; },
  configurable: true,
});
Object.defineProperty(window, 'flushingOfflineQueue', {
  get: () => state.flushingOfflineQueue,
  set: (v) => { state.flushingOfflineQueue = v; },
  configurable: true,
});
Object.defineProperty(window, 'isHandsFreeActive', {
  get: () => state.isHandsFreeActive,
  set: (v) => { state.isHandsFreeActive = v; },
  configurable: true,
});
Object.defineProperty(window, 'isHandsFreeSpeaking', {
  get: () => state.isHandsFreeSpeaking,
  set: (v) => { state.isHandsFreeSpeaking = v; },
  configurable: true,
});

// Original send pipeline logic (unchanged, uses window.* which now maps to state)
const __initSendPipeline = () => {
  DOM.sendBtn.onclick = async () => {
    // bên dưới đã gọi bD?.remove() trước khi khối let ở cuối handler chạy -> TDZ.
    let bD;
    if (isProcessing) return abortController?.abort();
    // Bảo đảm thư viện Google GenAI đã nạp (lười từ CDN) trước khi gửi
    if (navigator.onLine && typeof window.ensureGoogleGenAI === 'function') {
      try {
        await window.ensureGoogleGenAI();
      } catch (_) {}
    }
    const rawMsg = DOM.input.value.trim();
    if (rawMsg.startsWith('/') && executeChatSlashCommand(rawMsg)) {
      DOM.input.value = '';
      DOM.input.style.height = 'auto';
      ls.removeItem('jarvis_draft');
      updateTokenCount();
      return;
    }
    let am = DOM.model.value || 'gemini-3.6-flash';
    // Offline: nếu LLM Offline bật và model đã tải, tự chuyển sang local (không cần mạng/API key)
    const autoLocalOffline =
      !navigator.onLine &&
      !!window.LocalLLM &&
      window.LocalLLM.isEnabled() &&
      window.LocalLLM.isReady();
    if (autoLocalOffline) {
      const lm = window.LocalLLM.getSelectedModel();
      const reverseMap = {
        'Qwen2.5-0.5B-Instruct-q4f16_1-MLC': 'local:qwen2.5-0.5b',
        'Qwen2.5-1.5B-Instruct-q4f16_1-MLC': 'local:qwen2.5-1.5b',
        'Qwen2.5-3B-Instruct-q4f16_1-MLC': 'local:qwen2.5-3b',
        'Qwen2.5-7B-Instruct-q4f16_1-MLC': 'local:qwen2.5-7b',
      };
      am = reverseMap[lm] || 'local:qwen2.5-3b';
    }
    const msg = rawMsg;
    if (!msg && !filesData.length && !txtContent) return;
    document.querySelectorAll('.follow-up-container').forEach(el => el.remove());

    const cs = sessions.find(x => x.id === activeId);
    const currentEngine = cs?.engine || DOM.engineSel?.value || 'stream';

    // --- OFFLINE: không có mạng thì xếp tin nhắn vào hàng đợi và hiện ngay trong
    // khung chat (optimistic UI) thay vì báo lỗi rồi mất nội dung đã gõ. ---
    if (
      window.JarvisOfflineQueue &&
      !flushingOfflineQueue &&
      !window.JarvisOfflineQueue.isOnline() &&
      !autoLocalOffline
    ) {
      if ((filesData || []).some(f => !/^text\//.test(f.type || ''))) {
        showToast(
          '📴 Đang ngoại tuyến — chỉ xếp hàng được tin nhắn văn bản, hãy bỏ ảnh/tệp đính kèm.',
          'warning'
        );
        return;
      }
      if (!msg) {
        showToast('📴 Đang ngoại tuyến — chưa có nội dung để xếp hàng.', 'warning');
        return;
      }
      const queuedItem = window.JarvisOfflineQueue.enqueue({
        sessionId: activeId,
        text: msg,
        txtContent,
        model: am,
        engine: currentEngine,
      });
      if (!queuedItem) {
        showToast('Hàng đợi ngoại tuyến đã đầy (20 tin) — hãy xoá bớt rồi thử lại.', 'danger');
        return;
      }
      appendMsg('user', msg, chatHistory.length, false);
      DOM.input.value = '';
      DOM.input.style.height = '38px';
      ls.removeItem('jarvis_draft');
      updateTokenCount();
      if (filesData.length) DOM.clearFilesBtn.click();
      renderPendingQueue();
      showToast('📴 Đã xếp hàng — tin sẽ tự gửi khi có mạng trở lại.', 'info');
      return;
    }
    // DEBUG: dấu vết lượt gửi (đọc bằng: copy(JSON.stringify(window.__jarvisTurnDebug)))
    window.__jarvisTurnDebug = {
      model: am,
      engine: currentEngine,
      startedAt: new Date().toISOString(),
      startedAtMs: performance.now(),
    };

    // --- ẢNH: mọi model đều được gửi kèm ảnh; nếu provider/nền tảng từ chối thì báo
    // toast theo đúng TÊN model đang chọn và gửi lại lượt đó không kèm ảnh. ---
    // Helper: lấy provider cho modelId — ưu tiên data-provider của option trong #model-select (optgroup),
    // fallback resolveCompatProvider
    const getModelProvider = modelId => {
      const mid = String(modelId || '').trim();
      // 1. Nếu là model ĐANG CHỌN trong dropdown: lấy đúng option đang được chọn.
      //    Model id có thể trùng giữa nhiều provider (vd particle-ai/particle-1:free
      //    ở OpenRouter và Kilo) — .find() theo value sẽ luôn lấy option đầu tiên.
      const selOpt = DOM.model?.options?.[DOM.model.selectedIndex];
      if (selOpt && String(selOpt.value).trim() === mid && selOpt.dataset?.provider)
        return selOpt.dataset.provider;
      // 2. Model không phải model đang chọn (tin nhắn cũ): tìm option theo value
      const opt = Array.from(DOM.model?.options || []).find(o => o.value === mid);
      if (opt?.dataset?.provider) return opt.dataset.provider;
      // 3. Fallback to resolveCompatProvider
      const cp = typeof resolveCompatProvider === 'function' ? resolveCompatProvider(mid) : null;
      if (cp?.provider) return cp.provider.id;
      // 4. Check Explabs
      const expModels = Array.isArray(window.EXPLABS_MODELS) ? window.EXPLABS_MODELS : [];
      if (expModels.includes(mid)) return 'explabs';
      return 'google';
    };

    const modelLabelOf = id => {
      const mid = String(id || '').trim();
      const providerId = getModelProvider(mid);
      // Try to get modelLabel from provider if available
      if (providerId && window.COMPAT_PROVIDERS?.[providerId]?.modelLabel) {
        try {
          return window.COMPAT_PROVIDERS[providerId].modelLabel(mid);
        } catch (_) {}
      }
      const opt = Array.from(DOM.model?.options || []).find(o => o.value === mid);
      return (opt?.text || mid || 'Model').trim();
    };
    // Chỉ bắt lỗi "model không nhận ảnh" (không bắt lỗi ảnh hỏng/quá lớn/mất mạng)
    const isImageRejection = msg => {
      const s = String(msg || '');
      if (!s) return false;
      return (
        /(does not|doesn't|do not|cannot|can't|unable to|not able to)\s+(process|support|accept|handle|read)\s+[^.\n]{0,30}(image|vision|visual|photo|picture)/i.test(
          s
        ) ||
        /(image|vision|visual|multimodal)[^.\n]{0,40}(not supported|is not supported|unsupported|not accepted|not allowed)/i.test(
          s
        ) ||
        /unsupported[_\s](media|modality|content[_\s]?type)/i.test(s) ||
        /(only|text-only)[^.\n]{0,30}(text|language)[^.\n]{0,30}(input|model|supported)/i.test(s)
      );
    };
    const notifyImagesUnsupported = label => {
      showToast(
        `⚠️ ${label} does not process images (không xử lý ảnh) — đã gửi lại không kèm ảnh.`,
        'warning'
      );
      console.warn('[Ảnh] Provider từ chối ảnh:', label);
    };

    let gKey = '';
    let keyIndexNum = 1;

    const manualSel = getGoogleKeySlot();
    if (manualSel !== 'auto') {
      const idx = parseInt(manualSel, 10) + 1;
      let manualKey = (
        ls.getItem(`jarvis_api_${idx}`) ||
        ls.getItem(`huanmu_api_${idx}`) ||
        ls.getItem(`javiss_api_${idx}`) ||
        ''
      ).trim();
      if (manualKey.startsWith('JVENC_') || manualKey.startsWith('ENC_'))
        manualKey = deobfuscateKey(manualKey);
      gKey = manualKey;
      keyIndexNum = idx;
      if (cs && currentEngine === 'interactions') {
        cs.assignedApiKey = gKey;
        await saveToDB(cs);
        renderSel();
        if (typeof scheduleAutoSync === 'function') {
          scheduleAutoSync(15000);
        }
      }
    } else if (currentEngine === 'interactions') {
      if (!cs?.assignedApiKey || !apiKeys.includes(cs.assignedApiKey)) {
        gKey = getSessionApiKey(cs, true);
        if (cs) {
          cs.assignedApiKey = gKey;
          await saveToDB(cs);
          renderSel();
        }
      } else {
        gKey = cs.assignedApiKey;
      }
      keyIndexNum = findSlotIndexForKey(gKey);
    } else {
      gKey = getSessionApiKey(cs, true);
      keyIndexNum = findSlotIndexForKey(gKey);
    }

    // Model Experiential Labs dùng bể 5 key riêng (xoay tua + đếm lượt).
    // Kiểm tra Explabs TRƯỚC và loại trừ khỏi nhánh compat, để thứ tự nhánh không
    // còn phụ thuộc vào việc ID có nằm trong COMPAT_PROVIDERS hay không.
    const usesExplabs = (window.EXPLABS_MODELS || []).includes(am);
    const usesLocalLLM = String(am || '').startsWith('local:');
    // Model từ gateway OpenAI-compatible (OpenRouter/NVIDIA/Cohere + dynamic providers) không dùng Google API Key
    const providerId = getModelProvider(am);
    const usesCompatGateway =
      !usesExplabs && providerId !== 'google' && !!window.COMPAT_PROVIDERS?.[providerId];
    if (usesCompatGateway) {
      const compatNow = window.COMPAT_PROVIDERS[providerId];
      // Generic key handling for ALL OpenAI-compatible providers (NVIDIA, Cohere, OpenRouter, dynamic)
      // Use provider's keyStorageMultiple() to get correct localStorage key names
      const keyStorageNames =
        typeof compatNow.keyStorageMultiple === 'function' ? compatNow.keyStorageMultiple() : [];
      const keyCount = keyStorageNames.length;

      const keyAtSlot = slot => {
        if (slot < 1 || slot > keyCount) return '';
        const keyName = keyStorageNames[slot - 1];
        let v = (ls.getItem(keyName) || '').trim();
        if (v.startsWith('JVENC_') || v.startsWith('ENC_')) v = deobfuscateKey(v);
        return v;
      };

      const slotOfKey = key => {
        const idx = keyStorageNames.indexOf(key);
        return idx >= 0 ? idx + 1 : 1;
      };

      // Read all keys for this provider
      const allKeys = keyStorageNames
        .map(name => {
          let v = (ls.getItem(name) || '').trim();
          if (v.startsWith('JVENC_') || v.startsWith('ENC_')) v = deobfuscateKey(v);
          return v;
        })
        .filter(Boolean);

      // Get selector element if exists (dynamic providers may not have UI selector)
      const selEl = $('' + compatNow.id + '-key-select');
      const sel = selEl ? selEl.value : 'auto';

      if (sel !== 'auto' && keyCount > 0) {
        // Manual slot selection: get key from that slot (sel is 0-based index)
        const slotIdx = parseInt(sel, 10);
        if (!isNaN(slotIdx) && slotIdx >= 0 && slotIdx < keyCount) {
          const picked = keyAtSlot(slotIdx + 1) || allKeys[0] || '';
          if (picked) {
            gKey = picked;
            keyIndexNum = slotOfKey(picked);
          }
        }
      } else if (allKeys.length) {
        // Auto round-robin through available keys
        const providerKeyIndexVar = compatNow.keyIndexVar || compatNow.id + 'KeyIndex';
        const providerKeyIndex =
          /** @type {any} */ (window[providerKeyIndexVar] || 0) % allKeys.length;
        gKey = allKeys[providerKeyIndex];
        /** @type {any} */ (window)[providerKeyIndexVar] = (providerKeyIndex + 1) % allKeys.length;
        keyIndexNum = slotOfKey(gKey);
      } else {
        // Fallback to legacy single key if exists
        const legacyKeyName = compatNow.keyStorage || 'jarvis_' + compatNow.id + '_api';
        gKey = (ls.getItem(legacyKeyName) || '').trim();
        if (gKey.startsWith('JVENC_') || gKey.startsWith('ENC_')) gKey = deobfuscateKey(gKey);
        keyIndexNum = 1;
      }

      if (!gKey) {
        if (bD) /** @type {any} */ (bD).remove();
        return showToast(
          'Vui lòng nhập API Key cho provider ' +
            (compatNow.label || compatNow.id) +
            ' trong Cài đặt (⚙️)!',
          'danger'
        );
      }

      // Record usage if function exists
      const recordFn =
        window['record' + compatNow.id.charAt(0).toUpperCase() + compatNow.id.slice(1) + 'Request'];
      if (typeof recordFn === 'function') recordFn(keyIndexNum, am);
    } else if (usesLocalLLM) {
      // LLM Offline (WebLLM): không cần API key cloud. gKey để trống.
      gKey = '';
      keyIndexNum = 0;
    } else if (usesExplabs) {
      // Xoay tua 5 key Experiential Labs, đọc theo SỐ Ô (slot) để khớp bộ đếm
      const elKeyAtSlot = slot => {
        let v = (ls.getItem(`jarvis_explabs_api_${slot}`) || '').trim();
        if (v.startsWith('JVENC_') || v.startsWith('ENC_')) v = deobfuscateKey(v);
        return v;
      };
      const elSlotOfKey = key =>
        typeof window.findExplabsSlotIndexForKey === 'function'
          ? window.findExplabsSlotIndexForKey(key)
          : Math.max(1, (window.explabsKeys || []).indexOf(key) + 1);
      const elKeys =
        typeof window.explabsKeys !== 'undefined' && Array.isArray(window.explabsKeys)
          ? window.explabsKeys.filter(Boolean)
          : [];
      const elSelEl = $('explabs-key-select');
      const elSel = elSelEl ? elSelEl.value : 'auto';

      if (elSel !== 'auto') {
        // Chọn thủ công 1 ô: luôn lấy đúng key của ô đó
        const picked = elKeyAtSlot(parseInt(elSel, 10) + 1) || elKeys[0] || '';
        if (picked) {
          gKey = picked;
          keyIndexNum = elSlotOfKey(picked);
        }
      } else if (elKeys.length) {
        // Tự động xoay tua vòng tròn qua các ô có key
        const elIdx = (window.explabsKeyIndex || 0) % elKeys.length;
        gKey = elKeys[elIdx];
        window.explabsKeyIndex = (elIdx + 1) % elKeys.length;
        keyIndexNum = elSlotOfKey(gKey);
      } else {
        // Fallback về key đơn cũ (nếu 5 ô mới đều trống)
        gKey = (ls.getItem('explabs_api_key') || '').trim();
        if (gKey.startsWith('JVENC_') || gKey.startsWith('ENC_')) gKey = deobfuscateKey(gKey);
        keyIndexNum = 1;
      }
      if (!gKey) {
        if (bD) /** @type {any} */ (bD).remove();
        return showToast('Vui lòng nhập Experiential Labs API Key trong Cài đặt (⚙️)!', 'danger');
      }
      if (typeof window.recordExplabsRequest === 'function')
        window.recordExplabsRequest(keyIndexNum, am);
    } else {
      if (!gKey) return showToast('Cần ít nhất 1 Google API Key trong Cài đặt!', 'danger');
    }

    // Khóa Google dùng cho các tác vụ phụ trợ (Flash Lite): auto-name, follow-up, RAG learn,
    // trích xuất từ khóa tìm kiếm. Khi model chính là compat gateway (NVIDIA/Kilo/OpenRouter/
    // Cohere/dynamic) hoặc Explabs, gKey là key của provider đó -> KHÔNG dùng cho Gemini.
    // Phải lấy key Google riêng để tránh gọi Gemini bằng key sai -> fail im lặng.
    let auxGoogleKey = gKey;
    if (usesCompatGateway || usesExplabs || !auxGoogleKey) {
      auxGoogleKey =
        (typeof getSessionApiKey === 'function' ? getSessionApiKey(cs, true) : null) ||
        (Array.isArray(apiKeys) && apiKeys.length ? apiKeys[0] : '') ||
        '';
      // Fallback: lấy key Google đầu tiên khả dụng (kể cả khi dùng model Google nhưng gKey rỗng)
      if (!auxGoogleKey) {
        const ls = window.ls || localStorage;
        for (let i = 1; i <= 10; i++) {
          let k = (ls.getItem(`jarvis_api_${i}`) || '').trim();
          if (k) {
            if (k.startsWith('JVENC_') || k.startsWith('ENC_')) k = deobfuscateKey(k);
            auxGoogleKey = k;
            break;
          }
        }
      }
      if (auxGoogleKey && (auxGoogleKey.startsWith('JVENC_') || auxGoogleKey.startsWith('ENC_')))
        auxGoogleKey = deobfuscateKey(auxGoogleKey);
    }

    ls.removeItem('jarvis_draft');
    isProcessing = true;
    abortController = new AbortController();
    try {
      if (navigator.vibrate) navigator.vibrate(25);
    } catch (_) {}
    // Gateway OpenAI-compatible (OpenRouter) và Experiential Labs không dùng Google Key
    // nên không ghi quota Google - hai bên có bộ đếm riêng, ghi ở trên khi xoay key
    if (!usesCompatGateway && !usesExplabs) recordKeyRequest(keyIndexNum, am);

    DOM.sendBtn.innerHTML = `<span>Dừng</span> 🛑`;
    DOM.sendBtn.style.background = 'var(--danger)';

    // Model thật sự đã trả lời
    let effectiveModel = am;
    let finalResp = '',
      botTime = getNowTime24h(),
      dispText = msg || '📎 [Gửi tệp]',
      fP =
        (txtContent ? (msg ? msg + '\n\n' + txtContent : txtContent) : msg).trim() ||
        'Hãy phân tích nội dung này.';
    let recordedIxId = null;
    let streamFinishReason = null;
    let pS = false,
      lastErr = null;
    let ragMatches = [];
    const startTime = performance.now();

    // --- FAILOVER MODEL DỰ PHÒNG ---------------------------------------------
    // Provider hết quota / quá tải (429, 503) / không kết nối được thì tự chuyển
    // sang model kế tiếp (Gemini → Gemini Flash Lite, model gateway → Gemini Flash
    // Lite) thay vì bỏ cả lượt. Logic chuỗi/ngân sách nằm ở js/failover.js.
    // forceStreamEngine: khi đã đổi model thì bỏ qua Interactions API cho lượt này,
    // tránh gửi previous_interaction_id của model cũ sang model mới.
    let forceStreamEngine = false;
    const failoverState = window.JarvisFailover?.createState
      ? window.JarvisFailover.createState(am)
      : { startedAt: Date.now(), budgetMs: 22000, tried: new Set([am]) };

    // Badge nhỏ trên header tin nhắn khi app tự đổi model (dùng cho mọi nhánh gửi).
    const showTurnModelBadge = (model, tone, title) => {
      const tones = {
        amber: ['#f59e0b', 'rgba(245,158,11,.15)', 'rgba(245,158,11,.4)', '🔁'],
        sky: ['#38bdf8', 'rgba(56,189,248,.15)', 'rgba(56,189,248,.4)', '⚡'],
      };
      const [color, bg, border, icon] = tones[tone] || tones.amber;
      try {
        const header = bD?.querySelector('.message-header');
        if (!header || header.querySelector('.model-fallback-badge')) return;
        const badge = document.createElement('span');
        badge.className = 'model-fallback-badge';
        badge.style.cssText = `font-size:.68rem;font-weight:700;padding:2px 6px;border-radius:6px;background:${bg};color:${color};border:1px solid ${border};margin-left:6px;white-space:nowrap;`;
        badge.title = title;
        badge.innerText = icon + ' ' + model;
        header.appendChild(badge);
      } catch (_) {}
    };

    // Chuyển sang model dự phòng kế tiếp nếu lỗi thuộc dạng tạm thời và còn ngân sách.
    // Trả true khi đã đổi model (luồng gửi tiếp tục với model mới).
    const switchToFailoverModel = (status, message, tone = 'amber') => {
      const api = window.JarvisFailover;
      if (!api || typeof api.nextTarget !== 'function') return false;
      if (abortController?.signal?.aborted) return false;
      if (!api.isFailoverable(status, message)) return false;
      if (!api.withinBudget(failoverState)) {
        console.warn('[Failover] Hết ngân sách chờ, giữ nguyên model hiện tại.');
        return false;
      }
      const next = api.nextTarget(am, failoverState.tried);
      if (!next) return false;
      // Chuyển sang Gemini chỉ khả thi khi còn key Google dùng được.
      const googleKey =
        (cs?.assignedApiKey && apiKeys.includes(cs.assignedApiKey) && cs.assignedApiKey) ||
        getSessionApiKey(cs, false) ||
        apiKeys[0] ||
        '';
      if (!googleKey) {
        console.warn('[Failover] Không có Google API Key để chuyển sang', next);
        return false;
      }
      const fromLabel = modelLabelOf(am);
      failoverState.tried.add(next);
      am = next;
      effectiveModel = next;
      gKey = googleKey;
      keyIndexNum = findSlotIndexForKey(gKey);
      forceStreamEngine = true;
      // Dựng lại nhãn chờ (các nhánh gateway/Explabs đã gỡ .typing-bubble của họ)
      const failoverHeader = bD?.querySelector('.message-header');
      if (failoverHeader && !failoverHeader.querySelector('.typing-bubble')) {
        const tb = document.createElement('div');
        tb.className = 'typing-bubble';
        tb.innerHTML =
          '<span class="wait-label">⏳ Đang chờ Google…</span>' +
          '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        failoverHeader.appendChild(tb);
      }
      const waitLabel = bD?.querySelector('.wait-label');
      if (waitLabel) waitLabel.textContent = '⏳ Đang chờ Google…';
      showTurnModelBadge(
        next,
        tone,
        `Đã tự chuyển sang ${modelLabelOf(next)} vì: ${message || status}`
      );
      showToast(
        `🔁 ${fromLabel} lỗi (${status ? 'HTTP ' + status : 'kết nối'}) — tự chuyển sang ${modelLabelOf(next)}`,
        'warning'
      );
      console.warn('[Failover]', fromLabel, '->', next, '| lý do:', status, message);
      return true;
    };

    const saveTurn = async (suffix = '') => {
      if (!finalResp.trim()) return bD?.remove();
      chatHistory.push(
        { role: 'user', text: fP },
        {
          role: 'model',
          text: finalResp,
          time: botTime,
          interactionId: recordedIxId,
          keyIndex: keyIndexNum,
          model: effectiveModel,
          pinnedKey: keyIndexNum,
        }
      );

      if (cs) {
        cs.his = chatHistory;
        cs.updatedAt = Date.now();
        if (recordedIxId) cs.lastInteractionId = recordedIxId;
        await saveToDB(cs);
        renderSel();
      }

      if (bD?.querySelector('.bot-message')) {
        bD.querySelector('.bot-message').setAttribute('data-raw', finalResp);
        const ixBadge = recordedIxId
          ? `<span class="interaction-id-badge" title="ID: ${recordedIxId}">⚡ ID: ${recordedIxId.slice(0, 8)}... [🔒 Key ${keyIndexNum}]</span>`
          : '';
        let ragBadge = '';
        if (ragMatches && ragMatches.length > 0) {
          const topMatch = ragMatches[0];
          const topPct = Math.round(topMatch.similarity * 100);
          const topTitle = topMatch.item?.title || topMatch.item?.docName || 'Tri thức';
          const payload = encodeURIComponent(
            JSON.stringify(
              ragMatches.map(m => ({
                title: m.item?.title || m.item?.docName || 'Tri thức',
                type: m.item?.type || 'memory',
                similarity: m.similarity,
                text: m.item?.text || '',
              }))
            )
          );
          ragBadge = `<span class="rag-status-badge" onclick="window.JarvisRAG.showRetrievedDetails('${payload}')" title="Trích xuất từ: ${escapeHtml(topTitle)} (${topPct}% khớp). Bấm để xem chi tiết!">🧠 Trí nhớ RAG (${ragMatches.length} mục · ${topPct}%)</span>`;
        }
        const keyBadge = getKeyBadgeHtml(keyIndexNum, am);
        bD.querySelector('.message-header').innerHTML =
          `<span>✨ Jarvis AI</span><span style="font-size:0.72rem;color:var(--text-muted);margin-left:4px;">🕒 ${botTime}${suffix}</span>${keyBadge}${ixBadge}${ragBadge}`;
        const currentBotIdx = chatHistory.length - 1,
          aDiv = document.createElement('div');
        aDiv.className = 'msg-actions';
        const continueBtn =
          streamFinishReason === 'MAX_TOKENS' || (lastErr && pS)
            ? `<button class="action-btn" style="color:var(--primary);font-weight:600;" onclick="continueMsg()" title="Yêu cầu AI viết tiếp phần còn lại">▶️ Viết tiếp</button>`
            : '';
        aDiv.innerHTML = `
            ${continueBtn}
            <button class="action-btn" onclick="copy(this)">📋 Copy</button>
            <button class="action-btn" onclick="togglePinMsg(${currentBotIdx})" title="Ghim tin nhắn">📌 Ghim</button>
            <button class="action-btn" onclick="forkSessionAt(${currentBotIdx})">🌿 Rẽ nhánh</button>
            <button class="action-btn tts-btn" onclick="toggleSpeakMsg(this, ${currentBotIdx})" title="Đọc to bằng giọng nói">🔊 Nghe</button>
            <button class="action-btn" onclick="openMsgInTTSStudio(this, ${currentBotIdx})" title="Chuyển nội dung vào Gemini TTS Studio">🎙️ Studio</button>
            <button class="action-btn" onclick="retryMsg(${currentBotIdx})">🔄 Thử lại</button>
            <button class="action-btn" style="color:var(--danger);" onclick="deleteMsg(${currentBotIdx})">🗑️ Xóa</button>
          `;
        bD.appendChild(aDiv);

        // SMART FOLLOW-UP CHIPS
        setTimeout(() => generateFollowUpSuggestions(fP, finalResp, bD), 500);
      }

      // AUTO-NAME SESSION NẾU PHIÊN CHƯA ĐẶT TÊN
      if (cs && chatHistory.length >= 2) {
        const normName = (cs.name || '').normalize('NFC').trim();
        const isDefaultSessName =
          !normName || /^(hội thoại|phiên|cuộc trò chuyện|new session)/i.test(normName);
        if (isDefaultSessName && !cs.isCustomNamed) {
          typeof requestIdleCallback === 'function'
            ? requestIdleCallback(() => tryAutoNameSession(cs, fP, finalResp, auxGoogleKey), {
                timeout: 2000,
              })
            : setTimeout(() => tryAutoNameSession(cs, fP, finalResp, auxGoogleKey), 200);
        }
      }

      // AUTO-SUMMARY BỘ NHỚ DÀI HẠN
      if (chatHistory.length > autoSummaryThreshold && cs) {
        if (typeof requestIdleCallback === 'function') {
          requestIdleCallback(
            () => {
              condenseSessionMemory(cs);
            },
            { timeout: 3000 }
          );
        } else {
          setTimeout(() => condenseSessionMemory(cs), 0);
        }
      }

      // CHATGPT-STYLE AUTO-LEARN MEMORY (Chỉ kích hoạt khi phiên này đang BẬT Trí nhớ RAG)
      const isRagSessionForLearn = cs
        ? cs.rag !== false
        : DOM.toggleRagEmbedding
        ? DOM.toggleRagEmbedding.checked
        : true;
      if (
        isRagSessionForLearn &&
        fP &&
        fP.length >= 8 &&
        window.JarvisRAG &&
        typeof window.JarvisRAG.extractAndLearnMemory === 'function'
      ) {
        typeof requestIdleCallback === 'function'
          ? requestIdleCallback(() => window.JarvisRAG.extractAndLearnMemory(fP, auxGoogleKey), {
              timeout: 3000,
            })
          : setTimeout(() => window.JarvisRAG.extractAndLearnMemory(fP, auxGoogleKey), 400);
      }

      // TỰ ĐỘNG ĐỒNG BỘ NGẦM LÊN CLOUD SAU KHI CHAT XONG (DEBOUNCE 10 GIÂY)
      if (typeof scheduleAutoSync === 'function') {
        scheduleAutoSync(10000);
      }
    };

    try {
      await appendMsg(
        'user',
        dispText + (filesData.length ? ` [${filesData.length} tệp]` : ''),
        chatHistory.length,
        false
      );
      DOM.input.value = '';
      DOM.input.style.height = '38px';
      updateTokenCount();
      const imgs = [...filesData];
      DOM.clearFilesBtn.click();

      // TYPING INDICATOR BUBBLE
      const currentKeyBadge = getKeyBadgeHtml(keyIndexNum, am);
      // Nhãn chờ: hiện ngay khi gửi, tự biến mất cùng .typing-bubble khi có chunk đầu tiên.
      // Google thường giữ kết nối 5–17s trước byte đầu nên cần chỉ báo để không tưởng app treo.
      const waitProviderLabel = usesExplabs
        ? 'Experiential Labs'
        : usesCompatGateway
        ? window.COMPAT_PROVIDERS?.[providerId]?.label || providerId
        : 'Google';
      bD = document.createElement('div');
      bD.className = 'message-container';
      bD.innerHTML = `
          <div class="bot-message">
            <div class="message-header">
              <span>✨ Jarvis AI</span>
              <span style="font-size:0.72rem;color:var(--text-muted);margin-left:4px;">🕒 ${botTime}</span>
              ${currentKeyBadge}
              <div class="typing-bubble">
                <span class="wait-label">⏳ Đang chờ ${waitProviderLabel}…</span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
              </div>
            </div>
            <div class="msg-content"></div>
          </div>
        `;
      DOM.chat.appendChild(bD);
      bD.scrollIntoView({ behavior: 'smooth', block: 'start' });

      const cD = bD.querySelector('.msg-content');
      const renderer = createStreamRenderer(cD);
      let fnP = fP;

      let rawMatch = fnP.match(/https?:\/\/[^\s]+/)?.[0];
      const uMatch = rawMatch ? rawMatch.replace(/[.,!?;:)\]]+$/, '') : null;
      if (uMatch && ls.getItem('jarvis_url_scrape_enabled') === 'true') {
        const isYt = uMatch.includes('youtube.com') || uMatch.includes('youtu.be');
        let urlBadge = null;
        const msgHdr = bD?.querySelector('.message-header');
        if (msgHdr) {
          urlBadge = document.createElement('span');
          urlBadge.className = 'search-status-badge';
          urlBadge.style.cssText =
            'font-size:0.75rem;padding:2px 8px;border-radius:12px;background:rgba(239,68,68,0.15);color:#ef4444;font-weight:600;display:inline-flex;align-items:center;gap:4px;margin-left:8px;';
          urlBadge.innerHTML = isYt
            ? `📺 Đang bóc tách video YouTube...`
            : `🌐 Đang bóc tách liên kết...`;
          msgHdr.appendChild(urlBadge);
        }
        try {
          if (isYt) {
            const yt = await extractYouTubeContent(uMatch);
            if (urlBadge) {
              urlBadge.innerHTML = `📺 Video: <em>"${escapeHtml(yt.title.substring(0, 26))}..."</em>`;
            }
            fnP = `[THÔNG TIN VIDEO YOUTUBE ĐÃ BÓC TÁCH]:\n- Tiêu đề video: "${yt.title}"\n- Kênh sản xuất: ${yt.author}\n- Link gốc: ${uMatch}\n${yt.content ? yt.content + '\n' : ''}\n[YÊU CẦU CỦA NGƯỜI DÙNG ĐỐI VỚI VIDEO NÀY]:\n${fnP}\n\n(CHỈ DẪN QUAN TRỌNG: Bạn ĐÃ CÓ thông tin tiêu đề, kênh phát hành và ngữ cảnh video YouTube ở trên. Hãy giải thích, tóm tắt và phân tích nội dung, ý nghĩa của video một cách chi tiết, chuyên nghiệp, thông minh và thân thiện theo phong cách Jarvis AI. Tuyệt đối KHÔNG từ chối hoặc trả lời là "hệ thống không thể xem/mở video YouTube")`;
          } else {
            const ext = await extractWebPageContent(uMatch);
            if (urlBadge) {
              urlBadge.innerHTML = `🌐 Nguồn: <em>${escapeHtml(ext.source)}</em>`;
            }
            fnP = `[NỘI DUNG TỪ ${uMatch} QUA ${ext.source}]:\n${ext.content}\n\n[YÊU CẦU]:\n${fnP}`;
          }
        } catch (e) {
          if (urlBadge) urlBadge.remove();
        }
      }
      if (abortController.signal.aborted) throw new DOMException('Aborted', 'AbortError');

      // WEB SEARCH (TAVILY / SERPER)
      // 1) Ưu tiên từ khóa bọc trong #...# (cách cũ, không gọi LLM).
      let searchKw = extractHashKeywords(fnP);
      // 2) Nhánh mới: nếu search đang bật và input chứa chữ "tìm kiếm" (không có #kw#),
      //    dùng Gemini 3.5 Flash Lite để trích xuất từ khóa từ toàn bộ input.
      if (!searchKw && DOM.toggleSearch.checked && /tìm\s*kiếm/i.test(msg)) {
        let extractBadge = null;
        const msgHdr0 = bD?.querySelector('.message-header');
        if (msgHdr0) {
          extractBadge = document.createElement('span');
          extractBadge.className = 'search-status-badge';
          extractBadge.style.cssText =
            'font-size:0.75rem;padding:2px 8px;border-radius:12px;background:rgba(139,92,246,0.15);color:#8b5cf6;font-weight:600;display:inline-flex;align-items:center;gap:4px;margin-left:8px;';
          extractBadge.innerHTML = `🔍 Đang trích xuất từ khóa...`;
          msgHdr0.appendChild(extractBadge);
        }
        try {
          const kw = await window.extractSearchKeywords(msg, auxGoogleKey);
          if (kw) {
            searchKw = kw;
            if (extractBadge) {
              extractBadge.style.background = 'rgba(16,185,129,0.15)';
              extractBadge.style.color = '#10b981';
              extractBadge.innerHTML = `✓ Từ khóa: <em>"${escapeHtml(kw)}"</em>`;
              setTimeout(() => {
                if (extractBadge) extractBadge.remove();
              }, 4000);
            }
          } else if (extractBadge) {
            extractBadge.remove();
          }
        } catch (e) {
          console.warn('extractSearchKeywords error:', e);
          if (extractBadge) extractBadge.remove();
        }
      }
      if (searchKw && DOM.toggleSearch.checked) {
        const tgt = DOM.searchEngineSel.value === 'serper' ? 'serper' : 'tavily';

        let actualSearchQuery = searchKw;
        const now = new Date();
        const dateStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
        if (
          /(^|\s)(hôm nay|mới nhất|hôm qua)(\s|$)/i.test(searchKw) &&
          !searchKw.includes(String(now.getFullYear()))
        ) {
          actualSearchQuery = `${searchKw} ${dateStr}`;
        }

        let searchBadge = null;
        const msgHdr = bD?.querySelector('.message-header');
        if (msgHdr) {
          searchBadge = document.createElement('span');
          searchBadge.className = 'search-status-badge';
          searchBadge.style.cssText =
            'font-size:0.75rem;padding:2px 8px;border-radius:12px;background:rgba(59,130,246,0.15);color:#3b82f6;font-weight:600;display:inline-flex;align-items:center;gap:4px;margin-left:8px;';
          searchBadge.innerHTML = `🌐 Đang tìm kiếm (${tgt}): <em>"${escapeHtml(searchKw)}"</em>...`;
          msgHdr.appendChild(searchBadge);
        }

        let sText = '';
        const primaryFn = tgt === 'serper' ? fetchSerperSearch : fetchTavilySearch;
        const fallbackFn = tgt === 'serper' ? fetchTavilySearch : fetchSerperSearch;

        try {
          sText = await primaryFn(actualSearchQuery);
        } catch (sErr) {
          console.warn(`Lỗi tìm kiếm ${tgt}:`, sErr);
          showToast(
            `⚠️ Lỗi ${tgt}: ${sErr.message || 'Không kết nối được'}. Thử fallback...`,
            'warning'
          );
          try {
            if (searchBadge) searchBadge.innerHTML = `🌐 Đang thử fallback...`;
            sText = await fallbackFn(actualSearchQuery);
          } catch (fbErr) {
            console.warn('Fallback search cũng lỗi:', fbErr);
            showToast(`❌ Không thể tìm kiếm web: ${fbErr.message || sErr.message}`, 'danger');
          }
        }

        if (sText) {
          if (searchBadge) {
            searchBadge.style.background = 'rgba(16,185,129,0.15)';
            searchBadge.style.color = '#10b981';
            searchBadge.innerHTML = `✓ Đã cập nhật Web: "${escapeHtml(searchKw)}"`;
            setTimeout(() => {
              if (searchBadge) searchBadge.remove();
            }, 5000);
          }
          fnP = `[DỮ LIỆU TÌM ĐƯỢC TỪ INTERNET CHO TỪ KHÓA "${searchKw}"]:\n${sText}\n\n[HÃY TỔNG HỢP THÔNG TIN TÌM ĐƯỢC Ở TRÊN ĐỂ TRẢ LỜI CÂU HỎI SAU]:\n${fnP}`;
        } else if (searchBadge) {
          searchBadge.style.background = 'rgba(239,68,68,0.15)';
          searchBadge.style.color = '#ef4444';
          searchBadge.innerHTML = `⚠️ Không lấy được dữ liệu web`;
          setTimeout(() => {
            if (searchBadge) searchBadge.remove();
          }, 4000);
        }
      }
      if (abortController.signal.aborted) throw new DOMException('Aborted', 'AbortError');

      // RAG / SECOND BRAIN CONTEXT RETRIEVAL (Gemini Embedding 2 - Chỉ kích hoạt khi phiên này đang BẬT Trí nhớ RAG)
      let ragSnippet = '';
      const isRagSessionForQuery = cs
        ? cs.rag !== false
        : DOM.toggleRagEmbedding
        ? DOM.toggleRagEmbedding.checked
        : true;
      // rag.js nạp theo nhu cầu (js/module-loader.js): bảo đảm có module trước khi truy vấn
      if (isRagSessionForQuery && !window.JarvisRAG && typeof window.ensureModule === 'function') {
        try {
          await window.ensureModule('rag');
        } catch (_) {}
      }
      if (
        isRagSessionForQuery &&
        window.JarvisRAG &&
        typeof window.JarvisRAG.retrieveContext === 'function'
      ) {
        try {
          const ragRes = await window.JarvisRAG.retrieveContext(fP, gKey);
          if (typeof ragRes === 'string') {
            ragSnippet = ragRes;
          } else if (ragRes) {
            ragSnippet = ragRes.text || '';
            ragMatches = ragRes.matches || [];
          }
        } catch (rErr) {
          console.warn('[RAG] Lỗi truy vấn ngữ cảnh:', rErr);
        }
      }

      // BẮT BUỘC TIÊM TRÍ NHỚ RAG TRỰC TIẾP VÀO PROMPT ĐỂ ĐẢM BẢO MODEL LUÔN NHÌN THẤY VÀ ƯU TIÊN TUYỆT ĐỐI
      if (ragSnippet) {
        fnP = `${ragSnippet}\n\n[CÂU HỎI CỦA NGƯỜI DÙNG]:\n${fnP}`;
        if (ragMatches && ragMatches.length > 0) {
          const msgHdr = bD?.querySelector('.message-header');
          if (msgHdr && !msgHdr.querySelector('.rag-live-badge')) {
            const liveBadge = document.createElement('span');
            liveBadge.className = 'rag-live-badge';
            liveBadge.style.cssText =
              'font-size:0.75rem;padding:2px 8px;border-radius:12px;background:rgba(139,92,246,0.15);color:#8b5cf6;font-weight:600;display:inline-flex;align-items:center;gap:4px;margin-left:6px;';
            liveBadge.innerHTML = `🧠 Đã nạp ${ragMatches.length} mục tri thức (${Math.round(ragMatches[0].similarity * 100)}%)`;
            msgHdr.appendChild(liveBadge);
          }
        }
      }

      const base64Files = [];
      for (const f of imgs) base64Files.push(await fileToBase64(f));

      // KHÔNG chèn mốc thời gian vào tin nhắn người dùng nữa: model hay lặp lại nguyên câu
      // "[Mốc thời gian gửi tin: ...]" / "[Timestamp sent: ...]" ở đầu câu trả lời. Mốc thời
      // gian hiện tại đã nằm trong system instruction (getDynamicSI → timeInstruction).
      const promptWithTime = fnP || '[Người dùng gửi tệp đính kèm]';

      const currentParts = /** @type {any[]} */ ([{ text: promptWithTime }]);
      base64Files.forEach(({ mimeType, data }) => {
        currentParts.push({ inlineData: { mimeType, data } });
      });

      const interactionInput = [];
      if (fnP) interactionInput.push({ type: 'text', text: promptWithTime });
      base64Files.forEach(({ mimeType, data }) => {
        // Interactions API chỉ nhận type 'image' cho ảnh thật (video/audio không gửi kiểu này)
        if (String(mimeType || '').startsWith('image/')) {
          interactionInput.push({ type: 'image', data, mime_type: mimeType });
        }
      });

      const thk = DOM.thinking.value;

      // Pre-compute hasImageFiles for all engine branches
      const hasImageFiles = base64Files.some(f => String(f.mimeType || '').startsWith('image/'));

      // --- ENGINE 0: EXPERIENTIAL LABS GATEWAY ---
      const isExplabsModel = usesExplabs;
      if (isExplabsModel) {
        let expKey = gKey;
        if (!expKey) {
          expKey = (ls.getItem('explabs_api_key') || '').trim();
          if (expKey.startsWith('JVENC_') || expKey.startsWith('ENC_'))
            expKey = deobfuscateKey(expKey);
        }
        if (!expKey) {
          bD.remove();
          showToast('Vui lòng nhập Experiential Labs API Key trong Cài đặt (⚙️)!', 'danger');
          return;
        }

        bD.querySelector('.typing-bubble')?.remove();

        if (am === 'clef') {
          // Clef is Cloudflare Decision Model on /v1/systemone
          try {
            const res = await fetch('https://api.experientiallabs.ai/v1/systemone', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + expKey,
              },
              body: JSON.stringify({
                model: 'clef',
                state: fnP,
                questions: {
                  analysis: {
                    type: 'choice',
                    instructions: 'Đánh giá trạng thái hoặc câu hỏi của người dùng',
                    criteria: {
                      positive_or_valid: 'Nội dung tích cực, hợp lệ hoặc yêu cầu xử lý bình thường',
                      negative_or_alert:
                        'Nội dung cảnh báo, sự cố, cần can thiệp khẩn cấp hoặc câu hỏi tiêu cực',
                    },
                  },
                },
              }),
              signal: abortController.signal,
            });

            if (!res.ok) {
              const errData = await res.json().catch(() => ({}));
              throw new Error(errData?.error?.message || 'HTTP ' + res.status);
            }

            const data = await res.json();
            const ans = data?.answers?.analysis;
            finalResp =
              '### 🎯 Kết quả Quyết định từ Mô hình Clef (Decision Engine)\n' +
              '- **Quyết định (Choice):** `' +
              (ans?.choice || 'N/A') +
              '`\n' +
              '- **Độ tin cậy (Confidence):** `' +
              (ans?.confidence ? Math.round(ans.confidence * 100) + '%' : 'N/A') +
              '`\n' +
              '- **Xác suất phân bổ (Probabilities):**\n' +
              '```json\n' +
              JSON.stringify(ans?.probabilities || {}, null, 2) +
              '\n' +
              '```\n' +
              '- **Token đã dùng:** `' +
              (data?.usage?.input_tokens || 0) +
              '` input tokens (Provider: `' +
              (data?.provider || 'experiential_cloud') +
              '`)';

            await renderer.flush(finalResp);
            pS = true;
            if ($('latency-val'))
              $('latency-val').innerText = String(Math.round(performance.now() - startTime));
          } catch (clefErr) {
            if (clefErr.name === 'AbortError' || abortController.signal.aborted) throw clefErr;
            lastErr = clefErr;
            finalResp = `*(⚠️ Lỗi Experiential Labs [Clef]: ${clefErr.message})*`;
            await renderer.flush(finalResp);
            pS = true;
          }
        } else {
          // Conversational Models (gpt-6-luna, deepseek-v4.1-flash) on /v1/chat/completions (SSE Stream)
          try {
            const expMessages = [];
            const dynamicSI = getDynamicSI(ragSnippet);
            if (dynamicSI) {
              expMessages.push({ role: 'system', content: dynamicSI });
            }
            if (DOM.toggleMemory?.checked && chatHistory.length > 0) {
              chatHistory.slice(-10).forEach(m => {
                // Chỉ gửi phần trả lời, bỏ khối 💭 đã render (dữ liệu lưu vẫn nguyên)
                const txt = stripThinkingForCopy(m.text);
                if (txt)
                  expMessages.push({
                    role: m.role === 'model' ? 'assistant' : 'user',
                    content: txt,
                  });
              });
            }
            // Ảnh LUÔN được gửi cho mọi model Explabs; model từ chối thì gửi lại không kèm ảnh.
            const expUserContent = withImages => {
              if (!hasImageFiles) return promptWithTime;
              const parts = /** @type {any[]} */ ([{ type: 'text', text: promptWithTime }]);
              if (withImages) {
                for (const f of base64Files) {
                  if (String(f.mimeType || '').startsWith('image/')) {
                    parts.push({
                      type: 'image_url',
                      image_url: { url: `data:${f.mimeType};base64,${f.data}` },
                    });
                  }
                }
              }
              return parts;
            };
            let expWithImages = hasImageFiles;
            expMessages.push({ role: 'user', content: expUserContent(expWithImages) });

            // reasoning_effort cho các model Experiential Labs hỗ trợ (Qwen4 Max, GPT-6 Luna, DeepSeek V4.1 Flash)
            // Think Depth minimal -> none (tắt), low/medium/high giữ nguyên
            const expReasoningMap = { minimal: 'none', low: 'low', medium: 'medium', high: 'high' };
            const expLevel = expReasoningMap[DOM.thinking?.value] || 'low';
            const supportsReasoningEffort =
              am === 'qwen4-max:free' || am === 'gpt-6-luna' || am === 'deepseek-v4.1-flash';
            const sendExp = () =>
              fetch('https://api.experientiallabs.ai/v1/chat/completions', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: 'Bearer ' + expKey,
                },
                body: JSON.stringify(
                  Object.assign(
                    {
                      model: am,
                      messages: expMessages,
                      stream: true,
                      max_tokens: 4096,
                    },
                    supportsReasoningEffort ? { reasoning_effort: expLevel } : {}
                  )
                ),
                signal: abortController.signal,
              });

            let expRes = await sendExp();
            if (!expRes.ok) {
              const errData = await expRes.json().catch(() => ({}));
              const expErrMsg = errData?.error?.message || 'HTTP ' + expRes.status;
              // Model không xử lý ảnh: báo toast theo tên model, gửi lại đúng lượt này không kèm ảnh
              if (expWithImages && isImageRejection(expErrMsg)) {
                expWithImages = false;
                expMessages[expMessages.length - 1].content = expUserContent(false);
                notifyImagesUnsupported(modelLabelOf(am));
                expRes = await sendExp();
              }
              if (!expRes.ok) {
                const errData2 = await expRes.json().catch(() => ({}));
                throw new Error(errData2?.error?.message || expErrMsg);
              }
            }

            const reader = expRes.body.getReader();
            const decoder = new TextDecoder();
            let sseDone = false;
            let sseBuffer = '';
            let currentThinking = '';
            let currentContent = '';
            // Đo cách server chia chunk (Qwen vs DeepSeek)
            let expEvents = 0,
              expThinkEvents = 0,
              expTextEvents = 0,
              firstThinkMs = 0,
              firstTextMs = 0;
            const expModelName =
              am === 'gpt-6-luna'
                ? 'GPT-6 Luna'
                : am === 'gpt-6.2-astra:free'
                ? 'GPT-6.2 Astra'
                : am.includes('qwen')
                ? 'Qwen4 Max'
                : am.includes('deepseek')
                ? 'DeepSeek'
                : 'AI';

            while (!sseDone) {
              const { value, done: streamDone } = await reader.read();
              if (streamDone) break;
              sseBuffer += decoder.decode(value, { stream: true });

              const lines = sseBuffer.split('\n');
              sseBuffer = lines.pop() || '';

              for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed || trimmed === 'data: [DONE]') continue;
                if (trimmed.startsWith('data:')) {
                  const jsonStr = trimmed.slice(5).trim();
                  try {
                    const parsed = JSON.parse(jsonStr);
                    expEvents++;
                    const deltaThinking =
                      parsed.choices?.[0]?.delta?.reasoning_content ||
                      parsed.choices?.[0]?.delta?.reasoning ||
                      parsed.choices?.[0]?.delta?.thought ||
                      '';
                    const deltaText = parsed.choices?.[0]?.delta?.content || '';
                    if (deltaThinking) {
                      currentThinking += deltaThinking;
                      expThinkEvents++;
                      if (!firstThinkMs) firstThinkMs = Math.round(performance.now() - startTime);
                    }
                    if (deltaText) {
                      currentContent += deltaText;
                      expTextEvents++;
                      if (!firstTextMs) firstTextMs = Math.round(performance.now() - startTime);
                    }
                    if (deltaThinking || deltaText) {
                      finalResp = formatThinkingResponse(
                        currentThinking,
                        currentContent,
                        expModelName
                      );
                      renderer.push(finalResp);
                      if ($('latency-val') && !pS)
                        $('latency-val').innerText = String(
                          Math.round(performance.now() - startTime)
                        );
                      pS = true;
                    }
                  } catch (_) {}
                }
              }
            }

            // CHẨN ĐOÁN: events = tổng event SSE, thinkEvents = số event mang suy luận.
            // thinkEvents <= 2 nghĩa là server gửi suy luận 1 cục (không phải lỗi renderer).
            console.warn(
              '[ExLabs V73]',
              am,
              '| events =',
              expEvents,
              '| thinkEvents =',
              expThinkEvents,
              '| textEvents =',
              expTextEvents,
              '| firstThink =',
              firstThinkMs,
              'ms | firstText =',
              firstTextMs,
              'ms | thinking =',
              currentThinking.length,
              'ký tự | content =',
              currentContent.length,
              'ký tự'
            );
            window.__jarvisTurnDebug = Object.assign(window.__jarvisTurnDebug || {}, {
              branch: 'exp-stream',
              model: am,
              expEvents,
              expThinkEvents,
              expTextEvents,
              firstThinkMs,
              firstTextMs,
              thinkingChars: currentThinking.length,
              contentChars: currentContent.length,
            });

            finalResp = formatFinalThinkingResponse(currentThinking, currentContent, expModelName);
            if (!currentContent.trim() && currentThinking.trim()) {
              currentContent = currentThinking.trim();
              currentThinking = '';
              finalResp = formatFinalThinkingResponse(
                currentThinking,
                currentContent,
                expModelName
              );
            }
            await renderer.flush(finalResp);
            pS = true;
          } catch (expErr) {
            if (expErr.name === 'AbortError' || abortController.signal.aborted) throw expErr;
            lastErr = expErr;
            if (pS) {
              finalResp += `\n\n*(⚠️ Quá trình stream bị ngắt: ${expErr.message})*`;
              if (!currentContent.trim() && currentThinking.trim()) {
                currentContent = currentThinking.trim();
                currentThinking = '';
              }
              finalResp = formatFinalThinkingResponse(
                currentThinking,
                currentContent,
                expModelName
              );
              await renderer.flush(finalResp);
            } else {
              // Quá tải/mất mạng: thử model dự phòng thay vì bỏ lượt (rơi xuống ENGINE 2).
              if (!switchToFailoverModel(0, expErr.message, 'amber')) {
                bD.remove();
                return showToast(`Lỗi Experiential Labs: ${expErr.message}`, 'danger');
              }
            }
          }

          if (pS) {
            await saveTurn();
            return;
          }
        }
      }

      // --- ENGINE 0B: GATEWAY OpenAI-COMPATIBLE (OpenRouter/NVIDIA/Cohere/dynamic) ---
      // Tên biến phải KHÁC `providerId` ở phạm vi sendMessage: khai báo lại cùng tên
      // trong khối try sẽ shadow biến ngoài và gây TDZ cho các chỗ dùng trước đó
      // (vd nhãn "Đang chờ <provider>…").
      const compatProviderId = getModelProvider(am);
      const prov = window.COMPAT_PROVIDERS?.[compatProviderId];
      if (prov) {
        // Key đã được chọn + xoay tua ở đầu sendMessage; đây chỉ là lưới an toàn
        let compatKey = gKey;
        if (!compatKey) {
          const orKeys =
            prov.id === 'openrouter' &&
            typeof window.openRouterKeys !== 'undefined' &&
            Array.isArray(window.openRouterKeys)
              ? window.openRouterKeys.filter(Boolean)
              : [];
          if (orKeys.length) {
            const orSelEl = $('openrouter-key-select');
            const orSel = orSelEl ? orSelEl.value : 'auto';
            let orIdx = 0;
            if (orSel !== 'auto') {
              const slot = parseInt(orSel, 10) + 1;
              const slotNames =
                typeof prov.keyStorageMultiple === 'function' ? prov.keyStorageMultiple() : [];
              const slotName = slotNames[slot - 1] || `jarvis_openrouter_keys_${slot}`;
              let slotKey = (ls.getItem(slotName) || '').trim();
              if (slotKey.startsWith('JVENC_') || slotKey.startsWith('ENC_'))
                slotKey = deobfuscateKey(slotKey);
              orIdx = Math.max(0, orKeys.indexOf(slotKey));
            } else {
              orIdx = (window.openRouterKeyIndex || 0) % orKeys.length;
              window.openRouterKeyIndex = (orIdx + 1) % orKeys.length;
            }
            compatKey = orKeys[orIdx];
            keyIndexNum =
              typeof window.findOpenRouterSlotIndexForKey === 'function'
                ? window.findOpenRouterSlotIndexForKey(compatKey)
                : orIdx + 1;
          } else {
            compatKey = '';
          }
        }
        if (!compatKey) {
          if (bD) bD.remove();
          return showToast(
            'Vui lòng nhập API Key cho provider ' + (prov.label || prov.id) + ' trong Cài đặt!',
            'danger'
          );
        }

        bD.querySelector('.typing-bubble')?.remove();

        const compatMessages = [];
        const dynamicSI = getDynamicSI(ragSnippet);
        if (dynamicSI) {
          compatMessages.push({ role: 'system', content: dynamicSI });
        }
        if (DOM.toggleMemory?.checked && chatHistory.length > 0) {
          chatHistory.slice(-10).forEach(m => {
            const txt = stripThinkingForCopy(m.text);
            if (txt)
              compatMessages.push({
                role: m.role === 'model' ? 'assistant' : 'user',
                content: txt,
              });
          });
        }
        const compatUserContent = withImages => {
          if (!hasImageFiles) return promptWithTime;
          const parts = /** @type {any[]} */ ([{ type: 'text', text: promptWithTime }]);
          if (withImages) {
            for (const f of base64Files) {
              if (String(f.mimeType || '').startsWith('image/')) {
                parts.push({
                  type: 'image_url',
                  image_url: { url: `data:${f.mimeType};base64,${f.data}` },
                });
              }
            }
          }
          return parts;
        };
        let compatWithImages = hasImageFiles;
        compatMessages.push({ role: 'user', content: compatUserContent(compatWithImages) });

        const compatEndpoint = prov.endpoint || 'https://openrouter.ai/api/v1/chat/completions';
        const sendCompat = () =>
          fetch(compatEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: 'Bearer ' + compatKey,
              ...(prov.extraHeaders || {}),
            },
            body: JSON.stringify({
              model: am,
              messages: compatMessages,
              stream: true,
              max_tokens: 4096,
            }),
            signal: abortController.signal,
          });

        let compatRes = await sendCompat();
        if (!compatRes.ok) {
          const errData = await compatRes.json().catch(() => ({}));
          const compatErrMsg = errData?.error?.message || 'HTTP ' + compatRes.status;
          if (compatWithImages && isImageRejection(compatErrMsg)) {
            compatWithImages = false;
            compatMessages[compatMessages.length - 1].content = compatUserContent(false);
            notifyImagesUnsupported(modelLabelOf(am));
            compatRes = await sendCompat();
          }
          if (!compatRes.ok) {
            const errData2 = await compatRes.json().catch(() => ({}));
            throw new Error(errData2?.error?.message || compatErrMsg);
          }
        }

        const reader = compatRes.body.getReader();
        const decoder = new TextDecoder();
        let sseDone = false;
        let sseBuffer = '';
        let currentThinking = '';
        let currentContent = '';
        let compatEvents = 0,
          compatThinkEvents = 0,
          compatTextEvents = 0,
          firstThinkMs = 0,
          firstTextMs = 0;
        const compatModelName = prov.label || compatProviderId;

        while (!sseDone) {
          const { value, done: streamDone } = await reader.read();
          if (streamDone) break;
          sseBuffer += decoder.decode(value, { stream: true });

          const lines = sseBuffer.split('\n');
          sseBuffer = lines.pop() || '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || trimmed === 'data: [DONE]') continue;
            if (trimmed.startsWith('data:')) {
              const jsonStr = trimmed.slice(5).trim();
              try {
                const parsed = JSON.parse(jsonStr);
                compatEvents++;
                const deltaThinking =
                  parsed.choices?.[0]?.delta?.reasoning_content ||
                  parsed.choices?.[0]?.delta?.reasoning ||
                  parsed.choices?.[0]?.delta?.thought ||
                  '';
                const deltaText = parsed.choices?.[0]?.delta?.content || '';
                if (deltaThinking) {
                  currentThinking += deltaThinking;
                  compatThinkEvents++;
                  if (!firstThinkMs) firstThinkMs = Math.round(performance.now() - startTime);
                }
                if (deltaText) {
                  currentContent += deltaText;
                  compatTextEvents++;
                  if (!firstTextMs) firstTextMs = Math.round(performance.now() - startTime);
                }
                if (deltaThinking || deltaText) {
                  finalResp = formatThinkingResponse(
                    currentThinking,
                    currentContent,
                    compatModelName
                  );
                  renderer.push(finalResp);
                  if ($('latency-val') && !pS)
                    $('latency-val').innerText = String(
                      Math.round(performance.now() - startTime)
                    );
                  pS = true;
                }
              } catch (_) {}
            }
          }
        }

        console.warn(
          '[Compat V73]',
          am,
          '| events =',
          compatEvents,
          '| thinkEvents =',
          compatThinkEvents,
          '| textEvents =',
          compatTextEvents,
          '| firstThink =',
          firstThinkMs,
          'ms | firstText =',
          firstTextMs,
          'ms | thinking =',
          currentThinking.length,
          'ký tự | content =',
          currentContent.length,
          'ký tự'
        );

        finalResp = formatFinalThinkingResponse(currentThinking, currentContent, compatModelName);
        if (!currentContent.trim() && currentThinking.trim()) {
          currentContent = currentThinking.trim();
          currentThinking = '';
          finalResp = formatFinalThinkingResponse(
            currentThinking,
            currentContent,
            compatModelName
          );
        }
        await renderer.flush(finalResp);
        pS = true;

        if (pS) {
          await saveTurn();
          return;
        }
      }

      // --- ENGINE 1: GOOGLE GENAI (Interactions API) ---
      if (currentEngine === 'interactions' && !usesCompatGateway && !usesExplabs && !usesLocalLLM) {
        try {
          // @ts-expect-error - dynamic import from CDN
          const { GoogleGenAI } = await import('https://cdn.jsdelivr.net/npm/@google/genai@3.6.1/+esm');
          const ai = new GoogleGenAI({ apiKey: gKey });

          bD.querySelector('.typing-bubble')?.remove();

          const genaiMessages = [];
          const dynamicSI = getDynamicSI(ragSnippet);
          if (dynamicSI) genaiMessages.push({ role: 'system', content: dynamicSI });
          if (DOM.toggleMemory?.checked && chatHistory.length > 0) {
            chatHistory.slice(-10).forEach(m => {
              const txt = stripThinkingForCopy(m.text);
              if (txt)
                genaiMessages.push({
                  role: m.role === 'model' ? 'assistant' : 'user',
                  content: txt,
                });
            });
          }
          const hasImageFiles = base64Files.some(f => String(f.mimeType || '').startsWith('image/'));
          const genaiUserContent = withImages => {
            if (!hasImageFiles) return promptWithTime;
            const parts = /** @type {any[]} */ ([{ type: 'text', text: promptWithTime }]);
            if (withImages) {
              for (const f of base64Files) {
                if (String(f.mimeType || '').startsWith('image/')) {
                  parts.push({
                    type: 'image_url',
                    image_url: { url: `data:${f.mimeType};base64,${f.data}` },
                  });
                }
              }
            }
            return parts;
          };
          let genaiWithImages = hasImageFiles;
          genaiMessages.push({ role: 'user', content: genaiUserContent(genaiWithImages) });

          let interactionId = cs?.lastInteractionId || null;
          let genaiRes;
          let genaiWithImagesRetry = false;

          while (true) {
            try {
              genaiRes = await ai.models.generateContentStream({
                model: am,
                contents: genaiMessages,
                config: {
                  thinkingConfig: { thinkingBudget: thk === 'minimal' ? 0 : undefined },
                  maxOutputTokens: 4096,
                  ...(interactionId ? { previousInteractionId: interactionId } : {}),
                },
              });
              break;
            } catch (err) {
              if (err.name === 'AbortError' || abortController.signal.aborted) throw err;
              const errMsg = err.message || '';
              if (genaiWithImages && isImageRejection(errMsg)) {
                genaiWithImages = false;
                genaiWithImagesRetry = true;
                genaiMessages[genaiMessages.length - 1].content = genaiUserContent(false);
                notifyImagesUnsupported(modelLabelOf(am));
                continue;
              }
              if (interactionId && /previous[_\s]?interaction[_\s]?id/i.test(errMsg)) {
                interactionId = null;
                genaiMessages.pop();
                genaiMessages.push({ role: 'user', content: genaiUserContent(genaiWithImages) });
                continue;
              }
              if (switchToFailoverModel(0, errMsg, 'amber')) {
                continue;
              }
              lastErr = err;
              break;
            }
          }

          if (genaiRes) {
            let genaiDone = false;
            for await (const chunk of genaiRes) {
              if (abortController.signal.aborted) break;
              const chunkText = chunk.text || '';
              const chunkThinking = chunk.thinking || '';
              if (chunkThinking) currentThinking += chunkThinking;
              if (chunkText) currentContent += chunkText;
              if (chunkThinking || chunkText) {
                finalResp = formatThinkingResponse(currentThinking, currentContent, modelLabelOf(am));
                renderer.push(finalResp);
                if ($('latency-val') && !pS)
                  $('latency-val').innerText = String(Math.round(performance.now() - startTime));
                pS = true;
              }
              if (chunk.interactionId) interactionId = chunk.interactionId;
              if (chunk.finishReason) streamFinishReason = chunk.finishReason;
            }
            genaiDone = true;

            if (interactionId) recordedIxId = interactionId;

            finalResp = formatFinalThinkingResponse(currentThinking, currentContent, modelLabelOf(am));
            if (!currentContent.trim() && currentThinking.trim()) {
              currentContent = currentThinking.trim();
              currentThinking = '';
              finalResp = formatFinalThinkingResponse(
                currentThinking,
                currentContent,
                modelLabelOf(am)
              );
            }
            await renderer.flush(finalResp);
            pS = true;
          }
        } catch (genaiErr) {
          if (genaiErr.name === 'AbortError' || abortController.signal.aborted) throw genaiErr;
          lastErr = genaiErr;
          if (pS) {
            finalResp += `\n\n*(⚠️ Quá trình stream bị ngắt: ${genaiErr.message})*`;
            if (!currentContent.trim() && currentThinking.trim()) {
              currentContent = currentThinking.trim();
              currentThinking = '';
            }
            finalResp = formatFinalThinkingResponse(
              currentThinking,
              currentContent,
              modelLabelOf(am)
            );
            await renderer.flush(finalResp);
          } else {
            if (!switchToFailoverModel(0, genaiErr.message, 'amber')) {
              bD.remove();
              return showToast(`Lỗi Google GenAI: ${genaiErr.message}`, 'danger');
            }
          }
        }

        if (pS) {
          await saveTurn();
          return;
        }
      }

      // --- ENGINE 2: GOOGLE GENAI (Stream GenerateContent - fallback) ---
      try {
        // @ts-expect-error - dynamic import from CDN
        const { GoogleGenAI } = await import('https://cdn.jsdelivr.net/npm/@google/genai@3.6.1/+esm');
        const ai = new GoogleGenAI({ apiKey: gKey });

        bD.querySelector('.typing-bubble')?.remove();

        const genaiMessages = [];
        const dynamicSI = getDynamicSI(ragSnippet);
        if (dynamicSI) genaiMessages.push({ role: 'system', content: dynamicSI });
        if (DOM.toggleMemory?.checked && chatHistory.length > 0) {
          chatHistory.slice(-10).forEach(m => {
            const txt = stripThinkingForCopy(m.text);
            if (txt)
              genaiMessages.push({
                role: m.role === 'model' ? 'assistant' : 'user',
                content: txt,
              });
          });
        }
        const genaiUserContent = withImages => {
          if (!hasImageFiles) return promptWithTime;
          const parts = /** @type {any[]} */ ([{ type: 'text', text: promptWithTime }]);
          if (withImages) {
            for (const f of base64Files) {
              if (String(f.mimeType || '').startsWith('image/')) {
                parts.push({
                  type: 'image_url',
                  image_url: { url: `data:${f.mimeType};base64,${f.data}` },
                });
              }
            }
          }
          return parts;
        };
        let genaiWithImages = hasImageFiles;
        genaiMessages.push({ role: 'user', content: genaiUserContent(genaiWithImages) });

        let stream;
        while (true) {
          try {
            stream = await ai.models.generateContentStream({
              model: am,
              contents: genaiMessages,
              config: {
                thinkingConfig: { thinkingBudget: thk === 'minimal' ? 0 : undefined },
                maxOutputTokens: 4096,
              },
            });
            break;
          } catch (err) {
            if (err.name === 'AbortError' || abortController.signal.aborted) throw err;
            const errMsg = err.message || '';
            if (genaiWithImages && isImageRejection(errMsg)) {
              genaiWithImages = false;
              genaiMessages[genaiMessages.length - 1].content = genaiUserContent(false);
              notifyImagesUnsupported(modelLabelOf(am));
              continue;
            }
            if (switchToFailoverModel(0, errMsg, 'sky')) {
              continue;
            }
            lastErr = err;
            break;
          }
        }

        if (stream) {
          let currentThinking = '';
          let currentContent = '';
          for await (const chunk of stream) {
            if (abortController.signal.aborted) break;
            const chunkText = chunk.text || '';
            const chunkThinking = chunk.thinking || '';
            if (chunkThinking) currentThinking += chunkThinking;
            if (chunkText) currentContent += chunkText;
            if (chunkThinking || chunkText) {
              finalResp = formatThinkingResponse(currentThinking, currentContent, modelLabelOf(am));
              renderer.push(finalResp);
              if ($('latency-val') && !pS)
                $('latency-val').innerText = String(Math.round(performance.now() - startTime));
              pS = true;
            }
            if (chunk.finishReason) streamFinishReason = chunk.finishReason;
          }

          finalResp = formatFinalThinkingResponse(currentThinking, currentContent, modelLabelOf(am));
          if (!currentContent.trim() && currentThinking.trim()) {
            currentContent = currentThinking.trim();
            currentThinking = '';
            finalResp = formatFinalThinkingResponse(
              currentThinking,
              currentContent,
              modelLabelOf(am)
            );
          }
          await renderer.flush(finalResp);
          pS = true;
        }
      } catch (genaiErr) {
        if (genaiErr.name === 'AbortError' || abortController.signal.aborted) throw genaiErr;
        lastErr = genaiErr;
        if (pS) {
          finalResp += `\n\n*(⚠️ Quá trình stream bị ngắt: ${genaiErr.message})*`;
          if (!currentContent.trim() && currentThinking.trim()) {
            currentContent = currentThinking.trim();
            currentThinking = '';
          }
          finalResp = formatFinalThinkingResponse(
            currentThinking,
            currentContent,
            modelLabelOf(am)
          );
          await renderer.flush(finalResp);
        } else {
          bD.remove();
          return showToast(`Lỗi Google GenAI: ${genaiErr.message}`, 'danger');
        }
      }

      if (pS) {
        await saveTurn();
        return;
      }

      if (lastErr) {
        bD.remove();
        return showToast(`Lỗi: ${lastErr.message}`, 'danger');
      }
    } finally {
      const wasAborted = abortController?.signal?.aborted;
      bD?.querySelector('.typing-bubble')?.remove();
      isProcessing = false;
      abortController = null;
      DOM.sendBtn.innerHTML = `<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
      DOM.sendBtn.style.background = 'var(--primary)';

      if (
        !flushingOfflineQueue &&
        !isHandsFreeActive &&
        navigator.onLine &&
        window.JarvisOfflineQueue?.count()
      ) {
        setTimeout(() => flushOfflineQueue(), 800);
      }

      if (isHandsFreeActive) {
        if (finalResp && !wasAborted) {
          isHandsFreeSpeaking = true;
          const statusText = $('hf-status-text');
          if (statusText)
            statusText.innerHTML =
              '<span style="color:#8b5cf6;font-weight:600;">🔊 Jarvis đang trả lời (Nam Bộ)...</span>';

          playTextAudio(finalResp, {
            onEnd: () => {
              isHandsFreeSpeaking = false;
              if (isHandsFreeActive) {
                const status = $('hf-status-text');
                if (status)
                  status.innerHTML =
                    '<span style="color:#10b981;font-weight:600;">🟢 Đang lắng nghe... (Hãy nói)</span>';
                const prev = $('hf-transcript-preview');
                if (prev) prev.innerText = '';
                setTimeout(() => {
                  if (isHandsFreeActive && !isHandsFreeSpeaking && !isProcessing) {
                    startHandsFreeListener();
                  }
                }, 300);
              }
            },
            onError: () => {
              isHandsFreeSpeaking = false;
              if (isHandsFreeActive) {
                const status = $('hf-status-text');
                if (status)
                  status.innerHTML =
                    '<span style="color:#10b981;font-weight:600;">🟢 Đang lắng nghe... (Hãy nói)</span>';
                setTimeout(() => {
                  if (isHandsFreeActive && !isHandsFreeSpeaking && !isProcessing) {
                    startHandsFreeListener();
                  }
                }, 300);
              }
            },
          });
        } else {
          setTimeout(() => {
            if (isHandsFreeActive && !isHandsFreeSpeaking && !isProcessing) {
              startHandsFreeListener();
            }
          }, 300);
        }
      }
    }
  };
};
if (document.readyState === 'loading')
  document.addEventListener('DOMContentLoaded', __initSendPipeline);
else __initSendPipeline();