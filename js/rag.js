/* ==========================================================================
   Jarvis AI - Knowledge Base, RAG Studio & Semantic Search (js/rag.js)
   Powered by Gemini Embedding 2 (Unified Multimodal Embedding Engine)
   ========================================================================== */

(function () {
  'use strict';

  // --- MODEL IDENTIFIERS ---
  const PRIMARY_EMBEDDING_MODEL = 'gemini-embedding-2';
  const FALLBACK_EMBEDDING_MODEL = 'gemini-embedding-001';

  // --- DATABASE CONFIGURATION ---
  const VECTOR_DB_NAME = 'Jarvis_Vector_DB';
  const VECTOR_STORE_NAME = 'knowledge_vectors';
  const VECTOR_DB_VERSION = 1;

  let vDb = null;
  const embeddingCache = new Map();

  // --- LAZY LOAD GOOGLE GENAI SDK ---
  // RAG/embedding paths must not assume window.GoogleGenAI was already loaded by
  // a chat/send flow. Trigger the lazy loader (index.html) on demand, with a
  // clear error if it genuinely fails (network/CDN).
  async function ensureGenAI() {
    if (window.GoogleGenAI) return window.GoogleGenAI;
    if (typeof window.ensureGoogleGenAI === 'function') {
      try {
        const loaded = await window.ensureGoogleGenAI();
        if (loaded) {
          window.GoogleGenAI =
            (loaded && (loaded.GoogleGenAI || loaded.default)) || loaded || window.GoogleGenAI;
        }
      } catch (e) {
        // fall through to the check below
      }
    }
    if (!window.GoogleGenAI) {
      throw new Error('Thư viện GoogleGenAI chưa sẵn sàng. Kiểm tra kết nối mạng/CDN và thử lại.');
    }
    return window.GoogleGenAI;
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
        const { VectorIndex } = await import('./rag/vector-index.js');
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

  // --- API KEY RETRIEVAL ---
  function getActiveApiKey() {
    if (window.apiKeys && Array.isArray(window.apiKeys) && window.apiKeys.length) {
      for (const k of window.apiKeys) {
        if (typeof k === 'string' && k.trim()) return k.trim();
      }
    }
    const ls = window.ls || localStorage;
    for (let i = 1; i <= 10; i++) {
      let k = (
        ls.getItem(`jarvis_api_${i}`) ||
        ls.getItem(`huanmu_api_${i}`) ||
        ls.getItem(`javiss_api_${i}`) ||
        ''
      ).trim();
      if (k) {
        if (
          typeof window.deobfuscateKey === 'function' &&
          (k.startsWith('JVENC_') || k.startsWith('ENC_'))
        ) {
          k = window.deobfuscateKey(k);
        }
        return k;
      }
    }
    return '';
  }

  // --- HELPER: FILE TO BASE64 FOR MULTIMODAL EMBEDDINGS ---
  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      let mimeType = file.type || '';
      if (!mimeType) {
        const ext = (file.name || '').split('.').pop().toLowerCase();
        const map = {
          pdf: 'application/pdf',
          jpg: 'image/jpeg',
          jpeg: 'image/jpeg',
          png: 'image/png',
          webp: 'image/webp',
          gif: 'image/gif',
          mp3: 'audio/mp3',
          wav: 'audio/wav',
          m4a: 'audio/m4a',
          ogg: 'audio/ogg',
          mp4: 'video/mp4',
          webm: 'video/webm',
          mov: 'video/quicktime',
        };
        mimeType = map[ext] || 'application/octet-stream';
      }
      const reader = new FileReader();
      reader.onload = () =>
        resolve({
          mimeType,
          data: String(reader.result).split(',')[1],
        });
      reader.onerror = e => reject(e);
      reader.readAsDataURL(file);
    });
  }

  // --- MULTIMODAL EMBEDDING API CALL (Gemini Embedding 2 Unified Space) ---
  async function getEmbedding(input, options = {}) {
    if (!input) return null;

    let customApiKey = null,
      taskType = null,
      title = null,
      outputDimensionality = 768;
    if (typeof options === 'string') {
      customApiKey = options;
    } else if (options && typeof options === 'object') {
      /** @type {any} */
      const opts = options;
      customApiKey = opts.apiKey || null;
      taskType = opts.taskType || null;
      title = opts.title || null;
      outputDimensionality = opts.outputDimensionality || 768;
    }

    const apiKey = customApiKey || getActiveApiKey();
    if (!apiKey) {
      throw new Error('Cần ít nhất 1 Google API Key hợp lệ trong Cài đặt để tạo Vector Embedding.');
    }

    if (!window.GoogleGenAI) {
      try {
        await ensureGenAI();
      } catch (e) {
        throw new Error(
          'Thư viện GoogleGenAI chưa sẵn sàng. Kiểm tra kết nối mạng/CDN và thử lại.'
        );
      }
    }
    if (!window.GoogleGenAI) {
      throw new Error('Thư viện GoogleGenAI chưa sẵn sàng. Kiểm tra kết nối mạng/CDN và thử lại.');
    }

    const isString = typeof input === 'string';
    const cleanText = isString ? input.trim() : '';
    if (isString && !cleanText) return null;

    // Cache hit for text
    const cacheKey = isString ? `${taskType || 'none'}_${outputDimensionality}_${cleanText}` : null;
    if (cacheKey && embeddingCache.has(cacheKey)) {
      return embeddingCache.get(cacheKey);
    }

    const ai = new window.GoogleGenAI({ apiKey });
    let vector = null;

    // Chuẩn bị nội dung đầu vào cho gemini-embedding-2 (Text / Image / Audio / Video / PDF)
    let contentsForModel2;
    if (isString) {
      // Định dạng tiền tố theo chuẩn tài liệu chính thức của Google cho Gemini Embedding 2
      if (taskType === 'RETRIEVAL_QUERY') {
        contentsForModel2 = `task: search result | query: ${cleanText}`;
      } else if (taskType === 'RETRIEVAL_DOCUMENT') {
        contentsForModel2 = `title: ${title || 'none'} | text: ${cleanText}`;
      } else if (taskType === 'SEMANTIC_SIMILARITY') {
        contentsForModel2 = `task: sentence similarity | query: ${cleanText}`;
      } else {
        contentsForModel2 = cleanText;
      }
    } else if (input.inlineData) {
      // Media part (image, audio, video, pdf)
      contentsForModel2 = [{ inlineData: input.inlineData }];
      if (title) {
        /** @type {any[]} */ (contentsForModel2).push({ text: `title: ${title}` });
      }
    } else if (Array.isArray(input)) {
      contentsForModel2 = input;
    } else {
      contentsForModel2 = input;
    }

    const configModel2 = {
      outputDimensionality,
    };

    try {
      // 1. Model thế hệ mới nhất: gemini-embedding-2 (Đa phương thức, MRL 768 chiều auto-normalized)
      const res = await ai.models.embedContent({
        model: PRIMARY_EMBEDDING_MODEL,
        contents: contentsForModel2,
        config: configModel2,
      });
      vector = res?.embedding?.values || res?.embeddings?.[0]?.values;
    } catch (err) {
      console.warn(
        `[RAG] ${PRIMARY_EMBEDDING_MODEL} gặp sự cố, tự động dùng ${FALLBACK_EMBEDDING_MODEL}:`,
        err
      );
      try {
        // 2. Dự phòng: gemini-embedding-001 (chỉ hỗ trợ text)
        if (isString) {
          const configModel1 = { outputDimensionality };
          if (taskType) {
            configModel1.taskType = taskType;
            if (title && taskType === 'RETRIEVAL_DOCUMENT') configModel1.title = title;
          }
          const fallbackRes = await ai.models.embedContent({
            model: FALLBACK_EMBEDDING_MODEL,
            contents: cleanText,
            config: configModel1,
          });
          vector = fallbackRes?.embedding?.values || fallbackRes?.embeddings?.[0]?.values;
        } else {
          throw err;
        }
      } catch (err2) {
        console.error('[RAG] Không thể tạo vector embedding:', err2);
        throw err2;
      }
    }

    if (vector && Array.isArray(vector)) {
      if (cacheKey) {
        embeddingCache.set(cacheKey, vector);
        if (embeddingCache.size > 500) {
          const firstKey = embeddingCache.keys().next().value;
          embeddingCache.delete(firstKey);
        }
      }
      return vector;
    }

    throw new Error('Không nhận được vector từ Google Gemini API.');
  }

  // --- BATCH EMBEDDING (hiệu năng): nhúng nhiều văn bản trong 1 request ---
  // Trả về mảng vector cùng thứ tự input. Lỗi batch -> fallback từng item.
  async function getEmbeddingsBatch(inputs, options = {}) {
    const arr = Array.isArray(inputs) ? inputs : [inputs];
    if (!arr.length) return [];
    const customApiKey = typeof options === 'string' ? options : options?.apiKey || null;
    const taskType = typeof options === 'string' ? null : options?.taskType || null;
    const title = typeof options === 'string' ? null : options?.title || null;
    const outputDimensionality =
      (typeof options === 'object' && /** @type {any} */ (options)?.outputDimensionality) || 768;

    const apiKey = customApiKey || getActiveApiKey();
    if (!apiKey) {
      throw new Error('Cần ít nhất 1 Google API Key hợp lệ trong Cài đặt để tạo Vector Embedding.');
    }
    if (!window.GoogleGenAI) {
      try {
        await ensureGenAI();
      } catch (e) {
        throw new Error(
          'Thư viện GoogleGenAI chưa sẵn sàng. Kiểm tra kết nối mạng/CDN và thử lại.'
        );
      }
    }
    if (!window.GoogleGenAI) {
      throw new Error('Thư viện GoogleGenAI chưa sẵn sàng. Kiểm tra kết nối mạng/CDN và thử lại.');
    }

    // Cache lookup
    const results = new Array(arr.length).fill(null);
    const uncachedIdx = [];
    for (let i = 0; i < arr.length; i++) {
      const inp = arr[i];
      const isStr = typeof inp === 'string';
      const clean = isStr ? String(inp).trim() : '';
      if (isStr && !clean) {
        results[i] = null;
        continue;
      }
      const ck = isStr ? `${taskType || 'none'}_${outputDimensionality}_${clean}` : null;
      if (ck && embeddingCache.has(ck)) {
        results[i] = embeddingCache.get(ck);
      } else {
        uncachedIdx.push(i);
      }
    }
    if (!uncachedIdx.length) return results;

    // Chuẩn bị contents cho model 2 (đa phương thức chỉ text ở đây cho batch)
    const buildContent = inp => {
      const isStr = typeof inp === 'string';
      const clean = isStr ? String(inp).trim() : '';
      if (taskType === 'RETRIEVAL_QUERY') return `task: search result | query: ${clean}`;
      if (taskType === 'RETRIEVAL_DOCUMENT') return `title: ${title || 'none'} | text: ${clean}`;
      if (taskType === 'SEMANTIC_SIMILARITY') return `task: sentence similarity | query: ${clean}`;
      return clean;
    };

    const uncachedInputs = uncachedIdx.map(i => arr[i]);
    const contents = uncachedInputs.map(buildContent);

    try {
      const ai = new window.GoogleGenAI({ apiKey });
      const res = await ai.models.embedContent({
        model: PRIMARY_EMBEDDING_MODEL,
        contents,
        config: { outputDimensionality },
      });
      const embs = Array.isArray(res?.embeddings)
        ? res.embeddings
        : res?.embedding
          ? [res.embedding]
          : [];
      for (let k = 0; k < uncachedIdx.length; k++) {
        const vec = embs[k]?.values || embs[k]?.embedding?.values || null;
        const i = uncachedIdx[k];
        if (vec && Array.isArray(vec)) {
          results[i] = vec;
          const inp = arr[i];
          const isStr = typeof inp === 'string';
          const clean = isStr ? String(inp).trim() : '';
          const ck = isStr ? `${taskType || 'none'}_${outputDimensionality}_${clean}` : null;
          if (ck) {
            embeddingCache.set(ck, vec);
            if (embeddingCache.size > 500) {
              const firstKey = embeddingCache.keys().next().value;
              embeddingCache.delete(firstKey);
            }
          }
        }
      }
    } catch (err) {
      console.warn('[RAG] Batch embedding thất bại, fallback từng item:', err);
      // Fallback sequential
      for (const i of uncachedIdx) {
        try {
          results[i] = await getEmbedding(arr[i], {
            apiKey: customApiKey,
            taskType,
            title,
            outputDimensionality,
          });
        } catch (e) {
          results[i] = null;
        }
      }
    }

    // Fallback các item còn null (batch trả thiếu)
    for (let k = 0; k < uncachedIdx.length; k++) {
      const i = uncachedIdx[k];
      if (!results[i]) {
        try {
          results[i] = await getEmbedding(arr[i], {
            apiKey: customApiKey,
            taskType,
            title,
            outputDimensionality,
          });
        } catch (e) {
          results[i] = null;
        }
      }
    }

    return results;
  }

  // --- TEXT CHUNKING WITH OVERLAP ---

  function chunkText(text, chunkSize = 750, overlap = 100) {
    if (!text || !text.trim()) return [];
    const clean = text.trim();
    if (clean.length <= chunkSize) return [clean];

    const chunks = [];
    let start = 0;
    while (start < clean.length) {
      let end = start + chunkSize;
      if (end < clean.length) {
        // Cắt tự nhiên tại dấu chấm câu hoặc ngắt dòng gần nhất
        const sub = clean.substring(start, end);
        const lastBreak = Math.max(
          sub.lastIndexOf('\n'),
          sub.lastIndexOf('. '),
          sub.lastIndexOf('? '),
          sub.lastIndexOf('! ')
        );
        if (lastBreak > chunkSize * 0.5) {
          end = start + lastBreak + 1;
        }
      } else {
        end = clean.length;
      }

      const chunk = clean.substring(start, end).trim();
      if (chunk.length >= 20) {
        chunks.push(chunk);
      }

      // Quan trọng: Nếu end đã chạm tới hoặc vượt qua cuối chuỗi thì dừng ngay lập tức
      if (end >= clean.length) {
        break;
      }

      // Tiến start lên: lùi lại overlap từ end, nhưng luôn phải lớn hơn start cũ để tránh lặp vô tận
      const nextStart = end - overlap;
      if (nextStart <= start) {
        start = start + Math.max(1, Math.floor(chunkSize * 0.5));
      } else {
        start = nextStart;
      }
    }
    return chunks;
  }

  // Chuẩn hoá text để so trùng: bỏ khác biệt hoa/thường, khoảng trắng và dấu câu
  function normalizeMemoryText(t) {
    return String(t || '')
      .toLowerCase()
      .normalize('NFC')
      .replace(/\s+/g, ' ')
      .replace(/[.,;:!?…"'“”‘’()\[\]{}]/g, '')
      .trim();
  }

  function getMemoryDedupApi() {
    return window.JarvisMemoryDedup || null;
  }

  // --- GỘP TRÍ NHỚ TRÙNG LẶP (KHÔNG GỌI MẠNG ĐỂ SO SÁNH) ---
  function memoryVectorOf(record) {
    if (!record || typeof record !== 'object') return null;
    const dedup = getMemoryDedupApi();
    if (dedup && typeof dedup.extractVector === 'function') {
      return dedup.extractVector(record);
    }
    return Array.isArray(record.vector) && record.vector.length ? record.vector : null;
  }

  function toPlainVector(vec) {
    if (!vec) return null;
    if (Array.isArray(vec)) return vec;
    const dedup = getMemoryDedupApi();
    if (dedup && typeof dedup.vectorToArray === 'function') {
      return dedup.vectorToArray(vec);
    }
    try {
      return Array.prototype.slice.call(vec).map(Number);
    } catch (_) {
      return null;
    }
  }

  async function reembedMergedMemory(mergedItem, members, fallbackVector, customApiKey) {
    const candidates = (Array.isArray(members) ? members : []).filter(Boolean);
    const mergedText = String(mergedItem.text || '').trim();
    const mergedTitle = String(mergedItem.title || '').trim();
    for (const c of candidates) {
      if (!c) continue;
      const text = String(c.text || c.content || c.title || '').trim();
      if (text !== mergedText) continue;
      if (String(c.title || '').trim() !== mergedTitle) continue;
      const reusable = toPlainVector(memoryVectorOf(c));
      if (reusable) return reusable;
    }
    try {
      return await getEmbedding(mergedItem.text, {
        taskType: 'RETRIEVAL_DOCUMENT',
        title: mergedItem.title || 'Ghi nhớ cá nhân',
        apiKey: customApiKey,
      });
    } catch (e) {
      console.warn('[Memory] Không thể nhúng lại nội dung đã gộp, giữ vector cũ:', e);
      const fromFallback = toPlainVector(fallbackVector);
      if (fromFallback) return fromFallback;
      for (const c of candidates) {
        const v = toPlainVector(memoryVectorOf(c));
        if (v) return v;
      }
      return null;
    }
  }

  /**
   * Tìm nhóm trí nhớ trùng nhau hiện có (dùng lại vector đã lưu, 0 request mạng).
   * Trả về mảng các cụm, mỗi cụm là mảng item >= 2 phần tử.
   */
  async function findDuplicateMemories() {
    const dedup = getMemoryDedupApi();
    if (!dedup) throw new Error('Mô-đun gộp trí nhớ chưa sẵn sàng.');
    const existing = await getAllVectorItems('memory');
    return dedup.findDuplicateClusters(existing || []);
  }

  /**
   * Gộp toàn bộ nhóm trí nhớ trùng đang lưu (do người dùng bấm nút).
   * Giữ bản cũ nhất làm gốc, gộp nội dung chi tiết, nhúng lại nếu nội dung đổi,
   * xóa các bản thừa qua deleteVectorItem để ghi tombstone chống hồi sinh khi sync.
   */
  async function mergeDuplicateMemories(opts = {}) {
    const dedup = getMemoryDedupApi();
    if (!dedup) throw new Error('Mô-đun gộp trí nhớ chưa sẵn sàng.');
    const existing = (await getAllVectorItems('memory')) || [];
    const clusters = dedup.findDuplicateClusters(existing);
    let removedCount = 0;
    const mergedIds = [];

    for (const cluster of clusters) {
      const keeper = cluster[0];
      const result = dedup.mergeMemoryRecords(cluster, {
        keeperId: keeper.id,
        now: Date.now(),
      });
      if (!result.item) continue;
      const merged = result.item;
      let fallback = null;
      for (const c of cluster) {
        const v = toPlainVector(memoryVectorOf(c));
        if (v) {
          fallback = v;
          break;
        }
      }
      merged.vector = await reembedMergedMemory(
        merged,
        result.members,
        fallback,
        opts.apiKey || null
      );
      if (!Array.isArray(merged.vector)) {
        const plain = toPlainVector(merged.vector) || fallback;
        if (plain) merged.vector = plain;
      }
      await saveVectorItem(merged);
      mergedIds.push(merged.id);
      for (const rid of result.removedIds) {
        await deleteVectorItem(rid);
        removedCount++;
      }
    }

    if (!opts.skipRender) await renderMemoryList();
    const remainingItems = opts.skipRender ? null : await getAllVectorItems('memory');
    return {
      groups: clusters.length,
      mergedCount: clusters.length,
      removedCount,
      mergedIds,
      remaining: remainingItems ? remainingItems.length : existing.length - removedCount,
      items: remainingItems || [],
    };
  }

  // --- KNOWLEDGE BASE: ADD PERSONAL MEMORY (SECOND BRAIN) ---
  // Tự gộp khi lưu: so vector + token nội dung (không gọi mạng để so sánh) với
  // trí nhớ hiện có; nếu trùng thì gộp nội dung chi tiết, cập nhật timestamp,
  // nhúng lại khi nội dung đổi. Trả về item kèm cờ deduped: true/false.
  async function addMemoryItem({ title, text, category = 'personal' }, customApiKey = null) {
    if (!text || !text.trim()) throw new Error('Nội dung không được để trống.');
    const cleanText = text.trim();
    const cleanTitle = (title || 'Ghi nhớ cá nhân').trim();
    const embedding = await getEmbedding(cleanText, {
      taskType: 'RETRIEVAL_DOCUMENT',
      title: cleanTitle,
      apiKey: customApiKey,
    });

    const dedup = getMemoryDedupApi();
    try {
      const existing = await getAllVectorItems('memory');
      if (dedup) {
        const candidate = {
          title: cleanTitle,
          text: cleanText,
          category: category || 'personal',
          vector: embedding,
        };
        let dup = null;
        let bestScore = -1;
        for (const it of existing || []) {
          if (!it || it.type !== 'memory') continue;
          const cmp = dedup.compareMemories(it, candidate);
          if (!cmp.duplicate) continue;
          const score = (cmp.cosine == null ? 0 : cmp.cosine) + (cmp.tokenOverlap || 0);
          if (score > bestScore) {
            bestScore = score;
            dup = it;
          }
        }
        if (dup) {
          const mergeResult = dedup.mergeMemoryRecords([dup, candidate], {
            keeperId: dup.id,
            now: Date.now(),
          });
          const merged = mergeResult.item;
          const dupVector = toPlainVector(memoryVectorOf(dup));
          const fallback = cleanText === merged.text ? embedding : dupVector || embedding;
          merged.vector = await reembedMergedMemory(
            merged,
            mergeResult.members,
            fallback,
            customApiKey
          );
          await saveVectorItem(merged);
          console.log('[Memory] Gộp vào trí nhớ có sẵn:', merged.title);
          renderMemoryList();
          return Object.assign({}, merged, { deduped: true });
        }
      } else {
        // Fallback tối thiểu nếu module dedup chưa nạp.
        const norm = normalizeMemoryText(cleanText);
        const dup = (existing || []).find(it => {
          if (!it || it.type !== 'memory') return false;
          const itNorm = normalizeMemoryText(it.text);
          return (
            itNorm && norm && (itNorm === norm || itNorm.includes(norm) || norm.includes(itNorm))
          );
        });
        if (dup) {
          const merged = Object.assign({}, dup, {
            title: cleanTitle,
            text: cleanText.length >= String(dup.text || '').length ? cleanText : dup.text,
            category: category || dup.category || 'personal',
            vector:
              cleanText.length >= String(dup.text || '').length
                ? embedding
                : memoryVectorOf(dup) || embedding,
            updatedAt: Date.now(),
          });
          await saveVectorItem(merged);
          renderMemoryList();
          return Object.assign({}, merged, { deduped: true });
        }
      }
    } catch (dupErr) {
      console.warn('[Memory] Bỏ qua kiểm tra trùng lặp:', dupErr);
    }

    const id = `mem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const item = {
      id,
      type: 'memory',
      title: cleanTitle,
      text: cleanText,
      category: category || 'personal',
      vector: embedding,
      createdAt: Date.now(),
    };
    await saveVectorItem(item);
    return Object.assign({}, item, { deduped: false });
  }

  // --- RAG STUDIO: INDEX DOCUMENT ---
  async function indexDocument({ docName, text, onProgress = null }) {
    if (!docName || !text) throw new Error('Tên tệp và nội dung không được để trống.');
    const chunks = chunkText(text, 750, 100);
    if (!chunks.length) throw new Error('Tài liệu không có nội dung hợp lệ.');

    const docId = `doc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    let completed = 0;

    // Batch embedding: gộp chunks thành lô 8 để giảm số request & latency.
    const BATCH_SIZE = 8;
    for (let start = 0; start < chunks.length; start += BATCH_SIZE) {
      const batch = chunks.slice(start, start + BATCH_SIZE);
      if (onProgress) {
        onProgress({
          current: start + 1,
          total: chunks.length,
          percent: Math.round(((start + 1) / chunks.length) * 100),
          status: `Đang nhúng vector đoạn ${start + 1}-${Math.min(start + batch.length, chunks.length)}/${chunks.length} (batch)...`,
        });
      }
      let vectors = [];
      try {
        vectors = await getEmbeddingsBatch(batch, {
          taskType: 'RETRIEVAL_DOCUMENT',
          title: docName,
        });
      } catch (e) {
        vectors = new Array(batch.length).fill(null);
      }
      for (let j = 0; j < batch.length; j++) {
        const i = start + j;
        const vector = (vectors && vectors[j]) || null;
        const item = {
          id: `${docId}_chk_${i}`,
          type: 'doc',
          docName,
          chunkIndex: i,
          totalChunks: chunks.length,
          title: `${docName} (Đoạn ${i + 1}/${chunks.length})`,
          text: chunks[i],
          vector,
          metadata: { docName, chunkIndex: i, totalChunks: chunks.length },
          createdAt: Date.now(),
        };
        await saveVectorItem(item);
        completed++;
      }
      if (start + BATCH_SIZE < chunks.length) {
        await new Promise(r => setTimeout(r, 120));
      }
    }

    return { docName, totalChunks: chunks.length };
  }

  // --- PHASE 3: HYBRID RE-RANK (BM25 + recency trên shortlist) ---
  // Giữ semantic similarity làm chủ đạo; hybrid chỉ sắp xếp lại + chấm điểm
  // tổng (finalScore) để RAG không chỉ "gần vector" mà còn "đúng từ khóa".
  // Tắt bằng window.__useHybridRRF = false.
  function applyHybridRerank(results, cleanQuery, topK) {
    if (!Array.isArray(results) || !results.length) return [];
    try {
      const H = window.JarvisHybrid;
      if (H?.hybridRank && window.__useHybridRRF !== false) {
        const ranked = H.hybridRank(
          results.map(r => ({
            item: r.item,
            similarity: r.similarity,
            rawSimilarity: r.rawSimilarity,
            bm25: H.bm25Score(
              `${r.item.title || ''} ${r.item.docName || ''} ${r.item.text || ''}`,
              cleanQuery
            ),
          })),
          {
            now: Date.now(),
            recencyHalfLifeDays: window.__ragRecencyHalfLifeDays || 30,
          }
        );
        return ranked
          .map(r => ({
            item: r.item,
            similarity: r.similarity,
            rawSimilarity: r.rawSimilarity,
            finalScore: r.finalScore,
            rank: r.rank,
          }))
          .slice(0, topK);
      }
    } catch (e) {
      console.warn('[RAG] Hybrid re-rank thất bại, giữ thứ tự cũ:', e);
    }
    return results.slice(0, topK);
  }

  // --- VECTOR SEARCH WORKER (tránh block UI khi kho tri thức lớn) ---
  let ragWorker = null;
  let ragWorkerSeq = 0;
  const ragWorkerPending = new Map();
  const RAG_WORKER_MIN_ITEMS = 400;

  function getRagWorker() {
    if (ragWorker) return ragWorker;
    try {
      ragWorker = new Worker('./js/rag.worker.js');
      ragWorker.onmessage = e => {
        const { token, success, results, error } = e.data || {};
        const entry = ragWorkerPending.get(token);
        if (!entry) return;
        ragWorkerPending.delete(token);
        clearTimeout(entry.timer);
        if (success) entry.resolve(results || []);
        else entry.reject(new Error(error || 'RAG worker error'));
      };
      ragWorker.onerror = () => {
        for (const [, entry] of ragWorkerPending) {
          clearTimeout(entry.timer);
          entry.reject(new Error('RAG worker failed'));
        }
        ragWorkerPending.clear();
        ragWorker = null; // lần sau quay lại main thread
      };
    } catch (e) {
      console.warn('[RAG] Không tạo được worker, dùng main thread:', e);
      ragWorker = null;
    }
    return ragWorker;
  }

  function searchVectorsInWorker(queryVector, allItems, cleanQuery, opts) {
    const worker = getRagWorker();
    if (!worker) return Promise.reject(new Error('no worker'));
    const token = ++ragWorkerSeq;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        ragWorkerPending.delete(token);
        reject(new Error('RAG worker timeout'));
      }, 5000);
      ragWorkerPending.set(token, { resolve, reject, timer });
      worker.postMessage({
        token,
        type: 'SEARCH',
        queryVector,
        allItems,
        options: { topK: opts.topK, threshold: opts.threshold, query: cleanQuery },
      });
    });
  }

  // --- SIMILARITY SEARCH ACROSS KNOWLEDGE BASE (HYBRID VECTOR + LEXICAL BOOST) ---
  async function searchSimilarVectors(query, options = {}) {
    const {
      topK = 4,
      threshold = 0.4,
      type = null,
      apiKey = null,
      taskType = 'RETRIEVAL_QUERY',
    } = options;
    const cleanQuery = (query || '').trim();
    if (!cleanQuery) return [];

    const queryVector = await getEmbedding(cleanQuery, { taskType, apiKey });
    if (!queryVector) return [];

    let allItems = await getAllVectorItems(type);
    if (!allItems.length) return [];

    // Phase 1.1: HNSW candidate narrowing (opt-in, graceful fallback).
    // Giảm số item phải tính cosine/lexical từ N xuống ~topK*6 khi kho lớn.
    if (allItems.length > 200 && window.__useHnswIndex !== false) {
      try {
        const cand = await narrowWithHnsw(queryVector, allItems, topK);
        if (cand && cand.size > 0 && cand.size < allItems.length) {
          allItems = allItems.filter(it => cand.has(it.id));
        }
      } catch (e) {
        console.warn('[RAG] HNSW narrowing thất bại, dùng toàn bộ kho:', e);
      }
    }

    // Kho lớn: tính cosine + lexical boost trong Worker để UI không giật.
    if (allItems.length >= RAG_WORKER_MIN_ITEMS) {
      try {
        const results = await searchVectorsInWorker(queryVector, allItems, cleanQuery, {
          topK,
          threshold,
        });
        if (Array.isArray(results)) return applyHybridRerank(results, cleanQuery, topK);
      } catch (e) {
        console.warn('[RAG] Worker search thất bại, quay lại main thread:', e);
      }
    }

    const qLower = cleanQuery.toLowerCase();
    // Danh sách stop words tiếng Việt và tiếng Anh phổ biến để lọc ra từ khóa thực chất
    const stopWords = new Set([
      'và',
      'là',
      'của',
      'có',
      'cho',
      'với',
      'nhé',
      'nha',
      'ạ',
      'ơi',
      'hãy',
      'các',
      'những',
      'được',
      'trong',
      'về',
      'khi',
      'nào',
      'gì',
      'sao',
      'thế',
      'thì',
      'ở',
      'tại',
      'the',
      'a',
      'an',
      'is',
      'of',
      'in',
      'and',
      'to',
      'for',
      'with',
      'on',
      'at',
    ]);
    const qTokens = qLower
      .split(/[\s,.;:!?\-+()/\[\]{}'"]+/)
      .filter(t => t.length >= 2 && !stopWords.has(t));

    const results = [];
    for (const item of allItems) {
      if (!item.vector || !Array.isArray(item.vector)) continue;
      const rawSim = cosineSimilarity(queryVector, item.vector);

      // HYBRID SEARCH: Vector Semantic Similarity + Lexical / Keyword Overlap Boost
      let boost = 0;
      const titleLower = ((item.title || '') + ' ' + (item.docName || '')).toLowerCase();
      const textLower = (item.text || '').toLowerCase();

      // A. Khớp nguyên cụm từ tìm kiếm trong Tiêu đề hoặc Nội dung
      if (titleLower.includes(qLower) || qLower.includes(titleLower.trim())) {
        boost += 0.25;
      } else if (textLower.includes(qLower)) {
        boost += 0.15;
      }

      // B. Khớp từng token từ khóa quan trọng
      if (qTokens.length > 0) {
        let titleTokenMatches = 0;
        let textTokenMatches = 0;
        for (const t of qTokens) {
          if (titleLower.includes(t)) titleTokenMatches++;
          if (textLower.includes(t)) textTokenMatches++;
        }
        const titleOverlap = titleTokenMatches / qTokens.length;
        const textOverlap = textTokenMatches / qTokens.length;

        boost += titleOverlap * 0.15 + textOverlap * 0.08;
      }

      const finalSim = Math.min(1.0, rawSim + boost);

      if (finalSim >= threshold) {
        results.push({ item, similarity: finalSim, rawSimilarity: rawSim });
      }
    }

    // Phase 3: hybrid re-rank (BM25 + recency) trước khi cắt topK
    return applyHybridRerank(results, cleanQuery, topK);
  }

  // --- BỘ LỌC Ý ĐỊNH THÔNG MINH (SMART INTENT FILTER: NHẬN DIỆN HỎI DANH TÍNH / THÔNG TIN CÁ NHÂN) ---
  function isPersonalIdentityQuery(prompt) {
    if (!prompt || typeof prompt !== 'string') return false;
    const p = prompt.toLowerCase().trim();

    // 1. Tên, danh xưng, danh tính
    const asksName =
      /(tôi tên gì|tên tôi là gì|tên của tôi là gì|tôi là ai|tên tui là gì|tui tên gì|tên mình là gì|mình tên gì|biết tôi tên gì|nhớ tôi tên gì|bạn biết tôi là ai|biết tôi là ai|tên tôi\?|tên tui\?)/i.test(
        p
      );

    // 2. Giới tính
    const asksGender =
      /(nam hay nữ|nữ hay nam|giới tính của tôi|giới tính tôi|tôi là nam hay|tôi là nữ hay|tôi là con trai hay|tôi là trai hay gái|tôi là đàn ông hay|giới tính gì)/i.test(
        p
      );

    // 3. Tuổi tác, ngày sinh, năm sinh
    const asksAgeOrDob =
      /(sinh ngày|sinh năm|ngày sinh|năm sinh|sinh nhật tôi|sinh nhật của tôi|tôi bao nhiêu tuổi|tuổi của tôi|tôi mấy tuổi)/i.test(
        p
      );

    // 4. Gia đình, con cái, vợ chồng, người thân
    const asksFamily =
      /(con (của )?tôi|con tui|mấy đứa con|mấy con|con gái tôi|con trai tôi|bé bắp|bé tiền|tên con|vợ tôi|vợ của tôi|chồng tôi|gia đình tôi|nhà tôi có mấy|bố mẹ tôi|ba mẹ tôi)/i.test(
        p
      ) && /(tên gì|mấy|bao nhiêu|là ai|ai|như thế nào|thế nào|không|ko|\?)/i.test(p);

    // 5. Nơi ở, quê quán, nghề nghiệp
    const asksLocation =
      /(nhà tôi ở đâu|tôi sống ở đâu|tôi ở đâu|quê tôi ở đâu|quê quán của tôi)/i.test(p);
    const asksJob =
      /(tôi làm nghề gì|nghề của tôi là gì|công việc của tôi là gì|tôi làm gì|tôi làm việc ở đâu)/i.test(
        p
      );

    // 6. Sở thích, thói quen
    const asksHobby = /(sở thích của tôi là gì|sở thích tôi là gì|tôi thích gì|tôi ghét gì)/i.test(
      p
    );

    // 7. Hỏi chung về trí nhớ hoặc những gì Jarvis biết/nhớ về người dùng
    const asksMemory =
      /(bạn nhớ gì về tôi|bạn biết gì về tôi|bạn đã nhớ gì|có nhớ tôi không|nhớ gì về tôi|biết gì về tôi|nhớ thông tin gì về tôi|thông tin cá nhân của tôi|trí nhớ của bạn về tôi|bạn biết những gì về tôi|lưu gì về tôi|biết gì về tui|nhớ gì về tui|bạn biết gì về gia đình tôi|bạn có biết tôi không)/i.test(
        p
      );

    // 8. Yêu cầu cá nhân hóa riêng cho bản thân hoặc gia đình
    const asksPersonalizedAdvice =
      /(cho gia đình tôi|cho 2 bé nhà tôi|cho hai bé nhà tôi|cho con gái tôi|cho bé bắp|cho bé tiền|cho bản thân tôi|theo sở thích của tôi|phù hợp với tôi)/i.test(
        p
      );

    return (
      asksName ||
      asksGender ||
      asksAgeOrDob ||
      asksFamily ||
      asksLocation ||
      asksJob ||
      asksHobby ||
      asksMemory ||
      asksPersonalizedAdvice
    );
  }

  // --- SMART CONTEXT RETRIEVAL FOR CHAT (DUAL-TRACK INTENT GUARDED) ---
  async function retrieveContextForPrompt(userPrompt, apiKey = null) {
    const ls = window.ls || localStorage;
    const isRagEnabled = ls.getItem('jarvis_rag_enabled') !== 'false';
    if (!isRagEnabled) return { text: '', matches: [] };

    const cleanPrompt = (userPrompt || '').trim();
    if (cleanPrompt.length < 3) return { text: '', matches: [] };

    // =========================================================================
    // LUỒNG 1: TRUY VẤN DANH TÍNH / THÔNG TIN CÁ NHÂN (0ms Latency, 100% Chính xác)
    // =========================================================================
    if (isPersonalIdentityQuery(cleanPrompt)) {
      try {
        const memoryItems = await getAllVectorItems('memory');
        if (memoryItems && memoryItems.length > 0) {
          let selectedMemories = memoryItems;
          if (memoryItems.length > 6) {
            const pLower = cleanPrompt.toLowerCase();
            const scored = memoryItems.map(m => {
              let score = 0;
              const textLower = ((m.title || '') + ' ' + (m.text || '')).toLowerCase();
              if (pLower.includes('tên') && textLower.includes('tên')) score += 5;
              if (
                (pLower.includes('nam') || pLower.includes('nữ') || pLower.includes('giới tính')) &&
                (textLower.includes('nam') ||
                  textLower.includes('nữ') ||
                  textLower.includes('giới tính') ||
                  textLower.includes('nam giới') ||
                  textLower.includes('nữ giới'))
              )
                score += 5;
              if (
                (pLower.includes('sinh') || pLower.includes('tuổi') || pLower.includes('năm')) &&
                (textLower.includes('sinh') ||
                  textLower.includes('tuổi') ||
                  textLower.includes('1988') ||
                  textLower.includes('năm'))
              )
                score += 5;
              if (
                (pLower.includes('con') || pLower.includes('bắp') || pLower.includes('tiền')) &&
                (textLower.includes('con') ||
                  textLower.includes('bắp') ||
                  textLower.includes('tiền'))
              )
                score += 5;
              if (
                (pLower.includes('nhà') || pLower.includes('ở') || pLower.includes('sống')) &&
                (textLower.includes('nhà') || textLower.includes('ở') || textLower.includes('sống'))
              )
                score += 5;
              if (
                (pLower.includes('nghề') || pLower.includes('làm') || pLower.includes('việc')) &&
                (textLower.includes('nghề') ||
                  textLower.includes('làm') ||
                  textLower.includes('việc'))
              )
                score += 5;
              return { item: m, score };
            });
            scored.sort((a, b) => b.score - a.score);
            selectedMemories = scored.slice(0, 5).map(s => s.item);
          }

          const formattedSnippets = selectedMemories
            .map((m, idx) => {
              return '--- [Trí nhớ cá nhân #' + (idx + 1) + ': "' + m.title + '"]:\n' + m.text;
            })
            .join('\n\n');

          const text =
            '\n\n[DỮ LIỆU TRÍ NHỚ CÁ NHÂN CỦA NGƯỜI DÙNG]:\n' +
            formattedSnippets +
            '\n\n[CHỈ THỊ TRÍ NHỚ]: Trả lời câu hỏi của người dùng dựa trên thông tin trí nhớ cá nhân ở trên một cách chính xác, tự nhiên, thân thiện và đầy đủ nhất.';
          const matches = selectedMemories.map(m => ({ item: m, similarity: 1.0 }));
          return { text, matches };
        }
      } catch (memErr) {
        console.warn('[RAG] Lỗi đọc trí nhớ cá nhân từ IndexedDB:', memErr);
      }
    }

    // =========================================================================
    // LUỒNG 2: TRUY VẤN KIẾN THỨC / TÀI LIỆU RAG (BẢO VỆ TUYỆT ĐỐI ĐỜI TƯ)
    // =========================================================================
    // Đối với câu hỏi kiến thức chung (VD: 'Thịt gà có nhiều dinh dưỡng không?'),
    // TUYỆT ĐỐI KHÔNG nạp trí nhớ cá nhân để model không bị thiên kiến hay hỏi lan man!

    // Bỏ qua tin nhắn quá ngắn hoặc chào hỏi xã giao (0ms Latency)
    if (
      /^(chào|hi|hello|alo|ê|ơi|chào bạn|xin chào|ok|tiếp|tóm tắt|dạ|vâng|cảm ơn|thanks|bye|tạm biệt)\b/i.test(
        cleanPrompt
      )
    ) {
      return { text: '', matches: [] };
    }
    // Bỏ qua câu người dùng tự khai báo để học mà không chứa từ để hỏi
    if (
      /^(tôi thích|tôi ghét|nhà tôi|tôi sống|tôi ở|tôi làm|nghề của tôi|sở thích của tôi|từ giờ hãy gọi tôi|hãy nhớ rằng tôi)\b/i.test(
        cleanPrompt
      ) &&
      !/(gì|không|ko|\?)/i.test(cleanPrompt)
    ) {
      return { text: '', matches: [] };
    }

    try {
      // Tìm kiếm trong toàn bộ kho tri thức (Second Brain 'memory' lẫn Tài liệu RAG Studio 'doc')
      const allKnowledge = await getAllVectorItems(null);
      const eligibleItems = allKnowledge.filter(
        it => it && (it.type === 'memory' || it.type === 'doc' || !it.type)
      );
      if (!eligibleItems || eligibleItems.length === 0) {
        return { text: '', matches: [] };
      }

      // Tăng timeout lên 4000ms để cuộc gọi Gemini Embedding 2 hoàn tất an toàn
      const retrievalPromise = searchSimilarVectors(cleanPrompt, {
        topK: 4,
        threshold: 0.4,
        type: null,
        apiKey,
      });
      const matches = await Promise.race([
        retrievalPromise,
        new Promise(r => setTimeout(() => r([]), 4000)),
      ]);
      if (!matches || !matches.length) return { text: '', matches: [] };

      const formattedSnippets = matches
        .map((m, idx) => {
          const item = m.item;
          const pct = Math.round(m.similarity * 100);
          const sourceLabel =
            item.type === 'memory' ? 'Trí nhớ Second Brain / Kho tri thức' : 'Tài liệu RAG Studio';
          const titleLabel = item.title || item.docName || 'Ghi nhớ tri thức';
          return (
            '--- [' +
            sourceLabel +
            ' #' +
            (idx + 1) +
            ': "' +
            titleLabel +
            '" (Độ phù hợp: ' +
            pct +
            '%)]:\n' +
            item.text
          );
        })
        .join('\n\n');

      const text =
        '\n\n[DỮ LIỆU TRI THỨC ĐƯỢC TRÍCH XUẤT TỪ KHO KIẾN THỨC / SECOND BRAIN CỦA BẠN]:\n' +
        formattedSnippets +
        '\n\n[CHỈ THỊ QUAN TRỌNG - BẮT BUỘC TUÂN THỦ]: Dữ liệu trên là thông tin CHÍNH XÁC NHẤT do người dùng cung cấp và lưu trong kho tri thức của mình. Bạn PHẢI TUYỆT ĐỐI ƯU TIÊN dữ liệu này để trả lời câu hỏi của người dùng, KHÔNG ĐƯỢC dùng kiến thức mặc định cũ để phản bác hay bỏ qua thông tin trên!';
      return { text, matches };
    } catch (e) {
      console.warn('[RAG Context Retrieval] Bỏ qua lỗi tìm kiếm vector:', e);
      return { text: '', matches: [] };
    }
  }

  // --- SHOW RETRIEVED RAG DETAILS MODAL ---
  function closeRagDetailsModal() {
    const modal = document.getElementById('rag-details-modal');
    if (!modal) return false;
    if (modal.open && window.__jarvisTopModalDialog?.() !== modal) return false;
    return window.__jarvisCloseModalDialog?.(modal);
  }

  function showRetrievedDetails(encodedData) {
    const modal = document.getElementById('rag-details-modal');
    const list = document.getElementById('rag-details-list');
    const overlay = document.getElementById('modal-overlay');
    if (!modal || !list) return;

    let items = [];
    try {
      items = JSON.parse(decodeURIComponent(encodedData));
    } catch (e) {
      console.warn('Lỗi giải mã RAG details:', e);
    }

    if (!items.length) return;

    list.innerHTML = items
      .map((it, idx) => {
        const pct = Math.round((it.similarity || 0) * 100);
        const isDoc = it.type === 'doc';
        const icon = isDoc ? '📄' : '🧠';
        const typeLabel = isDoc ? 'Tài liệu RAG' : 'Trí nhớ cá nhân';
        return `
        <div class="memory-card" style="margin-top:0;">
          <div class="memory-card-header">
            <span class="memory-card-title">${icon} #${idx + 1}: ${escapeHtml(it.title)}</span>
            <span class="similarity-badge ${pct >= 80 ? 'high' : 'medium'}">⭐ ${pct}% khớp ý</span>
          </div>
          <div class="memory-card-body" style="background:var(--input-bg);padding:8px 10px;border-radius:var(--radius-sm);margin:6px 0;font-size:0.8rem;line-height:1.5;">
            ${escapeHtml(it.text)}
          </div>
          <div class="memory-card-footer">
            <span>Nguồn: ${typeLabel}</span>
            <span>Đã đưa vào Context</span>
          </div>
        </div>
      `;
      })
      .join('');

    if (!modal.__jarvisDialogEventsBound) {
      modal.__jarvisDialogEventsBound = true;
      modal.addEventListener('click', e => {
        if (e.target === modal && window.__jarvisTopModalDialog?.() === modal)
          closeRagDetailsModal();
      });
      modal.addEventListener('cancel', e => {
        e.preventDefault();
        if (window.__jarvisTopModalDialog?.() === modal) closeRagDetailsModal();
      });
      const closeBtn = modal.querySelector('.close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          if (window.__jarvisTopModalDialog?.() === modal) closeRagDetailsModal();
        });
      }
    }

    window.__jarvisOpenModalDialog?.(modal);
    if (overlay && modal.dataset.jarvisDialogFallback === 'true') overlay.style.display = 'block';
  }

  // --- HELPER SAFE JSON PARSER ---
  function safeParseJson(str) {
    if (!str) return null;
    const cleaned = str
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .trim();
    try {
      return JSON.parse(cleaned);
    } catch (e) {}
    const start = str.indexOf('{');
    const end = str.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end > start) {
      try {
        return JSON.parse(str.substring(start, end + 1));
      } catch (e2) {}
    }
    return null;
  }

  // --- CHATGPT-STYLE AUTO-LEARN MEMORY ---
  async function extractAndLearnMemory(userPrompt, apiKey = null) {
    const ls = window.ls || localStorage;
    const isAutoLearn = ls.getItem('jarvis_auto_learn_memory') !== 'false';
    if (!isAutoLearn) {
      console.log('[Auto-Memory] Tính năng tự động học đang bị tắt trong cài đặt.');
      return null;
    }

    const txt = (userPrompt || '').trim();
    if (txt.length < 8) return null;

    // Lọc nhanh: nếu là câu chào hỏi quá ngắn thuần túy thì bỏ qua
    if (/^(hi|hello|alo|chào|xin chào|ê|ơi|chào bạn|ok|vâng|dạ|bye|tạm biệt)$/i.test(txt)) {
      return null;
    }

    const key = apiKey || getActiveApiKey();
    if (!key) {
      console.warn('[Auto-Memory] Thiếu Google API Key hợp lệ.');
      if (typeof window.showToast === 'function')
        window.showToast('🧠 Cần Google API Key để ghi nhớ tự động.', 'warning');
      return null;
    }
    if (!window.GoogleGenAI) {
      try {
        await ensureGenAI();
      } catch (e) {
        console.warn('[Auto-Memory] Thư viện GoogleGenAI chưa sẵn sàng.');
        if (typeof window.showToast === 'function')
          window.showToast(
            '🧠 Thư viện GoogleGenAI chưa tải được. Kiểm tra kết nối mạng và thử lại.',
            'warning'
          );
        return null;
      }
    }
    if (!key || !window.GoogleGenAI) {
      console.warn('[Auto-Memory] Thiếu Google API Key hợp lệ.');
      if (typeof window.showToast === 'function')
        window.showToast('🧠 Cần Google API Key để ghi nhớ tự động.', 'warning');
      return null;
    }

    console.log('[Auto-Memory] Đang phân tích tin nhắn để học:', txt);

    try {
      const ai = new window.GoogleGenAI({ apiKey: key });
      const prompt = `Bạn là hệ thống tự động nhận diện và ghi nhớ thông tin cá nhân của người dùng (tương tự tính năng Memory của ChatGPT).
Phân tích câu nói sau đây của người dùng:
"""${txt}"""

Nhiệm vụ:
1. Xác định xem người dùng có chia sẻ hoặc yêu cầu ghi nhớ một THÔNG TIN CÁ NHÂN BỀN VỮNG (tên, tuổi, nơi sống, nghề nghiệp, dự án cá nhân, sở thích ăn uống/âm nhạc/giải trí, thói quen, sở thích giải trí như uống whisky/bia/rượu, người thân/thú cưng, quy tắc phản hồi riêng) hay không.
   Ví dụ: "tôi thích uống cà phê đá ít đường", "lúc rảnh tôi hay uống whisky", "tôi mới chuyển nhà sang Quận 1", "tôi làm lập trình viên", "từ giờ gọi tôi là anh Hai".
    Lưu ý: Các câu mô tả thói quen/sở thích giải trí (uống whisky, bia, rượu, chơi game, xem phim...) cũng là thông tin cá nhân cần ghi nhớ.
2. Nếu câu nói chứa thông tin cá nhân/sở thích/thói quen đáng lưu:
   Trả về JSON:
   {
     "learn": true,
     "title": "Tiêu đề ngắn 3-5 từ (VD: Sở thích uống cà phê, Nơi sinh sống, Nghề nghiệp)",
     "text": "Nội dung ghi nhớ khách quan ở ngôi thứ ba (VD: Người dùng thích uống cà phê đá ít đường)",
     "category": "hobbies"
   }
   (category chọn trong: "personal", "work", "project", "hobbies", "rules")
3. Nếu chỉ là câu chào hỏi, hỏi đáp kiến thức chung, nhờ viết văn/code/dịch thuật mà KHÔNG chứa thông tin về bản thân người dùng:
   Trả về JSON: { "learn": false }`;

      // Tác vụ phụ trích xuất tri thức nền: Bắt buộc dùng Flash-Lite (500 RPD) để bảo toàn quota 20 RPD
      const uniqueModels =
        window.AUX_FALLBACK_MODELS && window.AUX_FALLBACK_MODELS.length
          ? window.AUX_FALLBACK_MODELS.slice()
          : [window.FLASH_LITE_MODEL || 'gemini-3.5-flash-lite'];

      let res = null;
      let lastExtractErr = null;
      for (const m of uniqueModels) {
        try {
          res = await ai.models.generateContent({
            model: m,
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              temperature: 0.1,
              maxOutputTokens: 300,
              thinkingConfig: { thinkingLevel: 'minimal' },
            },
          });
          if (res) break;
        } catch (mErr) {
          lastExtractErr = mErr;
          console.warn('[Auto-Memory] Model ' + m + ' không phản hồi:', mErr?.message || mErr);
        }
      }

      if (!res) {
        console.error('[Auto-Memory] Không thể phân tích bằng bất kỳ model nào:', lastExtractErr);
        return null;
      }

      const raw = (res?.text || res?.candidates?.[0]?.content?.parts?.[0]?.text || '').trim();
      const parsed = safeParseJson(raw);
      console.log('[Auto-Memory] Kết quả phân tích:', parsed);

      if (!parsed || !(parsed.learn === true || parsed.learn === 'true')) {
        console.log('[Auto-Memory] Không phát hiện thông tin cá nhân để ghi nhớ.');
        return null;
      }
      if (!parsed.text) {
        console.log('[Auto-Memory] Thiếu nội dung ghi nhớ.');
        return null;
      }

      if (parsed && (parsed.learn === true || parsed.learn === 'true') && parsed.text) {
        // Không kiểm tra trùng riêng ở đường chat (tránh thêm 1 request embedding).
        // addMemoryItem tự so vector + token khi lưu và gộp nếu trùng.
        const newItem = await addMemoryItem(
          {
            title: parsed.title || 'Thông tin cá nhân',
            text: parsed.text,
            category: parsed.category || 'personal',
          },
          key
        );

        console.log('[Auto-Memory] Đã lưu thành công vào Kho Tri Thức:', newItem);

        // Hiển thị thông báo Toast đẹp mắt
        if (typeof window.showToast === 'function') {
          if (newItem && newItem.deduped) {
            window.showToast('🧠 Đã gộp vào trí nhớ: "' + newItem.title + '"', 'info');
          } else {
            window.showToast('🧠 Đã tự động ghi nhớ: "' + newItem.title + '"', 'success');
          }
        }

        // Cập nhật lại danh sách nếu đang mở modal
        renderMemoryList();

        return newItem;
      }
    } catch (e) {
      console.error('[Auto-Memory] Lỗi trích xuất ghi nhớ:', e);
      if (typeof window.showToast === 'function') {
        window.showToast(
          '⚠️ Lỗi ghi nhớ tự động: ' + (e.message || 'Lỗi không xác định'),
          'warning'
        );
      }
    }
    return null;
  }

  // --- SEMANTIC CHAT SEARCH ENGINE ---
  async function searchChatHistorySemantic(query, sessions, options = {}) {
    const { topK = 25, threshold = 0.52, apiKey = null, onProgress = null } = options;
    const cleanQuery = (query || '').trim();
    if (!cleanQuery) return [];

    if (onProgress) onProgress({ status: 'Đang tạo vector câu truy vấn...' });
    const queryVector = await getEmbedding(cleanQuery, apiKey);
    if (!queryVector) return [];

    const messagesToScore = [];
    (sessions || []).forEach(sess => {
      (sess.his || []).forEach((msg, idx) => {
        const cleanMsgText = (msg.text || '').replace(/<[^>]+>/g, '').trim();
        if (cleanMsgText.length >= 10) {
          messagesToScore.push({
            session: sess,
            message: msg,
            cleanText: cleanMsgText,
            msgIndex: idx,
          });
        }
      });
    });

    if (!messagesToScore.length) return [];

    // Lấy embedding cho từng tin nhắn (dùng cache để tối ưu)
    const scoredResults = [];
    const total = Math.min(messagesToScore.length, 60); // Giới hạn kiểm tra 60 tin nhắn gần nhất để tối ưu tốc độ

    for (let i = 0; i < total; i++) {
      const item = messagesToScore[i];
      if (onProgress && i % 5 === 0) {
        onProgress({ status: `Đang so khớp ý nghĩa (${i + 1}/${total})...` });
      }

      try {
        let msgVector = null;
        if (embeddingCache.has(item.cleanText)) {
          msgVector = embeddingCache.get(item.cleanText);
        } else {
          // Lấy vector cho tin nhắn (cắt ngắn 200 ký tự đầu để siêu nhanh)
          const sample = item.cleanText.substring(0, 220);
          msgVector = await getEmbedding(sample, apiKey);
        }

        if (msgVector) {
          const sim = cosineSimilarity(queryVector, msgVector);
          if (sim >= threshold) {
            scoredResults.push({
              session: item.session,
              message: item.message,
              text: item.cleanText,
              similarity: sim,
            });
          }
        }
      } catch (err) {
        console.warn('[Semantic Search Message Error]:', err);
      }
    }

    scoredResults.sort((a, b) => b.similarity - a.similarity);
    return scoredResults.slice(0, topK);
  }

  // --- UI CONTROLLER FOR KNOWLEDGE MODAL ---
  let activeRagTab = 'memory';

  function openKnowledgeModal(tab = 'memory') {
    const modal = document.getElementById('knowledge-modal');
    const overlay = document.getElementById('modal-overlay');
    if (!modal) {
      console.error('[RAG] #knowledge-modal không có trong DOM - module RAG chưa nạp xong.');
      if (typeof window.showToast === 'function')
        window.showToast('Không nạp được Trí nhớ RAG — hãy thử lại.', 'warning');
      return;
    }

    if (!modal.__jarvisDialogEventsBound) {
      modal.__jarvisDialogEventsBound = true;
      modal.addEventListener('click', e => {
        if (e.target === modal && window.__jarvisTopModalDialog?.() === modal)
          closeKnowledgeModal();
      });
      modal.addEventListener('cancel', e => {
        e.preventDefault();
        if (window.__jarvisTopModalDialog?.() === modal) closeKnowledgeModal();
      });
      const closeBtn = modal.querySelector('.close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          if (window.__jarvisTopModalDialog?.() === modal) closeKnowledgeModal();
        });
      }
    }

    window.__jarvisOpenModalDialog?.(modal);
    // Fallback overlay handling is done by helper; keep compatibility for old callers.
    if (overlay && modal.dataset.jarvisDialogFallback === 'true') overlay.style.display = 'block';

    switchRagTab(tab);
    renderMemoryList();
    renderDocsList();
    try {
      renderMemoryTiers();
    } catch (_) {}
  }

  function closeKnowledgeModal() {
    const modal = document.getElementById('knowledge-modal');
    if (!modal) return false;
    if (modal.open && window.__jarvisTopModalDialog?.() !== modal) return false;
    const closed = window.__jarvisCloseModalDialog?.(modal);
    // Back-compat for non-dialog/fallback paths.
    if (closed === undefined) {
      modal.style.display = 'none';
      const overlay = document.getElementById('modal-overlay');
      if (overlay) overlay.style.display = 'none';
    }
    return closed;
  }

  function switchRagTab(tabName) {
    activeRagTab = tabName;
    document.querySelectorAll('.rag-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.rag-tab-pane').forEach(pane => {
      pane.style.display = pane.id === `rag-pane-${tabName}` ? 'block' : 'none';
    });
  }

  // --- MEMORY DASHBOARD STATE ---
  let activeMemoryCategory = 'all';
  let memorySearchKeyword = '';

  async function renderMemoryList() {
    const container = document.getElementById('memory-list-container');
    const countBadge = document.getElementById('memory-count-badge');
    const pillsContainer = document.getElementById('memory-category-pills');
    if (!container) return;

    try {
      const allItems = await getAllVectorItems('memory');
      if (countBadge) countBadge.innerText = `${allItems.length} mục`;

      // 1. Render Category Filter Pills with counts
      if (pillsContainer) {
        const counts = { personal: 0, work: 0, project: 0, hobbies: 0, rules: 0 };
        allItems.forEach(it => {
          const cat = it.category || 'personal';
          if (counts[cat] !== undefined) counts[cat]++;
          else counts.personal++;
        });

        pillsContainer.innerHTML = `
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'all' ? 'active' : ''}" data-cat="all">🌟 Tất cả (${allItems.length})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'personal' ? 'active' : ''}" data-cat="personal">👤 Cá nhân (${counts.personal})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'work' ? 'active' : ''}" data-cat="work">💼 Công việc (${counts.work})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'project' ? 'active' : ''}" data-cat="project">🚀 Dự án (${counts.project})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'hobbies' ? 'active' : ''}" data-cat="hobbies">🎨 Sở thích (${counts.hobbies})</button>
          <button type="button" class="memory-cat-pill ${activeMemoryCategory === 'rules' ? 'active' : ''}" data-cat="rules">⚖️ Quy tắc (${counts.rules})</button>
        `;

        pillsContainer.querySelectorAll('.memory-cat-pill').forEach(pill => {
          pill.onclick = e => {
            e.preventDefault();
            activeMemoryCategory = pill.getAttribute('data-cat');
            renderMemoryList();
          };
        });
      }

      // 2. Filter items by Category & Search Keyword
      let filtered = allItems;
      if (activeMemoryCategory !== 'all') {
        filtered = filtered.filter(it => (it.category || 'personal') === activeMemoryCategory);
      }
      if (memorySearchKeyword) {
        const kw = memorySearchKeyword.toLowerCase();
        filtered = filtered.filter(
          it =>
            (it.title && it.title.toLowerCase().includes(kw)) ||
            (it.text && it.text.toLowerCase().includes(kw))
        );
      }

      if (!allItems.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:24px 12px;color:var(--text-muted);font-size:0.82rem;">
            Chưa có mẩu trí nhớ nào. Hãy thêm thông tin về bạn, sở thích hoặc quy tắc làm việc ở trên!
          </div>
        `;
        return;
      }

      if (!filtered.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:22px 12px;color:var(--text-muted);font-size:0.82rem;">
            🔍 Không tìm thấy mẩu trí nhớ nào khớp với bộ lọc hiện tại.
          </div>
        `;
        return;
      }

      const catMap = {
        personal: 'Cá nhân',
        work: 'Công việc',
        hobbies: 'Sở thích',
        project: 'Dự án',
        rules: 'Quy tắc',
      };

      container.innerHTML = filtered
        .map(item => {
          const dateStr = new Date(item.updatedAt || item.createdAt).toLocaleDateString('vi-VN');
          const catName = catMap[item.category] || item.category || 'Cá nhân';
          return `
          <div class="memory-card" id="card-${item.id}">
            <div class="memory-card-header">
              <span class="memory-card-title">
                📌 ${escapeHtml(item.title)}
              </span>
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="memory-tag ${item.category || 'personal'}">${catName}</span>
                <button class="icon-btn" data-memory-id="${encodeURIComponent(item.id)}" data-action="rag-edit-memory" title="Chỉnh sửa mẩu trí nhớ" style="width:24px;height:24px;font-size:0.82rem;">
                  ✏️
                </button>
                <button class="icon-btn" data-memory-id="${encodeURIComponent(item.id)}" data-action="rag-delete-memory" title="Xóa mẩu trí nhớ" style="width:24px;height:24px;color:var(--danger);font-size:0.82rem;">
                  🗑️
                </button>
              </div>
            </div>
            <div class="memory-card-body" id="body-${item.id}">${escapeHtml(item.text)}</div>
            <div class="memory-card-footer">
              <span>Đã nhúng Vector (${PRIMARY_EMBEDDING_MODEL})</span>
              <span>${dateStr}</span>
            </div>
          </div>
        `;
        })
        .join('');
    } catch (e) {
      console.error('renderMemoryList error:', e);
    }
  }

  // --- IN-PLACE MEMORY EDITING ---
  async function editMemory(id) {
    const card = document.getElementById(`card-${id}`);
    if (!card) return;

    const items = await getAllVectorItems('memory');
    const item = items.find(x => x.id === id);
    if (!item) return;

    card.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:8px;padding:4px 0;">
        <div style="display:flex;gap:8px;">
          <input type="text" id="edit-title-${id}" class="modern-input" value="${escapeHtml(item.title)}" style="flex:2;font-size:0.82rem;font-weight:700;" placeholder="Tiêu đề...">
          <select id="edit-cat-${id}" class="modern-select" style="flex:1;font-size:0.8rem;padding:4px 8px;">
            <option value="personal" ${item.category === 'personal' ? 'selected' : ''}>Cá nhân</option>
            <option value="work" ${item.category === 'work' ? 'selected' : ''}>Công việc</option>
            <option value="project" ${item.category === 'project' ? 'selected' : ''}>Dự án</option>
            <option value="hobbies" ${item.category === 'hobbies' ? 'selected' : ''}>Sở thích</option>
            <option value="rules" ${item.category === 'rules' ? 'selected' : ''}>Quy tắc</option>
          </select>
        </div>
        <textarea id="edit-text-${id}" class="modern-input" rows="3" style="width:100%;font-size:0.82rem;resize:vertical;" placeholder="Nội dung ghi nhớ...">${escapeHtml(item.text)}</textarea>
        <div style="display:flex;justify-content:flex-end;gap:6px;">
          <button type="button" class="btn" data-action="rag-render-memory-list" style="font-size:0.75rem;padding:4px 10px;">Hủy</button>
          <button type="button" id="btn-save-edit-${id}" class="btn primary" style="font-size:0.75rem;padding:4px 12px;">💾 Lưu cập nhật</button>
        </div>
      </div>
    `;

    document.getElementById(`btn-save-edit-${id}`).onclick = async () => {
      const newTitle = (document.getElementById(`edit-title-${id}`)?.value || '').trim();
      const newCat = document.getElementById(`edit-cat-${id}`)?.value || 'personal';
      const newText = (document.getElementById(`edit-text-${id}`)?.value || '').trim();

      if (!newText) {
        if (typeof window.showToast === 'function')
          window.showToast('Nội dung không được để trống!', 'warning');
        return;
      }

      const saveBtn = document.getElementById(`btn-save-edit-${id}`);
      saveBtn.disabled = true;
      saveBtn.innerText = 'Đang tải thư viện...';

      try {
        await ensureGenAI();
        saveBtn.innerText = 'Đang nhúng...';
        const key = getActiveApiKey();
        const newEmbedding = await getEmbedding(newText, {
          taskType: 'RETRIEVAL_DOCUMENT',
          title: newTitle,
          apiKey: key,
        });

        const updatedItem = {
          ...item,
          title: newTitle || 'Ghi nhớ',
          category: newCat,
          text: newText,
          vector: newEmbedding,
          updatedAt: Date.now(),
        };

        await saveVectorItem(updatedItem);

        if (typeof window.showToast === 'function')
          window.showToast('✓ Đã cập nhật trí nhớ & làm mới vector!', 'success');
        await renderMemoryList();
      } catch (err) {
        if (typeof window.showToast === 'function')
          window.showToast('Lỗi cập nhật: ' + err.message, 'danger');
        saveBtn.disabled = false;
        saveBtn.innerText = '💾 Lưu cập nhật';
      }
    };
  }

  // --- PERSONA SYNTHESIS ENGINE (GEMINI 3.6 FLASH / 3.5 FLASH-LITE) ---
  async function synthesizePersonaProfile() {
    const summaryBox = document.getElementById('persona-summary-box');
    const summaryText = document.getElementById('persona-summary-text');
    const btn = document.getElementById('btn-synthesize-persona');
    if (!summaryBox || !summaryText) return;

    summaryBox.style.display = 'block';
    summaryText.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;padding:12px;color:var(--text-muted);">
        <span class="hf-pulse-dot" style="background:var(--primary);width:10px;height:10px;"></span>
        <span>Jarvis đang dùng <strong>Gemini 3.6 Flash</strong> phân tích toàn bộ mẩu trí nhớ để phác họa chân dung cá nhân...</span>
      </div>
    `;

    try {
      const allMemories = await getAllVectorItems('memory');
      if (!allMemories.length) {
        summaryText.innerHTML = `
          <div style="color:var(--text-muted);font-style:italic;padding:8px 0;">
            Chưa có mẩu trí nhớ nào trong Second Brain. Hãy thêm thông tin về bạn (sở thích, công việc, quy tắc) hoặc kích hoạt tính năng "Tự động học & ghi nhớ" khi trò chuyện để Jarvis hiểu bạn hơn nhé!
          </div>
        `;
        return;
      }

      const key = getActiveApiKey();
      if (!key) {
        summaryText.innerHTML = `<span style="color:var(--danger)">Cần có Google API Key để tổng hợp chân dung!</span>`;
        return;
      }
      if (!window.GoogleGenAI) {
        try {
          await ensureGenAI();
        } catch (e) {
          summaryText.innerHTML = `<span style="color:var(--danger)">Thư viện GoogleGenAI chưa sẵn sàng. Kiểm tra kết nối mạng và thử lại.</span>`;
          return;
        }
      }
      if (!window.GoogleGenAI) {
        summaryText.innerHTML = `<span style="color:var(--danger)">Thư viện GoogleGenAI chưa sẵn sàng. Kiểm tra kết nối mạng và thử lại.</span>`;
        return;
      }

      const memorySummary = allMemories
        .map((m, idx) => `[Mục ${idx + 1}] (${m.category || 'personal'}): ${m.title} - ${m.text}`)
        .join('\n');

      const prompt = `Bạn là Jarvis - Siêu trí tuệ nhân tạo và trợ lý cá nhân tận tâm.
Dưới đây là danh sách toàn bộ các mẩu dữ liệu trí nhớ (Second Brain) mà bạn đã ghi nhớ về người dùng của mình:
${memorySummary}

Dựa trên dữ liệu trên, hãy phác họa chân dung tổng thể về người dùng (Persona Profile) một cách ngắn gọn, sâu sắc, súc tích và có cấu trúc:
1. 👤 **Tổng quan & Bản sắc:** Tên/cách xưng hô, nghề nghiệp, phong cách làm việc và giao tiếp.
2. 🎯 **Mục tiêu & Dự án trọng tâm:** Những gì người dùng đang tập trung xây dựng hoặc phát triển.
3. 🎨 **Sở thích & Phong cách sống:** Thói quen, sở thích cá nhân.
4. ⚖️ **Quy tắc vàng:** Các nguyên tắc ứng xử, cách phản hồi mà Jarvis cần tuân thủ tuyệt đối khi phục vụ người dùng này.

Giọng văn ấm áp, thông minh, tôn trọng, đúng chuẩn Jarvis. Không bịa đặt thông tin chưa có trong trí nhớ.`;

      const ai = new window.GoogleGenAI({ apiKey: key });
      // Bắt buộc dùng Flash-Lite (500 RPD) để bảo toàn quota 20 RPD
      const candidateModels =
        window.AUX_FALLBACK_MODELS && window.AUX_FALLBACK_MODELS.length
          ? window.AUX_FALLBACK_MODELS.slice()
          : [window.FLASH_LITE_MODEL || 'gemini-3.5-flash-lite'];
      let resultText = '';
      let lastErr = null;

      for (const m of candidateModels) {
        try {
          const res = await ai.models.generateContent({
            model: m,
            contents: prompt,
            config: {
              temperature: 0.3,
              maxOutputTokens: 800,
              thinkingConfig: { thinkingLevel: 'minimal' },
            },
          });
          if (res.text) {
            resultText = res.text;
            break;
          }
        } catch (err) {
          console.warn(`Persona synthesis failed with ${m}:`, err);
          lastErr = err;
        }
      }

      if (resultText) {
        summaryText.innerHTML =
          window.marked && typeof window.marked.parse === 'function'
            ? window.marked.parse(resultText)
            : `<pre style="white-space:pre-wrap;">${escapeHtml(resultText)}</pre>`;
      } else {
        throw lastErr || new Error('Không nhận được phản hồi từ mô hình.');
      }
    } catch (e) {
      summaryText.innerHTML = `<span style="color:var(--danger)">Lỗi phác họa chân dung: ${escapeHtml(e.message)}</span>`;
    }
  }

  async function renderDocsList() {
    const container = document.getElementById('docs-list-container');
    const countBadge = document.getElementById('docs-count-badge');
    if (!container) return;

    try {
      const allDocs = await getAllVectorItems('doc');
      // Nhóm theo docName
      const docGroups = {};
      allDocs.forEach(item => {
        const name = item.docName || 'Tài liệu không tên';
        if (!docGroups[name]) {
          docGroups[name] = { name, chunks: 0, createdAt: item.createdAt };
        }
        docGroups[name].chunks++;
      });

      const docsArray = Object.values(docGroups);
      if (countBadge) countBadge.innerText = `${docsArray.length} tệp (${allDocs.length} đoạn)`;

      if (!docsArray.length) {
        container.innerHTML = `
          <div style="text-align:center;padding:24px 12px;color:var(--text-muted);font-size:0.82rem;">
            Chưa có tài liệu nào trong RAG Studio. Hãy tải lên tệp PDF, TXT, MD hoặc dán văn bản ở trên!
          </div>
        `;
        return;
      }

      container.innerHTML = docsArray
        .map(doc => {
          const dateStr = new Date(doc.createdAt).toLocaleDateString('vi-VN');
          return `
          <div class="rag-doc-card">
            <div class="rag-doc-info">
              <span class="rag-doc-title">📄 ${escapeHtml(doc.name)}</span>
              <span class="rag-doc-meta">
                <span>📦 ${doc.chunks} đoạn vector</span>
                <span>📅 ${dateStr}</span>
              </span>
            </div>
            <button class="btn danger" style="padding:4px 10px;font-size:0.75rem;" data-doc-name="${encodeURIComponent(doc.name)}" data-action="rag-delete-doc">
              🗑️ Xóa tệp
            </button>
          </div>
        `;
        })
        .join('');
    } catch (e) {
      console.error('renderDocsList error:', e);
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(
      /[&<>'"]/g,
      tag =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          "'": '&#39;',
          '"': '&quot;',
        })[tag] || tag
    );
  }

  function updateRagUI(enabled) {
    const ragStateEl = document.getElementById('rag-memory-state');
    const toggleRagSidebar = document.getElementById('toggle-rag-embedding');
    if (ragStateEl) {
      ragStateEl.innerText = enabled ? 'BẬT' : 'TẮT';
      ragStateEl.style.color = enabled ? 'var(--success)' : 'var(--text-muted)';
    }
    if (toggleRagSidebar) toggleRagSidebar.checked = enabled;
  }

  // --- INITIALIZE UI & EVENT LISTENERS ---
  function setupRAGListeners() {
    // 1. Chuyển đổi tab trong RAG Modal
    document.querySelectorAll('.rag-tab-btn').forEach(btn => {
      btn.onclick = () => switchRagTab(btn.getAttribute('data-tab'));
    });

    // 2. Thêm mẩu trí nhớ mới
    const btnSaveMemory = document.getElementById('btn-save-memory');
    if (btnSaveMemory) {
      btnSaveMemory.onclick = async () => {
        const titleEl = document.getElementById('memory-input-title');
        const textEl = document.getElementById('memory-input-text');
        const catEl = document.getElementById('memory-input-category');

        const title = (titleEl?.value || '').trim();
        const text = (textEl?.value || '').trim();
        const category = catEl?.value || 'personal';

        if (!text) {
          if (typeof window.showToast === 'function')
            window.showToast('Vui lòng nhập nội dung ghi nhớ!', 'warning');
          return;
        }

        btnSaveMemory.disabled = true;
        btnSaveMemory.innerHTML = `<span>⏳ Đang nhúng Vector...</span>`;

        try {
          const saved = await addMemoryItem({ title: title || 'Ghi nhớ', text, category });
          if (titleEl) titleEl.value = '';
          if (textEl) textEl.value = '';
          await renderMemoryList();
          if (typeof window.showToast === 'function') {
            if (saved && saved.deduped) {
              window.showToast('✓ Đã gộp vào mẩu trí nhớ trùng và cập nhật!', 'success');
            } else {
              window.showToast('✓ Đã lưu và nhúng Vector vào Trí nhớ vĩnh cửu!', 'success');
            }
          }
        } catch (err) {
          if (typeof window.showToast === 'function') {
            window.showToast(`Lỗi nhúng vector: ${err.message}`, 'danger');
          }
        } finally {
          btnSaveMemory.disabled = false;
          btnSaveMemory.innerHTML = `<span>💾 Lưu & Nhúng Vector ngay</span>`;
        }
      };
    }

    // 2a. Gộp các mục trí nhớ trùng nhau đang có (do người dùng chủ động bấm)
    const btnMergeDuplicates = document.getElementById('btn-merge-duplicate-memories');
    if (btnMergeDuplicates) {
      btnMergeDuplicates.onclick = async () => {
        if (btnMergeDuplicates.disabled) return;
        const originalLabel = btnMergeDuplicates.innerHTML;
        btnMergeDuplicates.disabled = true;
        btnMergeDuplicates.innerHTML = '<span>⏳ Đang kiểm tra...</span>';
        try {
          const clusters = await findDuplicateMemories();
          if (!clusters || !clusters.length) {
            if (typeof window.showToast === 'function')
              window.showToast('Không tìm thấy mục trí nhớ trùng để gộp.', 'info');
            return;
          }
          const totalItems = clusters.reduce((sum, c) => sum + c.length, 0);
          let ok = true;
          if (typeof window.appConfirm === 'function') {
            ok = await window.appConfirm(
              `Tìm thấy ${clusters.length} nhóm trùng (${totalItems} mục). Gộp còn ${clusters.length} mục và nhúng lại nội dung đã gộp?`
            );
          }
          if (!ok) return;
          btnMergeDuplicates.innerHTML = '<span>⏳ Đang gộp...</span>';
          const res = await mergeDuplicateMemories();
          if (typeof window.showToast === 'function') {
            window.showToast(
              `✓ Đã gộp ${res.groups} nhóm trùng, giảm ${res.removedCount} mục (còn ${res.remaining} mục).`,
              'success'
            );
          }
        } catch (err) {
          if (typeof window.showToast === 'function')
            window.showToast(
              'Lỗi gộp trùng: ' + (err && err.message ? err.message : err),
              'danger'
            );
        } finally {
          btnMergeDuplicates.disabled = false;
          btnMergeDuplicates.innerHTML = originalLabel;
        }
      };
    }

    // 2b. Phase 3: Extract + toggle
    const btnExtract = document.getElementById('btn-extract-memory');
    if (btnExtract) {
      btnExtract.onclick = async () => {
        btnExtract.disabled = true;
        btnExtract.innerHTML = '<span>⏳ Đang trích xuất...</span>';
        try {
          const sid = window.activeId;
          await extractMemoriesFromSession(sid);
        } catch (e) {
          if (typeof window.showToast === 'function')
            window.showToast('Lỗi trích xuất: ' + (e && e.message ? e.message : e), 'danger');
        } finally {
          btnExtract.disabled = false;
          btnExtract.innerHTML = '<span>⚡ Trích xuất trí nhớ từ phiên này</span>';
        }
      };
    }
    const toggleMT = document.getElementById('toggle-memory-tiers');
    if (toggleMT) {
      toggleMT.onchange = () => {
        mtToggle(toggleMT.checked);
      };
    }

    // 3. Tải lên tệp tài liệu RAG
    const docFileInput = document.getElementById('rag-doc-file-input');
    const docDropZone = document.getElementById('rag-drop-zone');
    const btnProcessDoc = document.getElementById('btn-process-doc');

    if (docDropZone && docFileInput) {
      docDropZone.onclick = () => docFileInput.click();
      docDropZone.ondragover = e => {
        e.preventDefault();
        docDropZone.classList.add('dragover');
      };
      docDropZone.ondragleave = () => docDropZone.classList.remove('dragover');
      docDropZone.ondrop = e => {
        e.preventDefault();
        docDropZone.classList.remove('dragover');
        if (e.dataTransfer.files?.length) {
          docFileInput.files = e.dataTransfer.files;
          handleDocFileSelected(e.dataTransfer.files[0]);
        }
      };

      docFileInput.onchange = () => {
        if (docFileInput.files?.length) {
          handleDocFileSelected(docFileInput.files[0]);
        }
      };
    }

    function handleDocFileSelected(file) {
      const nameInput = document.getElementById('rag-doc-name-input');
      if (nameInput) nameInput.value = file.name;
    }

    if (btnProcessDoc) {
      btnProcessDoc.onclick = async () => {
        const nameInput = document.getElementById('rag-doc-name-input');
        const pasteInput = document.getElementById('rag-doc-paste-input');
        const file = docFileInput?.files?.[0];
        const docName = (nameInput?.value || '').trim() || (file ? file.name : 'Tài liệu dán');
        let textContent = (pasteInput?.value || '').trim();

        const isPdf =
          file &&
          (file.type === 'application/pdf' ||
            (file.name && file.name.toLowerCase().endsWith('.pdf')));
        const isMediaFile =
          file &&
          (file.type.startsWith('image/') ||
            file.type.startsWith('audio/') ||
            file.type.startsWith('video/') ||
            /\.(jpe?g|png|webp|gif|bmp|mp3|wav|m4a|ogg|mp4|webm|mov)$/i.test(file.name || ''));

        // 1. Tệp đa phương tiện thuần túy (ảnh, audio, video) -> Nhúng trực tiếp qua Gemini Embedding 2
        if (isMediaFile) {
          const progressBox = document.getElementById('rag-progress-box');
          const progressFill = document.getElementById('rag-progress-fill');
          const progressStatus = document.getElementById('rag-progress-status');

          if (progressBox) progressBox.style.display = 'block';
          if (progressStatus)
            progressStatus.innerText = `Đang nhúng vector đa phương tiện (${PRIMARY_EMBEDDING_MODEL})...`;
          if (progressFill) progressFill.style.width = '60%';
          btnProcessDoc.disabled = true;

          try {
            const b64 = await fileToBase64(file);
            const vector = await getEmbedding({ inlineData: b64 }, { title: docName });
            const mediaTypeDesc =
              file.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|bmp)$/i.test(file.name || '')
                ? 'Hình ảnh'
                : file.type.startsWith('audio/') || /\.(mp3|wav|m4a|ogg)$/i.test(file.name || '')
                  ? 'Âm thanh'
                  : 'Video';
            const item = {
              id: `media_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
              type: 'doc',
              docName,
              chunkIndex: 0,
              totalChunks: 1,
              title: `${docName} (${mediaTypeDesc})`,
              text: `[Tệp ${mediaTypeDesc}: ${docName} - Định dạng: ${b64.mimeType}]`,
              mediaType: b64.mimeType,
              vector,
              metadata: { docName, size: file.size, mimeType: b64.mimeType },
              createdAt: Date.now(),
            };
            await saveVectorItem(item);
            if (progressFill) progressFill.style.width = '100%';
            if (progressStatus)
              progressStatus.innerText = 'Hoàn tất nhúng vector tệp đa phương tiện!';
            if (nameInput) nameInput.value = '';
            if (docFileInput) docFileInput.value = '';
            await renderDocsList();
            if (typeof window.showToast === 'function') {
              window.showToast(
                `Đã nhúng thành công tệp ${mediaTypeDesc.toLowerCase()}: "${docName}"!`,
                'success'
              );
            }
          } catch (mErr) {
            console.error('Lỗi nhúng tệp đa phương tiện:', mErr);
            if (typeof window.showToast === 'function') {
              window.showToast(`Lỗi nhúng tệp: ${mErr.message}`, 'danger');
            }
          } finally {
            btnProcessDoc.disabled = false;
            setTimeout(() => {
              if (progressBox) progressBox.style.display = 'none';
            }, 2000);
          }
          return;
        }

        // 2. Tệp tài liệu (PDF, TXT, MD, CSV, ...) -> Đọc trích xuất text
        if (!textContent && file) {
          try {
            if (isPdf) {
              if (typeof window.readPDF === 'function') {
                textContent = await window.readPDF(file);
              } else if (window.pdfjsLib) {
                const p = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() })
                  .promise;
                let t = '';
                for (let i = 1; i <= p.numPages; i++) {
                  t +=
                    (await (await p.getPage(i)).getTextContent()).items.map(x => x.str).join(' ') +
                    '\n';
                }
                textContent = t;
              } else {
                console.warn('pdfjs chưa sẵn sàng trên trình duyệt.');
              }
            } else {
              textContent = await file.text();
            }
          } catch (readErr) {
            console.warn('Không trích xuất được text tự động từ tệp:', readErr);
          }
        }

        // 3. Fallback cho PDF scan hình ảnh (không trích xuất được text hoặc < 50 ký tự)
        // Gemini Embedding 2 hỗ trợ đọc tệp PDF đa phương thức trực tiếp nguyên bản!
        if (isPdf && (!textContent || textContent.trim().length < 50)) {
          const progressBox = document.getElementById('rag-progress-box');
          const progressFill = document.getElementById('rag-progress-fill');
          const progressStatus = document.getElementById('rag-progress-status');

          if (progressBox) progressBox.style.display = 'block';
          if (progressStatus)
            progressStatus.innerText = `Đang nhúng vector PDF đa phương thức (${PRIMARY_EMBEDDING_MODEL})...`;
          if (progressFill) progressFill.style.width = '60%';
          btnProcessDoc.disabled = true;

          try {
            const b64 = await fileToBase64(file);
            const vector = await getEmbedding({ inlineData: b64 }, { title: docName });
            const item = {
              id: `pdf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
              type: 'doc',
              docName,
              chunkIndex: 0,
              totalChunks: 1,
              title: `${docName} (PDF Đa phương thức)`,
              text: `[Tài liệu PDF: ${docName} - Nhúng đa phương thức nguyên bản qua Gemini Embedding 2]`,
              mediaType: 'application/pdf',
              vector,
              metadata: { docName, size: file.size, mimeType: 'application/pdf' },
              createdAt: Date.now(),
            };
            await saveVectorItem(item);
            if (progressFill) progressFill.style.width = '100%';
            if (progressStatus) progressStatus.innerText = 'Hoàn tất nhúng vector tài liệu PDF!';
            if (nameInput) nameInput.value = '';
            if (docFileInput) docFileInput.value = '';
            await renderDocsList();
            if (typeof window.showToast === 'function') {
              window.showToast(
                `Đã nạp thành công tài liệu PDF đa phương thức: "${docName}"!`,
                'success'
              );
            }
          } catch (mErr) {
            console.error('Lỗi nhúng tệp PDF:', mErr);
            if (typeof window.showToast === 'function') {
              window.showToast(`Lỗi nhúng tệp PDF: ${mErr.message}`, 'danger');
            }
          } finally {
            btnProcessDoc.disabled = false;
            setTimeout(() => {
              if (progressBox) progressBox.style.display = 'none';
            }, 2000);
          }
          return;
        }

        if (!textContent) {
          if (typeof window.showToast === 'function') {
            window.showToast('Vui lòng chọn tệp hoặc dán văn bản để nạp vào RAG!', 'warning');
          }
          return;
        }

        const progressBox = document.getElementById('rag-progress-box');
        const progressFill = document.getElementById('rag-progress-fill');
        const progressStatus = document.getElementById('rag-progress-status');

        if (progressBox) progressBox.style.display = 'block';
        btnProcessDoc.disabled = true;

        try {
          await indexDocument({
            docName,
            text: textContent,
            onProgress: p => {
              if (progressFill) progressFill.style.width = `${p.percent}%`;
              if (progressStatus) progressStatus.innerText = p.status;
            },
          });

          if (pasteInput) pasteInput.value = '';
          if (nameInput) nameInput.value = '';
          if (docFileInput) docFileInput.value = '';
          await renderDocsList();
          if (typeof window.showToast === 'function') {
            window.showToast(
              `✓ Đã nạp thành công tài liệu "${docName}" vào RAG Studio!`,
              'success'
            );
          }
        } catch (idxErr) {
          if (typeof window.showToast === 'function') {
            window.showToast(`Lỗi xử lý RAG: ${idxErr.message}`, 'danger');
          }
        } finally {
          btnProcessDoc.disabled = false;
          setTimeout(() => {
            if (progressBox) progressBox.style.display = 'none';
          }, 2000);
        }
      };
    }

    // 4. Thử nghiệm truy vấn RAG Tester
    const btnRunRagTest = document.getElementById('btn-run-rag-test');
    if (btnRunRagTest) {
      btnRunRagTest.onclick = async () => {
        const queryInput = document.getElementById('rag-test-query-input');
        const thresholdInput = document.getElementById('rag-test-threshold');
        const resultsBox = document.getElementById('rag-test-results');

        const q = (queryInput?.value || '').trim();
        const th = thresholdInput ? parseFloat(thresholdInput.value) / 100 : 0.55;

        if (!q) {
          if (typeof window.showToast === 'function')
            window.showToast('Nhập câu hỏi để thử nghiệm!', 'warning');
          return;
        }

        btnRunRagTest.disabled = true;
        btnRunRagTest.innerHTML = `<span>⏳ Đang tìm kiếm...</span>`;
        if (resultsBox)
          resultsBox.innerHTML = `<div style="color:var(--text-muted);font-size:0.8rem;padding:12px;">Đang tính toán vector và so khớp Cosine Similarity...</div>`;

        try {
          const matches = await searchSimilarVectors(q, { topK: 5, threshold: th });
          if (!matches.length) {
            if (resultsBox)
              resultsBox.innerHTML = `<div style="color:var(--danger);font-size:0.82rem;padding:12px;">Không tìm thấy mẩu tri thức nào có độ tương đồng >= ${Math.round(th * 100)}%. Hãy thử hạ ngưỡng lọc hoặc kiểm tra từ khóa.</div>`;
            return;
          }

          if (resultsBox) {
            resultsBox.innerHTML = matches
              .map((m, idx) => {
                const item = m.item;
                const pct = Math.round(m.similarity * 100);
                const badgeClass = pct >= 80 ? 'high' : pct >= 65 ? 'medium' : 'low';
                return `
                <div class="memory-card">
                  <div class="memory-card-header">
                    <span class="memory-card-title">#${idx + 1}. ${escapeHtml(item.title || item.docName)}</span>
                    <span class="similarity-badge ${badgeClass}">⭐ ${pct}% khớp</span>
                  </div>
                  <div class="memory-card-body">${escapeHtml(item.text)}</div>
                  <div class="memory-card-footer">
                    <span>Loại: ${item.type === 'doc' ? 'Tài liệu RAG' : 'Trí nhớ cá nhân'}</span>
                  </div>
                </div>
              `;
              })
              .join('');
          }
        } catch (testErr) {
          if (resultsBox)
            resultsBox.innerHTML = `<div style="color:var(--danger);font-size:0.82rem;padding:12px;">Lỗi: ${testErr.message}</div>`;
        } finally {
          btnRunRagTest.disabled = false;
          btnRunRagTest.innerHTML = `<span>⚡ Kiểm tra kết quả</span>`;
        }
      };
    }

    // 5. Tool-chip toggle trên thanh chat (Điều khiển Trí nhớ Vector RAG cho TỪNG PHIÊN)
    const btnToggleRag = document.getElementById('btn-toggle-rag-memory');
    const toggleRagSidebar = document.getElementById('toggle-rag-embedding');

    const toggleRagForCurrentSession = forceVal => {
      const activeId = window.activeId;
      const sessions = window.sessions || [];
      const s = sessions.find(x => x.id === activeId);
      const cur = s ? s.rag !== false : toggleRagSidebar ? toggleRagSidebar.checked : true;
      const next = typeof forceVal === 'boolean' ? forceVal : !cur;
      if (s) {
        s.rag = next;
        if (typeof window.saveToDB === 'function') window.saveToDB(s);
      }
      updateRagUI(next);
      if (typeof window.showToast === 'function') {
        window.showToast(
          `Trí nhớ Vector RAG [Phiên này]: ${next ? 'ĐÃ BẬT' : 'ĐÃ TẮT'}`,
          next ? 'success' : 'warning'
        );
      }
    };

    if (btnToggleRag) {
      btnToggleRag.onclick = () => toggleRagForCurrentSession();
    }

    if (toggleRagSidebar) {
      toggleRagSidebar.onchange = () => toggleRagForCurrentSession(toggleRagSidebar.checked);
    }

    const toggleAutoLearn = document.getElementById('toggle-auto-learn-memory');
    if (toggleAutoLearn) {
      toggleAutoLearn.checked = localStorage.getItem('jarvis_auto_learn_memory') !== 'false';
      toggleAutoLearn.onchange = () => {
        localStorage.setItem(
          'jarvis_auto_learn_memory',
          toggleAutoLearn.checked ? 'true' : 'false'
        );
        if (typeof window.showToast === 'function') {
          window.showToast(
            `Tự động ghi nhớ: ${toggleAutoLearn.checked ? 'ĐÃ BẬT' : 'ĐÃ TẮT'}`,
            toggleAutoLearn.checked ? 'success' : 'info'
          );
        }
      };
    }

    // 6. Tìm kiếm trong trí nhớ và phác họa chân dung cá nhân
    const searchInput = document.getElementById('memory-search-input');
    if (searchInput) {
      let searchDebounce = null;
      searchInput.oninput = e => {
        clearTimeout(searchDebounce);
        searchDebounce = setTimeout(() => {
          memorySearchKeyword = e.target.value.trim();
          renderMemoryList();
        }, 120);
      };
    }

    const btnPersona = document.getElementById('btn-synthesize-persona');
    if (btnPersona) {
      btnPersona.onclick = () => synthesizePersonaProfile();
    }
  }

  // --- GLOBAL SEARCH MODAL CONTROLLER (KEYWORD + SEMANTIC) ---
  let currentSearchMode = 'keyword'; // 'keyword' | 'semantic'

  function setupSearchModalListeners() {
    const sInput = document.getElementById('global-search-input');
    const resBox = document.getElementById('search-results');
    const sModal = document.getElementById('search-modal');
    const oLay = document.getElementById('modal-overlay');
    const btnClear = document.getElementById('btn-clear-search-modal');
    const statusBox = document.getElementById('search-semantic-status');

    // Chuyển đổi Mode tìm kiếm
    const btnKw = document.getElementById('btn-search-mode-keyword');
    const btnSm = document.getElementById('btn-search-mode-semantic');

    if (btnKw && btnSm) {
      btnKw.onclick = () => {
        currentSearchMode = 'keyword';
        btnKw.classList.add('active');
        btnSm.classList.remove('active');
        if (sInput?.value.trim()) triggerSearch();
      };
      btnSm.onclick = () => {
        currentSearchMode = 'semantic';
        btnSm.classList.add('active');
        btnKw.classList.remove('active');
        if (sInput?.value.trim()) triggerSearch();
      };
    }

    if (btnClear && sInput) {
      btnClear.onclick = () => {
        sInput.value = '';
        btnClear.style.display = 'none';
        if (resBox) resBox.innerHTML = '';
        sInput.focus();
      };
    }

    let searchTimer = null;
    const triggerSearch = async () => {
      const q = (sInput?.value || '').trim();
      if (btnClear) btnClear.style.display = q ? 'block' : 'none';
      if (!q) {
        if (resBox) resBox.innerHTML = '';
        if (statusBox) statusBox.style.display = 'none';
        return;
      }

      const scope = document.getElementById('search-scope-select')?.value || 'all';

      if (currentSearchMode === 'keyword') {
        if (statusBox) statusBox.style.display = 'none';
        renderKeywordSearchResults(q, scope);
      } else {
        if (statusBox) {
          statusBox.style.display = 'block';
          statusBox.innerHTML = `<span>⏳</span> Đang chuyển đổi câu hỏi sang vector (${PRIMARY_EMBEDDING_MODEL}) và so khớp ý nghĩa...`;
        }
        try {
          await renderSemanticSearchResults(q, scope);
        } finally {
          if (statusBox) statusBox.style.display = 'none';
        }
      }
    };

    if (sInput) {
      sInput.oninput = () => {
        clearTimeout(searchTimer);
        const delay = currentSearchMode === 'keyword' ? 120 : 500;
        searchTimer = setTimeout(triggerSearch, delay);
      };

      sInput.onkeydown = e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          clearTimeout(searchTimer);
          triggerSearch();
        }
      };
    }

    const scopeSelect = document.getElementById('search-scope-select');
    if (scopeSelect) {
      scopeSelect.onchange = () => triggerSearch();
    }
  }

  // Tìm kiếm theo từ khóa (Keyword Text Search)
  function renderKeywordSearchResults(query, scope) {
    const resBox = document.getElementById('search-results');
    if (!resBox) return;

    const q = query.toLowerCase();
    const sessions = window.sessions || [];
    const matched = [];

    if (scope === 'all' || scope === 'chats') {
      sessions.forEach(s => {
        (s.his || []).forEach((m, idx) => {
          const txt = (m.text || '').toLowerCase();
          if (txt.includes(q)) {
            matched.push({
              type: 'chat',
              session: s,
              text: m.text,
              role: m.role,
              time: m.time,
              idx,
            });
          }
        });
      });
    }

    resBox.innerHTML = matched.length
      ? matched
          .slice(0, 30)
          .map(
            item => `
      <div data-session-id="${encodeURIComponent(item.session.id)}" data-action="rag-open-session" style="padding:10px 12px;border-radius:var(--radius-sm);background:var(--bg-main);border-left:3px solid var(--primary);cursor:pointer;font-size:0.82rem;transition:all 0.15s ease;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <strong style="color:var(--primary);">${escapeHtml(item.session.name)} (${item.role === 'user' ? 'Bạn' : 'Jarvis'} - ${item.time || ''})</strong>
          <span style="font-size:0.7rem;color:var(--text-muted);background:var(--bg-card);padding:2px 6px;border-radius:4px;">Từ khóa</span>
        </div>
        <p style="margin:4px 0 0 0;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(item.text.replace(/<[^>]+>/g, '').substring(0, 120))}</p>
      </div>
    `
          )
          .join('')
      : '<i style="color:var(--text-muted);padding:8px;">Không tìm thấy kết quả từ khóa phù hợp. Thử bật chế độ "🧠 Ngữ nghĩa AI".</i>';
  }

  // Tìm kiếm theo ngữ nghĩa AI (Gemini Embedding 2 Vector Search)
  async function renderSemanticSearchResults(query, scope) {
    const resBox = document.getElementById('search-results');
    if (!resBox) return;

    try {
      const results = [];
      const statusBox = document.getElementById('search-semantic-status');

      // 1. Quét lịch sử chat
      if (scope === 'all' || scope === 'chats') {
        const chatMatches = await searchChatHistorySemantic(query, window.sessions || [], {
          topK: 15,
          threshold: 0.52,
          onProgress: p => {
            if (statusBox) statusBox.innerHTML = `<span>⏳</span> ${p.status}`;
          },
        });
        chatMatches.forEach(cm => {
          results.push({
            type: 'chat',
            title: `${cm.session.name} (${cm.message.role === 'user' ? 'Bạn' : 'Jarvis'})`,
            sessionId: cm.session.id,
            text: cm.text,
            similarity: cm.similarity,
          });
        });
      }

      // 2. Quét kho tri thức & tài liệu RAG
      if (scope === 'all' || scope === 'knowledge') {
        const kMatches = await searchSimilarVectors(query, { topK: 10, threshold: 0.52 });
        kMatches.forEach(km => {
          results.push({
            type: km.item.type,
            title: km.item.title || km.item.docName,
            text: km.item.text,
            similarity: km.similarity,
          });
        });
      }

      results.sort((a, b) => b.similarity - a.similarity);

      if (!results.length) {
        resBox.innerHTML = `<i style="color:var(--text-muted);padding:8px;">Không tìm thấy nội dung có độ khớp ý nghĩa cao. Hãy thử diễn đạt câu hỏi theo cách khác.</i>`;
        return;
      }

      resBox.innerHTML = results
        .map(item => {
          const pct = Math.round(item.similarity * 100);
          const badgeClass = pct >= 80 ? 'high' : pct >= 65 ? 'medium' : 'low';
          const clickAction = item.sessionId
            ? `data-session-id="${encodeURIComponent(item.sessionId)}" data-action="rag-open-session-semantic"`
            : `data-open-modal="${item.type === 'doc' ? 'docs' : 'memory'}" data-action="rag-open-modal"`;

          return `
          <div ${clickAction} style="padding:10px 12px;border-radius:var(--radius-sm);background:var(--bg-main);border-left:3px solid #10b981;cursor:pointer;font-size:0.82rem;transition:all 0.15s ease;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <strong style="color:var(--text-main);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                ${item.type === 'chat' ? '💬 ' : item.type === 'doc' ? '📄 ' : '🧠 '} ${escapeHtml(item.title)}
              </strong>
              <span class="similarity-badge ${badgeClass}">⭐ ${pct}% khớp ý</span>
            </div>
            <p style="margin:4px 0 0 0;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              ${escapeHtml(item.text.replace(/<[^>]+>/g, '').substring(0, 120))}
            </p>
          </div>
        `;
        })
        .join('');
    } catch (err) {
      resBox.innerHTML = `<div style="color:var(--danger);padding:8px;">Lỗi tìm kiếm ngữ nghĩa: ${err.message}</div>`;
    }
  }

  // --- UNIFIED MODAL OPENER WITH QUERY ---
  function openSearchModalWithQuery(query = '', mode = null) {
    const sModal = document.getElementById('search-modal');
    const sInput = document.getElementById('global-search-input');
    if (!sModal) return;

    if (mode) {
      currentSearchMode = mode;
      const btnKw = document.getElementById('btn-search-mode-keyword');
      const btnSm = document.getElementById('btn-search-mode-semantic');
      if (btnKw && btnSm) {
        btnKw.classList.toggle('active', mode === 'keyword');
        btnSm.classList.toggle('active', mode === 'semantic');
      }
    }

    const closeBtn = sModal.querySelector('.close-btn');
    if (!sModal.__jarvisDialogEventsBound) {
      sModal.__jarvisDialogEventsBound = true;
      sModal.addEventListener('click', e => {
        if (e.target === sModal && window.__jarvisTopModalDialog?.() === sModal) {
          window.__jarvisCloseModalDialog?.(sModal);
        }
      });
      sModal.addEventListener('cancel', e => {
        e.preventDefault();
        if (window.__jarvisTopModalDialog?.() === sModal) {
          window.__jarvisCloseModalDialog?.(sModal);
        }
      });
      if (closeBtn) {
        closeBtn.addEventListener('click', e => {
          e.preventDefault();
          e.stopPropagation();
          if (window.__jarvisTopModalDialog?.() === sModal) {
            window.__jarvisCloseModalDialog?.(sModal);
          }
        });
      }
    }

    window.__jarvisOpenModalDialog?.(sModal);

    if (sInput) {
      if (query) sInput.value = query;
      sInput.focus();
      sInput.dispatchEvent(new Event('input'));
    }
  }

  // ===== PHASE 3: MEMORY TIERS + KNOWLEDGE GRAPH =====
  const MG = () => window.JarvisMemoryGraph || {};

  async function mtAllEpisodes() {
    return typeof window.getAllMemoryEpisodes === 'function'
      ? await window.getAllMemoryEpisodes()
      : [];
  }
  async function mtAllFacts() {
    return typeof window.getAllMemoryFacts === 'function' ? await window.getAllMemoryFacts() : [];
  }
  async function mtAllEntities() {
    return typeof window.getAllKgEntities === 'function' ? await window.getAllKgEntities() : [];
  }
  async function mtAllEdges() {
    return typeof window.getAllKgEdges === 'function' ? await window.getAllKgEdges() : [];
  }

  function mtEnabled() {
    const ls = window.ls || localStorage;
    const v = ls.getItem('jarvis_memory_tiers_enabled');
    if (v === 'false') return false;
    return true; // null/true: allow; empty stores handled by callers
  }

  function mtToggle(value) {
    const ls = window.ls || localStorage;
    ls.setItem('jarvis_memory_tiers_enabled', value ? 'true' : 'false');
  }

  async function mtUpsertEntity(name, sourceRef) {
    const entities = await mtAllEntities();
    const idx = MG().findEntityIndex ? MG().findEntityIndex(entities, name) : -1;
    if (idx >= 0) {
      const merged = MG().mergeEntity
        ? MG().mergeEntity(entities[idx], {
            name,
            aliases: [],
            sourceRefs: sourceRef ? [sourceRef] : [],
          })
        : entities[idx];
      // ensure sourceRef
      if (sourceRef && !merged.sourceRefs.includes(sourceRef))
        merged.sourceRefs = [...(merged.sourceRefs || []), sourceRef];
      await window.saveKgEntity(merged);
      return merged;
    }
    const now = Date.now();
    const ent = {
      id: 'ent_' + now + '_' + Math.random().toString(36).slice(2, 8),
      name: String(name || '').trim(),
      type: 'other',
      aliases: [],
      createdAt: now,
      updatedAt: now,
      sourceRefs: sourceRef ? [sourceRef] : [],
    };
    await window.saveKgEntity(ent);
    return ent;
  }

  // Wave 2B: tách pipeline trích xuất thành 2 bước — xem trước (không lưu) và lưu sau khi duyệt.
  async function extractPreviewFromSession(sessionId, opts = {}) {
    const silent = !!(opts && opts.silent);
    const fail = (msg, type) => {
      if (!silent && typeof window.showToast === 'function')
        window.showToast(msg, type || 'warning');
      return null;
    };
    if (!mtEnabled()) {
      return fail('Trí nhớ dài hạn đang tắt. Bật lại để trích xuất.', 'warning');
    }
    const sessions = window.sessions || [];
    const cs =
      sessions.find(s => s.id === sessionId) || sessions.find(s => s.id === window.activeId);
    const sid = sessionId || (cs && cs.id) || window.activeId;
    if (!sid) return fail('Không tìm thấy phiên để trích xuất.', 'warning');
    const session = sessions.find(s => s.id === sid) || cs;
    const history = session && Array.isArray(session.his) ? session.his : [];
    // last 40 messages, cap ~12k chars
    const recent = history.slice(-40);
    let text = '';
    for (const m of recent) {
      if (!m) continue;
      const role = m.role === 'user' ? 'Người dùng' : 'Jarvis';
      const t = (m.text || m.content || '').toString();
      text += role + ': ' + t + '\n';
      if (text.length > 12000) break;
    }
    text = text.slice(0, 12000);
    if (!text.trim()) return fail('Phiên chưa có nội dung để trích xuất.', 'warning');

    try {
      await ensureGenAI();
    } catch (_) {}
    const GoogleGenAI = window.GoogleGenAI;
    if (!GoogleGenAI)
      return fail('Chưa tải được Google GenAI. Kiểm tra kết nối mạng và thử lại.', 'danger');
    const key = typeof getActiveApiKey === 'function' ? getActiveApiKey() : '';
    if (!key) return fail('Chưa có API key Gemini.', 'warning');

    const prompt =
      'Trích xuất trí nhớ từ hội thoại sau. Chỉ trả về JSON hợp lệ, không markdown, không giải thích.\n' +
      'Schema: {"summary":"tóm tắt ngắn bằng tiếng Việt","topics":["chủ đề 1"],"facts":[{"subject":"thực thể","relation":"quan hệ tiếng Việt","object":"thực thể","fact":"câu sự kiện","confidence":0.8}]}\n' +
      'Quy tắc: bỏ qua thông tin nhạy cảm (API key, mật khẩu, token, email đăng nhập). Nếu không có sự kiện durable, facts=[]. summary <= 400 ký tự. topics <= 6. confidence 0.5-1.\n' +
      'Hội thoại:\n' +
      text;

    let raw = '';
    const modelsToTry =
      window.AUX_FALLBACK_MODELS && window.AUX_FALLBACK_MODELS.length
        ? window.AUX_FALLBACK_MODELS.slice()
        : [window.FLASH_LITE_MODEL || 'gemini-3.5-flash-lite'];
    try {
      const ai = new GoogleGenAI({ apiKey: key });
      for (const m of modelsToTry) {
        try {
          const res = await ai.models.generateContent({
            model: m,
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            config: { maxOutputTokens: 2048, thinkingConfig: { thinkingLevel: 'minimal' } },
          });
          raw = res && res.text ? res.text : '';
          if (raw) break;
        } catch (e) {
          // try next model
        }
      }
    } catch (e) {
      return fail('Lỗi gọi Gemini: ' + (e && e.message ? e.message : e), 'danger');
    }

    const parsed = MG().parseExtractionJSON ? MG().parseExtractionJSON(raw) : null;
    if (!parsed) return fail('Không parse được kết quả trích xuất.', 'warning');

    const title =
      session && session.name ? String(session.name).trim() : 'Phiên ' + String(sid).slice(0, 8);
    return {
      sessionId: sid,
      title,
      summary: parsed.summary || '',
      topics: parsed.topics || [],
      facts: parsed.facts || [],
      extractedAt: Date.now(),
    };
  }

  async function saveExtractionPlan(plan, opts = {}) {
    const fail = (msg, type) => {
      if (typeof window.showToast === 'function') window.showToast(msg, type || 'warning');
      return { episodes: 0, facts: 0, entities: 0 };
    };
    if (!mtEnabled()) {
      return fail('Trí nhớ dài hạn đang tắt. Bật lại để trích xuất.', 'warning');
    }
    if (!plan || typeof plan !== 'object') {
      return fail('Không có dữ liệu trích xuất để lưu.', 'warning');
    }
    const approved = Array.isArray(opts && opts.selectedFactIndexes)
      ? new Set(opts.selectedFactIndexes.map(Number))
      : null;
    const rawFacts = Array.isArray(plan.facts) ? plan.facts : [];
    const factsToSave = rawFacts.filter((f, idx) => !approved || approved.has(idx));
    // Re-validate trước khi ghi để giữ nguyên lọc secret + ngưỡng confidence >= 0.5.
    const validated = MG().parseExtractionJSON
      ? MG().parseExtractionJSON(
          JSON.stringify({
            summary: plan.summary || '',
            topics: plan.topics || [],
            facts: factsToSave,
          })
        )
      : { summary: plan.summary || '', topics: plan.topics || [], facts: factsToSave };
    if (!validated) return fail('Không parse được kết quả trích xuất.', 'warning');

    const sid = plan.sessionId || window.activeId || '';
    const now = Date.now();
    const epId = 'ep_' + now + '_' + Math.random().toString(36).slice(2, 8);
    const title = plan.title || (sid ? 'Phiên ' + String(sid).slice(0, 8) : 'Phiên trích xuất');
    const episode = {
      id: epId,
      sessionId: sid,
      title,
      summary: validated.summary || '',
      topics: validated.topics || [],
      createdAt: now,
      updatedAt: now,
    };
    if (window.saveMemoryEpisode) await window.saveMemoryEpisode(episode);

    let factCount = 0;
    const entityNames = new Set();
    for (const f of validated.facts || []) {
      const subj = await mtUpsertEntity(f.subject, epId);
      const obj = await mtUpsertEntity(f.object, epId);
      entityNames.add(subj.id);
      entityNames.add(obj.id);
      // dedupe edge
      const edges = await mtAllEdges();
      const exists = edges.find(
        ed =>
          ed.from === subj.id &&
          ed.to === obj.id &&
          String(ed.relation || '').trim() === String(f.relation || '').trim() &&
          String(ed.fact || '').trim() === String(f.fact || '').trim()
      );
      if (!exists) {
        const edge = {
          id: 'edge_' + now + '_' + Math.random().toString(36).slice(2, 8),
          from: subj.id,
          to: obj.id,
          relation: f.relation,
          fact: f.fact,
          confidence: f.confidence,
          sourceRef: epId,
          createdAt: now,
        };
        if (window.saveKgEdge) await window.saveKgEdge(edge);
        factCount++;
      }
    }

    if (typeof window.showToast === 'function') {
      window.showToast(
        `Đã trích xuất: 1 tóm tắt, ${factCount} sự kiện, ${entityNames.size} thực thể.`,
        'success'
      );
    }
    await renderMemoryTiers();
    return { episodes: 1, facts: factCount, entities: entityNames.size, episodeId: epId };
  }

  async function extractMemoriesFromSession(sessionId) {
    const plan = await extractPreviewFromSession(sessionId);
    if (!plan) return { episodes: 0, facts: 0, entities: 0 };
    return await saveExtractionPlan(plan);
  }

  async function retrieveMemoryContext(userMsg) {
    try {
      if (!mtEnabled()) return '';
      const ls = window.ls || localStorage;
      const flag = ls.getItem('jarvis_memory_tiers_enabled');
      const [episodes, factsStore, entities, edges] = await Promise.all([
        mtAllEpisodes(),
        mtAllFacts(),
        mtAllEntities(),
        mtAllEdges(),
      ]);
      // default ON only if data exists
      if (flag === null && !episodes.length && !edges.length && !entities.length) return '';
      if (flag === 'false') return '';
      const data = { episodes, facts: edges, entities };
      const block = MG().buildMemoryContext
        ? MG().buildMemoryContext(data, userMsg || '', { maxChars: 1500 })
        : '';
      return block || '';
    } catch (e) {
      return '';
    }
  }

  async function renderMemoryTiers() {
    const container = document.getElementById('memory-tiers-container');
    const stats = document.getElementById('memory-tiers-stats');
    const toggle = document.getElementById('toggle-memory-tiers');
    if (toggle) {
      const ls = window.ls || localStorage;
      const v = ls.getItem('jarvis_memory_tiers_enabled');
      toggle.checked = v !== 'false';
    }
    let episodes = [],
      entities = [],
      edges = [];
    try {
      episodes = await mtAllEpisodes();
      entities = await mtAllEntities();
      edges = await mtAllEdges();
    } catch (_) {}
    if (stats) {
      stats.innerHTML = `Episodes: <b>${episodes.length}</b> · Facts: <b>${edges.length}</b> · Entities: <b>${entities.length}</b> · Edges: <b>${edges.length}</b>`;
    }
    if (!container) return;
    // group facts by entity (from)
    const entMap = new Map(entities.map(e => [e.id, e]));
    const groups = new Map();
    for (const ed of edges) {
      const key = ed.from || 'unknown';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(ed);
    }
    let html = '';
    if (!edges.length && !episodes.length) {
      html =
        '<div style="text-align:center;padding:16px;color:var(--text-muted);font-size:0.82rem;">Chưa có trí nhớ dài hạn. Bấm "Trích xuất trí nhớ từ phiên này" để bắt đầu.</div>';
    } else {
      // Facts grouped by entity
      if (edges.length) {
        html +=
          '<div style="font-weight:700;font-size:0.85rem;margin:8px 0 4px;">Facts theo thực thể</div>';
        for (const [eid, eds] of groups) {
          const ent = entMap.get(eid);
          const name = ent ? ent.name : eid;
          html += `<div style="margin-bottom:10px;padding:8px;border:1px solid var(--border);border-radius:8px;">`;
          html += `<div style="font-weight:600;font-size:0.82rem;margin-bottom:4px;">🧩 ${escapeHtml(name)}</div>`;
          for (const ed of eds) {
            html += `<div style="display:flex;align-items:flex-start;gap:6px;margin:4px 0;font-size:0.8rem;">`;
            html += `<div style="flex:1;">${escapeHtml(ed.fact)} <span style="color:var(--text-muted);font-size:0.72rem;">(${escapeHtml(ed.relation)})</span></div>`;
            html += `<button class="icon-btn" data-del-fact="${ed.id}" title="Xóa fact" style="width:22px;height:22px;color:var(--danger);font-size:0.75rem;">🗑️</button>`;
            html += `</div>`;
          }
          html += `</div>`;
        }
      }
      // Episodes
      if (episodes.length) {
        html += '<div style="font-weight:700;font-size:0.85rem;margin:10px 0 4px;">Episodes</div>';
        for (const ep of episodes.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))) {
          html += `<div style="margin-bottom:8px;padding:8px;border:1px solid var(--border);border-radius:8px;font-size:0.8rem;">`;
          html += `<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">`;
          html += `<div style="font-weight:600;">${escapeHtml(ep.title || '')}</div>`;
          html += `<button class="icon-btn" data-del-ep="${ep.id}" title="Xóa episode" style="width:22px;height:22px;color:var(--danger);font-size:0.75rem;">🗑️</button>`;
          html += `</div>`;
          html += `<div style="color:var(--text-muted);margin-top:2px;">${escapeHtml(ep.summary || '')}</div>`;
          if (Array.isArray(ep.topics) && ep.topics.length) {
            html += `<div style="margin-top:4px;font-size:0.72rem;color:var(--text-muted);">Topics: ${ep.topics.map(t => escapeHtml(t)).join(', ')}</div>`;
          }
          html += `</div>`;
        }
      }
    }
    container.innerHTML = html;
    // wire delete buttons
    container.querySelectorAll('[data-del-fact]').forEach(btn => {
      btn.onclick = async () => {
        const id = btn.getAttribute('data-del-fact');
        if (window.deleteKgEdge) await window.deleteKgEdge(id);
        await renderMemoryTiers();
        if (typeof window.showToast === 'function') window.showToast('Đã xóa fact.', 'info');
      };
    });
    container.querySelectorAll('[data-del-ep]').forEach(btn => {
      btn.onclick = async () => {
        const id = btn.getAttribute('data-del-ep');
        if (window.deleteMemoryEpisode) await window.deleteMemoryEpisode(id);
        // remove edges sourced from this episode
        const edges = await mtAllEdges();
        for (const ed of edges)
          if (ed.sourceRef === id) {
            if (window.deleteKgEdge) await window.deleteKgEdge(ed.id);
          }
        await renderMemoryTiers();
        if (typeof window.showToast === 'function') window.showToast('Đã xóa episode.', 'info');
      };
    });
  }

  // ===== END PHASE 3 =====

  // --- EXPOSE PUBLIC API ---
  window.JarvisRAG = {
    init: initVectorDB,
    ensureGenAI,
    getEmbedding,
    cosineSimilarity,
    renderMemoryList,
    editMemory,
    synthesizePersonaProfile,
    addMemory: addMemoryItem,
    findDuplicates: findDuplicateMemories,
    mergeDuplicates: mergeDuplicateMemories,
    findDuplicateMemories,
    mergeDuplicateMemories,
    normalizeMemoryText,
    deleteMemory: async id => {
      await deleteVectorItem(id);
      await renderMemoryList();
      if (typeof window.showToast === 'function') window.showToast('Đã xóa mẩu trí nhớ!', 'info');
    },
    deleteDoc: async docName => {
      if (await window.appConfirm(`Bạn có chắc muốn xóa tài liệu "${docName}" khỏi RAG Studio?`)) {
        await deleteDocumentVectors(docName);
        await renderDocsList();
        if (typeof window.showToast === 'function')
          window.showToast(`Đã xóa tài liệu "${docName}"!`, 'info');
      }
    },
    indexDocument,
    searchSimilar: searchSimilarVectors,
    retrieveContext: retrieveContextForPrompt,
    retrieveMemoryContext: retrieveMemoryContext,
    extractMemoriesFromSession: extractMemoriesFromSession,
    extractPreviewFromSession: extractPreviewFromSession,
    saveExtractionPlan: saveExtractionPlan,
    renderMemoryTiers: renderMemoryTiers,
    memoryTiersEnabled: mtEnabled,
    toggleMemoryTiers: mtToggle,
    updateRagUI,
    searchChatSemantic: searchChatHistorySemantic,
    openModal: openKnowledgeModal,
    closeModal: closeKnowledgeModal,
    openSearch: openSearchModalWithQuery,
    getAllKnowledge: getAllVectorItems,
    importKnowledge: importKnowledgeItems,
    clearAll: clearAllVectorDB,
    extractAndLearnMemory,
    showRetrievedDetails,
    isPersonalIdentityQuery,
  };

  window.showRetrievedRagDetails = showRetrievedDetails;

  // Global functions for inline DOM onclick handlers
  window.openKnowledgeModal = tab => {
    if (!window.JarvisRAG) {
      console.error('[RAG] window.JarvisRAG chưa khởi tạo - module rag.js chưa nạp.');
      if (typeof window.showToast === 'function')
        window.showToast('Không nạp được Trí nhớ RAG — hãy thử lại.', 'warning');
      return;
    }
    window.JarvisRAG.openModal(tab);
  };
  window.closeKnowledgeModal = closeKnowledgeModal;
  window.openSearchModalWithQuery = openSearchModalWithQuery;

  document.addEventListener('click', e => {
    const editMem = e.target.closest('[data-action="rag-edit-memory"]');
    if (editMem) {
      const id = decodeURIComponent(editMem.dataset.memoryId || '');
      if (window.JarvisRAG && typeof window.JarvisRAG.editMemory === 'function')
        window.JarvisRAG.editMemory(id);
      return;
    }
    const delMem = e.target.closest('[data-action="rag-delete-memory"]');
    if (delMem) {
      const id = decodeURIComponent(delMem.dataset.memoryId || '');
      if (window.JarvisRAG && typeof window.JarvisRAG.deleteMemory === 'function')
        window.JarvisRAG.deleteMemory(id);
      return;
    }
    const renderMem = e.target.closest('[data-action="rag-render-memory-list"]');
    if (renderMem) {
      if (window.JarvisRAG && typeof window.JarvisRAG.renderMemoryList === 'function')
        window.JarvisRAG.renderMemoryList();
      return;
    }
    const delDoc = e.target.closest('[data-action="rag-delete-doc"]');
    if (delDoc) {
      const name = decodeURIComponent(delDoc.dataset.docName || '');
      if (window.JarvisRAG && typeof window.JarvisRAG.deleteDoc === 'function')
        window.JarvisRAG.deleteDoc(name);
      return;
    }
    const openSess = e.target.closest('[data-action="rag-open-session"]');
    if (openSess) {
      const id = decodeURIComponent(openSess.dataset.sessionId || '');
      if (typeof window.switchSess === 'function') window.switchSess(id);
      document
        .querySelectorAll('.modal-box, #command-palette-modal')
        .forEach(m => (m.style.display = 'none'));
      const overlay = document.getElementById('modal-overlay');
      if (overlay) overlay.style.display = 'none';
      return;
    }
    const openSessSem = e.target.closest('[data-action="rag-open-session-semantic"]');
    if (openSessSem) {
      const id = decodeURIComponent(openSessSem.dataset.sessionId || '');
      if (typeof window.switchSess === 'function') window.switchSess(id);
      document.querySelectorAll('.modal-box').forEach(m => (m.style.display = 'none'));
      const overlay = document.getElementById('modal-overlay');
      if (overlay) overlay.style.display = 'none';
      return;
    }
    const openModal = e.target.closest('[data-action="rag-open-modal"]');
    if (openModal) {
      const tab = openModal.dataset.openModal || 'memory';
      if (window.JarvisRAG && typeof window.JarvisRAG.openModal === 'function')
        window.JarvisRAG.openModal(tab);
    }
    const closePersona = e.target.closest('[data-action="close-persona-summary"]');
    if (closePersona) {
      const box = document.getElementById('persona-summary-box');
      if (box) box.style.display = 'none';
    }
  });

  // Auto initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initVectorDB();
      setupRAGListeners();
      setupSearchModalListeners();
    });
  } else {
    initVectorDB();
    setupRAGListeners();
    setupSearchModalListeners();
  }
})();
