// Ambient declarations for cross-module session state.
//
// Wave 3B moved sessions/activeId/chatHistory/openTabs/sessionFilter out of
// js/globals.js into the Svelte session store (src/svelte-island/session-store.svelte.ts),
// which installs getters/setters on window at boot. Vanilla modules still read/write
// these as bare global identifiers, so declare them here for checkJs.
//
// Types follow the store's runtime shape (see session-store.svelte.ts).
declare let sessions: ChatSession[];
declare let activeId: string | null;
declare let chatHistory: ChatMessage[];
declare let openTabs: string[];
declare let sessionFilter: string;
