/* ==========================================================================
   Jarvis AI - Gemini Multimodal Live Voice Call & Video Streaming Module
   ========================================================================== */

// Tự túc khai báo helper: module này có thể chạy trước khi app.js gán window.$
const $ = id => document.getElementById(id);
const ls = window.ls || localStorage;

// --- GEMINI MULTIMODAL LIVE CALL ---
let liveWs = null,
  liveAudioCtx = null,
  liveMediaStream = null,
  livePlaybackState = { nextPlayTime: 0, activeSources: [] };
let liveMicSource = null,
  liveScriptProcessor = null,
  liveSilentGain = null;
let liveCamInterval = null,
  isLiveMicMuted = false,
  isLiveCamOn = false,
  isLiveSetupComplete = false;
let isLiveMiniBar = false;
// Lưu tùy chọn (miniBar, …) của lần gọi startLiveVoiceCall đầu tiên để truyền lại khi xoay key retry,
// tránh mất chế độ mini-bar (hands-free) và bật nhầm modal gọi đầy đủ.
let liveCallOptions = {};
let liveStage = 'chưa kết nối'; // chẩn đoán: kẹt ở bắt tay hay ở setup
let liveAttemptStartedAt = 0;
let liveCallHistory = []; // Lưu lại toàn bộ hội thoại Live để đưa vào Chat Text khi kết thúc
let liveSilenceTimer = null,
  liveSilenceInterval = null,
  liveFarewellDetected = false;
let liveFarewellTimer = null,
  liveSpeechRec = null,
  liveConnectTimeout = null;
let liveHandlingFailure = false,
  liveLastCloseCode = null,
  liveLastCloseReason = '';

// --- TRANSCRIPT/FAREWELL/SPEECH REC (Wave C): tách sang js/live-transcript.js,
// nạp trước file này qua js/module-loader.js. Dùng DI để giữ nguyên hành vi cũ.
const liveTranscript = window.JarvisLiveTranscript;
if (!liveTranscript) throw new Error('[live] thiếu js/live-transcript.js');
liveTranscript.configure({
  getSilenceTimer: () => liveSilenceTimer,
  setSilenceTimer: v => {
    liveSilenceTimer = v;
  },
  getSilenceInterval: () => liveSilenceInterval,
  setSilenceInterval: v => {
    liveSilenceInterval = v;
  },
  getFarewellDetected: () => liveFarewellDetected,
  setFarewellDetected: v => {
    liveFarewellDetected = v;
  },
  getFarewellTimer: () => liveFarewellTimer,
  setFarewellTimer: v => {
    liveFarewellTimer = v;
  },
  getSpeechRec: () => liveSpeechRec,
  setSpeechRec: v => {
    liveSpeechRec = v;
  },
  getCallHistory: () => liveCallHistory,
  getPlaybackState: () => livePlaybackState,
  getWs: () => liveWs,
  isMiniBar: () => isLiveMiniBar,
  getAppendFn: () => appendFn,
  endLiveCall: (...args) => endLiveCall(...args),
});
const {
  escapeHtml,
  resetLiveSilenceTimer,
  appendLiveUserText,
  appendLiveAiText,
  startLiveSpeechRec,
  stopLiveSpeechRec,
} = liveTranscript;

let appendFn = appendLiveUserText;

// --- AUDIO/MEDIA/CAMERA/BARGE-IN (Wave C vòng 2): tách sang js/live-audio.js,
// nạp trước file này qua js/module-loader.js. Dùng DI để giữ nguyên hành vi cũ.
const liveAudio = window.JarvisLiveAudio;
if (!liveAudio) throw new Error('[live] thiếu js/live-audio.js');
liveAudio.configure({
  getAudioCtx: () => liveAudioCtx,
  setAudioCtx: v => {
    liveAudioCtx = v;
  },
  getMediaStream: () => liveMediaStream,
  setMediaStream: v => {
    liveMediaStream = v;
  },
  getPlaybackState: () => livePlaybackState,
  setPlaybackState: v => {
    livePlaybackState = v;
  },
  getMicSource: () => liveMicSource,
  setMicSource: v => {
    liveMicSource = v;
  },
  getScriptProcessor: () => liveScriptProcessor,
  setScriptProcessor: v => {
    liveScriptProcessor = v;
  },
  getSilentGain: () => liveSilentGain,
  setSilentGain: v => {
    liveSilentGain = v;
  },
  getCamInterval: () => liveCamInterval,
  setCamInterval: v => {
    liveCamInterval = v;
  },
  isMicMuted: () => isLiveMicMuted,
  isCamOn: () => isLiveCamOn,
  setCamOn: v => {
    isLiveCamOn = v;
  },
  isSetupComplete: () => isLiveSetupComplete,
  getWs: () => liveWs,
  getFarewellDetected: () => liveFarewellDetected,
  getFarewellTimer: () => liveFarewellTimer,
  setSilenceTimer: v => {
    liveSilenceTimer = v;
  },
  setSilenceInterval: v => {
    liveSilenceInterval = v;
  },
  resetLiveSilenceTimer: () => resetLiveSilenceTimer(),
  getAppendFn: () => appendFn,
  setAppendFn: fn => {
    appendFn = fn;
  },
  endLiveCall: (...args) => endLiveCall(...args),
});
const {
  downsampleTo16kPCM,
  playPcm24k,
  stopLivePlayback,
  releaseLiveMedia,
  startLiveMicCapture,
  toggleLiveCamera,
  enableBargeIn,
} = liveAudio;

