<script lang="ts">
  import { uiStore, PANEL_LIMITS } from './store.svelte';

  // Multi-pane (Phase 2): panel phụ cạnh chat trên desktop, kéo lề để resize.
  // Tab "Ghi chú": auto-save localStorage + đưa vào composer.
  // Tab "Agent" (Phase 3): xem tool registry, chạy thử tool, xem trace.
  // Tab "Xem trước" (Wave 2A): Live Artifacts HTML/CSS/SVG/chart trong iframe
  // sandbox="allow-scripts" srcdoc (origin opaque, không chạm DOM/storage/key app).

  const NOTES_KEY = 'jarvis_side_notes';
  const ARTIFACT_KEY = 'jarvis_artifact_preview';
  let notes = $state('');
  let dragging = $state(false);
  let panel = $state<HTMLDivElement | null>(null);
  let tools = $state<{ name: string; description: string }[]>([]);
  let calcExpr = $state('(12*8+5)/2');
  let mcpCount = $state(0);
  let lastResult = $state('');
  let agentOn = $state(false);
  let artifactCode = $state('');
  let artifactPreview = $state('');
  let artifactTitle = $state('');
  let citationSource = $state<any>(null);

  const tab = $derived(uiStore.state.panelTab);
  const trace = $derived(uiStore.state.agentTrace);
  const artifactDoc = $derived(buildArtifactDocument(artifactPreview));

  // Bọc fragment HTML/CSS/SVG thành tài liệu đầy đủ; giữ nguyên tài liệu HTML hoàn chỉnh.
  function buildArtifactDocument(raw: string): string {
    const code = String(raw || '').trim();
    if (!code) return '';
    if (/^<!doctype\s+html/i.test(code) || /^<html[\s>]/i.test(code)) return code;
    const cleaned = code.replace(/^\s*<\?xml[^>]*\?>\s*/i, '');
    return (
      '<!doctype html><html><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<style>html,body{margin:0;padding:0;font-family:system-ui,-apple-system,sans-serif;}</style>' +
      '</head><body>' +
      cleaned +
      '</body></html>'
    );
  }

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

  // --- PREVIEW TAB (Wave 2A: Live Artifacts) ---
  $effect(() => {
    try {
      const saved = localStorage.getItem(ARTIFACT_KEY) || '';
      if (saved) {
        artifactCode = saved;
        artifactPreview = saved;
      }
    } catch {
      /* storage disabled */
    }
  });

  $effect(() => {
    const onArtifactOpen = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      const raw =
        typeof detail === 'string'
          ? detail
          : detail && typeof detail === 'object'
            ? detail.html || detail.code || ''
            : '';
      if (typeof raw !== 'string' || !raw.trim()) return;
      citationSource = null;
      artifactCode = raw;
      artifactPreview = raw;
      artifactTitle =
        typeof detail === 'object' && detail && detail.title ? String(detail.title) : '';
      try {
        localStorage.setItem(ARTIFACT_KEY, raw);
      } catch {
        /* storage disabled */
      }
      uiStore.setPanelTab('preview');
      uiStore.setRightPanelOpen(true);
    };
    window.addEventListener('jarvis:artifact-open', onArtifactOpen as EventListener);
    return () => window.removeEventListener('jarvis:artifact-open', onArtifactOpen as EventListener);
  });

  // Wave 2B: bấm chip trích dẫn [n] → hiện đoạn gốc/liên kết nguồn trong tab Xem trước.
  $effect(() => {
    const onCitationOpen = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (!detail || typeof detail !== 'object') return;
      citationSource = {
        index: Number(detail.index) || 1,
        kind: detail.kind === 'web' ? 'web' : 'rag',
        title: String(detail.title || 'Nguồn'),
        url: String(detail.url || ''),
        passage: String(detail.passage || ''),
        source: String(detail.source || ''),
      };
      uiStore.setPanelTab('preview');
      uiStore.setRightPanelOpen(true);
    };
    window.addEventListener('jarvis:citation-open', onCitationOpen as EventListener);
    return () => window.removeEventListener('jarvis:citation-open', onCitationOpen as EventListener);
  });

  function clearCitation() {
    citationSource = null;
  }

  function onArtifactInput(e: Event) {
    artifactCode = (e.currentTarget as HTMLTextAreaElement).value;
    try {
      if (artifactCode) localStorage.setItem(ARTIFACT_KEY, artifactCode);
      else localStorage.removeItem(ARTIFACT_KEY);
    } catch {
      /* storage disabled */
    }
  }

  function applyArtifact() {
    artifactPreview = artifactCode.trim();
    try {
      if (artifactPreview) localStorage.setItem(ARTIFACT_KEY, artifactPreview);
      else localStorage.removeItem(ARTIFACT_KEY);
    } catch {
      /* storage disabled */
    }
  }

  function clearArtifact() {
    artifactCode = '';
    artifactPreview = '';
    artifactTitle = '';
    try {
      localStorage.removeItem(ARTIFACT_KEY);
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
      <button
        class="panel-tab"
        class:active={tab === 'preview'}
        role="tab"
        aria-selected={tab === 'preview'}
        onclick={() => uiStore.setPanelTab('preview')}>👁️ Xem trước</button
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
  {:else if tab === 'preview'}
    {#if citationSource}
      <div class="citation-source-body">
        <div class="citation-source-toolbar">
          <span class="artifact-label">🔗 Nguồn [{citationSource.index}]</span>
          <div class="panel-actions">
            {#if citationSource.url}
              <a
                class="btn primary"
                href={citationSource.url}
                target="_blank"
                rel="noopener noreferrer"
                title="Mở liên kết gốc trong tab mới">🌐 Mở liên kết</a
              >
            {/if}
            <button
              class="btn"
              onclick={clearCitation}
              title="Quay lại Xem trước artifact">← Quay lại</button
            >
          </div>
        </div>
        <div class="citation-source-card">
          <div class="citation-source-title">{citationSource.title}</div>
          {#if citationSource.source}
            <div class="citation-source-meta">{citationSource.source}</div>
          {/if}
          {#if citationSource.passage}
            <pre class="citation-source-passage">{citationSource.passage}</pre>
          {:else if !citationSource.url}
            <div class="citation-source-meta">Không có nội dung đoạn gốc.</div>
          {/if}
          {#if citationSource.url}
            <a
              class="citation-source-url"
              href={citationSource.url}
              target="_blank"
              rel="noopener noreferrer">{citationSource.url}</a
            >
          {/if}
        </div>
      </div>
    {:else}
      <div class="artifact-body">
        <div class="artifact-toolbar">
          <span class="artifact-label">HTML/CSS/SVG/biểu đồ</span>
          <div class="panel-actions">
            <button
              class="btn primary artifact-apply"
              onclick={applyArtifact}
              title="Vẽ lại iframe từ nội dung bên dưới (Ctrl+Enter)"
            >▶ Xem trước</button>
            <button
              class="btn danger"
              onclick={clearArtifact}
              title="Xoá nội dung xem trước"
              aria-label="Xoá nội dung xem trước">🗑️</button>
          </div>
        </div>
        <textarea
          class="artifact-editor"
          placeholder="Dán HTML/CSS/SVG hoặc code biểu đồ tương tác vào đây, rồi bấm Xem trước…"
          aria-label="Nội dung artifact HTML/CSS/SVG"
          spellcheck="false"
          value={artifactCode}
          oninput={onArtifactInput}
          onkeydown={e => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              applyArtifact();
            }
          }}
        ></textarea>
        {#if artifactPreview}
          <div class="artifact-frame-wrap">
            <iframe
              class="artifact-frame"
              title={artifactTitle || 'Xem trước artifact'}
              sandbox="allow-scripts"
              referrerpolicy="no-referrer"
              srcdoc={artifactDoc}
            ></iframe>
          </div>
        {:else}
          <div class="artifact-hint">
            Dán code HTML/CSS/SVG (kể cả &lt;script&gt; và biểu đồ tương tác) rồi bấm
            <strong>▶ Xem trước</strong> — hoặc bấm <strong>👁️ Xem trước</strong> trên tin nhắn có khối
            code HTML/SVG. Nội dung chạy trong iframe sandbox, không truy cập được dữ liệu ứng dụng.
          </div>
        {/if}
      </div>
    {/if}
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