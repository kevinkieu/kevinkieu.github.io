/* ==========================================================================
   Jarvis AI - Live Call Transcript/Farewell/SpeechRec helpers (js/live-transcript.js)
   Tách khỏi js/live.js (Wave C god-file split): nhóm helper hội thoại Live
   (escapeHtml, resetLiveSilenceTimer, isFarewellIntent,
   handleFarewellTriggered, appendLiveUserText, appendLiveAiText,
   startLiveSpeechRec, stopLiveSpeechRec). Classic IIFE expose
   window.JarvisLiveTranscript; nhận state/deps qua configure() từ js/live.js
   để giữ nguyên hành vi cũ. Không đụng WebSocket, setup Gemini Live hay cầu
   nối native Android (vẫn ở js/live.js).
   ========================================================================== */

(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  let deps = null;

  function configure(next) {
    deps = next || null;
  }

  function requireDeps() {
    if (!deps) throw new Error('[LiveTranscript] chưa được configure từ js/live.js');
    return deps;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function resetLiveSilenceTimer() {
    const d = requireDeps();
    const timer = d.getSilenceTimer();
    if (timer) {
      clearTimeout(timer);
      d.setSilenceTimer(null);
    }
    const interval = d.getSilenceInterval();
    if (interval) {
      clearInterval(interval);
      d.setSilenceInterval(null);
    }
  }

  function isFarewellIntent(txt) {
    if (!txt || typeof txt !== 'string') return false;
    const lower = txt.toLowerCase().trim();
    if (!lower) return false;

    const farewellPhrases = [
      'tạm biệt',
      'tam biet',
      'hẹn gặp lại',
      'hen gap lai',
      'gặp lại sau',
      'gap lai sau',
      'kết thúc cuộc gọi',
      'ket thuc cuoc goi',
      'dừng cuộc gọi',
      'dung cuoc goi',
      'ngắt cuộc gọi',
      'ngat cuoc goi',
      'tắt cuộc gọi',
      'tat cuoc goi',
      'đóng cuộc gọi',
      'dong cuoc goi',
      'thoát cuộc gọi',
      'thoat cuoc goi',
      'cúp máy',
      'cup may',
      'tắt máy',
      'tat may',
      'ngắt máy',
      'ngat may',
      'dừng lại ở đây',
      'dung lai o day',
      'dừng tại đây',
      'dung tai day',
      'thôi nhé',
      'thôi nha',
      'thoi nhe',
      'thoi nha',
      'thế nhé',
      'the nhe',
      'thế thôi',
      'the thoi',
      'goodbye',
      'bye bye',
      'bye jarvis',
      'see you',
      'see ya',
      'bai bai',
    ];

    for (const phrase of farewellPhrases) {
      if (lower.includes(phrase)) return true;
    }

    if (
      /(^|\s)(bye|bai|chào nhé|chào nha|chào bạn nhé|nghỉ nhé|nghỉ đây)(\s|$|[.,!?])/i.test(lower)
    ) {
      return true;
    }

    return false;
  }

  function handleFarewellTriggered(source = 'user') {
    const d = requireDeps();
    if (d.getFarewellDetected()) return;
    d.setFarewellDetected(true);
    resetLiveSilenceTimer(); // Hủy ngay lập tức bộ đếm 16 giây

    const st = $('live-call-status');
    if (st) {
      st.innerHTML = `<span style="color:#f43f5e;font-weight:700;">🔴 Đang kết thúc cuộc gọi...</span>`;
    }

    // Kiểm tra nếu là lệnh cúp máy dứt khoát của người dùng
    const lastUser =
      d
        .getCallHistory()
        .filter(x => x.role === 'user')
        .pop()?.text || '';
    const isDirectHangup =
      /cúp máy|tắt máy|ngắt máy|dừng cuộc gọi|kết thúc cuộc gọi|tắt cuộc gọi|ngắt cuộc gọi|thoát cuộc gọi|cup may|tat may/i.test(
        lastUser
      );

    if (isDirectHangup) {
      const timer = d.getFarewellTimer();
      if (timer) clearTimeout(timer);
      d.setFarewellTimer(
        setTimeout(() => {
          d.endLiveCall('Đã kết thúc cuộc gọi theo yêu cầu cúp máy.');
        }, 500)
      );
      return;
    }

    // Nếu là chào tạm biệt:
    // Nếu audio AI đang phát thì src.onended sẽ gọi ngắt ngay sau khi AI nói xong.
    // Đặt safety timer phòng khi AI không có audio trả về hoặc đã kết thúc:
    if (!d.getPlaybackState().activeSources.length) {
      const timer = d.getFarewellTimer();
      if (timer) clearTimeout(timer);
      d.setFarewellTimer(
        setTimeout(() => {
          d.endLiveCall('Đã tự động kết thúc cuộc gọi theo lời chào tạm biệt!');
        }, 800)
      );
    } else {
      const timer = d.getFarewellTimer();
      if (timer) clearTimeout(timer);
      d.setFarewellTimer(
        setTimeout(() => {
          d.endLiveCall('Đã tự động kết thúc cuộc gọi theo lời chào tạm biệt!');
        }, 3200)
      );
    }
  }

  function appendLiveUserText(delta) {
    if (!delta || typeof delta !== 'string') return;
    const d = requireDeps();
    const cleanDelta = delta.trim();
    if (!cleanDelta) return;
    resetLiveSilenceTimer();

    const liveCallHistory = d.getCallHistory();
    const last = liveCallHistory[liveCallHistory.length - 1];
    if (!last || last.role !== 'user') {
      liveCallHistory.push({ role: 'user', text: cleanDelta, time: getNowTime24h() });
    } else {
      if (last.text.includes(cleanDelta)) {
        // Tránh lặp chuỗi
      } else if (cleanDelta.includes(last.text)) {
        last.text = cleanDelta;
      } else {
        last.text = (last.text + ' ' + cleanDelta).trim();
      }
    }

    const currentText = liveCallHistory[liveCallHistory.length - 1].text.trim();
    const tr = $('live-transcript');
    if (tr)
      tr.innerHTML = `<span style="color:#94a3b8;">🗣️ <b>Bạn:</b> "${escapeHtml(currentText)}"</span>`;
    if (d.isMiniBar()) {
      const hfStatus = $('hf-status-text');
      if (hfStatus)
        hfStatus.innerHTML =
          '<span style="color:#3b82f6;font-weight:600;">🎙️ Đang nghe giọng bạn...</span>';
      const hfPrev = $('hf-transcript-preview');
      if (hfPrev) {
        hfPrev.innerText = `"${currentText}"`;
        hfPrev.title = currentText;
      }
    }

    if (isFarewellIntent(currentText)) {
      handleFarewellTriggered('user');
    }
  }

  function appendLiveAiText(delta) {
    if (!delta || typeof delta !== 'string') return;
    const d = requireDeps();
    const cleanDelta = delta.trim();
    if (!cleanDelta) return;

    const liveCallHistory = d.getCallHistory();
    const last = liveCallHistory[liveCallHistory.length - 1];
    if (!last || last.role !== 'model') {
      liveCallHistory.push({ role: 'model', text: cleanDelta, time: getNowTime24h() });
    } else {
      if (last.text.endsWith(cleanDelta)) {
        // Tránh lặp chuỗi
      } else {
        last.text = (last.text + ' ' + cleanDelta).trim();
      }
    }

    const currentText = liveCallHistory[liveCallHistory.length - 1].text.trim();
    const tr = $('live-transcript');
    if (tr)
      tr.innerHTML = `<span style="color:#38bdf8;">✨ <b>Jarvis AI:</b> "${escapeHtml(currentText)}"</span>`;
    if (d.isMiniBar()) {
      const hfStatus = $('hf-status-text');
      if (hfStatus)
        hfStatus.innerHTML =
          '<span style="color:#8b5cf6;font-weight:600;">🔊 Jarvis đang nói...</span>';
      const hfPrev = $('hf-transcript-preview');
      if (hfPrev) {
        hfPrev.innerText = `"${currentText.slice(0, 42)}${currentText.length > 42 ? '...' : ''}"`;
        hfPrev.title = currentText;
      }
    }

    if (isFarewellIntent(currentText)) {
      handleFarewellTriggered('model');
    }
  }

  function startLiveSpeechRec() {
    const d = requireDeps();
    stopLiveSpeechRec();
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return;
    try {
      const rec = new SpeechRec();
      d.setSpeechRec(rec);
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'vi-VN';

      rec.onresult = event => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) finalTranscript += event.results[i][0].transcript;
          else interimTranscript += event.results[i][0].transcript;
        }
        const recognized = (finalTranscript || interimTranscript).trim();
        if (recognized) {
          d.getAppendFn()(recognized);
        }
      };

      rec.onerror = () => {};
      rec.onend = () => {
        const ws = d.getWs();
        if (ws && ws.readyState === WebSocket.OPEN && !d.getFarewellDetected()) {
          try {
            rec.start();
          } catch {}
        }
      };
      rec.start();
    } catch {}
  }

  function stopLiveSpeechRec() {
    const d = requireDeps();
    const rec = d.getSpeechRec();
    if (rec) {
      try {
        rec.onresult = null;
        rec.onerror = null;
        rec.onend = null;
        rec.stop();
      } catch {}
      d.setSpeechRec(null);
    }
  }

  window.JarvisLiveTranscript = {
    configure,
    escapeHtml,
    resetLiveSilenceTimer,
    isFarewellIntent,
    handleFarewellTriggered,
    appendLiveUserText,
    appendLiveAiText,
    startLiveSpeechRec,
    stopLiveSpeechRec,
  };
})();
