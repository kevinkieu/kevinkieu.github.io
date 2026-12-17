/* ==========================================================================
   Jarvis AI - Focus Mode (P2 remainder)
   Chế độ tập trung: ẩn chrome phụ, chỉ còn hội thoại + composer input/send
   + nút thoát rõ ràng. Lưu localStorage `jarvis_focus_mode`.
   ========================================================================== */

export const FOCUS_MODE_KEY = 'jarvis_focus_mode';

export function normalizeFocusMode(value) {
  if (value === true || value === 1) return true;
  const s = String(value == null ? '' : value)
    .trim()
    .toLowerCase();
  return s === 'true' || s === '1' || s === 'yes' || s === 'on';
}

export function parseFocusMode(raw) {
  if (raw == null || raw === '') return false;
  if (typeof raw === 'boolean') return raw;
  if (typeof raw === 'string') {
    const s = raw.trim();
    if (!s) return false;
    try {
      const obj = JSON.parse(s);
      if (typeof obj === 'boolean') return obj;
      if (obj && typeof obj === 'object') {
        if (Object.prototype.hasOwnProperty.call(obj, 'enabled'))
          return normalizeFocusMode(obj.enabled);
        if (Object.prototype.hasOwnProperty.call(obj, 'value'))
          return normalizeFocusMode(obj.value);
        if (Object.prototype.hasOwnProperty.call(obj, 'focusMode'))
          return normalizeFocusMode(obj.focusMode);
      }
    } catch (_) {}
    return normalizeFocusMode(s);
  }
  if (typeof raw === 'object') {
    if (Object.prototype.hasOwnProperty.call(raw, 'enabled'))
      return normalizeFocusMode(raw.enabled);
    if (Object.prototype.hasOwnProperty.call(raw, 'value')) return normalizeFocusMode(raw.value);
    if (Object.prototype.hasOwnProperty.call(raw, 'focusMode'))
      return normalizeFocusMode(raw.focusMode);
  }
  return false;
}

export function serializeFocusMode(value) {
  return normalizeFocusMode(value) ? 'true' : 'false';
}

export function defaultFocusMode() {
  return false;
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

function ensureExitButton() {
  try {
    if (typeof document === 'undefined') return null;
    let btn = document.getElementById('focus-mode-exit');
    if (btn) return btn;
    btn = document.createElement('button');
    btn.id = 'focus-mode-exit';
    btn.type = 'button';
    btn.textContent = '✕ Thoát tập trung';
    btn.setAttribute('aria-label', 'Thoát chế độ tập trung');
    btn.style.cssText =
      'position:fixed;top:8px;right:8px;z-index:9999;display:none;align-items:center;gap:6px;padding:8px 12px;border-radius:10px;border:1px solid var(--border,#ccc);background:var(--bg-card,#fff);color:var(--text-main,#111);font-size:0.85em;cursor:pointer;box-shadow:var(--shadow-sm,0 2px 6px rgba(0,0,0,.15));';
    btn.addEventListener('click', () => {
      try {
        api.set(false);
      } catch (_) {}
    });
    (document.body || document.documentElement).appendChild(btn);
    return btn;
  } catch (_) {
    return null;
  }
}

function applyMode(enabled) {
  const on = !!enabled;
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.classList.toggle('focus-mode', on);
    }
  } catch (_) {}
  try {
    if (typeof document !== 'undefined' && document.body) {
      document.body.classList.toggle('focus-mode', on);
    }
  } catch (_) {}
  try {
    const btn = ensureExitButton();
    if (btn) btn.style.display = on ? 'flex' : 'none';
  } catch (_) {}
}

const api = {
  KEY: FOCUS_MODE_KEY,
  DEFAULT: false,
  normalize: normalizeFocusMode,
  parse: parseFocusMode,
  serialize: serializeFocusMode,
  defaults: defaultFocusMode,

  readMode() {
    const storage = getLs();
    let raw = null;
    try {
      raw = storage ? storage.getItem(FOCUS_MODE_KEY) : null;
    } catch (_) {
      raw = null;
    }
    return parseFocusMode(raw);
  },

  writeMode(enabled) {
    const v = normalizeFocusMode(enabled) ? 'true' : 'false';
    const storage = getLs();
    try {
      if (storage) storage.setItem(FOCUS_MODE_KEY, v);
    } catch (_) {}
    return normalizeFocusMode(v);
  },

  applyMode(enabled, persist = false) {
    const on = normalizeFocusMode(enabled);
    applyMode(on);
    if (persist) this.writeMode(on);
    try {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('jarvis:focus-mode-changed', { detail: { enabled: on } })
        );
      }
    } catch (_) {}
    return on;
  },

  set(enabled, persist = true) {
    const on = normalizeFocusMode(enabled);
    applyMode(on);
    if (persist) this.writeMode(on);
    try {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(
          new CustomEvent('jarvis:focus-mode-changed', { detail: { enabled: on } })
        );
      }
    } catch (_) {}
    return on;
  },

  toggle() {
    return this.set(!this.readMode(), true);
  },

  getMode() {
    return this.readMode();
  },
};

function syncFocusUI() {
  try {
    const cb = document.getElementById('focus-mode-toggle');
    if (cb) cb.checked = api.readMode();
  } catch (_) {}
}

function bindFocusUI() {
  if (typeof document === 'undefined') return;
  if (window.__jarvisFocusModeUiBound) return;
  window.__jarvisFocusModeUiBound = true;
  document.addEventListener('change', e => {
    const t = e.target;
    if (t && t.id === 'focus-mode-toggle') {
      api.set(!!t.checked, true);
      syncFocusUI();
    }
  });
  document.addEventListener('jarvis:partial-injected', e => {
    if (e && e.detail && e.detail.name === 'settings') setTimeout(syncFocusUI, 0);
  });
}

if (typeof window !== 'undefined') {
  window.JarvisFocusMode = api;
  bindFocusUI();
  try {
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && api.readMode()) {
        e.preventDefault();
        api.set(false);
      }
    });
  } catch (_) {}
  const run = () => {
    try {
      const on = api.readMode();
      api.applyMode(on, false);
      api.writeMode(on);
      ensureExitButton();
      syncFocusUI();
    } catch (_) {}
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run, { once: true });
  } else {
    run();
  }
}

export default api;
