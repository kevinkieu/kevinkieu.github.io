/* ==========================================================================
   Jarvis AI - Theme Studio (P1 slice 1 + slice 2)
   - Preset packs: Mặc định, Minimal, Cyberpunk, Nature, Pastel, AMOLED, Sepia.
   - Dynamic color từ ảnh nền: package = 'dynamic' + palette tokens sinh bởi
     js/dynamic-color.js, áp dụng qua <style id="jarvis-dynamic-theme">.
   - Lưu localStorage `jarvis_theme_pack_v1` dạng JSON config (tương thích
     ngược với chuỗi preset cũ), vào backup JSON và Gist sync. Chỉ palette +
     thiết lập ảnh nền được sync; ảnh gốc lưu cục bộ IndexedDB, không sync.
   - Pure logic export để unit-test.
   ========================================================================== */

import { parseColor } from './dynamic-color.js';

export const THEME_PACK_KEY = 'jarvis_theme_pack_v1';
export const DEFAULT_THEME_PACK = 'default';
export const DYNAMIC_THEME_PACK = 'dynamic';

export const THEME_PACKS = [
  {
    id: 'default',
    label: 'Mặc định',
    preview: { bg: '#f5f8fd', accent: '#2563eb', text: '#0f172a' },
  },
  {
    id: 'minimal',
    label: 'Minimal',
    preview: { bg: '#fafafa', accent: '#18181b', text: '#18181b' },
  },
  {
    id: 'cyberpunk',
    label: 'Cyberpunk',
    preview: { bg: '#050816', accent: '#00ffff', text: '#e0f7ff' },
  },
  { id: 'nature', label: 'Nature', preview: { bg: '#f0fdf4', accent: '#16a34a', text: '#14532d' } },
  { id: 'pastel', label: 'Pastel', preview: { bg: '#fdf2f8', accent: '#ec4899', text: '#831843' } },
  { id: 'amoled', label: 'AMOLED', preview: { bg: '#000000', accent: '#4f8cff', text: '#f8fafc' } },
  { id: 'sepia', label: 'Sepia', preview: { bg: '#fdf6e3', accent: '#b8860b', text: '#3d2b1f' } },
];

export const THEME_PACK_IDS = THEME_PACKS.map(p => p.id);

export const DEFAULT_WALLPAPER_PREFS = {
  enabled: true,
  dim: 0.35,
  blur: 8,
};

export const DYNAMIC_TOKEN_KEYS = [
  '--bg-main',
  '--bg-sidebar',
  '--bg-card',
  '--bg-elevated',
  '--bg-glass',
  '--bg-glass-strong',
  '--bg-input',
  '--bg-hover',
  '--bg-active',
  '--border',
  '--border-strong',
  '--border-glass',
  '--border-focus',
  '--text-main',
  '--text-secondary',
  '--text-muted',
  '--text-link',
  '--primary',
  '--primary-hover',
  '--primary-container',
  '--primary-glow',
  '--primary-text',
  '--accent',
  '--accent-hover',
  '--glass-surface',
  '--glass-border',
  '--glass-highlight',
  '--glass-shadow',
  '--brand-gradient',
  '--brand-gradient-soft',
  '--ambient-bg',
  '--shadow-glow',
];

const ALIASES = {
  'mac-dinh': 'default',
  macdinh: 'default',
  'mặc-định': 'default',
  default: 'default',
  theme: 'default',
  'tu-dong': 'dynamic',
  tudong: 'dynamic',
  'tự-động': 'dynamic',
  dynamic: 'dynamic',
  auto: 'dynamic',
  wallpaper: 'dynamic',
};

export function normalizeThemePack(value) {
  let raw = value;
  if (raw && typeof raw === 'object') {
    raw = raw.pack || raw.id || raw.value || raw.themePack || '';
  }
  raw = String(raw == null ? '' : raw)
    .trim()
    .toLowerCase();
  if (!raw) return DEFAULT_THEME_PACK;
  if (ALIASES[raw]) raw = ALIASES[raw];
  raw = raw.replace(/[\s_]+/g, '-');
  if (ALIASES[raw]) raw = ALIASES[raw];
  return THEME_PACK_IDS.indexOf(raw) !== -1 || raw === DYNAMIC_THEME_PACK
    ? raw
    : DEFAULT_THEME_PACK;
}

export function parseThemePack(raw) {
  if (typeof raw === 'string') {
    const s = raw.trim();
    if (!s) return DEFAULT_THEME_PACK;
    try {
      const obj = JSON.parse(s);
      if (obj && typeof obj === 'object') {
        return normalizeThemePack(obj.pack || obj.id || obj.value || obj.themePack || obj);
      }
    } catch (_) {}
    return normalizeThemePack(s);
  }
  if (raw && typeof raw === 'object') {
    return normalizeThemePack(raw.pack || raw.id || raw.value || raw.themePack || raw);
  }
  return DEFAULT_THEME_PACK;
}

