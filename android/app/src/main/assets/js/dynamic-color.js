/* ==========================================================================
   Jarvis AI - Dynamic Color (P1 slice 2)
   Pure logic: trích palette từ pixel ảnh (canvas RGBA), lượng tử hoá màu,
   kiểm tra tương phản WCAG và sinh bộ design tokens cho light/dark.
   Không dùng thư viện ngoài. Export ESM để unit-test và gắn window cho
   module lazy (theme-wallpaper.js) dùng khi không bundle.
   ========================================================================== */

export const DEFAULT_SEED = '#2563eb';
export const MIN_CONTRAST_TEXT = 4.5;

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

export function parseColor(input) {
  if (input && typeof input === 'object' && typeof input.r === 'number') {
    return {
      r: clamp(Math.round(input.r), 0, 255),
      g: clamp(Math.round(input.g), 0, 255),
      b: clamp(Math.round(input.b), 0, 255),
    };
  }
  let s = String(input == null ? '' : input).trim();
  if (!s) return null;
  const rgbMatch = s.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (rgbMatch) {
    return {
      r: clamp(Math.round(Number(rgbMatch[1])), 0, 255),
      g: clamp(Math.round(Number(rgbMatch[2])), 0, 255),
      b: clamp(Math.round(Number(rgbMatch[3])), 0, 255),
    };
  }
  if (s.charAt(0) === '#') s = s.slice(1);
  if (s.length === 3) {
    s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  } else if (s.length === 8) {
    s = s.slice(0, 6);
  }
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
  return {
    r: parseInt(s.slice(0, 2), 16),
    g: parseInt(s.slice(2, 4), 16),
    b: parseInt(s.slice(4, 6), 16),
  };
}

export function rgbToHex(rgb) {
  const c = parseColor(rgb) || { r: 0, g: 0, b: 0 };
  const p = n => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return '#' + p(c.r) + p(c.g) + p(c.b);
}

export function rgbToHsl(rgb) {
  const c = parseColor(rgb) || { r: 0, g: 0, b: 0 };
  const r = c.r / 255;
  const g = c.g / 255;
  const b = c.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }
    h *= 60;
  }
  return { h, s, l };
}

export function hslToRgb(hsl) {
  const h = ((((Number(hsl && hsl.h) || 0) % 360) + 360) % 360) / 360;
  const s = clamp(Number(hsl && hsl.s) || 0, 0, 1);
  const l = clamp(Number(hsl && hsl.l) || 0, 0, 1);
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue2rgb = t => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return {
    r: Math.round(hue2rgb(h + 1 / 3) * 255),
    g: Math.round(hue2rgb(h) * 255),
    b: Math.round(hue2rgb(h - 1 / 3) * 255),
  };
}

export function relativeLuminance(input) {
  const c = parseColor(input);
  if (!c) return 0;
  const lin = v => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
}

export function contrastRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Điều chỉnh độ sáng (HSL lightness) của fg tới khi đạt minRatio so với bg.
 * Trả về hex. Chọn hướng thay đổi gần nhất; nếu cả hai hướng không đạt thì
 * chọn ứng viên có tương phản cao nhất (đen hoặc trắng).
 */
export function ensureContrast(fg, bg, minRatio = MIN_CONTRAST_TEXT) {
  const f = parseColor(fg) || parseColor(DEFAULT_SEED);
  const b = parseColor(bg) || { r: 255, g: 255, b: 255 };
  const target = Number(minRatio) > 0 ? Number(minRatio) : MIN_CONTRAST_TEXT;
  if (contrastRatio(f, b) >= target) return rgbToHex(f);
  const hsl = rgbToHsl(f);
  let best = null;
  let bestRatio = -1;
  for (let delta = 1; delta <= 100; delta++) {
    const candidates = [];
    const down = hsl.l - delta / 100;
    const up = hsl.l + delta / 100;
    if (down >= 0) candidates.push({ h: hsl.h, s: hsl.s, l: down });
    if (up <= 1) candidates.push({ h: hsl.h, s: hsl.s, l: up });
    for (const cand of candidates) {
      const rgb = hslToRgb(cand);
      const ratio = contrastRatio(rgb, b);
      if (ratio > bestRatio) {
        bestRatio = ratio;
        best = rgb;
      }
      if (ratio >= target) return rgbToHex(rgb);
    }
  }
  return rgbToHex(best || f);
}

