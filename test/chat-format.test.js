import { describe, it, expect, beforeEach, beforeAll, afterAll } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

let originalDOMParser;
beforeAll(() => {
  originalDOMParser = global.DOMParser;
  global.DOMParser = new JSDOM('').window.DOMParser;
});
afterAll(() => {
  global.DOMParser = originalDOMParser;
});

function loadBrowserScript(relPath, stripExport = false) {
  let code = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
  if (stripExport) code = code.replace(/export\s*\{\s*\}\s*;?/g, '');

  (0, eval)(code);
}

describe('chat-format & thinking stream renderer', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '<div id="chat-container"></div><div id="target"></div>';
    window.marked = {
      parse: s => String(s || ''),
    };
    loadBrowserScript('assets/vendor/dompurify.min.js');
    loadBrowserScript('js/sanitize.js');
    loadBrowserScript('js/chat-render.js');
    loadBrowserScript('js/chat-format.js', true);
  });

  it('shows thinking-streaming counter while model is reasoning', () => {
    const html = window.formatThinkingResponse(
      'Đang phân tích bài toán từng bước một',
      '',
      'Gemini 4 Hydrogen'
    );
    expect(html).toContain('class="thinking-streaming"');
    expect(html).toContain('Gemini 4 Hydrogen đang suy luận');
    expect(html).toContain('từ');
    expect(html).toContain('tokens');
  });

  it('extracts <think> tags during streaming for NVIDIA / dynamic providers', () => {
    const html = window.formatThinkingResponse(
      '',
      '<think>Bước 1 kiểm tra dữ liệu đầu vào',
      'DeepSeek R1'
    );
    expect(html).toContain('class="thinking-streaming"');
    expect(html).toContain('DeepSeek R1 đang suy luận');
    expect(html).toContain('tokens');
  });

  it('transitions to collapsible thinking-block when answer text starts streaming', () => {
    const html = window.formatThinkingResponse(
      'Suy nghĩ xong rồi',
      'Đây là câu trả lời',
      'Gemini 4 Hydrogen'
    );
    expect(html).toContain('<details class="thinking-block">');
    expect(html).toContain('Quá trình suy luận');
    expect(html).toContain('Đây là câu trả lời');
  });

  it('createStreamRenderer renders first push immediately and preserves open thinking-block', () => {
    const target = document.getElementById('target');
    const renderer = window.createStreamRenderer(target);

    const first = window.formatThinkingResponse('Suy luận bước 1', '', 'Gemini 4 Hydrogen');
    renderer.push(first);
    expect(target.innerHTML).toContain('thinking-streaming');
    expect(target.innerHTML).toContain('tokens');

    const second = window.formatThinkingResponse(
      'Suy luận bước 1',
      'Xin chào',
      'Gemini 4 Hydrogen'
    );
    renderer.push(second);
    // Simulate user opening thinking block after rAF
    return new Promise(resolve => {
      setTimeout(() => {
        expect(target.innerHTML).toContain('thinking-block');
        expect(target.innerHTML).toContain('Xin chào');
        const details = target.querySelector('details.thinking-block');
        details.setAttribute('open', '');

        const third = window.formatThinkingResponse(
          'Suy luận bước 1',
          'Xin chào bạn!',
          'Gemini 4 Hydrogen'
        );
        renderer.push(third);
        setTimeout(() => {
          expect(target.querySelector('details.thinking-block')?.hasAttribute('open')).toBe(true);
          expect(target.innerHTML).toContain('Xin chào bạn!');
          resolve();
        }, 70);
      }, 70);
    });
  });

  it('createStreamRenderer falls back cleanly if marked is missing', () => {
    window.marked = undefined;
    const target = document.getElementById('target');
    const renderer = window.createStreamRenderer(target);
    renderer.push('Đang stream **test**');
    expect(target.innerHTML).toContain('Đang stream **test**');
  });
});
