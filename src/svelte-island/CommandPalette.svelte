<script lang="ts">
  import { COMMANDS, filterCommands } from './commands';

  let open = $state(false);
  let query = $state('');
  let selected = $state(0);
  let inputEl: HTMLInputElement | undefined = $state();

  const results = $derived(filterCommands(query));

  function openPalette() {
    open = true;
    query = '';
    selected = 0;
    queueMicrotask(() => inputEl?.focus());
  }

  function closePalette() {
    open = false;
  }

  function runCommand(i: number) {
    const cmd = results[i];
    if (!cmd) return;
    closePalette();
    try {
      cmd.run();
    } catch (e) {
      console.warn('[CommandPalette] command failed:', e);
    }
  }

  function onWindowKey(e: KeyboardEvent) {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === 'k' || e.key === 'K')) {
      e.preventDefault();
      open ? closePalette() : openPalette();
      return;
    }
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      selected = (selected + 1) % Math.max(results.length, 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selected = (selected - 1 + Math.max(results.length, 1)) % Math.max(results.length, 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(selected);
    }
  }

  $effect(() => {
    window.addEventListener('keydown', onWindowKey);
    return () => window.removeEventListener('keydown', onWindowKey);
  });
</script>

{#if open}
  <div class="cp-overlay" role="dialog" aria-modal="true" aria-label="Command palette">
    <button class="cp-backdrop" aria-label="Đóng" onclick={closePalette}></button>
    <div class="cp-panel">
      <input
        bind:this={inputEl}
        bind:value={query}
        oninput={() => (selected = 0)}
        class="cp-input"
        placeholder="Gõ lệnh hoặc tìm hành động…"
        autocomplete="off"
        spellcheck="false"
      />
      <ul class="cp-list" role="listbox">
        {#each results as cmd, i (cmd.id)}
          <li>
            <button
              class="cp-item"
              class:active={i === selected}
              role="option"
              aria-selected={i === selected}
              onmouseenter={() => (selected = i)}
              onclick={() => runCommand(i)}
            >
              <span class="cp-title">{cmd.title}</span>
              {#if cmd.keywords}<span class="cp-hint">{cmd.keywords}</span>{/if}
            </button>
          </li>
        {:else}
          <li class="cp-empty">Không có lệnh phù hợp</li>
        {/each}
      </ul>
      <div class="cp-footer">↑↓ chọn · Enter chạy · Esc đóng</div>
    </div>
  </div>
{/if}

<style>
  .cp-overlay {
    position: fixed;
    inset: 0;
    z-index: 10000;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: 12vh;
  }
  .cp-backdrop {
    position: absolute;
    inset: 0;
    border: none;
    background: rgba(2, 6, 23, 0.6);
    backdrop-filter: blur(2px);
    cursor: default;
  }
  .cp-panel {
    position: relative;
    width: min(560px, 92vw);
    max-height: 60vh;
    display: flex;
    flex-direction: column;
    background: rgba(15, 23, 42, 0.97);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 14px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    overflow: hidden;
  }
  .cp-input {
    padding: 14px 16px;
    background: transparent;
    border: none;
    outline: none;
    color: #e2e8f0;
    font-size: 1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
  .cp-list {
    overflow-y: auto;
    margin: 0;
    padding: 6px;
    list-style: none;
  }
  .cp-item {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 12px;
    border: none;
    background: transparent;
    color: #cbd5e1;
    border-radius: 8px;
    cursor: pointer;
    text-align: left;
    font-size: 0.92rem;
  }
  .cp-item.active,
  .cp-item:hover {
    background: rgba(59, 130, 246, 0.18);
    color: #f1f5f9;
  }
  .cp-hint {
    font-size: 0.72rem;
    color: #64748b;
    white-space: nowrap;
  }
  .cp-empty {
    padding: 18px;
    text-align: center;
    color: #64748b;
  }
  .cp-footer {
    padding: 8px 14px;
    font-size: 0.7rem;
    color: #64748b;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }
</style>
