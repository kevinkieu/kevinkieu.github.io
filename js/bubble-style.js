/* ==========================================================================
   Jarvis AI - Bubble Style (P2 remainder)
   Kiểu bong bóng: Mặc định / Bo tròn nhiều / Vuông/gọn.
   Lưu localStorage `jarvis_bubble_style`. Pure logic export để unit-test.
   ========================================================================== */

export const BUBBLE_STYLE_KEY = 'jarvis_bubble_style';
export const DEFAULT_BUBBLE_STYLE = 'default';
export const BUBBLE_STYLES = [
  { id: 'default', label: 'Mặc định' },
  { id: 'round', label: 'Bo tròn nhiều' },
  { id: 'sharp', label: 'Vuông/gọn' },
];
export const BUBBLE_STYLE_IDS = BUBBLE_STYLES.map(s => s.id);

const RADIUS_MAP = {
  default: '',
  round: '28px',
  sharp: '8px',
};

export function normalizeBubbleStyle(value) {
  let raw = value;
  if (raw && typeof raw === 'object') {
    raw = raw.style || raw.id || raw.value || raw.bubbleStyle || '';
  }
  raw = String(raw == null ? '' : raw)
    .trim()
    .toLowerCase();
  if (!raw) return DEFAULT_BUBBLE_STYLE;
  // alias tiếng Việt / không dấu
  if (raw === 'mac-dinh' || raw === 'macdinh' || raw === 'default') raw = 'default';
  if (raw === 'round' || raw === 'rounder' || raw === 'bo-tron' || raw === 'botron') raw = 'round';
  if (raw === 'sharp' || raw === 'square' || raw === 'vuong' || raw === 'gon') raw = 'sharp';
  return BUBBLE_STYLE_IDS.indexOf(raw) !== -1 ? raw : DEFAULT_BUBBLE_STYLE;
}

export function parseBubbleStyle(raw) {
  if (raw == null || raw === '') return DEFAULT_BUBBLE_STYLE;
  if (typeof raw === 'string') {
    const s = raw.trim();
    if (!s) return DEFAULT_BUBBLE_STYLE;
    try {
      const obj = JSON.parse(s);
      if (obj && typeof obj === 'object')
        return normalizeBubbleStyle(obj.style || obj.id || obj.value || obj);
    } catch (_) {}
    return normalizeBubbleStyle(s);
  }
  if (typeof raw === 'object') return normalizeBubbleStyle(raw.style || raw.id || raw.value || raw);
  return DEFAULT_BUBBLE_STYLE;
}

export function serializeBubbleStyle(style) {
  return normalizeBubbleStyle(style);
}

export function defaultBubbleStyle() {
  return DEFAULT_BUBBLE_STYLE;
}

export function bubbleStyleRadius(style) {
  const s = normalizeBubbleStyle(style);
  return RADIUS_MAP[s] || '';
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

function applyRadius(style) {
  try {
    if (typeof document === 'undefined' || !document.documentElement) return;
    const r = bubbleStyleRadius(style);
    if (r) document.documentElement.style.setProperty('--bubble-border-radius', r);
    else document.documentElement.style.removeProperty('--bubble-border-radius');
  } catch (_) {}
  try {
    if (typeof document !== 'undefined' && document.body) {
      BUBBLE_STYLE_IDS.forEach(id => document.body.classList.remove('bubble-style-' + id));
      document.body.classList.add('bubble-style-' + normalizeBubbleStyle(style));
    }
  } catch (_) {}
}

function bindUiEvents() {
  if (typeof document === 'undefined') return;
  if (window.__jarvisBubbleStyleUiBound) return;
  window.__jarvisBubbleStyleUiBound = true;
  document.addEventListener('click', e => {
    const btn =
      e.target && e.target.closest ? e.target.closest('[data-bubble-style-option]') : null;
    if (!btn) return;
    e.preventDefault();
    try {
      api.setStyle(btn.getAttribute('data-bubble-style-option'), true);
      syncUI();
    } catch (_) {}
  });
  document.addEventListener('jarvis:partial-injected', e => {
    if (e && e.detail && e.detail.name === 'settings') setTimeout(syncUI, 0);
  });
}

function syncUI() {
  if (typeof document === 'undefined') return;
  const cur = api.getStyle();
  document.querySelectorAll('[data-bubble-style-option]').forEach(btn => {
    const val = btn.getAttribute('data-bubble-style-option');
    const active = val === cur;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

// expose syncUI on api later via patch below
function _expose() {}

const api = {
  KEY: BUBBLE_STYLE_KEY,
  STYLES: BUBBLE_STYLES,
  IDS: BUBBLE_STYLE_IDS,
  DEFAULT: DEFAULT_BUBBLE_STYLE,
  normalize: normalizeBubbleStyle,
  parse: parseBubbleStyle,
  serialize: serializeBubbleStyle,
  defaults: defaultBubbleStyle,
  radiusOf: bubbleStyleRadius,

  readStyle() {
    const storage = getLs();
    let raw = null;
    try {
      raw = storage ? storage.getItem(BUBBLE_STYLE_KEY) : null;
    } catch (_) {
      raw = null;
    }
    return parseBubbleStyle(raw);
  },

  writeStyle(style) {
    const s = normalizeBubbleStyle(style);
    const storage = getLs();
    try {
      if (storage) storage.setItem(BUBBLE_STYLE_KEY, s);
    } catch (_) {}
    return s;
  },

  applyStyle(style, persist = false) {
    const s = normalizeBubbleStyle(style);
    applyRadius(s);
    if (persist) this.writeStyle(s);
    try {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('jarvis:bubble-style-changed', { detail: { style: s } })
        );
      }
    } catch (_) {}
    return s;
  },

  setStyle(style, persist = true) {
    const s = normalizeBubbleStyle(style);
    applyRadius(s);
    if (persist) this.writeStyle(s);
    try {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('jarvis:bubble-style-changed', { detail: { style: s } })
        );
      }
    } catch (_) {}
    return s;
  },

  getStyle() {
    return this.readStyle();
  },
  syncUI,
};

if (typeof window !== 'undefined') {
  window.JarvisBubbleStyle = api;
  bindUiEvents();
  const run = () => {
    try {
      const s = api.readStyle();
      api.applyStyle(s, false);
      api.writeStyle(s);
      syncUI();
    } catch (_) {}
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
}

export default api;
