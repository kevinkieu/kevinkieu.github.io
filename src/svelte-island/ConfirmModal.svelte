<script lang="ts">
  import { confirmQueue, settleCurrent } from './confirm-store';

  let inputValue = $state('');
  let inputEl: HTMLInputElement | undefined = $state();

  const job = $derived($confirmQueue[0] ?? null);
  const isPrompt = $derived(job?.type === 'prompt');

  $effect(() => {
    if (job && job.type === 'prompt') {
      inputValue = job.defaultValue ?? '';
      queueMicrotask(() => {
        inputEl?.focus();
        inputEl?.select();
      });
    }
  });

  function settle(value: boolean | string | null) {
    settleCurrent(value);
    inputValue = '';
  }

  function onOk() {
    if (!job) return;
    settle(isPrompt ? inputValue : true);
  }

  function onCancel() {
    if (!job) return;
    settle(isPrompt ? null : false);
  }

  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault();
      onOk();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onCancel();
    }
  }
</script>

{#if job}
  <div class="cm-overlay" role="dialog" aria-modal="true" aria-label={job.message}>
    <button class="cm-backdrop" aria-label="Đóng" onclick={onCancel}></button>
    <div class="cm-box" onkeydown={onKeydown} role="document" tabindex="-1">
      <div class="cm-msg">{job.message}</div>
      {#if isPrompt}
        <input
          bind:this={inputEl}
          bind:value={inputValue}
          type="text"
          class="cm-input"
          autocomplete="off"
          spellcheck="false"
        />
      {/if}
      <div class="cm-actions">
        <button type="button" class="cm-btn cm-btn-secondary" onclick={onCancel}>Hủy</button>
        <button type="button" class="cm-btn cm-btn-primary" onclick={onOk}>OK</button>
      </div>
    </div>
  </div>
{/if}

<style>
  .cm-overlay {
    position: fixed;
    inset: 0;
    z-index: 10001;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 16px;
  }
  .cm-backdrop {
    position: absolute;
    inset: 0;
    border: none;
    background: rgba(2, 6, 23, 0.45);
    backdrop-filter: blur(2px);
    cursor: default;
  }
  .cm-box {
    position: relative;
    width: 420px;
    max-width: 92vw;
    background: #0f172a;
    color: #e2e8f0;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 14px;
    padding: 18px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    outline: none;
  }
  .cm-msg {
    white-space: pre-wrap;
    line-height: 1.5;
    margin-bottom: 14px;
    font-size: 0.92rem;
  }
  .cm-input {
    width: 100%;
    padding: 8px 10px;
    margin-bottom: 12px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(255, 255, 255, 0.06);
    color: #e2e8f0;
    font-size: 0.9rem;
    outline: none;
  }
  .cm-input:focus {
    border-color: #3b82f6;
  }
  .cm-actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
  }
  .cm-btn {
    padding: 8px 16px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: transparent;
    color: #e2e8f0;
    cursor: pointer;
    font-size: 0.88rem;
  }
  .cm-btn-primary {
    background: #2563eb;
    border-color: #2563eb;
    color: #fff;
  }
  .cm-btn-primary:hover {
    background: #1d4ed8;
  }
  .cm-btn-secondary:hover {
    background: rgba(255, 255, 255, 0.06);
  }
</style>
