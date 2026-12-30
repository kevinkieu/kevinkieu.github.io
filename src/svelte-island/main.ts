import { mount } from 'svelte';
import Island from './Island.svelte';
import Composer from './Composer.svelte';
import SidePanel from './SidePanel.svelte';
import Sidebar from './Sidebar.svelte';
import ChatView from './ChatView.svelte';
import SettingsNav from './SettingsNav.svelte';
import SettingsToolsPage from './SettingsToolsPage.svelte';
import SettingsChatLivePage from './SettingsChatLivePage.svelte';
import SettingsMemoryDataPage from './SettingsMemoryDataPage.svelte';
import SettingsSystemPage from './SettingsSystemPage.svelte';
import SettingsPersonaVoicePage from './SettingsPersonaVoicePage.svelte';
import SettingsAppearancePage from './SettingsAppearancePage.svelte';
import SettingsModelApiKeyPage from './SettingsModelApiKeyPage.svelte';
import SettingsShell from './SettingsShell.svelte';
import RagKnowledgeModal from './RagKnowledgeModal.svelte';
import TtsStudioModal from './TtsStudioModal.svelte';
import MedicationModal from './MedicationModal.svelte';
import SyncModal from './SyncModal.svelte';
import TranslateModal from './TranslateModal.svelte';
import BriefingModal from './BriefingModal.svelte';
import { enqueueConfirm } from './confirm-store';
import { uiStore, subscribeUI, snapshot } from './store.svelte';
import { installSessionBridge } from './session-store.svelte';
// Phase 3: agent framework (registry + loop + MCP bridge)
import { createDefaultRegistry } from '../../js/agent/tool-registry.js';
import { runAgent, buildSystemPrompt } from '../../js/agent/agent-loop.js';
import { loadMcpServers, saveMcpServers } from '../../js/agent/mcp-tools.js';

export function mountJarvisIsland(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('svelte-root');
  if (!t) return null;
  return mount(Island, { target: t });
}

export function mountJarvisComposer(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('composer-root');
  if (!t) return null;
  return mount(Composer, { target: t });
}

export function mountJarvisSidebar(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('sidebar-root');
  if (!t) return null;
  return mount(Sidebar, { target: t });
}

export function mountJarvisChatView(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('chat-view-root');
  if (!t) return null;
  return mount(ChatView, { target: t });
}

export function mountJarvisSettingsNav(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('settings-category-list');
  if (!t || t.dataset.svelteSettingsNav === '1') return null;
  // Thay danh sách vanilla bằng Svelte island; giữ markup vanilla làm fallback
  // nếu mount lỗi. Chỉ xoá node con ngay trước khi mount thành công.
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(SettingsNav, { target: t });
    t.dataset.svelteSettingsNav = '1';
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    console.error('[SvelteIsland] SettingsNav mount failed:', e);
    return null;
  }
}

export function mountJarvisSettingsShell(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('settings-shell-root');
  if (!t || t.dataset.svelteSettingsShell === '1') return null;
  const fallback = t.innerHTML;
  try {
    const pages = document.querySelector('#settings-modal > .modal-scroll-body');
    const pageNodes = pages ? Array.from(pages.children) : [];
    t.replaceChildren();
    const app = mount(SettingsShell, { target: t });
    t.dataset.svelteSettingsShell = '1';
    const categoryList = t.querySelector<HTMLElement>('#settings-category-list-shell');
    if (categoryList) {
      categoryList.id = 'settings-category-list';
      categoryList.dataset.svelteSettingsNav = '1';
    }
    const search = t.querySelector<HTMLElement>('#settings-search-input-shell');
    if (search) search.id = 'settings-search-input';
    const empty = t.querySelector<HTMLElement>('#settings-search-empty-shell');
    if (empty) empty.id = 'settings-search-empty';
    const slot = t.querySelector<HTMLElement>('#settings-shell-pages-slot');
    if (slot) {
      const body = t.querySelector<HTMLElement>('#settings-shell-scroll-body');
      if (body) {
        for (const node of pageNodes) body.append(node);
      }
      pages?.remove();
      slot.remove();
    }
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    console.error('[SvelteIsland] SettingsShell mount failed:', e);
    return null;
  }
}

