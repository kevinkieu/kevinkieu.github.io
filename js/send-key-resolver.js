// Key/model resolution helpers for the send pipeline.
// Extracted from js/send-pipeline.js (lines 151-380). Behavior-preserving.
// build-web: LAZY. Android mirror: identical exports.

/**
 * Nhãn hiển thị của model (provider modelLabel hoặc text option trong DOM).
 */
export function getModelLabel(id, getModelProvider) {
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
}

// Chỉ bắt lỗi "model không nhận ảnh" (không bắt lỗi ảnh hỏng/quá lớn/mất mạng)
export function isImageRejection(msg) {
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
}

export function notifyImagesUnsupported(label) {
  showToast(
    `⚠️ ${label} does not process images (không xử lý ảnh) — đã gửi lại không kèm ảnh.`,
    'warning'
  );
  console.warn('[Ảnh] Provider từ chối ảnh:', label);
}

/**
 * Chọn API key cho lượt gửi (Google slot/session, gateway OpenAI-compatible,
 * Explabs) và lấy khóa Google phụ trợ cho auto-name/RAG. Trả `{ ok: false, result }`
 * khi thiếu key để pipeline dừng giống hệt hành vi cũ.
 */
export async function resolveSendKeys({ am, cs, currentEngine, bD, getModelProvider }) {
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
      return {
        ok: false,
        result: showToast(
          'Vui lòng nhập API Key cho provider ' +
            (compatNow.label || compatNow.id) +
            ' trong Cài đặt (⚙️)!',
          'danger'
        ),
      };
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
      return {
        ok: false,
        result: showToast('Vui lòng nhập Experiential Labs API Key trong Cài đặt (⚙️)!', 'danger'),
      };
    }
    if (typeof window.recordExplabsRequest === 'function')
      window.recordExplabsRequest(keyIndexNum, am);
  } else {
    if (!gKey)
      return {
        ok: false,
        result: showToast('Cần ít nhất 1 Google API Key trong Cài đặt!', 'danger'),
      };
  }

  // Khóa Google dùng cho các tác vụ phụ trợ (Flash Lite): auto-name, RAG learn,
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

  return { ok: true, gKey, keyIndexNum, auxGoogleKey, usesExplabs, providerId, usesCompatGateway };
}
