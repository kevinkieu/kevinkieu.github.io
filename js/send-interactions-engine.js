// Interactions API engine (ES Module)
// Nạp sau send-pipeline.js. Export runInteractionsEngine() để pipeline gọi.
// Giữ nguyên tuyệt đối hành vi ENGINE 1 từ send-pipeline.js.

// NOTE: window.* is owned by globals.js.

/**
 * Chạy ENGINE 1: Google GenAI (Interactions API) với previousInteractionId chaining.
 * @param {{
 *   currentEngine: string,
 *   usesCompatGateway: boolean,
 *   usesExplabs: boolean,
 *   gKey: string,
 *   am: string,
 *   base64Files: Array<{mimeType: string, data: string}>,
 *   promptWithTime: string,
 *   cs: any,
 *   thinkLevel: string,
 *   isFlashLite: boolean,
 *   abortController: AbortController,
 *   renderer: any,
 *   bD: HTMLElement,
 *   modelLabelOf: (id: string) => string,
 *   notifyImagesUnsupported: (label: string) => void,
 *   recordTtftOnce: () => void,
 *   recordProviderError: (err: any) => void,
 *   switchToFailoverModel: (status: number, msg: string, tone: string) => boolean,
 *   formatThinkingResponse: (thinking: string, content: string, label: string) => string,
 *   formatFinalThinkingResponse: (thinking: string, content: string, label: string) => string,
 *   nextChunkWithTimeout: (iter: any) => Promise<{value: any, done: boolean}>,
 *   extractGenAIChunkParts: (chunk: any) => {chunkThinking: string, chunkContent: string},
 *   withGoogleTimeout: <T>(fn: (signal: AbortSignal) => Promise<T>, ms: number, fallback: string) => Promise<T>,
 *   GOOGLE_ATTEMPT_TIMEOUT_MS: number,
 *   getDynamicSI: (ragSnippet?: string) => string,
 *   stripThinkingForCopy: (text: string) => string,
 *   isImageRejection: (msg: string) => boolean,
 *   chatHistory: Array<any>,
 *   DOM: any,
 *   startTime: number,
 *   performance: {now: () => number},
 * }} opts
 * @returns {Promise<{finalResp: string, pS: boolean, recordedIxId: string|null, streamFinishReason: string|null, lastErr: any|null}>}
 */
export const runInteractionsEngine = async opts => {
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
    startTime,
    performance,
  } = opts;

  let finalResp = '';
  let pS = false;
  let recordedIxId = null;
  let streamFinishReason = null;
  let lastErr = null;

  // --- ENGINE 1: GOOGLE GENAI (Interactions API) ---
  if (currentEngine === 'interactions' && !usesCompatGateway && !usesExplabs) {
    // Khai báo currentThinking/currentContent ngay đầu try (trước vòng lặp retry) để
    // catch bên dưới luôn truy cập được — tránh TDZ ReferenceError khi lỗi xảy ra
    // trước khi đến dòng khai báo cũ (bug "currentContent is not defined").
    let currentThinking = '';
    let currentContent = '';
    try {
      // Sử dụng GoogleGenAI từ bundled version (qua Proxy trong globals.js)
      const ai = new GoogleGenAI({ apiKey: gKey });

      // Giữ .typing-bubble cho tới khi chunk đầu tiên về (tránh khung chat trống trơn lúc chờ)

      const genaiMessages = [];
      const dynamicSI = getDynamicSI();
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
      const hasImageFiles = base64Files.some(f => String(f.mimeType || '').startsWith('image/'));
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
            finalResp = formatThinkingResponse(currentThinking, currentContent, modelLabelOf(am));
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
        if (!switchToFailoverModel(genaiErr.status || 0, genaiErr.message, 'amber')) {
          bD.remove();
          // Lưu ý: không gọi showToast ở đây - pipeline xử lý
        }
      }
    }
  }

  return { finalResp, pS, recordedIxId, streamFinishReason, lastErr };
};
