<script lang="ts">
  import { sessionStore } from './session-store.svelte';

  // Sidebar island (Phase 2, strangler): giữ NGUYÊN markup/ID của bản vanilla
  // (index.html cũ) để toàn bộ module JS khác không phải đổi. Island chỉ sở hữu DOM.
  //
  // Wave 1: bỏ inline style (dùng class CSS + token), icon SVG (sprite) thay emoji,
  // thêm Model Picker popover. <select id="model-select"> VẪN tồn tại (ẩn) làm nguồn
  // state/persistence/event — picker chỉ đổi selectedIndex rồi phát 'change', nên mọi
  // module cũ (api-keys, session-manager, quota, dynamic-providers) chạy y như trước.

  interface PickerItem {
    value: string;
    label: string;
    provider: string;
    badges: { text: string; cls: string }[];
  }
  interface PickerGroup {
    label: string;
    count: number;
    items: PickerItem[];
  }

  let modelSelect = $state<HTMLSelectElement | null>(null);
  let pickerOpen = $state(false);
  let filterText = $state('');
  let groups = $state<PickerGroup[]>([]);
  let triggerLabel = $state('Đang tải…');

  function badgesFor(modelId: string): { text: string; cls: string }[] {
    const out: { text: string; cls: string }[] = [];
    const w = window as any;
    let meta: any = null;
    try {
      meta = w.getModelMeta?.(modelId)?.model || null;
    } catch {
      meta = null;
    }
    const id = String(modelId || '').toLowerCase();
    const modalities = Array.isArray(meta?.inputModalities) ? meta.inputModalities : [];
    const vision =
      modalities.includes('image') ||
      /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(id);
    if (vision) out.push({ text: 'Vision', cls: 'b-vision' });

    const reasoning =
      !!meta &&
      (Array.isArray(meta.thinkingLevels) ||
        !!meta.reasoning ||
        !!meta.reasoningBudgets ||
        (Array.isArray(meta.levels) && meta.noReasoning !== true) ||
        !!meta.nvThinking);
    const reasoningById = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(
      id
    );
    if (reasoning || reasoningById) out.push({ text: 'Reasoning', cls: 'b-reason' });

    if (/(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(id)) {
      out.push({ text: 'Fast', cls: 'b-fast' });
    }
    return out.slice(0, 3);
  }

  function googleKeyCount(): number {
    // Đọc trực tiếp từ localStorage để không lệ thuộc window.apiKeys (có thể chưa
    // được nạp / rỗng tại lúc Svelte render đầu tiên). Keys obfuscated (JVENC_/JVKS_)
    // vẫn khác rỗng nên đếm đúng.
    try {
      let n = 0;
      for (let i = 1; i <= 10; i++) {
        const k = (window as any).localStorage?.getItem(`jarvis_api_${i}`) || '';
        if (k.trim()) n++;
      }
      return n;
    } catch {
      return 0;
    }
  }

  function snapshotTrigger() {
    const sel = modelSelect;
    if (!sel) return;
    const opt = sel.options[sel.selectedIndex];
    triggerLabel = opt ? opt.textContent.trim() : 'Chọn model';
  }

  function rebuild() {
    const sel = modelSelect;
    if (!sel) return;
    const next: PickerGroup[] = [];
    const pushItem = (o: HTMLOptionElement, provider: string) => ({
      value: o.value,
      label: o.textContent.trim(),
      provider,
      badges: badgesFor(o.value),
    });
    Array.from(sel.children).forEach(child => {
      if (child.tagName === 'OPTGROUP') {
        const og = child as HTMLOptGroupElement;
        const items = Array.from(og.querySelectorAll('option')).map(o =>
          pushItem(o as HTMLOptionElement, (o as HTMLOptionElement).dataset.provider || '')
        );
        next.push({
          label: og.label.replace(/^[^\p{L}\p{N}]+/u, '').trim() || og.label,
          count: items.length,
          items,
        });
      } else if (child.tagName === 'OPTION') {
        const o = child as HTMLOptionElement;
        let g = next.find(x => x.label === 'Khác');
        if (!g) {
          g = { label: 'Khác', count: 0, items: [] };
          next.push(g);
        }
        g.items.push(pushItem(o, o.dataset.provider || ''));
        g.count = g.items.length;
      }
    });
    groups = next;
    snapshotTrigger();
  }

  const filteredGroups = $derived.by(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return groups;
    return groups
      .map(g => ({
        ...g,
        items: g.items.filter(
          it => it.label.toLowerCase().includes(q) || it.value.toLowerCase().includes(q)
        ),
      }))
      .filter(g => g.items.length > 0);
  });

  // Wave 3B: danh sách phiên + số tin nhắn reactive thật từ sessionStore ($state/$derived).
  function matchesSessionFilter(s: any, q: string): boolean {
    if (!s) return false;
    if (
      String(s.name || '')
        .toLowerCase()
        .includes(q)
    )
      return true;
    return (s.his || []).some((m: any) => {
      if (
        String(m.model || '')
          .toLowerCase()
          .includes(q)
      )
        return true;
      return String(m.text || '')
        .toLowerCase()
        .includes(q);
    });
  }

  const sessionOptions = $derived.by(() => {
    const q = (sessionStore.sessionFilter || '').trim().toLowerCase();
    const list = sessionStore.sessions || [];
    let visible = list;
    if (q) {
      const matched = list.filter((s: any) => matchesSessionFilter(s, q));
      // Luôn giữ phiên đang mở trong danh sách để ô select không bị trống
      const active = list.find((s: any) => s.id === sessionStore.activeId);
      visible = active && !matched.includes(active) ? [active, ...matched] : matched;
    }
    return visible.map((s: any) => {
      const dot = s.pinned ? '📌 ' : s.color ? '● ' : '';
      return { id: String(s.id ?? ''), label: `${dot}${s.name ?? ''}` };
    });
  });

  const sessionMsgCount = $derived.by(() => {
    const curS = sessionStore.sessions.find((x: any) => x.id === sessionStore.activeId);
    const keys = (window as any).apiKeys;
    const kInfo =
      curS?.engine === 'interactions' && curS?.assignedApiKey
        ? ` • 🔒 Ghim Key ${(Array.isArray(keys) ? keys.indexOf(curS.assignedApiKey) : -1) + 1}`
        : '';
    return `${sessionStore.chatHistory.length} tin nhắn${kInfo}`;
  });

  $effect(() => {
    const id = sessionStore.activeId;
    const el = document.getElementById('session-select') as HTMLSelectElement | null;
    if (el && id && el.value !== id) el.value = id;
  });

  // Expose a hook so vanilla session switching can refresh the model picker
  // label immediately (switchSessImpl sets #model-select.selectedIndex without
  // dispatching 'change', so the Svelte label would otherwise stay stale).
  $effect(() => {
    (window as any).__jarvisRefreshModelPicker = snapshotTrigger;
    return () => {
      delete (window as any).__jarvisRefreshModelPicker;
    };
  });

  function selectModel(value: string, provider: string) {
    const sel = modelSelect;
    if (!sel) return;
    const opts = Array.from(sel.options);
    const match =
      opts.find(o => o.value === value && (!provider || o.dataset.provider === provider)) ||
      opts.find(o => o.value === value);
    if (!match) return;
    sel.selectedIndex = opts.indexOf(match);
    // Phát 'change' thật để mọi listener cũ (api-keys, app.js thinking, quota…) chạy.
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    snapshotTrigger();
    closePicker();
    if (typeof (window as any).renderKeyPoolMenu === 'function')
      (window as any).renderKeyPoolMenu();
  }

  function openPicker() {
    pickerOpen = true;
    filterText = '';
    rebuild();
    setTimeout(() => {
      const inp = document.getElementById('model-picker-filter') as HTMLInputElement | null;
      inp?.focus();
    }, 0);
  }
  function closePicker() {
    pickerOpen = false;
  }
  function togglePicker() {
    if (pickerOpen) closePicker();
    else openPicker();
  }

  function onPickerKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closePicker();
    }
  }

  $effect(() => {
    let mo: MutationObserver | null = null;
    let tries = 0;
    let stop = false;
    const attach = () => {
      if (stop) return;
      const sel = document.getElementById('model-select') as HTMLSelectElement | null;
      if (!sel) {
        if (tries++ < 50) setTimeout(attach, 100);
        return;
      }
      modelSelect = sel;
      rebuild();
      mo = new MutationObserver(() => rebuild());
      mo.observe(sel, { childList: true, subtree: true });
      sel.addEventListener('change', snapshotTrigger);
    };
    attach();
    return () => {
      stop = true;
      if (mo) mo.disconnect();
      const sel = document.getElementById('model-select') as HTMLSelectElement | null;
      if (sel) sel.removeEventListener('change', snapshotTrigger);
    };
  });

  // Đóng picker khi bấm ra ngoài
  $effect(() => {
    if (!pickerOpen) return;
    const onDoc = (e: MouseEvent) => {
      const root = document.getElementById('model-picker');
      if (root && !root.contains(e.target as Node)) closePicker();
    };
    document.addEventListener('click', onDoc, true);
    return () => document.removeEventListener('click', onDoc, true);
  });