function bindLiveCallDialogEvents(modal) {
  if (!modal || modal.__jarvisDialogEventsBound) return;
  modal.__jarvisDialogEventsBound = true;
  modal.addEventListener('click', e => {
    if (e.target === modal && window.__jarvisTopModalDialog?.() === modal) endLiveCall();
  });
  modal.addEventListener('cancel', e => {
    e.preventDefault();
    if (window.__jarvisTopModalDialog?.() === modal) endLiveCall();
  });
}

function openLiveCallModal() {
  const modal = $('live-call-modal');
  if (!modal) return null;
  bindLiveCallDialogEvents(modal);
  modal.__jarvisCloseHandler = endLiveCall;
  window.__jarvisOpenModalDialog?.(modal);
  return modal;
}

function closeLiveCallModal() {
  const modal = $('live-call-modal');
  if (!modal) return false;
  if (modal.open && window.__jarvisTopModalDialog?.() !== modal) return false;
  return window.__jarvisCloseModalDialog?.(modal) || false;
}

async function endLiveCall(reasonNotice = '') {
  resetLiveSilenceTimer();
  if (liveFarewellTimer) {
    clearTimeout(liveFarewellTimer);
    liveFarewellTimer = null;
  }
  stopLiveSpeechRec();

  // Gỡ handler TRƯỚC khi đóng: nếu không, onclose đến sau khi cleanupLive()
  // đã đặt isLiveSetupComplete=false sẽ bị hiểu nhầm là lỗi tiền-setup,
  // xoay key và tự gọi lại sau khi người dùng đã cúp máy.
  if (liveWs) {
    try {
      liveWs.onopen = liveWs.onmessage = liveWs.onerror = liveWs.onclose = null;
      liveWs.close();
    } catch {}
    liveWs = null;
  }
  cleanupLive();
  const modal = $('live-call-modal');
  if (modal) window.__jarvisCloseModalDialog?.(modal);

  if (isLiveMiniBar) {
    const banner = $('hands-free-banner');
    if (banner) banner.style.display = 'none';
    $('btn-hands-free-voice')?.classList.remove('active');
    $('btn-toggle-hands-free-chip')?.classList.remove('active');
    const hfPrev = $('hf-transcript-preview');
    if (hfPrev) hfPrev.innerText = '';
  }

  // Chuyển toàn bộ hội thoại cuộc gọi Live vào khung chat chính
  if (liveCallHistory.length > 0) {
    const curSessions = window.sessions || sessions || [];
    const curActiveId = window.activeId || activeId;
    const cs = curSessions.find(x => x.id === curActiveId);
    const validItems = liveCallHistory.filter(
      item => !item._synced && item.text && item.text.trim().length > 0
    );
    if (validItems.length > 0) {
      const targetHistory = window.chatHistory || chatHistory;
      for (const item of validItems) {
        item._synced = true;
        targetHistory.push({
          role: item.role,
          text: item.text.trim(),
          time: item.time || (window.getNowTime24h ? window.getNowTime24h() : getNowTime24h()),
          isLiveCall: true,
        });
      }
      if (cs) {
        cs.his = targetHistory;
        if (typeof window.saveToDB === 'function') await window.saveToDB(cs);

        if (typeof window.renderSel === 'function') window.renderSel();
        else if (typeof renderSel === 'function') renderSel();
      }
      if (typeof window.reRenderHistory === 'function') {
        await window.reRenderHistory();
      } else if (typeof reRenderHistory === 'function') {
        await reRenderHistory();
      }
      if (window.DOM?.chat) window.DOM.chat.scrollTop = window.DOM.chat.scrollHeight;
      else if (DOM.chat) DOM.chat.scrollTop = DOM.chat.scrollHeight;
      showToast(reasonNotice || 'Đã lưu toàn bộ nội dung cuộc gọi vào hội thoại!', 'info');
    } else if (reasonNotice) {
      showToast(reasonNotice, 'info');
    }
    liveCallHistory = [];
  } else if (reasonNotice) {
    showToast(reasonNotice, 'info');
  }
}

