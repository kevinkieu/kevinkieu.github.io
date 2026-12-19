/* ==========================================================================
   Jarvis AI - Global Variables & Early Initialization
   This file MUST load FIRST (before all other modules) to define global
   variables that other modules depend on.
   ========================================================================== */

// --- CORE UTILITIES ---
const $ = id => document.getElementById(id);
const ls = localStorage;
const ss = sessionStorage;

// Minimal window bindings
window.$ = $;
window.$$ = $;
window.ls = ls;
window.ss = ss;
window.lsRef = ls;
window.ssRef = ss;

// --- GLOBAL STATE VARIABLES (initialized early for modules) ---
// These are declared with let/var so they can be reassigned later by app.js
// NOTE: Actual state lives in js/state.js (ES Module). This file mirrors it
// to window.* for backward compatibility with classic scripts.
// sessions / activeId / chatHistory / openTabs now live in Svelte
// session-store.svelte.ts (installed by main.ts). No globals.js shim here.
let filesData = [];
let txtContent = '';
let isProcessing = false;
let abortController = null;

let apiKeys = [];
let globalKeyIndex = 0;
let liveKeyIndex = 0;
let liveRetryCount = 0;

let folders = [];
let activeFolder = 'All';
let customPrompts = [];

let oLay = null;
let currentSelectedText = '';

let openRouterKeys = [];
let openRouterKeyIndex = 0;

let nvidiaKeys = [];
let nvidiaKeyIndex = 0;

let cohereKeys = [];
let cohereKeyIndex = 0;

let explabsKeys = [];
let explabsKeyIndex = 0;

let cfgMap = [];

let SAFETY = [];
let FLASH_LITE_MODEL = '';
// DOM is owned by js/app.js (Proxy over DOM_ID_MAP). Keep a plain placeholder
// on window until app.js runs; do not declare a lexical `DOM` here, otherwise
// TypeScript treats it as a global redeclaration of app.js's `const DOM`.
if (typeof window.DOM === 'undefined') window.DOM = {};

let closeModals = null;

// --- NATIVE MODAL DIALOG STACK (Settings + Persona dialogs) ---
const jarvisModalDialogStack = [];
window.__jarvisOpenModalDialog = dialog => {
  if (!dialog) return false;
  if (dialog.open) {
    if (!jarvisModalDialogStack.includes(dialog)) jarvisModalDialogStack.push(dialog);
    return dialog.dataset.jarvisDialogNative === 'true';
  }

  dialog.__jarvisReturnFocus = document.activeElement;
  let nativeModal = false;
  if (typeof dialog.showModal === 'function') {
    try {
      dialog.showModal();
      nativeModal = true;
    } catch (_) {
      // Fallback bên dưới cho WebView có API nhưng chưa triển khai đầy đủ.
    }
  }

  if (nativeModal) {
    dialog.dataset.jarvisDialogNative = 'true';
    dialog.style.removeProperty('display');
    dialog.style.removeProperty('z-index');
  } else {
    dialog.setAttribute('open', '');
    dialog.dataset.jarvisDialogNative = 'false';
    dialog.dataset.jarvisDialogFallback = 'true';
    dialog.style.display = 'flex';
    const baseZ = Number.parseInt(window.getComputedStyle(dialog).zIndex, 10) || 2005;
    dialog.style.zIndex = String(Math.max(baseZ, 2005) + jarvisModalDialogStack.length);
    const overlay = document.getElementById('modal-overlay');
    if (overlay) overlay.style.display = 'block';
  }

  jarvisModalDialogStack.push(dialog);
  if (!dialog.__jarvisDialogCloseBound) {
    dialog.__jarvisDialogCloseBound = true;
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      const index = jarvisModalDialogStack.indexOf(dialog);
      if (index >= 0) jarvisModalDialogStack.splice(index, 1);
      delete dialog.dataset.jarvisDialogNative;
      if (window.__jarvisRefreshDialogTrap) window.__jarvisRefreshDialogTrap();
    });
  }
  if (window.__jarvisRefreshDialogTrap) window.__jarvisRefreshDialogTrap();
  return nativeModal;
};
window.__jarvisCloseModalDialog = dialog => {
  if (!dialog) return false;
  const wasFallback = dialog.dataset.jarvisDialogFallback === 'true';
  const wasNative = dialog.dataset.jarvisDialogNative === 'true';
  if (wasNative && dialog.open && typeof dialog.close === 'function') {
    try {
      dialog.close();
    } catch (_) {
      dialog.removeAttribute('open');
    }
  } else {
    dialog.removeAttribute('open');
  }
  dialog.style.display = 'none';
  dialog.style.removeProperty('z-index');
  delete dialog.dataset.jarvisDialogNative;
  delete dialog.dataset.jarvisDialogFallback;
  const index = jarvisModalDialogStack.indexOf(dialog);
  if (index >= 0) jarvisModalDialogStack.splice(index, 1);
  if (wasFallback) {
    const hasFallback = jarvisModalDialogStack.some(
      item => item.open && item.dataset.jarvisDialogFallback === 'true'
    );
    if (!hasFallback) {
      const overlay = document.getElementById('modal-overlay');
      if (overlay) overlay.style.display = 'none';
    }
    const previousFocus = dialog.__jarvisReturnFocus;
    if (
      previousFocus &&
      document.contains(previousFocus) &&
      typeof previousFocus.focus === 'function'
    ) {
      try {
        previousFocus.focus();
      } catch (_) {}
    }
  }
  if (window.__jarvisRefreshDialogTrap) window.__jarvisRefreshDialogTrap();
  return true;
};
window.__jarvisTopModalDialog = () => {
  for (let i = jarvisModalDialogStack.length - 1; i >= 0; i--) {
    const dialog = jarvisModalDialogStack[i];
    if (dialog.isConnected && dialog.open) return dialog;
    jarvisModalDialogStack.splice(i, 1);
  }
  const active = document.activeElement?.closest?.('dialog[open]');
  if (active) return active;
  const nativeDialogs = document.querySelectorAll('dialog:modal');
  if (nativeDialogs.length) return nativeDialogs[nativeDialogs.length - 1];
  return null;
};
window.__jarvisDialogStack = jarvisModalDialogStack;

