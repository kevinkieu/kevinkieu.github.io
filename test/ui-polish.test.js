import { describe, it, expect, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadBrowserScript(relPath) {
  const code = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
  (0, eval)(code);
}

function resetRoot() {
  const root = document.documentElement;
  root.removeAttribute('data-accent');
  root.removeAttribute('style');
  root.setAttribute('data-theme', 'light');
}

beforeEach(() => {
  try {
    window.JarvisAccent?.setAccent?.('default');
  } catch (_) {}
  localStorage.clear();
  resetRoot();
  document.body.innerHTML = '';
  delete window.JarvisAccent;
  delete window.JarvisMessageGrouping;
  delete window.JarvisViewTransition;
  delete window.JarvisObservability;
  delete window.__jarvisAccentUiBound;
  vi.restoreAllMocks();
  loadBrowserScript('js/accent-color.js');
});

describe('Accent Color Picker (Wave 3A)', () => {
  it('normalize chấp nhận preset/màu hex, chuẩn hóa hex ngắn và fallback default', () => {
    const A = window.JarvisAccent;
    expect(A.normalize('cyan')).toBe('cyan');
    expect(A.normalize('VIOLET')).toBe('violet');
    expect(A.normalize('#abc')).toBe('#aabbcc');
    expect(A.normalize('123456')).toBe('#123456');
    expect(A.normalize('not-a-color')).toBe('default');
    expect(A.normalize(null)).toBe('default');
  });

  it('buildPalette tạo token cho light/dark/amoled/sepia và default trả null', () => {
    const A = window.JarvisAccent;
    expect(A.buildPalette('default', 'light')).toBeNull();
    for (const theme of ['light', 'dark', 'amoled', 'sepia']) {
      const p = A.buildPalette('emerald', theme);
      expect(p).toBeTruthy();
      expect(p.vars['--primary']).toMatch(/^#/);
      expect(p.vars['--brand-gradient']).toContain('linear-gradient');
      expect(p.vars['--primary-glow']).toContain('rgba(');
    }
    const light = A.buildPalette('emerald', 'light');
    const dark = A.buildPalette('emerald', 'dark');
    expect(light.vars['--primary']).not.toBe(dark.vars['--primary']);
  });

  it('setAccent lưu localStorage, ghi CSS variables lên root và đổi theo theme', () => {
    const A = window.JarvisAccent;
    const listener = vi.fn();
    window.addEventListener('jarvis:accent-changed', listener);
    A.setAccent('violet');
    expect(localStorage.getItem('jarvis_accent_color')).toBe('violet');
    expect(document.documentElement.getAttribute('data-accent')).toBe('violet');
    const lightPrimary = document.documentElement.style.getPropertyValue('--primary');
    expect(lightPrimary).toBe(A.buildPalette('violet', 'light').vars['--primary']);

    // Chuyển theme tối: accent phải áp palette tối tương ứng
    document.documentElement.setAttribute('data-theme', 'dark');
    window.dispatchEvent(new CustomEvent('theme-changed', { detail: { effectiveTheme: 'dark' } }));
    expect(document.documentElement.style.getPropertyValue('--primary')).toBe(
      A.buildPalette('violet', 'dark').vars['--primary']
    );
    expect(listener).toHaveBeenCalledWith(
      expect.objectContaining({ detail: expect.objectContaining({ accent: 'violet' }) })
    );

    // Màu tùy chỉnh và reset về mặc định
    A.setAccent('#123456');
    expect(localStorage.getItem('jarvis_accent_color')).toBe('#123456');
    expect(document.documentElement.getAttribute('data-accent')).toBe('custom');
    A.setAccent('default');
    expect(localStorage.getItem('jarvis_accent_color')).toBeNull();
    expect(document.documentElement.hasAttribute('data-accent')).toBe(false);
    expect(document.documentElement.style.getPropertyValue('--primary')).toBe('');
  });

  it('syncUI đánh dấu swatch đang chọn và cập nhật nhãn màu', () => {
    document.body.innerHTML = `
      <button data-accent-option="default" aria-pressed="true">Mặc định</button>
      <button data-accent-option="cyan" aria-pressed="false">Cyan</button>
      <input id="accent-custom-color" type="color" value="#2563eb" />
      <strong id="accent-current-label">Mặc định</strong>
    `;
    const A = window.JarvisAccent;
    A.setAccent('cyan');
    expect(document.querySelector('[data-accent-option="cyan"]').classList.contains('active')).toBe(
      true
    );
    expect(document.querySelector('[data-accent-option="cyan"]').getAttribute('aria-pressed')).toBe(
      'true'
    );
    expect(document.getElementById('accent-current-label').textContent).toBe('Cyan');
    expect(document.getElementById('accent-custom-color').value).toBe('#0891b2');
  });
});

describe('Message Grouping (Wave 3A)', () => {
  beforeEach(() => {
    loadBrowserScript('js/message-grouping.js');
  });

  it('positionFor tính first/middle/last/single theo role liền kề', () => {
    const G = window.JarvisMessageGrouping;
    expect(G.normalizeRole('user')).toBe('user');
    expect(G.normalizeRole('model')).toBe('model');
    expect(G.positionFor('', 'user', 'user')).toBe('first');
    expect(G.positionFor('user', 'user', 'user')).toBe('middle');
    expect(G.positionFor('user', 'user', 'model')).toBe('last');
    expect(G.positionFor('model', 'user', 'model')).toBe('single');
    expect(G.positionFor('', 'user', '')).toBe('single');
  });

  it('refreshAll gán class nhóm cho các container cùng role liên tiếp', () => {
    const G = window.JarvisMessageGrouping;
    const host = document.createElement('div');
    host.innerHTML = `
      <div class="message-container" data-role="user"><div class="user-message"></div></div>
      <div class="message-container" data-role="user"><div class="user-message"></div></div>
      <div class="message-container" data-role="model"><div class="bot-message"></div></div>
      <div class="message-container" data-role="model"><div class="bot-message"></div></div>
      <div class="message-container" data-role="user"><div class="user-message"></div></div>
    `;
    G.refreshAll(host);
    const boxes = host.querySelectorAll('.message-container');
    expect(boxes[0].className).toContain('msg-group-first');
    expect(boxes[1].className).toContain('msg-group-last');
    expect(boxes[2].className).toContain('msg-group-first');
    expect(boxes[3].className).toContain('msg-group-last');
    expect(boxes[4].className).toContain('msg-group-single');
    expect(boxes[0].classList.contains('msg-role-user')).toBe(true);
    expect(boxes[2].classList.contains('msg-role-model')).toBe(true);
  });

  it('chat-render giữ action row, fact-check badge và citation chips khi gom nhóm', async () => {
    loadBrowserScript('js/citations.js');
    loadBrowserScript('js/chat-render.js');
    window.marked = { parse: s => String(s || '') };
    document.body.innerHTML = '<div id="host"></div>';
    const host = document.getElementById('host');
    const citations = [{ kind: 'rag', title: 'Tài liệu', passage: 'Đoạn gốc', source: 'RAG' }];
    window.chatHistory = [
      { role: 'user', text: 'Câu 1' },
      { role: 'user', text: 'Câu 2' },
      {
        role: 'model',
        text: 'Trả lời [1]',
        citations,
        factCheck: {
          checkedAt: 1700000000000,
          verdicts: [
            {
              claim: 'Trả lời',
              verdict: 'supported',
              sources: [{ title: 'Nguồn', url: 'https://example.com' }],
            },
          ],
        },
      },
    ];
    await window.appendMsg('user', 'Câu 1', 0, true, host);
    await window.appendMsg('user', 'Câu 2', 1, true, host);
    await window.appendMsg('model', 'Trả lời [1]', 2, true, host);

    const boxes = host.querySelectorAll('.message-container');
    expect(boxes).toHaveLength(3);
    expect(boxes[0].classList.contains('msg-group-first')).toBe(true);
    expect(boxes[1].classList.contains('msg-group-last')).toBe(true);
    expect(boxes[2].classList.contains('msg-group-single')).toBe(true);
    expect(boxes[0].querySelector('.msg-actions')).toBeTruthy();
    expect(boxes[1].querySelector('.msg-actions')).toBeTruthy();
    expect(boxes[2].querySelector('.fact-check-panel')).toBeTruthy();
    expect(boxes[2].querySelector('.citation-chip')).toBeTruthy();
    expect(boxes[2].querySelector('.msg-actions')).toBeTruthy();
  });
});

describe('View Transitions helper (Wave 3A)', () => {
  it('dùng startViewTransition khi có API và fallback trực tiếp khi không hỗ trợ', () => {
    loadBrowserScript('js/view-transitions.js');
    const V = window.JarvisViewTransition;
    const original = document.startViewTransition;

    delete document.startViewTransition;
    let ran = false;
    V.run(() => {
      ran = true;
    });
    expect(ran).toBe(true);
    expect(V.supported()).toBe(false);

    const transition = vi.fn(update => {
      update();
      return { finished: Promise.resolve() };
    });
    document.startViewTransition = transition;
    let updated = 0;
    V.run(() => {
      updated++;
    });
    expect(transition).toHaveBeenCalledTimes(1);
    expect(updated).toBe(1);
    expect(V.supported()).toBe(true);

    // Giảm chuyển động: không gọi API, vẫn cập nhật bình thường
    const hadMatchMedia = typeof window.matchMedia === 'function';
    const oldMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn(() => ({ matches: true }));
    V.run(() => {
      updated++;
    });
    expect(transition).toHaveBeenCalledTimes(1);
    expect(updated).toBe(2);
    if (hadMatchMedia) window.matchMedia = oldMatchMedia;
    else delete window.matchMedia;

    // Mobile/cảm ứng: giữ quyết định tắt cross-fade toàn document
    const oldInnerWidth = window.innerWidth;
    Object.defineProperty(window, 'innerWidth', { value: 390, configurable: true });
    V.run(() => {
      updated++;
    });
    expect(transition).toHaveBeenCalledTimes(1);
    expect(updated).toBe(3);
    Object.defineProperty(window, 'innerWidth', { value: oldInnerWidth, configurable: true });

    if (original) document.startViewTransition = original;
    else delete document.startViewTransition;
  });

  it('update lỗi bên trong transition không làm văng lỗi ra ngoài', () => {
    loadBrowserScript('js/view-transitions.js');
    document.startViewTransition = update => {
      try {
        update();
      } catch (_) {}
      return {};
    };
    expect(() =>
      window.JarvisViewTransition.run(() => {
        throw new Error('boom');
      })
    ).not.toThrow();
  });

  it('transition bị skip (ready/finished reject) không tạo pageerror và vẫn áp thay đổi một lần', async () => {
    loadBrowserScript('js/view-transitions.js');
    const original = document.startViewTransition;
    document.startViewTransition = () => {
      const err = () => new Error('Transition was skipped. New ViewTransition started');
      return { ready: Promise.reject(err()), finished: Promise.reject(err()) };
    };
    let applied = 0;
    const vt = window.JarvisViewTransition.run(() => {
      applied++;
    });
    expect(vt).toBeTruthy();
    await vt.finished.catch(() => {});
    await Promise.resolve();
    expect(applied).toBe(1);
    if (original) document.startViewTransition = original;
    else delete document.startViewTransition;
  });
});
