/* ==========================================================================
   Jarvis AI - Accent Color Picker (Wave 3A)
   Chọn màu nhấn (preset hoặc màu tùy chỉnh), lưu localStorage và áp dụng
   bằng cách ghi đè các design token trong css/tokens.css (--primary,
   --primary-hover, --primary-container, --primary-glow, --text-link,
   --border-focus, --brand-gradient...). Hoạt động với light/dark/amoled/sepia.
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'jarvis_accent_color';

  const PRESETS = {
    default: {
      label: 'Mặc định',
      color: '#2563eb',
      dark: '#4f8cff',
      accent: '#06b6d4',
      darkAccent: '#38bdf8',
    },
    cyan: {
      label: 'Cyan',
      color: '#0891b2',
      dark: '#22d3ee',
      accent: '#06b6d4',
      darkAccent: '#67e8f9',
    },
    violet: {
      label: 'Tím',
      color: '#7c3aed',
      dark: '#a78bfa',
      accent: '#a855f7',
      darkAccent: '#c4b5fd',
    },
    emerald: {
      label: 'Lục bảo',
      color: '#059669',
      dark: '#34d399',
      accent: '#10b981',
      darkAccent: '#6ee7b7',
    },
    rose: {
      label: 'Hồng',
      color: '#e11d48',
      dark: '#fb7185',
      accent: '#f43f5e',
      darkAccent: '#fda4af',
    },
    amber: {
      label: 'Hổ phách',
      color: '#d97706',
      dark: '#fbbf24',
      accent: '#f59e0b',
      darkAccent: '#fcd34d',
    },
    indigo: {
      label: 'Chàm',
      color: '#4f46e5',
      dark: '#818cf8',
      accent: '#6366f1',
      darkAccent: '#a5b4fc',
    },
  };

  const OVERRIDE_VARS = [
    '--primary',
    '--primary-hover',
    '--primary-container',
    '--primary-glow',
    '--text-link',
    '--border-focus',
    '--brand-gradient',
    '--brand-gradient-soft',
    '--shadow-glow',
  ];

  let currentAccent = 'default';

  function parseHex(hex) {
    let s = String(hex || '').trim();
    if (!s) return null;
    if (s.charAt(0) === '#') s = s.slice(1);
    if (s.length === 3) {
      s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    }
    if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
    return {
      r: parseInt(s.slice(0, 2), 16),
      g: parseInt(s.slice(2, 4), 16),
      b: parseInt(s.slice(4, 6), 16),
    };
  }

  function toHex(rgb) {
    const part = n =>
      Math.max(0, Math.min(255, Math.round(n)))
        .toString(16)
        .padStart(2, '0');
    return '#' + part(rgb.r) + part(rgb.g) + part(rgb.b);
  }

  function mixHex(a, b, weight) {
    const ca = parseHex(a);
    const cb = parseHex(b);
    if (!ca || !cb) return a;
    const w = Math.max(0, Math.min(1, Number(weight) || 0));
    return toHex({
      r: ca.r * (1 - w) + cb.r * w,
      g: ca.g * (1 - w) + cb.g * w,
      b: ca.b * (1 - w) + cb.b * w,
    });
  }

  function rgba(hex, alpha) {
    const c = parseHex(hex) || { r: 37, g: 99, b: 235 };
    const a = Math.max(0, Math.min(1, Number(alpha) || 0));
    return `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`;
  }

  function normalizeAccent(value) {
    const raw = String(value == null ? '' : value)
      .trim()
      .toLowerCase();
    if (!raw) return 'default';
    if (raw === 'default' || raw === 'theme' || raw === 'mac-dinh') return 'default';
    if (PRESETS[raw]) return raw;
    if (/^#?[0-9a-f]{3}$/.test(raw) || /^#?[0-9a-f]{6}$/.test(raw)) {
      const hex = raw.charAt(0) === '#' ? raw : '#' + raw;
      const rgb = parseHex(hex);
      if (rgb) return toHex(rgb);
    }
    return 'default';
  }

  function effectiveTheme() {
    try {
      const t = document.documentElement.getAttribute('data-theme') || 'light';
      if (t === 'dark' || t === 'amoled' || t === 'sepia' || t === 'light') return t;
    } catch (_) {}
    return 'light';
  }

  function buildPalette(accentValue, theme) {
    const accent = normalizeAccent(accentValue);
    if (accent === 'default') return null;
    const isPreset = !!PRESETS[accent];
    const mode = theme === 'dark' || theme === 'amoled' ? 'dark' : 'light';
    const base =
      mode === 'dark'
        ? isPreset
          ? PRESETS[accent].dark
          : mixHex(accent, '#ffffff', 0.18)
        : isPreset
          ? PRESETS[accent].color
          : accent;
    const accentColor =
      mode === 'dark'
        ? isPreset
          ? PRESETS[accent].darkAccent
          : mixHex(accent, '#38bdf8', 0.55)
        : isPreset
          ? PRESETS[accent].accent
          : mixHex(accent, '#06b6d4', 0.4);
    const hover = mode === 'dark' ? mixHex(base, '#ffffff', 0.18) : mixHex(base, '#000000', 0.12);
    const link = mode === 'dark' ? mixHex(base, '#ffffff', 0.12) : mixHex(base, '#000000', 0.08);
    const borderFocus = mode === 'dark' ? mixHex(base, '#ffffff', 0.12) : base;
    const third = mode === 'dark' ? '#a78bfa' : '#8b5cf6';
    const containerAlpha = mode === 'dark' ? 0.16 : 0.12;
    const glowAlpha = mode === 'dark' ? 0.35 : 0.25;
    const gradient = `linear-gradient(135deg, ${base} 0%, ${accentColor} 55%, ${third} 100%)`;
    const gradientSoft = `linear-gradient(135deg, ${rgba(base, mode === 'dark' ? 0.2 : 0.16)}, ${rgba(accentColor, mode === 'dark' ? 0.14 : 0.12)}, ${rgba(third, 0.1)})`;
    return {
      accent,
      theme: mode,
      vars: {
        '--primary': base,
        '--primary-hover': hover,
        '--primary-container': rgba(base, containerAlpha),
        '--primary-glow': rgba(base, glowAlpha),
        '--text-link': link,
        '--border-focus': borderFocus,
        '--brand-gradient': gradient,
        '--brand-gradient-soft': gradientSoft,
        '--shadow-glow': `0 0 0 1px ${rgba(base, 0.12)}, 0 10px 30px -6px ${rgba(base, 0.28)}`,
      },
      base,
      accentColor,
      hover,
      link,
    };
  }

  function readStored() {
    try {
      return normalizeAccent(window.localStorage.getItem(STORAGE_KEY));
    } catch (_) {
      return 'default';
    }
  }

  function clearOverrides(root) {
    OVERRIDE_VARS.forEach(name => root.style.removeProperty(name));
    if (root.dataset && 'accent' in root.dataset) {
      try {
        delete root.dataset.accent;
      } catch (_) {
        root.removeAttribute('data-accent');
      }
    }
    if (root.hasAttribute && root.hasAttribute('data-accent')) root.removeAttribute('data-accent');
  }

  function applyAccent(value) {
    if (typeof document === 'undefined' || !document.documentElement) return 'default';
    const accent = normalizeAccent(value);
    currentAccent = accent;
    const root = document.documentElement;
    // Dynamic Color (Theme Studio) điều khiển bộ token màu; ưu tiên palette
    // trích từ ảnh nền thay vì inline override của accent picker.
    if (root.getAttribute && root.getAttribute('data-theme-pack') === 'dynamic') {
      clearOverrides(root);
      return accent;
    }
    if (accent === 'default') {
      clearOverrides(root);
      return accent;
    }
    const palette = buildPalette(accent, effectiveTheme());
    if (!palette) {
      clearOverrides(root);
      return 'default';
    }
    root.setAttribute('data-accent', PRESETS[accent] ? accent : 'custom');
    OVERRIDE_VARS.forEach(name => {
      if (palette.vars[name]) root.style.setProperty(name, palette.vars[name]);
    });
    return accent;
  }

  function syncUI() {
    if (typeof document === 'undefined') return;
    const current = normalizeAccent(currentAccent || readStored());
    document.querySelectorAll('[data-accent-option]').forEach(btn => {
      const val = normalizeAccent(btn.getAttribute('data-accent-option'));
      const active = val === current;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    const customInput = document.getElementById('accent-custom-color');
    if (customInput) {
      if (/^#[0-9a-f]{6}$/i.test(current)) {
        customInput.value = current;
      } else if (PRESETS[current]) {
        customInput.value = PRESETS[current].color;
      }
    }
    const label = document.getElementById('accent-current-label');
    if (label) {
      label.textContent = PRESETS[current]
        ? PRESETS[current].label
        : /^#[0-9a-f]{6}$/i.test(current)
          ? 'Tùy chỉnh ' + current
          : 'Mặc định';
    }
  }

  function setAccent(value) {
    const accent = normalizeAccent(value);
    currentAccent = accent;
    try {
      if (accent === 'default') window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, accent);
    } catch (_) {}
    applyAccent(accent);
    syncUI();
    try {
      window.dispatchEvent(
        new CustomEvent('jarvis:accent-changed', {
          detail: { accent, label: PRESETS[accent] ? PRESETS[accent].label : accent },
        })
      );
    } catch (_) {}
    return accent;
  }

  function getAccent() {
    return currentAccent;
  }

  function bindUiEvents() {
    if (window.__jarvisAccentUiBound) return;
    window.__jarvisAccentUiBound = true;
    document.addEventListener('click', e => {
      const btn = e.target && e.target.closest ? e.target.closest('[data-accent-option]') : null;
      if (!btn) return;
      e.preventDefault();
      setAccent(btn.getAttribute('data-accent-option'));
    });
    const onCustom = e => {
      const t = e.target;
      if (!t || t.id !== 'accent-custom-color') return;
      setAccent(t.value);
    };
    document.addEventListener('input', onCustom);
    document.addEventListener('change', onCustom);
    // ModalLoader phát sự kiện trên document (bubbles: false) nên phải bắt ở document.
    document.addEventListener('jarvis:partial-injected', e => {
      if (e && e.detail && e.detail.name === 'settings') setTimeout(syncUI, 0);
    });
    window.addEventListener('theme-changed', () => {
      if (currentAccent !== 'default') applyAccent(currentAccent);
    });
    try {
      if (typeof MutationObserver === 'function') {
        const mo = new MutationObserver(() => {
          if (currentAccent !== 'default') applyAccent(currentAccent);
        });
        mo.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-theme', 'data-theme-pack'],
        });
      }
    } catch (_) {}
  }

  if (typeof document !== 'undefined') {
    currentAccent = readStored();
    applyAccent(currentAccent);
    bindUiEvents();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', syncUI, { once: true });
    } else {
      syncUI();
    }
  }

  const api = {
    STORAGE_KEY,
    PRESETS,
    normalize: normalizeAccent,
    buildPalette,
    applyAccent,
    setAccent,
    getAccent,
    readStored,
    syncUI,
    mixHex,
    parseHex,
  };
  if (typeof window !== 'undefined') window.JarvisAccent = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