function getLiveCallSI() {
  const cs = sessions.find(x => x.id === activeId),
    sSI = DOM.sysInst?.value.trim() || cs?.sys || '',
    g =
      DOM.globContext?.value.trim() ||
      ls.getItem('jarvis_global_context') ||
      ls.getItem('huanmu_global_context') ||
      '';
  const now = new Date(),
    days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const hh = String(now.getHours()).padStart(2, '0'),
    mm = String(now.getMinutes()).padStart(2, '0'),
    ss = String(now.getSeconds()).padStart(2, '0');

  const chosenSearchEngine =
    $('live-search-engine-select')?.value || ls.getItem('jarvis_live_search_engine') || 'tavily';
  const searchEngineName =
    chosenSearchEngine === 'serper' ? 'Google qua Serper API' : 'Tavily AI Search';

  // Get active persona config
  const persona =
    window.JarvisPersonaStore && typeof window.JarvisPersonaStore.getActive === 'function'
      ? window.JarvisPersonaStore.getActive()
      : {
          name: 'Jarvis AI',
          systemPrompt: 'Bạn là Jarvis AI thông minh, thân thiện và nhạy bén.',
          tone: '',
          timeRule: true,
          privacyRule: true,
          thinkingRule: true,
        };

  let si = `[VAI TRÒ & NGỮ CẢNH PHIÊN]:\n${DOM.toggleGlob?.checked !== false && g ? `--- TOÀN CỤC: ${g}\n\n` : ''}${sSI ? `--- RIÊNG: ${sSI}` : persona.systemPrompt}\n\n`;

  // Add persona card if enabled
  if (window.PersonaConfig && typeof window.PersonaConfig.buildCard === 'function') {
    const card = window.PersonaConfig.buildCard(
      {
        identity: persona.systemPrompt,
        tone: persona.tone,
        timeRule: persona.timeRule,
        privacyRule: persona.privacyRule,
        thinkingRule: persona.thinkingRule,
        autoInject: true,
      },
      { hasCustomSI: !!sSI }
    );
    if (card) si += card + '\n\n';
  }

  // Time rule from persona
  if (
    persona.timeRule !== false &&
    window.PersonaConfig &&
    typeof window.PersonaConfig.buildTimeRule === 'function'
  ) {
    si += window.PersonaConfig.buildTimeRule(now) + '\n\n';
  }

  si += `[QUY TẮC ĐÀM THOẠI & TRA CỨU WEB (${searchEngineName.toUpperCase()})]:\n- BẠN ĐƯỢC TRANG BỊ CÔNG CỤ 'search_web' (chạy bằng ${searchEngineName}) VÀ 'read_url'.\n- BẮT BUỘC: Khi người dùng yêu cầu tìm kiếm, tra cứu bất kỳ thông tin nào về tin tức mới, sự kiện, giá cả, thời tiết, kết quả bóng đá, hoặc dữ liệu thực tế, bạn PHẢI GỌI CÔNG CỤ 'search_web' ngay lập tức mà không được từ chối.\n- Sau khi công cụ trả về kết quả, hãy tổng hợp ngắn gọn, súc tích 1-2 câu tự nhiên bằng tiếng Việt như người thật đang đàm thoại.\n- KHI NGƯỜI DÙNG NÓI LỜI CHÀO TẠM BIỆT (như "tạm biệt", "hẹn gặp lại", "bye", "kết thúc", "cúp máy"): Hãy đáp lại bằng một lời chào ngắn gọn và thân thiện (ví dụ: "Tạm biệt bạn, hẹn gặp lại!") rồi dừng nói.`;

  // Privacy rule from persona
  if (
    persona.privacyRule !== false &&
    window.PersonaConfig &&
    typeof window.PersonaConfig.buildPrivacyRule === 'function'
  ) {
    si += '\n\n' + window.PersonaConfig.buildPrivacyRule();
  }

  // Thinking rule from persona
  if (
    persona.thinkingRule !== false &&
    window.PersonaConfig &&
    typeof window.PersonaConfig.buildThinkingRule === 'function'
  ) {
    si += '\n\n' + window.PersonaConfig.buildThinkingRule();
  }

  if ($('live-toggle-context')?.checked && chatHistory.length) {
    si +=
      `\n\n[LỊCH SỬ 10 TIN TRƯỚC]:\n` +
      chatHistory
        .slice(-10)
        .map(
          m =>
            `${m.role === 'model' ? 'AI' : 'Bạn'}: ${m.text.replace(/<[^>]+>/g, '').replace(/```[\s\S]*?```/g, '[code]')}`
        )
        .join('\n');
  }
  si +=
    '\n\n[GIỌNG NÓI]: Luôn nói tiếng Việt giọng miền Nam (TP.HCM), phát âm và dùng từ miền Nam trong mọi câu trả lời.';
  return si;
}

function getLiveApiKey(forceAuto) {
  let sel = $('live-key-select')?.value || 'auto';
  if (forceAuto) sel = 'auto';
  if (sel !== 'auto') {
    const idx = parseInt(sel);
    let k = (
      ls.getItem(`jarvis_api_${idx + 1}`) ||
      ls.getItem(`huanmu_api_${idx + 1}`) ||
      ls.getItem(`javiss_api_${idx + 1}`) ||
      ''
    ).trim();
    if (k) {
      if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
        if (typeof deobfuscateKey === 'function') k = deobfuscateKey(k);
        else if (typeof window.deobfuscateKey === 'function') k = window.deobfuscateKey(k);
      }
      return { key: k, index: idx };
    }
  }
  if (apiKeys.length) {
    let k = apiKeys[liveKeyIndex % apiKeys.length];
    if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
      if (typeof deobfuscateKey === 'function') k = deobfuscateKey(k);
      else if (typeof window.deobfuscateKey === 'function') k = window.deobfuscateKey(k);
    }
    return { key: k, index: liveKeyIndex % apiKeys.length };
  }
  return { key: '', index: -1 };
}

