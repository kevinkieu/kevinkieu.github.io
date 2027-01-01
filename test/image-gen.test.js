// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import fs from 'fs';
import path from 'path';

const imageGenSrc = fs.readFileSync(path.resolve('js/image-gen.js'), 'utf8');
const imageGenCss = fs.readFileSync(path.resolve('css/image-gen.css'), 'utf8');
const chatRenderSrc = fs.readFileSync(path.resolve('js/chat-render.js'), 'utf8');
const PNG_BYTES = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x01, 0x02]);
const JPEG_BYTES = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46]);
const WEBP_BYTES = new Uint8Array([
  0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50, 0x56, 0x50, 0x38,
]);
// Real content-aware FileReader (test/setup.js mocks FileReader with fixed "test" bytes).
class BytesFileReader {
  constructor() {
    this.onload = null;
    this.onerror = null;
    this.result = null;
  }
  readAsDataURL(blob) {
    Promise.resolve(blob.arrayBuffer())
      .then(ab => {
        this.result = `data:${blob.type || ''};base64,${Buffer.from(new Uint8Array(ab)).toString('base64')}`;
        this.onload?.({ target: this });
      })
      .catch(err => this.onerror?.(err));
  }
}
class MockImage {
  constructor() {
    this.width = 512;
    this.height = 512;
    this.naturalWidth = 512;
    this.naturalHeight = 512;
  }
  set src(v) {
    this._src = v;
    setTimeout(() => this.onload && this.onload(), 0);
  }
  get src() {
    return this._src;
  }
}

function loadImageGen() {
  // Ensure a clean window state

  new Function(imageGenSrc)();
}

