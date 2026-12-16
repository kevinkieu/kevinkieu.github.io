// Wave 3B: single source of truth for session/message state using Svelte 5 runes.
// Classic/module vanilla scripts keep using window.sessions / window.activeId /
// window.chatHistory / window.openTabs / window.sessionFilter through the bridge
// installed in main.ts before any vanilla boot code runs.

const SESSION_PROPS = [
  'sessions',
  'activeId',
  'chatHistory',
  'openTabs',
  'sessionFilter',
] as const;

export type SessionBridgeProp = (typeof SESSION_PROPS)[number];

function createSessionStore() {
  const state = $state({
    sessions: [] as any[],
    activeId: null as string | null,
    chatHistory: [] as any[],
    openTabs: [] as string[],
    sessionFilter: '',
  });
  return state;
}

export const sessionStore = createSessionStore();

export function snapshotSessionValue<T>(value: T): T {
  if (value === null || typeof value !== 'object') return value;
  try {
    return $state.snapshot(value) as T;
  } catch (_) {
    try {
      return JSON.parse(JSON.stringify(value)) as T;
    } catch (_) {
      return value;
    }
  }
}

function setSessionProp(prop: SessionBridgeProp, value: any): void {
  if (prop === 'sessions') {
    (sessionStore as any).sessions = Array.isArray(value) ? value : [];
  } else if (prop === 'chatHistory') {
    (sessionStore as any).chatHistory = Array.isArray(value) ? value : [];
  } else if (prop === 'openTabs') {
    (sessionStore as any).openTabs = Array.isArray(value) ? value : [];
  } else if (prop === 'activeId') {
    (sessionStore as any).activeId = value ?? null;
  } else if (prop === 'sessionFilter') {
    (sessionStore as any).sessionFilter = value == null ? '' : String(value);
  }
}

export function installSessionBridge(): void {
  if (typeof window === 'undefined') return;
  const w = window as any;
  if (w.__jarvisSessionStoreInstalled) return;

  for (const prop of SESSION_PROPS) {
    try {
      Object.defineProperty(w, prop, {
        configurable: true,
        enumerable: true,
        get: () => (sessionStore as any)[prop],
        set: (value: any) => setSessionProp(prop, value),
      });
    } catch (err) {
      console.warn('[session-store] Không gán được window.' + prop, err);
    }
  }

  w.__jarvisSessionStore = {
    state: sessionStore,
    snapshot: snapshotSessionValue,
    get: (prop: SessionBridgeProp) => (sessionStore as any)[prop],
    set: (prop: SessionBridgeProp, value: any) => setSessionProp(prop, value),
  };
  w.__jarvisSessionStoreInstalled = true;
}