// --- EXPOSE GLOBAL STATE VIA Object.defineProperty (for reactivity) ---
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
Object.defineProperty(window, 'apiKeys', {
  get: () => apiKeys,
  set: v => {
    apiKeys = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'globalKeyIndex', {
  get: () => globalKeyIndex,
  set: v => {
    globalKeyIndex = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'folders', {
  get: () => folders,
  set: v => {
    folders = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'activeFolder', {
  get: () => activeFolder,
  set: v => {
    activeFolder = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'customPrompts', {
  get: () => customPrompts,
  set: v => {
    customPrompts = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'oLay', {
  get: () => oLay,
  set: v => {
    oLay = v;
  },
  configurable: true,
});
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
Object.defineProperty(window, 'nvidiaKeys', {
  get: () => nvidiaKeys,
  set: v => {
    nvidiaKeys = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'nvidiaKeyIndex', {
  get: () => nvidiaKeyIndex,
  set: v => {
    nvidiaKeyIndex = Number(v) || 0;
  },
  configurable: true,
});
Object.defineProperty(window, 'cohereKeys', {
  get: () => cohereKeys,
  set: v => {
    cohereKeys = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'cohereKeyIndex', {
  get: () => cohereKeyIndex,
  set: v => {
    cohereKeyIndex = Number(v) || 0;
  },
  configurable: true,
});
Object.defineProperty(window, 'explabsKeys', {
  get: () => explabsKeys,
  set: v => {
    explabsKeys = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'explabsKeyIndex', {
  get: () => explabsKeyIndex,
  set: v => {
    explabsKeyIndex = Number(v) || 0;
  },
  configurable: true,
});
Object.defineProperty(window, 'cfgMap', {
  get: () => cfgMap,
  set: v => {
    cfgMap = v;
  },
  configurable: true,
});

// window.$ / $$ / ls / ss / lsRef / ssRef được gán trực tiếp ở trên (const, không dùng setter).
Object.defineProperty(window, 'SAFETY', {
  get: () => SAFETY,
  set: v => {
    SAFETY = v;
  },
  configurable: true,
});
Object.defineProperty(window, 'FLASH_LITE_MODEL', {
  get: () => FLASH_LITE_MODEL,
  set: v => {
    FLASH_LITE_MODEL = v;
  },
  configurable: true,
});
// --- CORE UTILITY FUNCTIONS (minimal implementations for early access) ---
window.escapeHtml = function (str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

window.getNowTime24h = function () {
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
};

window.formatGoogleApiError = function (e) {
  const m = e?.message || '';
  return m.includes('429') || m.includes('RESOURCE_EXHAUSTED')
    ? '⚠️ Hết Quota (429).'
    : m.includes('503') || m.includes('UNAVAILABLE')
      ? '⚠️ Máy chủ quá tải (503).'
      : m
        ? '❌ Lỗi: ' + m
        : '❌ Lỗi máy chủ Google.';
};

window.showToast = function (m, t) {
  if (t === undefined) t = 'success';
  const toast = $('toast');
  if (!toast) return console.log('[' + t + '] ' + m);
  clearTimeout(window._toastTO);
  toast.innerText = m;
  toast.className = 'toast ' + t + ' show';
  window._toastTO = setTimeout(function () {
    toast.classList.remove('show');
  }, 3200);
};

const SETTINGS_LAST_OPEN_KEY = 'jarvis_settings_last_open_section';

// --- COLLAPSIBLE SECTION UTILITY ---
/**
 * Tạo section có thể collapse/expand cho settings
 * @param {string} sectionId - ID của section (để lưu localStorage)
 * @param {string} headerSelector - Selector cho header element (mặc định tìm .settings-group legend hoặc .section-header)
 * @param {string} contentSelector - Selector cho content element (mặc định tìm nội dung sau header)
 */
window.makeCollapsibleSection = function (sectionId, headerSelector, contentSelector) {
  let header = document.querySelector(headerSelector);
  let content = document.querySelector(contentSelector);

  // Nếu không tìm thấy header/content, thử tìm theo cấu trúc mặc định
  if (!header) {
    header = document.querySelector(
      '#' +
        sectionId +
        ' .settings-group legend, #' +
        sectionId +
        ' .section-header, #' +
        sectionId +
        ' fieldset legend'
    );
  }
  if (!content) {
    // Tìm content: phần tử tiếp theo sau header, hoặc tất cả các element con trừ legend/header
    if (header && header.parentElement) {
      content = header.parentElement.querySelector(
        '.settings-group > *:not(legend), .section-content, .collapsible-content'
      );
    }
  }

  if (!header || !content) {
    console.warn('[makeCollapsibleSection] Không tìm thấy header/content cho', sectionId);
    return;
  }

  // Thêm class và attribute cho header
  header.classList.add('collapsible-header');
  header.setAttribute('role', 'button');
  header.setAttribute('aria-expanded', 'true');

  // Thêm icon toggle nếu chưa có
  let toggleIcon = header.querySelector('.section-toggle-icon');
  if (!toggleIcon) {
    toggleIcon = document.createElement('span');
    toggleIcon.className = 'section-toggle-icon';
    toggleIcon.innerHTML = '▼';
    header.appendChild(toggleIcon);
  }

  // Thêm class cho content
  content.classList.add('collapsible-content');
  const reduceMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  content.style.transition = reduceMotion
    ? 'none'
    : 'max-height 0.3s ease-out, opacity 0.3s ease-out, padding 0.3s ease-out, margin 0.3s ease-out';
  content.style.overflow = 'hidden';

  // Gập/mở THẬT: đặt max-height tường minh cho wrapper.
  // Trước đây chỉ toggle class .collapsed nhưng không có rule CSS nào cho nó và cũng không set
  // max-height, nên bấm vào legend không thấy gì xảy ra (panel không gập).
  // scrollHeight đo được cả khi wrapper đang bị max-height: 0 cắt bớt, nên mở lại vẫn đúng chiều cao.
  const expandHeight = () => {
    const h = content.scrollHeight;
    return h > 0 ? h + 'px' : 'none';
  };
  const applyCollapsed = collapsed => {
    content.classList.toggle('collapsed', collapsed);
    content.style.maxHeight = collapsed ? '0px' : expandHeight();
  };

  // Khôi phục trạng thái từ localStorage (mặc định ĐÓNG)
  const saved = localStorage.getItem('jarvis_section_collapsed_' + sectionId);
  const startCollapsed = saved !== '0';
  applyCollapsed(startCollapsed);
  header.setAttribute('aria-expanded', String(!startCollapsed));
  const initIcon = header.querySelector('.section-toggle-icon');
  if (initIcon) initIcon.style.transform = startCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)';

  // Mở xong thì bỏ giới hạn max-height để nội dung dài ra (mở rộng thêm) không bị cắt
  content.addEventListener('transitionend', e => {
    if (/** @type {any} */ (e).propertyName !== 'max-height') return;
    if (!content.classList.contains('collapsed')) content.style.maxHeight = 'none';
  });

  // Click handler
  header.onclick = function (e) {
    // Không toggle nếu click vào input/button/link
    if (
      e.target.tagName === 'INPUT' ||
      e.target.tagName === 'BUTTON' ||
      e.target.tagName === 'SELECT' ||
      e.target.tagName === 'A' ||
      e.target.tagName === 'LABEL' ||
      e.target.closest('label')
    ) {
      return;
    }

    const willOpen = content.classList.contains('collapsed');
    const isCollapsed = !content.classList.contains('collapsed');
    applyCollapsed(isCollapsed);
    header.setAttribute('aria-expanded', String(!isCollapsed));

    // Rotate icon
    const icon = header.querySelector('.section-toggle-icon');
    if (icon) {
      icon.style.transform = isCollapsed ? 'rotate(-90deg)' : 'rotate(0deg)';
    }

    // Lưu trạng thái per-section (tương thích machinery cũ)
    try {
      localStorage.setItem('jarvis_section_collapsed_' + sectionId, isCollapsed ? '1' : '0');
    } catch (_) {}

    // Accordion: mở section này thì đóng các section khác
    if (willOpen) {
      document
        .querySelectorAll('#settings-modal fieldset.settings-group.collapsible-section')
        .forEach(fs => {
          if (fs.id === sectionId) return;
          const w = fs.querySelector('.collapsible-content-wrapper');
          const lg = fs.querySelector('legend');
          if (!w) return;
          w.classList.add('collapsed');
          w.style.maxHeight = '0px';
          if (lg) {
            lg.setAttribute('aria-expanded', 'false');
            const ic = lg.querySelector('.section-toggle-icon');
            if (ic) ic.style.transform = 'rotate(-90deg)';
          }
          try {
            localStorage.setItem('jarvis_section_collapsed_' + fs.id, '1');
          } catch (_) {}
        });
      try {
        localStorage.setItem(SETTINGS_LAST_OPEN_KEY, sectionId);
      } catch (_) {}
    } else {
      // Đóng section hiện tại: nếu là section đang nhớ thì xoá để lần mở sau all closed
      try {
        if (localStorage.getItem(SETTINGS_LAST_OPEN_KEY) === sectionId) {
          localStorage.removeItem(SETTINGS_LAST_OPEN_KEY);
        }
      } catch (_) {}
    }
  };

  // Thêm style hover
  header.style.transition = 'background 0.15s ease';
  header.addEventListener('mouseenter', () => {
    header.style.background = 'rgba(99, 102, 241, 0.08)';
    header.style.borderRadius = 'var(--radius-sm)';
    header.style.padding = '4px 8px';
    header.style.margin = '-4px -8px';
  });
  header.addEventListener('mouseleave', () => {
    header.style.background = '';
    header.style.borderRadius = '';
    header.style.padding = '';
    header.style.margin = '';
  });

  return { header, content };
};

// Chỉ init cho fieldset có class "collapsible-section" (opt-in)
window.initCollapsibleSections = function () {
  const settingsModal = document.getElementById('settings-modal');
  if (!settingsModal) return;

  // Chỉ áp dụng cho fieldset có class "collapsible-section"
  const fieldsets = settingsModal.querySelectorAll('fieldset.settings-group.collapsible-section');
  fieldsets.forEach((fieldset, index) => {
    if (fieldset.dataset.collapsibleInit === '1') return;
    const legend = fieldset.querySelector('legend');
    if (!legend) return;
    fieldset.dataset.collapsibleInit = '1';

    // Tạo section ID từ id fieldset hoặc tự động
    const sectionId = fieldset.id || 'settings_section_' + index;
    fieldset.id = fieldset.id || 'settings_section_' + index;

    // Tạo content wrapper cho nội dung fieldset (trừ legend)
    let contentWrapper = fieldset.querySelector('.collapsible-content-wrapper');
    if (!contentWrapper) {
      contentWrapper = document.createElement('div');
      contentWrapper.className = 'collapsible-content-wrapper';
      // Di chuyển tất cả children trừ legend vào wrapper
      const children = Array.from(fieldset.children).filter(child => child !== legend);
      children.forEach(child => contentWrapper.appendChild(child));
      fieldset.appendChild(contentWrapper);
    }

    window.makeCollapsibleSection(
      sectionId,
      '#' + sectionId + ' legend',
      '#' + sectionId + ' .collapsible-content-wrapper'
    );
  });

  // Khôi phục accordion theo section đã nhớ (mặc định all closed)
  if (typeof window.restoreSettingsAccordion === 'function') {
    window.restoreSettingsAccordion();
  }
};

window.restoreSettingsAccordion = function () {
  const modal = document.getElementById('settings-modal');
  if (!modal) return;
  let last = null;
  try {
    last = localStorage.getItem(SETTINGS_LAST_OPEN_KEY);
  } catch (_) {
    last = null;
  }
  modal.querySelectorAll('fieldset.settings-group.collapsible-section').forEach(fs => {
    const wrapper = fs.querySelector('.collapsible-content-wrapper');
    const legend = fs.querySelector('legend');
    if (!wrapper || !legend) return;
    const open = !!last && fs.id === last;
    wrapper.classList.toggle('collapsed', !open);
    wrapper.style.maxHeight = open
      ? wrapper.scrollHeight > 0
        ? wrapper.scrollHeight + 'px'
        : 'none'
      : '0px';
    legend.setAttribute('aria-expanded', String(open));
    const icon = legend.querySelector('.section-toggle-icon');
    if (icon) icon.style.transform = open ? 'rotate(0deg)' : 'rotate(-90deg)';
    try {
      localStorage.setItem('jarvis_section_collapsed_' + fs.id, open ? '0' : '1');
    } catch (_) {}
  });
};

// Auto-init khi DOM ready hoặc khi partial settings vừa được nạp
document.addEventListener('DOMContentLoaded', function () {
  // Delay để các modal đã được render (nếu có sẵn trong DOM)
  setTimeout(window.initCollapsibleSections, 500);
});
document.addEventListener('jarvis:partial-injected', function (e) {
  if (e.detail && e.detail.name === 'settings') window.initCollapsibleSections();
});

// --- PERSISTENT STORAGE & NATIVE BRIDGE ---
if (navigator.storage && navigator.storage.persist) {
  navigator.storage.persist().catch(function () {});
}

function syncFromNativeBridge() {
  if (window.JarvisNativeBridge && typeof window.JarvisNativeBridge.getAllDataJson === 'function') {
    try {
      const raw = window.JarvisNativeBridge.getAllDataJson();
      if (raw) {
        const data = JSON.parse(raw);
        for (const k in data) {
          const v = data[k];
          if (v !== null && v !== undefined && !ls.getItem(k)) {
            ls.setItem(k, v);
          }
        }
      }
    } catch (e) {
      console.warn('syncFromNativeBridge error:', e);
    }
  }
}

function saveToNativeBridge(key, val) {
  if (window.JarvisNativeBridge && typeof window.JarvisNativeBridge.setItem === 'function') {
    try {
      if (val === null || val === undefined) {
        window.JarvisNativeBridge.removeItem(key);
      } else {
        window.JarvisNativeBridge.setItem(key, String(val));
      }
    } catch (e) {
      console.warn('saveToNativeBridge error:', e);
    }
  }
}

if (window.JarvisNativeBridge) {
  syncFromNativeBridge();
}

const _nativeOrigSetItem = localStorage.setItem.bind(localStorage);
const _nativeOrigRemoveItem = localStorage.removeItem.bind(localStorage);
localStorage.setItem = function (k, v) {
  try {
    _nativeOrigSetItem(k, v);
  } catch (err) {
    if (err.name === 'QuotaExceededError' || err.code === 22) {
      console.warn('LocalStorage Quota Exceeded on key:', k);
      if (typeof window.showToast === 'function') {
        window.showToast(
          '⚠️ LocalStorage (5MB) đã đầy. Dữ liệu chat được lưu an toàn trên IndexedDB!',
          'warning'
        );
      }
    }
  }
  if (window.JarvisNativeBridge) {
    const isSecret =
      /_api(_|$)/.test(k) ||
      k.includes('api_key') ||
      k === 'jarvis_gist_pat' ||
      k === 'jarvis_gist_token';
    if (!isSecret) saveToNativeBridge(k, v);
  }
};
localStorage.removeItem = function (k) {
  try {
    _nativeOrigRemoveItem(k);
  } catch {}
  if (window.JarvisNativeBridge) {
    const isSecret =
      /_api(_|$)/.test(k) ||
      k.includes('api_key') ||
      k === 'jarvis_gist_pat' ||
      k === 'jarvis_gist_token';
    if (!isSecret) saveToNativeBridge(k, null);
  }
};

// --- EXPOSE FOR EARLY ACCESS ---
window.syncFromNativeBridge = syncFromNativeBridge;
window.saveToNativeBridge = saveToNativeBridge;
window.getGoogleKeysList = function () {
  return [];
}; // placeholder
window.setGoogleKeysList = function () {}; // placeholder
window.getExternalConfigsObj = function () {
  return {};
}; // placeholder
window.setExternalConfigsObj = function () {}; // placeholder

// --- INIT LIBRARIES ---
// marked nạp cuối <body> ngay trước file này; mermaid đã được gỡ khỏi app.
if (window.marked && typeof window.marked.use === 'function') {
  window.marked.use({ breaks: true });
}
window.JarvisPerf?.mark('globals-ready');

// --- REGISTER PWA SERVICE WORKER ---
if ('serviceWorker' in navigator) {
  if (window.JarvisNativeBridge) {
    navigator.serviceWorker
      .getRegistrations()
      .then(function (regs) {
        for (const reg of regs) reg.unregister();
      })
      .catch(function () {});
  } else {
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      window.location.reload();
    });
    navigator.serviceWorker
      .register('./sw.js')
      .then(function (reg) {
        reg.addEventListener('updatefound', function () {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', function () {
            if (newWorker.state === 'installed') {
              if (!navigator.serviceWorker.controller) {
                // Lần cài đặt đầu: kích hoạt ngay
                newWorker.postMessage({ type: 'SKIP_WAITING' });
                return;
              }
              // Có bản cập nhật mới: hỏi người dùng trước khi áp dụng
              const doUpdate = function () {
                if (typeof window.appConfirm === 'function') {
                  window.appConfirm('Có bản cập nhật mới. Tải lại để áp dụng?').then(function (ok) {
                    if (ok) newWorker.postMessage({ type: 'SKIP_WAITING' });
                  });
                } else {
                  newWorker.postMessage({ type: 'SKIP_WAITING' });
                }
              };
              doUpdate();
            }
          });
        });
      })
      .catch(function () {});
  }
}

// --- GOOGLE GENAI PROXY (loaded from CDN in index.html) ---
/** @type {any} */
const GoogleGenAI = new Proxy(function () {}, {
  construct: function (_target, args) {
    if (!window.GoogleGenAI) throw new Error('GoogleGenAI chưa được tải từ CDN.');
    return new window.GoogleGenAI(...args);
  },
  get: function (_target, prop) {
    if (!window.GoogleGenAI) throw new Error('GoogleGenAI chưa được tải từ CDN.');
    return window.GoogleGenAI[prop];
  },
});

// --- PWA INSTALL PROMPT ---
let _deferredInstallPrompt = null;
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault();
  _deferredInstallPrompt = e;
  const btn = $('btn-pwa-install');
  const txt = $('pwa-install-text');
  if (
    btn &&
    !window.matchMedia('(display-mode: standalone)').matches &&
    !window.navigator.standalone
  ) {
    btn.style.display = 'flex';
    if (txt) txt.innerText = 'Cài đặt ứng dụng';
  }
});

window.addEventListener('appinstalled', function () {
  const btn = $('btn-pwa-install');
  if (btn) btn.style.display = 'none';
  _deferredInstallPrompt = null;
  console.log('[PWA] Ứng dụng đã được cài đặt');
});

function installPWA() {
  if (!_deferredInstallPrompt) return;
  _deferredInstallPrompt.prompt();
  _deferredInstallPrompt.userChoice.then(function (choice) {
    if (choice.outcome === 'accepted') {
      console.log('[PWA] Người dùng đồng ý cài đặt');
    } else {
      console.log('[PWA] Người dùng từ chối cài đặt');
    }
    _deferredInstallPrompt = null;
    const btn = $('btn-pwa-install');
    if (btn) btn.style.display = 'none';
  });
}

const pwaBtn = $('btn-pwa-install');
if (pwaBtn) {
  pwaBtn.onclick = installPWA;
}

// Kiểm tra đã cài PWA chưa (standalone mode)
if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
  const btn = $('btn-pwa-install');
  if (btn) btn.style.display = 'none';
}

// --- COPY TEXT TO CLIPBOARD (global fallback; dùng cho nút Copy trong chat) ---
// Trước đây copyRawText chỉ tồn tại trong js/export.js (lazy-load) nên nút Copy trong chat
// ném ReferenceError khi export.js chưa nạp. Định nghĩa sớm ở đây để chat luôn dùng được.
window.copyRawText = function copyRawText(t, msg) {
  const done = function () {
    if (typeof window.showToast === 'function') window.showToast(msg || '📋 Đã copy vào bộ nhớ!');
  };
  const fallback = function () {
    const ta = document.createElement('textarea');
    ta.value = t;
    ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      done();
    } catch (e) {
      if (typeof window.showToast === 'function') window.showToast('Lỗi copy', 'danger');
    }
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(t).then(done).catch(fallback);
  } else {
    fallback();
  }
};

// --- GLOBAL ERROR HANDLERS ---
window.addEventListener('error', function (e) {
  const err = e.error || new Error(e.message || 'Unknown error');
  err.name = err.name || 'UncaughtError';
  console.error('[GlobalError]', err);
  // Ghi vào IndexedDB nếu sẵn sàng (async, không chặn)
  if (typeof window.saveErrorLog === 'function') {
    window.saveErrorLog(err).catch(function () {});
  }
});

window.addEventListener('unhandledrejection', function (e) {
  const err = e.reason instanceof Error ? e.reason : new Error(String(e.reason));
  err.name = 'UnhandledRejection';
  console.error('[GlobalError] Unhandled rejection:', err);
  if (typeof window.saveErrorLog === 'function') {
    window.saveErrorLog(err).catch(function () {});
  }
});

// --- GEMINI LIVE EPHEMERAL TOKEN ---
// Google chặn WebSocket Live gắn key thẳng từ trình duyệt/WebView (bắt tay
// 1006). Đường đúng cho client: xin thẻ tạm (ephemeral token) bằng key qua
// REST (header x-goog-api-key), rồi mở WS ở endpoint Constrained với thẻ đó.
window.mintGeminiLiveToken = async function (apiKey) {
  const now = Date.now();
  const res = await fetch('https://generativelanguage.googleapis.com/v1beta/auth_tokens', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': String(apiKey || '').trim() },
    body: JSON.stringify({
      uses: 1,
      expireTime: new Date(now + 30 * 60 * 1000).toISOString(),
      newSessionExpireTime: new Date(now + 2 * 60 * 1000).toISOString(),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.name) {
    const detail = data?.error?.message || JSON.stringify(data).slice(0, 200);
    throw Object.assign(new Error(`HTTP ${res.status}: ${detail}`), { status: res.status });
  }
  return data.name;
};
window.geminiLiveWsUrl = function (tokenName) {
  return (
    'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=' +
    encodeURIComponent(tokenName)
  );
};

// Địa chỉ kết nối Live nhanh nhất theo môi trường:
// - Android (cầu nối gốc OkHttp, không dấu trình duyệt): gắn key thẳng như
//   Jarvis Assistant, bỏ qua vòng xin thẻ tạm (tiết kiệm ~1 giây).
// - Trình duyệt/PWA: vẫn phải xin thẻ tạm rồi nối endpoint Constrained.
window.geminiLiveConnectUrl = async function (apiKey) {
  if (window.JarvisNativeWs && typeof window.JarvisNativeWs.connect === 'function') {
    return (
      'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=' +
      encodeURIComponent(String(apiKey || '').trim())
    );
  }
  const token = await window.mintGeminiLiveToken(apiKey);
  return window.geminiLiveWsUrl(token);
};

// --- NATIVE WEBSOCKET BRIDGE (Gemini Live on Android WebView) ---
// Trình duyệt/WebView bị Google chặn bắt tay Live (1006). Trên Android, socket
// được mở native qua OkHttp (không có Origin trình duyệt) rồi relay frame về JS.
// Hàm này trả về đối tượng giả lập WebSocket; nếu không có bridge native (PWA
// desktop) thì dùng WebSocket trình duyệt như cũ.
window.__jarvisNativeWsRegistry = window.__jarvisNativeWsRegistry || {};
window.__jarvisNativeWsSeq = window.__jarvisNativeWsSeq || 0;

window.__jarvisNativeWsEvent = function (id, type, payload) {
  const ws = window.__jarvisNativeWsRegistry[id];
  if (!ws) return;
  if (type === 'open') {
    ws.readyState = 1; // OPEN
    if (typeof ws.onopen === 'function') {
      try {
        ws.onopen();
      } catch (e) {
        console.error('[NativeWs] onopen error:', e);
      }
    }
    return;
  }
  if (type === 'message') {
    let data = payload;
    if (typeof data !== 'string') {
      try {
        data = JSON.stringify(data);
      } catch (e) {
        data = String(data);
      }
    }
    if (typeof ws.onmessage === 'function') {
      try {
        ws.onmessage({ data: data });
      } catch (e) {
        console.error('[NativeWs] onmessage error:', e);
      }
    }
    return;
  }
  if (type === 'error') {
    const msg =
      payload && typeof payload === 'object' && payload.message ? payload.message : String(payload);
    if (typeof ws.onerror === 'function') {
      try {
        ws.onerror({ message: msg });
      } catch (e) {
        console.error('[NativeWs] onerror error:', e);
      }
    }
    return;
  }
  if (type === 'close') {
    ws.readyState = 3; // CLOSED
    delete window.__jarvisNativeWsRegistry[id];
    const code =
      payload && typeof payload === 'object' && typeof payload.code !== 'undefined'
        ? payload.code
        : 1006;
    const reason = payload && typeof payload === 'object' && payload.reason ? payload.reason : '';
    if (typeof ws.onclose === 'function') {
      try {
        ws.onclose({ code: code, reason: reason });
      } catch (e) {
        console.error('[NativeWs] onclose error:', e);
      }
    }
    return;
  }
};

window.createLiveWebSocket = function (url) {
  // Bridge native (Android WebView)
  if (window.JarvisNativeWs && typeof window.JarvisNativeWs.connect === 'function') {
    const id = 'nws-' + ++window.__jarvisNativeWsSeq;
    const ws = {
      readyState: 0, // CONNECTING
      _id: id,
      send: function (text) {
        try {
          window.JarvisNativeWs.send(id, String(text == null ? '' : text));
        } catch (e) {
          console.error('[NativeWs] send error:', e);
        }
      },
      close: function (code, reason) {
        ws.readyState = 2; // CLOSING
        try {
          window.JarvisNativeWs.close(id, code == null ? 1000 : code, reason == null ? '' : reason);
        } catch (e) {
          console.error('[NativeWs] close error:', e);
        }
      },
      onopen: null,
      onmessage: null,
      onerror: null,
      onclose: null,
    };
    window.__jarvisNativeWsRegistry[id] = ws;
    try {
      window.JarvisNativeWs.connect(id, String(url));
    } catch (e) {
      console.error('[NativeWs] connect error:', e);
    }
    return ws;
  }
  // Fallback: browser WebSocket (PWA desktop)
  return new WebSocket(url);
};

console.log('[globals.js] Global variables initialized');
