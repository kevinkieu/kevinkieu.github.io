import { describe, it, expect } from 'vitest';
import {
  DEFAULT_SEED,
  parseColor,
  rgbToHex,
  rgbToHsl,
  hslToRgb,
  relativeLuminance,
  contrastRatio,
  ensureContrast,
  extractPalette,
  chooseSeedColor,
  selectSeedColor,
  deriveThemeTokens,
  deriveDynamicPalette,
} from '../js/dynamic-color.js';
import {
  parseThemeConfig,
  serializeThemeConfig,
  normalizePalette,
  normalizeWallpaperPrefs,
  buildDynamicCSS,
} from '../js/theme-pack.js';

function pixels(list) {
  const out = new Uint8ClampedArray(list.length * 4);
  list.forEach((c, i) => {
    out[i * 4] = c[0];
    out[i * 4 + 1] = c[1];
    out[i * 4 + 2] = c[2];
    out[i * 4 + 3] = c[3] === undefined ? 255 : c[3];
  });
  return out;
}

describe('dynamic-color pure logic', () => {
  it('parses colors and converts hex/rgb/hsl', () => {
    expect(parseColor('#fff')).toEqual({ r: 255, g: 255, b: 255 });
    expect(parseColor('#2563eb')).toEqual({ r: 37, g: 99, b: 235 });
    expect(parseColor('rgb(10, 20, 30)')).toEqual({ r: 10, g: 20, b: 30 });
    expect(parseColor('not-a-color')).toBeNull();
    expect(rgbToHex({ r: 37, g: 99, b: 235 })).toBe('#2563eb');
    const hsl = rgbToHsl('#2563eb');
    expect(hsl.s).toBeGreaterThan(0.5);
    const back = hslToRgb(hsl);
    expect(rgbToHex(back)).toBe('#2563eb');
  });

  it('computes WCAG contrast ratio', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
    expect(contrastRatio('#ffffff', '#ffffff')).toBeCloseTo(1, 5);
    expect(relativeLuminance('#000000')).toBe(0);
    expect(relativeLuminance('#ffffff')).toBeCloseTo(1, 5);
  });

  it('ensureContrast adjusts lightness until ratio is sufficient', () => {
    const target = 4.5;
    const adjustedOnWhite = ensureContrast('#aaccff', '#ffffff', target);
    expect(contrastRatio(adjustedOnWhite, '#ffffff')).toBeGreaterThanOrEqual(target);
    const adjustedOnDark = ensureContrast('#203050', '#0b1020', target);
    expect(contrastRatio(adjustedOnDark, '#0b1020')).toBeGreaterThanOrEqual(target);
    // Màu đã đủ tương phản được giữ nguyên
    expect(ensureContrast('#0f172a', '#ffffff', target)).toBe('#0f172a');
    // Nền xám trung bình vẫn phải đạt ngưỡng ở một trong hai hướng
    const onGray = ensureContrast('#777777', '#777777', target);
    expect(contrastRatio(onGray, '#777777')).toBeGreaterThanOrEqual(target);
  });

  it('extracts dominant palette from synthetic pixels and ignores transparent', () => {
    const input = pixels([
      ...Array.from({ length: 100 }, () => [200, 30, 30, 255]),
      ...Array.from({ length: 35 }, () => [30, 60, 220, 255]),
      ...Array.from({ length: 60 }, () => [0, 255, 0, 0]),
      ...Array.from({ length: 10 }, () => [240, 240, 240, 255]),
    ]);
    const palette = extractPalette(input, { maxColors: 3 });
    expect(palette.length).toBeGreaterThanOrEqual(2);
    expect(palette.length).toBeLessThanOrEqual(3);
    expect(palette[0].hex).toBe('#c81e1e');
    expect(palette[0].count).toBe(100);
    expect(selectSeedColor(input)).toBe('#c81e1e');
    // Màu xanh trong suốt (alpha 0) không được tính
    expect(palette.some(p => p.hex === '#00ff00')).toBe(false);
  });

  it('chooses a saturated seed over a larger neutral bucket', () => {
    const input = pixels([
      ...Array.from({ length: 80 }, () => [120, 120, 120, 255]),
      ...Array.from({ length: 25 }, () => [20, 90, 220, 255]),
    ]);
    const palette = extractPalette(input, { maxColors: 5 });
    expect(chooseSeedColor(palette)).toBe('#145adc');
  });

  it('derives readable light/dark tokens with contrast guards', () => {
    const pal = deriveDynamicPalette(pixels(Array.from({ length: 64 }, () => [40, 150, 90, 255])));
    expect(pal.seed).toMatch(/^#[0-9a-f]{6}$/);
    expect(pal.swatches.length).toBeGreaterThan(0);
    for (const mode of ['light', 'dark']) {
      const t = pal[mode];
      expect(t['--primary']).toBeTruthy();
      expect(t['--bg-main']).toBeTruthy();
      expect(contrastRatio(t['--primary'], t['--bg-main'])).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t['--text-link'], t['--bg-main'])).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t['--text-main'], t['--bg-main'])).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t['--primary-text'], t['--primary'])).toBeGreaterThanOrEqual(4.5);
    }
    const tokens = deriveThemeTokens(DEFAULT_SEED);
    expect(Object.keys(tokens.light).length).toBeGreaterThan(20);
    expect(tokens.dark['--bg-main']).not.toBe(tokens.light['--bg-main']);
  });

  it('theme-pack config JSON round-trips legacy strings and dynamic palette', () => {
    expect(parseThemeConfig('minimal').pack).toBe('minimal');
    expect(parseThemeConfig('{"pack":"cyberpunk"}').pack).toBe('cyberpunk');
    const pal = deriveDynamicPalette(pixels(Array.from({ length: 20 }, () => [10, 120, 200, 255])));
    const normalized = normalizePalette(pal);
    expect(normalized.seed).toBe(pal.seed);
    const cfg = parseThemeConfig({
      pack: 'dynamic',
      palette: pal,
      wallpaper: { enabled: false, dim: 1.5, blur: -3 },
    });
    expect(cfg.pack).toBe('dynamic');
    expect(cfg.palette.light['--primary']).toBe(pal.light['--primary']);
    expect(cfg.wallpaper).toEqual({ enabled: false, dim: 0.8, blur: 0 });
    const round = parseThemeConfig(serializeThemeConfig(cfg));
    expect(round.pack).toBe('dynamic');
    expect(round.palette.seed).toBe(pal.seed);
    expect(round.wallpaper).toEqual(cfg.wallpaper);
    // dynamic thiếu palette fallback default
    expect(parseThemeConfig({ pack: 'dynamic' }).pack).toBe('default');
    const css = buildDynamicCSS(pal);
    expect(css).toContain("html[data-theme-pack='dynamic'][data-theme='light']");
    expect(css).toContain("html[data-theme-pack='dynamic'][data-theme='dark']");
    expect(css).toContain('--primary:');
    expect(
      normalizePalette({ seed: '#fff', light: { '--primary': 'red;evil' }, dark: {} })
    ).toBeNull();
    expect(normalizeWallpaperPrefs(null)).toEqual({ enabled: true, dim: 0.35, blur: 8 });
  });
});
