import { describe, it, expect } from 'vitest';
import mod from '../js/fact-check.js';

const {
  buildClaimExtractionPrompt,
  parseClaimsJSON,
  buildVerdictPrompt,
  parseVerdictsJSON,
  aggregateVerdicts,
} = mod;

describe('fact-check.js (Phase 3)', () => {
  describe('buildClaimExtractionPrompt', () => {
    it('includes answer and JSON instruction', () => {
      const p = buildClaimExtractionPrompt('Paris is the capital of France.');
      expect(p).toContain('Paris is the capital of France.');
      expect(p).toContain('claims');
      expect(p).toContain('JSON');
    });
    it('truncates long answer', () => {
      const long = 'a'.repeat(10000);
      const p = buildClaimExtractionPrompt(long);
      expect(p.length).toBeLessThanOrEqual(8000 + 500);
    });
  });

  describe('parseClaimsJSON', () => {
    it('parses valid claims', () => {
      const raw = '{"claims":["Claim one.","Claim two."]}';
      expect(parseClaimsJSON(raw)).toEqual(['Claim one.', 'Claim two.']);
    });
    it('strips code fence', () => {
      const raw = '```json\n{"claims":["x"]}\n```';
      expect(parseClaimsJSON(raw)).toEqual(['x']);
    });
    it('tolerates malformed -> empty', () => {
      expect(parseClaimsJSON('not json')).toEqual([]);
      expect(parseClaimsJSON(null)).toEqual([]);
      expect(parseClaimsJSON('')).toEqual([]);
      expect(parseClaimsJSON('{"foo":1}')).toEqual([]);
    });
    it('caps at 5 and dedups', () => {
      const raw = '{"claims":["a","a","b","c","d","e","f"]}';
      const out = parseClaimsJSON(raw);
      expect(out.length).toBe(5);
      expect(new Set(out).size).toBe(out.length);
    });
    it('handles object claims', () => {
      const raw = '{"claims":[{"claim":"x"},{"text":"y"}]}';
      expect(parseClaimsJSON(raw)).toEqual(['x', 'y']);
    });
  });

  describe('buildVerdictPrompt', () => {
    it('includes claims and snippets', () => {
      const p = buildVerdictPrompt([{ claim: 'C1', snippets: 'S1' }]);
      expect(p).toContain('C1');
      expect(p).toContain('S1');
      expect(p).toContain('results');
    });
  });

  describe('parseVerdictsJSON', () => {
    it('parses valid verdicts', () => {
      const raw =
        '{"results":[{"claim":"c","verdict":"supported","sources":[{"title":"t","url":"http://x"}]}]}';
      const out = parseVerdictsJSON(raw);
      expect(out).toHaveLength(1);
      expect(out[0].verdict).toBe('supported');
      expect(out[0].sources[0].url).toBe('http://x');
    });
    it('normalizes verdict synonyms', () => {
      const raw =
        '{"results":[{"claim":"c","verdict":"contradicted"},{"claim":"d","verdict":"maybe"}]}';
      const out = parseVerdictsJSON(raw);
      expect(out[0].verdict).toBe('contradicted');
      expect(out[1].verdict).toBe('unverified');
    });
    it('tolerates malformed -> empty', () => {
      expect(parseVerdictsJSON('bad')).toEqual([]);
      expect(parseVerdictsJSON(null)).toEqual([]);
    });
    it('handles string sources', () => {
      const raw = '{"results":[{"claim":"c","verdict":"unverified","sources":["http://y"]}]}';
      const out = parseVerdictsJSON(raw);
      expect(out[0].sources[0].url).toBe('http://y');
    });
  });

  describe('aggregateVerdicts', () => {
    it('counts correctly', () => {
      const agg = aggregateVerdicts([
        { verdict: 'supported' },
        { verdict: 'contradicted' },
        { verdict: 'unverified' },
      ]);
      expect(agg).toEqual({
        supported: 1,
        contradicted: 1,
        unverified: 1,
        total: 3,
        badge: 'warning',
      });
    });
    it('ok when all supported', () => {
      const agg = aggregateVerdicts([{ verdict: 'supported' }, { verdict: 'supported' }]);
      expect(agg.badge).toBe('ok');
      expect(agg.supported).toBe(2);
    });
    it('none when empty', () => {
      const agg = aggregateVerdicts([]);
      expect(agg.total).toBe(0);
      expect(agg.badge).toBe('none');
    });
    it('handles null', () => {
      const agg = aggregateVerdicts(null);
      expect(agg.total).toBe(0);
    });
  });
});
