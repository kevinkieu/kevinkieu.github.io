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
    sanitizer: {
      files: [
        { src: './assets/vendor/dompurify.min.js?v=1', type: 'classic' },
        './js/sanitize.js?v=1',
      ],
      label: 'HTML sanitizer',
      silent: true,
    },
    tts: {
      files: ['./js/tts-voices.js?v=1', './js/tts-audio-engine.js?v=1', './js/tts.js?v=78'],
      css: ['./css/tts.css?v=82'],
      modal: 'tts',
      label: 'TTS Studio',
    },
    translate: {
      files: ['./js/translate.js?v=81'],
      css: ['./css/translate.css?v=83'],
      modal: 'translate',
      label: 'Phiên dịch trực tiếp',
    },
    rag: {
      // hybrid-search.js trước rag.js: cung cấp BM25 + recency re-rank
      files: [
        './js/rag/hybrid-search.js?v=1',
        './js/rag/memory-graph.js?v=2',
        './js/rag/memory-dedup.js?v=2',
        './js/rag/embedding-engine.js?v=1',
        './js/rag/vector-search.js?v=1',
        './js/rag/chat-knowledge.js?v=1',
        './js/rag/memory-store.js?v=1',
        './js/rag-core.js?v=76',
        './js/memory-tiers.js?v=1',
        './js/rag/search-modal-controller.js?v=1',
        './js/rag/knowledge-ui.js?v=1',
        './js/rag/vector-store.js?v=1',
        './js/rag/doc-upload.js?v=1',
        './js/rag/knowledge-modal-controller.js?v=1',
        './js/rag.js?v=91',
        './js/rag/extraction-ui.js?v=1',
      ],
      css: ['./css/rag.css?v=84'],
      modal: 'rag',
      label: 'Trí nhớ RAG',
      // Nạp ngầm lúc rảnh: lỗi ở đây không nên bắn toast dọa người dùng.
      silent: true,
    },
    sync: {
      files: [
        './js/sync-settings-merge.js?v=1',
        './js/sync-merge-core.js?v=1',
        './js/sync-gist-transport.js?v=1',
        './js/sync-cloud-restore.js?v=1',
        './js/sync-gist-push.js?v=1',
        './js/sync-cloud-modal.js?v=1',
        './js/sync-cloud-controller.js?v=1',
        './js/sync-local-ahead.js?v=1',
        './js/sync-cloud-merge.js?v=1',
        './js/sync.js?v=166',
      ],
      modal: 'sync',
      label: 'Đồng bộ Gist',
    },
    factcheck: {
      files: ['./js/fact-check.js?v=2'],
      label: 'Kiểm chứng',
    },
    medication: {
      files: ['./js/medication-recurrence.js?v=1', './js/medication.js?v=78'],
      css: ['./css/medication.css?v=159'],
      modal: 'medication',
      label: 'Nhắc thuốc Max',
    },
    live: {
      files: ['./js/live-transcript.js?v=1', './js/live-audio.js?v=1', './js/live.js?v=87'],
      css: ['./css/live.css?v=86'],
      label: 'Gọi Live AI',
    },
    briefing: {
      files: ['./js/briefing.js?v=78'],
      modal: 'briefing',
      label: 'Bản tin ngày mới',
    },
    export: {
      files: ['./js/export.js?v=159'],
      label: 'Xuất & Sao lưu',
    },
    wallpaper: {
      files: ['./js/theme-wallpaper.js?v=1'],
      label: 'Ảnh nền & Dynamic Color',
      silent: true,
    },
    persona: {
      files: ['./js/persona-store.js?v=1'],
      label: 'Nhân vật & Danh tính',
      silent: true,
    },
    voiceMotion: {
      files: ['./js/voice-motion-prefs.js?v=1', './js/voice-motion-settings.js?v=1'],
      label: 'Giọng & Chuyển động',
      silent: true,
    },
    readerMode: {
      files: ['./js/reader-mode.js?v=1'],
      label: 'Chế độ đọc',
      silent: true,
    },
    mcpSettings: {
      files: ['./js/mcp-settings.js?v=1'],
      label: 'Quản lý MCP Servers',
      silent: true,
    },
    modalLifecycle: {
      files: ['./js/modal-lifecycle.js?v=1'],
      label: 'Modal lifecycle (close/Escape/focus-trap)',
      silent: true,
    },
    settingsModal: {
      files: ['./js/settings-modal-controller.js?v=1'],
      label: 'Cửa sổ Cài đặt',
      silent: true,
    },
    imageGen: {
      // ?v tăng khi đổi CSS/JS để phá cache immutable của Android WebView.
      files: ['./js/image-gen.js?v=3'],
      css: ['./css/image-gen.css?v=3'],
      label: 'Tạo ảnh SenseNova',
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
    live: ['startLiveVoiceCall', 'openLiveCallModal', 'closeLiveCallModal'],
    briefing: ['openDailyBriefing', 'generateDailyBriefing'],
    factcheck: ['factCheckMsg'],
    export: [
      'exportAllSessions',
      'exportChatDoc',
      'exportChatPDF',
      'saveOrShareBlob',
      'fallbackBrowserDownload',
      'copyRawText',
    ],
    persona: ['openCreateModal'],
    voiceMotion: ['initVoiceMotionPrefs', 'initVoiceMotionSettings'],
    readerMode: ['openReaderMode', 'closeReaderMode'],
    mcpSettings: ['openMcpServersModal', 'closeMcpServersModal'],
    settingsModal: ['openSettingsModal'],
    imageGen: ['openImageGen', 'runImageCommand', 'viewChatImage', 'downloadChatImage'],
  };

  const loaded = Object.create(null);
  const pending = Object.create(null);
  const toastShown = Object.create(null);
  const cssLoaded = Object.create(null);
  // B记住 taps của người dùng đang đợi module, phân biệt với lệnh nền (prefetch/idle)
  // tạo ra cùng một pending promise. Fix race: bấm tay trong khi nền đang tải
  // sẽ không bị "bảo thẹ" cờ userInitiated của lệnh nền.
  const userWaiting = Object.create(null);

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

  function injectScript(file) {
    const src = typeof file === 'string' ? file : file.src;
    const type = typeof file === 'string' ? 'module' : file.type || 'module';
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-module-src="' + src + '"]');
      if (existing) {
        if (existing.dataset.loaded === '1') return resolve();
        // Đã có thẻ script cùng nguồn nhưng chưa tải xong/đã lỗi: gỡ bỏ để tạo mới,
        // cho phép thử lại khi lần trước bị lỗi (tránh các listener không bao giờ bắn).
        existing.remove();
      }
      const s = document.createElement('script');
      if (type !== 'classic') s.type = 'module';
      s.src = src;
      s.dataset.moduleSrc = src;
      let settled = false;
      function markSettled() {
        settled = true;
      }
      s.onload = () => {
        markSettled();
        s.dataset.loaded = '1';
        resolve();
      };
      s.onerror = () => {
        markSettled();
        reject(new Error('Không tải được ' + src));
      };
      // Phòng khi module nạp xong nhưng ném lỗi khi đánh giá (trên WebView đôi khi
      // không bắn onload/onerror): timeout từ chối pending để ensureModule có thể
      // xóa pending và cho phép thử lại thay vì treo mãi.
      const timeout = setTimeout(() => {
        if (settled) return;
        markSettled();
        try {
          s.remove();
        } catch (_) {}
        reject(new Error('Hết thời gian nạp module: ' + src));
      }, 15000);
      document.body.appendChild(s);
    });
  }

  /**
   * Bảo đảm module đã nạp. Gọi nhiều lần chỉ tải một lần.
   * @param {'sanitizer'|'tts'|'translate'|'rag'|'sync'|'factcheck'|'medication'|'live'|'briefing'|'export'|'wallpaper'|'persona'|'voiceMotion'|'readerMode'} name
   */
  function ensureModule(name, userInitiated = false) {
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
      .then(async () => {
        for (const file of mod.files) await injectScript(file);
      })
      .then(() => {
        delete userWaiting[name];
        if (name === 'rag') delete window.__jarvisLastRagError;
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
        if (name === 'rag') window.__jarvisLastRagError = err.message;
        const wasUserWaiting = userWaiting[name];
        delete userWaiting[name];
        console.warn('[ModuleLoader] Không nạp được ' + name + ':', err);
        const msg = 'Không nạp được ' + (mod.label || name) + ' — kiểm tra kết nối mạng.';
        // Người dùng đang đợi (qua stub) -> luôn hiện cảnh báo compact,
        // bất kể lệnh nào tạo ra pending promise (fix race nền ↔ bấm tay).
        if ((userInitiated || wasUserWaiting) && typeof window.ragWarning?.show === 'function') {
          window.ragWarning.show(msg);
        } else if (!mod.silent && !toastShown[name] && typeof window.showToast === 'function') {
          toastShown[name] = true;
          window.showToast(msg, 'danger');
        }
        throw err;
      });
    return pending[name];
  }

  function installStub(moduleName, fnName) {
    const current = /** @type {any} */ (window[fnName]);
    if (typeof current === 'function' && !current.__jarvisStub) return; // đã có hàm thật
    const stub = function (...args) {
      userWaiting[moduleName] = true;
      return ensureModule(moduleName, true)
        .then(() => {
          delete userWaiting[moduleName];
          const real = /** @type {any} */ (window[fnName]);
          if (typeof real === 'function' && !real.__jarvisStub) return real.apply(window, args);
          // ensureModule đã resolve nhưng hàm thật vẫn là stub (hoặc thiếu): coi là nạp thất bại.
          const msg = moduleName + ' chưa sẵn sàng sau khi nạp — thử lại hoặc kiểm tra kết nối.';
          console.error('[Stub] ' + moduleName + '(' + fnName + ') vẫn là stub sau khi nạp xong.');
          if (typeof window.ragWarning?.show === 'function') window.ragWarning.show(msg);
          else if (typeof window.showToast === 'function') window.showToast(msg, 'danger');
          return undefined;
        })
        .catch(err => {
          delete userWaiting[moduleName];
          // Cảnh báo đã được hiện trong ensureModule; swallow để không bị unhandled rejection.
          console.warn('[Stub] ' + moduleName + ' chưa sẵn sàng:', err);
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
  const IDLE_PRELOAD = isNativeAndroid
    ? ['sync', 'rag', 'medication', 'wallpaper', 'persona', 'modalLifecycle']
    : ['sync', 'rag', 'wallpaper', 'persona', 'modalLifecycle'];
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
    openImageGen: 'imageGen',
    runImageCommand: 'imageGen',
    openTTSStudioModal: 'tts',
    openLiveTranslateModal: 'translate',
    openKnowledgeModal: 'rag',
    openCloudSyncModal: 'sync',
    openMedicationTab: 'medication',
    openMedicationModal: 'medication',
    openMaxFormModal: 'medication',
    startLiveVoiceCall: 'live',
    openLiveCallModal: 'live',
    openDailyBriefing: 'briefing',
    exportChatPDF: 'export',
    exportChatDoc: 'export',
    exportAllSessions: 'export',
    openCreateModal: 'persona',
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
        ensureModule(/** @type {any} */ ('wallpaper')).catch(() => {});
        ensureModule(/** @type {any} */ ('settingsModal')).catch(() => {});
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

  window.JarvisModules = {
    MODULES,
    ensureModule,
    isLoaded: name => !!loaded[name],
    preloadIdle,
  };
  window.ensureModule = ensureModule;
  window.ensureSanitizer = () => ensureModule('sanitizer');

  if (document.readyState === 'complete') preloadIdle();
  else window.addEventListener('load', preloadIdle, { once: true });
})();
