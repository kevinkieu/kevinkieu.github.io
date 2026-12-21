/* ==========================================================================
   Jarvis AI - Gemini Embedding Engine (Wave C split từ js/rag.js)
   Trích từ js/rag.js (getEmbedding + getEmbeddingsBatch, ~257 dòng):
   nhúng text/ảnh/audio/video/PDF qua Gemini Embedding 2 (fallback
   gemini-embedding-001), cache vector trong bộ nhớ, batch 1 request + fallback
   từng item. Classic IIFE expose window.JarvisRAGEmbedding; js/rag.js nhận lại
   hàm qua destructuring. Deps (ensureGenAI/getActiveApiKey/embeddingCache/
   model constants) do rag.js inject qua configure() để hành vi không đổi.
   ========================================================================== */

(function () {
  'use strict';

  // Dependencies injected by js/rag.js. Defaults only keep the module usable
  // standalone (tests) and mirror the helpers inside rag.js.
  let deps = {
    ensureGenAI: async () => {
      if (window.JarvisRAG && typeof window.JarvisRAG.ensureGenAI === 'function') {
        return window.JarvisRAG.ensureGenAI();
      }
      return window.GoogleGenAI || null;
    },
    getActiveApiKey: () => {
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
    },
    embeddingCache: new Map(),
    PRIMARY_EMBEDDING_MODEL: 'gemini-embedding-2',
    FALLBACK_EMBEDDING_MODEL: 'gemini-embedding-001',
  };

  function configure(nextDeps) {
    if (!nextDeps) return;
    deps = Object.assign({}, deps, nextDeps);
  }

  // --- MULTIMODAL EMBEDDING API CALL (Gemini Embedding 2 Unified Space) ---
  async function getEmbedding(input, options = {}) {
    const {
      ensureGenAI,
      getActiveApiKey,
      embeddingCache,
      PRIMARY_EMBEDDING_MODEL,
      FALLBACK_EMBEDDING_MODEL,
    } = deps;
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
    const { ensureGenAI, getActiveApiKey, embeddingCache, PRIMARY_EMBEDDING_MODEL } = deps;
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

  window.JarvisRAGEmbedding = {
    configure,
    getEmbedding,
    getEmbeddingsBatch,
  };
})();
