// OpenAI-compatible gateway transport (headers/body, proxy failover, retry/key
// rotation, JSON/SSE streaming, and error/failover handling).
// Extracted from js/send-pipeline.js (lines 581-984). Behavior-preserving.
// build-web: LAZY. Android mirror: identical exports.

import { extractCompatDelta } from './stream-chunk-parsers.js';
import { executeCompatRequest } from './send-compat-request.js';

/**
 * Chạy HTTP/SSE transport cho ENGINE 0B (OpenRouter/NVIDIA/Cohere/dynamic).
 * Giữ nguyên ranh giới try/catch và thứ tự cập nhật state (`keyIndexNum` qua
 * setter sống để không ghi đè key do `switchToFailoverModel` chọn).
 */
export async function runCompatTransport(ctx) {
  const {
    prov,
    am,
    mOpts,
    thk,
    compatLabel,
    compatMessages,
    hasImageFiles,
    dropCompatImages,
    abortController,
    bD,
    renderer,
    startTime,
    getKeyIndexNum,
    setKeyIndexNum,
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
    showToast,
    ls,
    $,
    performance,
    setTimeout,
  } = ctx;

  let finalResp = ctx.finalResp;
  let pS = ctx.pS;
  let lastErr = ctx.lastErr;

  let compatThinking = '';
  let compatContent = '';
  // Khai báo ngoài try để catch (compatErr) truy cập được (TDZ/ReferenceError:
  // "compatRes is not defined" trước đây khi catch chạy trước khi let khai báo xong).
  let compatUrl = '';
  let compatRes = null;

  try {
    compatRes = await executeCompatRequest({
      prov,
      am,
      mOpts,
      thk,
      compatMessages,
      compatKey: ctx.compatKey,
      compatLabel,
      compatHasImages: hasImageFiles,
      dropCompatImages,
      abortController,
      getKeyIndexNum,
      setKeyIndexNum,
      setCompatUrl: url => {
        compatUrl = url;
      },
      setCompatRes: res => {
        compatRes = res;
      },
      recordProviderError,
      notifyImagesUnsupported,
      isImageRejection,
      buildReasoningPayload,
      buildNvidiaThinking,
      formatUpstreamError,
      ls,
      $,
      showToast,
    });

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
                $('latency-val').innerText = String(Math.round(performance.now() - startTime));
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
      const networkLike = /failed to fetch|networkerror|load failed/i.test(compatErr.message || '');
      if (prov.id === 'nvidia' && networkLike) {
        return {
          finalResp,
          pS,
          lastErr,
          returned: true,
          returnValue: showToast(
            `Lỗi NVIDIA: không kết nối được proxy (${compatErr.message}). Kiểm tra mạng hoặc NVIDIA Proxy URL trong Cài đặt.`,
            'danger'
          ),
        };
      }
      if (networkLike) {
        // In luôn endpoint để biết base URL của provider đang trỏ đâu (Kilo trên APK
        // hay gặp "Failed to fetch" khi Base URL trỏ thẳng gateway chặn CORS).
        return {
          finalResp,
          pS,
          lastErr,
          returned: true,
          returnValue: showToast(
            `Lỗi ${prov.keyLabel}: không kết nối được ${compatUrl} (${compatErr.message}). Kiểm tra Base URL của provider trong Cài đặt.`,
            'danger'
          ),
        };
      }
      return {
        finalResp,
        pS,
        lastErr,
        returned: true,
        returnValue: showToast(`Lỗi ${prov.keyLabel}: ${compatErr.message}`, 'danger'),
      };
    }
  }

  return { finalResp, pS, lastErr, returned: false, returnValue: undefined };
}
