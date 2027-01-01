/* ==========================================================================
   Jarvis AI - Tạo ảnh SenseNova (js/image-gen.js)
   Lazy-loaded module: nút "Tạo ảnh" và lệnh /image <prompt>.
   API: POST https://concac.cc.cd/sensenova/v1/images/generations
   (proxy Altare; SenseNova gốc chặn CORS từ web/WebView).
   Model: sensenova-u1.6-lite — OpenAPI tương thích OpenAI (b64_json PNG).
   ========================================================================== */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const ls = window.ls || localStorage;
  const MODEL = 'sensenova-u1.6-lite';
  const DEFAULT_BASE = 'https://concac.cc.cd/sensenova/v1'; // web qua proxy Altare, SenseNova chan CORS
  const ASPECTS = [
    { id: '1:1', label: '1:1 (1024²)', size: '1024x1024' },
    { id: '9:16', label: '9:16 (576×1024)', size: '576x1024' },
    { id: '16:9', label: '16:9 (1024×576)', size: '1024x576' },
    { id: '1:1-2k', label: '1:1 2K (2048²)', size: '2048x2048' },
    { id: '9:16-2k', label: '9:16 2K (1536×2720)', size: '1536x2720' },
    { id: '16:9-2k', label: '16:9 2K (2720×1536)', size: '2720x1536' },
  ];
  const RATIOS = ASPECTS.filter(a => !a.id.endsWith('-2k'));
  const REFERENCE_MAX_BYTES = 10 * 1024 * 1024;
  const REFERENCE_MIN_SIDE = 256;
  const REFERENCE_MAX_SIDE = 4096;
  const REFERENCE_MAX_RATIO = 2;
  const REFERENCE_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
  const REFERENCE_SEND_MAX_SIDE = 1024;
  const REFERENCE_JPEG_QUALITY = 0.85;
  const GENERATION_TIMEOUT_MS = 240000;
  let referenceImages = [];
  let generating = false;
  let activeController = null;
  let generationStartedAt = 0;
  let elapsedTimer = null;

  function toast(msg, type) {
    if (typeof window.showToast === 'function') window.showToast(msg, type || 'info');
    else console.log(`[image-gen:${type || 'info'}] ${msg}`);
  }

  function esc(str) {
    return String(str == null ? '' : str).replace(
      /[&<>"']/g,
      m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]
    );
  }

  function getBaseUrl() {
    // Luôn ưu tiên proxy (DEFAULT_BASE) vì SenseNova gốc chặn CORS ở trình duyệt/WebView.
    // Nếu provider có baseUrl khác thì vẫn chỉ nhận URL proxy hoặc URL do người dùng cấu hình
    // tường minh; registry built-in đã trỏ sang proxy.
    const p = typeof window.getProvider === 'function' ? window.getProvider('sensenova') : null;
    const raw = (p && p.baseUrl) || DEFAULT_BASE;
    return String(raw).replace(/\/+$/, '');
  }

  function detectImageMime(bytes) {
    if (!bytes || bytes.length < 4) return '';
    const b = bytes;
    if (
      b.length >= 8 &&
      b[0] === 0x89 &&
      b[1] === 0x50 &&
      b[2] === 0x4e &&
      b[3] === 0x47 &&
      b[4] === 0x0d &&
      b[5] === 0x0a &&
      b[6] === 0x1a &&
      b[7] === 0x0a
    ) {
      return 'image/png';
    }
    if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
    if (
      b.length >= 12 &&
      b[0] === 0x52 &&
      b[1] === 0x49 &&
      b[2] === 0x46 &&
      b[3] === 0x46 &&
      b[8] === 0x57 &&
      b[9] === 0x45 &&
      b[10] === 0x42 &&
      b[11] === 0x50
    ) {
      return 'image/webp';
    }
    return '';
  }

  function bytesToBase64(bytes) {
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function buildImageDataUrl(bytes, mime) {
    return `data:${mime};base64,${bytesToBase64(bytes)}`;
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onload = () => resolve(String(fr.result || ''));
      fr.onerror = () =>
        reject(new Error(`Không đọc được tệp ${file && file.name ? file.name : ''}`.trim()));
      fr.readAsDataURL(file);
    });
  }

  function dataUrlToBytes(dataUrl) {
    const comma = String(dataUrl).indexOf(',');
    if (comma < 0) return new Uint8Array(0);
    const meta = String(dataUrl).slice(0, comma);
    const payload = String(dataUrl).slice(comma + 1);
    if (!/;base64/i.test(meta)) return new Uint8Array(0);
    try {
      const raw = atob(payload);
      const out = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
      return out;
    } catch (_) {
      return new Uint8Array(0);
    }
  }

  function loadImageDimensions(dataUrl) {
    return new Promise((resolve, reject) => {
      if (typeof Image === 'undefined') {
        resolve({ width: 0, height: 0 });
        return;
      }
      const img = new Image();
      img.onload = () => {
        const width = Number(img.naturalWidth || img.width || 0);
        const height = Number(img.naturalHeight || img.height || 0);
        resolve({ width, height });
      };
      img.onerror = () => reject(new Error('Không đọc được kích thước ảnh tham chiếu'));
      img.src = dataUrl;
    });
  }

  function validateReferenceDimensions(width, height, label) {
    const name = label ? `${label}: ` : '';
    if (!width || !height) throw new Error(`${name}không đọc được kích thước ảnh tham chiếu`);
    if (
      width < REFERENCE_MIN_SIDE ||
      height < REFERENCE_MIN_SIDE ||
      width > REFERENCE_MAX_SIDE ||
      height > REFERENCE_MAX_SIDE
    ) {
      throw new Error(
        `${name}kích thước ảnh phải trong khoảng ${REFERENCE_MIN_SIDE}–${REFERENCE_MAX_SIDE}px mỗi cạnh`
      );
    }
    const ratio = Math.max(width / height, height / width);
    if (ratio > REFERENCE_MAX_RATIO + 1e-6) {
      throw new Error(`${name}tỷ lệ ảnh tham chiếu phải trong khoảng 2:1`);
    }
  }

  function canUseCanvasCompression() {
    if (typeof Image === 'undefined' || typeof document === 'undefined') return false;
    try {
      const canvas = document.createElement('canvas');
      return !!(canvas && typeof canvas.getContext === 'function' && canvas.getContext('2d'));
    } catch (_) {
      return false;
    }
  }

  function compressReferenceDataUrl(dataUrl) {
    return new Promise(resolve => {
      if (!canUseCanvasCompression()) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const w = Number(img.naturalWidth || img.width || 0);
          const h = Number(img.naturalHeight || img.height || 0);
          if (!w || !h) {
            resolve(null);
            return;
          }
          const scale = Math.min(1, REFERENCE_SEND_MAX_SIDE / Math.max(w, h));
          const outW = Math.max(1, Math.round(w * scale));
          const outH = Math.max(1, Math.round(h * scale));
          const canvas = document.createElement('canvas');
          canvas.width = outW;
          canvas.height = outH;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(null);
            return;
          }
          // JPEG has no alpha channel: fill white so transparent PNGs don't turn black.
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, outW, outH);
          ctx.drawImage(img, 0, 0, outW, outH);
          const out = canvas.toDataURL('image/jpeg', REFERENCE_JPEG_QUALITY);
          if (!out || !out.startsWith('data:image/jpeg;')) {
            resolve(null);
            return;
          }
          resolve({
            dataUrl: out,
            type: 'image/jpeg',
            size: dataUrlToBytes(out).length,
            width: outW,
            height: outH,
          });
        } catch (_) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  async function prepareReferencesForSend(refs) {
    const list = serializeReferences(refs);
    const out = [];
    for (const ref of list) {
      const compressed = await compressReferenceDataUrl(ref.dataUrl);
      if (compressed) {
        out.push({
          ...ref,
          dataUrl: compressed.dataUrl,
          type: compressed.type,
          size: compressed.size,
          width: compressed.width,
          height: compressed.height,
        });
      } else {
        out.push(ref);
      }
    }
    return out;
  }

  function serializeReferences(refs) {
    return (Array.isArray(refs) ? refs : [])
      .map(r => {
        if (typeof r === 'string')
          return { dataUrl: r, name: '', type: '', size: 0, width: 0, height: 0 };
        if (!r || typeof r !== 'object') return null;
        const dataUrl = String(r.dataUrl || r.image_url || r.imageUrl || '');
        if (!dataUrl) return null;
        return {
          dataUrl,
          name: String(r.name || ''),
          type: String(r.type || ''),
          size: Number(r.size) || 0,
          width: Number(r.width) || 0,
          height: Number(r.height) || 0,
        };
      })
      .filter(r => r && r.dataUrl.startsWith('data:image/'));
  }

  async function addReferenceFiles(files) {
    const list = Array.from(files || []);
    let added = 0;
    for (const file of list) {
      if (!file) continue;
      const name = file.name || `reference-${Date.now()}.png`;
      try {
        if (Number(file.size) > REFERENCE_MAX_BYTES) {
          throw new Error(`${name}: ảnh vượt quá 10MB`);
        }
        // Never trust file.name/File.type: detect the real format from magic bytes so the
        // data URL media type always matches the image content (SenseNova rejects mismatches).
        const rawDataUrl = await readFileAsDataUrl(file);
        const bytes = dataUrlToBytes(rawDataUrl);
        const actualType = detectImageMime(bytes);
        if (!REFERENCE_MIME_TYPES.includes(actualType)) {
          throw new Error(`${name}: tệp không phải ảnh PNG, JPEG hoặc WebP hợp lệ`);
        }
        const dataUrl = buildImageDataUrl(bytes, actualType);
        const dim = await loadImageDimensions(dataUrl);
        validateReferenceDimensions(dim.width, dim.height, name);
        referenceImages.push({
          id: `ref_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          name,
          type: actualType,
          size: Number(file.size) || bytes.length,
          width: dim.width,
          height: dim.height,
          dataUrl,
        });
        added++;
      } catch (e) {
        toast((e && e.message) || 'Không thêm được ảnh tham chiếu', 'danger');
      }
    }
    if (added) renderReferencePreviews();
    return added;
  }

  function removeReferenceImage(id) {
    referenceImages = referenceImages.filter(r => r.id !== id);
    renderReferencePreviews();
  }

  function clearReferenceImages() {
    referenceImages = [];
    renderReferencePreviews();
  }

  function renderReferencePreviews() {
    const list = $('image-gen-refs');
    if (!list) return;
    if (!referenceImages.length) {
      list.innerHTML = '<div class="image-gen-refs-empty">Chưa có ảnh tham chiếu</div>';
      return;
    }
    list.innerHTML = referenceImages
      .map(
        r => `
      <div class="image-gen-ref-item" data-ref-id="${esc(r.id)}">
        <img class="image-gen-ref-thumb" src="${esc(r.dataUrl)}" alt="${esc(r.name || 'Ảnh tham chiếu')}" />
        <button type="button" class="image-gen-ref-remove" data-remove-ref="${esc(r.id)}" aria-label="Xoá ảnh tham chiếu ${esc(r.name || '')}" title="Xoá ảnh tham chiếu"><svg width="10" height="10" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
        <span class="image-gen-ref-name" title="${esc(r.name || '')}">${esc(r.name || 'Ảnh tham chiếu')}</span>
      </div>`
      )
      .join('');
  }

  function aspectIdFor(ratio, twoK) {
    return twoK ? `${ratio}-2k` : ratio;
  }

  function getSelectionState() {
    const rawAspect = (ls.getItem('jarvis_image_gen_aspect') || '').trim();
    const raw2k = ls.getItem('jarvis_image_gen_2k');
    let ratio = '1:1';
    let twoK = false;
    if (rawAspect) {
      const legacy2k = rawAspect.endsWith('-2k');
      const base = legacy2k ? rawAspect.slice(0, -3) : rawAspect;
      if (RATIOS.some(a => a.id === base)) ratio = base;
      if (legacy2k && raw2k === null) twoK = true;
    }
    if (raw2k === '1' || raw2k === 'true') twoK = true;
    else if (raw2k === '0' || raw2k === 'false') twoK = false;
    return { ratio, twoK };
  }

  function persistSelection(ratio, twoK) {
    ls.setItem('jarvis_image_gen_aspect', ratio);
    ls.setItem('jarvis_image_gen_2k', twoK ? '1' : '0');
  }

  function getSelectedAspect() {
    const { ratio, twoK } = getSelectionState();
    return ASPECTS.find(a => a.id === aspectIdFor(ratio, twoK)) || ASPECTS[0];
  }

  function getZeroBasedSelectedSlot() {
    const raw = ls.getItem('jarvis_selected_sensenova_slot');
    if (raw === null || raw === undefined || raw === '' || raw === 'auto' || raw === '-1') {
      return -1;
    }
    const n = parseInt(raw, 10);
    if (!Number.isFinite(n) || n < 0) return -1;
    return n;
  }

  async function decryptIfNeeded(raw) {
    if (!raw) return '';
    let k = String(raw).trim();
    if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
      k = typeof window.deobfuscateKey === 'function' ? window.deobfuscateKey(k) : k;
    }
    if (k.startsWith('JVKS_')) {
      try {
        if (!window.secureKeyStorage) await import('./crypto/key-storage.js');
        const sks = window.secureKeyStorage;
        if (sks && sks.getPassphrase()) k = await sks.loadKey('sensenova-slot', k);
      } catch (_) {
        k = '';
      }
    }
    return String(k || '').trim();
  }

  async function collectKeys() {
    const p = typeof window.getProvider === 'function' ? window.getProvider('sensenova') : null;
    const prefix = (p && p.keyPrefix) || 'jarvis_sensenova_keys';
    const count = (p && p.keyCount) || 3;
    const slots = [];
    for (let i = 1; i <= count; i++) {
      const raw = (ls.getItem(`${prefix}_${i}`) || '').trim();
      let k = raw;
      if (k.startsWith('JVENC_') || k.startsWith('ENC_')) {
        k = typeof window.deobfuscateKey === 'function' ? window.deobfuscateKey(k) : k;
      }
      if (k.startsWith('JVKS_')) {
        try {
          if (!window.secureKeyStorage) await import('./crypto/key-storage.js');
          const sks = window.secureKeyStorage;
          if (sks && sks.getPassphrase()) k = await sks.loadKey(`${prefix}_${i}`, k);
        } catch (_) {
          k = '';
        }
      }
      if (k) slots.push({ slot: i, key: String(k).trim() });
    }
    if (slots.length) return slots;
    // Fallback: mảng runtime đã giải mã (nếu api-keys đã nạp)
    const arr = Array.isArray(window.sensenovaKeys) ? window.sensenovaKeys : [];
    return arr.filter(Boolean).map((key, idx) => ({ slot: idx + 1, key }));
  }

  async function resolveKeyCandidates() {
    const slots = await collectKeys();
    if (!slots.length) return [];
    const sel = getZeroBasedSelectedSlot();
    if (sel >= 0) {
      const chosen = slots.find(s => s.slot - 1 === sel);
      if (chosen) return [chosen];
      const byOrder = slots[sel];
      if (byOrder) return [byOrder];
    }
    const startIdx = Math.max(0, Number(window.sensenovaKeyIndex) || 0) % slots.length;
    return [...slots.slice(startIdx), ...slots.slice(0, startIdx)];
  }

  function extractError(json, status) {
    const e = json && json.error;
    if (e && typeof e === 'object') return e.message || e.code || `HTTP ${status}`;
    if (typeof e === 'string' && e) return e;
    if (json && typeof json.message === 'string') return json.message;
    return `HTTP ${status}`;
  }

  async function fetchImageWithKey(key, prompt, size, refs, signal) {
    const refList = serializeReferences(refs);
    const hasRefs = refList.length > 0;
    const url = `${getBaseUrl()}/images/${hasRefs ? 'edits' : 'generations'}`;
    const payload = /** @type {any} */ ({
      model: MODEL,
      prompt,
      n: 1,
      size,
      watermark: false,
      response_format: 'b64_json',
    });
    if (hasRefs) {
      payload.images = refList.map(r => ({ image_url: r.dataUrl }));
      payload.prompt_extend = true;
    }
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    let timedOut = false;
    const timer = ctrl
      ? setTimeout(() => {
          timedOut = true;
          ctrl.abort();
        }, GENERATION_TIMEOUT_MS)
      : null;
    const onAbort = () => {
      if (ctrl) ctrl.abort();
    };
    if (signal) {
      if (signal.aborted) onAbort();
      else signal.addEventListener('abort', onAbort, { once: true });
    }
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify(payload),
        signal: ctrl ? ctrl.signal : undefined,
      });
      const text = await res.text();
      let json = null;
      try {
        json = text ? JSON.parse(text) : null;
      } catch (_) {
        json = null;
      }
      if (!res.ok) {
        const err = /** @type {any} */ (new Error(extractError(json, res.status)));
        err.status = res.status;
        throw err;
      }
      const item = json && Array.isArray(json.data) ? json.data[0] : null;
      if (!item) throw new Error('Phản hồi không có dữ liệu ảnh');
      if (item.b64_json) {
        const fmt = (json.output_format || 'png').toLowerCase();
        const mime = fmt === 'jpeg' || fmt === 'jpg' ? 'image/jpeg' : `image/${fmt}`;
        return {
          dataUrl: `data:${mime};base64,${item.b64_json}`,
          format: fmt,
          usage: json.usage || null,
        };
      }
      if (item.url) {
        const r2 = await fetch(item.url, { signal: ctrl ? ctrl.signal : undefined });
        if (!r2.ok) throw new Error('Không tải được ảnh từ URL trả về');
        const blob = await r2.blob();
        const dataUrl = await new Promise((resolve, reject) => {
          const fr = new FileReader();
          fr.onload = () => resolve(String(fr.result || ''));
          fr.onerror = () => reject(new Error('Không đọc được ảnh'));
          fr.readAsDataURL(blob);
        });
        return { dataUrl, format: blob.type.split('/')[1] || 'png', usage: json.usage || null };
      }
      throw new Error('Phản hồi không chứa ảnh');
    } catch (e) {
      if (timedOut) {
        const err = /** @type {any} */ (
          new Error(
            `Tạo ảnh quá thời gian chờ (${GENERATION_TIMEOUT_MS / 1000} giây) mà SenseNova không phản hồi. Vui lòng thử lại hoặc bỏ bớt ảnh tham chiếu.`
          )
        );
        err.code = 'TIMEOUT';
        err.timeout = true;
        throw err;
      }
      if (signal && signal.aborted) {
        const err = /** @type {any} */ (new Error('Đã huỷ tạo ảnh'));
        err.code = 'CANCELLED';
        err.cancelled = true;
        throw err;
      }
      const isAbort =
        e &&
        (e.name === 'AbortError' ||
          e.code === 20 ||
          /aborted|abort/i.test(String(e.message || '')));
      if (isAbort) {
        const err = /** @type {any} */ (new Error('Tạo ảnh bị gián đoạn'));
        err.code = 'ABORTED';
        throw err;
      }
      throw e;
    } finally {
      if (timer) clearTimeout(timer);
      if (signal) signal.removeEventListener('abort', onAbort);
    }
  }

  async function requestImage(prompt, aspectId, refs, signal) {
    const aspect = ASPECTS.find(a => a.id === aspectId) || getSelectedAspect();
    const referenceList = await prepareReferencesForSend(refs);
    const candidates = await resolveKeyCandidates();
    if (!candidates.length) {
      const err = /** @type {any} */ (
        new Error('Chưa có SenseNova API Key. Vào Cài đặt → Model & API Key để nhập key.')
      );
      err.code = 'NO_KEY';
      throw err;
    }
    let lastErr = null;
    for (const cand of candidates) {
      if (signal && signal.aborted) {
        const err = /** @type {any} */ (new Error('Đã huỷ tạo ảnh'));
        err.code = 'CANCELLED';
        err.cancelled = true;
        throw err;
      }
      try {
        const result = await fetchImageWithKey(
          cand.key,
          prompt,
          aspect.size,
          referenceList,
          signal
        );
        window.sensenovaKeyIndex = (cand.slot - 1) % Math.max(1, candidates.length);
        if (typeof window.recordSenseNovaRequest === 'function') {
          try {
            window.recordSenseNovaRequest(cand.slot, MODEL);
          } catch (_) {}
        }
        return { ...result, slot: cand.slot, aspect, referenceImages: referenceList };
      } catch (e) {
        lastErr = e;
        if (e && (e.cancelled || e.code === 'CANCELLED' || (signal && signal.aborted))) break;
        const status = Number(e && e.status) || 0;
        // Chỉ thử key kế tiếp với lỗi xác thực / hạn ngạch / máy chủ
        if (![401, 403, 429, 500, 502, 503, 504].includes(status)) break;
      }
    }
    throw lastErr || new Error('Tạo ảnh thất bại');
  }

  // --- CHAT HISTORY MESSAGE HELPERS ---
  function getActiveSession() {
    const sessions = window.sessions || [];
    return sessions.find(s => s.id === window.activeId) || null;
  }

  function persistHistory(session) {
    try {
      if (session) session.his = window.chatHistory || [];
      if (typeof window.saveToDB === 'function' && session) window.saveToDB(session);
      if (typeof window.reRenderHistory === 'function') window.reRenderHistory();
    } catch (e) {
      console.warn('[image-gen] persist history failed', e);
    }
  }

  function msgId() {
    return `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function nowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function parseDataUrl(url) {
    const m = /^data:([^;,]*)(;base64)?,([\s\S]*)$/.exec(String(url || ''));
    if (!m) return null;
    return { mime: m[1] || 'image/png', isBase64: !!m[2], payload: m[3] || '' };
  }

  function isRemoteUrl(url) {
    return /^https?:\/\//i.test(String(url || ''));
  }

  function isDataUrl(url) {
    return /^data:/i.test(String(url || ''));
  }

  function blobToBase64Payload(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const raw = String(reader.result || '');
        const idx = raw.indexOf(',');
        resolve({ base64: idx >= 0 ? raw.slice(idx + 1) : raw, mime: blob.type || '' });
      };
      reader.onerror = () => reject(reader.error || new Error('Không đọc được ảnh'));
      reader.readAsDataURL(blob);
    });
  }

  function getImageSaveBridge() {
    const bridge = window.JarvisNativeBridge;
    if (!bridge) return null;
    if (typeof bridge.saveImageToGallery === 'function') return bridge;
    if (typeof bridge.saveBase64File === 'function') return bridge;
    return null;
  }

  async function downloadDataUrl(url, filename) {
    const name = filename || `sensenova-${Date.now()}.png`;
    const src = String(url || '');
    const bridge = getImageSaveBridge();

    // Android WebView không tải được blob/data URL bằng thẻ <a download>:
    // chuyển ảnh thành base64 rồi nhờ bridge native ghi vào Thư viện ảnh / Downloads.
    if (bridge) {
      try {
        let base64 = '';
        let mime = 'image/png';
        if (isDataUrl(src)) {
          const parsed = parseDataUrl(src);
          if (!parsed || !parsed.payload) throw new Error('Data URL không hợp lệ');
          mime = parsed.mime || mime;
          base64 = parsed.isBase64
            ? parsed.payload
            : btoa(unescape(encodeURIComponent(decodeURIComponent(parsed.payload))));
        } else if (isRemoteUrl(src)) {
          const resp = await fetch(src);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const blob = await resp.blob();
          const conv = await blobToBase64Payload(blob);
          base64 = conv.base64;
          mime = conv.mime || blob.type || 'image/png';
        } else {
          throw new Error('Đường dẫn ảnh không hỗ trợ');
        }
        const saved =
          typeof bridge.saveImageToGallery === 'function'
            ? bridge.saveImageToGallery(base64, name, mime)
            : bridge.saveBase64File(base64, name, mime);
        if (saved === false) {
          toast('❌ Không thể lưu ảnh vào máy', 'danger');
          return false;
        }
        toast('✅ Đã lưu ảnh vào Thư viện ảnh', 'success');
        return true;
      } catch (e) {
        console.warn('[image-gen] native image save failed', e);
        toast('❌ Không thể lưu ảnh vào máy', 'danger');
        return false;
      }
    }

    // Web: giữ tải bằng thẻ <a download>; với URL từ xa thì fetch thành blob trước.
    try {
      let href = src;
      let objectUrl = '';
      if (isRemoteUrl(src)) {
        try {
          const resp = await fetch(src);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const blob = await resp.blob();
          objectUrl = URL.createObjectURL(blob);
          href = objectUrl;
        } catch (e) {
          console.warn('[image-gen] remote fetch failed, dùng link trực tiếp', e);
        }
      }
      const a = document.createElement('a');
      a.href = href;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (objectUrl) setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      return true;
    } catch (_) {
      toast('Không thể tải ảnh', 'danger');
      return false;
    }
  }

  // --- MODAL UI ---
  function ensureModal() {
    let modal = $('image-gen-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'image-gen-modal';
    modal.className = 'image-gen-overlay';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Tạo ảnh SenseNova');
    modal.innerHTML = `
      <div class="image-gen-dialog" role="document">
        <div class="image-gen-header">
          <div class="image-gen-title">
            <strong>Tạo ảnh</strong>
            <span class="image-gen-model">SenseNova U1.6 Lite</span>
          </div>
          <button type="button" class="image-gen-close" id="image-gen-close" aria-label="Đóng">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
          </button>
        </div>
        <div class="image-gen-body">
          <label class="image-gen-label" for="image-gen-prompt">Mô tả ảnh</label>
          <textarea id="image-gen-prompt" class="image-gen-prompt" rows="3" placeholder="Ví dụ: Mèo mướp ngồi trên mái nhà Sài Gòn lúc hoàng hôn, phong cách điện ảnh..."></textarea>
          <div class="image-gen-refs-head">
            <span class="image-gen-label">Ảnh tham chiếu (tuỳ chọn)</span>
            <button type="button" class="btn image-gen-ref-add" id="image-gen-ref-add">Thêm ảnh tham chiếu</button>
            <input type="file" id="image-gen-ref-input" class="image-gen-ref-input" accept="image/png,image/jpeg,image/webp" multiple />
          </div>
          <div class="image-gen-refs" id="image-gen-refs" aria-live="polite"></div>
          <div class="image-gen-ref-hint">PNG/JPEG/WebP, tối đa 10MB mỗi ảnh, cạnh 256–4096px. Có ảnh tham chiếu sẽ gửi qua /images/edits để chỉnh ảnh theo mô tả.</div>
          <div class="image-gen-label" id="image-gen-size-label">Tỷ lệ và kích thước</div>
          <div class="image-gen-size-row">
            <div class="image-gen-aspects" id="image-gen-aspects" role="radiogroup" aria-labelledby="image-gen-size-label">
              ${RATIOS.map(
                r =>
                  `<button type="button" class="image-gen-aspect" role="radio" aria-checked="false" data-ratio="${r.id}" data-aspect="${r.id}">${r.id}</button>`
              ).join('')}
            </div>
            <button type="button" class="image-gen-2k" id="image-gen-2k" role="switch" aria-checked="false" aria-label="Chất lượng 2K">2K</button>
          </div>
          <div class="image-gen-size-caption" id="image-gen-size-caption" aria-live="polite"></div>
          <div class="image-gen-actions">
            <button type="button" id="image-gen-submit" class="btn primary">Tạo ảnh</button>
            <button type="button" id="image-gen-cancel" class="btn image-gen-cancel" hidden>Huỷ</button>
            <span id="image-gen-status" class="image-gen-status" aria-live="polite"></span>
          </div>
          <div id="image-gen-result" class="image-gen-result"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', e => {
      if (e.target === modal) closeImageGen();
    });
    $('image-gen-close').addEventListener('click', closeImageGen);
    $('image-gen-aspects').addEventListener('click', e => {
      const btn = e.target.closest('[data-ratio]');
      if (!btn) return;
      const { twoK } = getSelectionState();
      const ratio = btn.dataset.ratio;
      selectAspect(aspectIdFor(ratio, twoK));
      persistSelection(ratio, twoK);
    });
    $('image-gen-2k')?.addEventListener('click', () => {
      const { ratio, twoK } = getSelectionState();
      const next = !twoK;
      selectAspect(aspectIdFor(ratio, next));
      persistSelection(ratio, next);
    });
    $('image-gen-ref-add')?.addEventListener('click', () => $('image-gen-ref-input')?.click());
    $('image-gen-ref-input')?.addEventListener('change', async e => {
      const input = /** @type {HTMLInputElement} */ (e.target);
      await addReferenceFiles(input.files);
      input.value = '';
    });
    $('image-gen-refs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-remove-ref]');
      if (!btn) return;
      removeReferenceImage(btn.dataset.removeRef);
    });
    renderReferencePreviews();
    $('image-gen-submit').addEventListener('click', () => {
      const prompt = ($('image-gen-prompt')?.value || '').trim();
      if (!prompt) {
        toast('Hãy nhập mô tả ảnh', 'warning');
        $('image-gen-prompt')?.focus();
        return;
      }
      startGeneration(prompt, getSelectedAspect().id);
    });
    $('image-gen-cancel')?.addEventListener('click', cancelGeneration);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeImageGen();
    });
    return modal;
  }

  function selectAspect(aspectId) {
    const modal = ensureModal();
    const raw = String(aspectId || '1:1');
    const legacy2k = raw.endsWith('-2k');
    const base = legacy2k ? raw.slice(0, -3) : raw;
    const ratio = RATIOS.some(a => a.id === base) ? base : '1:1';
    const twoK = legacy2k;
    modal.querySelectorAll('.image-gen-aspect').forEach(b => {
      const active = b.dataset.ratio === ratio;
      b.classList.toggle('active', active);
      b.setAttribute('aria-checked', active ? 'true' : 'false');
    });
    const toggle = $('image-gen-2k');
    if (toggle) {
      toggle.classList.toggle('active', twoK);
      toggle.setAttribute('aria-checked', twoK ? 'true' : 'false');
    }
    const aspect = ASPECTS.find(a => a.id === aspectIdFor(ratio, twoK)) || ASPECTS[0];
    const caption = $('image-gen-size-caption');
    if (caption) caption.textContent = `${aspect.size.replace('x', ' × ')} px`;
  }

  function elapsedSeconds() {
    if (!generationStartedAt) return 0;
    return Math.max(0, Math.floor((Date.now() - generationStartedAt) / 1000));
  }

  function updateElapsedStatus() {
    if (!generationStartedAt) return;
    const sec = elapsedSeconds();
    const status = $('image-gen-status');
    if (status) {
      status.innerHTML = `<span class="image-gen-spinner"></span> SenseNova đang vẽ ảnh, vui lòng chờ... (${sec} giây)`;
    }
    const loadingEl = document.querySelector('#image-gen-result .image-gen-result-loading');
    if (loadingEl) {
      loadingEl.innerHTML = `<span class="image-gen-spinner"></span> Đang tạo ảnh... (${sec} giây)`;
    }
  }

  function setModalLoading(loading) {
    const modal = ensureModal();
    const btn = $('image-gen-submit');
    if (btn) {
      btn.disabled = loading;
      btn.textContent = loading ? 'Đang tạo ảnh...' : 'Tạo ảnh';
    }
    const cancelBtn = $('image-gen-cancel');
    if (cancelBtn) {
      cancelBtn.hidden = !loading;
      cancelBtn.disabled = !loading;
    }
    const status = $('image-gen-status');
    if (loading) {
      if (!generationStartedAt) generationStartedAt = Date.now();
      if (elapsedTimer) clearInterval(elapsedTimer);
      updateElapsedStatus();
      elapsedTimer = setInterval(updateElapsedStatus, 1000);
    } else {
      if (elapsedTimer) {
        clearInterval(elapsedTimer);
        elapsedTimer = null;
      }
      generationStartedAt = 0;
      if (status) status.textContent = '';
    }
  }

  function renderModalResult(image, prompt) {
    const box = $('image-gen-result');
    if (!box) return;
    const src = image && (image.dataUrl || image.url);
    if (!src) {
      box.innerHTML = '';
      return;
    }
    box.innerHTML = `
      <img src="${esc(src)}" alt="${esc(prompt || 'Ảnh tạo bởi SenseNova')}" class="image-gen-preview-img" />
      <div class="image-gen-result-actions">
        <button type="button" class="btn" id="image-gen-download">Tải ảnh</button>
        <span class="image-gen-meta">${esc(image.aspect || '1:1')}, ${esc(MODEL)}</span>
      </div>
    `;
    $('image-gen-download')?.addEventListener('click', () => {
      void downloadDataUrl(src, `sensenova-${Date.now()}.png`);
    });
  }

  function openImageGen(prefillPrompt) {
    const modal = ensureModal();
    selectAspect(getSelectedAspect().id);
    renderReferencePreviews();
    if (typeof prefillPrompt === 'string' && prefillPrompt.length) {
      const input = $('image-gen-prompt');
      if (input) input.value = prefillPrompt;
    }
    modal.classList.add('open');
    modal.style.display = 'flex';
    requestAnimationFrame(() => $('image-gen-prompt')?.focus());
  }

  function closeImageGen() {
    const modal = $('image-gen-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.style.display = 'none';
    if (referenceImages.length) clearReferenceImages();
  }

  function cancelGeneration() {
    if (!generating || !activeController) return;
    activeController.abort();
  }

  // --- GENERATION FLOW ---
  async function startGeneration(prompt, aspectId, opts) {
    const p = String(prompt || '').trim();
    if (!p) {
      toast('Cú pháp: /image <mô tả ảnh>', 'warning');
      return;
    }
    if (generating) {
      toast('Đang có ảnh khác được tạo, vui lòng chờ xong!', 'warning');
      return;
    }
    generating = true;
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    activeController = controller;
    const aspect = ASPECTS.find(a => a.id === aspectId) || getSelectedAspect();
    const refs =
      opts && Array.isArray(opts.references)
        ? serializeReferences(opts.references)
        : serializeReferences(referenceImages);
    openImageGen(p);
    selectAspect(aspect.id);
    setModalLoading(true);
    renderModalResult(null);
    const box = $('image-gen-result');
    if (box) {
      box.innerHTML =
        '<div class="image-gen-result-loading"><span class="image-gen-spinner"></span> Đang tạo ảnh... (0 giây)</div>';
    }
    updateElapsedStatus();

    // Ghi tin nhắn vào lịch sử phiên (người dùng + placeholder đang tải)
    const hist = Array.isArray(window.chatHistory) ? window.chatHistory : (window.chatHistory = []);
    const session = getActiveSession();
    const userMsg = {
      role: 'user',
      text: `/image ${p}`,
      time: nowTime(),
      generatedImage: true,
    };
    const botMsg = {
      role: 'model',
      text: `🎨 Đang tạo ảnh (${aspect.id})...`,
      time: nowTime(),
      model: MODEL,
      imagePending: true,
      imageId: msgId(),
      imagePrompt: p,
      imageAspect: aspect.id,
    };
    hist.push(userMsg, botMsg);
    persistHistory(session);

    try {
      const result = await requestImage(
        p,
        aspect.id,
        refs,
        controller ? controller.signal : undefined
      );
      botMsg.text = `🖼️ Ảnh đã tạo cho: ${p}`;
      botMsg.imagePending = false;
      botMsg.image = {
        dataUrl: result.dataUrl,
        prompt: p,
        aspect: aspect.id,
        size: aspect.size,
        model: MODEL,
        format: result.format || 'png',
        createdAt: Date.now(),
        referenceImages: refs,
      };
      botMsg.model = MODEL;
      renderModalResult(botMsg.image, p);
      setModalLoading(false);
      persistHistory(session);
      toast('✅ Đã tạo ảnh xong!', 'success');
    } catch (e) {
      const cancelled = !!(
        e &&
        (e.cancelled || e.code === 'CANCELLED' || (controller && controller.signal.aborted))
      );
      const msg = cancelled ? 'Đã huỷ tạo ảnh' : (e && e.message) || 'Tạo ảnh thất bại';
      botMsg.imagePending = false;
      if (cancelled) {
        botMsg.text = '⏹️ Đã huỷ tạo ảnh.';
        botMsg.imageCancelled = true;
        botMsg.imageError = msg;
        setModalLoading(false);
        const boxEl = $('image-gen-result');
        if (boxEl) boxEl.innerHTML = `<div class="image-gen-error">${esc(msg)}</div>`;
        persistHistory(session);
        toast('Đã huỷ tạo ảnh', 'info');
      } else {
        botMsg.text = `❌ Không tạo được ảnh: ${msg}`;
        botMsg.imageError = msg;
        setModalLoading(false);
        const boxEl = $('image-gen-result');
        if (boxEl) boxEl.innerHTML = `<div class="image-gen-error">${esc(msg)}</div>`;
        persistHistory(session);
        toast(`Lỗi tạo ảnh SenseNova: ${msg}`, 'danger');
      }
    } finally {
      if (activeController === controller) activeController = null;
      generating = false;
      setModalLoading(false);
    }
  }

  function runImageCommand(arg) {
    const prompt = String(arg || '').trim();
    if (!prompt) {
      openImageGen();
      toast('Nhập mô tả ảnh rồi bấm Tạo ảnh, hoặc gõ /image <mô tả ảnh>', 'info');
      return;
    }
    startGeneration(prompt, getSelectedAspect().id);
  }

  // --- VIEW FULL / DOWNLOAD FROM CHAT ---
  function getImageFromMessage(idx) {
    const hist = window.chatHistory || [];
    const m = hist[idx];
    if (!m || !m.image) return null;
    const src = m.image.dataUrl || m.image.url || '';
    if (!src) return null;
    return m.image.dataUrl ? m.image : { ...m.image, dataUrl: src };
  }

  function ensureLightbox() {
    let lb = $('image-viewer-overlay');
    if (lb) return lb;
    lb = document.createElement('div');
    lb.id = 'image-viewer-overlay';
    lb.className = 'image-viewer-overlay';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Xem ảnh đầy đủ');
    lb.innerHTML = `
      <div class="image-viewer-inner">
        <img id="image-viewer-img" src="" alt="Ảnh đầy đủ" />
        <div class="image-viewer-bar">
          <button type="button" class="btn primary" id="image-viewer-download">Tải ảnh</button>
          <button type="button" class="btn" id="image-viewer-close">Đóng</button>
        </div>
      </div>
    `;
    document.body.appendChild(lb);
    lb.addEventListener('click', e => {
      if (e.target === lb) closeImageViewer();
    });
    $('image-viewer-close')?.addEventListener('click', closeImageViewer);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && lb.classList.contains('open')) closeImageViewer();
    });
    return lb;
  }

  let viewerDataUrl = '';
  function viewChatImage(idx) {
    const image = getImageFromMessage(idx);
    if (!image) return;
    const lb = ensureLightbox();
    viewerDataUrl = image.dataUrl;
    const img = $('image-viewer-img');
    if (img) img.src = image.dataUrl;
    const dl = $('image-viewer-download');
    if (dl) {
      dl.onclick = () => void downloadDataUrl(viewerDataUrl, `sensenova-${Date.now()}.png`);
    }
    lb.classList.add('open');
    lb.style.display = 'flex';
  }

  function closeImageViewer() {
    const lb = $('image-viewer-overlay');
    if (!lb) return;
    lb.classList.remove('open');
    lb.style.display = 'none';
  }

  function downloadChatImage(idx) {
    const image = getImageFromMessage(idx);
    if (!image) return false;
    return downloadDataUrl(image.dataUrl || image.url, `sensenova-${Date.now()}.png`);
  }

  window.openImageGen = openImageGen;
  window.closeImageGen = closeImageGen;
  window.runImageCommand = runImageCommand;
  window.startImageGeneration = startGeneration;
  window.cancelImageGeneration = cancelGeneration;
  window.viewChatImage = viewChatImage;
  window.downloadChatImage = downloadChatImage;
  window.__jarvisImageGen = {
    requestImage,
    cancelGeneration,
    getSelectedAspect,
    getSelectionState,
    ASPECTS,
    RATIOS,
    MODEL,
    addReferenceFiles,
    detectImageMime,
    removeReferenceImage,
    clearReferenceImages,
    getReferences: () => referenceImages.slice(),
  };
})();