export function mountJarvisSettingsTools(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('settings-category-cong-cu');
  if (!t || t.dataset.svelteSettingsTools === '1') return null;
  // Thay nội dung trang Công cụ vanilla bằng Svelte island; giữ markup vanilla
  // làm fallback nếu mount lỗi. Outer page vẫn do partial quản lý (display/scroll).
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(SettingsToolsPage, { target: t });
    t.dataset.svelteSettingsTools = '1';
    // globals.js đã init accordion trên node vanilla trước khi island thay thế;
    // init lại để fieldset Svelte có wrapper/legend toggle/localStorage state.
    try {
      (window as any).initCollapsibleSections?.();
    } catch (_) {}
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    delete t.dataset.svelteSettingsTools;
    console.error('[SvelteIsland] SettingsToolsPage mount failed:', e);
    return null;
  }
}

export function mountJarvisSettingsChatLive(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('settings-category-chat-live');
  if (!t || t.dataset.svelteSettingsChatLive === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(SettingsChatLivePage, { target: t });
    t.dataset.svelteSettingsChatLive = '1';
    try { (window as any).initCollapsibleSections?.(); } catch (_) {}
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    delete t.dataset.svelteSettingsChatLive;
    console.error('[SvelteIsland] SettingsChatLivePage mount failed:', e);
    return null;
  }
}

export function mountJarvisSettingsMemoryData(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('settings-category-bo-nho-du-lieu');
  if (!t || t.dataset.svelteSettingsMemoryData === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(SettingsMemoryDataPage, { target: t });
    t.dataset.svelteSettingsMemoryData = '1';
    try { (window as any).initCollapsibleSections?.(); } catch (_) {}
    // The lazy partial listeners ran before this island replaced the fallback DOM.
    // Re-run the existing bridge initializers against the Svelte-owned controls.
    try {
      document.dispatchEvent(new CustomEvent('jarvis:partial-injected', { detail: { name: 'settings' } }));
    } catch (_) {}
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    delete t.dataset.svelteSettingsMemoryData;
    console.error('[SvelteIsland] SettingsMemoryDataPage mount failed:', e);
    return null;
  }
}

export function mountJarvisSettingsSystem(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('settings-category-he-thong');
  if (!t || t.dataset.svelteSettingsSystem === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(SettingsSystemPage, { target: t });
    t.dataset.svelteSettingsSystem = '1';
    try { (window as any).initCollapsibleSections?.(); } catch (_) {}
    try {
      document.dispatchEvent(new CustomEvent('jarvis:partial-injected', { detail: { name: 'settings' } }));
    } catch (_) {}
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    delete t.dataset.svelteSettingsSystem;
    console.error('[SvelteIsland] SettingsSystemPage mount failed:', e);
    return null;
  }
}

export function mountJarvisSettingsPersonaVoice(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('settings-category-nhan-vat-giong');
  if (!t || t.dataset.svelteSettingsPersonaVoice === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(SettingsPersonaVoicePage, { target: t });
    t.dataset.svelteSettingsPersonaVoice = '1';
    try { (window as any).initCollapsibleSections?.(); } catch (_) {}
    try {
      document.dispatchEvent(new CustomEvent('jarvis:partial-injected', { detail: { name: 'settings' } }));
    } catch (_) {}
    try { (window as any).initVoiceMotionSettings?.(); } catch (_) {}
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    delete t.dataset.svelteSettingsPersonaVoice;
    console.error('[SvelteIsland] SettingsPersonaVoicePage mount failed:', e);
    return null;
  }
}

