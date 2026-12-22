// Extracted from js/send-pipeline.js — per-turn failover, timeout & observability helpers.
// Pure move, zero behavior change. Nạp theo nhu cầu: import từ send-pipeline.js.

/**
 * Tạo bộ helper failover / timeout / observability cho một lượt gửi.
 * State nội bộ (ttftStart, ttftRecorded, failoverState) sống theo factory này,
 * còn state của lượt (model, gKey, keyIndexNum, forceStreamEngine, abortController, bD, cs)
 * được đọc/ghi qua callback để giữ đúng hành vi cũ trong send-pipeline.js.
 */
export function createSendTurnResilience({
  getModel,
  getModelProvider,
  initialModel,
  initialTtftStart,
  setModel,
  setGoogleKey,
  setForceStreamEngine,
  getAbortController,
  getBubble,
  getSession,
  getApiKeys,
  getGoogleKey,
  getSessionApiKey,
  modelLabelOf,
  showToast,
}) {
  const providerOfModel = id => {
    try {
      const p = getModelProvider(id);
      return p || 'google';
    } catch (_) {
      return 'google';
    }
  };

  let ttftStart = initialTtftStart;
  let ttftRecorded = false;
  const triedGoogleKeys = new Set([getGoogleKey?.()].filter(Boolean));

  const recordTtftOnce = () => {
    if (ttftRecorded) return;
    ttftRecorded = true;
    try {
      const model = getModel();
      window.JarvisObservability?.recordTtft?.(
        providerOfModel(model),
        model,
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
      const model = getModel();
      window.JarvisObservability?.recordError?.(code, providerOfModel(model), model);
    } catch (_) {}
  };

  // --- FAILOVER MODEL DỰ PHÒNG ---------------------------------------------
  // Provider hết quota / quá tải (429, 503) / không kết nối được thì tự chuyển
  // sang model kế tiếp (Gemini → Gemini Flash Lite, model gateway → Gemini Flash
  // Lite) thay vì bỏ cả lượt. Logic chuỗi/ngân sách nằm ở js/failover.js.
  // forceStreamEngine: khi đã đổi model thì bỏ qua Interactions API cho lượt này,
  // tránh gửi previous_interaction_id của model cũ sang model mới.
  const failoverState = window.JarvisFailover?.createState
    ? window.JarvisFailover.createState(initialModel)
    : { startedAt: Date.now(), budgetMs: 22000, tried: new Set([initialModel]) };

  // Badge nhỏ trên header tin nhắn khi app tự đổi model (dùng cho mọi nhánh gửi).
  const showTurnModelBadge = (model, tone, title) => {
    const tones = {
      amber: ['#f59e0b', 'rgba(245,158,11,.15)', 'rgba(245,158,11,.4)', '🔁'],
      sky: ['#38bdf8', 'rgba(56,189,248,.15)', 'rgba(56,189,248,.4)', '⚡'],
    };
    const [color, bg, border, icon] = tones[tone] || tones.amber;
    try {
      const header = getBubble()?.querySelector('.message-header');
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
    if (getAbortController()?.signal?.aborted) return false;
    const keyError =
      [403, 429].includes(Number(status)) ||
      /(?:invalid|not valid|expired|quota|resource_exhausted|free.?tier|api.?key)/i.test(
        String(message || '')
      );
    if (!keyError && !api.isFailoverable(status, message)) return false;
    if (keyError) {
      const apiKeys = getApiKeys();
      const currentKey = getGoogleKey?.() || '';
      if (currentKey) triedGoogleKeys.add(currentKey);
      const nextKey = apiKeys.find(key => key && key !== currentKey && !triedGoogleKeys.has(key));
      if (nextKey) {
        triedGoogleKeys.add(nextKey);
        setGoogleKey(nextKey);
        showToast(
          `🔑 Google key lỗi (${status || 'key/quota'}) — đang thử key khác với cùng model`,
          'warning'
        );
        return true;
      }
    }
    if (!api.withinBudget(failoverState)) {
      console.warn('[Failover] Hết ngân sách chờ, giữ nguyên model hiện tại.');
      return false;
    }
    const currentModel = getModel();
    const next = api.nextTarget(currentModel, failoverState.tried);
    if (!next) return false;
    // Chuyển sang Gemini chỉ khả thi khi còn key Google dùng được.
    const cs = getSession();
    const apiKeys = getApiKeys();
    const googleKey =
      (cs?.assignedApiKey && apiKeys.includes(cs.assignedApiKey) && cs.assignedApiKey) ||
      getSessionApiKey(cs, false) ||
      apiKeys[0] ||
      '';
    if (!googleKey) {
      console.warn('[Failover] Không có Google API Key để chuyển sang', next);
      return false;
    }
    const fromLabel = modelLabelOf(currentModel);
    try {
      window.JarvisObservability?.recordFailover?.(
        providerOfModel(currentModel),
        currentModel,
        providerOfModel(next),
        next,
        status
      );
    } catch (_) {}
    failoverState.tried.add(next);
    ttftStart = performance.now();
    setModel(next);
    setGoogleKey(googleKey);
    setForceStreamEngine(true);
    // Dựng lại nhãn chờ (các nhánh gateway/Explabs đã gỡ .typing-bubble của họ)
    const bubble = getBubble();
    const failoverHeader = bubble?.querySelector('.message-header');
    if (failoverHeader && !failoverHeader.querySelector('.typing-bubble')) {
      const tb = document.createElement('div');
      tb.className = 'typing-bubble';
      tb.innerHTML =
        '<span class="wait-label">⏳ Đang chờ Google…</span>' +
        '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
      failoverHeader.appendChild(tb);
    }
    const waitLabel = bubble?.querySelector('.wait-label');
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
    const abortController = getAbortController();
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
        () => reject(googleTimeoutError('Google ngừng gửi dữ liệu', GOOGLE_STREAM_IDLE_TIMEOUT_MS)),
        GOOGLE_STREAM_IDLE_TIMEOUT_MS
      );
    });
    return Promise.race([iterator.next(), guard]).finally(() => clearTimeout(timer));
  };

  return {
    recordTtftOnce,
    recordProviderError,
    showTurnModelBadge,
    switchToFailoverModel,
    withGoogleTimeout,
    nextChunkWithTimeout,
    GOOGLE_ATTEMPT_TIMEOUT_MS,
  };
}