export function mixColors(a, b, weight = 0.5) {
  const ca = parseColor(a) || { r: 0, g: 0, b: 0 };
  const cb = parseColor(b) || { r: 0, g: 0, b: 0 };
  const w = clamp(Number(weight) || 0, 0, 1);
  return {
    r: Math.round(ca.r * (1 - w) + cb.r * w),
    g: Math.round(ca.g * (1 - w) + cb.g * w),
    b: Math.round(ca.b * (1 - w) + cb.b * w),
  };
}

export function rgbaString(color, alpha) {
  const c = parseColor(color) || { r: 37, g: 99, b: 235 };
  const a = clamp(Number(alpha) || 0, 0, 1);
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`;
}

function rgbaParts(rgb, alpha) {
  const c = parseColor(rgb) || { r: 0, g: 0, b: 0 };
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`;
}

function rotateHue(input, degrees, satBoost = 0) {
  const hsl = rgbToHsl(input);
  return hslToRgb({
    h: hsl.h + degrees,
    s: clamp(hsl.s + satBoost, 0, 1),
    l: hsl.l,
  });
}

/**
 * Trích các màu chủ đạo từ pixel RGBA (Uint8ClampedArray hoặc mảng phẳng).
 * Lượng tử hoá 4 bit/kênh (16 mức) rồi chấm điểm theo tần suất + độ bão hoà.
 */
export function extractPalette(pixels, options = {}) {
  if (!pixels || typeof pixels.length !== 'number') return [];
  const maxColors = clamp(Math.round(Number(options.maxColors) || 6), 1, 12);
  const len = pixels.length;
  const step = len % 4 === 0 ? 4 : 3;
  const buckets = new Map();
  for (let i = 0; i + step <= len; i += step) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const a = step === 4 ? pixels[i + 3] : 255;
    if (a < 128) continue;
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = { count: 0, r: 0, g: 0, b: 0 };
      buckets.set(key, bucket);
    }
    bucket.count++;
    bucket.r += r;
    bucket.g += g;
    bucket.b += b;
  }
  const out = [];
  buckets.forEach(bucket => {
    const rgb = {
      r: Math.round(bucket.r / bucket.count),
      g: Math.round(bucket.g / bucket.count),
      b: Math.round(bucket.b / bucket.count),
    };
    const hsl = rgbToHsl(rgb);
    let weight = 0.25 + hsl.s * 1.2;
    if (hsl.l < 0.06 || hsl.l > 0.95) weight *= 0.65;
    out.push({
      ...rgb,
      hex: rgbToHex(rgb),
      count: bucket.count,
      saturation: hsl.s,
      luminance: relativeLuminance(rgb),
      lightness: hsl.l,
      score: bucket.count * weight,
    });
  });
  out.sort((a, b) => b.score - a.score || b.count - a.count);
  const picked = [];
  for (const item of out) {
    const tooClose = picked.some(
      p => contrastRatio(p.hex, item.hex) < 1.12 && Math.abs(p.lightness - item.lightness) < 0.08
    );
    if (tooClose && picked.length > 0) continue;
    picked.push(item);
    if (picked.length >= maxColors) break;
  }
  return picked;
}

export function chooseSeedColor(swatches) {
  if (!Array.isArray(swatches) || swatches.length === 0) return DEFAULT_SEED;
  const list = swatches.filter(s => s && parseColor(s.hex || s));
  if (!list.length) return DEFAULT_SEED;
  const vibrant = list.filter(s => {
    const hsl = rgbToHsl(s);
    return hsl.s >= 0.2 && hsl.l >= 0.12 && hsl.l <= 0.88;
  });
  const pool = vibrant.length ? vibrant : list;
  pool.sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
  return rgbToHex(pool[0].hex || pool[0]);
}

