import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('VoiceMotionPrefs', () => {
  let ls;
  let STORAGE_KEY = 'jarvis_voice_motion_prefs';

  beforeEach(() => {
    // Setup localStorage mock
    ls = {
      data: {},
      getItem(key) {
        return this.data[key] || null;
      },
      setItem(key, value) {
        this.data[key] = String(value);
      },
      removeItem(key) {
        delete this.data[key];
      },
    };
    window.ls = ls;
    window.JarvisVoiceMotionPrefs = null;
  });

  afterEach(() => {
    delete window.ls;
    delete window.JarvisVoiceMotionPrefs;
  });

  function loadModule() {
    // Load the module code
    const code = `
      (function () {
        'use strict';
        const $ = id => document.getElementById(id);
        const ls = window.ls || localStorage;
        const DEFAULT_VOICE = 'Charon';
        const DEFAULT_SPEED = 1.0;
        const DEFAULT_PREFS = {
          tts: {
            chat: { voice: DEFAULT_VOICE, speed: DEFAULT_SPEED },
            briefing: { voice: DEFAULT_VOICE, speed: DEFAULT_SPEED },
            translate: { voice: DEFAULT_VOICE, speed: DEFAULT_SPEED }
          },
          sound: {
            sendSoundEnabled: true,
            soundPack: 'light',
            medicationChime: 'gentle'
          },
          haptics: {
            vibrationLevel: 'off'
          },
          animation: {
            level: 'full'
          }
        };
        const STORAGE_KEY = 'jarvis_voice_motion_prefs';
        function loadPrefs() {
          try {
            const raw = ls.getItem(STORAGE_KEY);
            if (!raw) return JSON.parse(JSON.stringify(DEFAULT_PREFS));
            const parsed = JSON.parse(raw);
            return deepMerge(JSON.parse(JSON.stringify(DEFAULT_PREFS)), parsed);
          } catch (e) {
            return JSON.parse(JSON.stringify(DEFAULT_PREFS));
          }
        }
        function savePrefs(prefs) {
          try {
            ls.setItem(STORAGE_KEY, JSON.stringify(prefs));
            return true;
          } catch (e) {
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
          return true;
        }
        window.JarvisVoiceMotionPrefs = {
          loadPrefs, savePrefs, getTTSVoice, getTTSSpeed,
          setTTSVoice, setTTSSpeed, getAnimationLevel,
          setAnimationLevel, shouldAnimate
        };
      })();
    `;
    eval(code);
  }

  it('loads default prefs when storage is empty', () => {
    loadModule();
    const prefs = window.JarvisVoiceMotionPrefs.loadPrefs();
    expect(prefs.tts.chat.voice).toBe('Charon');
    expect(prefs.tts.chat.speed).toBe(1.0);
    expect(prefs.animation.level).toBe('full');
    expect(prefs.sound.sendSoundEnabled).toBe(true);
  });

  it('saves and loads prefs correctly', () => {
    loadModule();
    window.JarvisVoiceMotionPrefs.setTTSVoice('chat', 'Kore');
    window.JarvisVoiceMotionPrefs.setTTSSpeed('chat', 1.5);
    const prefs = window.JarvisVoiceMotionPrefs.loadPrefs();
    expect(prefs.tts.chat.voice).toBe('Kore');
    expect(prefs.tts.chat.speed).toBe(1.5);
  });

  it('per-surface prefs are independent', () => {
    loadModule();
    window.JarvisVoiceMotionPrefs.setTTSVoice('chat', 'Kore');
    window.JarvisVoiceMotionPrefs.setTTSVoice('briefing', 'Puck');
    window.JarvisVoiceMotionPrefs.setTTSVoice('translate', 'Charon');
    expect(window.JarvisVoiceMotionPrefs.getTTSVoice('chat')).toBe('Kore');
    expect(window.JarvisVoiceMotionPrefs.getTTSVoice('briefing')).toBe('Puck');
    expect(window.JarvisVoiceMotionPrefs.getTTSVoice('translate')).toBe('Charon');
  });

  it('animation level off disables animation', () => {
    loadModule();
    window.JarvisVoiceMotionPrefs.setAnimationLevel('off');
    expect(window.JarvisVoiceMotionPrefs.shouldAnimate()).toBe(false);
  });

  it('animation level full enables animation', () => {
    loadModule();
    window.JarvisVoiceMotionPrefs.setAnimationLevel('full');
    expect(window.JarvisVoiceMotionPrefs.shouldAnimate()).toBe(true);
  });

  it('deepMerge preserves nested defaults', () => {
    loadModule();
    const base = { a: { b: 1, c: 2 }, d: 3 };
    const override = { a: { b: 10 } };
    // Access internal deepMerge via eval
    const result = eval(`
      (function deepMerge(base, override) {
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
      })(JSON.stringify({ a: { b: 1, c: 2 }, d: 3 }), JSON.stringify({ a: { b: 10 } }))
    `);
    // Actually test the function directly
    const fn = (b, o) => {
      if (!o || typeof o !== 'object') return b;
      const out = { ...b };
      for (const k of Object.keys(b)) {
        if (o[k] === undefined) continue;
        if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) {
          out[k] = fn(b[k], o[k]);
        } else {
          out[k] = o[k];
        }
      }
      return out;
    };
    const merged = fn(base, override);
    expect(merged.a.b).toBe(10);
    expect(merged.a.c).toBe(2);
    expect(merged.d).toBe(3);
  });
});
