/* ==========================================================================
   Jarvis AI - Vector similarity search core (Wave C split: js/rag/vector-search.js)
   Hybrid vector + lexical search trên kho tri thức: applyHybridRerank (BM25 +
   recency), worker offload khi kho lớn, searchSimilarVectors. Pure move từ
   js/rag.js dòng 695-917; getAllVectorItems/narrowWithHnsw/cosineSimilarity/
   getEmbedding inject qua configure() để hành vi giữ nguyên tuyệt đối.
   ========================================================================== */
(function () {
  'use strict';

  let getAllVectorItems = null;
  let narrowWithHnsw = null;
  let cosineSimilarity = null;
  let getEmbedding = null;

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

  const api = {
    configure(deps) {
      getAllVectorItems = deps.getAllVectorItems;
      narrowWithHnsw = deps.narrowWithHnsw;
      cosineSimilarity = deps.cosineSimilarity;
      getEmbedding = deps.getEmbedding;
    },
    applyHybridRerank,
    searchSimilarVectors,
  };
  window.JarvisRAGVectorSearch = api;
})();