export function mountJarvisSettingsAppearance(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('settings-category-giao-dien');
  if (!t || t.dataset.svelteSettingsAppearance === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(SettingsAppearancePage, { target: t });
    t.dataset.svelteSettingsAppearance = '1';
    try { (window as any).initCollapsibleSections?.(); } catch (_) {}
    try { document.dispatchEvent(new CustomEvent('jarvis:partial-injected', { detail: { name: 'settings' } })); } catch (_) {}
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    delete t.dataset.svelteSettingsAppearance;
    console.error('[SvelteIsland] SettingsAppearancePage mount failed:', e);
    return null;
  }
}

export function mountJarvisSettingsModelApiKey(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('settings-category-model-api-key');
  if (!t || t.dataset.svelteSettingsModelApiKey === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(SettingsModelApiKeyPage, { target: t });
    t.dataset.svelteSettingsModelApiKey = '1';
    try { (window as any).initCollapsibleSections?.(); } catch (_) {}
    try {
      document.dispatchEvent(new CustomEvent('jarvis:partial-injected', { detail: { name: 'settings' } }));
    } catch (_) {}
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    delete t.dataset.svelteSettingsModelApiKey;
    console.error('[SvelteIsland] SettingsModelApiKeyPage mount failed:', e);
    return null;
  }
}

export function mountJarvisRagKnowledgeModal(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('knowledge-modal-svelte-root');
  if (!t || t.dataset.svelteRagKnowledgeModal === '1') return null;
  const modal = t.closest<HTMLElement>('#knowledge-modal');
  const legacyBody = modal?.querySelector<HTMLElement>(':scope > .rag-modal-body');
  if (!modal || !legacyBody) return null;
  const fallback = t.innerHTML;
  try {
    const panes = Array.from(legacyBody.children);
    t.replaceChildren();
    modal.querySelector(':scope > .modal-header')?.remove();
    modal.querySelector(':scope > .rag-tabs-header')?.remove();
    legacyBody.remove();
    const app = mount(RagKnowledgeModal, { target: t });
    const slot = t.querySelector<HTMLElement>('#rag-modal-pane-slot');
    if (slot) panes.forEach(pane => slot.append(pane));
    t.dataset.svelteRagKnowledgeModal = '1';
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    console.error('[SvelteIsland] RagKnowledgeModal mount failed:', e);
    return null;
  }
}

export function mountJarvisTtsStudioModal(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('tts-studio-svelte-root');
  if (!t || t.dataset.svelteTtsStudioModal === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(TtsStudioModal, { target: t });
    t.dataset.svelteTtsStudioModal = '1';
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    console.error('[SvelteIsland] TtsStudioModal mount failed:', e);
    return null;
  }
}

export function mountJarvisMedicationModal(target?: HTMLElement | null) {
  const mainTarget = target ?? document.getElementById('medication-svelte-root');
  let app: ReturnType<typeof mount> | null = null;
  if (mainTarget && mainTarget.dataset.svelteMedicationModal !== '1') {
    const fallback = mainTarget.innerHTML;
    try {
      mainTarget.replaceChildren();
      app = mount(MedicationModal, { target: mainTarget, props: { part: 'main' } });
      mainTarget.dataset.svelteMedicationModal = '1';
    } catch (e) {
      mainTarget.innerHTML = fallback;
      console.error('[SvelteIsland] MedicationModal mount failed:', e);
      return null;
    }
  }
  const formTarget = document.getElementById('medication-form-svelte-root');
  if (formTarget && formTarget.dataset.svelteMedicationForm !== '1') {
    const fallbackForm = formTarget.innerHTML;
    try {
      formTarget.replaceChildren();
      mount(MedicationModal, { target: formTarget, props: { part: 'form' } });
      formTarget.dataset.svelteMedicationForm = '1';
    } catch (e) {
      formTarget.innerHTML = fallbackForm;
      console.error('[SvelteIsland] MedicationModal form mount failed:', e);
    }
  }
  return app;
}

