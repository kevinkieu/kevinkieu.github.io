// Phase 5 send pipeline (ES Module)
// Nạp sau app.js (DOM đã sẵn sàng). Export initSendPipeline() để index.html gọi.

import { state } from './state.js';
// Phase 3 (nối agent vào chat thật): /agent <mục tiêu> + Agent mode toggle.
import { runTurn as runAgentTurn, formatStepsHtml } from './agent/agent-chat.js';

// NOTE: window.* is owned by globals.js (loaded first). Do not redefine it here,
// otherwise state splits from globals.js ("split-brain"). state.* accesses window.*
// via accessors, so both stay in sync.

// Original send pipeline logic (unchanged, uses window.* which now maps to state)
import { extractGenAIChunkParts } from './stream-chunk-parsers.js';
import { createSendTurnResilience } from './send-turn-resilience.js';
import { enrichTurnContext } from './send-context-enricher.js';
import { runInteractionsEngine } from './send-interactions-engine.js';
import { runExplabsEngine } from './send-explabs-engine.js';
import { runGoogleBackend } from './send-google-backend.js';
import {
  getModelLabel,
  isImageRejection,
  notifyImagesUnsupported,
  resolveSendKeys,
} from './send-key-resolver.js';
import { createSaveTurn, runAgentChatTurn } from './send-turn-finalizer.js';
import { runCompatTransport } from './send-compat-transport.js';
import { runCompatEngine } from './send-compat-engine.js';