export function serializeThemePack(pack) {
  return normalizeThemePack(pack);
}

export function defaultThemePack() {
  return DEFAULT_THEME_PACK;
}

const SAFE_VALUE_RE = /^[^;{}<>]+$/;

function sanitizeTokenValue(value) {
  const v = String(value == null ? '' : value).trim();
  if (!v || v.length > 240) return '';
  if (!SAFE_VALUE_RE.test(v)) return '';
  if (/url\s*\(/i.test(v) || /expression\s*\(/i.test(v)) return '';
  return v;
}

function normalizeTokenMap(map) {
  if (!map || typeof map !== 'object' || Array.isArray(map)) return null;
  const out = {};
  for (const key of DYNAMIC_TOKEN_KEYS) {
    if (!Object.prototype.hasOwnProperty.call(map, key)) continue;
    const safe = sanitizeTokenValue(map[key]);
    if (safe) out[key] = safe;
  }
  return Object.keys(out).length ? out : null;
}

export function normalizePalette(palette) {
  if (!palette || typeof palette !== 'object' || Array.isArray(palette)) return null;
  const seedColor = parseColor(palette.seed);
  if (!seedColor) return null;
  const light = normalizeTokenMap(palette.light);
  const dark = normalizeTokenMap(palette.dark);
  if (!light || !dark) return null;
  if (!light['--primary'] || !light['--bg-main']) return null;
  if (!dark['--primary'] || !dark['--bg-main']) return null;
  const swatches = [];
  if (Array.isArray(palette.swatches)) {
    for (const sw of palette.swatches) {
      const c = parseColor(sw);
      if (c && swatches.length < 8) {
        const hex = '#' + [c.r, c.g, c.b].map(n => n.toString(16).padStart(2, '0')).join('');
        if (swatches.indexOf(hex) === -1) swatches.push(hex);
      }
    }
  }
  const seed =
    '#' +
    [seedColor.r, seedColor.g, seedColor.b].map(n => n.toString(16).padStart(2, '0')).join('');
  return { seed, swatches, light, dark };
}

export function normalizeWallpaperPrefs(prefs) {
  const src = prefs && typeof prefs === 'object' ? prefs : {};
  const rawDim = Number(src.dim);
  const rawBlur = Number(src.blur);
  const dim = Number.isFinite(rawDim)
    ? Math.round(Math.min(0.8, Math.max(0, rawDim)) * 100) / 100
    : DEFAULT_WALLPAPER_PREFS.dim;
  const blur = Number.isFinite(rawBlur)
    ? Math.round(Math.min(24, Math.max(0, rawBlur)) * 10) / 10
    : DEFAULT_WALLPAPER_PREFS.blur;
  const enabled = src.enabled === undefined ? DEFAULT_WALLPAPER_PREFS.enabled : !!src.enabled;
  return { enabled, dim, blur };
}

export function defaultThemeConfig() {
  return {
    v: 1,
    pack: DEFAULT_THEME_PACK,
    palette: null,
    wallpaper: { ...DEFAULT_WALLPAPER_PREFS },
  };
}

export function parseThemeConfig(raw) {
  const base = defaultThemeConfig();
  if (raw == null || raw === '') return base;
  let obj = raw;
  if (typeof raw === 'string') {
    const s = raw.trim();
    if (!s) return base;
    if (s.charAt(0) === '{' || s.charAt(0) === '[') {
      try {
        obj = JSON.parse(s);
      } catch (_) {
        return base;
      }
    } else {
      const pack = normalizeThemePack(s);
      return { ...base, pack };
    }
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return base;
  const palette = normalizePalette(obj.palette);
  let pack = normalizeThemePack(obj.pack || obj.id || obj.value || obj.themePack);
  if (pack === DYNAMIC_THEME_PACK && !palette) pack = DEFAULT_THEME_PACK;
  const wallpaper = normalizeWallpaperPrefs(
    obj.wallpaper && typeof obj.wallpaper === 'object' ? obj.wallpaper : obj
  );
  return { v: 1, pack, palette, wallpaper };
}

export function serializeThemeConfig(config) {
  const cfg = parseThemeConfig(config);
  return JSON.stringify(cfg);
}

export function buildDynamicCSS(palette) {
  const p = normalizePalette(palette);
  if (!p) return '';
  const block = map =>
    Object.keys(map)
      .map(key => `${key}:${map[key]};`)
      .join('');
  return [
    "html[data-theme-pack='dynamic'][data-theme='light'],html[data-theme-pack='dynamic'][data-theme='sepia']{" +
      block(p.light) +
      '}',
    "html[data-theme-pack='dynamic'][data-theme='dark'],html[data-theme-pack='dynamic'][data-theme='amoled']{" +
      block(p.dark) +
      '}',
  ].join('\n');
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

let currentConfig = defaultThemeConfig();
let currentPack = DEFAULT_THEME_PACK;

function applyAttribute(pack) {
  try {
    if (typeof document === 'undefined' || !document.documentElement) return;
    const p = normalizeThemePack(pack);
    if (p === 'default') {
      try {
        delete document.documentElement.dataset.themePack;
      } catch (_) {
        document.documentElement.removeAttribute('data-theme-pack');
      }
    } else {
      document.documentElement.setAttribute('data-theme-pack', p);
    }
  } catch (_) {}
}

function ensureDynamicStyle(cfg) {
  try {
    if (typeof document === 'undefined' || !document.documentElement) return;
    let el = document.getElementById('jarvis-dynamic-theme');
    if (!el) {
      el = document.createElement('style');
      el.id = 'jarvis-dynamic-theme';
      (document.head || document.documentElement).appendChild(el);
    }
    const css =
      cfg && cfg.pack === DYNAMIC_THEME_PACK && cfg.palette ? buildDynamicCSS(cfg.palette) : '';
    if (el.textContent !== css) el.textContent = css;
  } catch (_) {}
}

function applyWallpaperVars(cfg) {
  try {
    if (typeof document === 'undefined' || !document.documentElement) return;
    const root = document.documentElement;
    const wp = normalizeWallpaperPrefs(cfg && cfg.wallpaper);
    root.style.setProperty('--wallpaper-dim', String(wp.dim));
    root.style.setProperty('--wallpaper-blur', wp.blur + 'px');
    root.setAttribute('data-wallpaper-pref', wp.enabled ? 'on' : 'off');
  } catch (_) {}
}

function writeConfig(config) {
  const cfg = parseThemeConfig(config);
  const storage = getLs();
  try {
    if (storage) storage.setItem(THEME_PACK_KEY, serializeThemeConfig(cfg));
  } catch (_) {}
  return cfg;
}

function readConfig() {
  const storage = getLs();
  let raw = null;
  try {
    raw = storage ? storage.getItem(THEME_PACK_KEY) : null;
  } catch (_) {
    raw = null;
  }
  return parseThemeConfig(raw);
}

function readPack() {
  return parseThemeConfig(readConfig()).pack;
}

function writePack(pack) {
  const p = normalizeThemePack(pack);
  const next = { ...currentConfig, pack: p };
  if (p === DYNAMIC_THEME_PACK && !next.palette) next.pack = DEFAULT_THEME_PACK;
  currentConfig = writeConfig(next);
  return p;
}

function bindUiEvents() {
  if (typeof document === 'undefined') return;
  if (window.__jarvisThemePackUiBound) return;
  window.__jarvisThemePackUiBound = true;
  document.addEventListener('click', e => {
    const btn = e.target && e.target.closest ? e.target.closest('[data-theme-pack-option]') : null;
    if (!btn) return;
    e.preventDefault();
    api.applyPack(btn.getAttribute('data-theme-pack-option'), true);
  });
  document.addEventListener('jarvis:partial-injected', e => {
    if (e && e.detail && e.detail.name === 'settings') setTimeout(syncUI, 0);
  });
  window.addEventListener('jarvis:wallpaper-state', () => scheduleSyncUI());
}

function scheduleSyncUI() {
  if (typeof setTimeout === 'function') setTimeout(syncUI, 0);
  else syncUI();
}

function syncUI() {
  if (typeof document === 'undefined') return;
  const cur = normalizeThemePack(currentPack || readPack());
  document.querySelectorAll('[data-theme-pack-option]').forEach(btn => {
    const val = normalizeThemePack(btn.getAttribute('data-theme-pack-option'));
    const active = val === cur;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  const label = document.getElementById('theme-pack-current-label');
  if (label) {
    const found = THEME_PACKS.find(p => p.id === cur);
    label.textContent = found
      ? found.label
      : cur === DYNAMIC_THEME_PACK
        ? 'Tự động theo ảnh nền'
        : 'Mặc định';
  }
  try {
    const pal = currentConfig && currentConfig.palette;
    const light = pal && pal.light;
    const set = (id, prop, val) => {
      const el = document.getElementById(id);
      if (el && val) el.style[prop] = val;
    };
    if (light) {
      set('dynamic-preview-bg', 'background', light['--bg-main'] || '');
      const dots = document.querySelectorAll('[data-dynamic-swatch]');
      const colors = [light['--primary'], light['--accent'], light['--text-main']].filter(Boolean);
      dots.forEach((dot, i) => {
        if (colors[i]) dot.style.background = colors[i];
      });
    }
  } catch (_) {}
}

function applyConfig(config, persist = true) {
  const cfg = parseThemeConfig(config);
  if (cfg.pack === DYNAMIC_THEME_PACK && !cfg.palette) cfg.pack = DEFAULT_THEME_PACK;
  currentConfig = cfg;
  currentPack = cfg.pack;
  applyAttribute(currentPack);
  ensureDynamicStyle(cfg);
  applyWallpaperVars(cfg);
  if (persist) writeConfig(cfg);
  try {
    if (typeof window !== 'undefined' && window.JarvisAccent && window.JarvisAccent.applyAccent) {
      window.JarvisAccent.applyAccent(window.JarvisAccent.getAccent());
    }
  } catch (_) {}
  syncUI();
  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('jarvis:theme-pack-changed', {
          detail: { pack: currentPack, config: cfg },
        })
      );
    }
  } catch (_) {}
  return currentPack;
}

function applyStored(persist = false) {
  const cfg = readConfig();
  applyConfig(cfg, persist);
  return cfg;
}

function updateConfig(patch, persist = true) {
  const base = parseThemeConfig(currentConfig);
  const src = patch && typeof patch === 'object' ? patch : {};
  const next = {
    ...base,
    ...src,
    wallpaper:
      src.wallpaper && typeof src.wallpaper === 'object'
        ? normalizeWallpaperPrefs({ ...base.wallpaper, ...src.wallpaper })
        : base.wallpaper,
    palette: Object.prototype.hasOwnProperty.call(src, 'palette') ? src.palette : base.palette,
  };
  return applyConfig(next, persist);
}

const api = {
  KEY: THEME_PACK_KEY,
  PACKS: THEME_PACKS,
  IDS: THEME_PACK_IDS,
  DEFAULT: DEFAULT_THEME_PACK,
  DYNAMIC: DYNAMIC_THEME_PACK,
  WALLPAPER_DEFAULTS: DEFAULT_WALLPAPER_PREFS,
  normalize: normalizeThemePack,
  parse: parseThemePack,
  serialize: serializeThemePack,
  defaults: defaultThemePack,
  parseConfig: parseThemeConfig,
  serializeConfig: serializeThemeConfig,
  defaultConfig: defaultThemeConfig,
  normalizePalette,
  normalizeWallpaperPrefs,
  buildDynamicCSS,

  readPack,
  writePack,
  readConfig,
  applyConfig,
  applyStored,
  updateConfig,
  setWallpaperPrefs(prefs, persist = true) {
    return updateConfig({ wallpaper: prefs }, persist);
  },
  setPalette(palette, persist = true) {
    return updateConfig({ palette }, persist);
  },
  setDynamic(palette, persist = true) {
    const pal = palette === undefined ? currentConfig.palette : palette;
    return updateConfig({ palette: pal, pack: DYNAMIC_THEME_PACK }, persist);
  },
  getConfig() {
    return parseThemeConfig(currentConfig);
  },
  getPack() {
    return normalizeThemePack(currentPack);
  },
  applyPack(pack, persist = true) {
    const p = normalizeThemePack(pack);
    const next = { ...parseThemeConfig(currentConfig), pack: p };
    if (p === DYNAMIC_THEME_PACK && !next.palette) {
      next.pack = DEFAULT_THEME_PACK;
      currentConfig = next;
      applyConfig(next, persist);
      return DEFAULT_THEME_PACK;
    }
    applyConfig(next, persist);
    return p;
  },
  setPack(pack) {
    return this.applyPack(pack, true);
  },
  syncUI,
};

if (typeof window !== 'undefined') {
  window.JarvisThemePack = api;
  bindUiEvents();
  const initial = readConfig();
  // Áp dụng đồng bộ: attribute + dynamic CSS + biến wallpaper cho first paint.
  currentConfig = initial;
  currentPack = initial.pack;
  applyAttribute(currentPack);
  ensureDynamicStyle(initial);
  applyWallpaperVars(initial);
  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      () => {
        applyAttribute(currentPack);
        ensureDynamicStyle(currentConfig);
        applyWallpaperVars(currentConfig);
        syncUI();
      },
      { once: true }
    );
  } else {
    setTimeout(() => {
      applyAttribute(currentPack);
      ensureDynamicStyle(currentConfig);
      applyWallpaperVars(currentConfig);
      syncUI();
    }, 0);
  }
}

export default api;
