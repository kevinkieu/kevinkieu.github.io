/* ==========================================================================
   Jarvis AI - Vector Store, Cosine Similarity & HNSW (Wave C split:
   js/rag/vector-store.js)
   Trích từ js/rag.js: khởi tạo IndexedDB vector store, tombstone ID đã xoá,
   CRUD vector item (save/getAll/delete/delete by doc/clear/import), cosine
   similarity và HNSW narrow (load index persist, build mới, cache theo
   số item + số chiều). Classic IIFE expose window.JarvisRAGVectorStore;
   js/rag.js inject renderMemoryList, renderDocsList qua configure() để hành
   vi giữ nguyên tuyệt đối.
   ========================================================================== */
(function () {
  'use strict';

  // --- DATABASE CONFIGURATION ---
  const VECTOR_DB_NAME = 'Jarvis_Vector_DB';
  const VECTOR_STORE_NAME = 'knowledge_vectors';
  const VECTOR_DB_VERSION = 1;

  let vDb = null;

  /**
   * @typedef {Object} VectorStoreDeps
   * @property {() => *} renderMemoryList
   * @property {() => *} renderDocsList
   */
  /** @type {VectorStoreDeps} */
  let deps = {
    renderMemoryList: () => {},
    renderDocsList: () => {},
  };

  function configure(nextDeps) {
    if (!nextDeps) return;
    deps = Object.assign({}, deps, nextDeps);
  }

  function renderMemoryList() {
    return deps.renderMemoryList();
  }
  function renderDocsList() {
    return deps.renderDocsList();
  }

  // --- VECTOR DATABASE INITIALIZATION ---
  function initVectorDB() {
    return new Promise((resolve, reject) => {
      if (vDb) return resolve(vDb);
      const req = indexedDB.open(VECTOR_DB_NAME, VECTOR_DB_VERSION);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(VECTOR_STORE_NAME)) {
          const store = db.createObjectStore(VECTOR_STORE_NAME, { keyPath: 'id' });
          store.createIndex('type', 'type', { unique: false });
          store.createIndex('docName', 'docName', { unique: false });
          store.createIndex('createdAt', 'createdAt', { unique: false });
        }
      };
      req.onsuccess = e => {
        vDb = e.target.result;
        resolve(vDb);
      };
      req.onerror = e => reject(e);
    });
  }

  // Helper ghi nhớ ID tri thức đã xóa để tránh bị hồi sinh khi sync 2 chiều
  function recordDeletedVectorId(id) {
    if (!id) return;
    try {
      const ls = window.ls || localStorage;
      const list = JSON.parse(ls.getItem('jarvis_deleted_vector_ids') || '[]');
      if (!list.includes(id)) {
        list.push(id);
        if (list.length > 500) list.shift();
        ls.setItem('jarvis_deleted_vector_ids', JSON.stringify(list));
      }
    } catch (e) {}
  }

  // --- DB CRUD HELPERS ---
  async function saveVectorItem(item) {
    const db = await initVectorDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(VECTOR_STORE_NAME, 'readwrite');
      tx.objectStore(VECTOR_STORE_NAME).put(item);
      tx.oncomplete = () => {
        if (window.JarvisSync && typeof window.JarvisSync.scheduleAutoSync === 'function') {
          window.JarvisSync.scheduleAutoSync();
        }
        resolve(item);
      };
      tx.onerror = e => reject(e);
    });
  }

  async function getAllVectorItems(type = null) {
    const db = await initVectorDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(VECTOR_STORE_NAME, 'readonly');
      const store = tx.objectStore(VECTOR_STORE_NAME);
      const req =
        type && store.indexNames && store.indexNames.contains('type')
          ? store.index('type').getAll(type)
          : store.getAll();
      req.onsuccess = () => {
        const list = req.result || [];
        resolve(type ? list.filter(it => it.type === type) : list);
      };
      req.onerror = e => reject(e);
    });
  }

  async function deleteVectorItem(id) {
    recordDeletedVectorId(id);
    const db = await initVectorDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(VECTOR_STORE_NAME, 'readwrite');
      tx.objectStore(VECTOR_STORE_NAME).delete(id);
      tx.oncomplete = () => {
        if (window.JarvisSync && typeof window.JarvisSync.scheduleAutoSync === 'function') {
          window.JarvisSync.scheduleAutoSync();
        }
        resolve(true);
      };
      tx.onerror = e => reject(e);
    });
  }

  async function deleteDocumentVectors(docName) {
    const db = await initVectorDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(VECTOR_STORE_NAME, 'readwrite');
      const store = tx.objectStore(VECTOR_STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const items = req.result || [];
        items.forEach(item => {
          if (item.docName === docName || item.metadata?.docName === docName) {
            recordDeletedVectorId(item.id);
            store.delete(item.id);
          }
        });
      };
      tx.oncomplete = () => {
        if (window.JarvisSync && typeof window.JarvisSync.scheduleAutoSync === 'function') {
          window.JarvisSync.scheduleAutoSync();
        }
        resolve(true);
      };
      tx.onerror = e => reject(e);
    });
  }

  async function clearAllVectorDB() {
    const db = await initVectorDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(VECTOR_STORE_NAME, 'readwrite');
      tx.objectStore(VECTOR_STORE_NAME).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = e => reject(e);
    });
  }

  async function importKnowledgeItems(items, clearExisting = false) {
    if (!Array.isArray(items)) return 0;
    const db = await initVectorDB();
    if (clearExisting) {
      await clearAllVectorDB();
    }
    const ls = window.ls || localStorage;
    const deletedIds = new Set(JSON.parse(ls.getItem('jarvis_deleted_vector_ids') || '[]'));
    return new Promise((resolve, reject) => {
      if (!items.length) {
        renderMemoryList();
        renderDocsList();
        return resolve(0);
      }
      const tx = db.transaction(VECTOR_STORE_NAME, 'readwrite');
      const store = tx.objectStore(VECTOR_STORE_NAME);
      let count = 0;
      items.forEach(it => {
        if (it && it.id && !deletedIds.has(it.id)) {
          store.put(it);
          count++;
        }
      });
      tx.oncomplete = () => {
        renderMemoryList();
        renderDocsList();
        resolve(count);
      };
      tx.onerror = e => reject(e);
    });
  }

  // --- COSINE SIMILARITY CALCULATION (0ms In-Browser Math) ---
  function cosineSimilarity(vecA, vecB) {
    if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
    let dot = 0,
      normA = 0,
      normB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dot += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  // --- HNSW VECTOR INDEX (Phase 1.1, opt-in) ---
  let _hnswCache = { key: null, index: null };
  async function ensureVectorIndexFactory() {
    if (typeof window.createVectorIndex === 'function') return window.createVectorIndex;
    if (window.__vectorIndexLoading) return window.__vectorIndexLoading;
    window.__vectorIndexLoading = new Promise(resolve => {
      try {
        const s = document.createElement('script');
        s.type = 'module';
        s.src = './js/rag/vector-index.js';
        s.onload = () =>
          resolve(typeof window.createVectorIndex === 'function' ? window.createVectorIndex : null);
        s.onerror = () => resolve(null);
        document.head.appendChild(s);
      } catch (e) {
        resolve(null);
      }
    });
    return window.__vectorIndexLoading;
  }

  async function narrowWithHnsw(queryVector, allItems, topK) {
    const factory = await ensureVectorIndexFactory();
    if (typeof factory !== 'function') return null;
    const key = allItems.length + ':' + queryVector.length;
    if (!_hnswCache.index || _hnswCache.key !== key) {
      let vi = null;
      // 1) Thử load index đã persist (IndexedDB-backed) nếu có
      try {
        const { VectorIndex } = await import('./vector-index.js');
        vi = await VectorIndex.load(queryVector.length, 'rag', Math.max(allItems.length + 16, 64));
        if (vi && vi.size() !== allItems.length) vi = null; // stale
      } catch (e) {
        console.warn('[RAG] HNSW load failed, rebuilding:', e);
        vi = null;
      }
      // 2) Xây mới nếu chưa có
      if (!vi) {
        vi = await factory(queryVector.length, Math.max(allItems.length + 16, 64));
        for (const it of allItems) {
          if (it && it.vector && Array.isArray(it.vector)) {
            try {
              vi.add(it.id, it.vector);
            } catch (e) {
              /* duplicate id or full index */
            }
          }
        }
        try {
          await vi.save('rag');
        } catch (e) {
          console.warn('[RAG] HNSW save failed:', e);
        }
      }
      _hnswCache = { key, index: vi };
    }
    const res = _hnswCache.index.search(queryVector, Math.min(topK * 6, allItems.length));
    return new Set((res || []).map(r => r.id));
  }

  window.JarvisRAGVectorStore = {
    configure,
    initVectorDB,
    recordDeletedVectorId,
    saveVectorItem,
    getAllVectorItems,
    deleteVectorItem,
    deleteDocumentVectors,
    clearAllVectorDB,
    importKnowledgeItems,
    cosineSimilarity,
    ensureVectorIndexFactory,
    narrowWithHnsw,
  };
})();