export function mountJarvisSyncModal(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('sync-modal-svelte-root');
  if (!t || t.dataset.svelteSyncModal === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(SyncModal, { target: t });
    t.dataset.svelteSyncModal = '1';
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    console.error('[SvelteIsland] SyncModal mount failed:', e);
    return null;
  }
}

export function mountJarvisTranslateModal(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('translate-svelte-root');
  if (!t || t.dataset.svelteTranslateModal === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(TranslateModal, { target: t });
    t.dataset.svelteTranslateModal = '1';
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    console.error('[SvelteIsland] TranslateModal mount failed:', e);
    return null;
  }
}

export function mountJarvisBriefingModal(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('briefing-modal-svelte-root');
  if (!t || t.dataset.svelteBriefingModal === '1') return null;
  const fallback = t.innerHTML;
  try {
    t.replaceChildren();
    const app = mount(BriefingModal, { target: t });
    t.dataset.svelteBriefingModal = '1';
    return app;
  } catch (e) {
    t.innerHTML = fallback;
    console.error('[SvelteIsland] BriefingModal mount failed:', e);
    return null;
  }
}

export function mountJarvisSidePanel(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('side-panel-root');
  if (!t) return null;
  const app = mount(SidePanel, { target: t });
  // Đồng bộ width đã lưu cho container (CSS dùng biến --panel-width)
  let lastOpen = uiStore.state.rightPanelOpen;
  const apply = (animate = false) => {
    const open = uiStore.state.rightPanelOpen;
    const mutate = () => {
      t.style.setProperty('--panel-width', uiStore.state.rightPanelWidth + 'px');
      t.classList.toggle('panel-open', open);
      t.setAttribute('aria-hidden', open ? 'false' : 'true');
    };
    const changed = open !== lastOpen;
    lastOpen = open;
    if (animate && changed) {
      const vt = (window as any).JarvisViewTransition;
      if (vt && typeof vt.run === 'function') {
        try {
          vt.run(mutate);
          return;
        } catch (_) {
          /* fallback bên dưới */
        }
      }
    }
    mutate();
  };
  apply(false);
  subscribeUI(() => apply(true));
  return app;
}

