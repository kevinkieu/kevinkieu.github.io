import { describe, it, expect } from 'vitest';
import {
  normalizeFocusMode,
  parseFocusMode,
  serializeFocusMode,
  defaultFocusMode,
} from '../js/focus-mode.js';

describe('focus-mode pure logic', () => {
  it('normalize accepts various truthy', () => {
    expect(normalizeFocusMode(true)).toBe(true);
    expect(normalizeFocusMode('true')).toBe(true);
    expect(normalizeFocusMode('1')).toBe(true);
    expect(normalizeFocusMode(false)).toBe(false);
    expect(normalizeFocusMode('false')).toBe(false);
    expect(normalizeFocusMode(null)).toBe(false);
  });
  it('parse handles string/object/invalid', () => {
    expect(parseFocusMode(null)).toBe(false);
    expect(parseFocusMode('true')).toBe(true);
    expect(parseFocusMode('{"enabled":true}')).toBe(true);
    expect(parseFocusMode({ focusMode: 'false' })).toBe(false);
  });
  it('serialize round-trips', () => {
    expect(serializeFocusMode(true)).toBe('true');
    expect(parseFocusMode(serializeFocusMode(false))).toBe(false);
  });
  it('default false', () => {
    expect(defaultFocusMode()).toBe(false);
  });
});
