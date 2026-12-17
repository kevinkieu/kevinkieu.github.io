/* ==========================================================================
   Jarvis AI - Personal Wallpaper + Dynamic Color runtime (P1 slice 2)
   Classic lazy module (nạp qua module-loader / build-web LAZY). Không import
   ESM để tránh trùng bundle; dùng window.JarvisDynamicColor và
   window.JarvisThemePack.
   - Ảnh chọn từ máy → nén canvas (~1600px cạnh dài, WebP/JPEG q~0.8, <600KB).
   - Lưu IndexedDB DB `JarvisThemeWallpaperDB` store `wallpaper` (fallback
     localStorage có xử lý quota). Ảnh KHÔNG sync Gist/backup.
   - Trích palette từ pixel ảnh và sinh tokens light/dark, lưu qua theme-pack
     config (palette + wallpaper prefs được sync).
   - Lớp nền fixed, không layout shift; mobile <=768px chỉ dim, không blur.
   ========================================================================== */
(function () {
  'use strict';

  const DB_NAME = 'JarvisThemeWallpaperDB';
  const STORE = 'wallpaper';
  const RECORD_KEY = 'current';
  const FALLBACK_KEY = 'jarvis_theme_wallpaper_fallback_v1';
  const MAX_EDGE = 1600;
  const MAX_BYTES = 600 * 1024;
  const SAMPLE_SIZE = 64;

  let currentBlob = null;
  let currentObjectUrl = null;
  let currentMeta = null;
  let memoryOnly = false;
  let initialized = false;
  let busy = false;

  const $ = id => document.getElementById(id);

  function themePack() {
    return window.JarvisThemePack || null;
  }

  function dynamicColor() {
    return window.JarvisDynamicColor || null;
  }

  function getConfig() {
    const tp = themePack();
    if (tp && typeof tp.getConfig === 'function') {
      try {
        return tp.getConfig();
      } catch (_) {}
    }
    return { pack: 'default', palette: null, wallpaper: { enabled: true, dim: 0.35, blur: 8 } };
  }

  function setStatus(text, isError) {
    const el = $('wallpaper-status');
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('error', !!isError);
  }

  function supportsWebp() {
    try {
      const c = document.createElement('canvas');
      return c.toDataURL('image/webp').indexOf('data:image/webp') === 0;
    } catch (_) {
      return false;
    }
  }

  function canvasToBlob(canvas, mime, quality) {
    return new Promise(resolve => {
      try {
        if (typeof canvas.toBlob === 'function') {
          canvas.toBlob(blob => resolve(blob), mime, quality);
          return;
        }
      } catch (_) {}
      try {
        const dataUrl = canvas.toDataURL(mime, quality);
        const parts = dataUrl.split(',');
        const bin = atob(parts[1] || '');
        const arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        resolve(new Blob([arr], { type: mime }));
      } catch (_) {
        resolve(null);
      }
    });
  }

  function loadImageSource(blob) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = (source, width, height, cleanup) => {
        if (settled) {
          try {
            cleanup && cleanup();
          } catch (_) {}
          return;
        }
        settled = true;
        resolve({ source, width, height, cleanup });
      };
      const fail = err => {
        if (settled) return;
        settled = true;
        reject(err);
      };
      if (typeof createImageBitmap === 'function') {
        createImageBitmap(blob)
          .then(bmp => finish(bmp, bmp.width, bmp.height, () => bmp.close && bmp.close()))
          .catch(() => fallbackImage());
      } else {
        fallbackImage();
      }
      function fallbackImage() {
        try {
          const url = URL.createObjectURL(blob);
          const img = new Image();
          img.onload = () =>
            finish(img, img.naturalWidth || img.width, img.naturalHeight || img.height, () =>
              URL.revokeObjectURL(url)
            );
          img.onerror = () => {
            URL.revokeObjectURL(url);
            fail(new Error('Không đọc được ảnh'));
          };
          img.src = url;
        } catch (e) {
          fail(e);
        }
      }
    });
  }

  function drawScaled(source, sw, sh, targetMax) {
    const scale = Math.min(1, targetMax / Math.max(sw, sh));
    const w = Math.max(1, Math.round(sw * scale));
    const h = Math.max(1, Math.round(sh * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(source, 0, 0, w, h);
    return canvas;
  }

  async function compressImage(file) {
    const info = await loadImageSource(file);
    try {
      const mime = supportsWebp() ? 'image/webp' : 'image/jpeg';
      let maxEdge = MAX_EDGE;
      let quality = 0.82;
      let best = null;
      let width = 0;
      let height = 0;
      for (let attempt = 0; attempt < 8; attempt++) {
        const canvas = drawScaled(info.source, info.width, info.height, maxEdge);
        width = canvas.width;
        height = canvas.height;
        const blob = await canvasToBlob(canvas, mime, quality);
        if (!blob || !blob.size) break;
        if (!best || blob.size < best.size) best = blob;
        if (blob.size <= MAX_BYTES) break;
        if (quality > 0.55) {
          quality = Math.max(0.48, Math.round((quality - 0.1) * 100) / 100);
        } else {
          maxEdge = Math.max(640, Math.round(maxEdge * 0.82));
          quality = 0.72;
        }
      }
      if (!best) throw new Error('Không nén được ảnh');
      return { blob: best, width, height, mime: best.type || mime };
    } finally {
      try {
        info.cleanup && info.cleanup();
      } catch (_) {}
    }
  }

  function extractPaletteFromBlob(blob) {
    return loadImageSource(blob).then(info => {
      try {
        const dc = dynamicColor();
        if (!dc || typeof dc.deriveDynamicPalette !== 'function') {
          throw new Error('Thiếu module Dynamic Color');
        }
        const canvas = document.createElement('canvas');
        canvas.width = SAMPLE_SIZE;
        canvas.height = SAMPLE_SIZE;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        const sw = info.width || 1;
        const sh = info.height || 1;
        const side = Math.min(sw, sh);
        const sx = Math.floor((sw - side) / 2);
        const sy = Math.floor((sh - side) / 2);
        ctx.drawImage(info.source, sx, sy, side, side, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
        const data = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data;
        return dc.deriveDynamicPalette(data, { maxColors: 6 });
      } finally {
        try {
          info.cleanup && info.cleanup();
        } catch (_) {}
      }
    });
  }

  /* ---------- IndexedDB storage (chính) ---------- */
  function openDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined' || !indexedDB) {
        reject(new Error('IndexedDB không khả dụng'));
        return;
      }
      let req;
      try {
        req = indexedDB.open(DB_NAME, 1);
      } catch (e) {
        reject(e);
        return;
      }
      req.onupgradeneeded = () => {
        try {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
        } catch (_) {}
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Không mở được IndexedDB'));
      req.onblocked = () => reject(new Error('IndexedDB bị chặn'));
    });
  }

  async function idbGet() {
    const db = await openDb();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readonly');
        const req = tx.objectStore(STORE).get(RECORD_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error || new Error('IDB get lỗi'));
      });
    } finally {
      try {
        db.close();
      } catch (_) {}
    }
  }

  async function idbPut(record) {
    const db = await openDb();
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).put(record, RECORD_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error('IDB put lỗi'));
        tx.onabort = () => reject(tx.error || new Error('IDB put abort'));
      });
    } finally {
      try {
        db.close();
      } catch (_) {}
    }
  }

  async function idbDelete() {
    const db = await openDb();
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, 'readwrite');
        tx.objectStore(STORE).delete(RECORD_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error('IDB delete lỗi'));
      });
    } finally {
      try {
        db.close();
      } catch (_) {}
    }
  }

  /* ---------- localStorage fallback (có xử lý quota) ---------- */
  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      try {
        const fr = new FileReader();
        fr.onload = () => resolve(String(fr.result || ''));
        fr.onerror = () => reject(fr.error || new Error('FileReader lỗi'));
        fr.readAsDataURL(blob);
      } catch (e) {
        reject(e);
      }
    });
  }

  function dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl || '').split(',');
    const mime = (parts[0].match(/data:([^;]+)/) || [])[1] || 'image/jpeg';
    const bin = atob(parts[1] || '');
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  async function fallbackSave(record) {
    try {
      const dataUrl = await blobToDataUrl(record.blob);
      const payload = JSON.stringify({
        dataUrl,
        mime: record.mime,
        width: record.width,
        height: record.height,
        savedAt: record.savedAt,
      });
      localStorage.setItem(FALLBACK_KEY, payload);
      memoryOnly = false;
      return true;
    } catch (e) {
      // QuotaExceededError hoặc localStorage bị chặn: giữ ảnh trong bộ nhớ phiên.
      try {
        localStorage.removeItem(FALLBACK_KEY);
      } catch (_) {}
      memoryOnly = true;
      setStatus(
        'Không đủ dung lượng lưu ảnh nền (bộ nhớ trình duyệt đầy) — ảnh chỉ dùng tạm trong phiên này.',
        true
      );
      return false;
    }
  }

  function fallbackLoad() {
    try {
      const raw = localStorage.getItem(FALLBACK_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || !obj.dataUrl) return null;
      const blob = dataUrlToBlob(obj.dataUrl);
      return {
        blob,
        mime: obj.mime || blob.type,
        width: obj.width || 0,
        height: obj.height || 0,
        savedAt: obj.savedAt || Date.now(),
        storage: 'localStorage',
      };
    } catch (_) {
      return null;
    }
  }

  function fallbackDelete() {
    try {
      localStorage.removeItem(FALLBACK_KEY);
    } catch (_) {}
  }

  async function saveWallpaperRecord(record) {
    try {
      await idbPut(record);
      fallbackDelete();
      memoryOnly = false;
      return 'indexeddb';
    } catch (_) {
      await fallbackSave(record);
      return memoryOnly ? 'memory' : 'localStorage';
    }
  }

  async function loadWallpaperRecord() {
    try {
      const rec = await idbGet();
      if (rec && rec.blob) return rec;
    } catch (_) {}
    return fallbackLoad();
  }

  async function deleteWallpaperRecord() {
    try {
      await idbDelete();
    } catch (_) {}
    fallbackDelete();
  }

  /* ---------- Wallpaper layer + UI ---------- */
  function ensureLayer() {
    let layer = $('wallpaper-layer');
    if (!layer && document.body) {
      layer = document.createElement('div');
      layer.id = 'wallpaper-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(layer, document.body.firstChild);
    }
    return layer;
  }

  function updatePreview() {
    const box = $('wallpaper-preview');
    if (!box) return;
    if (!currentBlob) {
      box.innerHTML = '';
      const span = document.createElement('span');
      span.textContent = 'Chưa có ảnh';
      box.appendChild(span);
      return;
    }
    if (!currentObjectUrl) {
      try {
        currentObjectUrl = URL.createObjectURL(currentBlob);
      } catch (_) {}
    }
    if (!currentObjectUrl) return;
    box.innerHTML = '';
    const img = document.createElement('img');
    img.alt = 'Xem trước ảnh nền cá nhân';
    img.src = currentObjectUrl;
    box.appendChild(img);
  }

  function applyWallpaperVisibility() {
    const layer = ensureLayer();
    if (!layer) return;
    const cfg = getConfig();
    const wp = cfg.wallpaper || { enabled: true, dim: 0.35, blur: 8 };
    const active = !!(currentBlob && wp.enabled);
    if (currentObjectUrl) {
      layer.style.backgroundImage = "url('" + currentObjectUrl.replace(/'/g, '%27') + "')";
    } else {
      layer.style.backgroundImage = '';
    }
    try {
      if (active) document.documentElement.setAttribute('data-wallpaper-active', 'on');
      else document.documentElement.removeAttribute('data-wallpaper-active');
    } catch (_) {}
  }

  function syncUI() {
    const cfg = getConfig();
    const wp = cfg.wallpaper || { enabled: true, dim: 0.35, blur: 8 };
    const enabled = $('wallpaper-enabled');
    if (enabled) enabled.checked = !!wp.enabled;
    const blurSlider = $('wallpaper-blur-slider');
    if (blurSlider) blurSlider.value = String(Math.round(Number(wp.blur) || 0));
    const blurVal = $('wallpaper-blur-value');
    if (blurVal) blurVal.textContent = Math.round(Number(wp.blur) || 0) + 'px';
    const dimSlider = $('wallpaper-dim-slider');
    if (dimSlider) dimSlider.value = String(Math.round((Number(wp.dim) || 0) * 100));
    const dimVal = $('wallpaper-dim-value');
    if (dimVal) dimVal.textContent = Math.round((Number(wp.dim) || 0) * 100) + '%';
    updatePreview();
    applyWallpaperVisibility();
  }

  function persistWallpaperPrefs(patch) {
    const tp = themePack();
    if (!tp || typeof tp.updateConfig !== 'function') return;
    const cfg = getConfig();
    const next = Object.assign({}, cfg.wallpaper || {}, patch);
    tp.updateConfig({ wallpaper: next }, true);
  }

  async function handleFile(file) {
    if (!file || busy) return;
    if (!/^image\//i.test(file.type || '')) {
      setStatus('Tệp không phải ảnh. Hãy chọn JPG, PNG, WebP hoặc ảnh khác.', true);
      return;
    }
    busy = true;
    setStatus('Đang xử lý ảnh nền…');
    try {
      const packed = await compressImage(file);
      const palette = await extractPaletteFromBlob(packed.blob);
      const record = {
        blob: packed.blob,
        mime: packed.mime,
        width: packed.width,
        height: packed.height,
        savedAt: Date.now(),
      };
      const storage = await saveWallpaperRecord(record);
      if (currentObjectUrl) {
        try {
          URL.revokeObjectURL(currentObjectUrl);
        } catch (_) {}
        currentObjectUrl = null;
      }
      currentBlob = packed.blob;
      currentMeta = { width: packed.width, height: packed.height, size: packed.blob.size };
      const tp = themePack();
      if (tp && typeof tp.updateConfig === 'function') {
        tp.updateConfig({ palette, pack: 'dynamic' }, true);
      }
      // updateConfig phát theme-pack-changed → syncUI, nhưng gọi lại cho chắc.
      syncUI();
      const kb = Math.max(1, Math.round(packed.blob.size / 1024));
      if (!memoryOnly) {
        setStatus(
          'Đã lưu ảnh nền (' +
            packed.width +
            '×' +
            packed.height +
            ', ' +
            kb +
            'KB, ' +
            (storage === 'indexeddb' ? 'IndexedDB' : 'localStorage') +
            ') và áp dụng màu Dynamic Color.'
        );
      }
    } catch (e) {
      setStatus(
        'Không xử lý được ảnh: ' + (e && e.message ? e.message : 'lỗi không xác định'),
        true
      );
    } finally {
      busy = false;
    }
  }

  async function removeWallpaper() {
    if (busy) return;
    busy = true;
    try {
      await deleteWallpaperRecord();
      if (currentObjectUrl) {
        try {
          URL.revokeObjectURL(currentObjectUrl);
        } catch (_) {}
        currentObjectUrl = null;
      }
      currentBlob = null;
      currentMeta = null;
      memoryOnly = false;
      const input = $('wallpaper-file-input');
      if (input) input.value = '';
      syncUI();
      setStatus(
        'Đã xoá ảnh nền khỏi thiết bị. Bảng màu đã trích vẫn được giữ (có thể chọn lại preset khác).'
      );
    } finally {
      busy = false;
    }
  }

  async function loadWallpaper() {
    try {
      const rec = await loadWallpaperRecord();
      if (!rec || !rec.blob) {
        syncUI();
        return;
      }
      currentBlob = rec.blob;
      currentMeta = {
        width: rec.width || 0,
        height: rec.height || 0,
        size: rec.blob.size || 0,
      };
      syncUI();
      setStatus(
        'Đã khôi phục ảnh nền cục bộ' +
          (rec.width && rec.height ? ' (' + rec.width + '×' + rec.height + ')' : '') +
          '. Ảnh chỉ nằm trên thiết bị này, không đồng bộ Gist/backup.'
      );
    } catch (_) {
      syncUI();
    }
  }

  function bindUi() {
    if (window.__jarvisThemeWallpaperBound) return;
    window.__jarvisThemeWallpaperBound = true;

    document.addEventListener('change', e => {
      const t = e.target;
      if (!t) return;
      if (t.id === 'wallpaper-file-input') {
        const file = t.files && t.files[0];
        if (file) handleFile(file);
      } else if (t.id === 'wallpaper-enabled') {
        persistWallpaperPrefs({ enabled: !!t.checked });
      }
    });

    document.addEventListener('input', e => {
      const t = e.target;
      if (!t) return;
      if (t.id === 'wallpaper-blur-slider') {
        const blur = Number(t.value);
        const label = $('wallpaper-blur-value');
        if (label) label.textContent = Math.round(blur) + 'px';
        persistWallpaperPrefs({ blur });
      } else if (t.id === 'wallpaper-dim-slider') {
        const dim = Math.max(0, Math.min(80, Number(t.value))) / 100;
        const label = $('wallpaper-dim-value');
        if (label) label.textContent = Math.round(dim * 100) + '%';
        persistWallpaperPrefs({ dim });
      }
    });

    document.addEventListener('click', e => {
      const t = e.target;
      if (!t || typeof t.closest !== 'function') return;
      if (t.closest('#wallpaper-remove-btn')) {
        e.preventDefault();
        removeWallpaper();
        return;
      }
      const dyn = t.closest('[data-theme-pack-option="dynamic"]');
      if (dyn) {
        const cfg = getConfig();
        if (!cfg.palette) {
          setStatus(
            'Chưa có bảng màu. Hãy chọn ảnh nền ở mục “Ảnh nền cá nhân (Wallpaper)” trước.',
            true
          );
        }
      }
    });

    document.addEventListener('jarvis:partial-injected', e => {
      if (e && e.detail && e.detail.name === 'settings') {
        setTimeout(() => {
          syncUI();
          if (currentBlob) {
            const kb = Math.max(1, Math.round(currentBlob.size / 1024));
            setStatus(
              'Đang dùng ảnh nền cục bộ' +
                (currentMeta && currentMeta.width
                  ? ' (' + currentMeta.width + '×' + currentMeta.height + ', ' + kb + 'KB)'
                  : '') +
                '. Ảnh không đồng bộ Gist/backup.'
            );
          }
        }, 0);
      }
    });

    window.addEventListener('jarvis:theme-pack-changed', () => {
      syncUI();
    });
  }

  function init() {
    if (initialized) return;
    initialized = true;
    bindUi();
    syncUI();
    loadWallpaper();
  }

  const api = {
    compressImage,
    extractPaletteFromBlob,
    loadWallpaper,
    removeWallpaper,
    handleFile,
    syncUI,
    getState() {
      return {
        hasImage: !!currentBlob,
        memoryOnly,
        meta: currentMeta,
        storage: 'JarvisThemeWallpaperDB/' + STORE,
      };
    },
  };
  if (typeof window !== 'undefined') window.JarvisThemeWallpaper = api;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
      init();
    }
  }
})();
