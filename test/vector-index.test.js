import { describe, it, expect } from 'vitest';
import { createVectorIndex, VectorIndex, metaOf, applyMeta } from '../js/rag/vector-index.js';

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

// ---------------------------------------------------------------------------
// Regression: remove() phải tombstone + lọc trong search (bug cũ: ids bị dồn
// index nên search trả id sai sau khi xoá). WASM không load được trong vitest
// nên dùng đồ thị giả lập, cố tình trả CẢ label đã markDelete — đúng worst case.
// ---------------------------------------------------------------------------

const VECTORS = {
  a: [1, 0, 0, 0],
  b: [0, 1, 0, 0],
  c: [0.9, 0.1, 0, 0],
  d: [0, 0, 0, 1],
};

function cosine(x, y) {
  let dot = 0;
  let nx = 0;
  let ny = 0;
  for (let i = 0; i < x.length; i++) {
    dot += x[i] * y[i];
    nx += x[i] * x[i];
    ny += y[i] * y[i];
  }
  if (!nx || !ny) return 0;
  return dot / (Math.sqrt(nx) * Math.sqrt(ny));
}

class FakeHnsw {
  constructor(dim, maxElements) {
    this.dim = dim;
    this.maxElements = maxElements;
    this.points = new Map();
    this.deletedLabels = new Set();
    this.lastQueryK = null;
  }
  initIndex(max) {
    this.maxElements = max;
  }
  initGraph(max) {
    this.maxElements = max;
  }
  resizeIndex(n) {
    this.maxElements = n;
  }
  getCurrentCount() {
    return this.points.size;
  }
  addPoint(vec, label) {
    if (this.points.has(label)) throw new Error('duplicate label ' + label);
    if (this.points.size >= this.maxElements) throw new Error('index full');
    this.points.set(label, Array.from(vec));
  }
  markDelete(label) {
    this.deletedLabels.add(label);
  }
  searchKnn(vec, k) {
    this.lastQueryK = k;
    const scored = [];
    for (const [label, point] of this.points) scored.push({ label, d: 1 - cosine(point, vec) });
    scored.sort((x, y) => x.d - y.d || x.label - y.label);
    const top = scored.slice(0, Math.max(0, k));
    // trả nguyên cả label đã markDelete để wrapper phải tự lọc
    return { neighbors: top.map(t => t.label), distances: top.map(t => t.d) };
  }
}

function makeIndex(maxElements = 100) {
  const vi = new VectorIndex(4);
  vi.ready = true;
  vi.maxElements = maxElements;
  vi.index = new FakeHnsw(4, maxElements);
  return vi;
}

function seed(vi) {
  vi.add('a', VECTORS.a);
  vi.add('b', VECTORS.b);
  vi.add('c', VECTORS.c);
}

describe('VectorIndex.remove (regression)', () => {
  it('remove-then-search trả đúng id, không trả id đã xoá', () => {
    const vi = makeIndex();
    seed(vi);
    expect(vi.search([1, 0, 0, 0], 2).map(r => r.id)).toEqual(['a', 'c']);

    expect(vi.remove('a')).toBe(true);
    const res = vi.search([1, 0, 0, 0], 2);
    expect(res.map(r => r.id)).toEqual(['c', 'b']);
    expect(res.some(r => r.id === 'a')).toBe(false);
    expect(res[0].distance).toBeLessThan(res[1].distance);
  });

  it('k lớn hơn số điểm sống vẫn không lọt id đã xoá', () => {
    const vi = makeIndex();
    seed(vi);
    vi.remove('b');
    expect(vi.size()).toBe(2);
    expect(vi.ids.length).toBe(3); // label ổn định, không dồn index
    const res = vi.search([0, 1, 0, 0], 10);
    expect(res.map(r => r.id)).toEqual(['c', 'a']);
  });

  it('remove id lạ / xoá hai lần không đổi size', () => {
    const vi = makeIndex();
    seed(vi);
    expect(vi.remove('nope')).toBe(false);
    expect(vi.remove('a')).toBe(true);
    expect(vi.remove('a')).toBe(false);
    expect(vi.size()).toBe(2);
  });

  it('remove rồi add lại cùng id: đúng một kết quả, dùng label mới', () => {
    const vi = makeIndex();
    seed(vi);
    vi.remove('b');
    vi.add('b', VECTORS.b);
    expect(vi.size()).toBe(3);
    expect(vi.idToIdx.get('b')).toBe(3); // label cũ (1) đã tombstone
    const res = vi.search([0, 1, 0, 0], 3);
    expect(res.filter(r => r.id === 'b')).toHaveLength(1);
    expect(res[0].id).toBe('b');
    expect(res[0].distance).toBeLessThan(1e-9);
  });

  it('size() đúng và nới capacity khi tombstone chiếm chỗ', () => {
    const vi = makeIndex(3);
    seed(vi);
    expect(vi.size()).toBe(3);
    vi.remove('a');
    vi.add('d', VECTORS.d); // ids.length 4 > maxElements 3
    expect(vi.size()).toBe(3);
    expect(vi.maxElements).toBeGreaterThanOrEqual(4);
    expect(vi.search([0, 0, 0, 1], 1)[0].id).toBe('d');
  });

  it('persist/khôi phục giữ tombstone, search sau reload vẫn đúng', () => {
    const vi = makeIndex();
    seed(vi);
    vi.remove('b');
    const meta = JSON.parse(JSON.stringify(metaOf(vi))); // giống qua localStorage
    expect(meta.ids).toEqual(['a', 'b', 'c']);
    expect(meta.deleted).toEqual([1]);

    const restored = new VectorIndex(4);
    restored.ready = true;
    applyMeta(restored, meta);
    // mô phỏng readIndex: đồ thị nạp lại đủ label, kể cả label đã xoá
    restored.index = new FakeHnsw(4, meta.maxElements);
    meta.ids.forEach((id, i) => restored.index.addPoint(VECTORS[id], i));

    expect(restored.size()).toBe(2);
    expect(restored.idToIdx.has('b')).toBe(false);
    const res = restored.search([0, 1, 0, 0], 3);
    expect(res.map(r => r.id)).toEqual(['c', 'a']);
  });

  it('meta cũ không có `deleted` vẫn đọc được, mọi id còn sống', () => {
    const restored = applyMeta(new VectorIndex(4), { dim: 4, ids: ['x', 'y'], maxElements: 50 });
    expect(restored.size()).toBe(2);
    expect(restored.idToIdx.get('y')).toBe(1);
    expect(restored.deleted.size).toBe(0);
  });
});
