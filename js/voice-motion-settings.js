/* ==========================================================================
   Jarvis AI — P4 Voice & Motion Settings Controller
   Khởi tạo UI, populate voices, bind events, apply prefs.
   ========================================================================== */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const ls = window.ls || localStorage;

  let prefs = null;
  let voices = [];

  async function initVoiceMotionSettings() {
    // Load prefs
    if (window.JarvisVoiceMotionPrefs) {
      prefs = window.JarvisVoiceMotionPrefs.loadPrefs();
    } else {
      // Fallback: load from storage directly
      try {
        const raw = ls.getItem('jarvis_voice_motion_prefs');
        prefs = raw ? JSON.parse(raw) : null;
      } catch {
        prefs = null;
      }
    }

    // Get voices from TTS module if loaded
    await populateVoices();

    // Populate UI
    populateUI();

    // Bind events
    bindEvents();
  }

  async function populateVoices() {
    // Giọng Gemini TTS/Live chính thống nằm ở js/tts-voices.js (nạp tĩnh, load
    // trước settings modal) → luôn có mặt khi đây chạy, không cần ensureModule
    // (module tts LAZY có thể chưa tải xong trên Android WebView).
    if (window.JarvisTTS && typeof window.JarvisTTS.getVoices === 'function') {
      voices = window.JarvisTTS.getVoices();
    } else if (window.GEMINI_TTS_VOICES && window.GEMINI_TTS_VOICES.length) {
      voices = window.GEMINI_TTS_VOICES;
    }

    // Fallback cuối cùng khi tts-voices.js chưa load được (nhiều module tĩnh
    // bị chặn / lỗi mạng): danh sách tĩnh tối thiểu 1 giọng.
    if (!voices.length) {
      voices = [{ name: 'Charon', label: 'Charon - Nam trầm ấm, phát thanh viên' }];
    }
  }

  function populateUI() {
    const voiceSelects = ['tts-voice-chat', 'tts-voice-briefing', 'tts-voice-translate'];
    const speedInputs = ['tts-speed-chat', 'tts-speed-briefing', 'tts-speed-translate'];
    const surfaces = ['chat', 'briefing', 'translate'];

    // Populate voice selects
    voiceSelects.forEach((id, idx) => {
      const sel = $(id);
      if (!sel) return;
      sel.innerHTML = '';
      voices.forEach(v => {
        const opt = document.createElement('option');
        opt.value = v.name || v.id;
        opt.textContent = v.label || v.name || v.id;
        sel.appendChild(opt);
      });

      // Set current value
      const surface = surfaces[idx];
      const currentVoice = prefs?.tts?.[surface]?.voice || 'Charon';
      sel.value = currentVoice;
    });

    // Populate speed inputs
    speedInputs.forEach((id, idx) => {
      const inp = $(id);
      if (!inp) return;
      const surface = surfaces[idx];
      const currentSpeed = prefs?.tts?.[surface]?.speed || 1.0;
      inp.value = currentSpeed;
    });

    // Sound settings
    const sendSound = $('send-sound-enabled');
    if (sendSound) sendSound.checked = prefs?.sound?.sendSoundEnabled !== false;

    const soundPack = $('sound-pack-select');
    if (soundPack) soundPack.value = prefs?.sound?.soundPack || 'light';

    const medChime = $('med-chime-select');
    if (medChime) medChime.value = prefs?.sound?.medicationChime || 'gentle';

    const vibration = $('vibration-level-select');
    if (vibration) vibration.value = prefs?.haptics?.vibrationLevel || 'off';

    const animation = $('animation-level-select');
    if (animation) animation.value = prefs?.animation?.level || 'full';
  }

  function bindEvents() {
    const voiceSelects = ['tts-voice-chat', 'tts-voice-briefing', 'tts-voice-translate'];
    const speedInputs = ['tts-speed-chat', 'tts-speed-briefing', 'tts-speed-translate'];
    const surfaces = ['chat', 'briefing', 'translate'];

    // Voice change handlers
    voiceSelects.forEach((id, idx) => {
      const sel = $(id);
      if (!sel) return;
      sel.addEventListener('change', () => {
        const surface = surfaces[idx];
        if (window.JarvisVoiceMotionPrefs) {
          window.JarvisVoiceMotionPrefs.setTTSVoice(surface, sel.value);
        } else {
          prefs.tts[surface].voice = sel.value;
          ls.setItem('jarvis_voice_motion_prefs', JSON.stringify(prefs));
        }
      });
    });

    // Speed change handlers
    speedInputs.forEach((id, idx) => {
      const inp = $(id);
      if (!inp) return;
      inp.addEventListener('change', () => {
        const surface = surfaces[idx];
        const speed = parseFloat(inp.value) || 1.0;
        if (window.JarvisVoiceMotionPrefs) {
          window.JarvisVoiceMotionPrefs.setTTSSpeed(surface, speed);
        } else {
          prefs.tts[surface].speed = speed;
          ls.setItem('jarvis_voice_motion_prefs', JSON.stringify(prefs));
        }
      });
    });

    // Sound settings
    const sendSound = $('send-sound-enabled');
    if (sendSound) {
      sendSound.addEventListener('change', () => {
        if (window.JarvisVoiceMotionPrefs) {
          window.JarvisVoiceMotionPrefs.setSendSoundEnabled(sendSound.checked);
        } else {
          prefs.sound.sendSoundEnabled = sendSound.checked;
          ls.setItem('jarvis_voice_motion_prefs', JSON.stringify(prefs));
        }
      });
    }

    const soundPack = $('sound-pack-select');
    if (soundPack) {
      soundPack.addEventListener('change', () => {
        if (window.JarvisVoiceMotionPrefs) {
          window.JarvisVoiceMotionPrefs.setSoundPack(soundPack.value);
        } else {
          prefs.sound.soundPack = soundPack.value;
          ls.setItem('jarvis_voice_motion_prefs', JSON.stringify(prefs));
        }
      });
    }

    const medChime = $('med-chime-select');
    if (medChime) {
      medChime.addEventListener('change', () => {
        if (window.JarvisVoiceMotionPrefs) {
          window.JarvisVoiceMotionPrefs.setMedicationChime(medChime.value);
        } else {
          prefs.sound.medicationChime = medChime.value;
          ls.setItem('jarvis_voice_motion_prefs', JSON.stringify(prefs));
        }
      });
    }

    const vibration = $('vibration-level-select');
    if (vibration) {
      vibration.addEventListener('change', () => {
        if (window.JarvisVoiceMotionPrefs) {
          window.JarvisVoiceMotionPrefs.setVibrationLevel(vibration.value);
        } else {
          prefs.haptics.vibrationLevel = vibration.value;
          ls.setItem('jarvis_voice_motion_prefs', JSON.stringify(prefs));
        }
      });
    }

    const animation = $('animation-level-select');
    if (animation) {
      animation.addEventListener('change', () => {
        if (window.JarvisVoiceMotionPrefs) {
          window.JarvisVoiceMotionPrefs.setAnimationLevel(animation.value);
        } else {
          prefs.animation.level = animation.value;
          ls.setItem('jarvis_voice_motion_prefs', JSON.stringify(prefs));
        }
      });
    }
  }

  // Expose
  window.initVoiceMotionSettings = initVoiceMotionSettings;
})();