function cleanupLive() {
  isLiveSetupComplete = false;
  liveFarewellDetected = false;
  resetLiveSilenceTimer();
  if (liveConnectTimeout) {
    clearTimeout(liveConnectTimeout);
    liveConnectTimeout = null;
  }
  if (liveFarewellTimer) {
    clearTimeout(liveFarewellTimer);
    liveFarewellTimer = null;
  }
  stopLiveSpeechRec();

  stopLivePlayback();

  // Đóng WebSocket cleanly
  if (liveWs) {
    try {
      liveWs.onopen = liveWs.onmessage = liveWs.onerror = liveWs.onclose = null;
      if (liveWs.readyState === WebSocket.OPEN || liveWs.readyState === WebSocket.CONNECTING) {
        liveWs.close();
      }
    } catch {}
    liveWs = null;
  }

  releaseLiveMedia();

  isLiveCamOn = isLiveMicMuted = false;
  if ($('btn-live-mic-toggle')) {
    $('btn-live-mic-toggle').className = 'live-control-btn active';
    $('btn-live-mic-toggle').innerHTML = '🎙️';
  }
  if ($('btn-live-cam-toggle')) $('btn-live-cam-toggle').className = 'live-control-btn';

  if (isLiveMiniBar) {
    const banner = $('hands-free-banner');
    if (banner) banner.style.display = 'none';
    $('btn-hands-free-voice')?.classList.remove('active');
    $('btn-toggle-hands-free-chip')?.classList.remove('active');
    const hfPrev = $('hf-transcript-preview');
    if (hfPrev) hfPrev.innerText = '';
  }
  isLiveMiniBar = false;
}

function handleLivePreSetupFailure(code, reason) {
  if (isLiveSetupComplete) return;
  if (liveHandlingFailure) return;
  liveHandlingFailure = true;
  const closeCode = typeof code === 'number' ? code : parseInt(code, 10) || 1006;
  const closeReason = String(reason || '').trim();
  console.warn('[Live] Pre-setup failure:', closeCode, closeReason);
  liveLastCloseCode = closeCode;
  liveLastCloseReason = closeReason;
  if (liveConnectTimeout) {
    clearTimeout(liveConnectTimeout);
    liveConnectTimeout = null;
  }
  // Đóng socket im lặng (không kích hoạt onclose lần nữa)
  if (liveWs) {
    try {
      liveWs.onopen = liveWs.onmessage = liveWs.onerror = liveWs.onclose = null;
      if (liveWs.readyState === WebSocket.OPEN || liveWs.readyState === WebSocket.CONNECTING) {
        liveWs.close();
      }
    } catch {}
    liveWs = null;
  }
  cleanupLive();

  liveRetryCount = (Number(liveRetryCount) || 0) + 1;
  const maxRetries = Math.min(3, Array.isArray(apiKeys) && apiKeys.length > 0 ? apiKeys.length : 1);
  const stEl = $('live-call-status');
  const trEl = $('live-transcript');
  const orbEl = $('live-orb');

  // Trên trình duyệt (không có cầu nối gốc Android), Google chặn kết nối Live
  // ở bước bắt tay (1006) hoặc từ chối cấp thẻ tạm — đổi key không giải quyết
  // được. Báo rõ ngay thay vì xoay key rồi báo mã lỗi khó hiểu.
  const hasNativeBridge = !!(window.JarvisNativeWs && window.JarvisNativeWs.connect);
  if (!hasNativeBridge && (closeCode === 1006 || liveStage.includes('thẻ tạm'))) {
    liveHandlingFailure = false;
    if (stEl) stEl.innerText = 'Live chỉ chạy trong app Android';
    if (trEl)
      trEl.innerHTML =
        '<span>Google chặn kết nối Gọi Live từ trình duyệt (mã 1006 ở bước bắt tay), dù key và chat chữ vẫn bình thường. Hãy mở <b>app Jarvis AI trên Android</b> để gọi Live.</span>';
    if (orbEl) orbEl.className = 'live-orb';
    if (isLiveMiniBar) {
      const hfStatus = $('hf-status-text');
      if (hfStatus)
        hfStatus.innerHTML =
          '<span style="color:#ef4444;font-weight:600;">❌ Live chỉ chạy trong app Android</span>';
    }
    cleanupLive();
    return;
  }

  if (Array.isArray(apiKeys) && apiKeys.length > 0 && liveRetryCount < maxRetries) {
    const prevIdx = liveKeyIndex;
    liveKeyIndex = (liveKeyIndex + 1) % apiKeys.length;
    if (stEl) stEl.innerText = `Đang kết nối [Key ${liveKeyIndex + 1}]...`;
    if (trEl)
      trEl.innerHTML = `<span style="color:#f59e0b;">Key ${prevIdx + 1} thất bại (Mã ${closeCode}${closeReason ? ' - ' + closeReason : ''}) ➔ chuyển sang Key ${liveKeyIndex + 1}...</span>`;
    if (isLiveMiniBar) {
      const hfStatus = $('hf-status-text');
      if (hfStatus)
        hfStatus.innerHTML = `<span style="color:#f59e0b;font-weight:600;">⚡ Đang kết nối Live [Key ${liveKeyIndex + 1}]...</span>`;
    }
    liveHandlingFailure = false;
    setTimeout(() => {
      startLiveVoiceCall(liveCallOptions);
    }, 500);
    return;
  }

  // Hết retry: báo lỗi cuối cùng kèm mã/reason thật
  liveHandlingFailure = false;
  if (stEl) stEl.innerText = 'Lỗi kết nối';
  if (trEl)
    trEl.innerHTML = `<span>Không kết nối được Live (model ${$('live-model-select')?.value || 'models/gemini-4-live'}) sau ${liveRetryCount} key. Lần cuối: mã ${closeCode}${closeReason ? ' - ' + closeReason : ''}. Kẹt ở bước: ${liveStage} (sau ${Math.round((Date.now() - liveAttemptStartedAt) / 100) / 10} giây). Kiểm tra model, key có quyền Live, quota.</span>`;
  if (orbEl) orbEl.className = 'live-orb';
  if (isLiveMiniBar) {
    const hfStatus = $('hf-status-text');
    if (hfStatus)
      hfStatus.innerHTML =
        '<span style="color:#ef4444;font-weight:600;">❌ Live: Không kết nối được máy chủ</span>';
  }
  cleanupLive();
}

