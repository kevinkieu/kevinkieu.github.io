// Engine 0B: OpenAI-compatible gateway (OpenRouter / NVIDIA / Cohere / dynamic providers)
// Extracted from js/send-pipeline.js (Wave C round 8). Behavior-preserving.
// build-web: LAZY. Android mirror: identical exports.

/**
 * Runs Engine 0B when the active model resolves to an OpenAI-compatible provider.
 * Keeps images always attached; if the provider rejects images, dropCompatImages()
 * strips image_url parts for the retry inside runCompatTransport.
 *
 * @param {object} ctx
 * @returns {Promise<{ handled: boolean, finalResp: string, pS: boolean, lastErr: any, returned: boolean, returnValue: any }>}
 */
export async function runCompatEngine(ctx) {
  const {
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
    getModelProvider,
    getKeyIndexNum,
    setKeyIndexNum,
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
  } = ctx;

  let { finalResp, pS, lastErr } = ctx;

  const compatProviderId = getModelProvider(am);
  const prov = window.COMPAT_PROVIDERS?.[compatProviderId];
  if (!prov) {
    return { handled: false, finalResp, pS, lastErr, returned: false, returnValue: undefined };
  }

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
      setKeyIndexNum(
        typeof window.findOpenRouterSlotIndexForKey === 'function'
          ? window.findOpenRouterSlotIndexForKey(compatKey)
          : orIdx + 1
      );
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
            setKeyIndexNum(i);
            break;
          }
        }
      }
    }
  }
  if (!compatKey) {
    bD.remove();
    return {
      handled: true,
      finalResp,
      pS,
      lastErr,
      returned: true,
      returnValue: showToast(
        `Vui lòng nhập ${prov.keyLabel} API Key trong Cài đặt (⚙️)!`,
        'danger'
      ),
    };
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
      mOpts && Array.isArray(mOpts.inputModalities) ? mOpts.inputModalities : ['text', 'image'];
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
  const compatResult = await runCompatTransport({
    prov,
    am,
    mOpts,
    thk,
    compatKey,
    compatLabel,
    compatMessages,
    hasImageFiles,
    dropCompatImages,
    abortController,
    bD,
    renderer,
    startTime,
    finalResp,
    pS,
    lastErr,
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
  });
  return {
    handled: true,
    finalResp: compatResult.finalResp,
    pS: compatResult.pS,
    lastErr: compatResult.lastErr,
    returned: compatResult.returned,
    returnValue: compatResult.returnValue,
  };
}
