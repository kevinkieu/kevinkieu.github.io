import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

let loadCount = 0;

function installGenAIMock() {
  window.GoogleGenAI = class {
    constructor() {
      this.models = {
        generateContent: async () => ({ text: 'Bản tin test' }),
      };
    }
  };
}

function installBrowserMocks() {
  window.localStorage.clear();
  window.localStorage.setItem('jarvis_user_city', 'Hà Nội');
  window.ls = window.localStorage;
  window.showToast = vi.fn();
  window.appConfirm = vi.fn().mockResolvedValue(true);
  window.deobfuscateKey = k => k;
  window.getGoogleKeysList = () => ['test-key'];
  window.getSessionApiKey = () => 'test-key';
  window.AUX_FALLBACK_MODELS = ['gemini-3.5-flash-lite'];
  window.FLASH_LITE_MODEL = 'gemini-3.5-flash-lite';
  window.SAFETY = [];
  window.renderMathInElement = vi.fn();
  window.JarvisRAG = { getAllKnowledge: vi.fn().mockResolvedValue([]) };
  window.Personalization = { buildPromptBlock: () => '' };
  window.executeLiveSearch = vi.fn().mockResolvedValue('');

  delete window.GoogleGenAI;
  loadCount = 0;
  window.ensureGoogleGenAI = vi.fn(async () => {
    loadCount++;
    installGenAIMock();
    return window.GoogleGenAI;
  });

  // mock fetch for weather
  global.fetch = vi.fn(async () => ({
    ok: true,
    json: async () => ({
      current: {
        temperature_2m: 30,
        apparent_temperature: 32,
        relative_humidity_2m: 60,
        weather_code: 0,
        wind_speed_10m: 5,
      },
      daily: {
        temperature_2m_min: [26],
        temperature_2m_max: [34],
      },
    }),
  }));

  document.body.innerHTML = `
    <div id="briefing-loading-state"></div>
    <div id="briefing-content-body"></div>
    <div id="briefing-loading-status"></div>
    <button id="btn-speak-briefing"></button>
    <div id="briefing-date-label"></div>
    <div id="briefing-location-label"></div>
  `;
}

function loadBriefing() {
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/briefing.js'), 'utf8');
  new Function(code)();
}

beforeAll(() => {
  installBrowserMocks();
  loadBriefing();
});

beforeEach(async () => {
  installBrowserMocks();
  // reload not needed; functions already defined but closures capture ls etc. Re-install mocks enough.
  // clear cached briefing
  const todayKey = new Date().toISOString().slice(0, 10);
  localStorage.removeItem('jarvis_briefing_' + todayKey);
  loadCount = 0;
  window.ensureGoogleGenAI = vi.fn(async () => {
    loadCount++;
    installGenAIMock();
    return window.GoogleGenAI;
  });
  delete window.GoogleGenAI;
  vi.clearAllMocks();
  // re-setup fetch
  global.fetch = vi.fn(async () => ({
    ok: true,
    json: async () => ({
      current: {
        temperature_2m: 30,
        apparent_temperature: 32,
        relative_humidity_2m: 60,
        weather_code: 0,
        wind_speed_10m: 5,
      },
      daily: { temperature_2m_min: [26], temperature_2m_max: [34] },
    }),
  }));
});

describe('Briefing lazy-loads GoogleGenAI', () => {
  it('triggers ensureGoogleGenAI and renders when SDK not loaded', async () => {
    delete window.GoogleGenAI;
    loadCount = 0;
    await window.generateDailyBriefing(false);
    expect(window.ensureGoogleGenAI).toHaveBeenCalled();
    expect(loadCount).toBeGreaterThan(0);
    const content = document.getElementById('briefing-content-body');
    expect(content.style.display).toBe('block');
    expect(content.innerHTML).toContain('Bản tin test');
  });

  it('shows clear error and no crash when lazy load fails', async () => {
    delete window.GoogleGenAI;
    const todayKey = new Date().toISOString().slice(0, 10);
    localStorage.removeItem('jarvis_briefing_' + todayKey);
    window.ensureGoogleGenAI = vi.fn(async () => {
      loadCount++;
      throw new Error('network down');
    });
    await window.generateDailyBriefing(false);
    expect(window.ensureGoogleGenAI).toHaveBeenCalled();
    const content = document.getElementById('briefing-content-body');
    expect(content.innerHTML).toContain('Chưa nạp thư viện GoogleGenAI');
  });
});