export function selectSeedColor(pixels) {
  return chooseSeedColor(extractPalette(pixels, { maxColors: 8 }));
}

function deriveModeTokens(seedRgb, mode) {
  const dark = mode === 'dark';
  const bgBase = dark ? '#0b1020' : '#f8fafc';
  const cardBase = dark ? '#111827' : '#ffffff';
  const tint = dark ? 0.1 : 0.045;
  const cardTint = dark ? 0.07 : 0.02;

  const bgMain = rgbToHex(mixColors(bgBase, seedRgb, tint));
  const bgSidebar = rgbToHex(mixColors(dark ? '#0a0f1c' : '#f1f5f9', seedRgb, tint + 0.015));
  const bgCard = rgbToHex(mixColors(cardBase, seedRgb, cardTint));
  const bgElevated = rgbToHex(mixColors(dark ? '#151d2e' : '#ffffff', seedRgb, cardTint + 0.01));
  const bgInput = rgbToHex(mixColors(dark ? '#0d1424' : '#f5f8fd', seedRgb, tint));
  const bgHover = rgbToHex(mixColors(dark ? '#182033' : '#eef3fb', seedRgb, tint + 0.03));
  const bgActive = rgbToHex(mixColors(dark ? '#1f2a40' : '#e2eaf6', seedRgb, tint + 0.06));
  const border = rgbToHex(mixColors(dark ? '#2a3347' : '#dbe3ef', seedRgb, dark ? 0.12 : 0.16));
  const borderStrong = rgbToHex(
    mixColors(dark ? '#3b4862' : '#c3cfdf', seedRgb, dark ? 0.16 : 0.2)
  );

  const primary = ensureContrast(seedRgb, bgMain, MIN_CONTRAST_TEXT);
  const primaryHsl = rgbToHsl(primary);
  const primaryHover = rgbToHex(
    hslToRgb({
      h: primaryHsl.h,
      s: primaryHsl.s,
      l: clamp(primaryHsl.l + (dark ? 0.07 : -0.06), 0, 1),
    })
  );
  const accentSeed = rotateHue(seedRgb, 38, 0.05);
  const accent = ensureContrast(accentSeed, bgMain, MIN_CONTRAST_TEXT);
  const accentHsl = rgbToHsl(accent);
  const accentHover = rgbToHex(
    hslToRgb({
      h: accentHsl.h,
      s: accentHsl.s,
      l: clamp(accentHsl.l + (dark ? 0.07 : -0.06), 0, 1),
    })
  );

  const textMain = ensureContrast(dark ? '#f8fafc' : '#0f172a', bgMain, 10);
  const textSecondary = ensureContrast(dark ? '#cbd5e1' : '#334155', bgMain, 7);
  const textMuted = ensureContrast(dark ? '#94a3b8' : '#475569', bgMain, MIN_CONTRAST_TEXT);
  const textLink = ensureContrast(seedRgb, bgMain, MIN_CONTRAST_TEXT);

  // Nút primary: chọn màu chữ trắng hoặc tối có tương phản cao nhất.
  const white = { r: 255, g: 255, b: 255 };
  const ink = { r: 15, g: 23, b: 42 };
  const bestText =
    contrastRatio(white, primary) >= contrastRatio(ink, primary)
      ? ensureContrast(white, primary, MIN_CONTRAST_TEXT)
      : ensureContrast(ink, primary, MIN_CONTRAST_TEXT);

  const p = parseColor(primary) || { r: 37, g: 99, b: 235 };
  const a = parseColor(accent) || { r: 6, g: 182, b: 212 };
  const glowAlpha = dark ? 0.35 : 0.24;
  const primaryContainer = rgbaParts(p, dark ? 0.18 : 0.12);

  return {
    '--bg-main': bgMain,
    '--bg-sidebar': bgSidebar,
    '--bg-card': bgCard,
    '--bg-elevated': bgElevated,
    '--bg-glass': rgbaParts(bgCard, dark ? 0.72 : 0.74),
    '--bg-glass-strong': rgbaParts(bgCard, dark ? 0.86 : 0.88),
    '--bg-input': bgInput,
    '--bg-hover': bgHover,
    '--bg-active': bgActive,
    '--border': border,
    '--border-strong': borderStrong,
    '--border-glass': rgbaParts(borderStrong, dark ? 0.35 : 0.55),
    '--border-focus': primary,
    '--text-main': textMain,
    '--text-secondary': textSecondary,
    '--text-muted': textMuted,
    '--text-link': textLink,
    '--primary': primary,
    '--primary-hover': primaryHover,
    '--primary-container': primaryContainer,
    '--primary-glow': rgbaParts(p, glowAlpha),
    '--primary-text': bestText,
    '--accent': accent,
    '--accent-hover': accentHover,
    '--glass-surface': `linear-gradient(135deg, ${rgbaParts(bgCard, dark ? 0.74 : 0.78)}, ${rgbaParts(bgCard, dark ? 0.38 : 0.46)})`,
    '--glass-border': rgbaParts(borderStrong, dark ? 0.3 : 0.55),
    '--glass-highlight': `inset 0 1px 0 ${rgbaParts(dark ? '#ffffff' : '#ffffff', dark ? 0.08 : 0.75)}`,
    '--glass-shadow': dark
      ? '0 8px 32px rgba(0, 0, 0, 0.42), 0 2px 8px rgba(0, 0, 0, 0.26)'
      : '0 8px 32px rgba(15, 23, 42, 0.07), 0 2px 8px rgba(15, 23, 42, 0.03)',
    '--brand-gradient': `linear-gradient(135deg, ${primary} 0%, ${accent} 55%, ${primaryHover} 100%)`,
    '--brand-gradient-soft': `linear-gradient(135deg, ${rgbaParts(p, dark ? 0.24 : 0.14)}, ${rgbaParts(a, dark ? 0.18 : 0.1)}, ${rgbaParts(primaryHover, dark ? 0.14 : 0.08)})`,
    '--ambient-bg': `radial-gradient(60% 50% at 0% 0%, ${rgbaParts(p, dark ? 0.16 : 0.06)}, transparent 62%), radial-gradient(50% 45% at 100% 0%, ${rgbaParts(a, dark ? 0.12 : 0.05)}, transparent 62%), radial-gradient(70% 55% at 50% 100%, ${rgbaParts(primaryHover, dark ? 0.1 : 0.04)}, transparent 62%)`,
    '--shadow-glow': `0 0 0 1px ${rgbaParts(p, dark ? 0.22 : 0.16)}, 0 10px 30px -6px ${rgbaParts(p, dark ? 0.38 : 0.3)}`,
  };
}

export function deriveThemeTokens(seed = DEFAULT_SEED) {
  const s = rgbToHex(parseColor(seed) || parseColor(DEFAULT_SEED));
  return {
    light: deriveModeTokens(s, 'light'),
    dark: deriveModeTokens(s, 'dark'),
  };
}

export function deriveDynamicPalette(pixels, options = {}) {
  const swatches = extractPalette(pixels, { maxColors: options.maxColors || 6 });
  const seed = chooseSeedColor(swatches);
  const { light, dark } = deriveThemeTokens(seed);
  return {
    seed,
    swatches: swatches.map(s => s.hex),
    light,
    dark,
  };
}

const api = {
  DEFAULT_SEED,
  MIN_CONTRAST_TEXT,
  parseColor,
  rgbToHex,
  rgbToHsl,
  hslToRgb,
  relativeLuminance,
  contrastRatio,
  ensureContrast,
  mixColors,
  rgbaString,
  extractPalette,
  chooseSeedColor,
  selectSeedColor,
  deriveThemeTokens,
  deriveDynamicPalette,
};

if (typeof window !== 'undefined') {
  window.JarvisDynamicColor = api;
}

export default api;