async function startLiveVoiceCall(options = {}) {
  liveCallOptions = { ...options };
  liveStage = 'đang bắt tay WebSocket';
  liveAttemptStartedAt = Date.now();
  isLiveMiniBar = !!(options && options.miniBar);
  const { key, index } = getLiveApiKey(liveRetryCount > 0);
  if (!key) return showToast('Cần ít nhất 1 Google API Key trong Cài đặt!', 'danger');

  const m = $('live-call-modal'),
    st = $('live-call-status'),
    tr = $('live-transcript'),
    orb = $('live-orb');
  if (isLiveMiniBar) {
    if (m) window.__jarvisCloseModalDialog?.(m);
    const banner = $('hands-free-banner');
    if (banner) banner.style.display = 'flex';
    $('btn-hands-free-voice')?.classList.add('active');
    $('btn-toggle-hands-free-chip')?.classList.add('active');
    const hfStatus = $('hf-status-text');
    if (hfStatus)
      hfStatus.innerHTML = `<span style="color:#10b981;font-weight:600;">⚡ Đang kết nối Live [Key ${index + 1}]...</span>`;
    const hfPrev = $('hf-transcript-preview');
    if (hfPrev) hfPrev.innerText = '';
  } else {
    if (m) openLiveCallModal();
  }
  st.innerText = `Đang kết nối [Key ${index + 1}]...`;
  tr.innerHTML = '<i>Đang mở micro & kết nối máy chủ Jarvis Live...</i>';
  orb.className = 'live-orb listening';
  livePlaybackState = { nextPlayTime: 0, activeSources: [] };
  isLiveSetupComplete = false;
  liveFarewellDetected = false;
  resetLiveSilenceTimer();
  if (liveFarewellTimer) {
    clearTimeout(liveFarewellTimer);
    liveFarewellTimer = null;
  }

  // Timeout toàn cục: nếu sau 15s chưa nhận setupComplete → báo lỗi rõ ràng thay vì treo "Đang kết nối" mãi
  if (liveConnectTimeout) clearTimeout(liveConnectTimeout);
  liveConnectTimeout = setTimeout(() => {
    if (isLiveSetupComplete) return;
    console.warn('[Live] Connection timeout after 15s');
    handleLivePreSetupFailure(408, 'timeout 15s (máy chủ không phản hồi setupComplete)');
  }, 15000);

  try {
    console.log('[Live] Xin quyền micro & khởi tạo AudioContext...');
    liveAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (liveAudioCtx.state === 'suspended') await liveAudioCtx.resume();
    const actualSampleRate = liveAudioCtx.sampleRate;

    // Mở micro và chuẩn bị địa chỉ kết nối song song (trên Android địa chỉ có
    // ngay, không phải chờ xin thẻ tạm như trình duyệt).
    const micPromise = navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
        channelCount: 1,
      },
    });
    liveStage = 'đang xin thẻ tạm Live';
    const urlPromise = window.geminiLiveConnectUrl(key);
    let liveUrl;
    try {
      [liveMediaStream, liveUrl] = await Promise.all([micPromise, urlPromise]);
    } catch (prepErr) {
      if (prepErr && typeof prepErr.status === 'number') {
        console.error('[Live] Xin thẻ tạm thất bại:', prepErr);
        handleLivePreSetupFailure(
          prepErr.status,
          'Xin thẻ tạm Live thất bại: ' + (prepErr?.message || prepErr)
        );
        return;
      }
      throw prepErr;
    }
    console.log('[Live] Microphone granted, mở WebSocket...');
    liveStage = 'đang bắt tay WebSocket';
    liveWs = window.createLiveWebSocket(liveUrl);
    liveWs.onerror = ev => {
      console.error('[Live] WebSocket error:', ev);
      if (!isLiveSetupComplete) {
        // onerror của trình duyệt không mang mã/lý do; onclose ngay sau đó mới
        // có mã đóng + reason thật từ máy chủ. Chờ onclose xử lý trước để
        // không che mất bằng chứng bằng mã 1006 tự chế. Nếu 2,5 giây không có
        // onclose thì mới báo lỗi mạng 1006.
        const wsAtError = liveWs;
        setTimeout(() => {
          if (!isLiveSetupComplete && liveWs === wsAtError && !liveHandlingFailure) {
            handleLivePreSetupFailure(1006, 'WebSocket error (lỗi mạng/kết nối)');
          }
        }, 2500);
      }
    };

    liveWs.onopen = () => {
      const selectedLiveModel = $('live-model-select')?.value || 'models/gemini-4-live';
      const voice = $('live-voice-select')?.value || 'Charon';
      const isGemini4Live = selectedLiveModel === 'models/gemini-4-live';

      const setupMsg = {
        setup: {
          model: selectedLiveModel,
          generationConfig: {
            responseModalities: ['AUDIO'],
            ...(isGemini4Live
              ? {
                  thinkingConfig: { thinkingLevel: 'MINIMAL' },
                }
              : {}),
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: voice },
              },
            },
          },
          tools: [
            {
              functionDeclarations: [
                {
                  name: 'search_web',
                  description:
                    'Tìm kiếm dữ liệu thời gian thực trên Internet bằng Tavily AI khi người dùng yêu cầu tìm kiếm, tra cứu tin tức, sự kiện hoặc câu hỏi thực tế.',
                  parameters: {
                    type: 'OBJECT',
                    properties: {
                      query: {
                        type: 'STRING',
                        description: 'Từ khóa hoặc câu truy vấn cần tìm kiếm trên Internet',
                      },
                    },
                    required: ['query'],
                  },
                },
                {
                  name: 'read_url',
                  description: 'Đọc và bóc tách nội dung chi tiết từ một đường link URL cụ thể.',
                  parameters: {
                    type: 'OBJECT',
                    properties: {
                      url: { type: 'STRING', description: 'Địa chỉ liên kết URL' },
                    },
                    required: ['url'],
                  },
                },
              ],
            },
          ],
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: { parts: [{ text: getLiveCallSI() }] },
        },
      };

      liveWs.send(JSON.stringify(setupMsg));
      liveStage = 'đã gửi setup, chờ setupComplete';

      startLiveMicCapture(actualSampleRate);
    };

    liveWs.onmessage = async e => {
      try {
        const msg = JSON.parse(e.data instanceof Blob ? await e.data.text() : e.data);

        if (msg.error) {
          console.error('[Live] Server error:', msg.error);
          const errMsg = msg.error?.message || msg.error?.status || JSON.stringify(msg.error);
          if (!isLiveSetupComplete) {
            handleLivePreSetupFailure(msg.error?.code || 1008, errMsg);
            return;
          }
          if (liveConnectTimeout) {
            clearTimeout(liveConnectTimeout);
            liveConnectTimeout = null;
          }
          if (liveWs) {
            try {
              liveWs.onclose = null;
              liveWs.close();
            } catch {}
          }
          st.innerText = 'Lỗi kết nối';
          tr.innerHTML = `<span>Máy chủ Live trả về lỗi: ${escapeHtml(String(errMsg))}</span>`;
          cleanupLive();
          return;
        }

        if (msg.setupComplete || msg.serverContent?.setupComplete) {
          isLiveSetupComplete = true;
          liveRetryCount = 0;
          liveHandlingFailure = false;
          if (liveConnectTimeout) {
            clearTimeout(liveConnectTimeout);
            liveConnectTimeout = null;
          }
          if (isLiveMiniBar) {
            const hfStatus = $('hf-status-text');
            if (hfStatus)
              hfStatus.innerHTML =
                '<span style="color:#10b981;font-weight:600;">🟢 Live: Đang lắng nghe... (Hãy nói)</span>';
          }
          st.innerText = `🟢 Đã kết nối Jarvis Live 3.8`;
          tr.innerHTML = '<i>Hãy nói chuyện bình thường hoặc yêu cầu tìm kiếm...</i>';
          startLiveSpeechRec();
          return;
        }

        if (msg.toolCall?.functionCalls?.length) {
          for (const call of msg.toolCall.functionCalls) {
            let searchOutput = '';
            if (call.name === 'search_web') {
              const q = call.args?.query || '';
              const chosenEngine =
                $('live-search-engine-select')?.value ||
                ls.getItem('jarvis_live_search_engine') ||
                'tavily';
              const engineLabel = chosenEngine === 'serper' ? 'Serper Google' : 'Tavily Search';
              tr.innerHTML = `<span style="color:#38bdf8;">⚡ <b>Jarvis AI:</b> Đang dùng ${engineLabel} tìm: "<em>${escapeHtml(q)}</em>"...</span>`;
              if (isLiveMiniBar) {
                const hfStatus = $('hf-status-text');
                if (hfStatus)
                  hfStatus.innerHTML = `<span style="color:#38bdf8;font-weight:600;">⚡ Đang tìm web: "<em>${escapeHtml(q.slice(0, 18))}...</em>"</span>`;
              }
              searchOutput = await executeLiveSearch(q, chosenEngine);
            } else if (call.name === 'read_url') {
              const u = call.args?.url || '';
              tr.innerHTML = `<span style="color:#38bdf8;">🌐 <b>Jarvis AI:</b> Đang đọc link: "<em>${escapeHtml(u.substring(0, 25))}...</em>"</span>`;
              if (isLiveMiniBar) {
                const hfStatus = $('hf-status-text');
                if (hfStatus)
                  hfStatus.innerHTML = `<span style="color:#38bdf8;font-weight:600;">🌐 Đang đọc link: "<em>${escapeHtml(u.substring(0, 20))}...</em>"</span>`;
              }
              try {
                const ext = await extractWebPageContent(u);
                searchOutput = ext.content.substring(0, 10000);
              } catch {
                searchOutput = await executeLiveSearch(u);
              }
            }

            liveWs?.send(
              JSON.stringify({
                toolResponse: {
                  functionResponses: [
                    {
                      id: call.id,
                      name: call.name,
                      response: { result: searchOutput || 'Không tìm thấy dữ liệu liên quan.' },
                    },
                  ],
                },
              })
            );
          }
        }

        const sc = msg.serverContent;
        if (sc) {
          if (sc.interrupted) {
            livePlaybackState.activeSources.forEach(s => {
              try {
                s.stop();
              } catch {}
            });
            livePlaybackState = { nextPlayTime: liveAudioCtx?.currentTime || 0, activeSources: [] };
            if (orb) orb.className = 'live-orb listening';
          }

          // Nhận dạng giọng nói người dùng (cả inputTranscription và inputAudioTranscription)
          const userTxt =
            sc.inputTranscription?.text ||
            sc.input_transcription?.text ||
            sc.inputAudioTranscription?.text ||
            sc.input_audio_transcription?.text ||
            sc.interimInputTranscription?.text ||
            sc.interim_input_transcription?.text ||
            sc.interimTranscript;
          if (userTxt) {
            appendFn(userTxt);
          }

          // Audio & Text parts từ model
          for (const p of sc.modelTurn?.parts || sc.model_turn?.parts || []) {
            if (p.inlineData?.data || p.inline_data?.data)
              playPcm24k(
                p.inlineData?.data || p.inline_data?.data,
                liveAudioCtx,
                livePlaybackState
              );
            if (p.text) appendLiveAiText(p.text);
          }

          // Nhận dạng câu nói AI (cả outputTranscription và outputAudioTranscription)
          const aiTxt =
            sc.outputTranscription?.text ||
            sc.output_transcription?.text ||
            sc.outputAudioTranscription?.text ||
            sc.output_audio_transcription?.text;
          if (aiTxt) {
            appendLiveAiText(aiTxt);
          }

          // Hoàn tất lượt model (turnComplete)
          if (sc.turnComplete) {
            if (isLiveMiniBar) {
              const hfStatus = $('hf-status-text');
              if (hfStatus)
                hfStatus.innerHTML =
                  '<span style="color:#10b981;font-weight:600;">🟢 Live: Đang lắng nghe... (Hãy nói)</span>';

              // Tự động đẩy tin nhắn vừa hoàn tất vào giao diện chat ngay lập tức
              try {
                const curSessions = window.sessions || sessions || [];
                const curActiveId = window.activeId || activeId;
                const cs = curSessions.find(x => x.id === curActiveId);
                const targetHistory = window.chatHistory || chatHistory || [];
                let hasNew = false;
                for (const item of liveCallHistory) {
                  if (!item._synced && item.text && item.text.trim()) {
                    item._synced = true;
                    targetHistory.push({
                      role: item.role,
                      text: item.text.trim(),
                      time:
                        item.time ||
                        (window.getNowTime24h ? window.getNowTime24h() : getNowTime24h()),
                      isLiveCall: true,
                    });
                    hasNew = true;
                  }
                }
                if (hasNew) {
                  if (cs) {
                    cs.his = targetHistory;
                    if (typeof window.saveToDB === 'function') window.saveToDB(cs);
                  }
                  if (typeof window.reRenderHistory === 'function') window.reRenderHistory();
                  if (window.DOM?.chat) window.DOM.chat.scrollTop = window.DOM.chat.scrollHeight;
                }
              } catch (_) {}
            }

            if (liveFarewellDetected) {
              if (!livePlaybackState.activeSources.length) {
                if (liveFarewellTimer) clearTimeout(liveFarewellTimer);
                liveFarewellTimer = setTimeout(
                  () => endLiveCall('Đã tự động kết thúc cuộc gọi theo lời chào tạm biệt!'),
                  600
                );
              }
            }
          }
        }
      } catch {}
    };

    liveWs.onclose = ev => {
      resetLiveSilenceTimer();
      const __code = ev?.code;
      const __reason = ev?.reason || '';
      if (!isLiveSetupComplete) {
        handleLivePreSetupFailure(__code, __reason);
        if (orb) {
          orb.className = 'live-orb';
          orb.style.transform = 'scale(1)';
        }
        return;
      }
      cleanupLive();
      if (orb) {
        orb.className = 'live-orb';
        orb.style.transform = 'scale(1)';
      }

      // MÃ 1008 (Policy Violation / Quota / Rate limit) HOẶC 1011 / 1006
      const isRetryable =
        ev.code === 1008 ||
        ev.code === 1011 ||
        ev.code === 1006 ||
        ev.reason?.toLowerCase().includes('quota') ||
        ev.reason?.toLowerCase().includes('policy') ||
        ev.reason?.toLowerCase().includes('rate');
      if (isRetryable && apiKeys.length > 1 && liveRetryCount < apiKeys.length) {
        liveRetryCount++;
        const prevIdx = liveKeyIndex;
        liveKeyIndex = (liveKeyIndex + 1) % apiKeys.length;
        st.innerText = `⚠️ Key ${prevIdx + 1} bận (Mã ${ev.code}) ➔ Tự động đổi sang Key ${liveKeyIndex + 1}...`;
        tr.innerHTML = `<span style="color:#f59e0b;">Đang chuyển sang Google Key ${liveKeyIndex + 1} để tiếp tục...</span>`;
        setTimeout(startLiveVoiceCall, 500);
        return;
      }

      st.innerText = `Đã ngắt (Mã: ${ev.code})`;
      tr.innerHTML = `<span>Phiên thoại kết thúc.${ev.code === 1008 ? ' (Mã 1008 là do Key này bị giới hạn rate limit hoặc hết quota. Hãy thêm nhiều Key trong Cài đặt để hệ thống tự xoay vòng)' : ''}</span>`;

      // Tự đóng sau 1.5 giây nếu có hội thoại để chuyển về chat văn bản
      if (liveCallHistory.length > 0) {
        setTimeout(() => endLiveCall('Đã chuyển về giao diện chat văn bản!'), 1500);
      }
    };
  } catch (err) {
    st.innerText = 'Lỗi kết nối';
    let msg = err?.message || String(err);
    // Phân tích lỗi getUserMedia/WebSocket để hiển thị thông báo hữu ích
    const name = err?.name || '';
    if (name === 'NotAllowedError' || /permission/i.test(msg)) {
      msg =
        'Quyền micro bị từ chối. Hãy vào Cài đặt Android → Ứng dụng → Jarvis AI → Quyền → Microphone → Cho phép, sau đó thử lại.';
    } else if (name === 'NotFoundError') {
      msg = 'Không tìm thấy micro trên thiết bị này.';
    } else if (name === 'NotReadableError') {
      msg =
        'Micro đang được ứng dụng khác sử dụng. Hãy đóng các app dùng mic (ghi âm, gọi điện...) rồi thử lại.';
    } else if (name === 'NotSupportedError') {
      msg = 'Trình duyệt/WebView không hỗ trợ thu âm từ micro.';
    } else if (name === 'AbortError') {
      msg =
        'Quyền micro bị từ chối tạm thời (AbortError). Hãy thử lại hoặc cấp quyền trong Cài đặt.';
    } else if (/secure|https|localhost/i.test(msg)) {
      msg = 'Live Call yêu cầu ngữ cảnh bảo mật (HTTPS hoặc localhost).';
    }
    tr.innerHTML = `<span>${escapeHtml(msg)}</span>`;
    cleanupLive();
  }
}

