import { describe, it, expect } from 'vitest';
import {
  THEME_PACK_KEY,
  DEFAULT_THEME_PACK,
  THEME_PACKS,
  THEME_PACK_IDS,
  normalizeThemePack,
  parseThemePack,
  serializeThemePack,
  defaultThemePack,
} from '../js/theme-pack.js';

describe('theme-pack pure logic', () => {
  it('constants', () => {
    expect(THEME_PACK_KEY).toBe('jarvis_theme_pack_v1');
    expect(DEFAULT_THEME_PACK).toBe('default');
    expect(THEME_PACKS.length).toBe(7);
    expect(THEME_PACK_IDS).toContain('cyberpunk');
  });

  it('normalizeThemePack accepts valid ids and aliases', () => {
    expect(normalizeThemePack('minimal')).toBe('minimal');
    expect(normalizeThemePack('CYBERPUNK')).toBe('cyberpunk');
    expect(normalizeThemePack('default')).toBe('default');
    expect(normalizeThemePack('mac-dinh')).toBe('default');
    expect(normalizeThemePack('mặc-định')).toBe('default');
    expect(normalizeThemePack('foo')).toBe('default');
    expect(normalizeThemePack(null)).toBe('default');
    expect(normalizeThemePack(undefined)).toBe('default');
    expect(normalizeThemePack({ id: 'nature' })).toBe('nature');
    expect(normalizeThemePack({ pack: 'pastel' })).toBe('pastel');
  });

  it('parseThemePack handles string/object/invalid with defaults', () => {
    expect(parseThemePack(null)).toBe('default');
    expect(parseThemePack('not json')).toBe('default');
    expect(parseThemePack('minimal')).toBe('minimal');
    expect(parseThemePack('{"pack":"amoled"}')).toBe('amoled');
    expect(parseThemePack({ id: 'sepia' })).toBe('sepia');
    expect(parseThemePack([])).toBe('default');
  });

  it('serialize round-trips', () => {
    const p = 'cyberpunk';
    const s = serializeThemePack(p);
    expect(parseThemePack(s)).toBe(p);
  });

  it('defaultThemePack', () => {
    expect(defaultThemePack()).toBe('default');
  });
});
