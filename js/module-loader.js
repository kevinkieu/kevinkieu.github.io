/* ==========================================================================
   Jarvis AI - Nạp module nặng theo nhu cầu (js/module-loader.js)

   Các module lớn nhưng không cần cho màn hình chat đầu tiên (TTS studio, phiên
   dịch trực tiếp, RAG, đồng bộ Gist) KHÔNG còn nằm trong index.html. Chúng được
   nạp khi:
     1. Người dùng bấm vào tính năng (stub bên dưới tự nạp rồi gọi lại), hoặc
     2. Lúc rảnh (requestIdleCallback / sau 2s) để không chặn first paint.

   Dùng:  await window.ensureModule('rag');
   ========================================================================== */
(function () {
  'use strict';

  // Thứ tự file quan trọng: rag-core.js phải chạy trước rag.js.
  // "modal": partial HTML phải có trong DOM TRƯỚC khi module chạy, vì các module
  // này đọc phần tử modal ngay lúc khởi tạo (vd sync.js giữ tham chiếu tới
  // #cloud-sync-modal). js/modal-loader.js chèn partial trước khi chèn <script>.
  const MODULES = {
    tts: {
      files: ['./js/tts.js?v=77'],
      css: ['./css/tts.css?v=82'],
      modal: 'tts',
      label: 'TTS Studio',
    },
    translate: {
      files: ['./js/translate.js?v=76'],
      css: ['./css/translate.css?v=83'],
      modal: 'translate',
      label: 'Phiên dịch trực tiếp',
    },
    rag: {
      // hybrid-search.js trước rag.js: cung cấp BM25 + recency re-rank
      files: ['./js/rag/hybrid-search.js?v=1', './js/rag-core.js?v=76', './js/rag.js?v=79'],
      css: ['./css/rag.css?v=84'],
      modal: 'rag',
      label: 'Trí nhớ RAG',
      // Nạp ngầm lúc rảnh: lỗi ở đây không nên bắn toast dọa người dùng.
      silent: true,
    },
    sync: { files: ['./js/sync.js?v=90'], modal: 'sync', label: 'Đồng bộ Gist' },
    medication: {
      files: ['./js/medication.js?v=77'],
      modal: 'medication',
      label: 'Nhắc thuốc Max',
    },
    live: {
      files: ['./js/live.js?v=79'],
      css: ['./css/live.css?v=86'],
      label: 'Gọi Live AI',
    },
    briefing: {
      files: ['./js/briefing.js?v=78'],
      modal: 'briefing',
      label: 'Bản tin ngày mới',
    },
    export: {
      files: ['./js/export.js?v=81'],
      label: 'Xuất & Sao lưu',
    },
  };

  // Hàm công khai của các module trên được index.html gọi trực tiếp qua onclick.
  // Cài stub để cú bấm đầu tiên vẫn hoạt động: nạp module rồi gọi lại hàm thật.
  const STUBS = {
    tts: [
      'openTTSStudioModal',
      'closeTTSStudioModal',
      'initTTSStudio',
      'stopSpeaking',
      'pauseSpeaking',
      'resumeSpeaking',
      'playTTSHistoryItem',
      'downloadTTSHistoryItem',
      'deleteTTSHistoryItem',
    ],
    translate: ['openLiveTranslateModal', 'closeLiveTranslateModal'],
    rag: ['openKnowledgeModal'],
    sync: ['openCloudSyncModal'],
    medication: [
      'openMedicationTab',
      'openMedicationModal',
      'reloadMaxMedicationsFromStorage',
      'onMedicationStatusChanged',
    ],
    live: ['startLiveVoiceCall'],
    briefing: ['openDailyBriefing', 'generateDailyBriefing'],
    export: [
      'exportAllSessions',
      'exportChatDoc',
      'exportChatPDF',
      'saveOrShareBlob',
      'fallbackBrowserDownload',
      'copyRawText',
    ],
  };

  const loaded = Object.create(null);
  const pending = Object.create(null);
  const toastShown = Object.create(null);
  const cssLoaded = Object.create(null);

  function ensureCss(href) {
    if (!href) return Promise.resolve();
    if (cssLoaded[href]) return Promise.resolve();
    const existing = document.querySelector('link[rel="stylesheet"][href="' + href + '"]');
    if (existing) {
      cssLoaded[href] = true;
      return Promise.resolve();
    }
    return new Promise(resolve => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.onload = () => {
        cssLoaded[href] = true;
        resolve();
      };
      link.onerror = () => resolve();
      document.head.appendChild(link);
    });
  }
  window.ensureCss = ensureCss;

  function injectScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-module-src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === '1') return resolve();
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Không tải được ' + src)), {
          once: true,
        });
        return;
      }
      const s = document.createElement('script');
      s.type = 'module';
      s.src = src;
      s.dataset.moduleSrc = src;
      s.onload = () => {
        s.dataset.loaded = '1';
        resolve();
      };
      s.onerror = () => reject(new Error('Không tải được ' + src));
      document.body.appendChild(s);
    });
  }

  /**
   * Bảo đảm module đã nạp. Gọi nhiều lần chỉ tải một lần.
   * @param {'tts'|'translate'|'rag'|'sync'} name
   */
  function ensureModule(name) {
    const mod = MODULES[name];
    if (!mod) return Promise.reject(new Error('Module không hỗ trợ: ' + name));
    if (loaded[name]) return Promise.resolve(true);
    if (pending[name]) return pending[name];

    const started = performance.now();
    const cssPromise = Promise.all((mod.css || []).map(ensureCss));
    const modalPromise =
      mod.modal && window.ModalLoader
        ? window.ModalLoader.ensure(mod.modal)
        : Promise.resolve(true);
    pending[name] = Promise.all([cssPromise, modalPromise])
      .then(() =>
        mod.files.reduce((chain, src) => chain.then(() => injectScript(src)), Promise.resolve())
      )
      .then(() => {
        loaded[name] = true;
        try {
          window.JarvisPerf?.mark('lazy:' + name, {
            ms: Math.round(performance.now() - started),
          });
        } catch (_) {}
        return true;
      })
      .catch(err => {
        delete pending[name];
        console.warn('[ModuleLoader] Không nạp được ' + name + ':', err);
        if (!mod.silent && !toastShown[name] && typeof window.showToast === 'function') {
          toastShown[name] = true;
          window.showToast(
            'Không nạp được ' + (mod.label || name) + ' — kiểm tra kết nối mạng.',
            'danger'
          );
        }
        throw err;
      });
    return pending[name];
  }

  function installStub(moduleName, fnName) {
    const current = /** @type {any} */ (window[fnName]);
    if (typeof current === 'function' && !current.__jarvisStub) return; // đã có hàm thật
    const stub = function (...args) {
      return ensureModule(moduleName).then(() => {
        const real = /** @type {any} */ (window[fnName]);
        if (typeof real === 'function' && !real.__jarvisStub) return real.apply(window, args);
      });
    };
    stub.__jarvisStub = true;
    /** @type {any} */ (window)[fnName] = stub;
  }

  Object.keys(STUBS).forEach(name => STUBS[name].forEach(fn => installStub(name, fn)));

  const isNativeAndroid = Boolean(
    window.JarvisNativeBridge &&
    (window.JarvisNativeBridge.isNativeApp || window.JarvisNativeBridge.getItem)
  );
  if (isNativeAndroid) {
    const showMedButtons = () => {
      const btnH = document.getElementById('btn-open-max-medication');
      if (btnH) btnH.style.display = 'inline-flex';
      const btnS = document.getElementById('btn-sidebar-max-medication');
      if (btnS) btnS.style.display = 'flex';
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showMedButtons, { once: true });
    } else {
      showMedButtons();
    }
  }

  // Chỉ nạp lúc rảnh những module mà luồng nền thật sự cần: `sync` (auto-sync
  // Gist sau khi lưu key/cấu hình) và `rag` (ngữ cảnh RAG khi gửi tin, briefing,
  // export). TTS/Phiên dịch/Live/Briefing/Export chỉ tải khi người dùng có ý định mở;
  // `medication` chỉ tải ở nền khi chạy trong Android APK.
  const IDLE_PRELOAD = isNativeAndroid ? ['sync', 'rag', 'medication'] : ['sync', 'rag'];
  function preloadIdle() {
    IDLE_PRELOAD.forEach((name, idx) => {
      const run = () => ensureModule(/** @type {any} */ (name)).catch(() => {});
      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(run, { timeout: 4000 + idx * 1500 });
      } else {
        setTimeout(run, 2000 + idx * 1200);
      }
    });
  }

  // --- PREFETCH THEO Ý ĐỊNH ---
  // Chỉ cần rê chuột (desktop) hoặc chạm (mobile) vào nút mở tính năng là bắt
  // đầu tải partial + module, nên cú bấm thật gần như không phải chờ.
  const INTENT_MAP = {
    openTTSStudioModal: 'tts',
    openLiveTranslateModal: 'translate',
    openKnowledgeModal: 'rag',
    openCloudSyncModal: 'sync',
    openMedicationTab: 'medication',
    startLiveVoiceCall: 'live',
    openDailyBriefing: 'briefing',
    exportChatPDF: 'export',
    exportChatDoc: 'export',
    exportAllSessions: 'export',
  };
  const INTENT_FNS = Object.keys(INTENT_MAP);
  function prefetchOnIntent() {
    const selector =
      INTENT_FNS.map(fn => '[onclick*="' + fn + '"]').join(',') + ',#btn-open-settings';
    const trigger = event => {
      const target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      const el = target.closest(selector);
      if (!el) return;
      if (el.id === 'btn-open-settings') {
        window.ModalLoader?.preload?.('settings');
        return;
      }
      const attr = el.getAttribute('onclick') || '';
      for (const fn of INTENT_FNS) {
        if (attr.includes(fn)) {
          ensureModule(/** @type {any} */ (INTENT_MAP[fn])).catch(() => {});
          return;
        }
      }
    };
    ['pointerover', 'pointerdown', 'touchstart', 'focusin'].forEach(ev =>
      document.addEventListener(ev, trigger, { capture: true, passive: true })
    );
  }
  prefetchOnIntent();

  // --- LAZY CLASSIC SCRIPTS (Phase 1, A6: local-llm.js) ---
  const CLASSIC_LAZY = {
    'local-llm': { files: ['./js/local-llm.js?v=5'], label: 'LLM Offline' },
  };
  const classicLoaded = Object.create(null);
  const classicPending = Object.create(null);
  function injectClassic(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-classic-src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === '1') return resolve();
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error('Không tải được ' + src)), {
          once: true,
        });
        return;
      }
      const s = document.createElement('script');
      s.src = src;
      s.dataset.classicSrc = src;
      s.onload = () => {
        s.dataset.loaded = '1';
        resolve();
      };
      s.onerror = () => reject(new Error('Không tải được ' + src));
      document.body.appendChild(s);
    });
  }
  function ensureClassic(name) {
    const mod = CLASSIC_LAZY[name];
    if (!mod) return Promise.reject(new Error('Classic module không hỗ trợ: ' + name));
    if (classicLoaded[name]) return Promise.resolve(true);
    if (classicPending[name]) return classicPending[name];
    classicPending[name] = mod.files
      .reduce((chain, src) => chain.then(() => injectClassic(src)), Promise.resolve())
      .then(() => {
        classicLoaded[name] = true;
        delete classicPending[name];
        return true;
      })
      .catch(err => {
        delete classicPending[name];
        console.warn('[ModuleLoader] Không nạp được ' + name + ':', err);
        throw err;
      });
    return classicPending[name];
  }
  function ensureLocalLLM() {
    return ensureClassic('local-llm');
  }
  window.ensureClassic = ensureClassic;
  window.ensureLocalLLM = ensureLocalLLM;

  window.JarvisModules = {
    MODULES,
    ensureModule,
    isLoaded: name => !!loaded[name],
    preloadIdle,
  };
  window.ensureModule = ensureModule;

  if (document.readyState === 'complete') preloadIdle();
  else window.addEventListener('load', preloadIdle, { once: true });
})();