describe('image-gen.js (SenseNova lazy module)', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '';
    window.sensenovaKeys = [];
    window.sensenovaKeyIndex = 0;
    window.sessions = [{ id: 's1', name: 'Test', his: [] }];
    window.activeId = 's1';
    window.chatHistory = [];
    window.showToast = vi.fn();
    window.saveToDB = vi.fn();
    window.reRenderHistory = vi.fn();
    localStorage.setItem('jarvis_sensenova_keys_1', 'sk-test-1');
    vi.stubGlobal('FileReader', BytesFileReader);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('exposes public API and aspect choices including 2K sizes', () => {
    loadImageGen();
    expect(typeof window.openImageGen).toBe('function');
    expect(typeof window.runImageCommand).toBe('function');
    expect(typeof window.viewChatImage).toBe('function');
    expect(typeof window.downloadChatImage).toBe('function');
    const aspects = window.__jarvisImageGen.ASPECTS.map(a => a.id);
    expect(aspects).toEqual(['1:1', '9:16', '16:9', '1:1-2k', '9:16-2k', '16:9-2k']);
    const byId = Object.fromEntries(window.__jarvisImageGen.ASPECTS.map(a => [a.id, a.size]));
    expect(byId['9:16-2k']).toBe('1536x2720');
    expect(byId['16:9-2k']).toBe('2720x1536');
    expect(byId['1:1-2k']).toBe('2048x2048');
  });

  it('calls SenseNova OpenAI-compatible endpoint with size, watermark=false and Bearer key', async () => {
    loadImageGen();
    const fetchMock = vi.fn(async (url, init) => {
      expect(url).toBe('https://concac.cc.cd/sensenova/v1/images/generations');
      expect(init.method).toBe('POST');
      expect(init.headers.Authorization).toBe('Bearer sk-test-1');
      const body = JSON.parse(init.body);
      expect(body.model).toBe('sensenova-u1.6-lite');
      expect(body.size).toBe('576x1024');
      expect(body.n).toBe(1);
      expect(body.watermark).toBe(false);
      expect(body.images).toBeUndefined();
      return new Response(
        JSON.stringify({ data: [{ b64_json: 'aGVsbG8=' }], output_format: 'png' }),
        { status: 200 }
      );
    });
    vi.stubGlobal('fetch', fetchMock);
    const res = await window.__jarvisImageGen.requestImage('a cat', '9:16');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(res.dataUrl).toBe('data:image/png;base64,aGVsbG8=');
    expect(res.aspect.id).toBe('9:16');
  });

  it('supports 2K sizes on generations endpoint', async () => {
    loadImageGen();
    const sizes = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url, init) => {
        sizes.push(JSON.parse(init.body).size);
        return new Response(
          JSON.stringify({ data: [{ b64_json: 'aGVsbG8=' }], output_format: 'png' }),
          { status: 200 }
        );
      })
    );
    await window.__jarvisImageGen.requestImage('tall', '9:16-2k');
    await window.__jarvisImageGen.requestImage('wide', '16:9-2k');
    await window.__jarvisImageGen.requestImage('square', '1:1-2k');
    expect(sizes).toEqual(['1536x2720', '2720x1536', '2048x2048']);
  });

  it('sends reference images via /images/edits with verified images[].image_url format', async () => {
    loadImageGen();
    const fetchMock = vi.fn(async (url, init) => {
      expect(url).toBe('https://concac.cc.cd/sensenova/v1/images/edits');
      expect(init.headers.Authorization).toBe('Bearer sk-test-1');
      const body = JSON.parse(init.body);
      expect(body.model).toBe('sensenova-u1.6-lite');
      expect(body.prompt).toBe('add a hat');
      expect(body.size).toBe('1536x2720');
      expect(body.n).toBe(1);
      expect(body.watermark).toBe(false);
      expect(body.prompt_extend).toBe(true);
      expect(body.response_format).toBe('b64_json');
      expect(body.images).toEqual([
        { image_url: 'data:image/png;base64,QUFB' },
        { image_url: 'data:image/jpeg;base64,QkJC' },
      ]);
      return new Response(
        JSON.stringify({ data: [{ b64_json: 'aGVsbG8=' }], output_format: 'png' }),
        { status: 200 }
      );
    });
    vi.stubGlobal('fetch', fetchMock);
    const res = await window.__jarvisImageGen.requestImage('add a hat', '9:16-2k', [
      { dataUrl: 'data:image/png;base64,QUFB', name: 'a.png' },
      { dataUrl: 'data:image/jpeg;base64,QkJC', name: 'b.jpg' },
    ]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(res.referenceImages).toHaveLength(2);
  });

  it('compresses reference images to max 1024px JPEG q0.85 before sending', async () => {
    loadImageGen();
    class BigImage {
      constructor() {
        this.width = 3000;
        this.height = 2000;
        this.naturalWidth = 3000;
        this.naturalHeight = 2000;
      }
      set src(v) {
        this._src = v;
        setTimeout(() => this.onload && this.onload(), 0);
      }
      get src() {
        return this._src;
      }
    }
    vi.stubGlobal('Image', BigImage);
    const ctx = { fillStyle: '', fillRect: vi.fn(), drawImage: vi.fn() };
    const canvasCalls = [];
    const origCreate = document.createElement.bind(document);
    vi.spyOn(document, 'createElement').mockImplementation(tag => {
      if (String(tag).toLowerCase() === 'canvas') {
        return {
          width: 0,
          height: 0,
          getContext: () => ctx,
          toDataURL(mime, quality) {
            canvasCalls.push({ mime, quality, width: this.width, height: this.height });
            return `data:image/jpeg;base64,${Buffer.from('JPEGDATA').toString('base64')}`;
          },
        };
      }
      return origCreate(tag);
    });
    let sentRef = null;
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url, init) => {
        expect(url).toBe('https://concac.cc.cd/sensenova/v1/images/edits');
        const body = JSON.parse(init.body);
        sentRef = body.images[0].image_url;
        return new Response(
          JSON.stringify({ data: [{ b64_json: 'aGVsbG8=' }], output_format: 'png' }),
          { status: 200 }
        );
      })
    );
    const res = await window.__jarvisImageGen.requestImage('edit', '9:16-2k', [
      { dataUrl: 'data:image/png;base64,QUFB', name: 'big.png' },
    ]);
    expect(canvasCalls).toHaveLength(1);
    expect(canvasCalls[0]).toEqual({ mime: 'image/jpeg', quality: 0.85, width: 1024, height: 683 });
    expect(sentRef).toMatch(/^data:image\/jpeg;base64,/);
    expect(res.referenceImages[0].type).toBe('image/jpeg');
    expect(res.referenceImages[0].width).toBe(1024);
    expect(res.referenceImages[0].height).toBe(683);
  });

  it('times out generation after 240 seconds', async () => {
    loadImageGen();
    vi.useFakeTimers();
    try {
      vi.stubGlobal(
        'fetch',
        vi.fn(
          (_url, init) =>
            new Promise((_resolve, reject) => {
              init.signal.addEventListener('abort', () =>
                reject(Object.assign(new Error('aborted'), { name: 'AbortError' }))
              );
            })
        )
      );
      const p = window.__jarvisImageGen.requestImage('slow', '1:1');
      const assertion = expect(p).rejects.toThrow(/240 giây/);
      await vi.advanceTimersByTimeAsync(0);
      await vi.advanceTimersByTimeAsync(240000);
      await assertion;
    } finally {
      vi.useRealTimers();
    }
  });

  it('shows elapsed seconds while generating', async () => {
    loadImageGen();
    vi.useFakeTimers();
    let resolveFetch;
    try {
      vi.stubGlobal(
        'fetch',
        vi.fn(
          () =>
            new Promise(resolve => {
              resolveFetch = resolve;
            })
        )
      );
      const p = window.startImageGeneration('slow cat', '1:1');
      await vi.advanceTimersByTimeAsync(3000);
      expect(document.getElementById('image-gen-status').textContent).toContain('3 giây');
      expect(document.querySelector('.image-gen-result-loading').textContent).toContain('3 giây');
      resolveFetch(
        new Response(JSON.stringify({ data: [{ b64_json: 'aGVsbG8=' }], output_format: 'png' }), {
          status: 200,
        })
      );
      await p;
      expect(document.getElementById('image-gen-status').textContent).toBe('');
    } finally {
      vi.useRealTimers();
    }
  });

  it('detects real image format from magic bytes regardless of file name/type', async () => {
    loadImageGen();
    expect(window.__jarvisImageGen.detectImageMime(PNG_BYTES)).toBe('image/png');
    expect(window.__jarvisImageGen.detectImageMime(JPEG_BYTES)).toBe('image/jpeg');
    expect(window.__jarvisImageGen.detectImageMime(WEBP_BYTES)).toBe('image/webp');
    expect(window.__jarvisImageGen.detectImageMime(new Uint8Array([1, 2, 3, 4]))).toBe('');

    vi.stubGlobal('Image', MockImage);
    window.openImageGen();
    // .jpg extension + image/jpeg File.type, but actual bytes are PNG.
    const mismatched = new File([PNG_BYTES], 'photo.jpg', { type: 'image/jpeg' });
    // .png extension + image/png File.type, but actual bytes are JPEG.
    const reverse = new File([JPEG_BYTES], 'photo.png', { type: 'image/png' });
    const added = await window.__jarvisImageGen.addReferenceFiles([mismatched, reverse]);
    expect(added).toBe(2);
    const refs = window.__jarvisImageGen.getReferences();
    expect(refs[0].type).toBe('image/png');
    expect(refs[0].dataUrl.startsWith('data:image/png;base64,')).toBe(true);
    expect(refs[1].type).toBe('image/jpeg');
    expect(refs[1].dataUrl.startsWith('data:image/jpeg;base64,')).toBe(true);

    const fetchMock = vi.fn(async (url, init) => {
      expect(url).toBe('https://concac.cc.cd/sensenova/v1/images/edits');
      const body = JSON.parse(init.body);
      expect(body.images[0].image_url).toMatch(/^data:image\/png;base64,/);
      expect(body.images[1].image_url).toMatch(/^data:image\/jpeg;base64,/);
      return new Response(
        JSON.stringify({ data: [{ b64_json: 'aGVsbG8=' }], output_format: 'png' }),
        { status: 200 }
      );
    });
    vi.stubGlobal('fetch', fetchMock);
    await window.startImageGeneration('retype', '1:1');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('rejects files whose bytes are not a supported image even if name/type look valid', async () => {
    vi.stubGlobal('Image', MockImage);
    loadImageGen();
    window.openImageGen();
    const fake = new File([new Uint8Array([1, 2, 3, 4])], 'fake.png', { type: 'image/png' });
    const added = await window.__jarvisImageGen.addReferenceFiles([fake]);
    expect(added).toBe(0);
    expect(window.__jarvisImageGen.getReferences()).toHaveLength(0);
    expect(window.showToast).toHaveBeenCalledWith(expect.stringContaining('fake.png'), 'danger');
  });

  it('previews selected reference images and removes them', async () => {
    vi.stubGlobal('Image', MockImage);
    loadImageGen();
    window.openImageGen();
    const file = new File([PNG_BYTES], 'ref.png', { type: 'image/png' });
    const added = await window.__jarvisImageGen.addReferenceFiles([file]);
    expect(added).toBe(1);
    const refsEl = document.getElementById('image-gen-refs');
    expect(refsEl.querySelectorAll('.image-gen-ref-item')).toHaveLength(1);
    expect(refsEl.querySelector('.image-gen-ref-remove')).toBeTruthy();
    expect(window.__jarvisImageGen.getReferences()).toHaveLength(1);
    refsEl.querySelector('.image-gen-ref-remove').click();
    expect(refsEl.querySelectorAll('.image-gen-ref-item')).toHaveLength(0);
    expect(window.__jarvisImageGen.getReferences()).toHaveLength(0);
  });

  it('saves reference images in chat history on successful generation', async () => {
    vi.stubGlobal('Image', MockImage);
    loadImageGen();
    window.openImageGen();
    const file = new File([PNG_BYTES], 'ref.png', { type: 'image/png' });
    await window.__jarvisImageGen.addReferenceFiles([file]);
    const fetchMock = vi.fn(async (url, init) => {
      expect(url).toBe('https://concac.cc.cd/sensenova/v1/images/edits');
      const body = JSON.parse(init.body);
      expect(body.images).toHaveLength(1);
      expect(body.images[0].image_url).toContain('data:image/png;base64,');
      return new Response(
        JSON.stringify({ data: [{ b64_json: 'aGVsbG8=' }], output_format: 'png' }),
        { status: 200 }
      );
    });
    vi.stubGlobal('fetch', fetchMock);
    await window.startImageGeneration('cat with reference', '1:1');
    expect(window.chatHistory).toHaveLength(2);
    expect(window.chatHistory[1].image.referenceImages).toHaveLength(1);
    expect(window.chatHistory[1].image.referenceImages[0].name).toBe('ref.png');
    expect(window.chatHistory[1].image.referenceImages[0].dataUrl).toContain(
      'data:image/png;base64,'
    );
    expect(window.saveToDB).toHaveBeenCalled();
  });

  it('records error toast and failed history message on API error', async () => {
    loadImageGen();
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () => new Response(JSON.stringify({ error: { message: 'bad key' } }), { status: 401 })
      )
    );
    await window.startImageGeneration('test prompt', '1:1');
    expect(window.showToast).toHaveBeenCalledWith(
      expect.stringContaining('Lỗi tạo ảnh SenseNova'),
      'danger'
    );
    expect(window.chatHistory.length).toBe(2);
    expect(window.chatHistory[0].text).toContain('/image test prompt');
    expect(window.chatHistory[1].imageError).toBeTruthy();
    expect(window.saveToDB).toHaveBeenCalled();
  });

  it('shows generated image and saves it to session history', async () => {
    loadImageGen();
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response(JSON.stringify({ data: [{ b64_json: 'aGVsbG8=' }], output_format: 'png' }), {
            status: 200,
          })
      )
    );
    await window.startImageGeneration('city sunset', '16:9');
    expect(window.chatHistory.length).toBe(2);
    expect(window.chatHistory[1].image.dataUrl).toContain('data:image/png;base64,');
    expect(window.chatHistory[1].image.aspect).toBe('16:9');
    expect(window.chatHistory[1].imagePending).toBe(false);
  });

  it('renders generated image and reference thumbnails in chat history', async () => {
    document.body.innerHTML = '<div id="chat"></div>';
    window.DOM = { chat: document.getElementById('chat') };
    new Function(chatRenderSrc)();
    window.chatHistory = [
      {
        role: 'model',
        text: '🖼️ Ảnh đã tạo',
        time: '12:00',
        image: {
          dataUrl: 'data:image/png;base64,aGVsbG8=',
          prompt: 'cat',
          aspect: '1:1',
          referenceImages: [
            { dataUrl: 'data:image/png;base64,QUFB', name: 'ref-a.png' },
            { dataUrl: 'data:image/jpeg;base64,QkJC', name: 'ref-b.jpg' },
          ],
        },
      },
    ];
    await window.appendMsg('model', '🖼️ Ảnh đã tạo', 0);
    const chat = document.getElementById('chat');
    expect(chat.querySelector('.chat-gen-image')).toBeTruthy();
    const thumbs = chat.querySelectorAll('.chat-gen-ref-thumb');
    expect(thumbs).toHaveLength(2);
    expect(thumbs[0].getAttribute('src')).toBe('data:image/png;base64,QUFB');
    expect(thumbs[0].getAttribute('title')).toBe('ref-a.png');
    expect(thumbs[1].getAttribute('title')).toBe('ref-b.jpg');
  });

  it('opens modal when runImageCommand is called without prompt', () => {
    loadImageGen();
    window.runImageCommand('');
    const modal = document.getElementById('image-gen-modal');
    expect(modal).toBeTruthy();
    expect(modal.classList.contains('open')).toBe(true);
  });

  it('saves chat image via Android native bridge (data URL)', async () => {
    loadImageGen();
    const bridge = {
      saveImageToGallery: vi.fn().mockReturnValue(true),
      saveBase64File: vi.fn(),
    };
    window.JarvisNativeBridge = bridge;
    window.chatHistory = [
      {
        role: 'model',
        image: { dataUrl: 'data:image/png;base64,aGVsbG8=', prompt: 'cat', aspect: '1:1' },
      },
    ];
    const ok = await window.downloadChatImage(0);
    expect(ok).toBe(true);
    expect(bridge.saveImageToGallery).toHaveBeenCalledTimes(1);
    expect(bridge.saveImageToGallery.mock.calls[0][0]).toBe('aGVsbG8=');
    expect(bridge.saveImageToGallery.mock.calls[0][2]).toBe('image/png');
    expect(window.showToast).toHaveBeenCalledWith('✅ Đã lưu ảnh vào Thư viện ảnh', 'success');
    delete window.JarvisNativeBridge;
  });

  it('fetches remote image URL and saves via Android native bridge', async () => {
    loadImageGen();
    const bridge = { saveImageToGallery: vi.fn().mockReturnValue(true) };
    window.JarvisNativeBridge = bridge;
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: true,
        status: 200,
        blob: async () => ({
          type: 'image/png',
          arrayBuffer: async () => new Uint8Array([0x89, 0x50, 0x4e, 0x47]).buffer,
        }),
      }))
    );
    window.chatHistory = [{ role: 'model', image: { url: 'https://example.com/a.png' } }];
    const ok = await window.downloadChatImage(0);
    expect(ok).toBe(true);
    expect(bridge.saveImageToGallery).toHaveBeenCalledTimes(1);
    expect(bridge.saveImageToGallery.mock.calls[0][1]).toMatch(/^sensenova-\d+\.png$/);
    expect(bridge.saveImageToGallery.mock.calls[0][2]).toBe('image/png');
    delete window.JarvisNativeBridge;
  });

  it('shows Vietnamese failure toast when native bridge returns false', async () => {
    loadImageGen();
    window.JarvisNativeBridge = { saveImageToGallery: vi.fn().mockReturnValue(false) };
    window.chatHistory = [{ role: 'model', image: { dataUrl: 'data:image/png;base64,aGVsbG8=' } }];
    const ok = await window.downloadChatImage(0);
    expect(ok).toBe(false);
    expect(window.showToast).toHaveBeenCalledWith('❌ Không thể lưu ảnh vào máy', 'danger');
    delete window.JarvisNativeBridge;
  });

  it('keeps anchor download on web when no native bridge', async () => {
    loadImageGen();
    delete window.JarvisNativeBridge;
    let clicked = null;
    const origClick = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
      clicked = { href: this.href, download: this.download };
    };
    window.chatHistory = [{ role: 'model', image: { dataUrl: 'data:image/png;base64,aGVsbG8=' } }];
    const ok = await window.downloadChatImage(0);
    HTMLAnchorElement.prototype.click = origClick;
    expect(ok).toBe(true);
    expect(clicked.download).toMatch(/^sensenova-\d+\.png$/);
    expect(clicked.href).toContain('data:image/png;base64,aGVsbG8=');
  });

  it('renders 3 ratio chips plus a separate 2K toggle and a dimensions caption', () => {
    loadImageGen();
    window.openImageGen();
    const chips = [...document.querySelectorAll('#image-gen-aspects [data-ratio]')];
    expect(chips.map(c => c.dataset.ratio)).toEqual(['1:1', '9:16', '16:9']);
    const toggle = document.getElementById('image-gen-2k');
    expect(toggle).toBeTruthy();
    expect(toggle.getAttribute('role')).toBe('switch');
    const caption = document.getElementById('image-gen-size-caption');
    expect(caption.textContent).toBe('1024 × 1024 px');

    chips[1].click();
    expect(document.getElementById('image-gen-size-caption').textContent).toBe('576 × 1024 px');
    expect(localStorage.getItem('jarvis_image_gen_aspect')).toBe('9:16');
    expect(window.__jarvisImageGen.getSelectedAspect().id).toBe('9:16');

    toggle.click();
    expect(toggle.getAttribute('aria-checked')).toBe('true');
    expect(document.getElementById('image-gen-size-caption').textContent).toBe('1536 × 2720 px');
    expect(localStorage.getItem('jarvis_image_gen_2k')).toBe('1');
    expect(window.__jarvisImageGen.getSelectedAspect().id).toBe('9:16-2k');

    chips[2].click();
    expect(window.__jarvisImageGen.getSelectedAspect().id).toBe('16:9-2k');
    expect(document.getElementById('image-gen-size-caption').textContent).toBe('2720 × 1536 px');

    toggle.click();
    expect(window.__jarvisImageGen.getSelectedAspect().id).toBe('16:9');
    expect(document.getElementById('image-gen-size-caption').textContent).toBe('1024 × 576 px');
  });

  it('keeps legacy -2k aspect preference when 2K flag is not stored yet', () => {
    localStorage.setItem('jarvis_image_gen_aspect', '9:16-2k');
    loadImageGen();
    expect(window.__jarvisImageGen.getSelectedAspect().id).toBe('9:16-2k');
  });

  it('uses no emoji icons inside the image-gen modal', () => {
    loadImageGen();
    window.openImageGen();
    const text = document.getElementById('image-gen-modal').textContent || '';
    expect(text).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(document.querySelectorAll('#image-gen-modal .image-gen-aspect')).toHaveLength(3);
  });

  it('uses flat accent and focus-visible states in modal CSS (no gradient, reduced motion)', () => {
    expect(imageGenCss).toMatch(
      /\.image-gen-dialog\s+\.btn\.primary\s*\{[^}]*background:\s*var\(--ig-primary\)/
    );
    expect(imageGenCss).not.toMatch(/\.image-gen-dialog[^{]*\{[^}]*linear-gradient/);
    expect(imageGenCss).toMatch(/:focus-visible/);
    expect(imageGenCss).toMatch(/prefers-reduced-motion:\s*reduce/);
  });

  it('forces readable dialog/prompt colors with light+dark fallbacks', () => {
    expect(imageGenCss).not.toMatch(/var\(--text\s*[,)]/);
    expect(imageGenCss).not.toContain('var(--input-bg');
    const block = selector => {
      const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const match = imageGenCss.match(new RegExp(`${escaped}\\s*\\{([^}]*)\\}`));
      return match ? match[1] : '';
    };
    const dialog = block('.image-gen-dialog');
    expect(dialog).toMatch(/--ig-bg:\s*var\(--bg-card,\s*#ffffff\)/);
    expect(dialog).toMatch(/--ig-text:\s*var\(--text-main,\s*#0f172a\)/);
    expect(dialog).toMatch(/--ig-input-bg:\s*var\(--bg-input,\s*#f5f8fd\)/);
    expect(dialog).toMatch(/background:\s*var\(--ig-bg\)/);
    expect(dialog).toMatch(/color:\s*var\(--ig-text\)/);
    expect(block('.image-gen-prompt')).toMatch(/color:\s*var\(--ig-text\)/);
    expect(block('.image-gen-prompt')).toMatch(/background:\s*var\(--ig-input-bg\)/);
    expect(block('.image-gen-prompt')).toMatch(/-webkit-text-fill-color:\s*var\(--ig-text\)/);
    expect(block('.image-gen-aspect')).toMatch(/color:\s*var\(--ig-text\)/);
    expect(block('.image-gen-aspect')).toMatch(/background:\s*var\(--ig-input-bg\)/);
    expect(block('.image-gen-aspect.active')).toMatch(/background:\s*var\(--ig-primary-bg\)/);
    expect(imageGenCss).toMatch(/\.image-gen-header\s+strong\s*\{[^}]*color:\s*var\(--ig-text\)/);
    expect(imageGenCss).toMatch(/html\[data-theme='dark'\]\s+\.image-gen-dialog\s*\{/);
    expect(imageGenCss).toMatch(/html\[data-theme='amoled'\]\s+\.image-gen-dialog\s*\{/);
    expect(imageGenCss).toMatch(/html\[data-theme='sepia'\]\s+\.image-gen-dialog\s*\{/);
    expect(imageGenCss).toMatch(/#f1f5f9/);
    expect(imageGenCss).toMatch(/#0f172a/);
  });
});
