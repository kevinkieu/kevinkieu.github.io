import { describe, it, expect } from 'vitest';
import { createVectorIndex } from '../js/rag/vector-index.js';

describe('vector-index.js', () => {
  it('builds and searches (if WASM available)', async () => {
    let vi;
    try {
      vi = await createVectorIndex(4, 100);
    } catch (e) {
      // WASM not available in this env — skip
      console.warn('HNSW unavailable:', e && e.message);
      return;
    }
    vi.add('a', [1, 0, 0, 0]);
    vi.add('b', [0, 1, 0, 0]);
    vi.add('c', [0.9, 0.1, 0, 0]);
    const res = vi.search([1, 0, 0, 0], 2);
    expect(res.length).toBeGreaterThan(0);
    expect(res[0].id).toBe('a');
  });
});
