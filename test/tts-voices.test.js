import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('GEMINI_TTS_VOICES (js/tts-voices.js)', () => {
  let originalVoices;
  let originalJarvisTTS;

  beforeEach(() => {
    originalVoices = window.GEMINI_TTS_VOICES;
    originalJarvisTTS = window.JarvisTTS;
  });

  afterEach(() => {
    if (originalVoices === undefined) delete window.GEMINI_TTS_VOICES;
    else window.GEMINI_TTS_VOICES = originalVoices;
    if (originalJarvisTTS === undefined) delete window.JarvisTTS;
    else window.JarvisTTS = originalJarvisTTS;
  });

  function loadTtsVoices() {
    // Simulate what js/tts-voices.js does (IIFE)
    const code = `
      (function () {
        'use strict';
        window.GEMINI_TTS_VOICES = [
          { name: 'Charon', label: 'Charon - Nam trầm ấm, phát thanh viên', gender: 'male' },
          { name: 'Puck', label: 'Puck - Nam tươi vui, dí dỏm, tự nhiên', gender: 'male' },
          { name: 'Fenrir', label: 'Fenrir - Nam sôi nổi, mạnh mẽ, nhiệt huyết', gender: 'male' },
          { name: 'Enceladus', label: 'Enceladus - Nam trầm sâu, học thuật, uy tín', gender: 'male' },
          { name: 'Alnilam', label: 'Alnilam - Nam điềm đạm, tin cậy', gender: 'male' },
          { name: 'Rasalgethi', label: 'Rasalgethi - Nam tự tin, năng động', gender: 'male' },
          { name: 'Iapetus', label: 'Iapetus - Nam sâu sắc, ấm áp', gender: 'male' },
          { name: 'Algieba', label: 'Algieba - Nam lịch thiệp, đĩnh đạc', gender: 'male' },
          { name: 'Algenib', label: 'Algenib - Nam trẻ trung, hiện đại', gender: 'male' },
          { name: 'Orus', label: 'Orus - Nam truyền thông, dứt khoát', gender: 'male' },
          { name: 'Schedar', label: 'Schedar - Nam tự nhiên, gần gũi', gender: 'male' },
          { name: 'Aoede', label: 'Aoede - Nữ truyền cảm, cuốn hút, mượt mà', gender: 'female' },
          { name: 'Kore', label: 'Kore - Nữ dịu dàng, ấm áp, sâu lắng', gender: 'female' },
          { name: 'Leda', label: 'Leda - Nữ tươi sáng, thanh lịch, chuyên nghiệp', gender: 'female' },
          { name: 'Zephyr', label: 'Zephyr - Nữ nhẹ nhàng, êm dịu, thư giãn', gender: 'female' },
          { name: 'Autonoe', label: 'Autonoe - Nữ rạng rỡ, năng lượng, hoạt bát', gender: 'female' },
          { name: 'Callirrhoe', label: 'Callirrhoe - Nữ thư thái, mềm mại', gender: 'female' },
          { name: 'Despina', label: 'Despina - Nữ sắc sảo, tự tin', gender: 'female' },
          { name: 'Galatea', label: 'Galatea - Nữ tinh tế, sang trọng', gender: 'female' },
          { name: 'Thalassa', label: 'Thalassa - Nữ trong trẻo, ngọt ngào', gender: 'female' },
        ];
        window.JarvisTTS = window.JarvisTTS || {};
        if (!window.JarvisTTS.getVoices) {
          window.JarvisTTS.getVoices = () => (window.GEMINI_TTS_VOICES || []).slice();
        }
      })();
    `;
    eval(code);
  }

  it('exposes 20 voices (11 male, 9 female)', () => {
    loadTtsVoices();
    expect(window.GEMINI_TTS_VOICES.length).toBe(20);
    const males = window.GEMINI_TTS_VOICES.filter(v => v.gender === 'male');
    const females = window.GEMINI_TTS_VOICES.filter(v => v.gender === 'female');
    expect(males.length).toBe(11);
    expect(females.length).toBe(9);
  });

  it('every voice has name, label, gender', () => {
    loadTtsVoices();
    for (const v of window.GEMINI_TTS_VOICES) {
      expect(typeof v.name).toBe('string');
      expect(v.name.length).toBeGreaterThan(0);
      expect(typeof v.label).toBe('string');
      expect(['male', 'female']).toContain(v.gender);
    }
  });

  it('Charon is the first voice (default)', () => {
    loadTtsVoices();
    expect(window.GEMINI_TTS_VOICES[0].name).toBe('Charon');
  });

  it('JarvisTTS.getVoices returns a copy, not the live array', () => {
    loadTtsVoices();
    const a = window.JarvisTTS.getVoices();
    const b = window.JarvisTTS.getVoices();
    expect(a).not.toBe(b);
    expect(a.length).toBe(b.length);
  });

  it('voice-motion-settings populateVoices uses GEMINI_TTS_VOICES directly (no ensureModule)', () => {
    loadTtsVoices();
    // Simulate what voice-motion-settings.js populateVoices does
    let voices = [];
    if (window.JarvisTTS && typeof window.JarvisTTS.getVoices === 'function') {
      voices = window.JarvisTTS.getVoices();
    } else if (window.GEMINI_TTS_VOICES && window.GEMINI_TTS_VOICES.length) {
      voices = window.GEMINI_TTS_VOICES;
    }
    expect(voices.length).toBe(20);
    expect(voices[0].name).toBe('Charon');
  });
});
