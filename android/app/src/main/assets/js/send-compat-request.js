// OpenAI-compatible gateway request builder, proxy fallback, retry loop & error parser.
// Extracted from js/send-pipeline.js (lines 603–876). Behavior-preserving.
// build-web: LAZY. Android mirror: identical exports.

/**
 * Thực thi HTTP request cho ENGINE 0B (OpenRouter/NVIDIA/Cohere/dynamic):
 * dựng header + body (bỏ tham số không hỗ trợ, reasoning / NVIDIA chat_template_kwargs),
 * chọn danh sách endpoint dự phòng (proxy NVIDIA/Kilo), chạy vòng thử lại (từ chối ảnh,
 * gỡ tham số 422/reasoning, xoay key tự động, backoff lỗi tạm thời), và chuẩn hoá lỗi HTTP.
 * Trả về `Response` hợp lệ (`compatRes.ok === true`) hoặc ném `Error` khi thất bại.
 *
 * @param {{
 *   prov: any,
 *   am: string,
 *   mOpts: any,
 *   thk: string,
 *   compatMessages: Array<any>,
 *   compatKey: string,
 *   compatLabel: string,
 *   compatHasImages: boolean,
 *   dropCompatImages: () => boolean,
 *   abortController: AbortController,
 *   getKeyIndexNum: () => number,
 *   setKeyIndexNum: (next: number) => void,
 *   setCompatUrl: (url: string) => void,
 *   setCompatRes: (res: any) => void,
 *   recordProviderError: (err: any) => void,
 *   notifyImagesUnsupported: (label: string) => void,
 *   isImageRejection: (msg: string) => boolean,
 *   buildReasoningPayload: (mOpts: any, thk: string) => any,
 *   buildNvidiaThinking: (mOpts: any, thk: string) => any,
 *   formatUpstreamError: (raw: any, status: any) => string,
 *   ls: Storage,
 *   $: (id: string) => HTMLElement | null,
 *   showToast: (text: string, tone: string) => any,
 * }} ctx
 * @returns {Promise<Response>}
 */
export async function executeCompatRequest(ctx) {
  const {
    prov,
    am,
    mOpts,
    thk,
    compatMessages,
    compatLabel,
    dropCompatImages,
    abortController,
    getKeyIndexNum,
    setKeyIndexNum,
    setCompatUrl,
    setCompatRes,
    recordProviderError,
    notifyImagesUnsupported,
    isImageRejection,
    buildReasoningPayload,
    buildNvidiaThinking,
    formatUpstreamError,
    ls,
    $,
    showToast,
  } = ctx;

  let compatKey = ctx.compatKey;
  let compatHasImages = ctx.compatHasImages;
  let compatBase = '';
  let compatUrl = '';
  let compatRes = null;
  let compatErrText = '';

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
  setCompatUrl(compatUrl);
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
    compatFallbackBases.push('https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/kilo/v1');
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
  setCompatRes(null);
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
      window['find' + prov.id.charAt(0).toUpperCase() + prov.id.slice(1) + 'SlotIndexForKey'];
    if (typeof findSlotFn === 'function') return findSlotFn(key);
    return getKeyIndexNum();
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
    setCompatRes(compatRes);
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
        const failedSlot = getKeyIndexNum();
        compatKey = nextKey;
        compatHeaders.Authorization = 'Bearer ' + compatKey;
        const nextKeyIndex = compatSlotOf(compatKey);
        setKeyIndexNum(nextKeyIndex);
        // Đẩy con trỏ xoay tua qua key vừa dùng để lượt sau không lặp lại key này
        if (prov.keyIndexVar)
          /** @type {any} */ (window)[prov.keyIndexVar] =
            (compatPool.indexOf(compatKey) + 1) % compatPool.length;
        showToast(
          `⚠️ ${prov.keyLabel} Key #${failedSlot} lỗi (HTTP ${compatRes.status}), đang xoay sang Key #${nextKeyIndex}...`,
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
        parsedErr?.error?.metadata?.provider_name || parsedErr?.metadata?.provider_name || '';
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

  return compatRes;
}
