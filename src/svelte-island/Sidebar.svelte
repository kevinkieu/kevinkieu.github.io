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
      return {
        id: String(s.id ?? ''),
        label: (s.pinned ? '📌 ' : '') + (s.name ?? ''),
        pinned: !!s.pinned,
        color: typeof s.color === 'string' ? s.color : '',
      };
    });
  });

  const sessionMsgCount = $derived.by(() => {
    const curS = sessionStore.sessions.find((x: any) => x.id === sessionStore.activeId);
    const keys = (window as any).apiKeys;
    const kInfo =
      curS?.engine === 'interactions' && curS?.assignedApiKey
        ? { slot: (Array.isArray(keys) ? keys.indexOf(curS.assignedApiKey) : -1) + 1 }
        : null;
    return { count: `${sessionStore.chatHistory.length} tin nhắn`, kInfo };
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
    rebuild();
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

  // --- SESSION CONTEXT MENU: nhấn giữ (mobile) hoặc chuột phải (desktop) ---
  $effect(() => {
    const list = document.getElementById('session-list');
    const menu = document.getElementById('session-context-menu') as HTMLElement | null;
    if (!list || !menu) return;

    const LONG_PRESS_MS = 450;
    let pressTimer: ReturnType<typeof setTimeout> | null = null;
    let pressStart: { x: number; y: number } | null = null;
    let pressItem: HTMLElement | null = null;
    let suppressNextClick = false;
    let lastLongPressAt = 0;
    let menuOpen = false;

    const cancelPress = () => {
      if (pressTimer) clearTimeout(pressTimer);
      pressTimer = null;
      pressStart = null;
      pressItem = null;
    };

    const closeMenu = () => {
      menu.classList.remove('open');
      menuOpen = false;
    };

    const openMenuFor = (item: HTMLElement) => {
      const r = item.getBoundingClientRect();
      const menuW = menu.offsetWidth || 180;
      const menuH = menu.offsetHeight || 200;
      let left = r.left;
      if (left + menuW > window.innerWidth - 8) left = Math.max(8, window.innerWidth - menuW - 8);
      let top = r.bottom + 4;
      if (top + menuH > window.innerHeight - 8) top = Math.max(8, window.innerHeight - menuH - 8);
      menu.style.left = left + 'px';
      menu.style.top = top + 'px';
      menu.classList.add('open');
      menuOpen = true;
      try { if (navigator.vibrate) navigator.vibrate(10); } catch (_) {}
    };

    if (!menu.dataset.wired) {
      menu.dataset.wired = '1';
      menu.addEventListener('click', () => {
        setTimeout(closeMenu, 0);
      });
    }

    const onPointerDown = (e: PointerEvent) => {
      if (menuOpen && !menu.contains(e.target as Node)) closeMenu();
      const item = (e.target as Element).closest?.('.session-list-item') as HTMLElement | null;
      if (!item) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pressItem = item;
      pressStart = { x: e.clientX, y: e.clientY };
      pressTimer = setTimeout(() => {
        suppressNextClick = true;
        lastLongPressAt = Date.now();
        openMenuFor(item);
        cancelPress();
      }, LONG_PRESS_MS);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!pressTimer || !pressStart) return;
      if (Math.hypot(e.clientX - pressStart.x, e.clientY - pressStart.y) > 12) cancelPress();
    };
    const onPointerUp = () => cancelPress();
    const onPointerCancel = () => cancelPress();
    const onContextMenu = (e: MouseEvent) => {
      if (menuOpen && menu.contains(e.target as Node)) {
        e.preventDefault();
        return;
      }
      const item = (e.target as Element).closest?.('.session-list-item') as HTMLElement | null;
      if (!item) {
        if (menuOpen && !menu.contains(e.target as Node)) closeMenu();
        return;
      }
      e.preventDefault();
      if (Date.now() - lastLongPressAt < 1000) return;
      openMenuFor(item);
    };
    const onClick = (e: MouseEvent) => {
      if (suppressNextClick) {
        suppressNextClick = false;
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (menuOpen && !menu.contains(e.target as Node)) closeMenu();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) closeMenu();
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointercancel', onPointerCancel);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('pointercancel', onPointerCancel);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('keydown', onKeyDown);
      if (pressTimer) clearTimeout(pressTimer);
    };
  });
</script>

<aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
          <button id="close-sidebar-btn" class="icon-btn mobile-only" aria-label="Đóng Menu" title="Đóng Menu">
            <svg class="icon" viewBox="0 0 24 24"><use href="#i-close" /></svg>
          </button>
        </div>

        <div class="sidebar-scroll-content">
          <!-- SIDEBAR QUICK SEARCH -->
          <div class="sidebar-search-box">
            <div class="sidebar-search-input-wrap">
              <input
                type="text"
                id="sidebar-search-input"
                placeholder="Lọc phiên…"
                title="Enter để tìm sâu trong toàn bộ phiên"
                class="modern-input"
              />
              <button
                id="sidebar-search-btn"
                class="btn sidebar-search-btn"
                type="button"
                title="Tìm sâu trong toàn bộ phiên"
                aria-label="Tìm sâu trong toàn bộ phiên"
              >
                <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search" /></svg>
              </button>
            </div>
            <span id="sidebar-search-count" class="sidebar-search-count"></span>
          </div>

          <!-- NEW SESSION FAB lives in the sidebar footer (bottom right) -->

          <!-- SESSIONS -->
          <div class="sidebar-section sidebar-section-grow">
            <select id="session-select" class="modern-select session-select-hidden" style="position: absolute; left: -9999px; opacity: 0.01; width: 1px; height: 1px">
              {#if sessionOptions.length === 0}
                <option value="">(Không có phiên khớp)</option>
              {:else}
                {#each sessionOptions as opt (opt.id)}
                  <option value={opt.id} selected={opt.id === sessionStore.activeId}>{opt.label}</option>
                {/each}
              {/if}
            </select>
            <div id="session-list" class="session-list" role="list">
              {#each sessionOptions as opt (opt.id)}
                <button
                  type="button"
                  class="session-list-item"
                  class:active={opt.id === sessionStore.activeId}
                  onclick={() => window.switchSess?.(opt.id)}
                >
                  {opt.label}
                </button>
              {/each}
            </div>

            <!-- Hidden source selects kept for compatibility (selectors moved to top bar) -->
            <div class="compat-wrap">
              <select id="model-select" class="modern-select model-select-native compat-offscreen" aria-label="Model chat chính" tabindex="-1">
                <!-- Options được render động bởi js/dynamic-providers.js từ model-registry.js -->
              </select>
              <select id="engine-select" class="modern-select compat-offscreen">
                <option value="stream" selected>Chuẩn — tự xoay key &amp; thử lại</option>
                <option value="interactions">Nâng cao — giữ phiên phía Google</option>
              </select>
              <select id="thinking-level" class="modern-select compat-offscreen">
                <option value="minimal" selected>Min (Tối thiểu)</option>
                <option value="low">Low (Thấp)</option>
                <option value="medium">Med (Chuẩn)</option>
                <option value="high">High (Sâu)</option>
              </select>
              <select id="key-pool-select" class="modern-select compat-offscreen">
                <option value="auto">Tự động xoay tua</option>
              </select>
              <div id="key-pool-hint" class="key-pool-hint compat-offscreen">Chưa có key</div>
            </div>

            <!-- SESSION CONTEXT MENU (long-press / right-click on a session) -->
            <div id="session-context-menu" class="session-context-menu" role="menu">
              <button id="btn-rename-session" class="btn scm-item" type="button">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-pencil" /></svg>
                Đổi tên
              </button>
              <button id="btn-delete-session" class="btn danger scm-item" type="button">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-trash" /></svg>
                Xóa
              </button>
              <button id="btn-move-up" class="btn scm-item" type="button">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-up" /></svg>
                Lên
              </button>
              <button id="btn-move-down" class="btn scm-item" type="button">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-down" /></svg>
                Xuống
              </button>
              <button id="btn-bulk-edit" class="btn scm-item" type="button">
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-wrench" /></svg>
                Quản lý Lịch sử
              </button>
            </div>
          </div>
        </div>

        <!-- Số tin nhắn của phiên đang mở: nằm NGAY TRÊN footer (Option C) -->
        <div id="session-msg-count" class="session-msg-count">{sessionMsgCount.count}</div>

        <div class="sidebar-footer">
          <!-- Một hàng duy nhất: 4 nút tròn neutral + nút phiên mới 56px -->
          <div class="sidebar-action-row">
            <button
              id="btn-open-settings"
              class="btn btn-circle-action btn-circle-settings"
              title="Hệ thống &amp; Cấu hình"
              aria-label="Hệ thống &amp; Cấu hình"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-settings" /></svg>
            </button>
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
              id="btn-open-knowledge-sidebar"
              class="btn btn-circle-action btn-circle-knowledge"
              onclick={() => window.openKnowledgeModal?.()}
              title="Quản lý Kho Tri Thức Cá Nhân & RAG Studio"
              aria-label="Kho tri thức"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book" /></svg>
            </button>
            <button
              id="btn-new-session"
              class="btn new-session-round new-session-fab"
              type="button"
              title="Thêm phiên mới"
              aria-label="Thêm phiên mới"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus" /></svg>
            </button>
          </div>
        </div>
      </aside>

<style>
  /* Sidebar dùng global CSS (css/style.css); không thêm scoped style. */
</style>