if (typeof window !== 'undefined') {
  installSessionBridge();
  window.__jarvisIslandReady = false;
  // Strangler: island override vanilla confirm-modal.js (loaded earlier, acts as fallback)
  // Override appConfirm/appPrompt to use Svelte confirm store AFTER island is mounted.
  // This ensures ConfirmModal component is ready when tests interact with it.

  // Phase 2 bridge: vanilla JS điều khiển UI store (đóng/mở panel, trạng thái gửi)
  window.JarvisUI = {
    toggleRightPanel: () => uiStore.toggleRightPanel(),
    setRightPanelOpen: (open: boolean) => uiStore.setRightPanelOpen(open),
    setRightPanelWidth: (w: number) => uiStore.setRightPanelWidth(w),
    setPanelTab: (tab: 'notes' | 'agent' | 'preview') => uiStore.setPanelTab(tab),
    setComposerSending: (sending: boolean) => uiStore.setComposerSending(sending),
    pushAgentTrace: (entry: {
      step: string;
      tool?: string;
      args?: unknown;
      result?: string;
      ok?: boolean;
    }) => uiStore.pushAgentTrace(entry),
    clearAgentTrace: () => uiStore.clearAgentTrace(),
    getSnapshot: () => snapshot(),
  };

  window.mountJarvisIsland = mountJarvisIsland;
  window.mountJarvisComposer = mountJarvisComposer;
  window.mountJarvisSidePanel = mountJarvisSidePanel;
  window.mountJarvisSidebar = mountJarvisSidebar;
  window.mountJarvisChatView = mountJarvisChatView;
  window.mountJarvisSettingsNav = mountJarvisSettingsNav;
  window.mountJarvisSettingsShell = mountJarvisSettingsShell;
  window.mountJarvisSettingsTools = mountJarvisSettingsTools;
  window.mountJarvisSettingsChatLive = mountJarvisSettingsChatLive;
  window.mountJarvisSettingsMemoryData = mountJarvisSettingsMemoryData;
  window.mountJarvisSettingsSystem = mountJarvisSettingsSystem;
  window.mountJarvisSettingsPersonaVoice = mountJarvisSettingsPersonaVoice;
  window.mountJarvisSettingsAppearance = mountJarvisSettingsAppearance;
  window.mountJarvisSettingsModelApiKey = mountJarvisSettingsModelApiKey;
  window.mountJarvisRagKnowledgeModal = mountJarvisRagKnowledgeModal;
  window.mountJarvisTtsStudioModal = mountJarvisTtsStudioModal;
  window.mountJarvisMedicationModal = mountJarvisMedicationModal;
  window.mountJarvisSyncModal = mountJarvisSyncModal;
  window.mountJarvisTranslateModal = mountJarvisTranslateModal;
  window.mountJarvisBriefingModal = mountJarvisBriefingModal;

  // Phase 3: registry agent dùng chung (RAG search + MCP nối lười lúc gọi)
  const agentRegistry = createDefaultRegistry({
    ragSearch: (q: string, o: any) =>
      (window as any).JarvisRAG?.searchSimilar?.(q, o) ?? Promise.resolve([]),
    mcp: {
      list: async () => {
        const h = (window as any).JarvisMcpTools?.createMcpHandlers();
        if (!h) return { error: 'Chưa cấu hình MCP server' };
        return h.list();
      },
      call: (n: string, a: any) => {
        const h = (window as any).JarvisMcpTools?.createMcpHandlers();
        if (!h) return Promise.resolve({ error: 'Chưa cấu hình MCP server' });
        return h.call(n, a);
      },
    },
  });
  (window as any).JarvisAgent = {
    // Danh sách/chạy tool
    listTools: () => agentRegistry.list(),
    runTool: (name: string, args: any) => agentRegistry.execute(name, args),
    // Chạy agent loop — llm() TÊM từ ngoài vào (VD provider cloud)
    runAgent: (opts: any) => runAgent({ registry: agentRegistry, ...opts }),
    systemPrompt: () => buildSystemPrompt(agentRegistry.list()),
    // Cấu hình MCP server (localStorage)
    mcpServers: () => loadMcpServers(),
    setMcpServers: (list: any) => saveMcpServers(list),
  };

  const mountAll = () => {
    const steps: Array<[string, () => void]> = [
      ['Island', () => { if (document.getElementById('svelte-root')) mountJarvisIsland(); }],
      ['Sidebar', () => { if (document.getElementById('sidebar-root')) mountJarvisSidebar(); }],
      ['ChatView', () => { if (document.getElementById('chat-view-root')) mountJarvisChatView(); }],
      ['Composer', () => { if (document.getElementById('composer-root')) mountJarvisComposer(); }],
      ['SidePanel', () => { if (document.getElementById('side-panel-root')) mountJarvisSidePanel(); }],
      ['PanelToggle', () => wirePanelToggleButton()],
      ['SettingsShell', () => { mountJarvisSettingsShell(); }],
      ['SettingsToolsPage', () => { mountJarvisSettingsTools(); }],
      ['SettingsMemoryDataPage', () => { mountJarvisSettingsMemoryData(); }],
      ['SettingsSystemPage', () => { mountJarvisSettingsSystem(); }],
      ['SettingsPersonaVoicePage', () => { mountJarvisSettingsPersonaVoice(); }],
      ['SettingsAppearancePage', () => { mountJarvisSettingsAppearance(); }],
      ['RagKnowledgeModal', () => { mountJarvisRagKnowledgeModal(); }],
      ['TtsStudioModal', () => { mountJarvisTtsStudioModal(); }],
      ['MedicationModal', () => { mountJarvisMedicationModal(); }],
      ['SyncModal', () => { mountJarvisSyncModal(); }],
      ['TranslateModal', () => { mountJarvisTranslateModal(); }],
      ['BriefingModal', () => { mountJarvisBriefingModal(); }],
    ];
    for (const [name, fn] of steps) {
      try {
        fn();
      } catch (e) {
        console.error('[SvelteIsland] mount failed:', name, e);
      }
    }
    try {
      window.__jarvisIslandReady = true;
      // Override appConfirm/appPrompt to use Svelte confirm store now that ConfirmModal is mounted
      window.appConfirm = (message?: string) =>
        enqueueConfirm('confirm', String(message ?? '')).then(v => v === true);
      window.appPrompt = (message: string, defaultValue?: string) =>
        enqueueConfirm('prompt', String(message ?? ''), defaultValue).then(v =>
          typeof v === 'string' ? v : null
        );
      window.dispatchEvent(new Event('jarvis:island-ready'));
    } catch (_) {}
  };

  // Nút toggle trong header header_index.html (giữ nguyên markup vanilla; event bắn ra)
  function wirePanelToggleButton() {
    const btn = document.getElementById('btn-toggle-side-panel');
    if (!btn) return;
    const sync = () => {
      const open = uiStore.state.rightPanelOpen;
      btn.setAttribute('aria-pressed', open ? 'true' : 'false');
      btn.classList.toggle('active', open);
    };
    btn.addEventListener('click', () => uiStore.toggleRightPanel());
    subscribeUI(sync);
    sync();
  }

  // Settings partial được nạp lười (js/modal-loader.js) — mount Svelte nav ngay
  // khi partial vào DOM, và openSettingsModal cũng gọi lại như lưới an toàn.
  document.addEventListener('jarvis:partial-injected', (e: Event) => {
    const name = (e as CustomEvent)?.detail?.name;
    if (name === 'rag') {
      try { mountJarvisRagKnowledgeModal(); } catch (err) {
        console.error('[SvelteIsland] RAG lazy mount failed:', err);
      }
      return;
    }
    if (name === 'tts') {
      try { mountJarvisTtsStudioModal(); } catch (err) {
        console.error('[SvelteIsland] TTS lazy mount failed:', err);
      }
      return;
    }
    if (name === 'medication') {
      try { mountJarvisMedicationModal(); } catch (err) {
        console.error('[SvelteIsland] Medication lazy mount failed:', err);
      }
      return;
    }
    if (name === 'sync') {
      try { mountJarvisSyncModal(); } catch (err) {
        console.error('[SvelteIsland] Sync lazy mount failed:', err);
      }
      return;
    }
    if (name === 'translate') {
      try { mountJarvisTranslateModal(); } catch (err) {
        console.error('[SvelteIsland] Translate lazy mount failed:', err);
      }
      return;
    }
    if (name === 'briefing') {
      try { mountJarvisBriefingModal(); } catch (err) {
        console.error('[SvelteIsland] Briefing lazy mount failed:', err);
      }
      return;
    }
    if (name !== 'settings') return;
    try {
      mountJarvisSettingsShell();
      mountJarvisSettingsTools();
      mountJarvisSettingsMemoryData();
      mountJarvisSettingsSystem();
      mountJarvisSettingsAppearance();
      mountJarvisSettingsModelApiKey();
      // Chat & Live is mounted on demand when its category is opened. This keeps
      // legacy settings IDs out of the document until its vanilla page is removed.
    } catch (err) {
      console.error('[SvelteIsland] Settings lazy mount failed:', err);
    }
  });

  if (document.getElementById('svelte-root')) {
    // script module chạy sau khi HTML parse xong — mount được ngay
    mountAll();
  } else {
    document.addEventListener('DOMContentLoaded', () => mountAll());
  }
}
