/* ==========================================================================
   Jarvis AI - Main Application Core (Chat, Sessions, Models & Controllers)
   ========================================================================== */

// $ / $$ / ls / ss / GoogleGenAI: do js/globals.js khai báo (nạp trước file này).
// ==========================================================================
// ALIAS MODEL REGISTRY
// Dữ liệu model + thinking levels đã tách sang js/model-registry.js (nạp trước
// file này trong index.html). Alias dưới đây giữ nguyên mọi tham chiếu cũ.
// ==========================================================================
const AUX_FALLBACK_MODELS = window.AUX_FALLBACK_MODELS;
const THINKING_LEVELS_BY_MODEL = window.THINKING_LEVELS_BY_MODEL;
const THINKING_LEVEL_LABELS = window.THINKING_LEVEL_LABELS;
const DEFAULT_THINKING_LEVELS = window.DEFAULT_THINKING_LEVELS;
const getModelThinkingLevels = window.getModelThinkingLevels;
const resolveThinkingLevel = window.resolveThinkingLevel;
const NVIDIA_DEFAULT_PROXY = window.NVIDIA_DEFAULT_PROXY;
const COMPAT_PROVIDERS = window.COMPAT_PROVIDERS;
const COMPAT_MODEL_OPTS = window.COMPAT_MODEL_OPTS;
const EXPLABS_MODELS = window.EXPLABS_MODELS;
const buildReasoningPayload = window.buildReasoningPayload;
const buildNvidiaThinking = window.buildNvidiaThinking;
const resolveCompatProvider = window.resolveCompatProvider;

// ==========================================================================
// ALIAS CHAT RENDER
// Phần render lịch sử chat đã tách sang js/chat-render.js (nạp trước file này).
// Alias cùng tên giữ nguyên mọi tham chiếu cũ trong app.js.
// ==========================================================================
const thinkingStats = window.thinkingStats;
const buildThinkingDetailsHtml = window.buildThinkingDetailsHtml;
const mergeThinkingSegments = window.mergeThinkingSegments;
const mergeAdjacentThinkingBlocks = window.mergeAdjacentThinkingBlocks;
const renderMsgContent = window.renderMsgContent;
const appendMsg = window.appendMsg;
const captureChatScroll = window.captureChatScroll;
const restoreChatScroll = window.restoreChatScroll;
const reRenderHistory = window.reRenderHistory;
const stripThinkingForCopy = window.stripThinkingForCopy;
const isThinkingHidden = window.isThinkingHidden;
// Đã tách sang js/chat-format.js nhưng vẫn dùng tên ngắn trong file này
const createStreamRenderer = window.createStreamRenderer;
const formatThinkingResponse = window.formatThinkingResponse;
const formatFinalThinkingResponse = window.formatFinalThinkingResponse;
const formatUpstreamError = window.formatUpstreamError;

// [escapeHtml: do js/globals.js khai báo]

// [Đã tách sang js/cipher.js: obfuscateKey / deobfuscateKey / sanitizeSessionForBackup]

SAFETY = [
  'HARM_CATEGORY_HARASSMENT',
  'HARM_CATEGORY_HATE_SPEECH',
  'HARM_CATEGORY_SEXUALLY_EXPLICIT',
  'HARM_CATEGORY_DANGEROUS_CONTENT',
  'HARM_CATEGORY_CIVIC_INTEGRITY',
].map(category => ({ category, threshold: 'BLOCK_NONE' }));

// [getNowTime24h: do js/globals.js khai báo]

// [formatGoogleApiError: do js/globals.js khai báo]

