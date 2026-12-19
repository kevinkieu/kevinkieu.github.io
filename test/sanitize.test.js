import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const ROOT = process.cwd();
const DOMPURIFY = path.join(ROOT, 'assets/vendor/dompurify.min.js');
const SANITIZER = path.join(ROOT, 'js/sanitize.js');
let dom;
let win;
let originalDOMParser;

beforeAll(() => {
  originalDOMParser = global.DOMParser;
  dom = new JSDOM('<!doctype html><html><body></body></html>', {
    url: 'https://jarvis.test/',
    pretendToBeVisual: true,
    runScripts: 'dangerously',
  });
  win = dom.window;
  global.DOMParser = win.DOMParser;
  for (const file of [DOMPURIFY, SANITIZER]) {
    const script = win.document.createElement('script');
    script.textContent = fs.readFileSync(file, 'utf8');
    win.document.head.appendChild(script);
  }
  expect(typeof win.sanitizeHtml).toBe('function');
  expect(win.__jarvisSanitizerReady).toBe(true);
});

afterAll(() => {
  global.DOMParser = originalDOMParser;
  dom?.window.close();
});

describe('DOMPurify wrapper (js/sanitize.js)', () => {
  it('removes scripts and their contents', () => {
    const out = win.sanitizeHtml('<p>ok</p><script>alert(1)</script>');
    expect(out).toBe('<p>ok</p>');
    expect(out).not.toContain('alert');
  });

  it('removes event handlers and executable embedded elements', () => {
    const out = win.sanitizeHtml(
      '<img src="x" onerror="alert(1)"><iframe src="evil"></iframe>' +
        '<object data="x">object payload</object><form action="javascript:alert(1)">' +
        '<input onfocus="alert(1)"></form>'
    );
    for (const blocked of [
      'onerror',
      'onfocus',
      'iframe',
      'object',
      'form',
      'input',
      'javascript:',
      'payload',
    ]) {
      expect(out).not.toContain(blocked);
    }
  });

  it('rejects javascript and control-character-obfuscated URLs while preserving safe links', () => {
    const out = win.sanitizeHtml(
      '<a href="javascript:alert(1)">bad</a>' +
        '<a href="java\tscript:alert(1)">obfuscated</a>' +
        '<a href="https://example.test/path">https</a>' +
        '<a href="mailto:hello@example.test">mail</a>' +
        '<a href="/relative/path">relative</a>'
    );
    expect(out).not.toContain('javascript:');
    expect(out).not.toContain('alert(1)');
    expect(out).toContain('href="https://example.test/path"');
    expect(out).toContain('target="_blank"');
    expect(out).toContain('rel="noopener noreferrer nofollow"');
    expect(out).toContain('href="mailto:hello@example.test"');
    expect(out).toContain('href="/relative/path"');
    expect(out).not.toContain('target="_blank" rel="noopener noreferrer nofollow">mail');
  });

  it('allows only base64 raster data images, not HTML or SVG data URLs', () => {
    const out = win.sanitizeHtml(
      '<img src="data:text/html;base64,PHNjcmlwdD4=">' +
        '<img src="data:image/svg+xml;base64,PHN2Zz4=">' +
        '<img src="data:image/png;base64,iVBORw0KGgo=" alt="pixel">'
    );
    expect(out).not.toContain('data:text/html');
    expect(out).not.toContain('data:image/svg');
    expect(out).toContain('src="data:image/png;base64,iVBORw0KGgo="');
    expect(out).toContain('alt="pixel"');
  });

  it('removes SVG/MathML trees and their active descendants', () => {
    const out = win.sanitizeHtml(
      '<svg onload="alert(1)"><script>svg payload</script><foreignObject><img src=x onerror=alert(2)></foreignObject></svg>' +
        '<math><mtext><img src=x onerror=alert(3)>math payload</mtext></math>'
    );
    for (const blocked of ['<svg', '<math', 'onload', 'onerror', 'alert(', 'payload']) {
      expect(out).not.toContain(blocked);
    }
  });

  it('removes style elements and every inline style attribute', () => {
    const out = win.sanitizeHtml(
      '<style>@import url(https://evil.test/x);body{background:url(javascript:alert(1))}</style>' +
        '<div style="color:red">safe-looking</div>' +
        '<div style="background:url(javascript:alert(2));width:expression(alert(3))">unsafe</div>'
    );
    expect(out).not.toContain('<style');
    expect(out).not.toContain('style=');
    expect(out).not.toContain('@import');
    expect(out).not.toContain('url(');
    expect(out).not.toContain('expression(');
    expect(out).not.toContain('alert(');
    expect(out).toContain('<div>safe-looking</div>');
    expect(out).toContain('<div>unsafe</div>');
  });

  it('preserves legitimate Markdown headings, tables, code, and details', () => {
    const html =
      '<h2>Heading</h2><table><thead><tr><th scope="col">A</th><th>B</th></tr></thead>' +
      '<tbody><tr><td colspan="2">cell</td></tr></tbody></table>' +
      '<pre><code class="language-js hljs">const x = 1 &lt; 2;</code></pre>' +
      '<details class="thinking-block" open><summary>Reasoning</summary>' +
      '<div class="thinking-content">safe text</div></details>';
    const out = win.sanitizeHtml(html);
    expect(out).toContain('<h2>Heading</h2>');
    expect(out).toContain('<table>');
    expect(out).toContain('scope="col"');
    expect(out).toContain('colspan="2"');
    expect(out).toContain('class="language-js hljs"');
    expect(out).toContain('&lt;');
    expect(out).toContain('<details class="thinking-block" open="">');
    expect(out).toContain('<summary>Reasoning</summary>');
  });

  it('preserves worker copy controls and highlight classes without allowing event attrs', () => {
    const out = win.sanitizeHtml(
      '<button class="code-copy-btn" data-code="a&amp;b" onclick="alert(1)">Copy</button>' +
        '<pre class="code-block-wrapper"><code class="language-js hljs">x</code></pre>'
    );
    expect(out).toContain('data-code="a&amp;b"');
    expect(out).toContain('class="code-copy-btn"');
    expect(out).toContain('class="language-js hljs"');
    expect(out).not.toContain('onclick');
    expect(out).not.toContain('alert(');
  });

  it('preserves safe image and link attributes and adds safe external-link rel values', () => {
    const out = win.sanitizeHtml(
      '<img src="https://example.test/image.png" alt="preview" width="320" loading="lazy">' +
        '<a href="https://example.test" target="_self" rel="opener">external</a>'
    );
    expect(out).toContain('src="https://example.test/image.png"');
    expect(out).toContain('alt="preview"');
    expect(out).toContain('width="320"');
    expect(out).toContain('loading="lazy"');
    expect(out).toContain('target="_blank"');
    expect(out).toContain('rel="noopener noreferrer nofollow"');
  });

  it('unwraps unknown harmless tags but drops their forbidden contents', () => {
    expect(win.sanitizeHtml('<marquee>hello</marquee>')).toBe('hello');
    expect(win.sanitizeHtml('<template><script>hidden</script></template>')).toBe('');
    const noscript = win.sanitizeHtml('<noscript><img src=x onerror=alert(1)>fallback</noscript>');
    // HTML parsers may expose noscript fallback children before DOMPurify sees the
    // tree; they remain inert, and all event handlers/forbidden wrapper markup go.
    expect(noscript).not.toContain('<noscript');
    expect(noscript).not.toContain('onerror');
    expect(noscript).not.toContain('alert(');
    expect(noscript).toContain('fallback');
  });

  it('returns empty for empty input and sanitizeInto only inserts sanitized HTML', () => {
    expect(win.sanitizeHtml('')).toBe('');
    expect(win.sanitizeHtml(null)).toBe('');
    const element = win.document.createElement('div');
    const clean = win.sanitizeInto(element, '<img src=x onerror=alert(1)><b>ok</b>');
    expect(clean).toBe('<img><b>ok</b>');
    expect(element.innerHTML).toBe(clean);
  });

  it('fails closed to escaped text when the vendor is unavailable', () => {
    const isolated = new JSDOM('<!doctype html><html><body></body></html>', {
      url: 'https://jarvis.test/',
      runScripts: 'dangerously',
    });
    const script = isolated.window.document.createElement('script');
    script.textContent = fs.readFileSync(SANITIZER, 'utf8');
    isolated.window.document.head.appendChild(script);
    expect(isolated.window.__jarvisSanitizerReady).toBe(false);
    expect(isolated.window.sanitizeHtml('<img onerror="x">')).toBe(
      '&lt;img onerror=&quot;x&quot;&gt;'
    );
    const target = isolated.window.document.createElement('div');
    isolated.window.sanitizeInto(target, '<img onerror="x">');
    expect(target.textContent).toBe('<img onerror="x">');
    expect(target.querySelector('img')).toBeNull();
    isolated.window.close();
  });
});
