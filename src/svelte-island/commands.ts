export interface Command {
  id: string;
  title: string;
  hint?: string;
  keywords?: string;
  run: () => void;
}

const click = (sel: string) => document.querySelector<HTMLElement>(sel)?.click();
const toggleCheckbox = (sel: string) => {
  const el = document.querySelector<HTMLInputElement>(sel);
  if (el) {
    el.checked = !el.checked;
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }
};

export const COMMANDS: Command[] = [
  {
    id: 'new-chat',
    title: 'Phiên chat mới',
    hint: 'Ctrl+N',
    keywords: 'new session newchat phiên mới',
    run: () => (window as any).newSess?.(),
  },
  {
    id: 'search',
    title: 'Tìm kiếm toàn cục',
    keywords: 'search tìm kiếm find',
    run: () => (window as any).openSearchModalWithQuery?.(''),
  },
  {
    id: 'settings',
    title: 'Mở Cài đặt',
    keywords: 'settings cài đặt options',
    run: () => (window as any).openSettingsModal?.(),
  },
  {
    id: 'sync',
    title: 'Đồng bộ Gist (Smart Sync)',
    keywords: 'sync đồng bộ gist cloud',
    run: () => (window as any).JarvisSync?.performSmartSync?.({ silent: false }),
  },
  {
    id: 'toggle-search',
    title: 'Bật/Tắt Tìm kiếm Web',
    keywords: 'web search toggle tìm kiếm',
    run: () => toggleCheckbox('#toggle-search'),
  },
  {
    id: 'toggle-sqlite',
    title: 'Bật/Tắt SQLite cho phiên',
    keywords: 'sqlite sql db phiên',
    run: () => {
      const cur = !!(window as any).useSqliteSessions?.();
      (window as any).setUseSqliteSessions?.(!cur);
    },
  },
  {
    id: 'migrate-sqlite',
    title: 'Migrate IndexedDB → SQLite',
    keywords: 'migrate migration chuyển sqlite',
    run: () => click('#btn-migrate-sqlite'),
  },
  {
    id: 'rag',
    title: 'Mở Kho Tri thức (RAG)',
    keywords: 'rag knowledge tri thức kho',
    run: () => {
      const el =
        document.querySelector<HTMLElement>('[data-action="open-rag"]') ||
        document.getElementById('rag-open-btn');
      el?.click();
    },
  },
  {
    id: 'tts',
    title: 'Mở TTS Studio',
    keywords: 'tts giọng đọc',
    run: () => click('#tts-open-btn'),
  },
  {
    id: 'toggle-side-panel',
    title: 'Mở/đóng Panel Ghi chú nhanh',
    hint: 'Multi-pane',
    keywords: 'panel ghi chú notes multi pane bảng phụ',
    run: () => (window as any).JarvisUI?.toggleRightPanel?.(),
  },
  {
    id: 'toggle-agent-mode',
    title: 'Bật/Tắt Agent mode (chat thật)',
    hint: '/agent',
    keywords: 'agent mode tool tự động agent loop mcp tính toán',
    run: () => {
      const api = (window as any).JarvisAgentChat;
      const on = !!api?.isEnabled?.();
      api?.setEnabled?.(!on);
      (window as any).showToast?.(
        !on ? '🤖 Agent mode: BẬT — mọi tin nhắn sẽ chạy qua agent loop.' : '🤖 Agent mode: TẮT',
        'info'
      );
    },
  },
];

export function filterCommands(query: string): Command[] {
  const q = query.trim().toLowerCase();
  if (!q) return COMMANDS;
  return COMMANDS.filter(c => `${c.title} ${c.keywords ?? ''}`.toLowerCase().includes(q));
}
