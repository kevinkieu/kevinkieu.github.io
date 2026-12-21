<script lang="ts">
  import { confirmQueue, settleCurrent } from './confirm-store';

  let inputValue = $state('');
  let inputEl: HTMLInputElement | undefined = $state();
  let dialogEl: HTMLDialogElement | undefined = $state();
  let okBtnEl: HTMLButtonElement | undefined = $state();
  let openedJobId: number | null = null;

  const job = $derived($confirmQueue[0] ?? null);
  const isPrompt = $derived(job?.type === 'prompt');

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

  // Modal sống trong Top Layer bằng <dialog>.showModal() để luôn nằm trên
  // các dialog native khác (VD #knowledge-modal) thay vì bị z-index đè.
  $effect(() => {
    const currentJob = job;
    const dialog = dialogEl;
    if (!dialog) return;

    if (!currentJob) {
      openedJobId = null;
      if (dialog.open) {
        const closeModal = (window as any).__jarvisCloseModalDialog;
        if (typeof closeModal === 'function') closeModal(dialog);
        else dialog.close();
      }
      return;
    }

    if (!dialog.open) {
      const openModal = (window as any).__jarvisOpenModalDialog;
      if (typeof openModal === 'function') openModal(dialog);
      else if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    }

    if (openedJobId !== currentJob.id) {
      openedJobId = currentJob.id;
      if (currentJob.type === 'prompt') {
        inputValue = currentJob.defaultValue ?? '';
        queueMicrotask(() => {
          inputEl?.focus();
          inputEl?.select();
        });
      } else {
        queueMicrotask(() => okBtnEl?.focus());
      }
    }
  });

  $effect(() => {
    const dialog = dialogEl;
    if (!dialog || !job) return;
    (dialog as any).__jarvisCloseHandler = onCancel;
    return () => {
      if ((dialog as any).__jarvisCloseHandler === onCancel) {
        (dialog as any).__jarvisCloseHandler = null;
      }
    };
  });

  function onDialogCancel(e: Event) {
    e.preventDefault();
    onCancel();
  }

  function onDialogClick(e: MouseEvent) {
    if (e.target === dialogEl) onCancel();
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

<dialog
  bind:this={dialogEl}
  class="cm-dialog"
  aria-label={job?.message || 'Xác nhận'}
  oncancel={onDialogCancel}
  onclick={onDialogClick}
  onkeydown={onKeydown}
>
  {#if job}
    <div class="cm-box">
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
        <button bind:this={okBtnEl} type="button" class="cm-btn cm-btn-primary" onclick={onOk}>
          OK
        </button>
      </div>
    </div>
  {/if}
</dialog>

<style>
  .cm-dialog {
    position: fixed;
    inset: 0;
    margin: auto;
    width: fit-content;
    height: fit-content;
    max-width: 92vw;
    max-height: 90vh;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    overflow: visible;
    z-index: 10001;
  }
  .cm-dialog::backdrop {
    background: rgba(2, 6, 23, 0.45);
    backdrop-filter: blur(2px);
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
