/* ==========================================================================
   Jarvis AI - Hybrid Retrieval (Phase 3)
   Kết hợp 3 tín hiệu xếp hạng thành MỘT danh sách:
   1. Vector similarity (cosine từ embedding) — đã có ở rag.js
   2. Lexical (BM25) — tính trên shortlist đã lọc threshold
   3. Recency decay — ký ức mới hơn được ưu tiên nhẹ

   Cũng export RRF (reciprocalRankFusion) cho trường hợp cần hợp nhiều
   xếp hạng rank-only (knowledge graph, multi-source).
   Module thuần (không DOM, không worker) để test tốt và tái dùng mọi nơi.
   ========================================================================== */

/** RRF: mỗi xếp hạng (đã sort giảm dần) đóng góp 1/(k + rank). */
export function reciprocalRankFusion(rankings, options = {}) {
  const k = options.k && options.k > 0 ? options.k : 60;
  const weights = options.weights || rankings.map(() => 1);
  const out = new Map();
  rankings.forEach((ranking, i) => {
    const w = weights[i] ?? 1;
    ranking.forEach((entry, rank) => {
      const id = entry && entry.id;
      if (id === undefined || id === null) return;
      out.set(id, (out.get(id) || 0) + w / (k + rank + 1));
    });
  });
  return out;
}

/** Recency decay: 1.0 cho item mới, ~0.5 sau halfLifeDays, tiệm cận 0. */
export function recencyDecay(createdAt, now = Date.now(), halfLifeDays = 30) {
  if (!createdAt || !Number.isFinite(createdAt)) return 0.5; // không rõ giờ: trung lập
  const ageDays = Math.max(0, (now - createdAt) / 86400000);
  const half = Math.max(1, halfLifeDays);
  return Math.pow(0.5, ageDays / half);
}

/** Token hóa cho phần lexical (dùng chung tokenize của message-search). */
function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(t => t.length >= 2);
}

/**
 * BM25 score của MỘT document so với query (dùng trên shortlist top-K sau
 * khi đã lọc threshold — O(k), không cần full-corpus IDF).
 */
export function bm25Score(docText, queryText, { k1 = 1.5, b = 0.75, avgDocLen = 120 } = {}) {
  const docTokens = tokenize(docText);
  if (!docTokens.length) return 0;
  const qTokens = tokenize(queryText);
  if (!qTokens.length) return 0;
  const dl = docTokens.length;
  const freq = new Map();
  for (const t of docTokens) freq.set(t, (freq.get(t) || 0) + 1);
  let score = 0;
  for (const t of qTokens) {
    const f = freq.get(t) || 0;
    if (!f) continue;
    const denom = f + k1 * (1 - b + (b * dl) / Math.max(1, avgDocLen));
    score += (f * (k1 + 1)) / denom;
  }
  return qTokens.length ? score / qTokens.length : 0;
}

/**
 * Hợp nhất kết quả vector + lexical thành 1 danh sách xếp hạng.
 *
 * Tổng có trọng số trên ĐỘ LỚN của từng tín hiệu:
 *   finalScore = (vectorWeight*sim + bm25Weight*bm25Norm + recencyWeight*decay)
 *                / (vectorWeight + bm25Weight + recencyWeight)
 * Không dùng RRF rank-only ở đây: shortlist của Jarvis chỉ vài item, RRF nén
 * thông tin khiến "item mới nhưng lệch ngữ nghĩa" đuổi được "match đúng".
 *
 * @param {Array<{item: any, similarity: number, bm25?: number, rawSimilarity?: number}>} scored
 * @param {{now?: number, recencyHalfLifeDays?: number, recencyWeight?: number,
 *          bm25Weight?: number, vectorWeight?: number}} [opts]
 * @returns {Array<{item: any, similarity: number, rawSimilarity: any, bm25Norm: number,
 *          recency: number, finalScore: number, rank: number}>}
 */
export function hybridRank(scored, opts = {}) {
  const {
    now = Date.now(),
    recencyHalfLifeDays = 30,
    recencyWeight = 0.15, // trọng số decay — giữ vector làm chủ đạo
    bm25Weight = 0.25,
    vectorWeight = 0.6,
  } = opts;

  if (!Array.isArray(scored) || scored.length === 0) return [];

  const withLex = scored.map(s => ({ ...s, bm25: s.bm25 ?? 0 }));
  const maxBm25 = Math.max(0.0001, ...withLex.map(s => s.bm25));
  const wSum = Math.max(0.0001, vectorWeight + bm25Weight + recencyWeight);

  const merged = withLex.map(s => {
    const sim = Number.isFinite(s.similarity) ? s.similarity : 0;
    const bm25Norm = s.bm25 / maxBm25;
    const rec = recencyDecay(s.item.createdAt, now, recencyHalfLifeDays);
    const finalScore = (vectorWeight * sim + bm25Weight * bm25Norm + recencyWeight * rec) / wSum;
    return {
      item: s.item,
      similarity: s.similarity,
      rawSimilarity: s.rawSimilarity,
      bm25Norm,
      recency: rec,
      finalScore,
      rank: 0,
    };
  });
  merged.sort((a, b) => b.finalScore - a.finalScore);
  merged.forEach((m, i) => {
    m.rank = i;
  });
  return merged;
}

if (typeof window !== 'undefined') {
  window.JarvisHybrid = {
    reciprocalRankFusion,
    recencyDecay,
    bm25Score,
    hybridRank,
  };
}

export default {
  reciprocalRankFusion,
  recencyDecay,
  bm25Score,
  hybridRank,
};
