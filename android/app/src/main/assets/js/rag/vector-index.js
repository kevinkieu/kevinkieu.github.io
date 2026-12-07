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

export class VectorIndex {
  constructor(dim) {
    this.dim = dim;
    this.ids = [];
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
      localStorage.setItem(
        META_PREFIX + key,
        JSON.stringify({ dim: this.dim, ids: this.ids, maxElements: this.maxElements })
      );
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
    vi.ids = meta.ids || [];
    vi.idToIdx = new Map(vi.ids.map((id, i) => [id, i]));
    return vi;
  }

  add(id, vector) {
    if (!this.ready) throw new Error('index not initialized');
    if (this.idToIdx.has(id)) return;
    const idx = this.ids.length;
    this.ids.push(id);
    this.idToIdx.set(id, idx);
    this.index.addPoint(vector, idx);
  }

  remove(id) {
    // hnswlib không hỗ trợ remove hiệu quả; đánh dấu và rebuild sau.
    this.idToIdx.delete(id);
    this.ids = this.ids.filter(x => x !== id);
  }

  search(vector, k = 10) {
    if (!this.ready) throw new Error('index not initialized');
    const res = this.index.searchKnn(vector, Math.min(k, this.ids.length));
    const out = [];
    for (let i = 0; i < res.neighbors.length; i++) {
      const idx = res.neighbors[i];
      const id = this.ids[idx];
      if (id === undefined) continue;
      out.push({ id, distance: res.distances[i] });
    }
    return out;
  }

  size() {
    return this.ids.length;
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
export default { loadHnsw, VectorIndex, createVectorIndex };
