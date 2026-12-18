// Phase 5 send pipeline (ES Module)
// Nạp sau app.js (DOM đã sẵn sàng). Export initSendPipeline() để index.html gọi.

import { state } from './state.js';
// Phase 3 (nối agent vào chat thật): /agent <mục tiêu> + Agent mode toggle.
import { runTurn as runAgentTurn, formatStepsHtml } from './agent/agent-chat.js';

// NOTE: window.* is owned by globals.js (loaded first). Do not redefine it here,
// otherwise state splits from globals.js ("split-brain"). state.* accesses window.*
// via accessors, so both stay in sync.

// Original send pipeline logic (unchanged, uses window.* which now maps to state)
const __initSendPipeline = () => {
  // Helper: trích xuất delta thinking & text từ chunk OpenAI-compat / OpenRouter / NVIDIA / ExLabs
  const extractCompatDelta = delta => {
    if (!delta) return { deltaThinking: '', deltaText: '' };
    let deltaThinking = delta.reasoning_content || delta.reasoning || delta.thought || '';
    if (!deltaThinking && Array.isArray(delta.reasoning_details)) {
      deltaThinking = delta.reasoning_details
        .map(x => (typeof x === 'string' ? x : x?.text || x?.summary || ''))
        .join('');
    }
    let deltaText = '';
    const rawContent = delta.content;
    if (Array.isArray(rawContent)) {
      for (const part of rawContent) {
        if (typeof part === 'string') {
          deltaText += part;
        } else if (part && typeof part === 'object') {
          if (part.type === 'thinking' || part.type === 'thought' || part.type === 'reasoning') {
            deltaThinking += part.thinking || part.text || '';
          } else if (typeof part.text === 'string') {
            deltaText += part.text;
          }
        }
      }
    } else if (typeof rawContent === 'string') {
      deltaText = rawContent;
    }
    return { deltaThinking, deltaText };
  };

  // Helper: trích xuất chunkThinking & chunkContent từ chunk Google GenAI
  const extractGenAIChunkParts = chunk => {
    let chunkThinking = '';
    let chunkContent = '';
    const parts = chunk?.candidates?.[0]?.content?.parts;
    if (Array.isArray(parts)) {
      for (const part of parts) {
        if (part.thought) {
          const t =
            typeof part.thought === 'string'
              ? part.thought
              : typeof part.text === 'string'
                ? part.text
                : '';
          if (t) chunkThinking += t;
        } else if (typeof part.text === 'string') {
          chunkContent += part.text;
        }
      }
    }
    if (!chunkContent && chunk?.text) {
      chunkContent = chunk.text;
    }
    return { chunkThinking, chunkContent };
  };

  // Helper: lấy provider cho modelId — dùng ở nhiều nơi (offline queue, image retry, modelLabelOf)
  const getModelProvider = modelId => {
    const mid = String(modelId || '').trim();
    // 1. Nếu là model ĐANG CHỌN trong dropdown: lấy đúng option đang được chọn.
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

  // Phase 2: nút Gửi nay do Composer island sở hữu (src/svelte-island/Composer.svelte).
  // Pipeline lắng ngếtevent 'jarvis:composer-send' thay cho gán DOM.sendBtn.onclick
  // (vì island mount SAU pipeline chạy, element nuôi đã không tồn tại lúc này).
  const onComposerSend = async () => {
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
      !window.JarvisOfflineQueue.isOnline()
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
        providerId: getModelProvider(am),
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
    // --- AGENT MODE (Phase 3): `/agent <mục tiêu>` hoặc toggle "Agent mode" ---
    // Đặt sau khối offline queue (agent cần mạng) và trước khi chọn provider/key.
    const agentCmd =
      typeof window.JarvisAgentChat?.parseAgentCommand === 'function'
        ? window.JarvisAgentChat.parseAgentCommand(msg)
        : { isAgentCmd: false, goal: '' };
    if (agentCmd.isAgentCmd && !agentCmd.goal) {
      showToast('Cú pháp: /agent <mục tiêu> — ví dụ: /agent tính giúp (12*8+5)/2', 'info');
      return;
    }
    const agentModeOn =
      typeof window.JarvisAgentChat?.isEnabled === 'function' && window.JarvisAgentChat.isEnabled();
    const wantsAgent =
      (agentCmd.isAgentCmd && !!agentCmd.goal) || (agentModeOn && !!msg && !msg.startsWith('/'));
    if (wantsAgent && (filesData || []).length) {
      // Quy tắc ảnh: không âm thầm bỏ ảnh/tệp — chuyển sang chat thường để giữ đính kèm.
      showToast('🤖 Agent chưa nhận ảnh/tệp — chuyển sang chat thường để giữ ảnh/tệp.', 'warning');
    } else if (wantsAgent && typeof runAgentTurn === 'function') {
      await runAgentChatTurn({
        goal: agentCmd.isAgentCmd ? agentCmd.goal : msg,
        userText: msg,
        model: am,
        session: cs,
      });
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
    // getModelProvider đã định nghĩa ở trên (dùng cho offline queue)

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

    window.jarvisComposerSetSending?.(true);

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
    // Wave 2B: nguồn trích dẫn thực tế đã truy xuất cho lượt này (URL/Web/RAG)
    let citationSources = [];
    let turnCitations = null;
    const startTime = performance.now();
    // Wave 3A: observability cục bộ (TTFT theo provider/model, lỗi 429/503, failover)
    let ttftStart = startTime;
    let ttftRecorded = false;
    const providerOfModel = id => {
      try {
        const p = getModelProvider(id);
        return p || 'google';
      } catch (_) {
        return 'google';
      }
    };
    const recordTtftOnce = () => {
      if (ttftRecorded) return;
      ttftRecorded = true;
      try {
        window.JarvisObservability?.recordTtft?.(
          providerOfModel(am),
          am,
          performance.now() - ttftStart
        );
      } catch (_) {}
    };
    const recordProviderError = errOrStatus => {
      let rawStatus = errOrStatus;
      let text = '';
      if (errOrStatus && typeof errOrStatus === 'object') {
        rawStatus = errOrStatus.status;
        text = errOrStatus.message || '';
      } else if (typeof errOrStatus === 'string') {
        rawStatus = 0;
        text = errOrStatus;
      }
      const n = Number(rawStatus);
      let code = n === 429 || n === 503 ? n : 0;
      if (!code && text) {
        const m = text.match(/\b(429|503)\b/);
        if (m) code = Number(m[1]);
      }
      if (!code) return;
      try {
        window.JarvisObservability?.recordError?.(code, providerOfModel(am), am);
      } catch (_) {}
    };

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
      try {
        window.JarvisObservability?.recordFailover?.(
          providerOfModel(am),
          am,
          providerOfModel(next),
          next,
          status
        );
      } catch (_) {}
      failoverState.tried.add(next);
      ttftStart = performance.now();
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

    // Google hay trả 503 "high demand" sau vài chục giây. Không giới hạn thời gian thì
    // lời gọi treo vô hạn và khung chat đứng ở "⏳ Đang chờ Google…" mãi mãi.
    // Mỗi lần gọi GenAI vì thế có hạn chờ; quá hạn -> lỗi 504 để chuyển model dự phòng.
    const GOOGLE_ATTEMPT_TIMEOUT_MS = 20000;
    const GOOGLE_STREAM_IDLE_TIMEOUT_MS = 25000;

    const googleTimeoutError = (label, ms) =>
      Object.assign(
        new Error(
          `${label} quá ${Math.round(ms / 1000)} giây (Google đang quá tải hoặc phản hồi chậm)`
        ),
        { name: 'GoogleTimeoutError', status: 504 }
      );

    /**
     * Gọi Google GenAI kèm hạn chờ; hết hạn thì ngắt request của lần gọi đó.
     * @param {(signal: AbortSignal) => Promise<any>} factory
     * @param {number} ms
     * @param {string} label
     */
    const withGoogleTimeout = async (factory, ms, label) => {
      const attempt = new AbortController();
      const onTurnAbort = () => {
        try {
          attempt.abort();
        } catch (_) {}
      };
      if (abortController?.signal?.aborted) onTurnAbort();
      abortController?.signal?.addEventListener('abort', onTurnAbort, { once: true });

      let timer = null;
      const dispose = () => {
        if (timer) clearTimeout(timer);
        abortController?.signal?.removeEventListener('abort', onTurnAbort);
      };

      // Lời gọi gốc có thể reject sau khi đã timeout -> nuốt để không unhandled rejection.
      const pending = Promise.resolve().then(() => factory(attempt.signal));
      pending.catch(() => {});

      const guard = new Promise((_, reject) => {
        timer = setTimeout(() => {
          try {
            attempt.abort();
          } catch (_) {}
          reject(googleTimeoutError(label, ms));
        }, ms);
      });

      try {
        return await Promise.race([pending, guard]);
      } finally {
        dispose();
      }
    };

    /** Chờ chunk kế tiếp của stream; im lặng quá lâu thì báo lỗi để đổi model. */
    const nextChunkWithTimeout = iterator => {
      let timer = null;
      const guard = new Promise((_, reject) => {
        timer = setTimeout(
          () =>
            reject(googleTimeoutError('Google ngừng gửi dữ liệu', GOOGLE_STREAM_IDLE_TIMEOUT_MS)),
          GOOGLE_STREAM_IDLE_TIMEOUT_MS
        );
      });
      return Promise.race([iterator.next(), guard]).finally(() => clearTimeout(timer));
    };

    const saveTurn = async (suffix = '') => {
      if (!finalResp.trim()) return bD?.remove();
      const modelMsg = {
        role: 'model',
        text: finalResp,
        time: botTime,
        interactionId: recordedIxId,
        keyIndex: keyIndexNum,
        model: effectiveModel,
        pinnedKey: keyIndexNum,
      };
      if (turnCitations && turnCitations.length) {
        modelMsg.citations = turnCitations;
        modelMsg.citationsAt = Date.now();
      }
      chatHistory.push({ role: 'user', text: fP }, modelMsg);

      if (cs) {
        cs.his = chatHistory;
        cs.updatedAt = Date.now();
        if (recordedIxId) cs.lastInteractionId = recordedIxId;
        await saveToDB(cs);
        renderSel();
      }

      if (bD?.querySelector('.bot-message')) {
        bD.querySelector('.bot-message').setAttribute('data-raw', finalResp);
        if (
          turnCitations &&
          turnCitations.length &&
          window.JarvisCitations &&
          typeof window.JarvisCitations.applyCitationChips === 'function'
        ) {
          const liveContent = bD.querySelector('.msg-content');
          if (liveContent) window.JarvisCitations.applyCitationChips(liveContent, turnCitations);
        }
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
          ragBadge = `<span class="rag-status-badge" data-payload="${payload}" data-action="rag-show-retrieved-details" title="Trích xuất từ: ${escapeHtml(topTitle)} (${topPct}% khớp). Bấm để xem chi tiết!">🧠 Trí nhớ RAG (${ragMatches.length} mục · ${topPct}%)</span>`;
        }
        const keyBadge = getKeyBadgeHtml(keyIndexNum, am);
        bD.querySelector('.message-header').innerHTML =
          `<span>✨ Jarvis AI</span><span style="font-size:0.72rem;color:var(--text-muted);margin-left:4px;">🕒 ${botTime}${suffix}</span>${keyBadge}${ixBadge}${ragBadge}`;
        const currentBotIdx = chatHistory.length - 1,
          aDiv = document.createElement('div');
        aDiv.className = 'msg-actions';
        const continueBtn =
          streamFinishReason === 'MAX_TOKENS' || (lastErr && pS)
            ? `<button class="action-btn" style="color:var(--primary);font-weight:600;" data-action="continue-msg" title="Yêu cầu AI viết tiếp phần còn lại">▶️ Viết tiếp</button>`
            : '';
        aDiv.innerHTML = `
            ${continueBtn}
            <button class="action-btn" data-action="copy-msg">📋 Copy</button>
            <button class="action-btn" data-idx="${currentBotIdx}" data-action="toggle-pin-msg" title="Ghim tin nhắn">📌 Ghim</button>
            <button class="action-btn" data-idx="${currentBotIdx}" data-action="fork-session">🌿 Rẽ nhánh</button>
            <button class="action-btn tts-btn" data-idx="${currentBotIdx}" data-action="toggle-speak-msg" title="Đọc to bằng giọng nói">🔊 Nghe</button>
            <button class="action-btn" data-idx="${currentBotIdx}" data-action="open-msg-tts-studio" title="Chuyển nội dung vào Gemini TTS Studio">🎙️ Studio</button>
            <button class="action-btn" data-idx="${currentBotIdx}" data-action="retry-msg">🔄 Thử lại</button>
            <button class="action-btn" style="color:var(--danger);" data-idx="${currentBotIdx}" data-action="delete-msg">🗑️ Xóa</button>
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

      // Wave 2B: gợi ý trích xuất trí nhớ/KG khi phiên đã dài — CHỈ hiện gợi ý,
      // KHÔNG tự gọi LLM/ghi dữ liệu; người dùng phải bấm Xem trước rồi Duyệt lưu.
      try {
        if (cs && ls.getItem('jarvis_memory_tiers_enabled') !== 'false') {
          const sid = cs.id;
          const triggerSuggestion = async () => {
            try {
              if (typeof window.ensureModule === 'function' && !window.JarvisExtractionSuggestion) {
                await window.ensureModule('rag');
              }
              window.JarvisExtractionSuggestion?.maybeSuggest?.({
                sessionId: sid,
                history: chatHistory,
              });
            } catch (_) {}
          };
          if (typeof requestIdleCallback === 'function') {
            requestIdleCallback(
              () => {
                triggerSuggestion();
              },
              { timeout: 2500 }
            );
          } else {
            setTimeout(triggerSuggestion, 600);
          }
        }
      } catch (_) {}

      // TỰ ĐỘNG ĐỒNG BỘ NGẦM LÊN CLOUD SAU KHI CHAT XONG (DEBOUNCE 10 GIÂY)
      if (typeof scheduleAutoSync === 'function') {
        scheduleAutoSync(10000);
      }
    };

    // --- Agent turn (Phase 3): chạy agent loop rồi render trace + kết luận ---
    // Tách khỏi nhánh stream thường để giữ nguyên hành vi cũ khi Agent mode tắt.
    async function runAgentChatTurn({ goal, userText, model, session }) {
      isProcessing = true;
      abortController = new AbortController();
      const signal = abortController.signal;
      window.jarvisComposerSetSending?.(true);
      const idxUser = chatHistory.length;
      const idxModel = idxUser + 1;
      const botTime = typeof getNowTime24h === 'function' ? getNowTime24h() : '';
      try {
        document.querySelectorAll('.follow-up-container').forEach(el => el.remove());
        await appendMsg('user', userText, idxUser, false);
        DOM.input.value = '';
        DOM.input.style.height = '38px';
        ls.removeItem('jarvis_draft');
        updateTokenCount();

        await appendMsg('model', '', idxModel, false);
        const host = document.querySelector(
          `.message-container[data-index="${idxModel}"] .msg-content`
        );
        const steps = [];
        const setProgress = () => {
          if (!host) return;
          host.innerHTML =
            formatStepsHtml(steps, { running: true, model }) +
            '<div class="agent-progress">⏳ Đang xử lý…</div>';
        };
        setProgress();

        const history = chatHistory
          .slice(-10)
          .filter(m => m && m.text && !m.error)
          .map(
            m => `${m.role === 'user' ? 'Người dùng' : 'Jarvis'}: ${String(m.text).slice(0, 800)}`
          );

        let res = null;
        let failure = null;
        try {
          res = await runAgentTurn({
            goal,
            model,
            session,
            history,
            signal,
            onStep: entry => {
              steps.push(entry);
              setProgress();
              window.JarvisUI?.pushAgentTrace?.({
                step: entry.tool ? `tool:${entry.tool}` : `step:${entry.step}`,
                tool: entry.tool,
                args: entry.args,
                result: String(entry.result ?? '').slice(0, 300),
                ok: entry.ok,
              });
            },
          });
        } catch (err) {
          failure = err;
        }

        const aborted = signal.aborted || failure?.name === 'AbortError';
        let answer = res?.answer || '';
        if (aborted) answer = '⏹ Đã dừng agent.';
        else if (!res && failure) answer = '⚠️ Agent lỗi: ' + (failure.message || failure);
        else if (!answer) answer = '(Agent không trả về kết luận)';

        if (host) {
          host.innerHTML = formatStepsHtml(steps, { model: res?.model, done: res?.done });
          const answerEl = document.createElement('div');
          answerEl.className = 'agent-answer';
          host.appendChild(answerEl);
          if (typeof window.renderMsgContent === 'function') {
            await window.renderMsgContent(answerEl, answer);
          } else {
            answerEl.textContent = answer;
          }
        }

        // Lưu vào lịch sử như một lượt chat thường (để retry/đồng bộ/đổi phiên đều đúng).
        chatHistory.push(
          { role: 'user', text: userText },
          { role: 'model', text: answer, time: botTime, model: res?.model || model }
        );
        if (session) {
          session.his = chatHistory;
          session.updatedAt = Date.now();
          if (typeof saveToDB === 'function') await saveToDB(session);
          if (typeof renderSel === 'function') renderSel();
        }
        if (typeof scheduleAutoSync === 'function') scheduleAutoSync(10000);
        if (!aborted) showToast('🤖 Agent đã hoàn tất lượt.');
      } finally {
        isProcessing = false;
        abortController = null;
        window.jarvisComposerSetSending?.(false);
      }
    }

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
      if (
        window.JarvisMessageGrouping &&
        typeof window.JarvisMessageGrouping.markMessage === 'function'
      ) {
        window.JarvisMessageGrouping.markMessage(bD, 'model');
      }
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
      if (
        window.JarvisMessageGrouping &&
        typeof window.JarvisMessageGrouping.refreshAdjacent === 'function'
      ) {
        window.JarvisMessageGrouping.refreshAdjacent(bD);
      }
      // Cuộn tức thời (không smooth) để createStreamRenderer bám đáy chính xác:
      // animation smooth làm scrollTop lệch khỏi giá trị vừa đặt và tắt bám đáy ngay.
      bD.scrollIntoView({ block: 'start' });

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
            citationSources.push({
              kind: 'web',
              title: yt.title || uMatch,
              url: uMatch,
              passage: yt.content || '',
              source: 'YouTube',
            });
            fnP = `[THÔNG TIN VIDEO YOUTUBE ĐÃ BÓC TÁCH]:\n- Tiêu đề video: "${yt.title}"\n- Kênh sản xuất: ${yt.author}\n- Link gốc: ${uMatch}\n${yt.content ? yt.content + '\n' : ''}\n[YÊU CẦU CỦA NGƯỜI DÙNG ĐỐI VỚI VIDEO NÀY]:\n${fnP}\n\n(CHỈ DẪN QUAN TRỌNG: Bạn ĐÃ CÓ thông tin tiêu đề, kênh phát hành và ngữ cảnh video YouTube ở trên. Hãy giải thích, tóm tắt và phân tích nội dung, ý nghĩa của video một cách chi tiết, chuyên nghiệp, thông minh và thân thiện theo phong cách Jarvis AI. Tuyệt đối KHÔNG từ chối hoặc trả lời là "hệ thống không thể xem/mở video YouTube")`;
          } else {
            const ext = await extractWebPageContent(uMatch);
            if (urlBadge) {
              urlBadge.innerHTML = `🌐 Nguồn: <em>${escapeHtml(ext.source)}</em>`;
            }
            citationSources.push({
              kind: 'web',
              title: uMatch,
              url: uMatch,
              passage: ext.content || '',
              source: ext.source || 'Web',
            });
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
          try {
            const C = window.JarvisCitations;
            if (C && typeof C.parseWebSearchSources === 'function') {
              C.parseWebSearchSources(sText).forEach(src => citationSources.push(src));
            }
          } catch (_) {}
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
          const ragRes = await window.JarvisRAG.retrieveContext(fP, auxGoogleKey);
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
      if (
        ragMatches &&
        ragMatches.length &&
        window.JarvisCitations &&
        typeof window.JarvisCitations.citationsFromRagMatches === 'function'
      ) {
        try {
          window.JarvisCitations.citationsFromRagMatches(ragMatches).forEach(src => {
            citationSources.push(src);
          });
        } catch (_) {}
      }

      // Phase 3: Memory tiers / knowledge graph context (best-effort, never break chat)
      try {
        if (window.JarvisRAG && typeof window.JarvisRAG.retrieveMemoryContext === 'function') {
          const memBlock = await window.JarvisRAG.retrieveMemoryContext(fP);
          if (memBlock) {
            ragSnippet = ragSnippet ? ragSnippet + '\\n\\n' + memBlock : memBlock;
          }
        }
      } catch (_) {}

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

      // Wave 2B: chuẩn hoá nguồn trích dẫn đã truy xuất thực tế cho lượt này.
      // Chỉ các nguồn này mới được phép chuyển thành chip [1] [2] (không bịa nguồn).
      try {
        const C = window.JarvisCitations;
        if (citationSources.length && C && typeof C.normalizeCitations === 'function') {
          turnCitations = C.normalizeCitations(citationSources);
          if (turnCitations && turnCitations.length) {
            const sourceLines = turnCitations
              .map(c => `[${c.index}] ${c.title}${c.url ? ' — ' + c.url : ''}`)
              .join('\n');
            fnP =
              `[DANH SÁCH NGUỒN TRÍCH DẪN]:\n${sourceLines}\n` +
              `[CHỈ DẪN TRÍCH DẪN]: Khi câu trả lời dùng thông tin từ nguồn nào ở danh sách trên, ghi kèm chỉ số dạng [1], [2] ngay sau thông tin đó. Chỉ được trích dẫn các nguồn có trong danh sách; KHÔNG bịa thêm nguồn hoặc số không tồn tại.\n\n${fnP}`;
          }
        }
      } catch (e) {
        console.warn('[Citation] Lỗi chuẩn hoá nguồn:', e);
        turnCitations = null;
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
      const isFlashLite = /^gemini-3\.[15]-flash-lite/.test(am);
      const thinkLevel = window.resolveThinkingLevel?.(am, thk) || thk;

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

        // Giữ .typing-bubble cho tới khi chunk đầu tiên về (tránh khung chat trống trơn lúc chờ)

        if (am === 'clef') {
          // Clef is Cloudflare Decision Model on /v1/systemone
          try {
            const res = await fetch('https://api.experiential.ai/v1/systemone', {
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
              recordProviderError(res.status);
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

            recordTtftOnce();
            await renderer.flush(finalResp);
            pS = true;
            if ($('latency-val'))
              $('latency-val').innerText = String(Math.round(performance.now() - startTime));
          } catch (clefErr) {
            if (clefErr.name === 'AbortError' || abortController.signal.aborted) throw clefErr;
            recordProviderError(clefErr);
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
            // getDynamicSI luôn trả về chuỗi không rỗng (có fallback), luôn gửi system message.
            expMessages.push({ role: 'system', content: dynamicSI });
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
              fetch('https://api.experiential.ai/v1/chat/completions', {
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
                recordProviderError(expRes.status || expErrMsg);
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
                    const { deltaThinking, deltaText } = extractCompatDelta(
                      parsed.choices?.[0]?.delta
                    );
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
                      recordTtftOnce();
                      if (!pS) bD.querySelector('.typing-bubble')?.remove();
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
            recordProviderError(expErr);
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
            compatKey = (ls.getItem(prov.keyStorage) || '').trim();
            if (compatKey.startsWith('JVENC_') || compatKey.startsWith('ENC_'))
              compatKey = deobfuscateKey(compatKey);
            if (!compatKey && prov.keyCount > 1) {
              const slotNames =
                typeof prov.keyStorageMultiple === 'function' ? prov.keyStorageMultiple() : [];
              for (let i = 1; i <= prov.keyCount; i++) {
                const slotName = slotNames[i - 1] || `jarvis_${prov.id}_api_${i}`;
                let slotKey = (ls.getItem(slotName) || '').trim();
                if (slotKey.startsWith('JVENC_') || slotKey.startsWith('ENC_'))
                  slotKey = deobfuscateKey(slotKey);
                if (slotKey) {
                  compatKey = slotKey;
                  keyIndexNum = i;
                  break;
                }
              }
            }
          }
        }
        if (!compatKey) {
          bD.remove();
          return showToast(`Vui lòng nhập ${prov.keyLabel} API Key trong Cài đặt (⚙️)!`, 'danger');
        }

        // Giữ .typing-bubble cho tới khi chunk đầu tiên về (tránh khung chat trống trơn lúc chờ)

        // Dựng messages theo chuẩn OpenAI: system + 10 tin gần nhất + lượt hiện tại (kèm tệp nếu model nhận)
        const mOpts = (window.COMPAT_MODEL_OPTS || {})[am] || null;
        const compatMessages = [];
        const compatSI = getDynamicSI(ragSnippet);
        // getDynamicSI luôn trả về chuỗi không rỗng (có fallback), luôn gửi system message.
        compatMessages.push({ role: 'system', content: compatSI });
        if (DOM.toggleMemory?.checked && chatHistory.length > 0) {
          chatHistory.slice(-10).forEach(m => {
            // Chỉ gửi phần trả lời, bỏ khối 💭 đã render (dữ liệu lưu vẫn nguyên)
            const txt = stripThinkingForCopy(m.text);
            if (txt)
              compatMessages.push({
                role: m.role === 'model' ? 'assistant' : 'user',
                content: txt,
              });
          });
        }
        if (base64Files && base64Files.length > 0) {
          const compatUserContent = /** @type {any[]} */ ([{ type: 'text', text: promptWithTime }]);
          // Ảnh LUÔN gửi cho MỌI model (kể cả model khai báo text-only): provider từ chối thì
          // vòng thử lại bên dưới bắt lỗi, báo toast "<tên model> does not process images"
          // rồi gửi lại không kèm ảnh. Chỉ video/audio còn lọc theo inputModalities.
          const accepts =
            mOpts && Array.isArray(mOpts.inputModalities)
              ? mOpts.inputModalities
              : ['text', 'image'];
          const skippedKinds = [];
          for (const f of base64Files) {
            const mt = f.mimeType || '';
            if (mt.startsWith('image/')) {
              compatUserContent.push({
                type: 'image_url',
                image_url: { url: `data:${mt};base64,${f.data}` },
              });
            } else if (mt.startsWith('video/')) {
              if (!accepts.includes('video')) {
                skippedKinds.push('video');
                continue;
              }
              compatUserContent.push({
                type: 'video_url',
                video_url: { url: `data:${mt};base64,${f.data}` },
              });
            } else if (mt.startsWith('audio/')) {
              if (!accepts.includes('audio')) {
                skippedKinds.push('audio');
                continue;
              }
              // audio/mpeg -> mp3, audio/mp4 + audio/x-m4a -> m4a, audio/x-wav -> wav
              const fmt = (mt.split('/')[1] || 'wav')
                .replace('mpeg', 'mp3')
                .replace('x-m4a', 'm4a')
                .replace('mp4', 'm4a')
                .replace('x-wav', 'wav');
              compatUserContent.push({
                type: 'input_audio',
                input_audio: { data: f.data, format: fmt },
              });
            }
          }
          if (skippedKinds.length) {
            showToast(
              `${prov.modelLabel(am)} không nhận ${[...new Set(skippedKinds)].join(', ')} — đã bỏ qua tệp đó.`,
              'danger'
            );
          }
          compatMessages.push({ role: 'user', content: compatUserContent });
        } else {
          compatMessages.push({ role: 'user', content: promptWithTime });
        }

        const compatLabel = prov.modelLabel(am);
        // Ảnh đã gửi kèm lượt này? Nếu provider từ chối, gỡ ảnh rồi gửi lại đúng một lần.
        let compatHasImages = hasImageFiles;
        const dropCompatImages = () => {
          for (let i = compatMessages.length - 1; i >= 0; i--) {
            const cMsg = compatMessages[i];
            if (cMsg.role !== 'user' || !Array.isArray(cMsg.content)) continue;
            const kept = cMsg.content.filter(p => p.type !== 'image_url');
            cMsg.content = kept.length > 1 ? kept : kept[0]?.text || promptWithTime;
            return true;
          }
          return false;
        };
        let compatThinking = '';
        let compatContent = '';
        // Khai báo ngoài try để catch (compatErr) truy cập được (TDZ/ReferenceError:
        // "compatRes is not defined" trước đây khi catch chạy trước khi let khai báo xong).
        let compatBase = '';
        let compatUrl = '';
        let compatRes = null;
        let compatErrText = '';

        try {
          const compatHeaders = {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + compatKey,
          };
          if (typeof prov.extraHeaders === 'function' && /^https?:$/.test(location.protocol)) {
            Object.assign(compatHeaders, prov.extraHeaders() || {});
          }

          // --- BẬT SUY LUẬN (REASONING) THEO MỨC "THINK DEPTH" ĐANG CHỌN ---
          // KHÔNG gửi tham số sinh (temperature/top_p/top_k) cho gateway OpenAI-compatible:
          // rất nhiều model (nhất là model tự thêm) không nhận top_p/top_k và trả HTTP 400,
          // nên body chỉ còn những trường tối thiểu dưới đây — model tự dùng mặc định của nó.
          const compatBody = {
            model: am,
            messages: compatMessages,
            stream: true,
            max_tokens: mOpts && mOpts.maxTokens ? mOpts.maxTokens : 8192,
          };
          // Gateway giới hạn whitelist tham số (Cohere Compatibility: top_k -> HTTP 422)
          if (Array.isArray(prov.unsupportedParams)) {
            for (const p of prov.unsupportedParams) delete compatBody[p];
          }
          const compatReasoning = buildReasoningPayload(mOpts, thk);
          if (prov.reasoningEffortParam) {
            // Cohere: chỉ nhận reasoning_effort 'high' (bật) hoặc không gửi tham số (tắt).
            // Gửi 'none' có thể vẫn khiến Command A+ trả reasoning -> chỉ gửi khi thk !== 'none'.
            if (thk && thk !== 'none') {
              compatBody[prov.reasoningEffortParam] = 'high';
            }
          } else if (compatReasoning) {
            compatBody.reasoning = compatReasoning;
            // enabled: false = đã tắt hẳn -> không cần xin trả reasoning
            if (prov.includeReasoning && compatReasoning.enabled !== false) {
              compatBody.include_reasoning = true;
            }
          }
          // NVIDIA integrate: reasoning đi qua chat_template_kwargs (+ effort / budget)
          const nvThinking = buildNvidiaThinking(mOpts, thk);
          if (nvThinking) Object.assign(compatBody, nvThinking);

          compatBase = typeof prov.getBaseUrl === 'function' ? prov.getBaseUrl() : prov.baseUrl;
          compatUrl = `${compatBase}/chat/completions`;
          // Endpoint dự phòng cho proxy NVIDIA/Kilo. Endpoint chính hãng bị chặn CORS nên trình duyệt
          // BẮT BUỘC đi qua proxy freebuff.site. Preview và production là hai môi trường deploy riêng
          // (hạn mức/khoá publish riêng), nên một hostname bị pause/chặn thì hostname còn lại vẫn phục vụ.
          const compatFallbackBases = [];
          const _primaryBase = String(compatBase).replace(/\/+$/, '');
          if (prov.id === 'nvidia') {
            const _stored = (ls.getItem('nvidia_proxy_url') || '').trim().replace(/\/+$/, '');
            if (_stored && _stored !== _primaryBase) compatFallbackBases.push(_stored);
            // Du phong DOC LAP: Vercel Edge (khac nha cung cap voi freebuff/Cloudflare)
            compatFallbackBases.push('https://vercel-proxy-two-lake.vercel.app/api/v1');
            compatFallbackBases.push('https://jarvis-nvidia-proxy-9klgal.freebuff.site/v1');
            compatFallbackBases.push('https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1');
          } else if (String(compatBase).toLowerCase().includes('kilo')) {
            compatFallbackBases.push('https://vercel-proxy-two-lake.vercel.app/api/kilo/v1');
            compatFallbackBases.push('https://jarvis-nvidia-proxy-9klgal.freebuff.site/kilo/v1');
            compatFallbackBases.push(
              'https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/kilo/v1'
            );
          }
          const compatBasesToTry = [
            _primaryBase,
            ...compatFallbackBases.filter(b => b && b !== _primaryBase),
          ];
          console.log(
            `[Gateway ${prov.keyLabel}] Endpoint:`,
            compatUrl,
            '| fallbacks:',
            compatBasesToTry.slice(1)
          );
          const sendCompat = async () => {
            let lastErr = null;
            for (const _base of compatBasesToTry) {
              const _url = `${_base}/chat/completions`;
              try {
                const _res = await fetch(_url, {
                  method: 'POST',
                  headers: compatHeaders,
                  body: JSON.stringify(compatBody),
                  signal: abortController.signal,
                });
                // Proxy down/thất bại server -> thử endpoint tiếp theo
                if (_res.status >= 500) {
                  lastErr = new Error(`HTTP ${_res.status} từ ${_url}`);
                  continue;
                }
                return _res;
              } catch (_e) {
                if (abortController.signal.aborted) throw _e;
                lastErr = _e;
                continue;
              }
            }
            throw lastErr || new Error('Không kết nối được proxy ' + compatBasesToTry[0]);
          };

          compatRes = null;
          compatErrText = '';
          // Bể key của provider: chỉ xoay sang key khác khi đang để "Tự động xoay tua"
          // (khóa thủ công 1 key thì giữ đúng key đó, giống nhánh Google).
          // Use generic key array for ALL OpenAI-compatible providers (NVIDIA, Cohere, OpenRouter, dynamic)
          const compatKeysVar = prov.id + 'Keys';
          const compatPoolSrc = window[compatKeysVar];
          const compatPool = Array.isArray(compatPoolSrc) ? compatPoolSrc.filter(Boolean) : [];
          const compatSelEl = $(prov.id + '-key-select');
          const compatAuto = !compatSelEl || compatSelEl.value === 'auto';
          const compatSlotOf = key => {
            const findSlotFn =
              window[
                'find' + prov.id.charAt(0).toUpperCase() + prov.id.slice(1) + 'SlotIndexForKey'
              ];
            if (typeof findSlotFn === 'function') return findSlotFn(key);
            return keyIndexNum;
          };
          let compatKeySwitches = 0;
          // Provider tạm thời quá tải (Google AI Studio hay trả 503 rồi 200 ngay sau đó) → thử lại vài lần
          const COMPAT_MAX_ATTEMPTS = 4;
          const COMPAT_RETRY_DELAYS = [600, 1500, 2500];
          // Tham số optional có thể bị gateway từ chối (422 "x is not supported") -> được phép gỡ rồi thử lại.
          // Không bao giờ gỡ model/messages/stream vì thiếu là hỏng request.
          // Chỉ liệt kê tham số THẬT SỰ có trong compatBody ở trên. temperature/top_p/top_k
          // không còn được gửi nên không cần ở đây nữa.
          const COMPAT_STRIPPABLE_PARAMS = [
            'max_tokens',
            'reasoning_effort',
            'reasoning',
            'include_reasoning',
            'chat_template_kwargs',
          ];
          let compatParamStrips = 0;
          const compatSleep = ms =>
            new Promise((resolve, reject) => {
              const t = setTimeout(resolve, ms);
              abortController.signal.addEventListener(
                'abort',
                () => {
                  clearTimeout(t);
                  const e = new Error('Aborted');
                  e.name = 'AbortError';
                  reject(e);
                },
                { once: true }
              );
            });
          for (let attempt = 0; attempt < COMPAT_MAX_ATTEMPTS; attempt++) {
            compatRes = await sendCompat();
            if (compatRes.ok) break;
            compatErrText = await compatRes.text().catch(() => '');
            recordProviderError(compatRes.status);
            // Model không xử lý ảnh (text-only): bỏ ảnh khỏi lượt, báo toast theo tên model, thử lại
            if (
              compatHasImages &&
              attempt < COMPAT_MAX_ATTEMPTS - 1 &&
              compatRes.status >= 400 &&
              compatRes.status < 500 &&
              isImageRejection(compatErrText)
            ) {
              compatHasImages = false;
              dropCompatImages();
              notifyImagesUnsupported(compatLabel);
              compatErrText = '';
              continue;
            }
            // Gateway từ chối ĐÚNG một tham số (vd Cohere: "top_k is not supported" - HTTP 422):
            // gỡ tham số đó rồi thử lại thay vì báo lỗi cả lượt.
            const rejectedParam = (() => {
              if (!(compatRes.status >= 400 && compatRes.status < 500)) return '';
              const m =
                compatErrText.match(/['"`]?([a-z][a-z_]{1,40})['"`]?\s+is not supported/i) ||
                compatErrText.match(
                  /unsupported\s+(?:parameter|field)?\s*:?\s*['"`]?([a-z][a-z_]{1,40})/i
                ) ||
                compatErrText.match(
                  /unrecognized\s+(?:request\s+)?(?:argument|parameter|field)\s*:?\s*['"`]?([a-z][a-z_]{1,40})/i
                );
              const p = m && m[1];
              return p && COMPAT_STRIPPABLE_PARAMS.includes(p) ? p : '';
            })();
            if (rejectedParam && compatParamStrips < 3) {
              delete compatBody[rejectedParam];
              compatParamStrips++;
              console.warn(
                `[Gateway ${prov.keyLabel}] HTTP ${compatRes.status}: gỡ tham số "${rejectedParam}" rồi thử lại.`
              );
              compatErrText = '';
              continue;
            }
            // Gateway không hỗ trợ tham số reasoning (400/4xx + thông báo liên quan): gỡ ra và thử lại
            const rejectedReasoning =
              compatBody.reasoning &&
              compatRes.status >= 400 &&
              compatRes.status < 500 &&
              /reason|unknown|unsupported|unrecogni|invalid.?param|extra/i.test(compatErrText);
            if (rejectedReasoning) {
              delete compatBody.reasoning;
              delete compatBody.include_reasoning;
              compatErrText = '';
              continue;
            }
            // Key bị từ chối / hết hạn ngạch: xoay sang key kế tiếp trong bể thay vì
            // thử lại cùng một key rồi báo lỗi cả lượt.
            const keyRejected = [401, 402, 403, 429].includes(compatRes.status);
            if (
              keyRejected &&
              compatAuto &&
              compatPool.length > 1 &&
              compatKeySwitches < compatPool.length - 1
            ) {
              const curIdx = compatPool.indexOf(compatKey);
              const nextKey = compatPool[(curIdx + 1) % compatPool.length];
              compatKeySwitches++;
              if (nextKey && nextKey !== compatKey) {
                const failedSlot = keyIndexNum;
                compatKey = nextKey;
                compatHeaders.Authorization = 'Bearer ' + compatKey;
                keyIndexNum = compatSlotOf(compatKey);
                // Đẩy con trỏ xoay tua qua key vừa dùng để lượt sau không lặp lại key này
                if (prov.keyIndexVar)
                  /** @type {any} */ (window)[prov.keyIndexVar] =
                    (compatPool.indexOf(compatKey) + 1) % compatPool.length;
                showToast(
                  `⚠️ ${prov.keyLabel} Key #${failedSlot} lỗi (HTTP ${compatRes.status}), đang xoay sang Key #${keyIndexNum}...`,
                  'warning'
                );
                compatErrText = '';
                continue;
              }
            }
            // 429/502/503/504 = lỗi tạm thời phía provider, chờ rồi thử lại thay vì báo lỗi ngay
            const transient = [429, 502, 503, 504].includes(compatRes.status);
            if (!transient || attempt >= COMPAT_MAX_ATTEMPTS - 1) break;
            const wait = COMPAT_RETRY_DELAYS[Math.min(attempt, COMPAT_RETRY_DELAYS.length - 1)];
            console.warn(
              `[Gateway ${prov.keyLabel}] HTTP ${compatRes.status} - thử lại lần ${attempt + 1}/${COMPAT_MAX_ATTEMPTS - 1} sau ${wait}ms`
            );
            if ($('latency-val'))
              $('latency-val').innerText = `↻ thử lại (${attempt + 1}/${COMPAT_MAX_ATTEMPTS - 1})`;
            compatErrText = '';
            await compatSleep(wait);
          }

          if (!compatRes || !compatRes.ok) {
            let apiMsg = '';
            let rawMsg = '';
            let provName = '';
            try {
              const parsedErr = JSON.parse(compatErrText);
              apiMsg =
                parsedErr?.detail ||
                parsedErr?.error?.message ||
                parsedErr?.message ||
                parsedErr?.title ||
                '';
              // OpenRouter: lý do thật nằm trong error.metadata (raw / provider_name), message chỉ là "Provider returned error"
              rawMsg = parsedErr?.error?.metadata?.raw || parsedErr?.metadata?.raw || '';
              provName =
                parsedErr?.error?.metadata?.provider_name ||
                parsedErr?.metadata?.provider_name ||
                '';
            } catch (_) {}
            if (rawMsg) {
              // Toast chỉ hiện message + mã lỗi của provider, không dump JSON thô
              const via = provName ? `[${provName}] ` : '';
              apiMsg = `${via}${formatUpstreamError(rawMsg, compatRes.status)}`;
            } else if (apiMsg && compatRes.status) {
              apiMsg = `${apiMsg} (HTTP ${compatRes.status})`;
            }
            // 401/403 từ NVIDIA = key bị từ chối, không phải lỗi model/mạng -> nói rõ việc cần làm
            if (prov.id === 'nvidia' && compatRes && [401, 403].includes(compatRes.status)) {
              apiMsg = `Key NVIDIA bị từ chối (HTTP ${compatRes.status}): key sai/hết hạn hoặc không có quyền với model này. Kiểm tra lại key đang chọn (bấm "🔌 Kiểm tra kết nối" trong Cài đặt).`;
            }
            throw new Error(apiMsg || 'HTTP ' + (compatRes ? compatRes.status : '?'));
          }

          const compatContentType = compatRes.headers?.get?.('content-type') || '';
          if (
            compatContentType.includes('application/json') &&
            !compatContentType.includes('event-stream')
          ) {
            // Provider bỏ qua stream: true và trả về JSON 1 cục -> đọc JSON để không bị mất nội dung
            const jsonPayload = await compatRes.json().catch(() => null);
            const msgObj = jsonPayload?.choices?.[0]?.message || jsonPayload?.choices?.[0]?.delta;
            if (msgObj) {
              const { deltaThinking, deltaText } = extractCompatDelta(msgObj);
              compatThinking = deltaThinking;
              compatContent = deltaText;
              if (compatThinking || compatContent) recordTtftOnce();
            }
            bD.querySelector('.typing-bubble')?.remove();
          } else {
            const compatReader = compatRes.body.getReader();
            const compatDecoder = new TextDecoder();
            let compatBuffer = '';
            let compatDone = false;

            while (!compatDone) {
              const { value, done: chunkDone } = await compatReader.read();
              if (chunkDone) break;
              compatBuffer += compatDecoder.decode(value, { stream: true });

              const lines = compatBuffer.split('\n');
              compatBuffer = lines.pop() || '';

              for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed) continue;
                if (trimmed === 'data: [DONE]') {
                  compatDone = true;
                  break;
                }
                if (!trimmed.startsWith('data:')) continue;
                try {
                  const parsed = JSON.parse(trimmed.slice(5).trim());
                  const { deltaThinking, deltaText } = extractCompatDelta(
                    parsed.choices?.[0]?.delta || parsed.choices?.[0]?.message
                  );
                  if (deltaThinking) compatThinking += deltaThinking;
                  if (deltaText) compatContent += deltaText;
                  if (deltaThinking || deltaText) {
                    recordTtftOnce();
                    if (!pS) bD.querySelector('.typing-bubble')?.remove();
                    finalResp = formatThinkingResponse(compatThinking, compatContent, compatLabel);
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

          finalResp = formatFinalThinkingResponse(compatThinking, compatContent, compatLabel);
          if (!compatContent.trim() && compatThinking.trim()) {
            compatContent = compatThinking.trim();
            compatThinking = '';
            finalResp = formatFinalThinkingResponse('', compatContent, compatLabel);
          }
          await renderer.flush(finalResp);
          pS = true;
        } catch (compatErr) {
          if (compatErr.name === 'AbortError' || abortController.signal.aborted) throw compatErr;
          if (!compatRes || (compatRes.status !== 429 && compatRes.status !== 503)) {
            recordProviderError(compatErr);
          }
          lastErr = compatErr;
          if (pS) {
            finalResp =
              formatFinalThinkingResponse(compatThinking, compatContent, compatLabel) +
              `\n\n*(⚠️ Quá trình stream bị ngắt: ${compatErr.message})*`;
            await renderer.flush(finalResp);
          } else if (
            // Quá tải / hết quota / không kết nối được: chuyển sang model dự phòng thay vì
            // bỏ cả lượt. Khi đổi model, luồng rơi xuống ENGINE 2 với model mới.
            switchToFailoverModel(compatRes?.status || 0, compatErr?.message || '', 'amber')
          ) {
            // ENGINE 2 sẽ chạy với model dự phòng.
          } else {
            bD.remove();
            const networkLike = /failed to fetch|networkerror|load failed/i.test(
              compatErr.message || ''
            );
            if (prov.id === 'nvidia' && networkLike) {
              return showToast(
                `Lỗi NVIDIA: không kết nối được proxy (${compatErr.message}). Kiểm tra mạng hoặc NVIDIA Proxy URL trong Cài đặt.`,
                'danger'
              );
            }
            if (networkLike) {
              // In luôn endpoint để biết base URL của provider đang trỏ đâu (Kilo trên APK
              // hay gặp "Failed to fetch" khi Base URL trỏ thẳng gateway chặn CORS).
              return showToast(
                `Lỗi ${prov.keyLabel}: không kết nối được ${compatUrl} (${compatErr.message}). Kiểm tra Base URL của provider trong Cài đặt.`,
                'danger'
              );
            }
            return showToast(`Lỗi ${prov.keyLabel}: ${compatErr.message}`, 'danger');
          }
        }

        if (pS) {
          await saveTurn();
          return;
        }
      }

      // --- ENGINE 1: GOOGLE GENAI (Interactions API) ---
      if (currentEngine === 'interactions' && !usesCompatGateway && !usesExplabs) {
        try {
          // Sử dụng GoogleGenAI từ bundled version (qua Proxy trong globals.js)
          const ai = new GoogleGenAI({ apiKey: gKey });

          // Giữ .typing-bubble cho tới khi chunk đầu tiên về (tránh khung chat trống trơn lúc chờ)

          const genaiMessages = [];
          const dynamicSI = getDynamicSI(ragSnippet);
          if (DOM.toggleMemory?.checked && chatHistory.length > 0) {
            chatHistory.slice(-10).forEach(m => {
              const txt = stripThinkingForCopy(m.text);
              if (txt)
                genaiMessages.push({
                  role: m.role === 'model' ? 'model' : 'user',
                  parts: [{ text: txt }],
                });
            });
          }
          const hasImageFiles = base64Files.some(f =>
            String(f.mimeType || '').startsWith('image/')
          );
          const genaiUserContent = withImages => {
            const parts = /** @type {any[]} */ ([{ text: promptWithTime }]);
            if (withImages) {
              for (const f of base64Files) {
                if (String(f.mimeType || '').startsWith('image/') && f.data) {
                  parts.push({
                    inlineData: { mimeType: f.mimeType, data: f.data },
                  });
                }
              }
            }
            return parts;
          };
          let genaiWithImages = hasImageFiles;
          genaiMessages.push({ role: 'user', parts: genaiUserContent(genaiWithImages) });

          let interactionId = cs?.lastInteractionId || null;
          let genaiRes;
          let genaiWithImagesRetry = false;
          // Có thể hạ xuống 'low' khi model Gemini 3/4 từ chối 'minimal' (thinkLevel là const)
          let thinkLevelEff = thinkLevel;

          while (true) {
            try {
              genaiRes = await withGoogleTimeout(
                signal =>
                  ai.models.generateContentStream({
                    model: am,
                    contents: genaiMessages,
                    config: {
                      ...(!isFlashLite
                        ? {
                            thinkingConfig: /gemini-2\.5/i.test(am)
                              ? {
                                  thinkingBudget: thinkLevel === 'minimal' ? 0 : undefined,
                                  includeThoughts: true,
                                }
                              : { thinkingLevel: thinkLevelEff, includeThoughts: true },
                          }
                        : {}),
                      maxOutputTokens: 4096,
                      // getDynamicSI luôn trả về chuỗi không rỗng (có fallback) → luôn gửi kèm.
                      systemInstruction: { parts: [{ text: dynamicSI }] },
                      ...(interactionId ? { previousInteractionId: interactionId } : {}),
                      abortSignal: signal,
                    },
                  }),
                GOOGLE_ATTEMPT_TIMEOUT_MS,
                'Google không phản hồi'
              );
              break;
            } catch (err) {
              if (err.name === 'AbortError' || abortController.signal.aborted) throw err;
              const errMsg = err.message || '';
              if (genaiWithImages && isImageRejection(errMsg)) {
                genaiWithImages = false;
                genaiWithImagesRetry = true;
                genaiMessages[genaiMessages.length - 1].parts = genaiUserContent(false);
                notifyImagesUnsupported(modelLabelOf(am));
                continue;
              }
              if (interactionId && /previous[_\s]?interaction[_\s]?id/i.test(errMsg)) {
                interactionId = null;
                genaiMessages.pop();
                genaiMessages.push({ role: 'user', parts: genaiUserContent(genaiWithImages) });
                continue;
              }
              // Fallback for thinkingConfig 400 errors (Gemini 3/4 không nhận 'minimal')
              if (
                !isFlashLite &&
                thinkLevelEff !== 'low' &&
                !/gemini-2\.5/i.test(am) &&
                (errMsg.includes('thinking') ||
                  errMsg.includes('400') ||
                  errMsg.includes('INVALID_ARGUMENT'))
              ) {
                // Hạ thinkingLevel về 'low' - mức thấp nhất mọi model Gemini 3/4 đều nhận
                thinkLevelEff = 'low';
                genaiMessages.pop();
                genaiMessages.push({ role: 'user', parts: genaiUserContent(genaiWithImages) });

                genaiRes = null;
                continue;
              }
              recordProviderError(err);
              if (switchToFailoverModel(err.status || 0, errMsg, 'amber')) {
                continue;
              }
              lastErr = err;
              break;
            }
          }

          // Khai báo ở phạm vi này để khối xử lý stream và catch bên dưới dùng chung.
          let currentThinking = '';
          let currentContent = '';
          if (genaiRes) {
            let genaiDone = false;
            let chunkCount = 0;
            // Ép dùng async iterator protocol để đảm bảo streaming thực sự
            const iterator = genaiRes[Symbol.asyncIterator]
              ? genaiRes[Symbol.asyncIterator]()
              : genaiRes;
            while (true) {
              const { value: chunk, done } = await nextChunkWithTimeout(iterator);
              if (done || abortController.signal.aborted) break;
              chunkCount++;
              const { chunkThinking, chunkContent } = extractGenAIChunkParts(chunk);
              if (chunkThinking) currentThinking += chunkThinking;
              if (chunkContent) currentContent += chunkContent;
              if (chunkThinking || chunkContent) {
                recordTtftOnce();
                if (!pS) bD.querySelector('.typing-bubble')?.remove();
                finalResp = formatThinkingResponse(
                  currentThinking,
                  currentContent,
                  modelLabelOf(am)
                );
                renderer.push(finalResp);
                if ($('latency-val') && !pS)
                  $('latency-val').innerText = String(Math.round(performance.now() - startTime));
                pS = true;
              }
              if (chunk.interactionId) interactionId = chunk.interactionId;
              if (chunk.finishReason) streamFinishReason = chunk.finishReason;
            }
            if (chunkCount <= 1) {
              console.warn(
                '[Google GenAI] Stream chỉ trả về 1 chunk - có thể không streaming thực sự. Chunk count:',
                chunkCount
              );
            }
            genaiDone = true;

            if (interactionId) recordedIxId = interactionId;

            finalResp = formatFinalThinkingResponse(
              currentThinking,
              currentContent,
              modelLabelOf(am)
            );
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
          recordProviderError(genaiErr);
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
            if (!switchToFailoverModel(genaiErr.status || 0, genaiErr.message, 'amber')) {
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
        // Sử dụng GoogleGenAI từ bundled version (qua Proxy trong globals.js)
        const ai = new GoogleGenAI({ apiKey: gKey });

        // Giữ .typing-bubble cho tới khi chunk đầu tiên về (tránh khung chat trống trơn lúc chờ)

        const genaiMessages = [];
        const dynamicSI = getDynamicSI(ragSnippet);
        if (DOM.toggleMemory?.checked && chatHistory.length > 0) {
          chatHistory.slice(-10).forEach(m => {
            const txt = stripThinkingForCopy(m.text);
            if (txt)
              genaiMessages.push({
                role: m.role === 'model' ? 'model' : 'user',
                parts: [{ text: txt }],
              });
          });
        }
        const genaiUserContent = withImages => {
          const parts = /** @type {any[]} */ ([{ text: promptWithTime }]);
          if (withImages) {
            for (const f of base64Files) {
              if (String(f.mimeType || '').startsWith('image/') && f.data) {
                parts.push({
                  inlineData: { mimeType: f.mimeType, data: f.data },
                });
              }
            }
          }
          return parts;
        };
        let genaiWithImages = hasImageFiles;
        genaiMessages.push({ role: 'user', parts: genaiUserContent(genaiWithImages) });

        let stream;
        let thinkLevelEff2 = thinkLevel;
        while (true) {
          try {
            stream = await withGoogleTimeout(
              signal =>
                ai.models.generateContentStream({
                  model: am,
                  contents: genaiMessages,
                  config: {
                    ...(!isFlashLite
                      ? {
                          thinkingConfig: /gemini-2\.5/i.test(am)
                            ? {
                                thinkingBudget: thinkLevel === 'minimal' ? 0 : undefined,
                                includeThoughts: true,
                              }
                            : { thinkingLevel: thinkLevelEff2, includeThoughts: true },
                        }
                      : {}),
                    maxOutputTokens: 4096,
                    // getDynamicSI luôn trả về chuỗi không rỗng (có fallback) → luôn gửi kèm.
                    systemInstruction: { parts: [{ text: dynamicSI }] },
                    abortSignal: signal,
                  },
                }),
              GOOGLE_ATTEMPT_TIMEOUT_MS,
              'Google không phản hồi'
            );
            break;
          } catch (err) {
            if (err.name === 'AbortError' || abortController.signal.aborted) throw err;
            const errMsg = err.message || '';
            if (genaiWithImages && isImageRejection(errMsg)) {
              genaiWithImages = false;
              genaiMessages[genaiMessages.length - 1].parts = genaiUserContent(false);
              notifyImagesUnsupported(modelLabelOf(am));
              continue;
            }
            // Fallback for thinkingConfig 400 errors (Gemini 3/4 không nhận 'minimal')
            if (
              !isFlashLite &&
              thinkLevelEff2 !== 'low' &&
              !/gemini-2\.5/i.test(am) &&
              (errMsg.includes('thinking') ||
                errMsg.includes('400') ||
                errMsg.includes('INVALID_ARGUMENT'))
            ) {
              // Hạ thinkingLevel về 'low' - mức thấp nhất mọi model Gemini 3/4 đều nhận
              thinkLevelEff2 = 'low';
              genaiMessages.pop();
              genaiMessages.push({ role: 'user', parts: genaiUserContent(genaiWithImages) });
              stream = null;
              continue;
            }
            recordProviderError(err);
            if (switchToFailoverModel(err.status || 0, errMsg, 'sky')) {
              continue;
            }
            lastErr = err;
            break;
          }
        }

        // Khai báo ngoài `if (stream)` để catch phía dưới còn dùng được khi stream lỗi giữa chừng.
        let currentThinking = '';
        let currentContent = '';
        if (stream) {
          const streamIterator = stream[Symbol.asyncIterator]
            ? stream[Symbol.asyncIterator]()
            : stream;
          while (true) {
            const { value: chunk, done: streamDone } = await nextChunkWithTimeout(streamIterator);
            if (streamDone || abortController.signal.aborted) break;
            const { chunkThinking, chunkContent } = extractGenAIChunkParts(chunk);
            if (chunkThinking) currentThinking += chunkThinking;
            if (chunkContent) currentContent += chunkContent;
            if (chunkThinking || chunkContent) {
              recordTtftOnce();
              if (!pS) bD.querySelector('.typing-bubble')?.remove();
              finalResp = formatThinkingResponse(currentThinking, currentContent, modelLabelOf(am));
              renderer.push(finalResp);
              if ($('latency-val') && !pS)
                $('latency-val').innerText = String(Math.round(performance.now() - startTime));
              pS = true;
            }
            if (chunk.finishReason) streamFinishReason = chunk.finishReason;
          }

          finalResp = formatFinalThinkingResponse(
            currentThinking,
            currentContent,
            modelLabelOf(am)
          );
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
        recordProviderError(genaiErr);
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
    } catch (outerErr) {
      if (outerErr?.name === 'AbortError' || abortController?.signal?.aborted) throw outerErr;
      console.error('[send-pipeline] outer error:', outerErr);
      bD?.remove();
      showToast(`Lỗi: ${outerErr?.message || outerErr}`, 'danger');
    } finally {
      const wasAborted = abortController?.signal?.aborted;
      bD?.querySelector('.typing-bubble')?.remove();
      if (
        bD &&
        !bD.isConnected &&
        window.JarvisMessageGrouping &&
        typeof window.JarvisMessageGrouping.refreshAdjacent === 'function' &&
        DOM.chat
      ) {
        try {
          const remaining = DOM.chat.querySelectorAll('.message-container');
          if (remaining.length)
            window.JarvisMessageGrouping.refreshAdjacent(remaining[remaining.length - 1]);
        } catch (_) {}
      }
      isProcessing = false;
      abortController = null;
      window.jarvisComposerSetSending?.(false);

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
  // Ctrl+Enter, click nút Gửi trên island, hoặc DOM.sendBtn.click() từ module
  // legacy đều kết thúc ở đây (click thật trên nút island cũng dispatch event này).
  window.addEventListener('jarvis:composer-send', onComposerSend);
  // Bridge trạng thái nút cho island (phase 2): "Đang gửi" -> đỏ "Dừng 🛑".
  const composerSetSending = sending => {
    if (window.JarvisUI?.setComposerSending) {
      window.JarvisUI.setComposerSending(sending);
      return;
    }
    const btn = DOM.sendBtn;
    if (!btn) return;
    if (sending) {
      btn.innerHTML = `<span>Dừng</span> 🛑`;
      btn.style.background = 'var(--danger)';
    } else {
      btn.innerHTML = `<span>Gửi</span> <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
      btn.style.background = 'var(--primary)';
    }
  };
  window.jarvisComposerSetSending = composerSetSending;
};
if (document.readyState === 'loading')
  document.addEventListener('DOMContentLoaded', __initSendPipeline);
else __initSendPipeline();

document.addEventListener('click', e => {
  const ragBadge = e.target.closest('[data-action="rag-show-retrieved-details"]');
  if (ragBadge) {
    const payload = ragBadge.dataset.payload || '';
    if (window.JarvisRAG && typeof window.JarvisRAG.showRetrievedDetails === 'function')
      window.JarvisRAG.showRetrievedDetails(payload);
    return;
  }
  const continueBtn = e.target.closest('[data-action="continue-msg"]');
  if (continueBtn) {
    if (typeof window.continueMsg === 'function') window.continueMsg();
    return;
  }
  const copyBtn = e.target.closest('[data-action="copy-msg"]');
  if (copyBtn) {
    if (typeof window.copy === 'function') window.copy(copyBtn);
    return;
  }
  const pinBtn = e.target.closest('[data-action="toggle-pin-msg"]');
  if (pinBtn) {
    const idx = Number(pinBtn.dataset.idx);
    if (typeof window.togglePinMsg === 'function') window.togglePinMsg(idx);
    return;
  }
  const forkBtn = e.target.closest('[data-action="fork-session"]');
  if (forkBtn) {
    const idx = Number(forkBtn.dataset.idx);
    if (typeof window.forkSessionAt === 'function') window.forkSessionAt(idx);
    return;
  }
  const speakBtn = e.target.closest('[data-action="toggle-speak-msg"]');
  if (speakBtn) {
    const idx = Number(speakBtn.dataset.idx);
    if (typeof window.toggleSpeakMsg === 'function') window.toggleSpeakMsg(speakBtn, idx);
    return;
  }
  const studioBtn = e.target.closest('[data-action="open-msg-tts-studio"]');
  if (studioBtn) {
    const idx = Number(studioBtn.dataset.idx);
    if (typeof window.openMsgInTTSStudio === 'function') window.openMsgInTTSStudio(studioBtn, idx);
    return;
  }
  const retryBtn = e.target.closest('[data-action="retry-msg"]');
  if (retryBtn) {
    const idx = Number(retryBtn.dataset.idx);
    if (typeof window.retryMsg === 'function') window.retryMsg(idx);
    return;
  }
  const delBtn = e.target.closest('[data-action="delete-msg"]');
  if (delBtn) {
    const idx = Number(delBtn.dataset.idx);
    if (typeof window.deleteMsg === 'function') window.deleteMsg(idx);
  }
});
