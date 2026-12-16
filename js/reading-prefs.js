/* ==========================================================================
   Jarvis AI - Reading Prefs (P2 slice 1)
   Cỡ chữ tin nhắn, mật độ (compact/comfortable), lưu trong MỘT object
   localStorage key `jarvis_reading_prefs`. Pure logic export để unit-test.
   ========================================================================== */

export const READING_PREFS_KEY = 'jarvis_reading_prefs';
export const FONT_SIZE_MIN = 14;
export const FONT_SIZE_MAX = 20;
export const FONT_SIZE_DEFAULT = 16;
export const DENSITY_DEFAULT = 'comfortable';
export const DENSITIES = ['compact', 'comfortable'];

export function clampFontSize(value) {
  const n = parseInt(value, 10);
  if (!Number.isFinite(n)) return FONT_SIZE_DEFAULT;
  if (n < FONT_SIZE_MIN) return FONT_SIZE_MIN;
  if (n > FONT_SIZE_MAX) return FONT_SIZE_MAX;
  return n;
}

export function normalizeDensity(value) {
  const v = String(value == null ? '' : value)
    .trim()
    .toLowerCase();
  return v === 'compact' ? 'compact' : 'comfortable';
}

export function parseReadingPrefs(raw) {
  let obj = {};
  if (typeof raw === 'string') {
    const s = raw.trim();
    if (s) {
      try {
        obj = JSON.parse(s);
      } catch (_) {
        obj = {};
      }
    }
  } else if (raw && typeof raw === 'object') {
    obj = raw;
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) obj = {};
  return {
    fontSize: clampFontSize(obj.fontSize),
    density: normalizeDensity(obj.density),
  };
}

export function serializeReadingPrefs(prefs) {
  return JSON.stringify(parseReadingPrefs(prefs));
}

export function defaultReadingPrefs() {
  return { fontSize: FONT_SIZE_DEFAULT, density: DENSITY_DEFAULT };
}

const getLs = () => {
  try {
    if (typeof window !== 'undefined' && window.ls) return window.ls;
  } catch (_) {}
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch (_) {
    return null;
  }
};

function applyFontSizeCss(sz) {
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.style.setProperty('--chat-font-size', sz + 'px');
    }
  } catch (_) {}
  try {
    const lbl = document.getElementById('font-size-label');
    if (lbl) lbl.textContent = sz + 'px';
  } catch (_) {}
  try {
    const slider = document.getElementById('chat-font-size-slider');
    if (slider) slider.value = String(sz);
  } catch (_) {}
}

function applyDensityClass(density) {
  try {
    if (typeof document === 'undefined' || !document.body) return;
    const compact = density === 'compact';
    document.body.classList.toggle('density-compact', compact);
    document.body.classList.toggle('compact-ui', compact);
  } catch (_) {}
}

const api = {
  KEY: READING_PREFS_KEY,
  MIN: FONT_SIZE_MIN,
  MAX: FONT_SIZE_MAX,
  DEFAULT_FONT_SIZE: FONT_SIZE_DEFAULT,
  DEFAULT_DENSITY: DENSITY_DEFAULT,
  clampFontSize,
  normalizeDensity,
  parse: parseReadingPrefs,
  serialize: serializeReadingPrefs,
  defaults: defaultReadingPrefs,

  readPrefs() {
    const storage = getLs();
    let raw = null;
    try {
      raw = storage ? storage.getItem(READING_PREFS_KEY) : null;
    } catch (_) {
      raw = null;
    }
    if (raw) {
      try {
        return parseReadingPrefs(raw);
      } catch (_) {}
    }
    let legacyFont = null;
    let legacyDensity = null;
    try {
      legacyFont = storage ? storage.getItem('chat_font_size') : null;
    } catch (_) {}
    try {
      legacyDensity = storage ? storage.getItem('jarvis_ui_density') : null;
    } catch (_) {}
    const prefs = parseReadingPrefs({ fontSize: legacyFont, density: legacyDensity });
    try {
      if (storage) storage.setItem(READING_PREFS_KEY, JSON.stringify(prefs));
    } catch (_) {}
    return prefs;
  },

  writePrefs(prefs) {
    const p = parseReadingPrefs(prefs);
    const storage = getLs();
    try {
      if (storage) storage.setItem(READING_PREFS_KEY, JSON.stringify(p));
    } catch (_) {}
    try {
      if (storage) storage.setItem('chat_font_size', String(p.fontSize));
    } catch (_) {}
    try {
      if (storage) storage.setItem('jarvis_ui_density', p.density);
    } catch (_) {}
    return p;
  },

  applyFontSize(sz, persist = true) {
    const v = clampFontSize(sz);
    applyFontSizeCss(v);
    try {
      if (typeof window !== 'undefined') window.currentFontSize = v;
    } catch (_) {}
    if (persist) {
      const prefs = this.readPrefs();
      prefs.fontSize = v;
      this.writePrefs(prefs);
    }
    try {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('jarvis:reading-prefs-changed', { detail: { fontSize: v } })
        );
      }
    } catch (_) {}
    return v;
  },

  applyDensity(density, persist = true) {
    const d = normalizeDensity(density);
    applyDensityClass(d);
    if (persist) {
      const prefs = this.readPrefs();
      prefs.density = d;
      this.writePrefs(prefs);
    }
    try {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('jarvis:reading-prefs-changed', { detail: { density: d } })
        );
      }
    } catch (_) {}
    return d;
  },

  applyAll(prefs) {
    const p = parseReadingPrefs(prefs || this.readPrefs());
    this.applyFontSize(p.fontSize, false);
    this.applyDensity(p.density, false);
    this.writePrefs(p);
    return p;
  },

  getPrefs() {
    return this.readPrefs();
  },

  setPrefs(prefs) {
    const p = parseReadingPrefs(prefs);
    this.applyFontSize(p.fontSize, false);
    this.applyDensity(p.density, false);
    this.writePrefs(p);
    return p;
  },

  setFontSize(sz) {
    return this.applyFontSize(sz, true);
  },

  setDensity(density) {
    return this.applyDensity(density, true);
  },
};

if (typeof window !== 'undefined') {
  window.JarvisReadingPrefs = api;
  const run = () => {
    try {
      const p = api.readPrefs();
      api.applyFontSize(p.fontSize, false);
      api.applyDensity(p.density, false);
      api.writePrefs(p);
    } catch (_) {}
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
}

export default api;
