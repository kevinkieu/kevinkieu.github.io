/* ==========================================================================
   Jarvis AI - Svelte 5 rune store (Phase 2)
   Single reactive source of truth cho UI state dùng chung giữa các Svelte
   island component và script vanilla (qua bridge `window.JarvisUI`).
   Pattern strangler: vanilla vẫn sở hữu DOM; island chỉ đồng bộ state nhẹ.
   ========================================================================== */

import {
  loadAgentTraces as loadPersistedAgentTraces,
  saveAgentTraces as savePersistedAgentTraces,
  clearAgentTraces as clearPersistedAgentTraces,
} from '../../js/agent/agent-trace-store.js';

export type PanelTab = 'notes' | 'agent' | 'preview';

export interface UISnapshot {
  rightPanelOpen: boolean;
  rightPanelWidth: number;
  panelTab: PanelTab;
  composerSending: boolean;
  agentTrace: AgentTraceEntry[];
}

export interface AgentTraceEntry {
  step: string;
  tool?: string;
  args?: unknown;
  result?: string;
  ok?: boolean;
}

const PANEL_MIN = 280;
const PANEL_MAX = 560;
const PANEL_DEFAULT = 360;
const WIDTH_KEY = 'jarvis_side_panel_width';
const OPEN_KEY = 'jarvis_side_panel_open';

const listeners = new Set<(s: UISnapshot) => void>();

function readNumber(key: string, fallback: number, min: number, max: number) {
  try {
    const v = Number(localStorage.getItem(key));
    if (Number.isFinite(v) && v >= min && v <= max) return v;
  } catch {
    /* private mode / storage disabled */
  }
  return fallback;
}

function readBool(key: string, fallback: boolean) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v === 'true';
  } catch {
    return fallback;
  }
}

function createStore() {
  const state = $state<UISnapshot>({
    rightPanelOpen: readBool(OPEN_KEY, false),
    rightPanelWidth: readNumber(WIDTH_KEY, PANEL_DEFAULT, PANEL_MIN, PANEL_MAX),
    panelTab: 'notes',
    composerSending: false,
    agentTrace: loadPersistedAgentTraces() as AgentTraceEntry[],
  });

  const emit = () => {
    const snap = { ...state };
    listeners.forEach(fn => {
      try {
        fn(snap);
      } catch {
        /* listener lỗi không được phá store */
      }
    });
    window.dispatchEvent(new CustomEvent('jarvis:ui-change', { detail: snap }));
  };

  const persist = () => {
    try {
      localStorage.setItem(WIDTH_KEY, String(state.rightPanelWidth));
      localStorage.setItem(OPEN_KEY, String(state.rightPanelOpen));
    } catch {
      /* storage disabled */
    }
  };

  return {
    state,
    emit,
    persist,
    toggleRightPanel() {
      state.rightPanelOpen = !state.rightPanelOpen;
      persist();
      emit();
    },
    setRightPanelOpen(open: boolean) {
      state.rightPanelOpen = !!open;
      persist();
      emit();
    },
    setRightPanelWidth(w: number) {
      state.rightPanelWidth = Math.min(PANEL_MAX, Math.max(PANEL_MIN, Math.round(w)));
      persist();
      emit();
    },
    setPanelTab(tab: PanelTab) {
      state.panelTab = tab;
      emit();
    },
    setComposerSending(sending: boolean) {
      state.composerSending = !!sending;
      emit();
    },
    pushAgentTrace(entry: AgentTraceEntry) {
      state.agentTrace.push(entry);
      try {
        savePersistedAgentTraces(state.agentTrace as any);
      } catch {
        /* storage disabled */
      }
      emit();
    },
    clearAgentTrace() {
      state.agentTrace = [];
      try {
        clearPersistedAgentTraces();
      } catch {
        /* storage disabled */
      }
      emit();
    },
  };
}

export const uiStore = createStore();

/** Đăng ký nhận thay đổi (dùng cho bridge vanilla + test). */
export function subscribeUI(fn: (s: UISnapshot) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Ảnh snapshot hiện tại không gắn reactivity. */
export function snapshot(): UISnapshot {
  return { ...uiStore.state };
}

export const PANEL_LIMITS = { min: PANEL_MIN, max: PANEL_MAX, default: PANEL_DEFAULT };
