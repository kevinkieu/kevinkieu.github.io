/* ==========================================================================
   Jarvis AI — P4 Voice & Motion Preferences Module
   Quản lý thống nhất: giọng TTS theo ngữ cảnh, âm thanh & rung, animation level.
   Offline-first, fast-boot apply synchronous, backup/Gist sync như prefs cũ.
   ========================================================================== */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const ls = window.ls || localStorage;

  // --- DEFAULTS ---
  const DEFAULT_VOICE = 'Charon'; // giọng TTS mặc định của hệ thống
  const DEFAULT_SPEED = 1.0;

  const DEFAULT_PREFS = {
    // 1. TTS per-surface: chat / briefing / translate
    tts: {
      chat: { voice: DEFAULT_VOICE, speed: DEFAULT_SPEED },
      briefing: { voice: DEFAULT_VOICE, speed: DEFAULT_SPEED },
      translate: { voice: DEFAULT_VOICE, speed: DEFAULT_SPEED },
    },
    // 2. Sound & haptics
    sound: {
      sendSoundEnabled: true,
      soundPack: 'light', // 'light' | 'minimal' | 'none'
      medicationChime: 'gentle', // 'gentle' | 'bright' | 'silent'
    },
    haptics: {
      vibrationLevel: 'off', // 'off' | 'light' | 'strong'
    },
    // 3. Animation level
    animation: {
      level: 'full', // 'full' | 'subtle' | 'off'
    },
  };

  // --- PERSISTENCE KEY ---
  const STORAGE_KEY = 'jarvis_voice_motion_prefs';

  // --- LOAD / SAVE ---
  function loadPrefs() {
    try {
      const raw = ls.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_PREFS);
      const parsed = JSON.parse(raw);
      // Merge với defaults để không mất field mới nếu migrate từ bản cũ
      return deepMerge(structuredClone(DEFAULT_PREFS), parsed);
    } catch (e) {
      console.warn('[VoiceMotionPrefs] load lỗi, dùng defaults:', e);
      return structuredClone(DEFAULT_PREFS);
    }
  }

  function savePrefs(prefs) {
    try {
      ls.setItem(STORAGE_KEY, JSON.stringify(prefs));
      // Fast-boot: apply prefs synchronous
      applyPrefsSync(prefs);
      return true;
    } catch (e) {
      console.error('[VoiceMotionPrefs] save lỗi:', e);
      return false;
    }
  }

  function deepMerge(base, override) {
    if (!override || typeof override !== 'object') return base;
    const out = { ...base };
    for (const key of Object.keys(base)) {
      if (override[key] === undefined) continue;
      if (base[key] && typeof base[key] === 'object' && !Array.isArray(base[key])) {
        out[key] = deepMerge(base[key], override[key]);
      } else {
        out[key] = override[key];
      }
    }
    return out;
  }

  // --- MIGRATION từ setting cũ ---
  function migrateFromLegacy() {
    // jarvis_tts_voice cũ -> migrate làm default cho chat
    const legacyVoice = ls.getItem('jarvis_tts_voice');
    const prefs = loadPrefs();
    if (legacyVoice && !prefs.tts.chat.voice) {
      prefs.tts.chat.voice = legacyVoice;
      prefs.tts.briefing.voice = legacyVoice;
      prefs.tts.translate.voice = legacyVoice;
    }
    return prefs;
  }

  // --- APPLY PREFS SYNCHRONOUS (fast-boot) ---
  function applyPrefsSync(prefs) {
    // Animation level: apply class + CSS var
    const animLevel = prefs.animation.level;
    document.documentElement.setAttribute('data-animation-level', animLevel);

    // Nếu Off: disable non-essential animation
    if (animLevel === 'off') {
      document.documentElement.classList.add('animation-off');
    } else {
      document.documentElement.classList.remove('animation-off');
    }

    // Subtle: giảm duration
    if (animLevel === 'subtle') {
      document.documentElement.setAttribute('data-animation-level', 'subtle');
    }

    // Respect prefers-reduced-motion
    if (prefersReducedMotion()) {
      document.documentElement.setAttribute('data-animation-level', 'off');
      document.documentElement.classList.add('animation-off');
    }

    // Auto-reduce on weak devices
    if (isWeakDevice()) {
      const current = document.documentElement.getAttribute('data-animation-level');
      if (current !== 'off' && current !== 'subtle') {
        document.documentElement.setAttribute('data-animation-level', 'subtle');
      }
    }
  }

  // --- DEVICE HEURISTICS ---
  function isWeakDevice() {
    try {
      // deviceMemory < 4GB hoặc hardwareConcurrency <= 4 -> coi là yếu
      const dm = /** @type {any} */ (navigator).deviceMemory;
      const hc = navigator.hardwareConcurrency;
      if (dm && dm < 4) return true;
      if (hc && hc <= 4) return true;
      return false;
    } catch {
      return false;
    }
  }

  function prefersReducedMotion() {
    try {
      return (
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    } catch {
      return false;
    }
  }

  // --- TTS HELPERS ---
  function getTTSVoice(surface) {
    const prefs = loadPrefs();
    const surfaceKey = surface || 'chat';
    return prefs.tts[surfaceKey]?.voice || DEFAULT_VOICE;
  }

  function getTTSSpeed(surface) {
    const prefs = loadPrefs();
    const surfaceKey = surface || 'chat';
    return prefs.tts[surfaceKey]?.speed || DEFAULT_SPEED;
  }

  function setTTSVoice(surface, voice) {
    const prefs = loadPrefs();
    if (!prefs.tts[surface]) prefs.tts[surface] = { voice: DEFAULT_VOICE, speed: DEFAULT_SPEED };
    prefs.tts[surface].voice = voice;
    savePrefs(prefs);
  }

  function setTTSSpeed(surface, speed) {
    const prefs = loadPrefs();
    if (!prefs.tts[surface]) prefs.tts[surface] = { voice: DEFAULT_VOICE, speed: DEFAULT_SPEED };
    prefs.tts[surface].speed = speed;
    savePrefs(prefs);
  }

  // --- SOUND HELPERS ---
  function isSendSoundEnabled() {
    const prefs = loadPrefs();
    return prefs.sound.sendSoundEnabled;
  }

  function setSendSoundEnabled(enabled) {
    const prefs = loadPrefs();
    prefs.sound.sendSoundEnabled = enabled;
    savePrefs(prefs);
  }

  function getSoundPack() {
    const prefs = loadPrefs();
    return prefs.sound.soundPack || 'light';
  }

  function setSoundPack(pack) {
    const prefs = loadPrefs();
    prefs.sound.soundPack = pack;
    savePrefs(prefs);
  }

  function getMedicationChime() {
    const prefs = loadPrefs();
    return prefs.sound.medicationChime || 'gentle';
  }

  function setMedicationChime(chime) {
    const prefs = loadPrefs();
    prefs.sound.medicationChime = chime;
    savePrefs(prefs);
  }

  // --- HAPTICS HELPERS ---
  function getVibrationLevel() {
    const prefs = loadPrefs();
    return prefs.haptics.vibrationLevel || 'off';
  }

  function setVibrationLevel(level) {
    const prefs = loadPrefs();
    prefs.haptics.vibrationLevel = level;
    savePrefs(prefs);
  }

  function vibrate(pattern) {
    const level = getVibrationLevel();
    if (level === 'off') return;
    if (!navigator.vibrate) return;

    try {
      if (level === 'light') {
        navigator.vibrate(typeof pattern === 'number' ? Math.min(pattern, 50) : [30]);
      } else if (level === 'strong') {
        navigator.vibrate(pattern || [100, 50, 100]);
      }
    } catch (e) {
      // Android WebView có thể chặn vibrate
      console.warn('[VoiceMotionPrefs] vibrate lỗi:', e);
    }
  }

  // --- ANIMATION HELPERS ---
  function getAnimationLevel() {
    const prefs = loadPrefs();
    return prefs.animation.level || 'full';
  }

  function setAnimationLevel(level) {
    const prefs = loadPrefs();
    prefs.animation.level = level;
    savePrefs(prefs);
  }

  function shouldAnimate() {
    const level = getAnimationLevel();
    if (level === 'off') return false;
    if (prefersReducedMotion()) return false;
    return true;
  }

  // --- WEB AUDIO TONES (no external files) ---
  function playSendSound() {
    if (!isSendSoundEnabled()) return;

    const pack = getSoundPack();
    if (pack === 'none') return;

    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (pack === 'light') {
        // gentle "ping"
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (pack === 'minimal') {
        // very short click
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1200, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      }

      // Cleanup
      setTimeout(() => ctx.close(), 200);
    } catch (e) {
      console.warn('[VoiceMotionPrefs] playSendSound lỗi:', e);
    }
  }

  function playMedicationChime() {
    const chime = getMedicationChime();
    if (chime === 'silent') return;

    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (chime === 'gentle') {
        // soft ascending chime
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.15); // E5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.3); // G5
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.2);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } else if (chime === 'bright') {
        // brighter two-tone
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
        osc.frequency.setValueAtTime(1174.66, ctx.currentTime + 0.2); // D6
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      }

      setTimeout(() => ctx.close(), 600);
    } catch (e) {
      console.warn('[VoiceMotionPrefs] playMedicationChime lỗi:', e);
    }
  }

  // --- EXPORT FOR BACKUP / SYNC ---
  function getPrefsForExport() {
    return loadPrefs();
  }

  function importPrefs(prefs) {
    if (!prefs || typeof prefs !== 'object') return false;
    const merged = deepMerge(structuredClone(DEFAULT_PREFS), prefs);
    return savePrefs(merged);
  }

  // --- INIT ---
  function init() {
    const prefs = migrateFromLegacy();
    savePrefs(prefs);
    applyPrefsSync(prefs);
  }

  // --- PUBLIC API ---
  const api = {
    loadPrefs,
    savePrefs,
    getTTSVoice,
    getTTSSpeed,
    setTTSVoice,
    setTTSSpeed,
    isSendSoundEnabled,
    setSendSoundEnabled,
    getSoundPack,
    setSoundPack,
    getMedicationChime,
    setMedicationChime,
    getVibrationLevel,
    setVibrationLevel,
    vibrate,
    getAnimationLevel,
    setAnimationLevel,
    shouldAnimate,
    playSendSound,
    playMedicationChime,
    getPrefsForExport,
    importPrefs,
    init,
    prefersReducedMotion,
    isWeakDevice,
  };

  if (typeof window !== 'undefined') {
    window.JarvisVoiceMotionPrefs = api;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})();
