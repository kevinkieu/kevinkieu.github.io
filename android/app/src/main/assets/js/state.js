/* ==========================================================================
   Jarvis AI - Central State Store (ES Module)
   Single source of truth for all mutable state. Other modules import from here.
   ========================================================================== */

// Expose to window for backward compatibility with classic scripts (globals.js, etc.)
const state = {};

const __mirrorProps = [
  'sessions',
  'activeId',
  'chatHistory',
  'filesData',
  'txtContent',
  'isProcessing',
  'abortController',
  'apiKeys',
  'globalKeyIndex',
  'liveKeyIndex',
  'liveRetryCount',
  'folders',
  'activeFolder',
  'customPrompts',
  'openTabs',
  'oLay',
  'currentSelectedText',
  'openRouterKeys',
  'openRouterKeyIndex',
  'nvidiaKeys',
  'nvidiaKeyIndex',
  'cohereKeys',
  'cohereKeyIndex',
  'explabsKeys',
  'explabsKeyIndex',
  'cfgMap',
  'SAFETY',
  'FLASH_LITE_MODEL',
  'DOM',
];
if (typeof window !== 'undefined') {
  // Ensure backing storage exists (globals.js normally creates these as `let`).
  const __defaults = {
    sessions: [],
    activeId: null,
    chatHistory: [],
    filesData: [],
    txtContent: '',
    isProcessing: false,
    abortController: null,
    apiKeys: [],
    globalKeyIndex: 0,
    liveKeyIndex: 0,
    liveRetryCount: 0,
    folders: [],
    activeFolder: 'All',
    customPrompts: [],
    openTabs: [],
    oLay: null,
    currentSelectedText: '',
    openRouterKeys: [],
    openRouterKeyIndex: 0,
    nvidiaKeys: [],
    nvidiaKeyIndex: 0,
    cohereKeys: [],
    cohereKeyIndex: 0,
    explabsKeys: [],
    explabsKeyIndex: 0,
    cfgMap: [],
    SAFETY: [],
    FLASH_LITE_MODEL: '',
    DOM: {},
  };
  __mirrorProps.forEach(prop => {
    if (window[prop] === undefined && Object.prototype.hasOwnProperty.call(__defaults, prop)) {
      window[prop] = __defaults[prop];
    }
    Object.defineProperty(state, prop, {
      get: () => window[prop],
      set: v => {
        window[prop] = v;
      },
      enumerable: true,
      configurable: true,
    });
  });
}
// Non-mirrored (state-only) properties
state.autoSummaryThreshold = 10;
state.flushingOfflineQueue = false;
state.isHandsFreeActive = false;
state.isHandsFreeSpeaking = false;

// Getters for backward compatibility with window.* access
export function getState() {
  return state;
}

export function setState(partial) {
  Object.assign(state, partial);
}

// Specific getters/setters for frequently accessed properties
export const getters = {
  sessions: () => state.sessions,
  activeId: () => state.activeId,
  chatHistory: () => state.chatHistory,
  filesData: () => state.filesData,
  txtContent: () => state.txtContent,
  isProcessing: () => state.isProcessing,
  abortController: () => state.abortController,
  apiKeys: () => state.apiKeys,
  globalKeyIndex: () => state.globalKeyIndex,
  liveKeyIndex: () => state.liveKeyIndex,
  liveRetryCount: () => state.liveRetryCount,
  folders: () => state.folders,
  activeFolder: () => state.activeFolder,
  customPrompts: () => state.customPrompts,
  openTabs: () => state.openTabs,
  oLay: () => state.oLay,
  currentSelectedText: () => state.currentSelectedText,
  openRouterKeys: () => state.openRouterKeys,
  openRouterKeyIndex: () => state.openRouterKeyIndex,
  nvidiaKeys: () => state.nvidiaKeys,
  nvidiaKeyIndex: () => state.nvidiaKeyIndex,
  cohereKeys: () => state.cohereKeys,
  cohereKeyIndex: () => state.cohereKeyIndex,
  explabsKeys: () => state.explabsKeys,
  explabsKeyIndex: () => state.explabsKeyIndex,
  cfgMap: () => state.cfgMap,
  SAFETY: () => state.SAFETY,
  FLASH_LITE_MODEL: () => state.FLASH_LITE_MODEL,
  DOM: () => state.DOM,
  autoSummaryThreshold: () => state.autoSummaryThreshold,
  flushingOfflineQueue: () => state.flushingOfflineQueue,
  isHandsFreeActive: () => state.isHandsFreeActive,
  isHandsFreeSpeaking: () => state.isHandsFreeSpeaking,
};

export const setters = {
  sessions: v => {
    state.sessions = v;
  },
  activeId: v => {
    state.activeId = v;
  },
  chatHistory: v => {
    state.chatHistory = v;
  },
  filesData: v => {
    state.filesData = v;
  },
  txtContent: v => {
    state.txtContent = v;
  },
  isProcessing: v => {
    state.isProcessing = v;
  },
  abortController: v => {
    state.abortController = v;
  },
  apiKeys: v => {
    state.apiKeys = v;
  },
  globalKeyIndex: v => {
    state.globalKeyIndex = v;
  },
  liveKeyIndex: v => {
    state.liveKeyIndex = v;
  },
  liveRetryCount: v => {
    state.liveRetryCount = v;
  },
  folders: v => {
    state.folders = v;
  },
  activeFolder: v => {
    state.activeFolder = v;
  },
  customPrompts: v => {
    state.customPrompts = v;
  },
  openTabs: v => {
    state.openTabs = v;
  },
  oLay: v => {
    state.oLay = v;
  },
  currentSelectedText: v => {
    state.currentSelectedText = v;
  },
  openRouterKeys: v => {
    state.openRouterKeys = v;
  },
  openRouterKeyIndex: v => {
    state.openRouterKeyIndex = v;
  },
  nvidiaKeys: v => {
    state.nvidiaKeys = v;
  },
  nvidiaKeyIndex: v => {
    state.nvidiaKeyIndex = v;
  },
  cohereKeys: v => {
    state.cohereKeys = v;
  },
  cohereKeyIndex: v => {
    state.cohereKeyIndex = v;
  },
  explabsKeys: v => {
    state.explabsKeys = v;
  },
  explabsKeyIndex: v => {
    state.explabsKeyIndex = v;
  },
  cfgMap: v => {
    state.cfgMap = v;
  },
  SAFETY: v => {
    state.SAFETY = v;
  },
  FLASH_LITE_MODEL: v => {
    state.FLASH_LITE_MODEL = v;
  },
  DOM: v => {
    state.DOM = v;
  },
  autoSummaryThreshold: v => {
    state.autoSummaryThreshold = v;
  },
  flushingOfflineQueue: v => {
    state.flushingOfflineQueue = v;
  },
  isHandsFreeActive: v => {
    state.isHandsFreeActive = v;
  },
  isHandsFreeSpeaking: v => {
    state.isHandsFreeSpeaking = v;
  },
};

// Back state onto the single source of truth already published by globals.js
// (window.* -> globals.js `let` variables). Do NOT redefine window.* here:
// globals.js (loaded first, classic script) already owns those getters/setters,
// and redefining them would create a second, desynced store ("split-brain").
if (typeof window !== 'undefined') {
  window.__jarvisState = state;
}

export { state };
