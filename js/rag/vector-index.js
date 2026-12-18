/* ==========================================================================
   Jarvis AI - Vector Index (HNSW) (Phase 1.1)
   Wrapper quanh hnswlib-wasm; fallback brute-force nếu không tải được.
   ========================================================================== */

let _lib = null;
let _loadPromise = null;

export async function loadHnsw() {
  if (_lib) return _lib;
  if (_loadPromise) return _loadPromise;
  _loadPromise = (async () => {
    const specifiers = [
      '/assets/vendor/hnswlib/hnswlib.js',
      '/node_modules/hnswlib-wasm/dist/hnswlib.js',
      'hnswlib-wasm',
    ];
    let lastErr;
    for (const spec of specifiers) {
      try {
        const mod = await import(/* @vite-ignore */ spec);
        const loadHnswlib = mod.loadHnswlib || (mod.default && mod.default.loadHnswlib);
        if (typeof loadHnswlib === 'function') {
          _lib = await loadHnswlib();
          return _lib;
        }
      } catch (e) {
        lastErr = e;
      }
    }
    _loadPromise = null;
    throw lastErr || new Error('hnswlib not available');
  })();
  return _loadPromise;
}

const META_PREFIX = 'jarvis_hnsw_meta_';
const IDX_FILE = 'jarvis_hnsw.idx';

// ids[] là nguồn sự thật duy nhất cho label: xoá mềm (tombstone) giữ nguyên chỉ số
// để đồ thị HNSW không bao giờ trả nhầm id sau khi remove().
export function metaOf(vi) {
  return {
    dim: vi.dim,
    ids: vi.ids.slice(),
    deleted: Array.from(vi.deleted),
    maxElements: vi.maxElements,
  };
}

// Khôi phục ids/deleted/idToIdx từ meta đã persist. Meta cũ (chưa có `deleted`)
// vẫn đọc được: coi như không có tombstone.
export function applyMeta(vi, meta) {
  const ids = meta && Array.isArray(meta.ids) ? meta.ids.slice() : [];
  const deleted = new Set();
  if (meta && Array.isArray(meta.deleted)) {
    for (const d of meta.deleted) {
      if (Number.isInteger(d) && d >= 0 && d < ids.length) deleted.add(d);
    }
  }
  if (meta && meta.maxElements) vi.maxElements = Math.max(vi.maxElements || 0, meta.maxElements);
  vi.ids = ids;
  vi.deleted = deleted;
  vi.idToIdx = new Map();
  ids.forEach((id, i) => {
    if (!deleted.has(i)) vi.idToIdx.set(id, i);
  });
  return vi;
}

export class VectorIndex {
  constructor(dim) {
    this.dim = dim;
    this.ids = [];
    this.deleted = new Set();
    this.idToIdx = new Map();
    this.index = null;
    this.lib = null;
    this.ready = false;
    this.maxElements = 10000;
  }

  async init(maxElements = 10000) {
    this.maxElements = maxElements;
    this.lib = await loadHnsw();
    this.index = new this.lib.HierarchicalNSW('cosine', this.dim, maxElements);
    if (typeof this.index.initIndex === 'function') this.index.initIndex(maxElements);
    else if (typeof this.index.initGraph === 'function') this.index.initGraph(maxElements);
    this.ready = true;
    return this;
  }

  async save(key = 'default') {
    if (!this.ready) throw new Error('index not initialized');
    if (typeof this.index.writeIndex === 'function') {
      await this.index.writeIndex(IDX_FILE);
    }
    try {
      localStorage.setItem(META_PREFIX + key, JSON.stringify(metaOf(this)));
    } catch (e) {
      console.warn('[vector-index] meta save failed:', e);
    }
  }

  static async load(dim, key = 'default', maxElements = 10000) {
    const vi = new VectorIndex(dim);
    await vi.init(maxElements);
    let meta = null;
    try {
      meta = JSON.parse(localStorage.getItem(META_PREFIX + key) || 'null');
    } catch {}
    if (!meta) return vi;
    if (meta.maxElements && meta.maxElements > maxElements) {
      // reinit with larger capacity
      vi.maxElements = meta.maxElements;
      await vi.init(meta.maxElements);
    }
    if (typeof vi.index.readIndex === 'function') {
      try {
        await vi.index.readIndex(IDX_FILE, vi.maxElements);
      } catch (e) {
        console.warn('[vector-index] readIndex failed:', e);
        return vi;
      }
    }
    applyMeta(vi, meta);
    return vi;
  }

  add(id, vector) {
    if (!this.ready) throw new Error('index not initialized');
    if (this.idToIdx.has(id)) return;
    this._ensureCapacity();
    const idx = this.ids.length;
    this.ids.push(id);
    this.idToIdx.set(id, idx);
    try {
      this.index.addPoint(vector, idx);
    } catch (e) {
      // rollback: ids/idToIdx không được trỏ tới label chưa có trong đồ thị
      this.ids.pop();
      this.idToIdx.delete(id);
      throw e;
    }
  }

  remove(id) {
    // hnswlib không xoá thật được: giữ label ổn định và đánh dấu tombstone.
    const idx = this.idToIdx.get(id);
    if (idx === undefined) return false;
    this.idToIdx.delete(id);
    this.deleted.add(idx);
    try {
      if (typeof this.index.markDelete === 'function') this.index.markDelete(idx);
    } catch (e) {
      console.warn('[vector-index] markDelete failed:', e);
    }
    return true;
  }

  search(vector, k = 10) {
    if (!this.ready) throw new Error('index not initialized');
    const live = this.size();
    if (!Number.isFinite(k) || k <= 0 || live === 0) return [];
    const limit = Math.min(Math.floor(k), live);
    // lấy dư đúng bằng số tombstone để bù các label đã xoá có thể lọt vào top-k
    const fetchCount = Math.min(this.ids.length, limit + this.deleted.size);
    const res = this.index.searchKnn(vector, fetchCount);
    const out = [];
    for (let i = 0; i < res.neighbors.length; i++) {
      const idx = res.neighbors[i];
      if (this.deleted.has(idx)) continue;
      const id = this.ids[idx];
      if (id === undefined) continue;
      out.push({ id, distance: res.distances[i] });
      if (out.length >= limit) break;
    }
    return out;
  }

  size() {
    return this.ids.length - this.deleted.size;
  }

  _ensureCapacity() {
    if (this.ids.length < this.maxElements) return;
    if (typeof this.index.resizeIndex !== 'function') return;
    const next = Math.max(this.maxElements * 2, this.ids.length + 16);
    this.index.resizeIndex(next);
    this.maxElements = next;
  }
}

export async function createVectorIndex(dim, maxElements) {
  const vi = new VectorIndex(dim);
  await vi.init(maxElements);
  return vi;
}

if (typeof window !== 'undefined') {
  window.createVectorIndex = createVectorIndex;
  window.loadHnsw = loadHnsw;
  window.VectorIndex = VectorIndex;
}
export default { loadHnsw, VectorIndex, createVectorIndex, metaOf, applyMeta };