</script>

<aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
          <div class="brand-box">
            <div class="brand-logo-badge">
              <svg class="icon" viewBox="0 0 24 24">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <span class="brand-name">Jarvis AI</span>
          </div>
          <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu">
            <svg class="icon" viewBox="0 0 24 24"><use href="#i-close" /></svg>
          </button>
        </div>

        <div class="sidebar-scroll-content">
          <!-- SIDEBAR QUICK SEARCH -->
          <div class="sidebar-search-box">
            <div class="sidebar-search-input-wrap">
              <svg class="icon icon-sm search-icon" viewBox="0 0 24 24"><use href="#i-search" /></svg>
              <input
                type="text"
                id="sidebar-search-input"
                placeholder="Lọc phiên…"
                title="Enter để tìm sâu trong toàn bộ phiên"
                class="modern-input"
              />
            </div>
            <div class="sidebar-search-actions">
              <button id="sidebar-search-btn" class="btn sidebar-search-btn">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search" /></svg>
                Tìm sâu
              </button>
              <span id="sidebar-search-count" class="sidebar-search-count"></span>
            </div>
          </div>

          <!-- SESSIONS & PARAMETERS -->
          <div class="sidebar-section sidebar-section-grow">
            <div class="section-title">
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message" /></svg>
              Phiên Hội Thoại
            </div>
            <select id="session-select" class="modern-select">
              {#if sessionOptions.length === 0}
                <option value="">(Không có phiên khớp)</option>
              {:else}
                {#each sessionOptions as opt (opt.id)}
                  <option value={opt.id} selected={opt.id === sessionStore.activeId}>{opt.label}</option>
                {/each}
              {/if}
            </select>

            <!-- COLOR TAG SELECTOR ROW -->
            <div class="color-row">
              <span class="color-row-label">Màu nhãn:</span>
              <div class="color-picker-row" id="session-color-picker" role="group" aria-label="Gán màu nhãn cho phiên">
                <button type="button" class="color-chip-btn" data-color="#2563eb" title="Xanh Dương" aria-label="Nhãn màu Xanh Dương"></button>
                <button type="button" class="color-chip-btn" data-color="#10b981" title="Xanh Lá" aria-label="Nhãn màu Xanh Lá"></button>
                <button type="button" class="color-chip-btn" data-color="#f59e0b" title="Vàng Cam" aria-label="Nhãn màu Vàng Cam"></button>
                <button type="button" class="color-chip-btn" data-color="#ef4444" title="Đỏ" aria-label="Nhãn màu Đỏ"></button>
                <button type="button" class="color-chip-btn" data-color="#8b5cf6" title="Tím" aria-label="Nhãn màu Tím"></button>
                <button type="button" class="color-chip-btn color-chip-none" data-color="none" title="Không màu" aria-label="Bỏ nhãn màu">×</button>
              </div>
            </div>

            <!-- CONTEXT & SEARCH TOGGLES -->
            <div class="toggles-box">
              <label class="toggle-label">
                <input type="checkbox" id="toggle-global-context" checked />
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe" /></svg>
                Ngữ cảnh Toàn cục
              </label>
              <label class="toggle-label toggle-label-primary">
                <input type="checkbox" id="toggle-search" />
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe" /></svg>
                Tìm kiếm Web
              </label>
              <div id="search-engine-box" class="search-engine-box" style="display: none">
                <select id="search-engine-select" class="modern-select search-engine-select">
                  <option value="tavily" selected>Tavily AI Search (Tối ưu nhất)</option>
                  <option value="serper">Serper.dev Google</option>
                </select>
              </div>
              <label class="toggle-label" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model">
                <input type="checkbox" id="toggle-url-scrape" />
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-link" /></svg>
                Tự bóc tách Link trong chat
              </label>
              <label class="toggle-label toggle-label-primary" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)">
                <input type="checkbox" id="toggle-fact-check" checked />
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-check" /></svg>
                Kiểm chứng thông tin
              </label>
              <label class="toggle-label toggle-label-success">
                <input type="checkbox" id="toggle-memory" checked />
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain" /></svg>
                Bộ nhớ ngữ cảnh
              </label>
              <div id="context-count-row" class="context-count-row">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message" /></svg>
                <span>Số tin nhắn ngữ cảnh:</span>
                <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input" />
                <span class="hint-xs">tin nhắn gần nhất</span>
              </div>
              <label class="toggle-label toggle-label-purple" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn">
                <input type="checkbox" id="toggle-auto-summary" checked />
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-dna" /></svg>
                Nén trí nhớ dài hạn
              </label>
              <label class="toggle-label toggle-label-green" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2">
                <input type="checkbox" id="toggle-rag-embedding" checked />
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain" /></svg>
                Trí nhớ Vector RAG
              </label>
            </div>
            <button
              id="btn-open-knowledge-sidebar"
              class="btn knowledge-sidebar-btn"
              onclick={() => window.openKnowledgeModal?.()}
              title="Quản lý Kho Tri Thức Cá Nhân & RAG Studio"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book" /></svg>
              Kho tri thức
            </button>

            <!-- GEMINI MODEL SELECT + MODEL PICKER POPOVER -->
            <div class="field-block model-picker" id="model-picker">
              <span class="field-label">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bot" /></svg>
                Model chat chính:
              </span>
              <!-- select gốc (ẩn) — nguồn state/persistence/event cho mọi module cũ -->
              <select id="model-select" class="modern-select model-select-native" aria-label="Model chat chính" tabindex="-1">
                <!-- Options được render động bởi js/dynamic-providers.js từ model-registry.js -->
              </select>
              <button
                type="button"
                id="model-picker-trigger"
                class="model-picker-trigger"
                aria-haspopup="listbox"
                aria-expanded={pickerOpen}
                aria-controls="model-picker-popover"
                onclick={togglePicker}
              >
                <span class="model-picker-label">{triggerLabel}</span>
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down" /></svg>
              </button>
              <div
                id="model-picker-popover"
                class="model-picker-popover"
                class:open={pickerOpen}
                role="dialog"
                aria-label="Chọn model chat"
                onkeydown={onPickerKeydown}
              >
                <div class="model-picker-status">
                  <span>Google: {googleKeyCount()} key</span>
                  <span class="model-picker-count">{filteredGroups.reduce((n, g) => n + g.items.length, 0)} model</span>
                </div>
                <input
                  type="text"
                  id="model-picker-filter"
                  class="model-picker-filter"
                  placeholder="Lọc model… (tên hoặc id)"
                  aria-label="Lọc model"
                  bind:value={filterText}
                />
                <div id="model-picker-list" class="model-picker-list" role="listbox" aria-label="Danh sách model">
                  {#each filteredGroups as g (g.label)}
                    <div class="mp-group-label">{g.label} <span class="mp-group-count">({g.items.length})</span></div>
                    {#each g.items as it (it.provider + '::' + it.value)}
                      <button
                        type="button"
                        class="model-picker-item"
                        role="option"
                        aria-selected={it.value === modelSelect?.value}
                        onclick={() => selectModel(it.value, it.provider)}
                      >
                        <span class="mp-item-label">{it.label}</span>
                        <span class="mp-badges">
                          {#each it.badges as b (b.text)}
                            <span class="mbadge {b.cls}">{b.text}</span>
                          {/each}
                        </span>
                      </button>
                    {/each}
                  {/each}
                  {#if filteredGroups.length === 0}
                    <div class="mp-empty">Không có model khớp.</div>
                  {/if}
                </div>
              </div>
            </div>

            <!-- ENGINE & THINKING -->
            <div class="field-block">
              <span class="field-label">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-bolt" /></svg>
                Động cơ AI (Engine):
              </span>
              <select id="engine-select" class="modern-select">
                <option value="stream" selected>Chuẩn — tự xoay key &amp; thử lại</option>
                <option value="interactions">Nâng cao — giữ phiên phía Google</option>
              </select>
            </div>

            <div class="field-block">
              <span class="field-label">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain" /></svg>
                Mức suy luận:
              </span>
              <select id="thinking-level" class="modern-select">
                <option value="minimal" selected>Min (Tối thiểu)</option>
                <option value="low">Low (Thấp)</option>
                <option value="medium">Med (Chuẩn)</option>
                <option value="high">High (Sâu)</option>
              </select>
            </div>

            <!-- KEY POOL: 1 menu dùng chung, tự đổi danh sách key theo nền tảng của model đang chọn -->
            <div class="field-block">
              <span class="field-label" id="key-pool-label">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-key" /></svg>
                Google API Key:
              </span>
              <select id="key-pool-select" class="modern-select">
                <option value="auto">Tự động xoay tua</option>
              </select>
              <div id="key-pool-hint" class="key-pool-hint">Chưa có key</div>
            </div>

            <!-- SESSION ACTIONS (GRID & ROWS) -->
            <div class="side-btn-grid side-btn-grid-actions">
              <button id="btn-new-session" class="btn primary span-2">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus" /></svg>
                Thêm phiên mới
              </button>
              <button id="btn-rename-session" class="btn">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil" /></svg>
                Đổi tên
              </button>
              <button id="btn-delete-session" class="btn danger">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash" /></svg>
                Xóa
              </button>
            </div>
            <div class="side-btn-row side-btn-row-actions">
              <button id="btn-move-up" class="btn flex-1">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up" /></svg>
                Lên
              </button>
              <button id="btn-move-down" class="btn flex-1">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down" /></svg>
                Xuống
              </button>
            </div>
            <button id="btn-bulk-edit" class="btn warning btn-block">
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench" /></svg>
              Quản lý Lịch sử
            </button>
          </div>
        </div>

        <div class="sidebar-footer">
          <div id="session-msg-count" class="session-msg-count">{sessionMsgCount}</div>
          <div class="sidebar-action-row">
            <button
              id="btn-open-cloud-sync"
              class="btn btn-circle-action btn-circle-sync"
              onclick={() => window.openCloudSyncModal?.()}
              title="Đồng bộ Cloud (Gist)"
              aria-label="Đồng bộ Cloud (Gist)"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud" /></svg>
            </button>
            <!-- NÚT NHẮC THUỐC MAX (CHỈ HIỆN KHI CHẠY TRONG ANDROID APP) -->
            <button
              id="btn-sidebar-max-medication"
              class="btn btn-circle-action btn-circle-medication"
              onclick={() => { if (window.openMedicationTab) window.openMedicationTab(); }}
              style="display: none"
              title="Nhắc nhở uống thuốc Max Care"
              aria-label="Nhắc uống thuốc Max"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pill" /></svg>
            </button>
            <button
              id="btn-open-settings"
              class="btn btn-circle-action primary"
              title="Hệ thống &amp; Cấu hình"
              aria-label="Hệ thống &amp; Cấu hình"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings" /></svg>
            </button>
          </div>
        </div>
      </aside>

<style>
  /* Sidebar dùng global CSS (css/style.css); không thêm scoped style. */
</style>