$('btn-live-call-open').onclick = startLiveVoiceCall;
$('btn-live-end-call').onclick = () => endLiveCall();
$('live-model-select').onchange = () => {
  if (liveWs?.readyState === WebSocket.OPEN) {
    liveWs.close();
    setTimeout(startLiveVoiceCall, 300);
  }
};
const liveSearchSel = $('live-search-engine-select');
if (liveSearchSel) {
  liveSearchSel.value = ls.getItem('jarvis_live_search_engine') || 'tavily';
  liveSearchSel.onchange = e => {
    ls.setItem('jarvis_live_search_engine', e.target.value);
    if (typeof showToast === 'function') {
      showToast(
        `Tìm kiếm Live: ${e.target.value === 'serper' ? 'Serper Google' : 'Tavily Search'}`,
        'info'
      );
    }
    if (liveWs?.readyState === WebSocket.OPEN) {
      liveWs.close();
      setTimeout(startLiveVoiceCall, 300);
    }
  };
}
$('live-voice-select').onchange = e => {
  ls.setItem('live_voice_name', e.target.value);
  if (liveWs?.readyState === WebSocket.OPEN) {
    liveWs.close();
    setTimeout(startLiveVoiceCall, 300);
  }
};
$('live-key-select').onchange = e => {
  ls.setItem('live_selected_key', e.target.value);
  if (liveWs?.readyState === WebSocket.OPEN) {
    liveWs.close();
    setTimeout(startLiveVoiceCall, 300);
  }
};
$('btn-live-mic-toggle').onclick = () => {
  isLiveMicMuted = !isLiveMicMuted;
  const b = $('btn-live-mic-toggle');
  b.className = `live-control-btn ${isLiveMicMuted ? '' : 'active'}`;
  b.innerHTML = isLiveMicMuted ? '🔇' : '🎙️';
};
$('btn-live-cam-toggle').onclick = toggleLiveCamera;

window.startLiveVoiceCall = startLiveVoiceCall;
window.endLiveCall = endLiveCall;
window.openLiveCallModal = openLiveCallModal;
window.closeLiveCallModal = closeLiveCallModal;
window.isLiveActive = () =>
  !!(
    liveWs &&
    (liveWs.readyState === WebSocket.OPEN || liveWs.readyState === WebSocket.CONNECTING)
  );

// Export functions (enableBargeIn tách sang js/live-audio.js)
window.enableBargeIn = enableBargeIn;

// Khởi tạo khi DOM ready (hoặc ngay lập tức nếu được lazy-load sau DOMContentLoaded)
function initLiveOnReady() {
  enableBargeIn();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initLiveOnReady, { once: true });
} else {
  initLiveOnReady();
}

export {};
