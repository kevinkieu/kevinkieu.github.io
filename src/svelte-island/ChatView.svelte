<script lang="ts">
  // ChatView island (Phase 2, strangler): giữ NGUYÊN markup/ID của bản vanilla
  // (index.html cũ) để toàn bộ module JS khác không phải đổi. Island chỉ sở hữu DOM.
  // Message list rendering (js/chat-render.js) vẫn vanilla, ghi vào #chat-container.
  //
  // Wave 1 (Phase 7 slice 2): bỏ inline `style="…"`, dùng class CSS + token; icon SVG
  // (sprite Lucide-style) thay emoji; nhãn phiên bản đọc động từ meta thật.

  let appVersion = $state('…');
  let personaLetter = $state('J');

  $effect(() => {
    const meta = document.querySelector('meta[name="jarvis-app-version"]');
    if (meta) appVersion = meta.getAttribute('content') || '…';
  });

  $effect(() => {
    const root = document.documentElement;
    const name = root.getAttribute('data-active-persona-name') || 'Jarvis AI';
    personaLetter = (name.trim().charAt(0) || 'J').toUpperCase();
  });

  // --- Top-bar model picker (Gemini-style) ---
  // Đồng bộ với #model-select và #thinking-level đang tồn tại trong sidebar (nguồn state).
  interface PickerItem { value: string; label: string; provider: string; badges: { text: string; cls: string }[]; }
  interface PickerGroup { label: string; count: number; items: PickerItem[]; }

  let headerModelSelect = $state<HTMLSelectElement | null>(null);
  let headerPickerOpen = $state(false);
  let thinkingInlineOpen = $state(false);
  let headerGroups = $state<PickerGroup[]>([]);
  let headerTriggerLabel = $state('Đang tải…');
  let headerThinking = $state('minimal');

  const THINKING_OPTS: { value: string; label: string }[] = [
    { value: 'minimal', label: 'Min (Tối thiểu)' },
    { value: 'low', label: 'Low (Thấp)' },
    { value: 'medium', label: 'Med (Chuẩn)' },
    { value: 'high', label: 'High (Sâu)' },
  ];
  function thinkingFullLabel(v: string): string {
    return THINKING_OPTS.find(o => o.value === v)?.label || v;
  }
  function pickThinking(v: string) {
    headerThinking = v;
    const sel = document.getElementById('header-thinking-level') as HTMLSelectElement | null;
    if (sel && sel.value !== v) {
      sel.value = v;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
    thinkingInlineOpen = false;
  }

  // Top bar only: keep the thinking badge compact so the model name keeps priority.
  const THINKING_SHORT_LABELS: Record<string, string> = {
    minimal: 'Min',
    low: 'Low',
    medium: 'Med',
    high: 'High',
    xhigh: 'XHigh',
  };
  function thinkingShortLabel(v: string): string {
    return THINKING_SHORT_LABELS[v] || v;
  }

  function badgesFor(modelId: string): { text: string; cls: string }[] {
    const out: { text: string; cls: string }[] = [];
    const w = window as any;
    let meta: any = null;
    try { meta = w.getModelMeta?.(modelId)?.model || null; } catch { meta = null; }
    const id = String(modelId || '').toLowerCase();
    const modalities = Array.isArray(meta?.inputModalities) ? meta.inputModalities : [];
    const vision = modalities.includes('image') || /(gemini|gpt-4o|gpt-5|claude|qwen.*vl|llama.*vision|nemotron.*vl)/.test(id);
    if (vision) out.push({ text: 'Vision', cls: 'b-vision' });
    const reasoning = !!meta && (Array.isArray(meta.thinkingLevels) || !!meta.reasoning || !!meta.reasoningBudgets || (Array.isArray(meta.levels) && meta.noReasoning !== true) || !!meta.nvThinking);
    const reasoningById = /(thinking|reason|deepseek|qwq|nemotron|hydrogen|gemini-(3\.[678]|4))\b/.test(id);
    if (reasoning || reasoningById) out.push({ text: 'Reasoning', cls: 'b-reason' });
    if (/(flash|lite|lightning|bolt|mini|nano|small|free|e[0-9]b|a[0-9]+b)/.test(id)) out.push({ text: 'Fast', cls: 'b-fast' });
    return out.slice(0, 3);
  }

  function snapshotHeader() {
    const sel = headerModelSelect;
    if (!sel) return;
    const opt = sel.options[sel.selectedIndex];
    headerTriggerLabel = opt ? opt.textContent.trim() : 'Chọn model';
    syncThinkingFromMain();
  }

  function rebuildHeader() {
    const sel = headerModelSelect;
    if (!sel) return;
    const next: PickerGroup[] = [];
    const pushItem = (o: HTMLOptionElement, provider: string) => ({
      value: o.value, label: o.textContent.trim(), provider, badges: badgesFor(o.value),
    });
    Array.from(sel.children).forEach(child => {
      if (child.tagName === 'OPTGROUP') {
        const og = child as HTMLOptGroupElement;
        const items = Array.from(og.querySelectorAll('option')).map(o => pushItem(o as HTMLOptionElement, (o as HTMLOptionElement).dataset.provider || ''));
        next.push({ label: og.label.replace(/^[^\p{L}\p{N}]+/u, '').trim() || og.label, count: items.length, items });
      } else if (child.tagName === 'OPTION') {
        const o = child as HTMLOptionElement;
        let g = next.find(x => x.label === 'Khác');
        if (!g) { g = { label: 'Khác', count: 0, items: [] }; next.push(g); }
        g.items.push(pushItem(o, o.dataset.provider || ''));
        g.count = g.items.length;
      }
    });
    headerGroups = next;
    snapshotHeader();
  }

  function selectHeaderModel(value: string, provider: string) {
    const sel = headerModelSelect;
    if (!sel) return;
    const opts = Array.from(sel.options);
    const match = opts.find(o => o.value === value && (!provider || o.dataset.provider === provider)) || opts.find(o => o.value === value);
    if (!match) return;
    sel.selectedIndex = opts.indexOf(match);
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    snapshotHeader();
    closeHeaderPicker();
    const w = window as any;
    if (typeof w.renderKeyPoolMenu === 'function') w.renderKeyPoolMenu();
  }

  function openHeaderPicker() { headerPickerOpen = true; rebuildHeader(); syncThinkingFromMain(); }
  function closeHeaderPicker() { headerPickerOpen = false; thinkingInlineOpen = false; }
  function toggleHeaderPicker() { if (headerPickerOpen) closeHeaderPicker(); else openHeaderPicker(); }

  function syncThinkingFromMain() {
    const el = document.getElementById('thinking-level') as HTMLSelectElement | null;
    if (el) headerThinking = el.value || headerThinking;
  }
  function onHeaderThinkingChange(e: Event) {
    const v = (e.target as HTMLSelectElement).value;
    headerThinking = v;
    const el = document.getElementById('thinking-level') as HTMLSelectElement | null;
    if (el && el.value !== v) { el.value = v; el.dispatchEvent(new Event('change', { bubbles: true })); }
  }

  $effect(() => {
    let mo: MutationObserver | null = null;
    let tries = 0;
    let stop = false;
    const attach = () => {
      if (stop) return;
      const sel = document.getElementById('model-select') as HTMLSelectElement | null;
      if (!sel) { if (tries++ < 50) setTimeout(attach, 100); return; }
      headerModelSelect = sel;
      rebuildHeader();
      mo = new MutationObserver(() => rebuildHeader());
      mo.observe(sel, { childList: true, subtree: true });
      sel.addEventListener('change', snapshotHeader);
      const tl = document.getElementById('thinking-level') as HTMLSelectElement | null;
      if (tl) {
        syncThinkingFromMain();
        tl.addEventListener('change', syncThinkingFromMain);
      }
    };
    attach();
    (window as any).__jarvisRefreshHeaderModelPicker = snapshotHeader;
    (window as any).__jarvisRefreshHeaderThinking = () => { syncThinkingFromMain(); };
    return () => {
      stop = true;
      if (mo) mo.disconnect();
      const sel = document.getElementById('model-select') as HTMLSelectElement | null;
      if (sel) sel.removeEventListener('change', snapshotHeader);
      const tl = document.getElementById('thinking-level') as HTMLSelectElement | null;
      if (tl) tl.removeEventListener('change', syncThinkingFromMain);
      delete (window as any).__jarvisRefreshHeaderModelPicker;
      delete (window as any).__jarvisRefreshHeaderThinking;
    };
  });

  $effect(() => {
    if (!headerPickerOpen) return;
    const onDoc = (e: MouseEvent) => {
      const root = document.getElementById('header-model-picker');
      if (root && !root.contains(e.target as Node)) closeHeaderPicker();
    };
    document.addEventListener('click', onDoc, true);
    return () => document.removeEventListener('click', onDoc, true);
  });
</script>

        <header class="main-header">
          <div class="header-left">
            <button id="toggle-sidebar-btn" class="icon-btn" aria-label="Mở Sidebar" title="Mở Sidebar">
              <svg class="icon" viewBox="0 0 24 24"><use href="#i-menu" /></svg>
            </button>
          </div>

          <div class="header-center">
            <div class="model-picker header-model-picker" id="header-model-picker">
              <button
                type="button"
                id="header-model-trigger"
                class="model-picker-trigger header-model-trigger"
                aria-haspopup="listbox"
                aria-expanded={headerPickerOpen}
                aria-controls="header-model-popover"
                onclick={toggleHeaderPicker}
              >
                <span class="model-picker-label">{headerTriggerLabel}</span>
                <span id="header-thinking-badge" class="header-thinking-badge" aria-label="Mức suy luận hiện tại">{thinkingShortLabel(headerThinking)}</span>
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-chevron-down" /></svg>
              </button>
              <div
                id="header-model-popover"
                class="model-picker-popover header-model-popover"
                class:open={headerPickerOpen}
                role="dialog"
                tabindex="-1"
                aria-label="Chọn model chat"
                onkeydown={(e) => { if (e.key === 'Escape') { e.preventDefault(); if (thinkingInlineOpen) { thinkingInlineOpen = false; } else { closeHeaderPicker(); } } }}
              >
                <div class="model-picker-status">
                  <span>Google: {(() => {
                    try {
                      let n = 0;
                      for (let i = 1; i <= 10; i++) {
                        const k = (window as any).localStorage?.getItem(`jarvis_api_${i}`) || '';
                        if (k.trim()) n++;
                      }
                      return n;
                    } catch { return 0; }
                  })()} key</span>
                  <span class="model-picker-count">{headerGroups.reduce((n, g) => n + g.items.length, 0)} model</span>
                </div>
                <div id="header-model-list" class="model-picker-list" role="listbox" aria-label="Danh sách model">
                  {#each headerGroups as g (g.label)}
                    <div class="mp-group-label">{g.label} <span class="mp-group-count">({g.items.length})</span></div>
                    {#each g.items as it (it.provider + '::' + it.value)}
                      <button
                        type="button"
                        class="model-picker-item"
                        role="option"
                        aria-selected={it.value === headerModelSelect?.value}
                        onclick={() => selectHeaderModel(it.value, it.provider)}
                      >
                        <span class="mp-item-label">{it.label}</span>
                        <span class="mp-badges">
                          {#each it.badges as b (b.text)}
                            <span class="mbadge {b.cls}">{b.text}</span>
                          {/each}
                        </span>
                        <svg class="mp-check" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check" /></svg>
                      </button>
                    {/each}
                  {/each}
                </div>
                <div class="header-thinking-row">
                  <span class="field-label" id="header-thinking-label">Mức suy luận</span>
                  <button
                    type="button"
                    class="thinking-inline-trigger"
                    aria-haspopup="listbox"
                    aria-expanded={thinkingInlineOpen}
                    aria-controls="thinking-inline-list"
                    onclick={() => { thinkingInlineOpen = !thinkingInlineOpen; }}
                  >
                    <span class="thinking-current">{thinkingFullLabel(headerThinking)}</span>
                    <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-down" /></svg>
                  </button>
                </div>
                {#if thinkingInlineOpen}
                  <div id="thinking-inline-list" class="thinking-inline-list" role="listbox" aria-labelledby="header-thinking-label">
                    {#each THINKING_OPTS as o (o.value)}
                      <button
                        type="button"
                        role="option"
                        class="thinking-inline-opt"
                        aria-selected={headerThinking === o.value}
                        onclick={() => pickThinking(o.value)}
                      >
                        <span class="ti-label">{o.label}</span>
                        <svg class="mp-check" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check" /></svg>
                      </button>
                    {/each}
                  </div>
                {/if}
                <select
                  id="header-thinking-level"
                  class="modern-select thinking-native"
                  bind:value={headerThinking}
                  onchange={onHeaderThinkingChange}
                  aria-hidden="true"
                  tabindex="-1"
                >
                  <option value="minimal">Min (Tối thiểu)</option>
                  <option value="low">Low (Thấp)</option>
                  <option value="medium">Med (Chuẩn)</option>
                  <option value="high">High (Sâu)</option>
                </select>
              </div>
            </div>
          </div>

          <div class="header-right">
            <!-- NEW CHAT (Gemini top bar) -->
            <button
              id="btn-new-chat"
              class="icon-btn"
              type="button"
              onclick={() => (window as any).newSess?.()}
              title="Phiên chat mới"
              aria-label="Phiên chat mới"
            >
              <svg class="icon" viewBox="0 0 24 24"><use href="#i-plus" /></svg>
            </button>
            <!-- CLOUD SYNC HEADER BUTTON (di chuyển vào panel avatar) -->

            <!-- LIVE CALL chuyển xuống composer (voice) -->

            <!-- MENU AVATAR CHỨA CÁC NÚT ÍT DÙNG (hiện ra khi bấm) -->
            <div class="header-more-wrap">
              <button
                id="btn-header-more"
                class="btn avatar-btn"
                onclick={() => window.toggleHeaderMore?.()}
                title="Thêm thao tác"
                aria-label="Thêm thao tác"
                aria-expanded="false"
                aria-controls="header-more-panel"
              >
                <span id="header-more-avatar-letter" class="avatar-letter">{personaLetter}</span>
              </button>
              <div id="header-more-panel" class="header-more-panel">
                <!-- CLOUD SYNC HEADER BUTTON -->
                <button
                  id="btn-cloud-sync-header"
                  class="btn header-pill"
                  onclick={() => window.openCloudSyncModal?.()}
                  title="Đồng bộ Cloud Đa thiết bị (Gist)"
                  aria-label="Đồng bộ Cloud (Gist)"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud" /></svg>
                  <span id="header-sync-label">Đồng bộ</span>
                  <span id="header-sync-time" class="header-sync-time"></span>
                </button>

                <!-- MEMORY / SECOND BRAIN BUTTON -->
                <button
                  id="btn-open-memory-header"
                  class="btn header-pill"
                  onclick={() => window.openKnowledgeModal?.()}
                  title="Bộ Não Jarvis & Bản Đồ Tri Thức (Second Brain)"
                  aria-label="Trí nhớ & Bản đồ tri thức"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain" /></svg>
                  <span class="mobile-hidden">Trí nhớ</span>
                </button>

                <!-- THEME BUTTON -->
                <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối">
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon" /></svg>
                  <span class="mobile-hidden">Tự động</span>
                </button>

                <!-- QUICK COMMAND PALETTE BUTTON -->
                <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh">
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap" /></svg>
                  <span class="mobile-hidden">Lệnh</span>
                  <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd>
                </button>

                <!-- LIVE TRANSLATE DUAL SCREEN BUTTON -->
                <button
                  id="btn-open-live-translate"
                  class="btn header-pill"
                  onclick={() => window.openLiveTranslateModal?.()}
                  title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)"
                  aria-label="Thông dịch Live 2 chiều"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe" /></svg>
                  <span class="mobile-hidden">Dịch Live</span>
                </button>

                <!-- DAILY BRIEFING & MORNING ASSISTANT -->
                <button
                  id="btn-open-briefing"
                  class="btn header-pill"
                  onclick={() => window.openDailyBriefing?.()}
                  title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)"
                  aria-label="Bản tin ngày mới"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise" /></svg>
                  <span class="mobile-hidden">Bản tin</span>
                </button>

                <!-- TTS STUDIO BUTTON -->
                <button
                  id="btn-tts-studio-header"
                  class="btn header-pill"
                  onclick={() => window.openTTSStudioModal?.()}
                  title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"
                  aria-label="Studio TTS"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic" /></svg>
                  <span class="mobile-hidden">Studio TTS</span>
                </button>

                <!-- KEY QUOTA INDICATOR (DISTRIBUTED G-COUNTER) -->
                <button
                  id="btn-key-quota-header"
                  class="btn header-pill"
                  title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key"
                  aria-label="Hạn ngạch Key Google AI Studio"
                >
                  <span id="key-quota-dot" class="quota-dot"></span>
                  <span id="key-quota-label" class="quota-label">Key 1: 0/20</span>
                </button>

                <!-- MULTI-PANE TOGGLE (DESKTOP) — panel ghi chú nhanh bên phải -->
                <button
                  id="btn-toggle-side-panel"
                  class="btn header-pill"
                  title="Mở/đóng panel Ghi chú nhanh (multi-pane)"
                  aria-label="Mở/đóng panel Ghi chú nhanh"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note" /></svg>
                  <span class="mobile-hidden">Panel</span>
                </button>

                <!-- FEATURE TOGGLES (modern switches, accent only when on) -->
                <div class="hmp-switches" role="group" aria-label="Tính năng chat">
                  <label class="hmp-switch-row" title="Dùng ngữ cảnh toàn cục cho mọi phiên">
                    <input type="checkbox" id="toggle-global-context" checked />
                    <span class="hmp-switch-text">Ngữ cảnh toàn cục</span>
                    <span class="switch-track"><span class="switch-knob"></span></span>
                  </label>
                  <label class="hmp-switch-row" title="Tìm kiếm web trước khi trả lời">
                    <input type="checkbox" id="toggle-search" />
                    <span class="hmp-switch-text">Tìm kiếm web</span>
                    <span class="switch-track"><span class="switch-knob"></span></span>
                  </label>
                  <div id="search-engine-box" class="hmp-sub" style="display: none">
                    <span class="hmp-sub-label">Công cụ tìm kiếm:</span>
                    <select id="search-engine-select" class="modern-select search-engine-select">
                      <option value="tavily" selected>Tavily AI Search (Tối ưu nhất)</option>
                      <option value="serper">Serper.dev Google</option>
                    </select>
                  </div>
                  <label class="hmp-switch-row" title="Khi bật, tin nhắn chat có dán link sẽ tự động được bóc tách nội dung trước khi gửi cho model">
                    <input type="checkbox" id="toggle-url-scrape" />
                    <span class="hmp-switch-text">Tự bóc tách link trong chat</span>
                    <span class="switch-track"><span class="switch-knob"></span></span>
                  </label>
                  <label class="hmp-switch-row" title="Bật nút kiểm chứng thông tin trên câu trả lời của Jarvis (chỉ chạy khi bạn bấm)">
                    <input type="checkbox" id="toggle-fact-check" checked />
                    <span class="hmp-switch-text">Kiểm chứng thông tin</span>
                    <span class="switch-track"><span class="switch-knob"></span></span>
                  </label>
                  <label class="hmp-switch-row" title="Gửi kèm các tin nhắn gần nhất làm ngữ cảnh">
                    <input type="checkbox" id="toggle-memory" checked />
                    <span class="hmp-switch-text">Bộ nhớ ngữ cảnh</span>
                    <span class="switch-track"><span class="switch-knob"></span></span>
                  </label>
                  <div id="context-count-row" class="hmp-sub">
                    <span class="hmp-sub-label">Số tin nhắn ngữ cảnh:</span>
                    <input type="number" id="context-message-count" min="1" max="200" value="10" class="context-count-input" />
                    <span class="hint-xs">tin nhắn gần nhất</span>
                  </div>
                  <label class="hmp-switch-row" title="Tự động nén các tin nhắn cũ để duy trì trí nhớ vĩnh viễn">
                    <input type="checkbox" id="toggle-auto-summary" checked />
                    <span class="hmp-switch-text">Nén trí nhớ dài hạn</span>
                    <span class="switch-track"><span class="switch-knob"></span></span>
                  </label>
                  <label class="hmp-switch-row" title="Khai thác trí nhớ vĩnh cửu và tài liệu RAG bằng Gemini Embedding 2">
                    <input type="checkbox" id="toggle-rag-embedding" checked />
                    <span class="hmp-switch-text">Trí nhớ vector RAG</span>
                    <span class="switch-track"><span class="switch-knob"></span></span>
                  </label>
                </div>

                <!-- GLOBAL SEARCH BUTTON -->
                <div class="header-search-bar header-more-search">
                  <input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..." />
                  <button
                    id="btn-global-search"
                    class="icon-btn icon-btn-sm"
                    aria-label="Tìm kiếm"
                    title="Tìm kiếm"
                  >
                    <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        <!-- MULTI TABS CONTAINER (removed in UI slice 2; kept hidden for compat) -->
        <div id="tabs-container" style="display: none"></div>

        <!-- CHAT MESSAGE LIST -->
        <div id="chat-container"></div>

        <!-- ATTACHMENT PREVIEW DRAWER -->
        <div id="image-preview-container">
          <div class="preview-head">
            <strong class="preview-title">
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip" /></svg>
              Tài liệu đính kèm:
            </strong>
            <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button>
          </div>
          <div id="image-preview-grid"></div>
          <div id="text-files-list" class="text-files-list"></div>
        </div>

        <!-- LATENCY & TOKEN COUNTER BAR WITH PROGRESS BAR -->
        <div class="token-counter-bar" style="display: none">
          <span>
            <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock" /></svg>
            Độ trễ: <strong id="latency-val">0</strong>ms
          </span>
          <span>
            ~ <strong id="token-count">0</strong> tokens
            <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div>
          </span>
        </div>

        <!-- BOTTOM INPUT PANEL -->
        <div class="bottom-input-panel">
          <!-- CẢNH BÁO NGẮN RAG (compact inline warning) — hiện khi nạp Trí nhớ RAG thất bại -->
          <div id="rag-error-warning" class="rag-error-warning" style="display: none">
            <div class="rag-error-warning-row">
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert" /></svg>
              <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span>
              <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">
                Thử lại
              </button>
            </div>
            <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div>
          </div>
          <div class="input-tools-scroll">
            <label
              class="tool-chip tool-chip-attach"
              for="file-upload"
              title="Đính kèm ảnh, video, PDF, txt, code"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip" /></svg>
              Đính kèm (<span id="file-count">0</span>)
            </label>
            <input
              type="file"
              id="file-upload"
              class="file-upload-input"
              accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*"
              multiple
            />

            <button
              id="btn-toggle-web-chip"
              class="tool-chip tool-chip-web mobile-only-chip"
              title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo"
              aria-pressed="false"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe" /></svg>
              Web: <strong id="web-search-state">TẮT</strong>
            </button>

            <button
              id="btn-toggle-session-memory"
              class="tool-chip tool-chip-context"
              title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message" /></svg>
              Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong>
            </button>

            <button
              id="btn-toggle-rag-memory"
              class="tool-chip tool-chip-rag"
              title="Bật/Tắt Trí nhớ vĩnh cửu & RAG (Gemini Embedding 2) cho phiên này"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain" /></svg>
              Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong>
            </button>

            <button
              id="btn-open-knowledge-chip"
              class="tool-chip chip-secondary"
              onclick={() => window.openKnowledgeModal?.()}
              title="Mở Kho Tri Thức Cá Nhân & RAG Studio"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book" /></svg>
              Kho tri thức
            </button>

            <button
              id="btn-open-tts-studio"
              class="tool-chip chip-secondary tool-chip-tts"
              onclick={() => window.openTTSStudioModal?.()}
              title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic" /></svg>
              Studio TTS
            </button>

            <button
              id="btn-open-image-gen"
              class="tool-chip chip-secondary tool-chip-image"
              onclick={() => window.openImageGen?.()}
              title="Tạo ảnh bằng SenseNova U1.6 Lite"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-image" /></svg>
              Tạo ảnh
            </button>
          </div>

          <!-- ACTION SHEET mobile: các chip phụ (chỉ hiện trên điện thoại) -->
          <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác">
            <button id="btn-more-knowledge" class="tool-chip" role="menuitem" onclick={() => window.openKnowledgeModal?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book" /></svg> Kho tri thức
            </button>
            <button id="btn-more-tts" class="tool-chip" role="menuitem" onclick={() => window.openTTSStudioModal?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic" /></svg> Studio TTS
            </button>
            <button id="btn-more-image" class="tool-chip" role="menuitem" onclick={() => window.openImageGen?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-image" /></svg>
              Tạo ảnh
            </button>
            <button id="btn-more-briefing" class="tool-chip" role="menuitem" onclick={() => window.openDailyBriefing?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise" /></svg> Bản tin
            </button>
            <button id="btn-more-translate" class="tool-chip" role="menuitem" onclick={() => window.openLiveTranslateModal?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe" /></svg> Dịch Live
            </button>
            <button id="btn-more-sync" class="tool-chip" role="menuitem" onclick={() => window.openCloudSyncModal?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud" /></svg> Đồng bộ
            </button>
          </div>

          <!-- HANDS-FREE VOICE STATUS BANNER -->
          <div id="hands-free-banner" class="hands-free-banner" style="display: none">
            <div class="hf-status-left">
              <span class="hf-pulse-dot"></span>
              <span id="hf-status-text">Đang lắng nghe...</span>
            </div>
            <div class="hf-status-right">
              <span id="hf-transcript-preview" class="hf-transcript"></span>
              <button
                id="btn-send-hands-free"
                class="btn primary btn-xs-hf"
                type="button"
                style="display: none"
                title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng"
              >
                Gửi ngay
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send" /></svg>
              </button>
              <button
                id="btn-stop-hands-free"
                class="btn btn-xs-hf btn-hf-stop"
                type="button"
                title="Tắt chế độ rảnh tay"
              >
                Dừng
              </button>
            </div>
          </div>

          <div
            id="offline-queue-badge"
            class="offline-queue-badge"
            style="display: none"
            title="Tin nhắn đang chờ gửi khi có mạng"
          ></div>
          <div class="input-container-box">
            <button
              id="btn-composer-more"
              class="icon-btn composer-plus-btn"
              type="button"
              onclick={() => window.toggleComposerMore?.()}
              title="Thêm công cụ"
              aria-label="Thêm công cụ soạn tin"
              aria-expanded="false"
              aria-controls="composer-more-sheet"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus" /></svg>
            </button>
            <!-- Phase 2: textarea #user-input + nút #send-button do Composer island render -->
            <div id="composer-root"></div>
            <button
              id="btn-hands-free-voice"
              class="icon-btn hands-free-mic-btn"
              type="button"
              aria-label="Trò chuyện rảnh tay"
              title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic" /></svg>
            </button>
            <button
              id="btn-live-call-open"
              class="icon-btn voice-btn"
              type="button"
              onclick={() => (window as any).startLiveVoiceCall?.()}
              title="Gọi thoại Live 2 chiều"
              aria-label="Gọi thoại Live 2 chiều"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-phone" /></svg>
            </button>
            <!-- #send-button nay do Composer island render (Phase 2) -->
          </div>
        </div>