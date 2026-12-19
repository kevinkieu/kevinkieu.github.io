/* ==========================================================================
   Jarvis AI - DOMPurify HTML sanitizer (js/sanitize.js)

   DOMPurify is vendored locally at assets/vendor/dompurify.min.js and loaded
   on demand by module-loader.js. This module is loaded immediately after it.
   There is deliberately no hand-written HTML parser/sanitizer fallback.

   API:
     window.sanitizeHtml(html) -> sanitized HTML string
     window.sanitizeInto(el, html) -> assign sanitized HTML
   ========================================================================== */
(function () {
  'use strict';

  // Match the original app allowlist used by Markdown, code/highlight, tables,
  // thinking details, image/link previews, and copy-code controls. KaTeX runs
  // after Markdown sanitization, so its generated MathML/SVG never enters here.
  const ALLOWED_TAGS = [
    'a',
    'abbr',
    'b',
    'blockquote',
    'br',
    'button',
    'caption',
    'cite',
    'code',
    'dd',
    'del',
    'details',
    'dfn',
    'div',
    'dl',
    'dt',
    'em',
    'figcaption',
    'figure',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'hr',
    'i',
    'img',
    'ins',
    'kbd',
    'li',
    'mark',
    'ol',
    'p',
    'pre',
    'q',
    's',
    'samp',
    'small',
    'span',
    'strong',
    'sub',
    'summary',
    'sup',
    'table',
    'tbody',
    'td',
    'tfoot',
    'th',
    'thead',
    'time',
    'tr',
    'u',
    'ul',
    'var',
  ];
  const GLOBAL_ATTRS = [
    'class',
    'id',
    'title',
    'lang',
    'dir',
    'role',
    'aria-label',
    'aria-hidden',
    'data-code',
    'data-lang',
    'data-raw-id',
  ];
  const TAG_ATTRS = {
    a: ['href', 'target', 'rel', 'name'],
    img: ['src', 'alt', 'width', 'height', 'loading', 'decoding'],
    td: ['colspan', 'rowspan', 'align'],
    th: ['colspan', 'rowspan', 'scope', 'align'],
    ol: ['start', 'type'],
    li: ['value'],
    details: ['open'],
    button: ['type', 'disabled'],
    time: ['datetime'],
    table: ['summary'],
  };
  const ALLOWED_ATTRS = [...new Set(GLOBAL_ATTRS.concat(...Object.values(TAG_ATTRS)))];
  const FORBID_TAGS = [
    'svg',
    'math',
    'style',
    'iframe',
    'object',
    'embed',
    'link',
    'meta',
    'base',
    'form',
    'input',
    'textarea',
    'select',
    'option',
    'noscript',
    'template',
    'audio',
    'video',
    'source',
    'track',
    'applet',
    'frame',
    'frameset',
    'canvas',
    'portal',
  ];
  const CONFIG = {
    ALLOWED_TAGS,
    ALLOWED_ATTR: ALLOWED_ATTRS,
    FORBID_TAGS,
    FORBID_CONTENTS: [
      'script',
      'style',
      'iframe',
      'object',
      'embed',
      'link',
      'meta',
      'base',
      'form',
      'input',
      'textarea',
      'select',
      'option',
      'noscript',
      'template',
      'svg',
      'math',
      'audio',
      'video',
      'source',
      'track',
      'applet',
      'frame',
      'frameset',
      'canvas',
      'portal',
    ],
    FORBID_ATTR: ['style', 'srcdoc', 'formaction', 'srcset'],
    // DOMPurify only honors the explicit data-* allowlist when data attributes are enabled;
    // the hook below still rejects every data attribute except Jarvis's three known controls.
    ALLOW_DATA_ATTR: true,
    ALLOW_ARIA_ATTR: false,
    KEEP_CONTENT: true,
    RETURN_TRUSTED_TYPE: false,
    // Keep only the app's historical URL schemes/relative URLs, plus safe raster
    // base64 images. The hook below additionally checks the element/attribute pair.
    // Keep DOMPurify's safe non-scheme branch for ordinary values such as
    // width="320", scope="col", and class names; custom protocol handling is
    // stricter and is enforced by isSafeUrl() for href/src in the hook.
    ALLOWED_URI_REGEXP:
      /^(?:(?:https?:|mailto:|tel:|#|\/|\.\/|\.\.\/)[\s\S]*|data:image\/(?:png|jpe?g|gif|webp);base64,[a-z0-9+/=\s]+|[^a-z]|[a-z+.-]+(?:[^a-z+.-:]|$))/i,
  };
  const SAFE_URL = /^(?:https?:|mailto:|tel:|#|\/|\.\/|\.\.\/)/i;
  const SAFE_RASTER_DATA = /^data:image\/(?:png|jpe?g|gif|webp);base64,[a-z0-9+/=\s]+$/i;

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(
      /[&<>"']/g,
      char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
    );
  }

  function isSafeUrl(value, tag) {
    // Remove controls/zero-width characters before checking to reject obfuscated schemes.
    const cleaned = String(value == null ? '' : value)
      .trim()
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u001f\u007f\u200b-\u200f]/g, '');
    if (!cleaned) return false;
    if (SAFE_RASTER_DATA.test(cleaned)) return tag === 'img';
    if (/^data:/i.test(cleaned)) return false;
    return SAFE_URL.test(cleaned);
  }

  const createDOMPurify = window.DOMPurify;
  if (typeof createDOMPurify !== 'function') {
    // The loader guarantees DOMPurify is injected first. Keep an explicit
    // fail-closed API in case a caller violates that contract.
    window.sanitizeHtml = escapeHtml;
    window.sanitizeInto = function (element, html) {
      if (!element) return '';
      const clean = escapeHtml(html);
      element.textContent = String(html == null ? '' : html);
      return clean;
    };
    window.__jarvisSanitizerReady = false;
    return;
  }

  const purify = createDOMPurify(window);
  purify.addHook('uponSanitizeAttribute', (node, data) => {
    const tag = String((node && node.nodeName) || '').toLowerCase();
    const name = String(data.attrName || '').toLowerCase();
    const allowedForTag = GLOBAL_ATTRS.includes(name) || (TAG_ATTRS[tag] || []).includes(name);
    if (!allowedForTag) {
      data.keepAttr = false;
      return;
    }
    // Make the explicit app allowlist authoritative even for attributes which
    // DOMPurify does not keep in its default attribute set (e.g. width/data-code).
    data.keepAttr = true;
    if ((name === 'href' || name === 'src') && !isSafeUrl(data.attrValue, tag)) {
      data.keepAttr = false;
    }
  });
  purify.addHook('afterSanitizeAttributes', node => {
    if (!node || String(node.nodeName || '').toLowerCase() !== 'a') return;
    const href = node.getAttribute('href');
    if (!href) return;
    if (/^https?:/i.test(href.trim())) {
      node.setAttribute('target', '_blank');
      node.setAttribute('rel', 'noopener noreferrer nofollow');
    } else {
      node.removeAttribute('target');
    }
  });

  function sanitizeHtml(html) {
    const input = String(html == null ? '' : html);
    if (!input) return '';
    try {
      return purify.sanitize(input, CONFIG) || '';
    } catch (error) {
      console.warn('[Sanitizer] DOMPurify failed closed:', error);
      return '';
    }
  }

  function sanitizeInto(element, html) {
    if (!element) return '';
    const clean = sanitizeHtml(html);
    element.innerHTML = clean;
    return clean;
  }

  window.sanitizeHtml = sanitizeHtml;
  window.sanitizeInto = sanitizeInto;
  window.__jarvisSanitizerReady = true;
})();