// Chỉ trích xuất từ khóa tìm kiếm web khi người dùng bọc trong cặp dấu #từ khóa#.
// Dấu ngoặc kép chỉ còn là nhấn mạnh; # không bị markdown gạch ngang và rất hiếm khi xuất hiện trong câu văn.
const extractHashKeywords = t => {
  const m = Array.from((t || '').matchAll(/(?:^|[^\w#])#([^#\n]+)#(?!#)/g))
    .map(x => x[1].trim())
    .filter(Boolean);
  return m.length ? m.join(' ') : null;
};

// --- SEARCH CACHE ENGINE (Đã chuyển sang js/tools.js) ---

// --- FONT SIZE CONTROLLER (P2: đọc từ reading prefs) ---
let currentFontSize = 16;
try {
  if (window.JarvisReadingPrefs && typeof window.JarvisReadingPrefs.getPrefs === 'function') {
    currentFontSize = window.JarvisReadingPrefs.getPrefs().fontSize;
  } else {
    currentFontSize = parseInt(ls.getItem('chat_font_size') || '16', 10);
  }
} catch (_) {}
const applyFontSize = sz => {
  if (window.JarvisReadingPrefs && typeof window.JarvisReadingPrefs.applyFontSize === 'function') {
    currentFontSize = window.JarvisReadingPrefs.applyFontSize(sz, true);
    return currentFontSize;
  }
  currentFontSize = Math.min(Math.max(sz, 14), 20);
  document.documentElement.style.setProperty('--chat-font-size', currentFontSize + 'px');
  ls.setItem('chat_font_size', String(currentFontSize));
  if ($('font-size-label')) $('font-size-label').innerText = currentFontSize + 'px';
  const slider = document.getElementById('chat-font-size-slider');
  if (slider) slider.value = String(currentFontSize);
  return currentFontSize;
};
try {
  applyFontSize(currentFontSize);
} catch (_) {}

// --- READER MODE (P2) ---
window.openReaderMode = function (i) {
  const chatHistoryAny = /** @type {any} */ (window.chatHistory);
  const history =
    typeof chatHistoryAny === 'function'
      ? chatHistoryAny()
      : Array.isArray(chatHistoryAny)
        ? chatHistoryAny
        : [];
  const msg = history && history[i];
  if (!msg || msg.role !== 'model') return;
  let overlay = document.getElementById('reader-mode-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'reader-mode-overlay';
    overlay.className = 'reader-overlay';
    overlay.innerHTML = `
      <div class="reader-backdrop" data-close="1"></div>
      <div class="reader-panel" role="dialog" aria-modal="true" aria-label="Chế độ đọc">
        <div class="reader-toolbar">
          <span class="reader-title">📖 Chế độ đọc</span>
          <button class="reader-close" aria-label="Đóng" title="Đóng (Esc)">✕</button>
        </div>
        <div class="reader-content"></div>
      </div>
    `;
    document.body.appendChild(overlay);
    const closeBtn = overlay.querySelector('.reader-close');
    if (closeBtn) closeBtn.onclick = closeReaderMode;
    const backdrop = overlay.querySelector('.reader-backdrop');
    if (backdrop) backdrop.onclick = closeReaderMode;
  }
  const contentEl = overlay.querySelector('.reader-content');
  if (contentEl) {
    contentEl.innerHTML = '';
    const text = msg.text || '';
    if (typeof window.renderMsgContent === 'function') {
      window.renderMsgContent(contentEl, text).catch(() => {
        contentEl.innerHTML =
          typeof escapeHtml === 'function' ? escapeHtml(text).replace(/\n/g, '<br>') : text;
      });
    } else {
      contentEl.innerHTML =
        typeof escapeHtml === 'function' ? escapeHtml(text).replace(/\n/g, '<br>') : text;
    }
  }
  overlay.style.display = 'flex';
  document.body.classList.add('reader-open');
  setTimeout(() => {
    const cb = overlay.querySelector('.reader-close');
    if (cb) cb.focus();
  }, 0);
};

function closeReaderMode() {
  const overlay = document.getElementById('reader-mode-overlay');
  if (overlay) overlay.style.display = 'none';
  document.body.classList.remove('reader-open');
}
window.closeReaderMode = closeReaderMode;

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const overlay = document.getElementById('reader-mode-overlay');
    if (overlay && overlay.style.display !== 'none') closeReaderMode();
  }
});

// --- STREAM RENDERER WITH REQUEST ANIMATION FRAME ---
// --- REASONING ACCORDION & THINKING FORMATTER (GEMINI & DEEPSEEK) ---
// --- EXPORT & TOOLS PROXIES (Đã chuyển sang js/export.js và js/tools.js) ---

// [Đã tách sang js/api-keys.js: render container 10 API keys + init + handlers]
// cfgMap owned by key-config-sync.js (SYSTEM_CFG_MAP + buildCfgMap + dynamic) — single source of truth.

// Rút gọn lỗi thô của provider: OpenRouter thường trả metadata.raw là 1 khối JSON
// (vd Google: {"error":{"code":503,"message":"...","status":"UNAVAILABLE"}}).
// Chỉ lấy message + mã lỗi để toast gọn, không dump cả JSON vào thông báo.
if (typeof formatUpstreamError !== 'undefined') window.formatUpstreamError = formatUpstreamError;

// [Đã tách sang js/api-keys.js: initAPIKeys / initExternalConfigs + 3 button handlers + auto-init]
// [Đã tách sang js/database.js: IndexedDB engine (db, initDB, saveToDB, getAllFromDB, clearAllDB, file/TTS stores)]
// Giữ lại: appSyncSessionsToNative (native-only) + expose window.db/getDB do js/database.js gán khi initDB xong
let _nativeSyncTimer = null;

// --- OFFLINE QUEUE UI ALIASES (js/offline-queue-ui.js) ---
const appRenderPendingQueue = window.renderPendingQueue;
const appFlushOfflineQueue = window.flushOfflineQueue;
const dropQueuedItem = window.dropQueuedItem;
const sendQueuedNow = window.sendQueuedNow;

// --- HANDS-FREE ALIASES (js/hands-free.js) ---
const appStopHandsFreeVoice = window.stopHandsFreeVoice;
const appProcessHandsFreeAudioBlob = window.processHandsFreeAudioBlob;
const appStartHandsFreeRecorder = window.startHandsFreeRecorder;
const appCommitAndSendHandsFree = window.commitAndSendHandsFree;
const appToggleHandsFreeVoice = window.toggleHandsFreeVoice;

// --- MESSAGE TTS ALIASES (js/message-tts.js) ---
const appStopCurrentSpeaking = window.stopCurrentSpeaking;
const appPlayTextAudio = window.playTextAudio;

// --- SESSION MANAGER ALIASES (js/session-manager.js) ---
const appTryAutoNameSession = window.tryAutoNameSession;
const appRenderCompactSummary = window.renderCompactSummary;
const appCondenseSessionMemory = window.condenseSessionMemory;
const appRenderTabs = window.renderTabs;
const appRenderFolders = window.renderFolders;
const appLoadSess = window.loadSess;
const appNewSess = window.newSess;
const appSwitchSess = window.switchSess;
const appSessionMatchesFilter = window.sessionMatchesFilter;
const appRenderSel = window.renderSel;

// --- DATABASE ALIASES (js/database.js) ---
// database.js là IIFE (module), saveToDB/deleteFromDB không leak ra global scope.
// app.js (module) dùng bare name → phải alias từ window (database.js nạp trước app.js).
const saveToDB = window.saveToDB;
const deleteFromDB = window.deleteFromDB;
const getAllFromDB = window.getAllFromDB;
const initDB = window.initDB;
const clearAllDB = window.clearAllDB;

// --- UI NOTIFY ALIASES (js/ui-notify.js) ---
const showToast = window.showToast;
const notifyUser = window.notifyUser;

// --- CHAT UI HELPERS ALIASES (js/chat-ui-helpers.js) ---
const updateThinkingVisibility = window.updateThinkingVisibility;

// --- NATIVE SYNC ALIASES (js/native-sync.js) ---
const appSyncSessionsToNative = window.syncSessionsToNative;
const appUpdateConfig = window.updateConfig;
const appScheduleAutoSync = window.scheduleAutoSync;

// --- DOM REFERENCES ---
// Đảm bảo Svelte island đã mount trước khi đọc DOM (WebView cũ có thể chạy app.js sớm).
async function __ensureJarvisIslandMounted() {
  // Chờ island bundle (dist có thể nạp app bundle trước island) sẵn sàng.
  if (!window.__jarvisIslandReady) {
    await new Promise(resolve => {
      const handler = () => {
        window.removeEventListener('jarvis:island-ready', handler);
        resolve();
      };
      window.addEventListener('jarvis:island-ready', handler);
      setTimeout(() => {
        window.removeEventListener('jarvis:island-ready', handler);
        resolve();
      }, 2000);
    });
  }
  const t0 = Date.now();
  while (typeof window.mountJarvisSidebar !== 'function' && Date.now() - t0 < 1000) {
    await new Promise(r => setTimeout(r, 16));
  }
  const tryMount = (rootId, checkId, fnName) => {
    try {
      const root = document.getElementById(rootId);
      const already = checkId ? document.getElementById(checkId) : null;
      if (root && !already && typeof window[fnName] === 'function') {
        const mountFn = /** @type {any} */ (window[fnName]);
        mountFn();
      }
    } catch (_) {}
  };
  tryMount('sidebar-root', 'session-select', 'mountJarvisSidebar');
  tryMount('chat-view-root', 'chat-container', 'mountJarvisChatView');
  tryMount('composer-root', 'user-input', 'mountJarvisComposer');
  tryMount('side-panel-root', 'btn-toggle-side-panel', 'mountJarvisSidePanel');
  tryMount('svelte-root', 'toggle-sidebar-btn', 'mountJarvisIsland');
  const t1 = Date.now();
  while (!document.getElementById('session-select') && Date.now() - t1 < 1000) {
    await new Promise(r => setTimeout(r, 16));
  }
}
__ensureJarvisIslandMounted();

// Phase 2: #user-input/#send-button nay do island Svelte (Composer.svelte) sở
// hữu, mount SAU script này -> dùng getter lazy, không bắt giữ element cũ.
const DOM_ID_MAP = {
  chat: 'chat-container',
  fileUpload: 'file-upload',
  previewBox: 'image-preview-container',
  previewGrid: 'image-preview-grid',
  textFileList: 'text-files-list',
  clearFilesBtn: 'clear-all-images',
  fileCount: 'file-count',
  toast: 'toast',
  selSession: 'session-select',
  sysInst: 'system-instruction-input',
  globContext: 'global-context-input',
  model: 'model-select',
  engineSel: 'engine-select',
  toggleGlob: 'toggle-global-context',
  toggleSearch: 'toggle-search',
  searchEngineBox: 'search-engine-box',
  searchEngineSel: 'search-engine-select',
  toggleMemory: 'toggle-memory',
  contextMsgCount: 'context-message-count',
  toggleAutoSummary: 'toggle-auto-summary',
  compactThreshold: 'compact-message-threshold',
  btnManualCompact: 'btn-manual-compact',
  compactStatusMsg: 'compact-status-msg',
  compactSummaryPreview: 'compact-summary-preview',
  btnResummarizeCompact: 'btn-resummarize-compact',
  btnClearCompact: 'btn-clear-compact',
  toggleRagEmbedding: 'toggle-rag-embedding',
  btnToggleSessionMem: 'btn-toggle-session-memory',
  sessionMemState: 'session-memory-state',
  btnToggleRag: 'btn-toggle-rag-memory',
  ragMemoryState: 'rag-memory-state',
  thinking: 'thinking-level',
  searchInput: 'search-chat-input',
  scrollTopBtn: 'scroll-to-top',
  snippetsContainer: 'snippets-container',
  btnToggleSnippets: 'btn-toggle-snippets',
  btnFileLibrary: 'btn-file-library',
  btnAddUrl: 'btn-add-url',
  btnTheme: 'btn-theme',
  tabsContainer: 'tabs-container',
  input: 'user-input',
  sendBtn: 'send-button',
};
const DOM_OVERRIDES = {};
const DOM_FALLBACKS = {
  snippetsContainer: { style: {}, innerHTML: '' },
  btnToggleSnippets: { addEventListener: () => {}, onclick: null },
  btnFileLibrary: { addEventListener: () => {}, click: () => {}, onclick: null },
  btnAddUrl: { addEventListener: () => {}, click: () => {}, onclick: null },
};
const DOM = new Proxy(DOM_OVERRIDES, {
  get(target, prop) {
    if (typeof prop === 'symbol') return target[prop];
    if (Object.prototype.hasOwnProperty.call(target, prop)) return target[prop];
    if (
      prop === 'folderSelect' ||
      prop === 'btnNewFolder' ||
      prop === 'btnDeleteFolder' ||
      prop === 'apiKeySel'
    )
      return null;
    const id = DOM_ID_MAP[prop];
    if (id) {
      const el = document.getElementById(id);
      if (el) return el;
      if (DOM_FALLBACKS[prop]) return DOM_FALLBACKS[prop];
      return null;
    }
    return undefined;
  },
  set(target, prop, value) {
    target[prop] = value;
    return true;
  },
  has(target, prop) {
    return true;
  },
});

// --- NGƯỠNG TIN NHẮN TỰ ĐỘNG NÉN NGỮ CẢNH (lưu vào localStorage) ---
let autoSummaryThreshold = parseInt(ls.getItem('jarvis_auto_summary_threshold') || '16', 10);
if (!Number.isFinite(autoSummaryThreshold) || autoSummaryThreshold < 6) autoSummaryThreshold = 16;
if (autoSummaryThreshold > 200) autoSummaryThreshold = 200;
function wireCompactSettingsUI() {
  if (DOM.compactThreshold && !DOM.compactThreshold.dataset.wired) {
    DOM.compactThreshold.dataset.wired = '1';
    DOM.compactThreshold.value = autoSummaryThreshold;
    DOM.compactThreshold.addEventListener('change', () => {
      const v = parseInt(DOM.compactThreshold.value, 10);
      if (Number.isFinite(v) && v >= 6 && v <= 200) {
        autoSummaryThreshold = v;
        ls.setItem('jarvis_auto_summary_threshold', String(v));
      } else {
        DOM.compactThreshold.value = autoSummaryThreshold;
      }
    });
  }
  if (DOM.btnManualCompact && !DOM.btnManualCompact.dataset.wired) {
    DOM.btnManualCompact.dataset.wired = '1';
    DOM.btnManualCompact.addEventListener('click', async () => {
      const cs = sessions.find(x => x.id === activeId);
      if (!cs) {
        showToast('⚠️ Chưa có phiên nào đang mở!', 'warning');
        return;
      }
      if (!chatHistory || chatHistory.length < 4) {
        showToast('⚠️ Cần ít nhất 4 tin nhắn để nén ngữ cảnh!', 'warning');
        return;
      }
      const label = DOM.btnManualCompact.innerHTML;
      DOM.btnManualCompact.disabled = true;
      DOM.btnManualCompact.innerHTML = '⏳ Đang nén ngữ cảnh...';
      if (DOM.compactStatusMsg)
        DOM.compactStatusMsg.textContent = 'Đang tóm tắt các tin nhắn cũ...';
      const ok = await appCondenseSessionMemory(cs, true);
      DOM.btnManualCompact.disabled = false;
      DOM.btnManualCompact.innerHTML = label;
      if (DOM.compactStatusMsg)
        DOM.compactStatusMsg.textContent = ok
          ? '✅ Đã cập nhật bộ nhớ tóm tắt cho phiên này.'
          : '⚠️ Chưa nén được — cần Google API Key hoặc phiên chưa đủ tin nhắn.';
    });
  }
  if (DOM.btnResummarizeCompact && !DOM.btnResummarizeCompact.dataset.wired) {
    DOM.btnResummarizeCompact.dataset.wired = '1';
    DOM.btnResummarizeCompact.addEventListener('click', async () => {
      const cs = sessions.find(x => x.id === activeId);
      if (!cs) {
        showToast('⚠️ Chưa có phiên nào đang mở!', 'warning');
        return;
      }
      if (!chatHistory || chatHistory.length < 4) {
        showToast('⚠️ Cần ít nhất 4 tin nhắn để tóm tắt lại!', 'warning');
        return;
      }
      const label = DOM.btnResummarizeCompact.innerHTML;
      const oldSummary = cs.summaryMemory;
      const oldLastCond = cs.lastCondensedLength;
      DOM.btnResummarizeCompact.disabled = true;
      DOM.btnResummarizeCompact.innerHTML = '⏳ Đang tóm tắt...';
      if (DOM.compactStatusMsg)
        DOM.compactStatusMsg.textContent = 'Đang tóm tắt lại toàn bộ hội thoại...';
      cs.summaryMemory = '';
      cs.lastCondensedLength = 0;
      const ok = await appCondenseSessionMemory(cs, true);
      if (!ok) {
        cs.summaryMemory = oldSummary;
        cs.lastCondensedLength = oldLastCond;
        await saveToDB(cs);
      }
      DOM.btnResummarizeCompact.disabled = false;
      DOM.btnResummarizeCompact.innerHTML = label;
      if (!ok && DOM.compactStatusMsg)
        DOM.compactStatusMsg.textContent = '⚠️ Nén thất bại — đã khôi phục bộ nhớ cũ.';
    });
  }
  if (DOM.btnClearCompact && !DOM.btnClearCompact.dataset.wired) {
    DOM.btnClearCompact.dataset.wired = '1';
    DOM.btnClearCompact.addEventListener('click', async () => {
      const cs = sessions.find(x => x.id === activeId);
      if (!cs) {
        showToast('⚠️ Chưa có phiên nào đang mở!', 'warning');
        return;
      }
      if (!cs.summaryMemory && !cs.lastCondensedLength) {
        showToast('Phiên này chưa có bộ nhớ tóm tắt.', 'info');
        return;
      }
      cs.summaryMemory = '';
      cs.lastCondensedLength = 0;
      await saveToDB(cs);
      appRenderCompactSummary();
      if (DOM.compactStatusMsg)
        DOM.compactStatusMsg.textContent = 'Đã xoá bộ nhớ tóm tắt của phiên này.';
      showToast('🗑️ Đã xoá bộ nhớ tóm tắt!', 'success');
    });
  }
}
wireCompactSettingsUI();

// --- SỐ TIN NHẮN NGỮ CẢNH GỬI ĐI KÈM CHO generateContentStream (lưu vào localStorage) ---
let contextMsgCount = parseInt(ls.getItem('jarvis_context_messages') || '10', 10);
if (!contextMsgCount || contextMsgCount < 1) contextMsgCount = 10;
if (DOM.contextMsgCount) {
  DOM.contextMsgCount.value = contextMsgCount;
  DOM.contextMsgCount.addEventListener('change', () => {
    const v = parseInt(DOM.contextMsgCount.value, 10);
    if (Number.isFinite(v) && v >= 1 && v <= 200) {
      contextMsgCount = v;
      ls.setItem('jarvis_context_messages', String(contextMsgCount));
    } else {
      DOM.contextMsgCount.value = contextMsgCount;
    }
  });
}

// --- GOOGLE KEY SLOT HELPERS (replaces DOM.apiKeySel) ---
const GOOGLE_SLOT_KEY = 'jarvis_selected_google_slot';
function getGoogleKeySlot() {
  return ls.getItem(GOOGLE_SLOT_KEY) || 'auto';
}
function setGoogleKeySlot(val) {
  ls.setItem(GOOGLE_SLOT_KEY, val);
  // Sync unified key-pool-select if it's currently showing Google keys
  const kpSel = $('key-pool-select');
  if (kpSel && activeKeyPoolKind() === 'google') {
    if ([...kpSel.options].some(o => o.value === val)) kpSel.value = val;
  }
}

// Helper to get active key pool kind (mirrors api-keys.js)
// Ưu tiên data-provider của option trong #model-select (optgroup), fallback resolveCompatProvider
function activeKeyPoolKind() {
  const model = (DOM.model?.value || '').trim();
  if (typeof window.DynamicProviders?.getSelectedModelProvider === 'function') {
    const providerFromSelect = window.DynamicProviders.getSelectedModelProvider();
    if (providerFromSelect) return providerFromSelect;
  }
  const compat =
    typeof window.resolveCompatProvider === 'function' ? window.resolveCompatProvider(model) : null;
  if (compat && compat.provider) return compat.provider.id;
  const expModels = Array.isArray(window.EXPLABS_MODELS) ? window.EXPLABS_MODELS : [];
  return expModels.includes(model) ? 'explabs' : 'google';
}

// Export for quota.js and other modules
if (typeof getGoogleKeySlot !== 'undefined') window.getGoogleKeySlot = getGoogleKeySlot;
if (typeof setGoogleKeySlot !== 'undefined') window.setGoogleKeySlot = setGoogleKeySlot;
if (typeof activeKeyPoolKind !== 'undefined') window.activeKeyPoolKind = activeKeyPoolKind;

// Global bindings & live proxies for modular access across js/live.js, js/arena.js, js/tts.js, js/quota.js, js/medication.js
if (typeof DOM !== 'undefined') window.DOM = DOM;
if (typeof SAFETY !== 'undefined') window.SAFETY = SAFETY;
if (typeof FLASH_LITE_MODEL !== 'undefined') window.FLASH_LITE_MODEL = FLASH_LITE_MODEL;
// [window.DB_NAME / STORE_NAME / FILE_STORE / TTS_STORE: do js/database.js expose]
window.getSessionApiKey = (cs, forceRotate) => getSessionApiKey(cs, forceRotate);
// DEBUG: gọi jarvisDebug() trong Console để lấy số liệu chẩn đoán.
// (Không dùng copy() vì app đã định nghĩa window.copy riêng cho nút Copy Code.)
window.jarvisDebug = () => console.log(JSON.stringify(window.__jarvisTurnDebug || null, null, 1));

// [window.fallbackBrowserDownload / export*: do js/export.js + module-loader expose]
// [window.saveToDB / getAllFromDB / clearAllDB / initDB / getDB: do js/database.js expose]
window.switchSess = id => appSwitchSess(id);
window.renderSel = () => appRenderSel();
window.updateTokenCount = () => updateTokenCount();
window.newSess = () => appNewSess();

// --- TIỆN ÍCH CUỘN VÀ KÉO NGANG BẰNG CHUỘT TRÊN PC (HORIZONTAL MOUSE WHEEL & SAFE GRAB SCROLL) ---
window.enableHorizontalScrollAndDrag(DOM.tabsContainer);
window.enableHorizontalScrollAndDrag(document.querySelector('.input-tools-scroll'));
window.enableHorizontalScrollAndDrag($('image-preview-grid'));

// window.apiKeys / window.globalKeyIndex owned by globals.js (single source of truth) — do not redefine here.
Object.defineProperty(window, 'liveKeyIndex', {
  get: () => liveKeyIndex,
  set: v => {
    liveKeyIndex = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'liveRetryCount', {
  get: () => liveRetryCount,
  set: v => {
    liveRetryCount = v;
  },
  configurable: true,
});
// OpenRouter 5-key state: js/api-keys.js gán qua setter, app.js đọc qua getter
// (không được tham chiếu window.* trong getter/setter của chính nó → đệ quy vô hạn).
Object.defineProperty(window, 'openRouterKeys', {
  get: () => openRouterKeys,
  set: v => {
    openRouterKeys = Array.isArray(v) ? v : [];
  },
  configurable: true,
});
Object.defineProperty(window, 'openRouterKeyIndex', {
  get: () => openRouterKeyIndex,
  set: v => {
    openRouterKeyIndex = Number(v) || 0;
  },
  configurable: true,
});
// [window.db: do js/database.js gán trực tiếp khi initDB xong]
Object.defineProperty(window, 'oLay', {
  get: () => oLay,
  set: v => {
    oLay = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'filesData', {
  get: () => filesData,
  set: v => {
    filesData = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'txtContent', {
  get: () => txtContent,
  set: v => {
    txtContent = v;
  },
  configurable: true,
});
// [window.deobfuscateKey / obfuscateKey: do js/cipher.js expose]

// --- PROMPT LIBRARY & COMMAND PALETTE (Đã chuyển sang js/commands.js) ---

// --- SWIPE GESTURES FOR MOBILE ---
let touchStartX = 0,
  touchStartY = 0;
window.addEventListener(
  'touchstart',
  e => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  },
  { passive: true }
);

window.addEventListener(
  'touchend',
  e => {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    if (touchStartX < 40 && diffX > 70 && Math.abs(diffY) < 60) {
      $('sidebar').classList.add('active');
      $('sidebar-overlay').classList.add('active');
    }
    if ($('sidebar').classList.contains('active') && diffX < -70 && Math.abs(diffY) < 60) {
      $('sidebar').classList.remove('active');
      $('sidebar-overlay').classList.remove('active');
    }
  },
  { passive: true }
);

// --- LOCAL FALLBACK TITLE GENERATOR ---
// --- AUTO-NAME SESSION ---
// --- CONVERSATION BRANCHING (RẼ NHÁNH HỘI THOẠI) ---
// --- FEATURE 2: DAILY BRIEFING (Đã chuyển sang js/briefing.js) ---

// --- FEATURE 3: HANDS-FREE VOICE FLOW CONTROLLER (HARDWARE-GRADE getUserMedia + GEMINI STT) ---
let isHandsFreeActive = false;
let isHandsFreeSpeaking = false;
let handsFreeMediaStream = null;
let handsFreeAudioCtx = null;
let handsFreeAnalyser = null;
let handsFreeRecorder = null;
let handsFreeAudioChunks = [];
let handsFreeVadInterval = null;
let isHandsFreeUserTalking = false;
let handsFreeSpeechStartTime = 0;
let handsFreeTranscribeController = null;

// Hands-Free triggers
const btnHandsFreeVoice = $('btn-hands-free-voice');
if (btnHandsFreeVoice) btnHandsFreeVoice.onclick = () => appToggleHandsFreeVoice();

const btnToggleHfChip = $('btn-toggle-hands-free-chip');
if (btnToggleHfChip) btnToggleHfChip.onclick = () => appToggleHandsFreeVoice();

const btnStopHf = $('btn-stop-hands-free');
if (btnStopHf)
  btnStopHf.onclick = () => {
    if (typeof window.isLiveActive === 'function' && window.isLiveActive()) {
      if (typeof window.endLiveCall === 'function') window.endLiveCall();
    } else {
      appToggleHandsFreeVoice(false);
    }
  };

const btnSendHf = $('btn-send-hands-free');
if (btnSendHf) btnSendHf.onclick = () => appCommitAndSendHandsFree();

// --- COLOR TAGS CONTROLLER ---
initColorTags();

// [Quản lý Key Quota Tracker đã được chuyển sang js/quota.js]

window.selectKeySlotQuick = slotIndex => {
  const val = String(slotIndex - 1);
  setGoogleKeySlot(val);
  const cs = sessions.find(x => x.id === activeId);
  if (cs) {
    let manualKey = (
      ls.getItem(`jarvis_api_${slotIndex}`) ||
      ls.getItem(`huanmu_api_${slotIndex}`) ||
      ''
    ).trim();
    if (manualKey.startsWith('JVENC_') || manualKey.startsWith('ENC_'))
      manualKey = deobfuscateKey(manualKey);
    cs.assignedApiKey = manualKey;
    cs.keySel = val;
    saveToDB(cs);
  }
  window.updateKeyQuotaUI();
  showToast(`🔑 Đã chuyển sang Key #${slotIndex}!`, 'info');
};

const getSessionApiKey = (cs, forceRotate = false) => {
  const sel = cs?.keySel ?? getGoogleKeySlot();
  if (sel !== 'auto') {
    let manualKey = (
      ls.getItem(`jarvis_api_${parseInt(sel) + 1}`) ||
      ls.getItem(`huanmu_api_${parseInt(sel) + 1}`) ||
      ''
    ).trim();
    if (manualKey.startsWith('JVENC_') || manualKey.startsWith('ENC_'))
      manualKey = deobfuscateKey(manualKey);
    return manualKey;
  }

  // Kiểm tra model đang sử dụng có phải 20 RPD (Hydrogen, 3.6 hoặc 3.8 Flash) không:
  const activeModEl = $('model-select');
  const activeMod = activeModEl ? activeModEl.value : 'gemini-4-hydrogen';
  const flashBucket = window.getFlashModelBucket(activeMod); // 'hydrogen' | '3.8' | '3.6' | null
  const shouldAvoidExhausted = ls.getItem('jarvis_skip_exhausted_keys') !== 'false';

  // Nếu không forceRotate và phiên đã gán key (Interactions API cần giữ key cố định cho interactionId):
  if (!forceRotate && cs?.assignedApiKey && apiKeys.includes(cs.assignedApiKey)) {
    if (!flashBucket || !shouldAvoidExhausted) {
      return cs.assignedApiKey;
    }
    const assignedSlot = window.findSlotIndexForKey(cs.assignedApiKey);
    if (window.getKeyUsageCount(assignedSlot, flashBucket) < 20) {
      return cs.assignedApiKey;
    }
  }

  if (apiKeys.length) {
    // 1. Lọc danh sách các key hợp lệ cho riêng model này
    let candidates = [...apiKeys];
    if (flashBucket && shouldAvoidExhausted) {
      const notExhausted = apiKeys.filter(k => {
        const slot = window.findSlotIndexForKey(k);
        return window.getKeyUsageCount(slot, flashBucket) < 20;
      });
      if (notExhausted.length > 0) {
        candidates = notExhausted;
      } else {
        const modelLabel =
          flashBucket === 'hydrogen' ? 'Gemini 4 Hydrogen' : `Gemini ${flashBucket} Flash`;
        showToast(
          `⚠️ Tất cả các Google Key đều đã đạt 20/20 RPD cho ${modelLabel} hôm nay!`,
          'warning'
        );
      }
    }

    // 2. THUẬT TOÁN CÂN BẰNG TẢI TRẢI ĐỀU (LEAST-USED FIRST):
    // Tìm số lượt gọi của model này trên từng key ứng viên
    const usageList = candidates.map(k => {
      const slot = window.findSlotIndexForKey(k);
      return { key: k, slot, usage: flashBucket ? window.getKeyUsageCount(slot, flashBucket) : 0 };
    });

    // Tìm mức lượt dùng nhỏ nhất hiện tại của model này
    const minUsage = Math.min(...usageList.map(u => u.usage));

    // Lọc ra tất cả các key đang có cùng số lượt dùng nhỏ nhất đó
    const leastUsed = usageList.filter(u => u.usage === minUsage);

    // Bốc ngẫu nhiên trong nhóm các key ít dùng nhất đó để dàn đều 100%
    const chosen = leastUsed[Math.floor(Math.random() * leastUsed.length)];
    const k = chosen.key;

    if (cs && !forceRotate) cs.assignedApiKey = k;
    return k;
  }
  return '';
};

let sHideTO;
if (DOM.chat)
  DOM.chat.addEventListener('scroll', () => {
    if (DOM.chat.scrollTop > 250) {
      if (DOM.scrollTopBtn) DOM.scrollTopBtn.classList.add('visible');
      clearTimeout(sHideTO);
      sHideTO = setTimeout(() => {
        if (DOM.scrollTopBtn) DOM.scrollTopBtn.classList.remove('visible');
      }, 2500);
    } else {
      if (DOM.scrollTopBtn) DOM.scrollTopBtn.classList.remove('visible');
    }
  });
if (DOM.scrollTopBtn) {
  DOM.scrollTopBtn.onclick = () => DOM.chat.scrollTo({ top: 0, behavior: 'smooth' });
}

const updateTokenCount = () => {
  const count = Math.ceil(((DOM.input?.value.length || 0) + (txtContent?.length || 0)) / 3.2);
  if ($('token-count')) $('token-count').innerText = count.toLocaleString('vi-VN');

  const bar = $('token-bar-fill');
  if (bar) {
    const pct = Math.min(Math.max((count / 15000) * 100, 4), 100);
    bar.style.width = pct + '%';
    bar.style.background =
      pct > 80 ? 'var(--danger)' : pct > 50 ? 'var(--warning)' : 'var(--success)';
  }
};

// Theme scheduler owns initialization; app only wires the toggle button
if (DOM.btnTheme) DOM.btnTheme.onclick = () => window.ThemeScheduler?.cycleMode?.();

// Header "..." more-menu toggle (mobile quick win: group rarely used pills)
window.toggleHeaderMore = () => {
  const panel = document.getElementById('header-more-panel');
  const btn = document.getElementById('btn-header-more');
  if (!panel || !btn) return;
  // Chọn xong một hành động thì đóng menu.
  if (!panel.dataset.wired) {
    panel.dataset.wired = '1';
    panel.addEventListener('click', e => {
      if (e.target.closest('.btn')) {
        panel.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  const showing = panel.classList.contains('open');
  if (!showing) {
    // Neo panel theo nút bằng position:fixed để không bị cắt bởi .header-right
    // (vùng cuộn ngang overflow-x:auto của header).
    const r = btn.getBoundingClientRect();
    panel.style.top = Math.round(r.bottom + 8) + 'px';
    panel.style.right = Math.max(8, Math.round(window.innerWidth - r.right)) + 'px';
    panel.style.left = 'auto';
    panel.style.maxHeight = Math.max(160, window.innerHeight - r.bottom - 16) + 'px';
    panel.style.overflowY = 'auto';
  }
  panel.classList.toggle('open', !showing);
  btn.setAttribute('aria-expanded', String(!showing));
  if (!showing) {
    // Đóng khi bấm ra ngoài (một lần) hoặc Escape.
    setTimeout(() => {
      const close = e => {
        if (panel.contains(e.target) || btn.contains(e.target)) return;
        panel.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        document.removeEventListener('click', close, true);
        document.removeEventListener('keydown', onKey, true);
      };
      const onKey = e => {
        if (e.key === 'Escape') close({ target: document.body });
      };
      document.addEventListener('click', close, true);
      document.addEventListener('keydown', onKey, true);
    }, 0);
  }
};

// Mobile composer "+" action sheet (chip phụ: Kho tri thức, TTS, Bản tin, Dịch, Đồng bộ)
window.toggleComposerMore = () => {
  const sheet = document.getElementById('composer-more-sheet');
  const btn = document.getElementById('btn-composer-more');
  if (!sheet || !btn) return;
  if (!sheet.dataset.wired) {
    sheet.dataset.wired = '1';
    sheet.addEventListener('click', e => {
      if (e.target.closest('.tool-chip')) {
        sheet.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }
  const open = !sheet.classList.contains('open');
  sheet.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
  if (open) {
    setTimeout(() => {
      const close = e => {
        if (sheet.contains(e.target) || btn.contains(e.target)) return;
        sheet.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        document.removeEventListener('click', close, true);
        document.removeEventListener('keydown', onKey, true);
      };
      const onKey = e => {
        if (e.key === 'Escape') close({ target: document.body });
      };
      document.addEventListener('click', close, true);
      document.addEventListener('keydown', onKey, true);
    }, 0);
  }
};

// Chip "Web" trong composer mobile phản chiếu #toggle-search của Sidebar
(function wireComposerWebChip() {
  const chip = document.getElementById('btn-toggle-web-chip');
  const state = document.getElementById('web-search-state');
  const toggle = document.getElementById('toggle-search');
  if (!chip || !toggle) return;
  const sync = () => {
    const on = !!toggle.checked;
    chip.setAttribute('aria-pressed', String(on));
    if (state) state.textContent = on ? 'BẬT' : 'TẮT';
  };
  window.__syncWebChip = sync;
  chip.addEventListener('click', () => {
    toggle.checked = !toggle.checked;
    toggle.dispatchEvent(new Event('change', { bubbles: true }));
    sync();
  });
  toggle.addEventListener('change', sync);
  sync();
})();

// --- CẢNH BÁO NGẮN RAG (compact inline warning) ---
// Hiện 1 dòng nhỏ (⚠️ + văn bản) khi nạp Trí nhớ RAG thất bại do hành động của người dùng.
// Bấm để mở rộng chi tiết, có nút "Thử lại" để tải lại module rag.
const ragWarning = {
  el: null,
  textEl: null,
  detailsEl: null,
  retryBtn: null,
  init() {
    this.el = document.getElementById('rag-error-warning');
    this.textEl = document.getElementById('rag-error-warning-text');
    this.detailsEl = document.getElementById('rag-error-warning-details');
    this.retryBtn = document.getElementById('rag-error-warning-retry');
    if (this.el && this.retryBtn) {
      this.retryBtn.onclick = e => {
        e.preventDefault();
        e.stopPropagation();
        this.hide();
        if (typeof window.openKnowledgeModal === 'function') window.openKnowledgeModal();
      };
      // Bấm vào dòng chính để mở rộng/thu gọn chi tiết
      this.el.addEventListener('click', e => {
        if (e.target === this.retryBtn || this.retryBtn.contains(e.target)) return;
        const showing = this.detailsEl.style.display === 'block';
        this.detailsEl.style.display = showing ? 'none' : 'block';
      });
    }
  },
  show(msg) {
    if (!this.el) return;
    if (this.textEl) this.textEl.textContent = 'Không nạp được Trí nhớ RAG';
    if (this.detailsEl) this.detailsEl.textContent = msg || '';
    this.detailsEl.style.display = 'none';
    this.el.style.display = 'block';
  },
  hide() {
    if (!this.el) return;
    this.el.style.display = 'none';
    if (this.detailsEl) this.detailsEl.style.display = 'none';
  },
};
ragWarning.init();
window.ragWarning = ragWarning;

// Phase 2: wiring của #user-input (draft/autosize/keydown) nay nằm trong
// Composer island (src/svelte-island/Composer.svelte) — bản này đã bỏ để
// tránh đăng ký handler 2 lần. Chat van xoá bằng event 'jarvis:composer-clear'.

// --- DESKTOP DRAG & DROP SUPPORT ---
const dropOverlay = $('drop-overlay');
let dragCounter = 0;
window.addEventListener('dragenter', e => {
  e.preventDefault();
  dragCounter++;
  if (e.dataTransfer?.types?.includes('Files')) {
    dropOverlay.style.display = 'flex';
  }
});
window.addEventListener('dragleave', e => {
  e.preventDefault();
  dragCounter--;
  if (dragCounter <= 0) {
    dragCounter = 0;
    dropOverlay.style.display = 'none';
  }
});
window.addEventListener('dragover', e => e.preventDefault());
window.addEventListener('drop', async e => {
  e.preventDefault();
  dragCounter = 0;
  dropOverlay.style.display = 'none';
  if (e.dataTransfer?.files?.length) {
    await processUploadFiles(Array.from(e.dataTransfer.files));
    showToast(`📎 Đã đính kèm ${e.dataTransfer.files.length} tệp từ kéo thả!`);
  }
});

// --- PROMPT ENHANCE BUTTON ---
if ($('btn-enhance-prompt'))
  $('btn-enhance-prompt').onclick = async () => {
    const txt = DOM.input.value.trim();
    if (!txt) return showToast('Nhập prompt trước khi Enhance!', 'warning');
    const k = getSessionApiKey(sessions.find(x => x.id === activeId));
    if (!k) return showToast('Cần Google Key để Enhance!', 'danger');
    if (typeof window.ensureGoogleGenAI === 'function') {
      try {
        await window.ensureGoogleGenAI();
      } catch (_) {}
    }
    if (!window.GoogleGenAI) return showToast('Chưa nạp thư viện GoogleGenAI.', 'danger');
    $('btn-enhance-prompt').innerText = '⏳...';
    try {
      const modelsToTry = window.AUX_FALLBACK_MODELS || [FLASH_LITE_MODEL];
      let res = null;
      for (const m of modelsToTry) {
        try {
          res = await new GoogleGenAI({ apiKey: k }).models.generateContent({
            model: m,
            contents: `Hãy tối ưu và mở rộng câu lệnh prompt sau đây để rõ ràng, chi tiết, chuyên nghiệp và hiệu quả nhất khi gửi cho AI:\\n\\n"${txt}"\\n\\nChỉ trả về duy nhất nội dung prompt đã được tối ưu, không giải thích gì thêm.`,
            config: {
              safetySettings: SAFETY,
              maxOutputTokens: 400,
              ...(!/^gemini-3\.[15]-flash-lite/.test(m)
                ? { thinkingConfig: { thinkingLevel: 'minimal' } }
                : {}),
            },
          });
          if (res && res.text) break;
        } catch (e) {
          console.warn('Enhance failed on', m, e?.message || e);
        }
      }
      if (res && res.text) {
        DOM.input.value = res.text.trim();
        DOM.input.dispatchEvent(new Event('input'));
        showToast('🪄 Đã tối ưu hóa Prompt!');
      } else {
        showToast('Lỗi Enhance: không nhận được phản hồi', 'danger');
      }
    } catch (err) {
      showToast('Lỗi Enhance: ' + err.message, 'danger');
    } finally {
      $('btn-enhance-prompt').innerHTML =
        `<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg> Enhance`;
    }
  };

const __openSidebar = () => {
  const sb = document.getElementById('sidebar') || $('sidebar');
  const ov = document.getElementById('sidebar-overlay') || $('sidebar-overlay');
  if (sb) sb.classList.add('active');
  if (ov) ov.classList.add('active');
};
const __closeSidebar = () => {
  const sb = document.getElementById('sidebar') || $('sidebar');
  const ov = document.getElementById('sidebar-overlay') || $('sidebar-overlay');
  if (sb) sb.classList.remove('active');
  if (ov) ov.classList.remove('active');
};
// Delegation: hoạt động kể cả khi nút được render sau (island mount trễ trên WebView cũ).
// Không gắn thêm onclick trực tiếp để tránh gọi __openSidebar/__closeSidebar hai lần mỗi cú chạm.
if (!window.__jarvisSidebarDelegated) {
  window.__jarvisSidebarDelegated = true;
  document.addEventListener('click', e => {
    try {
      const tgt = e.target;
      if (tgt && typeof tgt.closest === 'function' && tgt.closest('#toggle-sidebar-btn')) {
        __openSidebar();
        return;
      }
      if (tgt && typeof tgt.closest === 'function' && tgt.closest('#close-sidebar-btn')) {
        __closeSidebar();
        return;
      }
      if (tgt === document.getElementById('sidebar-overlay')) {
        __closeSidebar();
      }
    } catch (_) {}
  });
}
window.openSettingsModal = async scrollTargetId => {
  if (window.ModalLoader) await window.ModalLoader.ensure('settings');
  const modal = $('settings-modal');
  if (modal) {
    if (!modal.__jarvisDialogEventsBound) {
      modal.__jarvisDialogEventsBound = true;
      modal.addEventListener('click', e => {
        if (e.target === modal) window.closeSettingsModal();
      });
      modal.addEventListener('cancel', e => {
        e.preventDefault();
        if (window.__jarvisTopModalDialog?.() === modal) window.closeActiveModal?.();
      });
    }
    window.__jarvisOpenModalDialog?.(modal);
  }
  window.closeSettingsModal = () => {
    const settings = $('settings-modal');
    if (settings?.open && window.__jarvisTopModalDialog?.() !== settings) return false;
    return settings ? window.__jarvisCloseModalDialog?.(settings) : false;
  };
  try {
    const si = $('settings-search-input');
    if (si) {
      si.value = '';
      if (typeof window.restoreSettingsAccordion === 'function') window.restoreSettingsAccordion();
      if (typeof window.restoreDpCollapseState === 'function') window.restoreDpCollapseState();
      const secs = document.querySelectorAll('#settings-modal .settings-group');
      secs.forEach(s => (s.style.display = ''));
      const empty = $('settings-search-empty');
      if (empty) empty.style.display = 'none';
    }
  } catch (_) {}
  // Reset to category list when Settings opens
  showSettingsCategoryList();
  appRenderCompactSummary();
  refreshDiagnostics();
  try {
    if (typeof window.initVoiceMotionSettings === 'function') window.initVoiceMotionSettings();
  } catch (_) {}
  try {
    window.JarvisObservability?.refreshDashboard?.();
  } catch (_) {}
  const btnDiag = $('btn-diag-refresh');
  if (btnDiag && !btnDiag.__jarvisDiagWired) {
    btnDiag.__jarvisDiagWired = true;
    btnDiag.onclick = () => refreshDiagnostics();
  }
  if (scrollTargetId) {
    requestAnimationFrame(() =>
      document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' })
    );
  }
  // Wire category navigation (only once)
  wireSettingsCategoryNavigation();
};

// Settings category navigation (phone-style: list -> sub-page -> back)
function wireSettingsCategoryNavigation() {
  if (window.__settingsCategoryWired) return;
  window.__settingsCategoryWired = true;

  const categoryList = document.getElementById('settings-category-list');
  if (!categoryList) return;

  // Category item clicks: open sub-page
  categoryList.addEventListener('click', function (e) {
    const item = e.target.closest('.settings-category-item');
    if (!item) return;
    const category = item.dataset.category;
    if (!category) return;
    openSettingsCategory(category);
  });

  // Back button clicks: return to category list
  document.addEventListener('click', function (e) {
    const backBtn = e.target.closest('.settings-back-btn');
    if (!backBtn) return;
    const backTo = backBtn.dataset.backTo;
    if (backTo === 'category-list') {
      showSettingsCategoryList();
    }
  });
}

function openSettingsCategory(category) {
  const categoryList = document.getElementById('settings-category-list');
  const categoryPage = document.getElementById('settings-category-' + category);
  if (!categoryList || !categoryPage) return;

  // Hide category list, show sub-page
  categoryList.classList.add('hidden');
  categoryPage.style.display = 'flex';

  // Scroll to top of sub-page
  categoryPage.scrollTop = 0;
}

function showSettingsCategoryList() {
  const categoryList = document.getElementById('settings-category-list');
  if (!categoryList) return;

  // Hide all category pages, show list
  document.querySelectorAll('.settings-category-page').forEach(page => {
    page.style.display = 'none';
  });
  categoryList.classList.remove('hidden');
}

// Điền phiên bản + chẩn đoán Trí nhớ vào modal Cài đặt (hiện trên điện thoại).
function refreshDiagnostics() {
  const readMeta = name => {
    const el = document.querySelector('meta[name="' + name + '"]');
    return el ? el.getAttribute('content') : null;
  };
  const appVer = readMeta('jarvis-app-version') || '—';
  const ciBuild = readMeta('jarvis-ci-build') || '—';
  const elVer = document.getElementById('diag-app-version');
  const elCi = document.getElementById('diag-ci-build');
  if (elVer) elVer.textContent = 'Phiên bản: ' + appVer;
  if (elCi) elCi.textContent = ciBuild === '—' ? 'CI: —' : 'CI: ' + ciBuild;
  const elRag = document.getElementById('diag-rag-state');
  if (elRag) {
    elRag.textContent =
      window.JarvisModules && typeof window.JarvisModules.isLoaded === 'function'
        ? window.JarvisModules.isLoaded('rag')
          ? 'Đã nạp'
          : 'Chưa nạp'
        : 'Không có JarvisModules';
  }
  const elJR = document.getElementById('diag-jarvis-rag');
  if (elJR) elJR.textContent = typeof window.JarvisRAG !== 'undefined' ? 'Có' : 'Không';
  const elKM = document.getElementById('diag-knowledge-modal');
  if (elKM) elKM.textContent = document.getElementById('knowledge-modal') ? 'Có' : 'Không';
  const elErr = document.getElementById('diag-rag-error');
  if (elErr) elErr.textContent = window.__jarvisLastRagError || '—';
  if (typeof caches !== 'undefined') {
    caches.keys().then(keys => {
      const elSW = document.getElementById('diag-sw-cache');
      if (elSW) elSW.textContent = keys.length ? keys.join(', ') : '—';
    });
  }
}
if ($('btn-open-settings')) $('btn-open-settings').onclick = () => window.openSettingsModal();

const getDynamicSI = (ragSnippet = '') => {
  const cs = sessions.find(x => x.id === activeId);
  // "Con người" của Jarvis lấy từ js/persona-config.js (Settings → Tính cách),
  // không còn viết cứng chuỗi quy tắc trong file này.
  const persona =
    window.PersonaConfig && typeof window.PersonaConfig.get === 'function'
      ? window.PersonaConfig.get()
      : null;
  const b =
      DOM.sysInst?.value?.trim() ||
      cs?.sys?.trim() ||
      (persona ? persona.identity : '') ||
      'Bạn là Jarvis AI - trợ lý thông minh và chuẩn xác.',
    g =
      DOM.globContext?.value ||
      ls.getItem('jarvis_global_context') ||
      ls.getItem('huanmu_global_context') ||
      '';

  const memorySnippet =
    cs?.summaryMemory && DOM.toggleAutoSummary?.checked !== false
      ? `\n\n[BỐI CẢNH DÀI HẠN ĐÃ TÓM TẮT TỪ CÁC TIN CŨ]:\n${cs.summaryMemory}\n`
      : '';

  const pinnedMsgs = chatHistory.filter(x => x.pinned);
  const pinnedSnippet = pinnedMsgs.length
    ? `\n\n[CÁC CHỈ THỊ VÀ DỮ LIỆU CỐT LÕI ĐÃ ĐƯỢC NGƯỜI DÙNG GHIM - BẮT BUỘC LUÔN GHI NHỚ VÀ TUÂN THỦ]:\n` +
      pinnedMsgs
        .map(
          (m, idx) =>
            `--- [Mục ghim #${idx + 1} (${m.role === 'user' ? 'Người dùng' : 'Jarvis AI'})]:\n${stripThinkingForCopy(m.text)}`
        )
        .join('\n\n') +
      '\n'
    : '';

  const ragBlock = ragSnippet ? `\n\n${ragSnippet}\n` : '';

  const timeInstruction =
    !persona || persona.timeRule !== false
      ? window.PersonaConfig && typeof window.PersonaConfig.buildTimeRule === 'function'
        ? window.PersonaConfig.buildTimeRule(new Date())
        : ''
      : '';

  const extraRules = [];
  if (persona && persona.tone) {
    extraRules.push(
      window.PersonaConfig && typeof window.PersonaConfig.buildToneRule === 'function'
        ? window.PersonaConfig.buildToneRule(persona.tone)
        : `[PHONG CÁCH & CÁCH XƯNG HÔ NGƯỜI DÙNG MUỐN]:\n${persona.tone}`
    );
  }
  if (!persona || persona.privacyRule !== false) {
    extraRules.push(
      window.PersonaConfig && typeof window.PersonaConfig.buildPrivacyRule === 'function'
        ? window.PersonaConfig.buildPrivacyRule()
        : '[QUY TẮC ỨNG XỬ TẾ NHỊ]: Không tự tiện nhắc đến thông tin gia đình, đời tư, con cái hay người thân nếu người dùng không chủ động hỏi.'
    );
  }
  if (!persona || persona.thinkingRule !== false) {
    extraRules.push(
      window.PersonaConfig && typeof window.PersonaConfig.buildThinkingRule === 'function'
        ? window.PersonaConfig.buildThinkingRule()
        : '[QUY TẮC TRẢ LỜI CỦA MÔ HÌNH SUY LUẬN (THINKING)]: Sau khi hoàn tất suy luận nội bộ, bạn BẮT BUỘC PHẢI viết câu trả lời hoàn chỉnh cho người dùng.'
    );
  }
  const extraBlock = extraRules.filter(Boolean).join('\n\n');

  const personalBlock = window.Personalization?.buildPromptBlock?.() || '';

  const hasCustomSI = !!DOM.sysInst?.value?.trim();
  const card =
    persona && window.PersonaConfig && typeof window.PersonaConfig.buildCard === 'function'
      ? window.PersonaConfig.buildCard(persona, { hasCustomSI })
      : '';

  return `${timeInstruction ? timeInstruction + '\n\n' : ''}[CHỈ THỊ HỆ THỐNG]:\n${card ? card + '\n\n' : ''}${DOM.toggleGlob?.checked !== false && g ? '--- TOÀN CỤC: ' + g + '\n' : ''}--- RIÊNG: ${b}${memorySnippet}${pinnedSnippet}${ragBlock}${extraBlock ? '\n\n' + extraBlock : ''}${personalBlock ? '\n\n' + personalBlock : ''}`;
};

window.exportCleanArticle = () => {
  const m = chatHistory.filter(x => x.role === 'model').map(x => x.text);
  m.length
    ? window.saveOrShareBlob(
        new Blob([`# Jarvis AI - Bài viết trích xuất\n\n` + m.join('\n\n---\n\n')], {
          type: 'text/markdown',
        }),
        `JarvisAI_Export_${Date.now()}.md`
      )
    : showToast('Hội thoại trống!', 'warning');
};

window.applySnippet = p => {
  if (DOM.input) {
    DOM.input.value = p + '\n' + DOM.input.value;
    DOM.input.dispatchEvent(new Event('input'));
    DOM.input.focus();
  }
  DOM.snippetsContainer.style.display = 'none';
};
if (DOM.btnToggleSnippets?.onclick)
  DOM.btnToggleSnippets.onclick = () =>
    (DOM.snippetsContainer.style.display =
      DOM.snippetsContainer.style.display === 'flex' ? 'none' : 'flex');

if (DOM.fileUpload)
  DOM.fileUpload.onchange = async e => {
    await processUploadFiles(Array.from(e.target.files));
    DOM.fileUpload.value = '';
  };

if (DOM.btnAddUrl)
  DOM.btnAddUrl.onclick = async () => {
    const u = await window.appPrompt('Nhập link URL website hoặc YouTube:');
    if (!u?.match(/https?:\/\//)) return;
    DOM.btnAddUrl.innerHTML = '⏳...';
    try {
      if (u.includes('youtube.com') || u.includes('youtu.be')) {
        const yt = await window.extractYouTubeContent(u);
        const k = getSessionApiKey(sessions.find(x => x.id === activeId));
        let summary = '';
        if (k) {
          if (typeof window.ensureGoogleGenAI === 'function') {
            try {
              await window.ensureGoogleGenAI();
            } catch (_) {}
          }
          if (!window.GoogleGenAI) {
            showToast('Chưa nạp thư viện GoogleGenAI.', 'danger');
            summary = `Tiêu đề: ${yt.title} (Kênh: ${yt.author})`;
          } else
            try {
              const modelsToTry = window.AUX_FALLBACK_MODELS || [FLASH_LITE_MODEL];
              let res = null;
              for (const m of modelsToTry) {
                try {
                  res = await new GoogleGenAI({ apiKey: k }).models.generateContent({
                    model: m,
                    contents: `Phân tích và tóm tắt chi tiết video YouTube sau:\n- Tiêu đề: ${yt.title}\n- Kênh: ${yt.author}\n- Link: ${u}\n${yt.content ? yt.content : ''}\nHãy nêu rõ chủ đề chính, các luận điểm nổi bật và ý nghĩa của video. Tuyệt đối KHÔNG từ chối là không xem được video.`,
                    config: {
                      safetySettings: SAFETY,
                      maxOutputTokens: 700,
                      ...(!/^gemini-3\.[15]-flash-lite/.test(m)
                        ? { thinkingConfig: { thinkingLevel: 'minimal' } }
                        : {}),
                    },
                  });
                  if (res && res.text) break;
                } catch (e) {
                  console.warn('YouTube summary failed on', m, e?.message || e);
                }
              }
              if (res && res.text) summary = res.text;
            } catch (e) {
              summary = `Tiêu đề: ${yt.title} (Kênh: ${yt.author})`;
            }
        }
        txtContent += `\n[YouTube: ${yt.title} - ${yt.author} (${u})]:\n${summary}\n`;
        DOM.textFileList.innerHTML += `📺 YouTube: ${escapeHtml(yt.title.substring(0, 24))}...<br>`;
      } else {
        const ext = await window.extractWebPageContent(u);
        txtContent += `\n[Nội dung ${u} qua ${ext.source}]:\n${ext.content}\n`;
        DOM.textFileList.innerHTML += `🌐 ${ext.source}<br>`;
      }
      DOM.previewBox.style.display = 'block';
      DOM.fileCount.innerText = filesData.length + (txtContent ? 1 : 0);
      updateTokenCount();
      showToast('Đã bóc tách nội dung link!');
    } catch (e) {
      showToast(`Lỗi: ${e.message}`, 'danger');
    }
    DOM.btnAddUrl.innerHTML = `<svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> Đọc Link/YT`;
  };

if ($('btn-paste-clipboard'))
  $('btn-paste-clipboard').onclick = async () => {
    try {
      const is = await navigator.clipboard.read();
      let h = false;
      for (const i of is) {
        if (i.types.some(t => t.startsWith('image/'))) {
          const b = await i.getType('image/png');
          filesData.push(new File([b], 'paste.png', { type: b.type }));
          renderFiles();
          h = true;
        }
      }
      if (!h) {
        const t = await navigator.clipboard.readText();
        if (t && DOM.input) {
          DOM.input.value += (DOM.input.value ? '\n' : '') + t;
          h = true;
        }
      }
      if (h) {
        DOM.input?.dispatchEvent(new Event('input'));
        showToast('Đã dán từ Clipboard!');
      }
    } catch {
      showToast('Lỗi truy cập Clipboard', 'danger');
    }
  };

oLay = $('modal-overlay');
closeModals = () => {
  if (typeof closeModals !== 'undefined') window.closeModals = closeModals;
  document
    .querySelectorAll(
      '.modal-box, #command-palette-modal, #daily-briefing-modal, #share-target-modal'
    )
    .forEach(m => {
      if (m.tagName === 'DIALOG') window.__jarvisCloseModalDialog?.(m);
      else m.style.display = 'none';
    });
  if (oLay) oLay.style.display = 'none';
  if (typeof window.closeTTSStudioModal === 'function') window.closeTTSStudioModal();
};
document.addEventListener('click', e => {
  const t = /** @type {any} */ (e.target);
  const closeButton = t && typeof t.closest === 'function' ? t.closest('.close-btn') : null;
  if (!closeButton) return;
  const dialog = closeButton.closest('dialog');
  if (dialog) {
    e.preventDefault();
    e.stopPropagation();
    if (
      window.__jarvisTopModalDialog?.() === dialog &&
      typeof window.closeActiveModal === 'function'
    ) {
      window.closeActiveModal();
    }
    return;
  }
  closeModals();
});
if (oLay)
  oLay.onclick = () => {
    if (window.__jarvisTopModalDialog?.()) window.closeActiveModal?.();
    else closeModals();
  };

// Accessibility (Phase 7): Escape đóng modal đang mở, giống phím Back của Android.
// closeActiveModal() trả về false khi không có modal nào mở nên không cản trở
// các handler Escape khác (Command Palette, thanh hành động tin nhắn…).
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || e.defaultPrevented) return;
  if (typeof window.closeActiveModal === 'function' && window.closeActiveModal()) {
    e.preventDefault();
    return;
  }
  // Fallback: đóng bất kỳ role="dialog" nào còn hiển thị (file library, camera,
  // bulk edit… chưa có hàm close riêng trong closeActiveModal).
  const dlg = window.__jarvisFindOpenDialog && window.__jarvisFindOpenDialog();
  if (dlg) {
    e.preventDefault();
    if (dlg.tagName === 'DIALOG') window.__jarvisCloseModalDialog?.(dlg);
    else {
      dlg.style.display = 'none';
      const ov = $('modal-overlay');
      if (ov) ov.style.display = 'none';
    }
    if (window.__jarvisRefreshDialogTrap) window.__jarvisRefreshDialogTrap();
  }
});

// ==========================================================================
// FOCUS TRAP cho modal role="dialog" (Phase 7 slice 2)
// - Tab / Shift+Tab luân chuyển trong modal đang mở.
// - Escape: xử lý ở handler phía trên (closeActiveModal + fallback).
// - Khi modal đóng: trả focus về phần tử đã focus trước khi mở.
// ==========================================================================
(function setupDialogFocusTrap() {
  const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  let activeDialog = null;
  let previouslyFocused = null;
  let scheduled = false;

  function isVisible(el) {
    if (!el || el.hasAttribute('hidden')) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  }

  function findOpenDialog() {
    // Ưu tiên dialog cuối cùng trong stack native; các modal cũ giữ focus trap hiện tại.
    const topModal = window.__jarvisTopModalDialog?.();
    if (topModal) return topModal;
    // Chỉ trap các modal hệ thống (.modal-box role="dialog"). Các overlay do Svelte
    // quản lý (Command palette .cp-overlay, ConfirmModal .cm-overlay, Model picker
    // popover) tự xử lý focus/Escape của chúng.
    const dialogs = document.querySelectorAll('.modal-box[role="dialog"]');
    for (let i = dialogs.length - 1; i >= 0; i--) {
      if (isVisible(dialogs[i])) return dialogs[i];
    }
    return null;
  }

  function focusables(dlg) {
    return Array.from(dlg.querySelectorAll(FOCUSABLE))
      .filter(isVisible)
      .filter(
        el =>
          !el.hasAttribute('data-focus-skip') &&
          !el.classList.contains('cp-backdrop') &&
          !el.classList.contains('cm-backdrop')
      );
  }

  function refresh() {
    scheduled = false;
    const dlg = findOpenDialog();
    if (dlg === activeDialog) return;
    if (!dlg) {
      // modal đã đóng -> trả focus
      const prev = previouslyFocused;
      activeDialog = null;
      previouslyFocused = null;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
        try {
          prev.focus();
        } catch (_) {
          /* noop */
        }
      }
      return;
    }
    if (!activeDialog) previouslyFocused = document.activeElement;
    activeDialog = dlg;
    if (!dlg.contains(document.activeElement)) {
      const list = focusables(dlg);
      if (list.length) {
        try {
          list[0].focus();
        } catch (_) {
          /* noop */
        }
      } else {
        try {
          dlg.setAttribute('tabindex', '-1');
          dlg.focus();
        } catch (_) {
          /* noop */
        }
      }
    }
  }

  function scheduleRefresh() {
    if (scheduled) return;
    scheduled = true;
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(refresh);
    else setTimeout(refresh, 16);
  }

  window.__jarvisFindOpenDialog = findOpenDialog;
  window.__jarvisRefreshDialogTrap = scheduleRefresh;

  document.addEventListener(
    'keydown',
    e => {
      if (e.key !== 'Tab' || !activeDialog) return;
      const list = focusables(activeDialog);
      if (!list.length) {
        e.preventDefault();
        return;
      }
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;
      const inside = activeDialog.contains(active);
      if (e.shiftKey) {
        if (!inside || active === first) {
          e.preventDefault();
          last.focus();
        }
      } else if (!inside || active === last) {
        e.preventDefault();
        first.focus();
      }
    },
    true
  );

  const mo = new MutationObserver(scheduleRefresh);
  mo.observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class', 'hidden'],
  });
})();

// [Storage Manager: js/storage-manager.js tự khởi tạo]

// CLIPBOARD PASTE (SCREENSHOTS & IMAGES)
window.addEventListener('paste', async e => {
  const items = e.clipboardData?.items;
  if (!items) return;
  const imgs = [];
  for (const it of items) {
    if (it.type.startsWith('image/')) {
      const fl = it.getAsFile();
      if (fl) imgs.push(fl);
    }
  }
  if (imgs.length) {
    await processUploadFiles(imgs);
    showToast(`Đã dán ${imgs.length} ảnh từ Clipboard!`, 'info');
  }
});

// CAMERA SNAP: TOUCH OPENS NATIVE CAMERA, PC OPENS MODAL
function openCameraModal() {
  const modal = $('camera-modal');
  if (!modal) return;
  if (!modal.__jarvisDialogEventsBound) {
    modal.__jarvisDialogEventsBound = true;
    modal.addEventListener('click', e => {
      if (e.target === modal && window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
    modal.addEventListener('cancel', e => {
      e.preventDefault();
      if (window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
  }
  window.__jarvisOpenModalDialog?.(modal);
}
window.openCameraModal = openCameraModal;

if ($('btn-camera-snap'))
  $('btn-camera-snap').onclick = async () => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch && $('camera-file-input')) {
      $('camera-file-input').click();
    } else {
      openCameraModal();
      try {
        $('camera-preview').srcObject = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });
      } catch (e) {
        showToast(e.message, 'danger');
      }
    }
  };

if ($('camera-file-input')) {
  $('camera-file-input').onchange = async e => {
    if (e.target.files.length) {
      await processUploadFiles(Array.from(e.target.files));
      e.target.value = '';
      showToast('Đã chụp và đính kèm ảnh!');
    }
  };
}

const btnTakePhoto = $('btn-take-photo');
if (btnTakePhoto) {
  btnTakePhoto.onclick = () => {
    const v = $('camera-preview');
    if (!v || !v.srcObject) return;
    const c = document.createElement('canvas');
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    /** @type {any} */ (c.getContext('2d')).drawImage(v, 0, 0);
    c.toBlob(
      b => {
        processUploadFiles([new File([b], `Cam_${Date.now()}.jpg`, { type: 'image/jpeg' })]);
        v.srcObject?.getTracks().forEach(t => t.stop());
        closeModals();
        showToast('Đã chụp và đính kèm ảnh!');
      },
      'image/jpeg',
      0.85
    );
  };
}

function openFileLibraryModal() {
  const modal = $('file-library-modal');
  if (!modal) return;
  renderLibrary();
  const closeBtn = modal.querySelector('.close-btn');
  if (!modal.__jarvisDialogEventsBound) {
    modal.__jarvisDialogEventsBound = true;
    modal.addEventListener('click', e => {
      if (e.target === modal && window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
    modal.addEventListener('cancel', e => {
      e.preventDefault();
      if (window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
    if (closeBtn) {
      closeBtn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        if (window.__jarvisTopModalDialog?.() === modal) {
          window.__jarvisCloseModalDialog?.(modal);
        }
      });
    }
  }
  window.__jarvisOpenModalDialog?.(modal);
}
window.openFileLibraryModal = openFileLibraryModal;

if (DOM.btnFileLibrary) DOM.btnFileLibrary.onclick = openFileLibraryModal;

const libraryUploadInput = $('library-upload-input');
if (libraryUploadInput) {
  libraryUploadInput.onchange = async e => {
    for (const f of e.target.files) {
      if (f.size <= 50 * 1024 * 1024) {
        await saveFileToLib({
          id: Date.now() + Math.random().toString().slice(2, 7),
          name: f.name,
          type: f.type,
          size: f.size,
          blob: f,
          added: new Date().toISOString(),
        });
      }
    }
    showToast('Đã thêm tệp vào thư viện!');
    renderLibrary();
    e.target.value = '';
  };
}

async function renderLibrary() {
  const c = $('library-files-container'),
    fs = await getAllFilesFromLib();
  c.innerHTML = fs.length
    ? fs
        .map(
          f => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;border-radius:var(--radius-md);background:var(--input-bg);border:1px solid var(--border);">
          <div>
            <strong>${escapeHtml(f.name)}</strong><br>
            <small style="color:var(--text-muted);">${(f.size / 1024).toFixed(1)} KB • ${new Date(f.added).toLocaleDateString('vi-VN')}</small>
          </div>
          <button class="btn primary" data-file-id="${encodeURIComponent(f.id)}" data-action="add-file-from-lib">➕ Đính</button>
        </div>
      `
        )
        .join('')
    : "<i style='color:var(--text-muted);padding:10px;'>Thư viện hiện đang trống.</i>";
}

window.addFileFromLib = async id => {
  const f = (await getAllFilesFromLib()).find(x => x.id === id);
  if (f) {
    await processUploadFiles([new File([f.blob], f.name, { type: f.type })]);
    closeModals();
    showToast(`Đã đính: ${f.name}`);
  }
};

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-action="add-file-from-lib"]');
  if (!btn) return;
  const id = decodeURIComponent(btn.dataset.fileId || '');
  if (typeof window.addFileFromLib === 'function') window.addFileFromLib(id);
});

// --- SESSIONS & TABS CONTROLLER ---

if ($('btn-new-session')) $('btn-new-session').onclick = () => appNewSess();

if ($('btn-rename-session'))
  $('btn-rename-session').onclick = async () => {
    const s = sessions.find(x => x.id === activeId);
    if (!s) return;
    const n = await window.appPrompt('Nhập tên mới cho phiên:', s.name);
    if (n && n.trim()) {
      s.name = n.trim();
      s.isCustomNamed = true;
      await saveToDB(s);
      appRenderSel();
      appRenderTabs();
      showToast('✏️ Đã đổi tên phiên!');
    }
  };

window.continueMsg = () => {
  if (isProcessing) return;
  DOM.input.value =
    'Hãy tiếp tục viết tiếp phần nội dung còn dang dở ở trên, không lặp lại các đoạn đã viết.';
  DOM.input.dispatchEvent(new Event('input'));
  window.dispatchEvent(new CustomEvent('jarvis:composer-send'));
};

if ($('btn-delete-session'))
  $('btn-delete-session').onclick = async () => {
    if (sessions.length <= 1) return showToast('Cần giữ lại ít nhất 1 phiên!', 'warning');
    const s = sessions.find(x => x.id === activeId);
    if (await window.appConfirm(`Bạn có chắc muốn xóa phiên "${s?.name || ''}"?`)) {
      try {
        if (navigator.vibrate) navigator.vibrate(40);
      } catch (_) {}
      // Ghi tombstone phiên đã xóa để Cloud không tải lại phiên này
      try {
        const ids = JSON.parse(ls.getItem('jarvis_deleted_session_ids') || '[]');
        if (!ids.includes(activeId)) ids.push(activeId);
        const str = JSON.stringify(ids.slice(-500));
        ls.setItem('jarvis_deleted_session_ids', str);
        if (window.saveToNativeBridge) window.saveToNativeBridge('jarvis_deleted_session_ids', str);
      } catch (_) {}
      await deleteFromDB(activeId);
      sessions = sessions.filter(x => x.id !== activeId);
      openTabs = openTabs.filter(x => x !== activeId);
      await appSwitchSess(sessions[0].id);
      showToast('🗑️ Đã xóa phiên!');
    }
  };

if ($('btn-move-up'))
  $('btn-move-up').onclick = async () => {
    const idx = sessions.findIndex(x => x.id === activeId);
    if (idx > 0) {
      const temp = sessions[idx];
      sessions[idx] = sessions[idx - 1];
      sessions[idx - 1] = temp;
      for (let i = 0; i < sessions.length; i++) {
        sessions[i].orderIndex = i;
        await saveToDB(sessions[i]);
      }
      appRenderSel();
      showToast('⬆️ Đã di chuyển phiên lên!');
    } else {
      showToast('Phiên đã ở vị trí trên cùng!', 'info');
    }
  };

if ($('btn-move-down'))
  $('btn-move-down').onclick = async () => {
    const idx = sessions.findIndex(x => x.id === activeId);
    if (idx >= 0 && idx < sessions.length - 1) {
      const temp = sessions[idx];
      sessions[idx] = sessions[idx + 1];
      sessions[idx + 1] = temp;
      for (let i = 0; i < sessions.length; i++) {
        sessions[i].orderIndex = i;
        await saveToDB(sessions[i]);
      }
      appRenderSel();
      showToast('⬇️ Đã di chuyển phiên xuống!');
    } else {
      showToast('Phiên đã ở vị trí dưới cùng!', 'info');
    }
  };

function openBulkEditModal() {
  const modal = $('bulk-edit-modal');
  if (!modal) return;
  if (!modal.__jarvisDialogEventsBound) {
    modal.__jarvisDialogEventsBound = true;
    modal.addEventListener('click', e => {
      if (e.target === modal && window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
    modal.addEventListener('cancel', e => {
      e.preventDefault();
      if (window.__jarvisTopModalDialog?.() === modal) {
        window.__jarvisCloseModalDialog?.(modal);
      }
    });
  }
  window.__jarvisOpenModalDialog?.(modal);
}
window.openBulkEditModal = openBulkEditModal;

if ($('btn-bulk-edit'))
  $('btn-bulk-edit').onclick = () => {
    const list = $('bulk-edit-list');
    if (!chatHistory.length) return showToast('Phiên này chưa có tin nhắn nào!', 'warning');
    list.innerHTML = chatHistory
      .map(
        (m, i) => `
        <label style="display:flex;align-items:flex-start;gap:10px;padding:8px;border-radius:var(--radius-sm);background:var(--input-bg);border:1px solid var(--border);cursor:pointer;">
          <input type="checkbox" class="bulk-check" value="${i}" style="margin-top:3px;">
          <div style="flex:1;overflow:hidden;">
            <strong style="color:var(--primary);font-size:0.78rem;">${m.role === 'user' ? '👤 Bạn' : '✨ Jarvis AI'} [${m.time || ''}]</strong>
            <p style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:0.82rem;color:var(--text-muted);margin:0;">${(m.text || '').replace(/<[^>]+>/g, '').substring(0, 70)}</p>
          </div>
        </label>
      `
      )
      .join('');
    openBulkEditModal();
  };

let allChecked = false;
if ($('btn-select-all-bulk'))
  $('btn-select-all-bulk').onclick = () => {
    allChecked = !allChecked;
    document.querySelectorAll('.bulk-check').forEach(ck => (ck.checked = allChecked));
    $('btn-select-all-bulk').innerText = allChecked ? '✖️ Bỏ chọn hết' : '☑️ Chọn tất cả';
  };

if ($('btn-delete-selected-bulk'))
  $('btn-delete-selected-bulk').onclick = async () => {
    const selected = Array.from(document.querySelectorAll('.bulk-check:checked'))
      .map(ck => parseInt(ck.value))
      .sort((a, b) => b - a);
    if (!selected.length) return showToast('Chưa chọn tin nhắn nào!', 'warning');
    if (await window.appConfirm(`Bạn có chắc muốn xóa ${selected.length} tin nhắn đã chọn?`)) {
      selected.forEach(idx => chatHistory.splice(idx, 1));
      const s = sessions.find(x => x.id === activeId);
      if (s) {
        s.lastInteractionId = null;
        await saveToDB(s);
      }
      await reRenderHistory();
      closeModals();
      showToast(`🗑️ Đã xóa ${selected.length} tin nhắn!`);
    }
  };

DOM.toggleMemory?.addEventListener('change', () => {
  const next = DOM.toggleMemory.checked;
  if (DOM.sessionMemState) {
    DOM.sessionMemState.innerText = next ? 'BẬT' : 'TẮT';
    DOM.sessionMemState.style.color = next ? 'var(--success)' : 'var(--text-muted)';
  }
  appUpdateConfig();
  showToast(
    `Ngữ cảnh trò chuyện [Phiên này]: ${next ? 'ĐÃ BẬT' : 'ĐÃ TẮT'}`,
    next ? 'success' : 'warning'
  );
});
function wireSettingsSlidersAndInputs() {
  if ($('btn-font-dec')) $('btn-font-dec').onclick = () => applyFontSize(currentFontSize - 1);
  if ($('btn-font-inc')) $('btn-font-inc').onclick = () => applyFontSize(currentFontSize + 1);
  if ($('btn-font-reset')) $('btn-font-reset').onclick = () => applyFontSize(16);
  const fontSlider = document.getElementById('chat-font-size-slider');
  if (fontSlider) {
    fontSlider.min = '14';
    fontSlider.max = '20';
    fontSlider.step = '1';
    fontSlider.value = String(currentFontSize);
    fontSlider.oninput = () => applyFontSize(parseInt(fontSlider.value, 10));
    fontSlider.onchange = () => applyFontSize(parseInt(fontSlider.value, 10));
  }
  if ($('font-size-label')) $('font-size-label').innerText = currentFontSize + 'px';

  // Density toggle (P2)
  const densitySel = document.getElementById('reading-density');
  if (densitySel) {
    try {
      const p = window.JarvisReadingPrefs?.getPrefs?.();
      if (p) densitySel.value = p.density;
    } catch (_) {}
    densitySel.onchange = () => {
      if (window.JarvisReadingPrefs && typeof window.JarvisReadingPrefs.setDensity === 'function') {
        window.JarvisReadingPrefs.setDensity(densitySel.value);
      } else if (
        window.Personalization &&
        typeof window.Personalization.setDensity === 'function'
      ) {
        window.Personalization.setDensity(densitySel.value);
      }
    };
  }

  if (DOM.sysInst && !DOM.sysInst.dataset.wired) {
    DOM.sysInst.dataset.wired = '1';
    DOM.sysInst.addEventListener('change', appUpdateConfig);
  }
}
wireSettingsSlidersAndInputs();

let currentSpeakingBtn = null;
let currentSpeakingAudio = null;
let currentSpeechUtterance = null;

window.openMsgInTTSStudio = (btnOrIdx, directIdx) => {
  let raw = '';
  let idx = directIdx;
  if (typeof btnOrIdx === 'number') {
    idx = btnOrIdx;
  }
  if (idx !== undefined && idx !== null && chatHistory && chatHistory[idx]) {
    raw = chatHistory[idx].text || '';
  }
  if (!raw && btnOrIdx instanceof Element) {
    const container = btnOrIdx.closest('.message-container');
    const msgEl = container?.querySelector('.bot-message, .msg-content');
    raw = msgEl?.getAttribute('data-raw') || msgEl?.innerText || '';
  }
  if (!raw && chatHistory && chatHistory.length > 0) {
    const lastBot = [...chatHistory].reverse().find(m => m.role === 'model');
    if (lastBot) raw = lastBot.text || '';
  }
  const cleanRaw = stripThinkingForCopy(raw);
  const clean = window.sanitizeTranscript(cleanRaw);
  const textToSend = clean || cleanRaw;
  if (!textToSend.trim()) {
    showToast('Không tìm thấy nội dung tin nhắn để mở Studio!', 'warning');
    return;
  }
  if (typeof window.openTTSStudioModal === 'function') {
    window.openTTSStudioModal(textToSend);
  } else {
    showToast('Đang mở TTS Studio...', 'info');
    setTimeout(() => {
      if (typeof window.openTTSStudioModal === 'function') {
        window.openTTSStudioModal(textToSend);
      }
    }, 200);
  }
};

let currentSpeakingAbort = false;
let currentSpeakingUrls = [];

window.clearActiveSession = async () => {
  if (await window.appConfirm('Bạn có chắc muốn xóa sạch toàn bộ tin nhắn trong phiên này?')) {
    if (window.jarvisMsgTombstones) window.jarvisMsgTombstones.add(activeId, chatHistory.slice());
    chatHistory = [];
    const s = sessions.find(x => x.id === activeId);
    if (s) {
      s.his = [];
      s.lastInteractionId = null;
      s.summaryMemory = '';
      await saveToDB(s);
    }
    await reRenderHistory();
    showToast('Đã dọn sạch hội thoại phiên này!');
  }
};

// --- HÀNG ĐỢI NGOẠI TUYẾN (xem js/offline-queue.js) ---

// --- SEND MESSAGE (STREAM / INTERACTIONS) ---

// --- EXPORT JSON & RESTORE ---
// [exportAllSessions đã được chuyển sang js/export.js]

function wireImportAllInput() {
  const imp = $('import-all-input');
  if (!imp || imp.dataset.wired) return;
  imp.dataset.wired = '1';
  imp.onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const rd = new FileReader();
    rd.onload = async ev => {
      try {
        const d = JSON.parse(String(ev.target.result));
        if (d.sessions) {
          await clearAllDB();
          for (const s of d.sessions) await saveToDB(s);
          if (Array.isArray(d.deletedVectorIds) && d.deletedVectorIds.length) {
            try {
              const curList = JSON.parse(ls.getItem('jarvis_deleted_vector_ids') || '[]');
              const mergedTombstones = Array.from(
                new Set(
                  (Array.isArray(curList) ? curList : []).concat(d.deletedVectorIds.filter(Boolean))
                )
              ).slice(-500);
              ls.setItem('jarvis_deleted_vector_ids', JSON.stringify(mergedTombstones));
            } catch (e) {}
          }
          if (
            d.knowledgeBase &&
            Array.isArray(d.knowledgeBase) &&
            window.JarvisRAG &&
            typeof window.JarvisRAG.importKnowledge === 'function'
          ) {
            try {
              await window.JarvisRAG.importKnowledge(d.knowledgeBase, true);
            } catch (e) {}
          }
          // Phase 3: restore memory tiers + knowledge graph (best-effort)
          try {
            if (Array.isArray(d.memoryEpisodes) && typeof window.saveMemoryEpisode === 'function') {
              for (const it of d.memoryEpisodes)
                if (it && it.id) await window.saveMemoryEpisode(it);
            }
            if (Array.isArray(d.memoryFacts) && typeof window.saveMemoryFact === 'function') {
              for (const it of d.memoryFacts) if (it && it.id) await window.saveMemoryFact(it);
            }
            if (Array.isArray(d.kgEntities) && typeof window.saveKgEntity === 'function') {
              for (const it of d.kgEntities) if (it && it.id) await window.saveKgEntity(it);
            }
            if (Array.isArray(d.kgEdges) && typeof window.saveKgEdge === 'function') {
              for (const it of d.kgEdges) if (it && it.id) await window.saveKgEdge(it);
            }
          } catch (e) {}
          if (d.configs) {
            Object.entries(d.configs).forEach(([k, v]) => {
              // Chỉ nhận key nằm trong danh sách cho phép — chặn file backup bị làm nhọ
              // ghi đè jarvis_gist_pat / key lạ / biến hệ thống.
              const allowed =
                k === 'chat_font_size' ||
                k === 'tavily_api_key' ||
                k === 'serper_api_key' ||
                k === 'brave_api_key' ||
                k === 'groq_api_key' ||
                k === 'deepseek_api_key' ||
                k === 'jina_api_key' ||
                k === 'brave_worker_url' ||
                /^jarvis_/.test(k) ||
                /^huanmu_/.test(k) ||
                /^javiss_/.test(k);
              const blocked = k === 'jarvis_gist_pat';
              if (!allowed || blocked) {
                console.warn('[Backup] Bỏ qua key không được phép:', k);
                return;
              }
              let val = v;
              if (typeof val === 'string' && (val.startsWith('JVENC_') || val.startsWith('ENC_'))) {
                val = deobfuscateKey(val);
              }
              ls.setItem(k, val);
            });
            if (d.configs.jarvis_folders) {
              try {
                folders = JSON.parse(d.configs.jarvis_folders);
              } catch {}
            }
          }
          window.initAPIKeys?.();
          window.initExternalConfigs?.();
          // Nạp lại registry provider/model động từ cấu hình vừa khôi phục để select
          // và gateway nhận ngay provider/model tự thêm (không cần reload trang).
          try {
            window.DynamicProviders?.init?.();
          } catch (e) {
            console.warn('[Backup] DynamicProviders init lỗi:', e);
          }
          // Theme Studio: áp dụng lại config đầy đủ (preset/dynamic palette/ wallpaper prefs)
          try {
            if (
              window.JarvisThemePack &&
              typeof window.JarvisThemePack.applyStored === 'function'
            ) {
              window.JarvisThemePack.applyStored(false);
            } else if (
              window.JarvisThemePack &&
              typeof window.JarvisThemePack.applyConfig === 'function' &&
              d.configs.jarvis_theme_pack_v1
            ) {
              window.JarvisThemePack.applyConfig(d.configs.jarvis_theme_pack_v1, false);
            }
          } catch (_) {}
          applyFontSize(parseInt(ls.getItem('chat_font_size') || '16', 10));
          try {
            if (
              window.JarvisReadingPrefs &&
              typeof window.JarvisReadingPrefs.applyAll === 'function'
            ) {
              window.JarvisReadingPrefs.applyAll();
            }
          } catch (_) {}
          if (typeof window.reloadMaxMedicationsFromStorage === 'function') {
            window.reloadMaxMedicationsFromStorage();
          }
          await appLoadSess();
          showToast('🎉 Đã khôi phục toàn bộ dữ liệu Jarvis AI thành công!');
        }
      } catch {
        showToast('Lỗi: Tệp JSON sao lưu không hợp lệ', 'danger');
      }
    };
    rd.readAsText(f);
  };
}
wireImportAllInput();

function _settingsNorm(v) {
  if (typeof window.normalizeSettingsSearchText === 'function')
    return window.normalizeSettingsSearchText(v);
  let t = String(v == null ? '' : v);
  try {
    t = t.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
  } catch (_) {}
  t = t.replace(/đ/g, 'd').replace(/Đ/g, 'D');
  return t.toLowerCase().replace(/\\s+/g, ' ').trim();
}

function wireSettingsSearch() {
  const input = $('settings-search-input');
  const empty = $('settings-search-empty');
  if (!input) return;
  if (input.__jarvisSearchWired) return;
  input.__jarvisSearchWired = true;

  function sectionDescriptor(sec) {
    const titleEl = sec.querySelector('legend, .dp-section-title');
    const title = titleEl ? titleEl.textContent || '' : '';
    const labels = Array.from(sec.querySelectorAll('label')).map(l => l.textContent || '');
    return { title, labels };
  }

  function autoOpen(sec) {
    const wrapper = sec.querySelector('.collapsible-content-wrapper');
    if (wrapper) {
      wrapper.classList.remove('collapsed');
      wrapper.style.maxHeight = 'none';
      const legend = sec.querySelector('legend');
      if (legend) {
        legend.setAttribute('aria-expanded', 'true');
        const icon = legend.querySelector('.section-toggle-icon');
        if (icon) icon.style.transform = 'rotate(0deg)';
      }
    }
    const dp = sec.querySelector('.dp-collapsible-content');
    if (dp) {
      dp.classList.remove('collapsed');
      dp.style.maxHeight = 'none';
    }
  }

  function applyFilter() {
    const q = input.value || '';
    const nq = _settingsNorm(q);
    const sections = Array.from(document.querySelectorAll('#settings-modal .settings-group'));
    let anyVisible = false;
    let firstMatchCategory = null;

    sections.forEach(sec => {
      const desc = sectionDescriptor(sec);
      let match = true;
      if (nq) {
        if (typeof window.settingsSectionMatches === 'function') {
          match = !!window.settingsSectionMatches(desc, q);
        } else {
          const text = _settingsNorm(desc.title + ' ' + desc.labels.join(' '));
          match = text.includes(nq);
        }
      }
      sec.style.display = match ? '' : 'none';
      if (match) {
        anyVisible = true;
        if (nq) {
          autoOpen(sec);
          // Find which category page contains this section
          if (!firstMatchCategory) {
            const categoryPage = sec.closest('.settings-category-page');
            if (categoryPage) {
              firstMatchCategory = categoryPage.id.replace('settings-category-', '');
            }
          }
        }
      }
    });
    if (empty) {
      empty.style.display = nq && !anyVisible ? '' : 'none';
    }
    if (!nq) {
      if (typeof window.restoreSettingsAccordion === 'function') window.restoreSettingsAccordion();
      if (typeof window.restoreDpCollapseState === 'function') window.restoreDpCollapseState();
      // Return to category list when search is cleared
      showSettingsCategoryList();
    } else if (anyVisible && firstMatchCategory) {
      // Open the category containing the first match
      openSettingsCategory(firstMatchCategory);
    }
  }

  input.addEventListener('input', applyFilter);
  input.addEventListener('search', applyFilter);
}

function hydrateSettingsModalDOM() {
  DOM.sysInst = $('system-instruction-input');
  DOM.globContext = $('global-context-input');
  DOM.compactThreshold = $('compact-message-threshold');
  DOM.btnManualCompact = $('btn-manual-compact');
  DOM.compactStatusMsg = $('compact-status-msg');
  DOM.compactSummaryPreview = $('compact-summary-preview');
  DOM.btnResummarizeCompact = $('btn-resummarize-compact');
  DOM.btnClearCompact = $('btn-clear-compact');

  const s = sessions.find(x => x.id === activeId);
  if (s) {
    if (DOM.sysInst) DOM.sysInst.value = s.sys || '';
  }
  wireCompactSettingsUI();
  wireSettingsSlidersAndInputs();
  wireImportAllInput();
  wireSettingsSearch();
}
document.addEventListener('jarvis:partial-injected', e => {
  if (e.detail?.name === 'settings') hydrateSettingsModalDOM();
});

if (DOM.clearFilesBtn)
  DOM.clearFilesBtn.onclick = () => {
    filesData = [];
    txtContent = '';
    DOM.textFileList.innerHTML = '';
    renderFiles();
    updateTokenCount();
  };

const fileToBase64 = f =>
  new Promise(r => {
    const rd = new FileReader();
    rd.onloadend = () => {
      const b64 = String(rd.result || '').split(',')[1] || '';
      r({ mimeType: f.type || 'image/jpeg', data: b64 });
    };
    rd.readAsDataURL(f);
  });
const fileToInteractionPart = fileToBase64;

// [exportChatDoc & exportChatPDF đã được chuyển sang js/export.js]

// --- TOAST NOTIFIER ---

// --- SEARCH BAR POPUP & TRIGGER (FIXED ENTER & MOBILE & SEMANTIC) ---
const sBar = document.querySelector('.header-search-bar');
if ($('btn-global-search'))
  $('btn-global-search').onclick = e => {
    e.stopPropagation();
    const currentVal = DOM.searchInput?.value.trim() || '';

    // Trên mobile hoặc nếu đã có query hoặc đang active:
    if (window.innerWidth <= 768) {
      if (typeof window.openSearchModalWithQuery === 'function') {
        window.openSearchModalWithQuery(currentVal);
      } else if ($('search-modal')) {
        window.__jarvisOpenModalDialog?.($('search-modal'));
      }
      return;
    }

    if (!sBar.classList.contains('active')) {
      sBar.classList.add('active');
      DOM.searchInput.focus();
    } else if (currentVal) {
      if (typeof window.openSearchModalWithQuery === 'function') {
        window.openSearchModalWithQuery(currentVal);
      } else {
        window.__jarvisOpenModalDialog?.($('search-modal'));
        $('global-search-input').value = currentVal;
        $('global-search-input').dispatchEvent(new Event('input'));
      }
    } else {
      if (typeof window.openSearchModalWithQuery === 'function') {
        window.openSearchModalWithQuery('');
      } else if ($('search-modal')) {
        window.__jarvisOpenModalDialog?.($('search-modal'));
      }
    }
  };

if (DOM.searchInput)
  DOM.searchInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const currentVal = DOM.searchInput.value.trim();
      if (typeof window.openSearchModalWithQuery === 'function') {
        window.openSearchModalWithQuery(currentVal);
      } else {
        window.__jarvisOpenModalDialog?.($('search-modal'));
        $('global-search-input').value = currentVal;
        $('global-search-input').dispatchEvent(new Event('input'));
      }
    } else if (e.key === 'Escape') {
      sBar.classList.remove('active');
      DOM.searchInput.blur();
    }
  });

const sideSearchInput = $('sidebar-search-input');
const sideSearchBtn = $('sidebar-search-btn');
const sideSearchCount = $('sidebar-search-count');
if (sideSearchInput) {
  const updateSideSearchCount = () => {
    if (!sideSearchCount) return;
    const q = (sideSearchInput.value || '').trim();
    if (!q) {
      sideSearchCount.innerText = '';
      return;
    }
    const matched = sessions.filter(s => appSessionMatchesFilter(s, q)).length;
    sideSearchCount.innerText = matched + '/' + sessions.length;
  };
  // Gõ là lọc ngay danh sách phiên (tên, model, nội dung tin nhắn)
  sideSearchInput.addEventListener('input', () => {
    window.sessionFilter = sideSearchInput.value;
    appRenderSel();
    appRenderTabs();
    updateSideSearchCount();
  });
  if (sideSearchBtn) {
    sideSearchBtn.onclick = () => {
      const q = (sideSearchInput.value || '').trim();
      if (q && typeof window.openSearchModalWithQuery === 'function') {
        window.openSearchModalWithQuery(q);
      } else if (q) {
        showToast('Đang mở tìm kiếm...', 'info');
      }
    };
  }
  updateSideSearchCount();
  sideSearchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      sideSearchInput.value = '';
      window.sessionFilter = '';
      appRenderSel();
      appRenderTabs();
      if (sideSearchCount) sideSearchCount.innerText = '';
      sideSearchInput.blur();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const q = sideSearchInput.value.trim();
      if (typeof window.openSearchModalWithQuery === 'function') {
        window.openSearchModalWithQuery(q);
      }
    }
  });
}

document.addEventListener('click', e => {
  if (!sBar.contains(/** @type {any} */ (e.target))) sBar.classList.remove('active');
});

if (DOM.model)
  DOM.model.addEventListener('change', () => {
    const s = sessions.find(x => x.id === activeId);
    const nextMod = DOM.model.value;
    // Mỗi model có bộ mức Think Depth khác nhau (effort / bật-tắt / ngân sách token)
    // -> nhớ mức của model vừa rời đi để quay lại không bị mất cấu hình.
    if (s && s.mod && s.mod !== nextMod) {
      s.thkMap = Object.assign({}, s.thkMap || {}, { [s.mod]: s.thk || DOM.thinking.value });
    }
    updateThinkingVisibility();
    // Qwen4 Max mặc định Think Depth = Low khi chọn model này
    if (nextMod === 'qwen4-max:free' && DOM.thinking) DOM.thinking.value = 'low';
    // Khôi phục mức đã lưu cho model này nếu model đó có lưu và mức còn hợp lệ
    const savedThk = s && s.thkMap ? s.thkMap[nextMod] : null;
    if (savedThk && Array.from(DOM.thinking.options).some(o => o.value === savedThk)) {
      DOM.thinking.value = savedThk;
    }
    appUpdateConfig();
    // Cập nhật global default model cho phiên mới (chỉ khi người dùng chủ động đổi model)
    try {
      localStorage.setItem('jarvis_global_model', DOM.model.value);
      const prov = window.DynamicProviders?.getSelectedModelProvider?.() || null;
      if (prov) localStorage.setItem('jarvis_global_model_provider', prov);
      else localStorage.removeItem('jarvis_global_model_provider');
    } catch (_) {}
    updateKeyQuotaUI();
  });
if (DOM.engineSel) DOM.engineSel.addEventListener('change', appUpdateConfig);
[DOM.sysInst, DOM.toggleGlob, DOM.toggleSearch, DOM.searchEngineSel, DOM.thinking].forEach(el =>
  el?.addEventListener?.('change', appUpdateConfig)
);
// key-pool-select has its own change handler in renderKeyPoolMenu which calls setGoogleKeySlot

if (DOM.btnToggleSessionMem) {
  DOM.btnToggleSessionMem.onclick = () => {
    const s = sessions.find(x => x.id === activeId);
    const cur = s ? s.mem !== false : DOM.toggleMemory.checked;
    const next = !cur;
    DOM.toggleMemory.checked = next;
    if (DOM.sessionMemState) {
      DOM.sessionMemState.innerText = next ? 'BẬT' : 'TẮT';
      DOM.sessionMemState.style.color = next ? 'var(--success)' : 'var(--text-muted)';
    }
    if (s) {
      s.mem = next;
      saveToDB(s);
    }
    showToast(
      `Ngữ cảnh trò chuyện [Phiên này]: ${next ? 'ĐÃ BẬT' : 'ĐÃ TẮT'}`,
      next ? 'success' : 'warning'
    );
  };
}

if (DOM.selSession) {
  DOM.selSession.onchange = e => {
    const id = e.target.value;
    if (!id) return; // bỏ qua giá trị rỗng (option placeholder)
    if (!sessions.some(s => s.id === id)) return; // bỏ qua nếu phiên không tồn tại
    appSwitchSess(id);
  };
}

// Skeleton nhẹ trong #chat-container cho đến khi render tin nhắn đầu tiên
function __showChatSkeleton() {
  const chat = document.getElementById('chat-container');
  if (!chat || document.getElementById('jarvis-chat-skeleton')) return;
  const sk = document.createElement('div');
  sk.id = 'jarvis-chat-skeleton';
  sk.style.cssText = 'padding:16px;display:flex;flex-direction:column;gap:10px;opacity:0.7;';
  sk.innerHTML =
    '<div style="height:14px;width:60%;border-radius:6px;background:linear-gradient(90deg,rgba(255,255,255,0.08),rgba(255,255,255,0.18),rgba(255,255,255,0.08));background-size:200% 100%;animation:jarvis-skel 1.2s infinite;"></div>' +
    '<div style="height:14px;width:80%;border-radius:6px;background:linear-gradient(90deg,rgba(255,255,255,0.08),rgba(255,255,255,0.18),rgba(255,255,255,0.08));background-size:200% 100%;animation:jarvis-skel 1.2s infinite;"></div>' +
    '<div style="height:14px;width:45%;border-radius:6px;background:linear-gradient(90deg,rgba(255,255,255,0.08),rgba(255,255,255,0.18),rgba(255,255,255,0.08));background-size:200% 100%;animation:jarvis-skel 1.2s infinite;"></div>';
  chat.appendChild(sk);
}
function __hideChatSkeleton() {
  const sk = document.getElementById('jarvis-chat-skeleton');
  if (sk) sk.remove();
}
window.__hideChatSkeleton = __hideChatSkeleton;
try {
  const style = document.createElement('style');
  style.textContent =
    '@keyframes jarvis-skel{0%{background-position:200% 0}100%{background-position:-200% 0}}';
  document.head.appendChild(style);
} catch (_) {}

// Ẩn splash ngay khi app-shell sẵn sàng (sau first paint), hiện skeleton thay thế
function __hideSplashShowSkeleton() {
  const sp = document.getElementById('jarvis-splash');
  if (sp) sp.style.display = 'none';
  __showChatSkeleton();
}
if (typeof requestAnimationFrame === 'function') {
  requestAnimationFrame(() => requestAnimationFrame(__hideSplashShowSkeleton));
} else {
  setTimeout(__hideSplashShowSkeleton, 0);
}

// BOOTSTRAP APP: defer session load until after first paint to avoid blocking initial render.
function __bootstrapLoadSess() {
  appLoadSess().catch(e => console.warn('[Bootstrap] loadSess lỗi:', e));
}
if (typeof requestIdleCallback === 'function') {
  requestIdleCallback(__bootstrapLoadSess, { timeout: 200 });
} else {
  setTimeout(__bootstrapLoadSess, 0);
}
// Fallback ẩn splash nếu loadSess treo
setTimeout(() => {
  const sp = document.getElementById('jarvis-splash');
  if (sp) sp.style.display = 'none';
  __hideChatSkeleton();
}, 8000);

initSelectionToolbar();

// --- [GITHUB GIST CLOUD SYNC & 2-WAY SMART MERGE MOVED TO js/sync.js] ---
// [Trạng thái chia sẻ: js/globals.js đã định nghĩa qua Object.defineProperty]

// [window.clearAllDB / sanitizeSessionForBackup: do js/database.js + js/cipher.js expose]
if (typeof appRenderFolders !== 'undefined') window.renderFolders = appRenderFolders;
if (typeof appRenderTabs !== 'undefined') window.renderTabs = appRenderTabs;
if (typeof saveToNativeBridge !== 'undefined') window.saveToNativeBridge = saveToNativeBridge;
if (typeof appScheduleAutoSync !== 'undefined') window.scheduleAutoSync = appScheduleAutoSync;
if (typeof getGoogleKeyNamesList !== 'undefined')
  window.getGoogleKeyNamesList = getGoogleKeyNamesList;
if (typeof setGoogleKeyNamesList !== 'undefined')
  window.setGoogleKeyNamesList = setGoogleKeyNamesList;
if (typeof getExternalConfigsObj !== 'undefined')
  window.getExternalConfigsObj = getExternalConfigsObj;
if (typeof setExternalConfigsObj !== 'undefined')
  window.setExternalConfigsObj = setExternalConfigsObj;
if (typeof setGoogleKeysList !== 'undefined') window.setGoogleKeysList = setGoogleKeysList;
if (typeof updateKeyQuotaUI !== 'undefined') window.updateKeyQuotaUI = updateKeyQuotaUI;
if (typeof showToast !== 'undefined') window.showToast = showToast;
if (typeof deobfuscateKey !== 'undefined') window.deobfuscateKey = deobfuscateKey;
if (typeof stripThinkingForCopy !== 'undefined') window.stripThinkingForCopy = stripThinkingForCopy;
if (typeof getSessionApiKey !== 'undefined') window.getSessionApiKey = getSessionApiKey;
if (typeof updateColorPickerUI !== 'undefined') window.updateColorPickerUI = updateColorPickerUI;
// Expose helpers/state that were left module-private after the GĐ5-6 split but are
// still referenced by classic scripts (send-pipeline.js, hands-free.js, message-tts.js).
const exposeState = (name, get, set) =>
  Object.defineProperty(window, name, { get, set, configurable: true });

if (typeof extractHashKeywords !== 'undefined') window.extractHashKeywords = extractHashKeywords;
if (typeof btnSendHf !== 'undefined') window.btnSendHf = btnSendHf;

exposeState(
  'isHandsFreeActive',
  () => isHandsFreeActive,
  v => {
    isHandsFreeActive = v;
  }
);
exposeState(
  'isHandsFreeSpeaking',
  () => isHandsFreeSpeaking,
  v => {
    isHandsFreeSpeaking = v;
  }
);
exposeState(
  'isHandsFreeUserTalking',
  () => isHandsFreeUserTalking,
  v => {
    isHandsFreeUserTalking = v;
  }
);
exposeState(
  'autoSummaryThreshold',
  () => autoSummaryThreshold,
  v => {
    autoSummaryThreshold = v;
  }
);
exposeState(
  'contextMsgCount',
  () => contextMsgCount,
  v => {
    contextMsgCount = v;
  }
);
exposeState(
  '_nativeSyncTimer',
  () => _nativeSyncTimer,
  v => {
    _nativeSyncTimer = v;
  }
);
exposeState(
  'handsFreeAnalyser',
  () => handsFreeAnalyser,
  v => {
    handsFreeAnalyser = v;
  }
);
exposeState(
  'handsFreeAudioChunks',
  () => handsFreeAudioChunks,
  v => {
    handsFreeAudioChunks = v;
  }
);
exposeState(
  'handsFreeAudioCtx',
  () => handsFreeAudioCtx,
  v => {
    handsFreeAudioCtx = v;
  }
);
exposeState(
  'handsFreeMediaStream',
  () => handsFreeMediaStream,
  v => {
    handsFreeMediaStream = v;
  }
);
exposeState(
  'handsFreeRecorder',
  () => handsFreeRecorder,
  v => {
    handsFreeRecorder = v;
  }
);
exposeState(
  'handsFreeSpeechStartTime',
  () => handsFreeSpeechStartTime,
  v => {
    handsFreeSpeechStartTime = v;
  }
);
exposeState(
  'handsFreeTranscribeController',
  () => handsFreeTranscribeController,
  v => {
    handsFreeTranscribeController = v;
  }
);
exposeState(
  'handsFreeVadInterval',
  () => handsFreeVadInterval,
  v => {
    handsFreeVadInterval = v;
  }
);
exposeState(
  'currentSpeakingAbort',
  () => currentSpeakingAbort,
  v => {
    currentSpeakingAbort = v;
  }
);
exposeState(
  'currentSpeakingAudio',
  () => currentSpeakingAudio,
  v => {
    currentSpeakingAudio = v;
  }
);
exposeState(
  'currentSpeakingBtn',
  () => currentSpeakingBtn,
  v => {
    currentSpeakingBtn = v;
  }
);
exposeState(
  'currentSpeakingUrls',
  () => currentSpeakingUrls,
  v => {
    currentSpeakingUrls = v;
  }
);

if (typeof appRenderSel !== 'undefined') window.renderSel = appRenderSel;
if (typeof updateTokenCount !== 'undefined') window.updateTokenCount = updateTokenCount;
if (typeof appNewSess !== 'undefined') window.newSess = appNewSess;
if (typeof processUploadFiles !== 'undefined') window.processUploadFiles = processUploadFiles;
if (typeof formatGoogleApiError !== 'undefined') window.formatGoogleApiError = formatGoogleApiError;
if (typeof getNowTime24h !== 'undefined') window.getNowTime24h = getNowTime24h;
if (typeof isThinkingHidden !== 'undefined') window.isThinkingHidden = isThinkingHidden;
if (typeof mergeThinkingSegments !== 'undefined')
  window.mergeThinkingSegments = mergeThinkingSegments;
if (typeof mergeAdjacentThinkingBlocks !== 'undefined')
  window.mergeAdjacentThinkingBlocks = mergeAdjacentThinkingBlocks;
if (typeof buildThinkingDetailsHtml !== 'undefined')
  window.buildThinkingDetailsHtml = buildThinkingDetailsHtml;
if (typeof thinkingStats !== 'undefined') window.thinkingStats = thinkingStats;
if (typeof renderMsgContent !== 'undefined') window.renderMsgContent = renderMsgContent;
if (typeof appendMsg !== 'undefined') window.appendMsg = appendMsg;
if (typeof reRenderHistory !== 'undefined') window.reRenderHistory = reRenderHistory;
if (typeof captureChatScroll !== 'undefined') window.captureChatScroll = captureChatScroll;
if (typeof restoreChatScroll !== 'undefined') window.restoreChatScroll = restoreChatScroll;
if (typeof copyRawText !== 'undefined') window.copyRawText = copyRawText;
if (typeof getDynamicSI !== 'undefined') window.getDynamicSI = getDynamicSI;
if (typeof appTryAutoNameSession !== 'undefined') window.tryAutoNameSession = appTryAutoNameSession;
if (typeof appCondenseSessionMemory !== 'undefined')
  window.condenseSessionMemory = appCondenseSessionMemory;
if (typeof forkSessionAt !== 'undefined') window.forkSessionAt = forkSessionAt;
if (typeof openShareTargetModal !== 'undefined') window.openShareTargetModal = openShareTargetModal;
if (typeof processSharedUrl !== 'undefined') window.processSharedUrl = processSharedUrl;
if (typeof handleIncomingWebShare !== 'undefined')
  window.handleIncomingWebShare = handleIncomingWebShare;
if (typeof renderFollowUpChips !== 'undefined') window.renderFollowUpChips = renderFollowUpChips;
if (typeof generateFollowUpSuggestions !== 'undefined')
  window.generateFollowUpSuggestions = generateFollowUpSuggestions;
if (typeof initSelectionToolbar !== 'undefined') window.initSelectionToolbar = initSelectionToolbar;
if (typeof currentSelectedText !== 'undefined') window.currentSelectedText = currentSelectedText;
if (typeof hideSelectionToolbar !== 'undefined') window.hideSelectionToolbar = hideSelectionToolbar;
if (typeof renderLibrary !== 'undefined') window.renderLibrary = renderLibrary;
if (typeof addFileFromLib !== 'undefined') window.addFileFromLib = addFileFromLib;
if (typeof saveFileToLib !== 'undefined') window.saveFileToLib = saveFileToLib;
if (typeof getAllFilesFromLib !== 'undefined') window.getAllFilesFromLib = getAllFilesFromLib;
if (typeof deleteFromDB !== 'undefined') window.deleteFromDB = deleteFromDB;
if (typeof getAllFromDB !== 'undefined') window.getAllFromDB = getAllFromDB;
if (typeof saveToDB !== 'undefined') window.saveToDB = saveToDB;
if (typeof initDB !== 'undefined') window.initDB = initDB;
if (typeof fileToBase64 !== 'undefined') window.fileToBase64 = fileToBase64;
if (typeof compressImageIfNeeded !== 'undefined')
  window.compressImageIfNeeded = compressImageIfNeeded;
if (typeof extractYouTubeContent !== 'undefined')
  window.extractYouTubeContent = extractYouTubeContent;
if (typeof extractWebPageContent !== 'undefined')
  window.extractWebPageContent = extractWebPageContent;
if (typeof fetchTavilySearch !== 'undefined') window.fetchTavilySearch = fetchTavilySearch;
if (typeof fetchSerperSearch !== 'undefined') window.fetchSerperSearch = fetchSerperSearch;
if (typeof resolveCompatProvider !== 'undefined')
  window.resolveCompatProvider = resolveCompatProvider;
if (typeof buildReasoningPayload !== 'undefined')
  window.buildReasoningPayload = buildReasoningPayload;
if (typeof buildNvidiaThinking !== 'undefined') window.buildNvidiaThinking = buildNvidiaThinking;
if (typeof AUX_FALLBACK_MODELS !== 'undefined') window.AUX_FALLBACK_MODELS = AUX_FALLBACK_MODELS;
if (typeof EXPLABS_MODELS !== 'undefined') window.EXPLABS_MODELS = EXPLABS_MODELS;
if (typeof COMPAT_PROVIDERS !== 'undefined') window.COMPAT_PROVIDERS = COMPAT_PROVIDERS;
if (typeof COMPAT_MODEL_OPTS !== 'undefined') window.COMPAT_MODEL_OPTS = COMPAT_MODEL_OPTS;
if (typeof THINKING_LEVELS_BY_MODEL !== 'undefined')
  window.THINKING_LEVELS_BY_MODEL = THINKING_LEVELS_BY_MODEL;
if (typeof THINKING_LEVEL_LABELS !== 'undefined')
  window.THINKING_LEVEL_LABELS = THINKING_LEVEL_LABELS;
if (typeof DEFAULT_THINKING_LEVELS !== 'undefined')
  window.DEFAULT_THINKING_LEVELS = DEFAULT_THINKING_LEVELS;
if (typeof getModelThinkingLevels !== 'undefined')
  window.getModelThinkingLevels = getModelThinkingLevels;
if (typeof resolveThinkingLevel !== 'undefined') window.resolveThinkingLevel = resolveThinkingLevel;
if (typeof NVIDIA_DEFAULT_PROXY !== 'undefined') window.NVIDIA_DEFAULT_PROXY = NVIDIA_DEFAULT_PROXY;
if (typeof getFlashModelBucket !== 'undefined') window.getFlashModelBucket = getFlashModelBucket;
if (typeof findSlotIndexForKey !== 'undefined') window.findSlotIndexForKey = findSlotIndexForKey;
if (typeof recordKeyRequest !== 'undefined') window.recordKeyRequest = recordKeyRequest;
if (typeof openRouterKeys !== 'undefined') window.openRouterKeys = openRouterKeys;
if (typeof openRouterKeyIndex !== 'undefined') window.openRouterKeyIndex = openRouterKeyIndex;
if (typeof nvidiaKeys !== 'undefined') window.nvidiaKeys = nvidiaKeys;
if (typeof nvidiaKeyIndex !== 'undefined') window.nvidiaKeyIndex = nvidiaKeyIndex;
if (typeof cohereKeys !== 'undefined') window.cohereKeys = cohereKeys;
if (typeof cohereKeyIndex !== 'undefined') window.cohereKeyIndex = cohereKeyIndex;
if (typeof explabsKeys !== 'undefined') window.explabsKeys = explabsKeys;
if (typeof explabsKeyIndex !== 'undefined') window.explabsKeyIndex = explabsKeyIndex;
if (typeof findOpenRouterSlotIndexForKey !== 'undefined')
  window.findOpenRouterSlotIndexForKey = findOpenRouterSlotIndexForKey;
if (typeof findNvidiaSlotIndexForKey !== 'undefined')
  window.findNvidiaSlotIndexForKey = findNvidiaSlotIndexForKey;
if (typeof findCohereSlotIndexForKey !== 'undefined')
  window.findCohereSlotIndexForKey = findCohereSlotIndexForKey;
if (typeof findExplabsSlotIndexForKey !== 'undefined')
  window.findExplabsSlotIndexForKey = findExplabsSlotIndexForKey;
if (typeof recordOpenRouterRequest !== 'undefined')
  window.recordOpenRouterRequest = recordOpenRouterRequest;
if (typeof recordNvidiaRequest !== 'undefined') window.recordNvidiaRequest = recordNvidiaRequest;
if (typeof recordCohereRequest !== 'undefined') window.recordCohereRequest = recordCohereRequest;
if (typeof recordExplabsRequest !== 'undefined') window.recordExplabsRequest = recordExplabsRequest;
// getGoogleKeysList được js/api-keys.js xuất qua window.

// --- [GEMINI TTS STUDIO PRO MODULE MOVED TO js/tts.js] ---
// (initTTSStudio được tts.js tự gọi khi module được nạp theo nhu cầu)

// Init Web Share Target & Shortcuts listener and Storage estimation
handleIncomingWebShare();

// [Quản lý Key Quota Modal & Events đã được chuyển sang js/quota.js]

// Auto-sync & refresh quota when switching back to tab (Mobile / Desktop)
window.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    updateKeyQuotaUI();
    const lastSync = Number(ls.getItem('jarvis_gist_last_sync_timestamp') || 0);
    if (Date.now() - lastSync > 30000 && ls.getItem('jarvis_auto_sync_cloud') !== 'false') {
      if (typeof window.JarvisSync?.performSmartSync === 'function') {
        window.JarvisSync.performSmartSync({ silent: true }).catch(() => {});
      }
    }
  }
});

// Đảm bảo cuộn chuột & kéo thả ngang PC được gắn đầy đủ
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.enableHorizontalScrollAndDrag($('tabs-container'));
    window.enableHorizontalScrollAndDrag(document.querySelector('.input-tools-scroll'));
    window.enableHorizontalScrollAndDrag($('image-preview-grid'));
  });
} else {
  window.enableHorizontalScrollAndDrag($('tabs-container'));
  window.enableHorizontalScrollAndDrag(document.querySelector('.input-tools-scroll'));
  window.enableHorizontalScrollAndDrag($('image-preview-grid'));
}

// ==========================================
// KHỐI: MAX CARE • NHẮC UỐNG THUỐC (Đã tách sang js/medication.js)
// ==========================================

// Đóng Modal đang mở khi nhấn phím Back phần cứng Android
window.closeActiveModal = function () {
  // Native dialog stack: chỉ đóng top dialog, không để Settings/cha còn inert.
  const topDialog = window.__jarvisTopModalDialog?.();
  if (topDialog) {
    if (typeof topDialog.__jarvisCloseHandler === 'function') {
      topDialog.__jarvisCloseHandler();
    } else if (
      topDialog.classList.contains('jarvis-confirm-dialog') &&
      typeof window.__jarvisCancelConfirmDialog === 'function'
    ) {
      window.__jarvisCancelConfirmDialog();
    } else {
      window.__jarvisCloseModalDialog?.(topDialog);
    }
    return true;
  }
  // Fallback cho DOM cũ trong lúc partial/module chưa được nâng cấp.
  const editPersona = $('persona-edit-modal');
  if (editPersona && editPersona.style.display === 'flex') {
    if (
      window.JarvisPersonaStore &&
      typeof window.JarvisPersonaStore.closeEditModal === 'function'
    ) {
      window.JarvisPersonaStore.closeEditModal();
    } else {
      editPersona.style.display = 'none';
      const ov = $('modal-overlay');
      if (ov) ov.style.display = 'none';
    }
    return true;
  }
  const personas = $('personas-modal');
  if (personas && personas.style.display === 'flex') {
    if (
      window.JarvisPersonaStore &&
      typeof window.JarvisPersonaStore.closePersonasModal === 'function'
    ) {
      window.JarvisPersonaStore.closePersonasModal();
    } else {
      personas.style.display = 'none';
      const ov = $('modal-overlay');
      if (ov) ov.style.display = 'none';
    }
    return true;
  }
  const maxFormModalEl = $('max-form-modal');
  if (maxFormModalEl && (maxFormModalEl.open || maxFormModalEl.style.display === 'flex')) {
    if (typeof window.closeMaxFormModal === 'function') window.closeMaxFormModal();
    else {
      window.__jarvisCloseModalDialog?.(maxFormModalEl);
    }
    return true;
  }
  const maxMedModalEl = $('max-medication-modal');
  if (maxMedModalEl && (maxMedModalEl.open || maxMedModalEl.style.display === 'flex')) {
    if (typeof window.closeMedicationModal === 'function') window.closeMedicationModal();
    else {
      window.__jarvisCloseModalDialog?.(maxMedModalEl);
    }
    return true;
  }
  const ttsModalEl = $('tts-studio-modal');
  if (ttsModalEl && (ttsModalEl.open || ttsModalEl.style.display === 'flex')) {
    if (typeof window.closeTTSStudioModal === 'function') window.closeTTSStudioModal();
    else {
      window.__jarvisCloseModalDialog?.(ttsModalEl);
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  if ($('knowledge-modal') && $('knowledge-modal').style.display === 'flex') {
    if (typeof window.closeKnowledgeModal === 'function') window.closeKnowledgeModal();
    else {
      $('knowledge-modal').style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  if ($('settings-modal') && $('settings-modal').style.display === 'flex') {
    $('settings-modal').style.display = 'none';
    $('modal-overlay').style.display = 'none';
    return true;
  }
  if ($('key-quota-modal') && $('key-quota-modal').style.display === 'block') {
    closeKeyQuotaModal();
    return true;
  }
  const fileLibraryModalEl = $('file-library-modal');
  if (
    fileLibraryModalEl &&
    (fileLibraryModalEl.open || fileLibraryModalEl.style.display === 'flex')
  ) {
    if (fileLibraryModalEl.open) window.__jarvisCloseModalDialog?.(fileLibraryModalEl);
    else {
      fileLibraryModalEl.style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  const searchModalEl = $('search-modal');
  if (searchModalEl && (searchModalEl.open || searchModalEl.style.display === 'flex')) {
    if (searchModalEl.open) window.__jarvisCloseModalDialog?.(searchModalEl);
    else {
      searchModalEl.style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  if (
    $('daily-briefing-modal') &&
    ($('daily-briefing-modal').style.display === 'flex' ||
      $('daily-briefing-modal').style.display === 'block')
  ) {
    $('daily-briefing-modal').style.display = 'none';
    $('modal-overlay').style.display = 'none';
    return true;
  }
  const promptLibraryModalEl = $('prompt-library-modal');
  if (
    promptLibraryModalEl &&
    (promptLibraryModalEl.open || promptLibraryModalEl.style.display === 'flex')
  ) {
    if (promptLibraryModalEl.open) window.__jarvisCloseModalDialog?.(promptLibraryModalEl);
    else {
      promptLibraryModalEl.style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  const shareTargetModalEl = $('share-target-modal');
  if (
    shareTargetModalEl &&
    (shareTargetModalEl.open || shareTargetModalEl.style.display === 'block')
  ) {
    if (shareTargetModalEl.open) window.__jarvisCloseModalDialog?.(shareTargetModalEl);
    else {
      shareTargetModalEl.style.display = 'none';
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  if ($('command-palette-modal') && $('command-palette-modal').style.display === 'block') {
    $('command-palette-modal').style.display = 'none';
    $('modal-overlay').style.display = 'none';
    return true;
  }
  const liveCallModalEl = $('live-call-modal');
  if (liveCallModalEl && (liveCallModalEl.open || liveCallModalEl.style.display === 'flex')) {
    if (typeof window.endLiveCall === 'function') window.endLiveCall();
    else {
      window.__jarvisCloseModalDialog?.(liveCallModalEl);
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  const liveTranslateModalEl = $('live-translate-modal');
  if (
    liveTranslateModalEl &&
    (liveTranslateModalEl.open || liveTranslateModalEl.style.display === 'flex')
  ) {
    if (typeof window.closeLiveTranslateModal === 'function') window.closeLiveTranslateModal();
    else {
      window.__jarvisCloseModalDialog?.(liveTranslateModalEl);
      $('modal-overlay').style.display = 'none';
    }
    return true;
  }
  return false;
};

// ==========================================================================
// OFFLINE QUEUE FLUSH HANDLER
// Được gọi bởi js/offline-queue.js khi SW báo có mạng trở lại (FLUSH_OFFLINE_QUEUE)
// ==========================================================================
window.__jarvisSendQueuedMessage = async function (item) {
  // Gọi lại luồng gửi tin nhắn chính với nội dung từ hàng đợi
  const { text, txtContent, model, engine, sessionId } = item;
  if (!text && !txtContent) return;

  // Tạm thời chuyển sang phiên đó nếu khác
  const wasActive = activeId === sessionId;
  if (!wasActive && sessions.some(s => s.id === sessionId)) {
    appSwitchSess(sessionId);
  }

  // Set model/engine
  if (model) DOM.model.value = model;
  if (engine) DOM.engineSel.value = engine;

  // Điền nội dung vào input
  DOM.input.value = text;
  if (txtContent) {
    // Gắn nội dung văn bản (từ file) - giả định processUploadFiles có thể xử lý
    // Ở đây chỉ ghi nhận để sendMessage dùng
    window.__jarvisQueuedTxtContent = txtContent;
  }

  // Gửi tin nhắn (gọi hàm sendMessage nội bộ)
  // sendMessage là handler chính của nút Gửi (DOM.sendBtn.onclick)
  // Ta gọi trực tiếp logic gửi thay vì click nút để tránh double-trigger
  await sendMessage();

  // Khôi phục input
  DOM.input.value = '';
  window.__jarvisQueuedTxtContent = null;

  // Trở về phiên cũ nếu cần
  if (!wasActive && sessions.some(s => s.id === activeId)) {
    appSwitchSess(activeId);
  }
};

// Hàm gửi tin nhắn nội bộ (trích xuất từ DOM.sendBtn.onclick)
async function sendMessage() {
  // Logic gửi tin nhắn - gọi lại handler của nút Gửi
  // Phải tạo AbortController mới
  abortController = new AbortController();
  isProcessing = true;

  try {
    // Lấy nội dung từ input (đã được set ở __jarvisSendQueuedMessage)
    const rawMsg = DOM.input.value.trim();
    const msg = rawMsg;
    const txtContent = window.__jarvisQueuedTxtContent || '';
    const filesData = []; // Offline queue chỉ lưu tin nhắn văn bản

    if (!msg && !filesData.length && !txtContent) return;

    // Gọi lại logic sendMessage từ send-pipeline.js
    // send-pipeline.js là module riêng, ta phải gọi hàm export của nó
    // Vì send-pipeline.js gán DOM.sendBtn.onclick, ta trigger click đó
    window.dispatchEvent(new CustomEvent('jarvis:composer-send'));

    // Đợi cho đến khi isProcessing = false
    while (isProcessing) {
      await new Promise(r => setTimeout(r, 50));
    }
  } catch (e) {
    console.warn('[Offline flush] sendMessage error:', e);
    isProcessing = false;
    throw e;
  }
}

// P4: populate #live-voice-select từ GEMINI_TTS_VOICES (tts-voices.js — static, luôn có mặt)
// Giữ giọng đang chọn (từ ls 'live_voice_name'); fallback nếu danh sách chưa load.
const populateLiveVoiceSelect = () => {
  const sel = $('live-voice-select');
  if (!sel) return;
  const current = ls.getItem('live_voice_name') || sel.value || 'Charon';
  const voices =
    window.GEMINI_TTS_VOICES ||
    (window.JarvisTTS && window.JarvisTTS.getVoices ? window.JarvisTTS.getVoices() : null);
  if (!voices || !voices.length) return;
  sel.innerHTML = '';
  const maleGroup = document.createElement('optgroup');
  maleGroup.label = 'Nam';
  const femaleGroup = document.createElement('optgroup');
  femaleGroup.label = 'Nữ';
  voices.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.name;
    opt.textContent = v.label || v.name;
    if (v.gender === 'female') femaleGroup.appendChild(opt);
    else maleGroup.appendChild(opt);
    if (v.name === current) opt.selected = true;
  });
  sel.appendChild(maleGroup);
  sel.appendChild(femaleGroup);
  if (sel.value !== current) sel.value = current;
};

// Khởi tạo Max Medication Reminder khi DOM sẵn sàng (defer sau first paint để không chặn render)
const launchAppInits = () => {
  const run = () => {
    populateLiveVoiceSelect();
    if (typeof window.initMaxMedicationReminder === 'function') window.initMaxMedicationReminder();
    if (window.JarvisNativeBridge && typeof window.JarvisNativeBridge.onAppReady === 'function') {
      try {
        window.JarvisNativeBridge.onAppReady();
      } catch (e) {}
    }
  };
  if (typeof requestIdleCallback === 'function') {
    requestIdleCallback(run, { timeout: 2000 });
  } else {
    setTimeout(run, 300);
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', launchAppInits);
} else {
  setTimeout(launchAppInits, 80);
}

// Phase D: File Handling API — nhận file do OS mở bằng app
if ('launchQueue' in window && typeof window.launchQueue.setConsumer === 'function') {
  try {
    window.launchQueue.setConsumer(async launchParams => {
      const files = launchParams && launchParams.files ? launchParams.files : [];
      if (!files.length) return;
      try {
        const fileHandles = await Promise.all(files.map(f => f.getFile()));
        if (typeof window.processUploadFiles === 'function') {
          await window.processUploadFiles(fileHandles);
        } else {
          console.warn('[FileHandling] processUploadFiles chưa sẵn sàng');
        }
      } catch (e) {
        console.warn('[FileHandling] lỗi:', e);
        if (typeof window.showToast === 'function')
          window.showToast('Không mở được tệp.', 'danger');
      }
    });
  } catch (e) {
    console.warn('[FileHandling] setConsumer lỗi:', e);
  }
}

document.addEventListener('click', e => {
  const toggleDp = e.target.closest('[data-action="toggle-dp-section"]');
  if (toggleDp) {
    if (typeof window.toggleDpSection === 'function') window.toggleDpSection();
    return;
  }
  const exportClean = e.target.closest('[data-action="export-clean-article"]');
  if (exportClean) {
    if (typeof window.exportCleanArticle === 'function') window.exportCleanArticle();
    return;
  }
  const exportPdf = e.target.closest('[data-action="export-chat-pdf"]');
  if (exportPdf) {
    if (typeof window.exportChatPDF === 'function') window.exportChatPDF();
    return;
  }
  const exportDoc = e.target.closest('[data-action="export-chat-doc"]');
  if (exportDoc) {
    if (typeof window.exportChatDoc === 'function') window.exportChatDoc();
    return;
  }
  const exportAll = e.target.closest('[data-action="export-all-sessions"]');
  if (exportAll) {
    if (typeof window.exportAllSessions === 'function') window.exportAllSessions();
    return;
  }
  const triggerImport = e.target.closest('[data-action="trigger-import-all"]');
  if (triggerImport) {
    const input = document.getElementById('import-all-input');
    if (input) input.click();
    return;
  }
  const clearActive = e.target.closest('[data-action="clear-active-session"]');
  if (clearActive) {
    if (typeof window.clearActiveSession === 'function') window.clearActiveSession();
  }
});

// Mốc đo: app.js đã chạy xong (handler Gửi, toàn bộ sự kiện UI đã gắn)
window.JarvisPerf?.mark('app-ready');