const __initSendPipeline = () => {
  // Chống double init: nếu module vô tình được nạp/đánh giá 2 lần, không đăng ký
  // listener 'jarvis:composer-send' lần thứ hai (gây mỗi tin nhắn bị gửi/vẽ 2 lần).
  if (window.__jarvisSendPipelineInitialized) return;
  window.__jarvisSendPipelineInitialized = true;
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
  const handleComposerSend = async () => {
    // bên dưới đã gọi bD?.remove() trước khi khối let ở cuối handler chạy -> TDZ.
    let bD;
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
    const modelLabelOf = id => getModelLabel(id, getModelProvider);

    // Chọn API key (Google/compat gateway/Explabs) + khóa Google phụ trợ:
    // tách sang js/send-key-resolver.js (pure move, giữ nguyên hành vi).
    const keyRes = await resolveSendKeys({ am, cs, currentEngine, bD, getModelProvider });
    if (!keyRes.ok) return keyRes.result;
    let gKey = keyRes.gKey;
    let keyIndexNum = keyRes.keyIndexNum;
    const { usesExplabs, providerId, usesCompatGateway, auxGoogleKey } = keyRes;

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
    let forceStreamEngine = false;
    const {
      recordTtftOnce,
      recordProviderError,
      switchToFailoverModel,
      withGoogleTimeout,
      nextChunkWithTimeout,
      GOOGLE_ATTEMPT_TIMEOUT_MS,
    } = createSendTurnResilience({
      getModel: () => am,
      getModelProvider: id => getModelProvider(id),
      initialModel: am,
      initialTtftStart: startTime,
      setModel: next => {
        am = next;
        effectiveModel = next;
      },
      setGoogleKey: key => {
        gKey = key;
        keyIndexNum = findSlotIndexForKey(gKey);
      },
      setForceStreamEngine: value => {
        forceStreamEngine = value;
      },
      getAbortController: () => abortController,
      getBubble: () => bD,
      getSession: () => cs,
      getApiKeys: () => apiKeys,
      getGoogleKey: () => gKey,
      getSessionApiKey: (sess, strict) => getSessionApiKey(sess, strict),
      modelLabelOf: id => modelLabelOf(id),
      showToast: (text, tone) => showToast(text, tone),
    });

    // Lưu lượt trả lời (history + phiên, badge/action, auto-name/summary/learn,
    // auto-sync) tách sang js/send-turn-finalizer.js; giữ nguyên hành vi cũ.
    const saveTurn = createSaveTurn({
      get am() {
        return am;
      },
      get finalResp() {
        return finalResp;
      },
      get bD() {
        return bD;
      },
      get botTime() {
        return botTime;
      },
      get recordedIxId() {
        return recordedIxId;
      },
      get keyIndexNum() {
        return keyIndexNum;
      },
      get effectiveModel() {
        return effectiveModel;
      },
      get turnCitations() {
        return turnCitations;
      },
      get fP() {
        return fP;
      },
      get cs() {
        return cs;
      },
      get ragMatches() {
        return ragMatches;
      },
      get streamFinishReason() {
        return streamFinishReason;
      },
      get lastErr() {
        return lastErr;
      },
      get pS() {
        return pS;
      },
      get auxGoogleKey() {
        return auxGoogleKey;
      },
    });
    // Agent turn (Phase 3): runAgentChatTurn đã tách sang js/send-turn-finalizer.js.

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

      const enriched = await enrichTurnContext({
        fnP,
        fP,
        msg,
        bD,
        cs,
        auxGoogleKey,
        citationSources,
        ragMatches,
        turnCitations,
        abortSignal: abortController.signal,
      });
      fnP = enriched.fnP;
      ragMatches = enriched.ragMatches;
      turnCitations = enriched.turnCitations;
      const ragSnippet = enriched.ragSnippet;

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

      // --- ENGINE 0: EXPERIENTIAL LABS GATEWAY (extracted module) ---
      const expResult = await runExplabsEngine({
        usesExplabs,
        usesCompatGateway,
        gKey,
        am,
        base64Files,
        promptWithTime,
        cs,
        auxGoogleKey,
        citationSources,
        ragMatches,
        turnCitations,
        abortController,
        renderer,
        bD,
        modelLabelOf,
        notifyImagesUnsupported,
        recordTtftOnce,
        recordProviderError,
        switchToFailoverModel,
        formatThinkingResponse,
        formatFinalThinkingResponse,
        nextChunkWithTimeout,
        extractGenAIChunkParts,
        withGoogleTimeout,
        GOOGLE_ATTEMPT_TIMEOUT_MS,
        getDynamicSI,
        stripThinkingForCopy,
        isImageRejection,
        chatHistory,
        DOM,
        hasImageFiles,
        startTime,
        performance,
        saveTurn,
        showToast,
        getKeyBadgeHtml,
        escapeHtml,
        tryAutoNameSession,
        condenseSessionMemory,
        scheduleAutoSync,
        ls,
        deobfuscateKey,
        $,
        resolveCompatProvider,
        COMPAT_PROVIDERS,
        EXPLABS_MODELS,
        requestIdleCallback,
        setTimeout,
      });
      finalResp = expResult.finalResp;
      pS = expResult.pS;
      if (expResult.saved) return;
      // --- ENGINE 0B: GATEWAY OpenAI-COMPATIBLE (extracted to js/send-compat-engine.js) ---
      const compatEngineResult = await runCompatEngine({
        am,
        gKey,
        base64Files,
        promptWithTime,
        ragSnippet,
        thk,
        hasImageFiles,
        abortController,
        bD,
        renderer,
        startTime,
        finalResp,
        pS,
        lastErr,
        getModelProvider,
        getKeyIndexNum: () => keyIndexNum,
        setKeyIndexNum: next => {
          keyIndexNum = next;
        },
        runCompatTransport,
        buildReasoningPayload,
        buildNvidiaThinking,
        formatUpstreamError,
        recordProviderError,
        recordTtftOnce,
        isImageRejection,
        notifyImagesUnsupported,
        switchToFailoverModel,
        formatThinkingResponse,
        formatFinalThinkingResponse,
        getDynamicSI,
        stripThinkingForCopy,
        chatHistory,
        DOM,
        deobfuscateKey,
        showToast,
        ls,
        $,
        performance,
        setTimeout,
      });
      if (compatEngineResult.handled) {
        finalResp = compatEngineResult.finalResp;
        pS = compatEngineResult.pS;
        lastErr = compatEngineResult.lastErr;
        if (compatEngineResult.returned) return compatEngineResult.returnValue;
        if (pS) {
          await saveTurn();
          return;
        }
      }

      // --- GOOGLE BACKEND (Interactions + GenAI fallback) ---
      const backendResult = await runGoogleBackend({
        currentEngine,
        usesCompatGateway,
        usesExplabs,
        gKey,
        am,
        base64Files,
        promptWithTime,
        cs,
        thinkLevel,
        isFlashLite,
        abortController,
        renderer,
        bD,
        modelLabelOf,
        notifyImagesUnsupported,
        recordTtftOnce,
        recordProviderError,
        switchToFailoverModel,
        formatThinkingResponse,
        formatFinalThinkingResponse,
        nextChunkWithTimeout,
        extractGenAIChunkParts,
        withGoogleTimeout,
        GOOGLE_ATTEMPT_TIMEOUT_MS,
        getDynamicSI,
        stripThinkingForCopy,
        isImageRejection,
        chatHistory,
        DOM,
        hasImageFiles,
        startTime,
        ragSnippet,
        runInteractionsEngine,
        GoogleGenAI,
        $,
        performance,
      });
      finalResp = backendResult.finalResp;
      pS = backendResult.pS;
      recordedIxId = backendResult.recordedIxId;
      streamFinishReason = backendResult.streamFinishReason;
      lastErr = backendResult.lastErr;
      if (backendResult.removed) {
        return showToast(`Lỗi: ${lastErr?.message || 'Google backend failed'}`, 'danger');
      }
      if (pS) {
        await saveTurn();
        return;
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
  // Cổng đồng bộ chống gửi trùng: nếu 2 event 'jarvis:composer-send' tới cùng lúc
  // trước khi ensureGoogleGenAI() hoàn tất, chỉ lượt đầu được chạy; lượt sau bị bỏ
  // qua thay vì tạo thêm 1 cặp user+assistant thứ hai (bug nhân đôi tin nhắn).
  let __composerSendStarting = false;
  const onComposerSend = async () => {
    if (isProcessing) return abortController?.abort();
    if (__composerSendStarting) return;
    __composerSendStarting = true;
    try {
      return await handleComposerSend();
    } finally {
      __composerSendStarting = false;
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

const onPipelineDocClick = e => {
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
};
if (!window.__jarvisSendPipelineClickBound) {
  window.__jarvisSendPipelineClickBound = true;
  document.addEventListener('click', onPipelineDocClick);
}
