import { describe, it, expect } from 'vitest';
import mod from '../js/rag/memory-graph.js';

const {
  normalizeText,
  normalizeName,
  containsSecret,
  filterSecrets,
  findEntityIndex,
  mergeEntity,
  expandOneHop,
  rankFacts,
  parseExtractionJSON,
  matchEntitiesInText,
  buildMemoryContext,
  mergeRecords,
} = mod;

describe('memory-graph.js (Phase 3)', () => {
  describe('normalizeText', () => {
    it('lowercase + bỏ dấu tiếng Việt', () => {
      expect(normalizeText('Nguyễn Văn A')).toBe('nguyen van a');
      expect(normalizeText('  HÀ  NỘI  ')).toBe('ha noi');
    });
    it('normalize đ/Đ', () => {
      expect(normalizeText('Đồ thị')).toBe('do thi');
    });
  });

  describe('secret filtering', () => {
    it('containsSecret phát hiện Google key', () => {
      expect(containsSecret('key AIza' + 'A'.repeat(30))).toBe(true);
    });
    it('filterSecrets thay thế secret', () => {
      const s = 'token sk-' + 'a'.repeat(30);
      expect(filterSecrets(s)).toContain('[REDACTED]');
    });
    it('text thường không bị coi là secret', () => {
      expect(containsSecret('xin chào bạn')).toBe(false);
    });
  });

  describe('findEntityIndex / mergeEntity', () => {
    it('find theo tên normalized', () => {
      const entities = [{ id: '1', name: 'Huân', aliases: ['Anh Huân'] }];
      expect(findEntityIndex(entities, 'huân')).toBe(0);
      expect(findEntityIndex(entities, 'Anh Huan')).toBe(0);
      expect(findEntityIndex(entities, 'Minh')).toBe(-1);
    });
    it('merge gộp alias + sourceRefs, không trùng', () => {
      const a = {
        id: '1',
        name: 'Huân',
        aliases: [],
        sourceRefs: ['e1'],
        type: 'other',
        createdAt: 1,
        updatedAt: 1,
      };
      const b = {
        name: 'Huân',
        aliases: ['Anh Huân'],
        sourceRefs: ['e2'],
        sourceRef: 'e3',
        type: 'person',
      };
      const m = mergeEntity(a, b);
      expect(m.aliases).toContain('Anh Huân');
      expect(m.sourceRefs).toContain('e1');
      expect(m.sourceRefs).toContain('e2');
      expect(m.sourceRefs).toContain('e3');
      expect(m.type).toBe('person');
    });
    it('merge không trùng alias normalized', () => {
      const a = {
        id: '1',
        name: 'Huân',
        aliases: ['Anh Huân'],
        sourceRefs: [],
        createdAt: 1,
        updatedAt: 1,
      };
      const m = mergeEntity(a, { name: 'Huân', aliases: ['anh huân'] });
      expect(m.aliases.length).toBe(1);
    });
  });

  describe('expandOneHop', () => {
    it('lấy edges kề 1 hop và entities liên quan', () => {
      const entities = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
      const edges = [
        { id: 'e1', from: 'a', to: 'b', fact: 'f1' },
        { id: 'e2', from: 'b', to: 'c', fact: 'f2' },
      ];
      const res = expandOneHop(['a'], entities, edges);
      expect(res.edges.map(e => e.id)).toEqual(['e1']);
      expect(res.entityIds.has('b')).toBe(true);
    });
  });

  describe('rankFacts', () => {
    it('sắp xếp theo confidence + recency, giới hạn', () => {
      const now = Date.now();
      const facts = [
        { id: '1', confidence: 0.6, createdAt: now - 1000 },
        { id: '2', confidence: 0.9, createdAt: now - 1000 },
      ];
      const ranked = rankFacts(facts, now, 1);
      expect(ranked.length).toBe(1);
      expect(ranked[0].id).toBe('2');
    });
  });

  describe('parseExtractionJSON', () => {
    it('parse JSON hợp lệ, strip code fence', () => {
      const raw =
        '```json\n{"summary":"s","topics":["t"],"facts":[{"subject":"A","relation":"r","object":"B","fact":"A r B","confidence":0.9}]}\n```';
      const r = parseExtractionJSON(raw);
      expect(r.summary).toBe('s');
      expect(r.topics).toEqual(['t']);
      expect(r.facts.length).toBe(1);
    });
    it('drop low confidence <0.5', () => {
      const raw =
        '{"summary":"","topics":[],"facts":[{"subject":"A","relation":"r","object":"B","fact":"x","confidence":0.3}]}';
      const r = parseExtractionJSON(raw);
      expect(r.facts.length).toBe(0);
    });
    it('drop fact chứa secret', () => {
      const key = 'AIza' + 'A'.repeat(30);
      const raw = `{"summary":"","topics":[],"facts":[{"subject":"A","relation":"r","object":"B","fact":"key ${key}","confidence":0.9}]}`;
      const r = parseExtractionJSON(raw);
      expect(r.facts.length).toBe(0);
    });
    it('malformed JSON trả null', () => {
      expect(parseExtractionJSON('{not json')).toBeNull();
      expect(parseExtractionJSON('')).toBeNull();
    });
    it('validate shape: thiếu subject/object/fact bị drop', () => {
      const raw =
        '{"summary":"","topics":[],"facts":[{"subject":"","relation":"r","object":"B","fact":"x","confidence":0.9},{"subject":"A","relation":"r","object":"B","fact":"","confidence":0.9}]}';
      const r = parseExtractionJSON(raw);
      expect(r.facts.length).toBe(0);
    });
  });

  describe('matchEntitiesInText', () => {
    it('khớp substring alias normalized', () => {
      const entities = [{ id: '1', name: 'Huân', aliases: ['Anh Huân'] }];
      const res = matchEntitiesInText('Hôm nay anh Huân đi làm', entities);
      expect(res.length).toBe(1);
    });
  });

  describe('buildMemoryContext', () => {
    it('rỗng khi không match và không episode overlap', () => {
      const data = { entities: [{ id: '1', name: 'Huân' }], facts: [], episodes: [] };
      const out = buildMemoryContext(data, 'thời tiết hôm nay', { maxChars: 1500 });
      expect(out).toBe('');
    });
    it('inject facts khi match entity, cap 1500', () => {
      const edges = [];
      for (let i = 0; i < 20; i++)
        edges.push({
          id: 'e' + i,
          from: '1',
          to: '2',
          fact: 'fact dài ' + i + ' ' + 'x'.repeat(100),
          confidence: 0.8,
          createdAt: Date.now(),
        });
      const data = {
        entities: [
          { id: '1', name: 'Huân' },
          { id: '2', name: 'Dự án' },
        ],
        facts: edges,
        episodes: [],
      };
      const out = buildMemoryContext(data, 'Huân đang làm gì', { maxChars: 1500 });
      expect(out).toContain('[Trí nhớ dài hạn]');
      expect(out.length).toBeLessThanOrEqual(1500);
    });
    it('include episode khi topic overlap', () => {
      const data = {
        entities: [],
        facts: [],
        episodes: [
          {
            id: 'ep1',
            title: 'Phiên 1',
            summary: 'tóm tắt',
            topics: ['dự án'],
            createdAt: Date.now(),
          },
        ],
      };
      const out = buildMemoryContext(data, 'dự án của tôi', { maxChars: 1500 });
      expect(out).toContain('Tóm tắt phiên');
    });
  });

  describe('memory-graph merge helpers (Gist sync)', () => {
    it('union of disjoint records', () => {
      const local = [{ id: 'a', v: 1, updatedAt: 1 }];
      const remote = [{ id: 'b', v: 2, updatedAt: 2 }];
      const r = mergeRecords ? mergeRecords(local, remote) : mod.mergeRecords(local, remote);
      expect(r.records.map(x => x.id).sort()).toEqual(['a', 'b']);
    });

    it('same-id conflict resolved by timestamp', () => {
      const local = [{ id: 'a', v: 'L', updatedAt: 5 }];
      const remote = [{ id: 'a', v: 'R', updatedAt: 9 }];
      const r = (mergeRecords || mod.mergeRecords)(local, remote);
      expect(r.records[0].v).toBe('R');
    });

    it('empty local does not wipe remote', () => {
      const remote = [{ id: 'a', v: 1, updatedAt: 1 }];
      const r = (mergeRecords || mod.mergeRecords)([], remote);
      expect(r.records).toHaveLength(1);
    });

    it('legacy/missing arrays accepted', () => {
      const r = (mergeRecords || mod.mergeRecords)(undefined, undefined);
      expect(r.records).toEqual([]);
    });
  });
});
