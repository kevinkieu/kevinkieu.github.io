// Jarvis AI — ENGINE 0: Experiential Labs Gateway (extracted module)
// Xuất: export async function runExplabsEngine({ ...deps })
// Trả về: { finalResp, pS, saved } — saved = true nếu đã gọi saveTurn

import { extractCompatDelta } from './stream-chunk-parsers.js';

/**
 * @param {{
 *   usesExplabs: boolean,
 *   usesCompatGateway: boolean,
 *   gKey: string,
 *   am: string,
 *   base64Files: Array<{ mimeType: string, data: string }>,
 *   promptWithTime: string,
 *   cs: any,
 *   auxGoogleKey: string,
 *   citationSources: Array<any>,
 *   ragMatches: Array<any>,
 *   turnCitations: Array<any> | null,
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
 *   nextChunkWithTimeout: (iterator: any) => Promise<{ value: any, done: boolean }>,
 *   extractGenAIChunkParts: (chunk: any) => { chunkThinking: string, chunkContent: string },
 *   withGoogleTimeout: (fn: any, ms: number, msg: string) => Promise<any>,
 *   GOOGLE_ATTEMPT_TIMEOUT_MS: number,
 *   getDynamicSI: (ragSnippet: string) => string,
 *   stripThinkingForCopy: (text: string) => string,
 *   isImageRejection: (msg: string) => boolean,
 *   chatHistory: Array<any>,
 *   DOM: any,
 *   hasImageFiles: boolean,
 *   startTime: number,
 *   performance: Performance,
 *   saveTurn: () => Promise<void>,
 *   showToast: (text: string, tone: string) => void,
 *   getKeyBadgeHtml: (keyIndex: number, model: string) => string,
 *   escapeHtml: (text: string) => string,
 *   generateFollowUpSuggestions: (userText: string, botText: string, bubble: HTMLElement) => void,
 *   tryAutoNameSession: (session: any, userText: string, botText: string, auxKey: string) => void,
 *   condenseSessionMemory: (session: any) => void,
 *   scheduleAutoSync: (delayMs: number) => void,
 *   ls: Storage,
 *   deobfuscateKey: (enc: string) => string,
 *   $: (id: string) => HTMLElement | null,
 *   resolveCompatProvider: (modelId: string) => { provider: { id: string } } | null,
 *   COMPAT_PROVIDERS: any,
 *   EXPLABS_MODELS: Array<string>,
 *   requestIdleCallback?: any,
 *   setTimeout?: any,
 * }} deps
 * @returns {Promise<{ finalResp: string, pS: boolean, saved: boolean }>}
 */
export async function runExplabsEngine(deps) {
  const {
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
    saveTurn,
    showToast,
    getKeyBadgeHtml,
    escapeHtml,
    generateFollowUpSuggestions,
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
  } = deps;

  let finalResp = '',
    pS = false,
    saved = false;

  // --- ENGINE 0: EXPERIENTIAL LABS GATEWAY ---
  const isExplabsModel = usesExplabs;
  if (isExplabsModel) {
    let expKey = gKey;
    if (!expKey) {
      expKey = (ls.getItem('explabs_api_key') || '').trim();
      if (expKey.startsWith('JVENC_') || expKey.startsWith('ENC_')) expKey = deobfuscateKey(expKey);
    }
    if (!expKey) {
      bD.remove();
      showToast('Vui lòng nhập Experiential Labs API Key trong Cài đặt (⚙️)!', 'danger');
      return { finalResp, pS, saved };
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
            state: promptWithTime,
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
        finalResp = `*(⚠️ Lỗi Experiential Labs [Clef]: ${clefErr.message})*`;
        await renderer.flush(finalResp);
        pS = true;
      }
    } else {
      // Conversational Models (gpt-6-luna, deepseek-v4.1-flash) on /v1/chat/completions (SSE Stream)
      try {
        const expMessages = [];
        const dynamicSI = getDynamicSI('');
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
                const { deltaThinking, deltaText } = extractCompatDelta(parsed.choices?.[0]?.delta);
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
                  finalResp = formatThinkingResponse(currentThinking, currentContent, expModelName);
                  renderer.push(finalResp);
                  if ($('latency-val') && !pS)
                    $('latency-val').innerText = String(Math.round(performance.now() - startTime));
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
          finalResp = formatFinalThinkingResponse(currentThinking, currentContent, expModelName);
        }
        await renderer.flush(finalResp);
        pS = true;
      } catch (expErr) {
        if (expErr.name === 'AbortError' || abortController.signal.aborted) throw expErr;
        recordProviderError(expErr);
        if (pS) {
          finalResp += `\n\n*(⚠️ Quá trình stream bị ngắt: ${expErr.message})*`;
          await renderer.flush(finalResp);
        } else {
          // Quá tải/mất mạng: thử model dự phòng thay vì bỏ lượt (rơi xuống ENGINE 2).
          if (!switchToFailoverModel(0, expErr.message, 'amber')) {
            bD.remove();
            return { finalResp, pS, saved };
          }
        }
      }

      if (pS) {
        await saveTurn();
        saved = true;
        return { finalResp, pS, saved };
      }
    }
  }

  return { finalResp, pS, saved };
}
