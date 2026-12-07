import { describe, it, expect } from 'vitest';
import { MessageIndex } from '../js/message-search.js';

describe('message-search.js', () => {
  it('indexes and searches documents', () => {
    const idx = new MessageIndex();
    idx.add('a', 'Xin chào thế giới');
    idx.add('b', 'Hôm nay thời tiết đẹp');
    idx.add('c', 'Thế giới AI thông minh');
    const res = idx.search('thế giới');
    expect(res.map(r => r.id)).toContain('a');
    expect(res.map(r => r.id)).toContain('c');
    expect(res.map(r => r.id)).not.toContain('b');
  });

  it('AND mode requires all tokens', () => {
    const idx = new MessageIndex();
    idx.add('a', 'thế giới AI');
    idx.add('b', 'thế giới');
    const res = idx.search('thế giới AI', { mode: 'and' });
    expect(res.map(r => r.id)).toEqual(['a']);
  });

  it('OR mode returns any token match', () => {
    const idx = new MessageIndex();
    idx.add('a', 'thế giới');
    idx.add('b', 'AI thông minh');
    const res = idx.search('thế giới AI', { mode: 'or' });
    expect(res.map(r => r.id).sort()).toEqual(['a', 'b']);
  });

  it('remove and clear', () => {
    const idx = new MessageIndex();
    idx.add('a', 'hello');
    idx.remove('a');
    expect(idx.search('hello')).toEqual([]);
    idx.add('b', 'hi');
    idx.clear();
    expect(idx.docCount).toBe(0);
  });

  it('highlight wraps matched tokens', () => {
    const idx = new MessageIndex();
    const out = idx.highlight('Xin chào thế giới', 'thế giới');
    expect(out).toContain('<mark>');
  });

  it('roundtrips via JSON', () => {
    const idx = new MessageIndex();
    idx.add('a', 'hello world');
    const restored = MessageIndex.fromJSON(idx.toJSON());
    expect(restored.search('hello').map(r => r.id)).toEqual(['a']);
  });
});
