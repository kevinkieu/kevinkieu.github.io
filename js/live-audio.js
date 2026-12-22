/* ==========================================================================
   Jarvis AI - Live Call Audio/Media/Camera/Barge-in helpers (js/live-audio.js)
   Tách khỏi js/live.js (Wave C god-file split vòng 2): nhóm xử lý audio/media
   cho cuộc gọi Live (downsampleTo16kPCM, playPcm24k, stopLivePlayback,
   releaseLiveMedia, startLiveMicCapture, toggleLiveCamera, enableBargeIn).
   Classic IIFE expose window.JarvisLiveAudio; nhận state/deps qua configure()
   từ js/live.js để giữ nguyên tuyệt đối hành vi cũ. Không đụng WebSocket
   handshake, setup Gemini Live, model, xoay key hay cầu nối native Android
   (vẫn ở js/live.js).
   ========================================================================== */

(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  let deps = null;

  function configure(next) {
    deps = next || null;
  }

  function requireDeps() {
    if (!deps) throw new Error('[LiveAudio] chưa được configure từ js/live.js');
    return deps;
  }

  function downsampleTo16kPCM(inputData, inputSampleRate) {
    const ratio = inputSampleRate / 16000;
    const length = Math.floor(inputData.length / ratio);
    const result = new Int16Array(length);
    for (let i = 0; i < length; i++) {
      const originalIndex = Math.floor(i * ratio);
      let s = Math.max(-1, Math.min(1, inputData[originalIndex]));
      result[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return new Uint8Array(result.buffer);
  }

  function playPcm24k(b64, ctx, st) {
    const d = requireDeps();
    const bin = atob(b64),
      b = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    const i16 = new Int16Array(b.buffer),
      f32 = new Float32Array(i16.length);
    for (let i = 0; i < i16.length; i++) f32[i] = i16[i] / 32768;
    const ab = ctx.createBuffer(1, f32.length, 24000);
    ab.copyToChannel(f32, 0);
    const src = ctx.createBufferSource();
    src.buffer = ab;
    src.connect(ctx.destination);
    st.nextPlayTime = Math.max(st.nextPlayTime, ctx.currentTime);
    src.start(st.nextPlayTime);
    st.nextPlayTime += ab.duration;
    st.activeSources.push(src);
    if ($('live-orb')) $('live-orb').className = 'live-orb speaking';
    src.onended = () => {
      st.activeSources = st.activeSources.filter(s => s !== src);
      if (!st.activeSources.length && $('live-orb')) {
        $('live-orb').className = 'live-orb listening';

        // Nếu có câu chào tạm biệt, tự ngắt cuộc gọi ngay sau khi AI nói xong
        if (d.getFarewellDetected()) {
          const farewellTimer = d.getFarewellTimer();
          if (farewellTimer) clearTimeout(farewellTimer);
          setTimeout(
            () => d.endLiveCall('Đã tự động kết thúc cuộc gọi theo lời chào tạm biệt!'),
            700
          );
          return;
        }

        // Kích hoạt đếm ngược tự ngắt nếu người dùng im lặng trong 16 giây
        d.resetLiveSilenceTimer();
        let timeLeft = 16;
        d.setSilenceInterval(
          setInterval(() => {
            timeLeft--;
            if (
              timeLeft <= 5 &&
              $('live-call-status') &&
              d.isSetupComplete() &&
              !d.getFarewellDetected()
            ) {
              $('live-call-status').innerText = `🟢 Đang nghe... (Tự ngắt sau ${timeLeft}s)`;
            }
          }, 1000)
        );

        d.setSilenceTimer(
          setTimeout(() => {
            d.endLiveCall('Đã tự động kết thúc cuộc gọi do không có tương tác.');
          }, 16000)
        );
      }
    };
  }

  function stopLivePlayback() {
    const d = requireDeps();
    // Dừng và giải phóng toàn bộ audio buffers đang xếp hàng phát
    const state = d.getPlaybackState();
    if (state && Array.isArray(state.activeSources)) {
      state.activeSources.forEach(s => {
        try {
          s.stop();
          s.disconnect();
        } catch {}
      });
      state.activeSources = [];
    }
    d.setPlaybackState({ nextPlayTime: 0, activeSources: [] });
  }

  function releaseLiveMedia() {
    const d = requireDeps();
    // Ngắt kết nối Audio Nodes
    try {
      d.getScriptProcessor()?.disconnect();
      d.setScriptProcessor(null);
    } catch {}
    try {
      d.getMicSource()?.disconnect();
      d.setMicSource(null);
    } catch {}
    try {
      d.getSilentGain()?.disconnect();
      d.setSilentGain(null);
    } catch {}

    // Tắt hoàn toàn microphone tracks
    const stream = d.getMediaStream();
    if (stream) {
      try {
        stream.getTracks().forEach(t => t.stop());
      } catch {}
      d.setMediaStream(null);
    }

    // Đóng AudioContext để giải phóng phần cứng âm thanh trên điện thoại
    const audioCtx = d.getAudioCtx();
    if (audioCtx) {
      try {
        if (audioCtx.state !== 'closed') audioCtx.close();
      } catch {}
      d.setAudioCtx(null);
    }

    // Tắt Camera tracks và giải phóng bộ nhớ Canvas
    clearInterval(d.getCamInterval());
    d.setCamInterval(null);
    const cv = $('live-camera-video');
    if (cv) {
      if (cv.srcObject) {
        try {
          cv.srcObject.getTracks().forEach(t => t.stop());
        } catch {}
      }
      cv.srcObject = null;
      cv.style.display = 'none';
    }
  }

  function startLiveMicCapture(actualSampleRate) {
    const d = requireDeps();
    const audioCtx = d.getAudioCtx();
    const mediaStream = d.getMediaStream();
    const micSource = audioCtx.createMediaStreamSource(mediaStream);
    d.setMicSource(micSource);
    const silentGain = audioCtx.createGain();
    silentGain.gain.value = 0;
    d.setSilentGain(silentGain);

    // Ưu tiên AudioWorklet (chạy trên audio thread, không block UI).
    // Fallback ScriptProcessorNode nếu trình duyệt cũ/không hỗ trợ.
    const setupMicProcessing = async () => {
      try {
        const ctx = d.getAudioCtx();
        if (ctx.audioWorklet && typeof ctx.audioWorklet.addModule === 'function') {
          await ctx.audioWorklet.addModule('./js/audio-worklet-processor.js');
          const node = new AudioWorkletNode(ctx, 'live-mic-processor');
          node.port.onmessage = ev => {
            if (!ev || !ev.data) return;
            const { pcm, rms } = ev.data;
            const r = Number(rms) || 0;
            const orb = $('live-orb');
            if (r > 0.015 && orb && !orb.classList.contains('speaking')) {
              orb.style.transform = `scale(${1 + Math.min(r * 2.5, 0.25)})`;
            } else if (orb && !orb.classList.contains('speaking')) {
              orb.style.transform = 'scale(1)';
            }
            if (r > 0.02) d.resetLiveSilenceTimer();
            const ws = d.getWs();
            if (!d.isSetupComplete() || d.isMicMuted() || ws?.readyState !== WebSocket.OPEN) return;
            if (!pcm) return;
            const bytes = new Uint8Array(pcm);
            let bin = '';
            for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
            ws.send(
              JSON.stringify({
                realtimeInput: {
                  audio: { mimeType: 'audio/pcm;rate=16000', data: btoa(bin) },
                },
              })
            );
          };
          d.getMicSource().connect(node);
          node.connect(d.getSilentGain());
          d.getSilentGain().connect(ctx.destination);
          d.setScriptProcessor(node); // reuse variable for cleanup
          return;
        }
      } catch (awErr) {
        console.warn('[Live] AudioWorklet không khả dụng, fallback ScriptProcessor:', awErr);
      }
      // Fallback
      const ctx = d.getAudioCtx();
      const scriptProc = ctx.createScriptProcessor(4096, 1, 1);
      d.setScriptProcessor(scriptProc);
      let gain = d.getSilentGain();
      if (!gain) {
        gain = ctx.createGain();
        d.setSilentGain(gain);
      }
      gain.gain.value = 0;
      scriptProc.onaudioprocess = e => {
        const ws = d.getWs();
        if (!d.isSetupComplete() || d.isMicMuted() || ws?.readyState !== WebSocket.OPEN) return;
        const floatData = e.inputBuffer.getChannelData(0);
        let sum = 0;
        for (let i = 0; i < floatData.length; i++) sum += floatData[i] * floatData[i];
        const rms = Math.sqrt(sum / floatData.length);
        const orb = $('live-orb');
        if (rms > 0.015 && orb && !orb.classList.contains('speaking')) {
          orb.style.transform = `scale(${1 + Math.min(rms * 2.5, 0.25)})`;
        } else if (orb && !orb.classList.contains('speaking')) {
          orb.style.transform = 'scale(1)';
        }
        if (rms > 0.02) d.resetLiveSilenceTimer();
        const pcm16k = downsampleTo16kPCM(floatData, actualSampleRate);
        let bin = '';
        for (let i = 0; i < pcm16k.length; i++) bin += String.fromCharCode(pcm16k[i]);
        ws.send(
          JSON.stringify({
            realtimeInput: {
              audio: { mimeType: 'audio/pcm;rate=16000', data: btoa(bin) },
            },
          })
        );
      };
      d.getMicSource().connect(scriptProc);
      scriptProc.connect(gain);
      gain.connect(ctx.destination);
    };
    setupMicProcessing().catch(err => console.warn('[Live] setupMicProcessing lỗi:', err));
  }

  async function toggleLiveCamera() {
    const d = requireDeps();
    const v = $('live-camera-video'),
      b = $('btn-live-cam-toggle');
    if (!d.isCamOn()) {
      try {
        v.srcObject = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: 640, height: 480 },
        });
        v.style.display = 'block';
        d.setCamOn(true);
        b.className = 'live-control-btn active';
        const cv = document.createElement('canvas'),
          cx = cv.getContext('2d');
        d.setCamInterval(
          setInterval(() => {
            const ws = d.getWs();
            if (!d.isCamOn() || ws?.readyState !== WebSocket.OPEN || !d.isSetupComplete()) return;
            cv.width = v.videoWidth || 320;
            cv.height = v.videoHeight || 240;
            /** @type {any} */ (cx).drawImage(v, 0, 0, cv.width, cv.height);
            ws.send(
              JSON.stringify({
                realtimeInput: {
                  video: {
                    mimeType: 'image/jpeg',
                    data: cv.toDataURL('image/jpeg', 0.6).split(',')[1],
                  },
                },
              })
            );
          }, 1000)
        );
      } catch (e) {
        showToast('Lỗi Cam: ' + e.message, 'danger');
      }
    } else {
      v.srcObject?.getTracks().forEach(t => t.stop());
      v.style.display = 'none';
      clearInterval(d.getCamInterval());
      d.setCamOn(false);
      b.className = 'live-control-btn';
    }
  }

  // BARGE-IN: khi user nói (speech rec hoặc VAD) trong lúc Jarvis đang nói -> dừng TTS + interrupt live playback
  function enableBargeIn() {
    const d = requireDeps();
    // Interrupt live audio playback
    const originalAppend = d.getAppendFn();
    d.setAppendFn(function (delta) {
      const state = d.getPlaybackState();
      if (state && state.activeSources.length > 0) {
        // User nói trong lúc Jarvis đang nói -> barge-in
        console.log('[Live] Barge-in detected, interrupting AI speech');
        state.activeSources.forEach(s => {
          try {
            s.stop();
            s.disconnect();
          } catch {}
        });
        d.setPlaybackState({ nextPlayTime: d.getAudioCtx()?.currentTime || 0, activeSources: [] });
        const orb = $('live-orb');
        if (orb) orb.className = 'live-orb listening';

        // Dừng TTS nếu đang phát (từ tts.js)
        if (typeof window.stopSpeaking === 'function') {
          window.stopSpeaking();
        }
      }
      return originalAppend(delta);
    });
  }

  window.JarvisLiveAudio = {
    configure,
    downsampleTo16kPCM,
    playPcm24k,
    stopLivePlayback,
    releaseLiveMedia,
    startLiveMicCapture,
    toggleLiveCamera,
    enableBargeIn,
  };
})();
