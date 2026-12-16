import { describe, it, expect } from 'vitest';
import {
  clampFontSize,
  normalizeDensity,
  parseReadingPrefs,
  serializeReadingPrefs,
  defaultReadingPrefs,
  FONT_SIZE_MIN,
  FONT_SIZE_MAX,
  FONT_SIZE_DEFAULT,
} from '../js/reading-prefs.js';

describe('reading-prefs pure logic', () => {
  it('clampFontSize clamps to range and defaults on invalid', () => {
    expect(clampFontSize(10)).toBe(FONT_SIZE_MIN);
    expect(clampFontSize(99)).toBe(FONT_SIZE_MAX);
    expect(clampFontSize(17)).toBe(17);
    expect(clampFontSize('16')).toBe(16);
    expect(clampFontSize('abc')).toBe(FONT_SIZE_DEFAULT);
    expect(clampFontSize(null)).toBe(FONT_SIZE_DEFAULT);
    expect(clampFontSize(undefined)).toBe(FONT_SIZE_DEFAULT);
  });

  it('normalizeDensity only accepts compact/comfortable', () => {
    expect(normalizeDensity('compact')).toBe('compact');
    expect(normalizeDensity('COMFORTABLE')).toBe('comfortable');
    expect(normalizeDensity('foo')).toBe('comfortable');
    expect(normalizeDensity(null)).toBe('comfortable');
  });

  it('parseReadingPrefs handles string/object/invalid with defaults', () => {
    expect(parseReadingPrefs(null)).toEqual({
      fontSize: FONT_SIZE_DEFAULT,
      density: 'comfortable',
    });
    expect(parseReadingPrefs('not json')).toEqual({
      fontSize: FONT_SIZE_DEFAULT,
      density: 'comfortable',
    });
    expect(parseReadingPrefs('{"fontSize":18,"density":"compact"}')).toEqual({
      fontSize: 18,
      density: 'compact',
    });
    expect(parseReadingPrefs({ fontSize: 100, density: 'compact' })).toEqual({
      fontSize: FONT_SIZE_MAX,
      density: 'compact',
    });
    expect(parseReadingPrefs({})).toEqual({ fontSize: FONT_SIZE_DEFAULT, density: 'comfortable' });
    expect(parseReadingPrefs([])).toEqual({ fontSize: FONT_SIZE_DEFAULT, density: 'comfortable' });
  });

  it('serialize round-trips', () => {
    const p = { fontSize: 15, density: 'compact' };
    const s = serializeReadingPrefs(p);
    expect(parseReadingPrefs(s)).toEqual({ fontSize: 15, density: 'compact' });
  });

  it('defaultReadingPrefs', () => {
    expect(defaultReadingPrefs()).toEqual({ fontSize: FONT_SIZE_DEFAULT, density: 'comfortable' });
  });
});
