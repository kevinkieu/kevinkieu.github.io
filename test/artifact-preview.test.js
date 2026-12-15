import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

beforeAll(() => {
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/chat-render.js'), 'utf8');
  (0, eval)(code);
});

beforeEach(() => {
  window.chatHistory = [];
  delete window.JarvisUI;
});

describe('artifact preview helpers (Wave 2A)', () => {
  it('trích code HTML từ fenced block', () => {
    const md = 'Đây là trang:\n```html\n<h1>Xin chào</h1>\n```\nHết.';
    expect(window.extractArtifactFromMarkdown(md)).toEqual({
      html: '<h1>Xin chào</h1>',
      lang: 'html',
    });
  });

  it('trích SVG (kể cả có XML declaration) và nhận markup không gắn language', () => {
    const svgMd =
      '```\n<?xml version="1.0"?>\n<svg xmlns="http://www.w3.org/2000/svg"><circle r="4"/></svg>\n```';
    const out = window.extractArtifactFromMarkdown(svgMd);
    expect(out.html).toContain('<svg');
    expect(out.lang).toBe('');
    expect(window.isPreviewableArtifact('svg', '<svg/>')).toBe(true);
  });

  it('bỏ qua code block không phải markup và chọn block HTML đầu tiên', () => {
    const md =
      '```js\nconst x = 1;\n```\n```css\nbody { color: red; }\n```\n```html\n<p>OK</p>\n```';
    expect(window.extractArtifactFromMarkdown(md)).toEqual({ html: '<p>OK</p>', lang: 'html' });
    expect(window.extractArtifactFromMarkdown('```python\nprint(1)\n```')).toBeNull();
  });

  it('previewMsg mở tab preview qua JarvisUI và phát event artifact', () => {
    window.JarvisUI = {
      setPanelTab: vi.fn(),
      setRightPanelOpen: vi.fn(),
    };
    const listener = vi.fn();
    window.addEventListener('jarvis:artifact-open', listener);
    window.chatHistory = [{ role: 'model', text: '```html\n<div id="a">hi</div>\n```' }];

    window.previewMsg(0);
    expect(window.JarvisUI.setPanelTab).toHaveBeenCalledWith('preview');
    expect(window.JarvisUI.setRightPanelOpen).toHaveBeenCalledWith(true);
    expect(listener).toHaveBeenCalled();
    const detail = listener.mock.calls[0][0].detail;
    expect(detail.html).toContain('<div id="a">hi</div>');
  });
});
