// Google backend engine (Interactions API + GenAI fallback)
// Extracted from send-pipeline.js (lines 1428–1638). Behavior-preserving.
// Module-loader + build-web: LAZY. Android mirror: identical exports.

/**
 * @param {object} ctx
 * @param {string} ctx.currentEngine
 * @param {boolean} ctx.usesCompatGateway
 * @param {boolean} ctx.usesExplabs
 * @param {string} ctx.gKey
 * @param {string} ctx.am
 * @param {Array} ctx.base64Files
 * @param {string} ctx.promptWithTime
 * @param {object} ctx.cs
 * @param {string} ctx.thinkLevel
 * @param {boolean} ctx.isFlashLite
 * @param {AbortController} ctx.abortController
 * @param {object} ctx.renderer
 * @param {HTMLElement} ctx.bD
 * @param {Function} ctx.modelLabelOf
 * @param {Function} ctx.notifyImagesUnsupported
 * @param {Function} ctx.recordTtftOnce
 * @param {Function} ctx.recordProviderError
 * @param {Function} ctx.switchToFailoverModel
 * @param {Function} ctx.formatThinkingResponse
 * @param {Function} ctx.formatFinalThinkingResponse
 * @param {Function} ctx.nextChunkWithTimeout
 * @param {Function} ctx.extractGenAIChunkParts
 * @param {Function} ctx.withGoogleTimeout
 * @param {number} ctx.GOOGLE_ATTEMPT_TIMEOUT_MS
 * @param {Function} ctx.getDynamicSI
 * @param {Function} ctx.stripThinkingForCopy
 * @param {Function} ctx.isImageRejection
 * @param {Array} ctx.chatHistory
 * @param {object} ctx.DOM
 * @param {boolean} ctx.hasImageFiles
 * @param {number} ctx.startTime
 * @param {string} ctx.ragSnippet
 * @param {Function} ctx.runInteractionsEngine
 * @param {Function|object} ctx.GoogleGenAI
 * @param {Function} ctx.$
 * @param {object} ctx.performance
 */
export async function runGoogleBackend(ctx) {
  const {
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
  } = ctx;

  let finalResp = '';
  let pS = false;
  let recordedIxId = null;
  let streamFinishReason = null;
  let lastErr = null;

  // --- ENGINE 1: GOOGLE GENAI (Interactions API) ---
  const ixResult = await runInteractionsEngine({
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
    startTime,
    performance,
  });
  finalResp = ixResult.finalResp;
  pS = ixResult.pS;
  recordedIxId = ixResult.recordedIxId;
  streamFinishReason = ixResult.streamFinishReason;
  lastErr = ixResult.lastErr;

  if (pS) {
    return { finalResp, pS, recordedIxId, streamFinishReason, lastErr };
  }

  // --- ENGINE 2: GOOGLE GENAI (Stream GenerateContent - fallback) ---
  // Khai báo currentThinking/currentContent ngay đầu try (trước vòng lặp retry) để
  // catch bên dưới luôn truy cập được — tránh TDZ ReferenceError khi lỗi xảy ra
  // trước khi đến dòng khai báo cũ (bug "currentContent is not defined").
  let currentThinking = '';
  let currentContent = '';
  try {
    const ai = new GoogleGenAI({ apiKey: gKey });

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
      /** @type {Array<{text?: string; inlineData?: {mimeType: string; data: string}}>} */
      const parts = [{ text: promptWithTime }];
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
        if (
          !isFlashLite &&
          thinkLevelEff2 !== 'low' &&
          !/gemini-2\.5/i.test(am) &&
          (errMsg.includes('thinking') ||
            errMsg.includes('400') ||
            errMsg.includes('INVALID_ARGUMENT'))
        ) {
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

    if (stream) {
      const streamIterator = stream[Symbol.asyncIterator] ? stream[Symbol.asyncIterator]() : stream;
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

      finalResp = formatFinalThinkingResponse(currentThinking, currentContent, modelLabelOf(am));
      if (!currentContent.trim() && currentThinking.trim()) {
        currentContent = currentThinking.trim();
        currentThinking = '';
        finalResp = formatFinalThinkingResponse(currentThinking, currentContent, modelLabelOf(am));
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
      finalResp = formatFinalThinkingResponse(currentThinking, currentContent, modelLabelOf(am));
      await renderer.flush(finalResp);
    } else {
      bD.remove();
      return {
        finalResp: '',
        pS: false,
        recordedIxId: null,
        streamFinishReason: null,
        lastErr: genaiErr,
        removed: true,
      };
    }
  }

  if (pS) {
    return { finalResp, pS, recordedIxId, streamFinishReason, lastErr };
  }

  if (lastErr) {
    return {
      finalResp: '',
      pS: false,
      recordedIxId: null,
      streamFinishReason: null,
      lastErr,
      removed: true,
    };
  }

  return { finalResp, pS, recordedIxId, streamFinishReason, lastErr };
}
