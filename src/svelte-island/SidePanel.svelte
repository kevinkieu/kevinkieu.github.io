<script lang="ts">
  import { uiStore, PANEL_LIMITS } from './store.svelte';

  // Multi-pane (Phase 2): panel phụ cạnh chat trên desktop, kéo lề để resize.
  // Tab "Ghi chú": auto-save localStorage + đưa vào composer.
  // Tab "Agent" (Phase 3): xem tool registry, chạy thử tool, xem trace.

  const NOTES_KEY = 'jarvis_side_notes';
  let notes = $state('');
  let dragging = $state(false);
  let panel = $state<HTMLDivElement | null>(null);
  let tools = $state<{ name: string; description: string }[]>([]);
  let calcExpr = $state('(12*8+5)/2');
  let mcpCount = $state(0);
  let lastResult = $state('');
  let agentOn = $state(false);

  const tab = $derived(uiStore.state.panelTab);
  const trace = $derived(uiStore.state.agentTrace);

  // Agent mode (Phase 3): khi bật, mọi tin nhắn chat chạy qua agent loop thật.
  $effect(() => {
    const sync = () => {
      try {
        agentOn = !!(window as any).JarvisAgentChat?.isEnabled?.();
      } catch {
        agentOn = false;
      }
    };
    sync();
    window.addEventListener('jarvis:agent-mode', sync as EventListener);
    return () => window.removeEventListener('jarvis:agent-mode', sync as EventListener);
  });

  function toggleAgentMode(e: Event) {
    const on = (e.currentTarget as HTMLInputElement).checked;
    (window as any).JarvisAgentChat?.setEnabled?.(on);
    agentOn = !!(window as any).JarvisAgentChat?.isEnabled?.();
  }

  $effect(() => {
    try {
      notes = localStorage.getItem(NOTES_KEY) || '';
    } catch {
      /* storage disabled */
    }
  });

  const words = $derived(notes.trim() ? notes.trim().split(/\s+/).length : 0);

  function onNotesInput(e: Event) {
    notes = (e.currentTarget as HTMLTextAreaElement).value;
    try {
      localStorage.setItem(NOTES_KEY, notes);
    } catch {
      /* storage disabled */
    }
  }

  function sendToComposer() {
    const text = notes.trim();
    if (!text) return;
    window.dispatchEvent(new CustomEvent('jarvis:composer-set-text', { detail: text }));
  }

  function clearNotes() {
    notes = '';
    try {
      localStorage.removeItem(NOTES_KEY);
    } catch {
      /* noop */
    }
  }

  // --- AGENT TAB (Phase 3) ---
  function refreshAgentInfo() {
    const A = (window as any).JarvisAgent;
    if (!A) {
      tools = [];
      mcpCount = 0;
      return;
    }
    try {
      tools = A.listTools?.() || [];
      mcpCount = (A.mcpServers?.() || []).length;
    } catch {
      tools = [];
      mcpCount = 0;
    }
  }

  $effect(() => {
    if (tab === 'agent') refreshAgentInfo();
  });

  async function runCalc() {
    const A = (window as any).JarvisAgent;
    if (!A) {
      lastResult = 'Agent chưa sẵn sàng (island chưa nạp xong?)';
      return;
    }
    lastResult = '…';
    const res = await A.runTool('calculate', { expression: calcExpr });
    lastResult = res.ok ? `= ${res.result.value}` : `Lỗi: ${res.error}`;
    uiStore.pushAgentTrace({
      step: `tool:calculate`,
      tool: 'calculate',
      args: { expression: calcExpr },
      result: lastResult,
      ok: !!res.ok,
    });
  }

  function clearTrace() {
    uiStore.clearAgentTrace();
  }

  // Kéo giữa lề: pointer events (chuột + cảm ứng)
  function onPointerDown(e: PointerEvent) {
    e.preventDefault();
    dragging = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: PointerEvent) {
    if (!dragging || !panel) return;
    const container = panel.parentElement;
    if (!container) return;
    uiStore.setRightPanelWidth(container.getBoundingClientRect().right - e.clientX);
  }
  function onPointerUp(e: PointerEvent) {
    dragging = false;
    (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
  }
</script>

<div class="side-panel" class:open bind:this={panel}>
  <div
    class="panel-resize-handle"
    role="separator"
    aria-orientation="vertical"
    aria-label="Kéo để đổi cỡ panel"
    title="Kéo để đổi cỡ panel (hẹp nhất {PANEL_LIMITS.min}px)"
    onpointerdown={onPointerDown}
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    class:dragging
  ></div>

  <div class="panel-head">
    <div class="panel-tabs" role="tablist">
      <button
        class="panel-tab"
        class:active={tab === 'notes'}
        role="tab"
        aria-selected={tab === 'notes'}
        onclick={() => uiStore.setPanelTab('notes')}>📝 Ghi chú</button
      >
      <button
        class="panel-tab"
        class:active={tab === 'agent'}
        role="tab"
        aria-selected={tab === 'agent'}
        onclick={() => uiStore.setPanelTab('agent')}>🤖 Agent</button
      >
    </div>
    <button class="icon-btn panel-close" title="Đóng panel" aria-label="Đóng panel" onclick={() => uiStore.setRightPanelOpen(false)}>×</button>
  </div>

  {#if tab === 'notes'}
    <textarea
      class="panel-notes"
      placeholder="Ghi chú, ý tưởng, prompt dùng lại… (tự lưu)"
      aria-label="Ghi chú nhanh"
      value={notes}
      oninput={onNotesInput}
    ></textarea>
    <div class="panel-foot">
      <span class="panel-count">{words} từ</span>
      <div class="panel-actions">
        <button class="btn" onclick={sendToComposer} title="Đưa nội dung vào ô nhập chat">↗️ Vào chat</button>
        <button class="btn danger" onclick={clearNotes} title="Xoá ghi chú" aria-label="Xoá ghi chú">🗑️</button>
      </div>
    </div>
  {:else}
    <div class="agent-body">
      <div class="agent-section">
        <label class="agent-toggle">
          <input type="checkbox" checked={agentOn} onchange={toggleAgentMode} />
          <span>Agent mode</span>
        </label>
        <div class="agent-hint">
          Bật: mọi tin nhắn chạy qua agent loop thật. Hoặc gõ <code>/agent &lt;mục tiêu&gt;</code> trong
          ô chat để chạy một lượt agent.
        </div>
      </div>
      <div class="agent-section">
        <div class="agent-label">Tool đã đăng ký ({tools.length}) · MCP server: {mcpCount}</div>
        <ul class="agent-tools">
          {#each tools as t (t.name)}
            <li><code>{t.name}</code> — {t.description}</li>
          {/each}
          {#if tools.length === 0}
            <li class="muted">Chưa tải được registry (thử mở lại panel).</li>
          {/if}
        </ul>
      </div>
      <div class="agent-section">
        <div class="agent-label">Chạy thử tool <code>calculate</code></div>
        <div class="agent-calc">
          <input
            class="panel-input"
            aria-label="Biểu thức"
            value={calcExpr}
            oninput={e => (calcExpr = (e.currentTarget as HTMLInputElement).value)}
            onkeydown={e => e.key === 'Enter' && runCalc()}
          />
          <button class="btn primary" onclick={runCalc}>Tính</button>
        </div>
        {#if lastResult}
          <div class="agent-result">{lastResult}</div>
        {/if}
      </div>
      <div class="agent-section agent-trace-section">
        <div class="agent-label">
          Trace ({trace.length})
          {#if trace.length}
            <button class="link-btn" onclick={clearTrace}>xoá</button>
          {/if}
        </div>
        <ul class="agent-trace">
          {#each trace as t, i (i)}
            <li class:err={t.ok === false}>
              <code>{t.tool || t.step}</code> → {String(t.result).slice(0, 120)}
            </li>
          {/each}
          {#if trace.length === 0}
            <li class="muted">Chưa có bước nào.</li>
          {/if}
        </ul>
      </div>
    </div>
  {/if}
</div>