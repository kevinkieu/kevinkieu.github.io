// Regression test: "Loi: currentContent is not defined" when a Gemini model
// send fails partway through the stream.
//
// Root cause (2026-12-25): in js/send-google-backend.js (ENGINE 2) and
// js/send-interactions-engine.js (ENGINE 1), `let currentThinking/currentContent`
// were declared AFTER the retry loop, inside the `try` block. When an exception
// was thrown before that declaration executed, the `catch` block hit the
// Temporal Dead Zone → `ReferenceError: currentContent is not defined`, which
// bubbled up to the pipeline's outer catch and showed the toast
// "Lỗi: currentContent is not defined".
//
// The fix hoists both `let` declarations to just before the `try` block so the
// `catch` can always read them.
//
// This test statically verifies that:
//  1. In js/send-google-backend.js, `let currentContent` appears BEFORE the
//     `try {` of the ENGINE 2 section (hoisted to function top-level scope).
//  2. In js/send-interactions-engine.js, `let currentContent` appears BEFORE
//     the `try {` of the ENGINE 1 section.
//  3. In both files, `state.startTime` no longer appears (replaced with the
//     properly forwarded `startTime` parameter).

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');

function read(rel) {
  return readFileSync(resolve(repoRoot, rel), 'utf8');
}

function lineNumbersOf(src, pattern) {
  return src
    .split('\n')
    .map((l, i) => ({ l, i }))
    .filter(({ l }) => pattern.test(l))
    .map(({ i }) => i);
}

function firstTryAfter(lines, fromIdx) {
  for (let i = fromIdx; i < lines.length; i++) {
    if (lines[i].trim() === 'try {') return i;
  }
  return -1;
}

describe('currentContent scope / TDZ regression (send-google-backend + send-interactions-engine)', () => {
  describe('js/send-google-backend.js (ENGINE 2: Stream GenerateContent fallback)', () => {
    const src = read('js/send-google-backend.js');
    const lines = src.split('\n');

    it('has exactly one `let currentContent` declaration', () => {
      const idxs = lineNumbersOf(src, /^\s*let currentContent\b/);
      expect(idxs).toHaveLength(1);
    });

    it('declares `let currentContent` BEFORE the ENGINE 2 `try {` block', () => {
      const eng2Idx = lines.findIndex(l => l.includes('ENGINE 2: GOOGLE GENAI'));
      expect(eng2Idx).toBeGreaterThanOrEqual(0);
      const tryIdx = firstTryAfter(lines, eng2Idx);
      expect(tryIdx).toBeGreaterThan(eng2Idx);
      const letCcIdx = lineNumbersOf(src, /^\s*let currentContent\b/)[0];
      expect(letCcIdx).toBeLessThan(tryIdx);
    });

    it('declares `let currentThinking` alongside `currentContent` (hoisted too)', () => {
      const letT = lineNumbersOf(src, /^\s*let currentThinking\b/);
      expect(letT).toHaveLength(1);
      const letCc = lineNumbersOf(src, /^\s*let currentContent\b/)[0];
      expect(letT[0]).toBeLessThan(letCc);
    });

    it('does not reference `state.startTime`', () => {
      expect(src).not.toContain('state.startTime');
    });

    it('uses `performance.now() - startTime` for the latency display', () => {
      expect(src).toContain('performance.now() - startTime');
    });

    it('forwards `startTime` and `performance` to `runInteractionsEngine`', () => {
      const callIdx = src.indexOf('runInteractionsEngine({');
      expect(callIdx).toBeGreaterThanOrEqual(0);
      const closeIdx = src.indexOf('\n  });', callIdx);
      const callBlock = src.slice(callIdx, closeIdx);
      expect(callBlock).toMatch(/\bstartTime\b/);
      expect(callBlock).toMatch(/\bperformance\b/);
    });
  });

  describe('js/send-interactions-engine.js (ENGINE 1: Interactions API)', () => {
    const src = read('js/send-interactions-engine.js');
    const lines = src.split('\n');

    it('has exactly one `let currentContent` declaration', () => {
      const idxs = lineNumbersOf(src, /^\s*let currentContent\b/);
      expect(idxs).toHaveLength(1);
    });

    it('declares `let currentContent` BEFORE the ENGINE 1 `try {` block', () => {
      const eng1Idx = lines.findIndex(l => l.includes('ENGINE 1: GOOGLE GENAI (Interactions API)'));
      expect(eng1Idx).toBeGreaterThanOrEqual(0);
      const tryIdx = firstTryAfter(lines, eng1Idx);
      expect(tryIdx).toBeGreaterThan(eng1Idx);
      const letCcIdx = lineNumbersOf(src, /^\s*let currentContent\b/)[0];
      expect(letCcIdx).toBeLessThan(tryIdx);
    });

    it('does not import or reference `state`', () => {
      expect(src).not.toContain('import { state }');
      expect(src).not.toContain('state.startTime');
    });

    it('destructs `startTime` and `performance` from `opts`', () => {
      expect(src).toMatch(/^\s*startTime,\s*$/m);
      expect(src).toMatch(/^\s*performance,\s*$/m);
    });

    it('uses `performance.now() - startTime` for the latency display', () => {
      expect(src).toContain('performance.now() - startTime');
    });
  });

  describe('js/send-pipeline.js (call site)', () => {
    const src = read('js/send-pipeline.js');

    it('passes `startTime` and `performance` to `runGoogleBackend`', () => {
      const callIdx = src.indexOf('runGoogleBackend({');
      expect(callIdx).toBeGreaterThanOrEqual(0);
      const closeIdx = src.indexOf('\n      });', callIdx);
      const callBlock = src.slice(callIdx, closeIdx);
      expect(callBlock).toMatch(/\bstartTime\b/);
      expect(callBlock).toMatch(/\bperformance\b/);
    });
  });
});
