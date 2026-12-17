import { describe, it, expect } from 'vitest';
import {
  normalizeBubbleStyle,
  parseBubbleStyle,
  serializeBubbleStyle,
  defaultBubbleStyle,
  bubbleStyleRadius,
  BUBBLE_STYLE_IDS,
  DEFAULT_BUBBLE_STYLE,
} from '../js/bubble-style.js';

describe('bubble-style pure logic', () => {
  it('normalizes valid/invalid', () => {
    expect(normalizeBubbleStyle('round')).toBe('round');
    expect(normalizeBubbleStyle('SHARP')).toBe('sharp');
    expect(normalizeBubbleStyle('foo')).toBe(DEFAULT_BUBBLE_STYLE);
    expect(normalizeBubbleStyle(null)).toBe(DEFAULT_BUBBLE_STYLE);
  });
  it('parse handles string/object/invalid', () => {
    expect(parseBubbleStyle(null)).toBe(DEFAULT_BUBBLE_STYLE);
    expect(parseBubbleStyle('not json')).toBe(DEFAULT_BUBBLE_STYLE);
    expect(parseBubbleStyle('{"style":"round"}')).toBe('round');
    expect(parseBubbleStyle({ style: 'sharp' })).toBe('sharp');
  });
  it('serialize round-trips', () => {
    expect(parseBubbleStyle(serializeBubbleStyle('round'))).toBe('round');
  });
  it('defaults', () => {
    expect(defaultBubbleStyle()).toBe(DEFAULT_BUBBLE_STYLE);
  });
  it('radius mapping', () => {
    expect(bubbleStyleRadius('round')).toBe('28px');
    expect(bubbleStyleRadius('sharp')).toBe('8px');
    expect(bubbleStyleRadius('default')).toBe('');
  });
  it('ids include all', () => {
    expect(BUBBLE_STYLE_IDS).toContain('default');
    expect(BUBBLE_STYLE_IDS).toContain('round');
    expect(BUBBLE_STYLE_IDS).toContain('sharp');
  });
});
