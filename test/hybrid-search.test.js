import { describe, it, expect } from 'vitest';
import mod from '../js/rag/hybrid-search.js';

const { reciprocalRankFusion, recencyDecay, bm25Score, hybridRank } = mod;

const NOW = 1_700_000_000_000;
const DAY = 86400000;
const item = (id, createdAt) => ({ id, createdAt, text: id });

describe('hybrid-search.js (Phase 3)', () => {
  describe('reciprocalRankFusion', () => {
    it('item cùng xuất hiện ở cả 2 xếp hạng đứng đầu được cao nhất', () => {
      const rrf = reciprocalRankFusion([
        [
          { id: 'a', score: 0.9 },
          { id: 'b', score: 0.8 },
        ],
        [
          { id: 'b', score: 0.95 },
          { id: 'a', score: 0.7 },
        ],
      ]);
      expect(rrf.get('a')).toBeCloseTo(1 / 61 + 1 / 62);
      expect(rrf.get('b')).toBeCloseTo(1 / 62 + 1 / 61);
      expect(rrf.get('b')).toBeGreaterThanOrEqual(rrf.get('a'));
    });

    it('chỉ xuất hiện 1 xếp hạng vẫn được điểm', () => {
      const rrf = reciprocalRankFusion([[{ id: 'x' }], []]);
      expect(rrf.get('x')).toBeCloseTo(1 / 61);
    });

    it('k + weights tuỳ chỉnh được tôn trọng', () => {
      const rrf = reciprocalRankFusion([[{ id: 'a' }], [{ id: 'a' }]], {
        k: 10,
        weights: [1, 0.5],
      });
      expect(rrf.get('a')).toBeCloseTo(1 / 11 + 0.5 / 11);
    });
  });

  describe('recencyDecay', () => {
    it('item mới nhất ~1', () => {
      expect(recencyDecay(NOW, NOW)).toBeCloseTo(1);
    });
    it('giảm một nửa sau half-life', () => {
      expect(recencyDecay(NOW - 30 * DAY, NOW, 30)).toBeCloseTo(0.5);
    });
    it('không rõ createdAt -> 0.5 trung lập', () => {
      expect(recencyDecay(null, NOW)).toBeCloseTo(0.5);
    });
    it('tương lai không vượt 1', () => {
      expect(recencyDecay(NOW + 365 * DAY, NOW, 30)).toBeCloseTo(1);
    });
  });

  describe('bm25Score', () => {
    it('khớp token được điểm dương, không khớp = 0', () => {
      expect(bm25Score('thuốc cảm cúm', 'thuốc cảm')).toBeGreaterThan(0);
      expect(bm25Score('thời tiết Hà Nội', 'thuốc cảm')).toBe(0);
    });
    it('tài liệu chứa nhiều lần token hơn được điểm cao hơn', () => {
      const a = bm25Score('thuốc thuốc thuốc cảm', 'thuốc cảm');
      const b = bm25Score('thuốc cảm cúm', 'thuốc cảm');
      expect(a).toBeGreaterThan(b);
    });
  });

  describe('hybridRank', () => {
    const scored = [
      { item: item('old', NOW - 60 * DAY), similarity: 0.51, bm25: 10 },
      { item: item('new', NOW - 1 * DAY), similarity: 0.5, bm25: 0 },
      { item: item('mid', NOW - 20 * DAY), similarity: 0.5, bm25: 5 },
    ];

    it('trả về đã xếp hạng, rank tuần tự', () => {
      const r = hybridRank(scored, { now: NOW });
      expect(r.map(x => x.rank)).toEqual([0, 1, 2]);
      expect(r[0].finalScore).toBeGreaterThanOrEqual(r[1].finalScore);
    });

    it('mặc định (w còn lại cho vector): match lexical mạnh thắng dù cũ', () => {
      const r = hybridRank(scored, { now: NOW });
      // old: sim 0.51 + bm25 tuyệt đối -> cao nhất; new: mới nhưng lệch -> cuối
      expect(r[0].item.id).toBe('old');
      expect(r[r.length - 1].item.id).toBe('new');
    });

    it('recency chỉ là tie-breaker nhẹ: không đuổi được khoảng cách ngữ nghĩa lớn', () => {
      const r = hybridRank(
        [
          { item: item('strong', NOW - 60 * DAY), similarity: 0.9, bm25: 10 },
          { item: item('weak', NOW - 1 * DAY), similarity: 0.1, bm25: 0 },
        ],
        { now: NOW }
      );
      expect(r[0].item.id).toBe('strong');
    });

    it('recency đủ mạnh khi mọi thứ bằng nhau (cùng điểm + cùng lexical)', () => {
      const r = hybridRank(
        [
          { item: item('old', NOW - 90 * DAY), similarity: 0.55, bm25: 0 },
          { item: item('new', NOW - 1 * DAY), similarity: 0.55, bm25: 0 },
        ],
        { now: NOW }
      );
      expect(r[0].item.id).toBe('new');
      expect(r[0].finalScore).toBeGreaterThan(r[1].finalScore);
    });

    it('bm25Norm nằm trong [0,1] và bm25 cao nhất = 1', () => {
      const r = hybridRank(scored, { now: NOW });
      const maxNorm = Math.max(...r.map(x => x.bm25Norm));
      expect(maxNorm).toBeCloseTo(1);
      for (const x of r) {
        expect(x.bm25Norm).toBeGreaterThanOrEqual(0);
        expect(x.bm25Norm).toBeLessThanOrEqual(1);
        expect(x.recency).toBeGreaterThanOrEqual(0);
        expect(x.recency).toBeLessThanOrEqual(1);
      }
    });

    it('input rỗng -> mảng rỗng', () => {
      expect(hybridRank([])).toEqual([]);
      expect(hybridRank(null)).toEqual([]);
    });

    it('không có bm25 (undefined) không làm vỡ, mọi item bị trừ lexical đều', () => {
      const r = hybridRank(
        [
          { item: item('a', NOW), similarity: 0.6 },
          { item: item('b', NOW), similarity: 0.5 },
        ],
        { now: NOW }
      );
      expect(r[0].item.id).toBe('a');
      // không ai có bm25 -> lexical trung lập (0) cho tất cả, chỉ chênh vector
      expect(r.every(x => x.bm25Norm === 0)).toBe(true);
    });
  });
});
