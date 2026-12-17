/* ==========================================================================
   Jarvis AI - Theme Studio Preset Packs (P1 slice 1)
   Gói giao diện sẵn: Mặc định, Minimal, Cyberpunk, Nature, Pastel, AMOLED,
   Sepia. Lưu localStorage `jarvis_theme_pack_v1`, áp dụng qua thuộc tính
   data-theme-pack trên <html> (CSS trong css/theme-packs.css), vào backup JSON
   và Gist sync như các setting khác. Pure logic export để unit-test.
   ========================================================================== */

export const THEME_PACK_KEY = 'jarvis_theme_pack_v1';
export const DEFAULT_THEME_PACK = 'default';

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

const ALIASES = {
  'mac-dinh': 'default',
  macdinh: 'default',
  'mặc-định': 'default',
  default: 'default',
  theme: 'default',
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
  return THEME_PACK_IDS.indexOf(raw) !== -1 ? raw : DEFAULT_THEME_PACK;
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

function writePack(pack) {
  const p = normalizeThemePack(pack);
  const storage = getLs();
  try {
    if (storage) storage.setItem(THEME_PACK_KEY, p);
  } catch (_) {}
  return p;
}

function readPack() {
  const storage = getLs();
  let raw = null;
  try {
    raw = storage ? storage.getItem(THEME_PACK_KEY) : null;
  } catch (_) {
    raw = null;
  }
  if (raw) {
    try {
      return parseThemePack(raw);
    } catch (_) {}
  }
  return DEFAULT_THEME_PACK;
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
    label.textContent = found ? found.label : 'Mặc định';
  }
}

const api = {
  KEY: THEME_PACK_KEY,
  PACKS: THEME_PACKS,
  IDS: THEME_PACK_IDS,
  DEFAULT: DEFAULT_THEME_PACK,
  normalize: normalizeThemePack,
  parse: parseThemePack,
  serialize: serializeThemePack,
  defaults: defaultThemePack,

  readPack,
  writePack,
  getPack() {
    return normalizeThemePack(currentPack);
  },
  applyPack(pack, persist = true) {
    const p = normalizeThemePack(pack);
    currentPack = p;
    applyAttribute(p);
    if (persist) writePack(p);
    syncUI();
    try {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('jarvis:theme-pack-changed', { detail: { pack: p } }));
      }
    } catch (_) {}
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
  currentPack = readPack();
  applyAttribute(currentPack);
  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      () => {
        applyAttribute(currentPack);
        syncUI();
      },
      { once: true }
    );
  } else {
    setTimeout(() => {
      applyAttribute(currentPack);
      syncUI();
    }, 0);
  }
}

export default api;
