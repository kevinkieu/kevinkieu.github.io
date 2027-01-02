<script lang="ts">
  import { uiStore } from './store.svelte';

  // Composer island (Phase 2): giữ NGUYÊN id (#user-input, #send-button) và
  // hành vi của bản vanilla (js/app.js) để toàn bộ module khác không đổi.
  // - draft: localStorage 'jarvis_draft'
  // - Enter: lệnh /slash -> xoá input; Ctrl/Cmd+Enter -> gửi
  // - gửi: bắn CustomEvent 'jarvis:composer-send' (send-pipeline.js lắng nghe,
  //   thay cho DOM.sendBtn.onclick kiểu imperative)

  let ta = $state<HTMLTextAreaElement | null>(null);
  let sending = $derived(uiStore.state.composerSending);

  function autosize() {
    const el = ta;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 150) + 'px';
  }

  function onInput() {
    const el = ta;
    if (!el) return;
    try {
      localStorage.setItem('jarvis_draft', el.value);
    } catch {
      /* storage disabled */
    }
    autosize();
    window.updateTokenCount?.();
  }

  function onKeydown(e: KeyboardEvent) {
    const el = ta;
    if (!el) return;
    if (e.key === 'Enter') {
      const val = el.value.trim();
      if (val.startsWith('/') && window.executeChatSlashCommand?.(val)) {
        e.preventDefault();
        el.value = '';
        el.style.height = 'auto';
        try {
          localStorage.removeItem('jarvis_draft');
        } catch {
          /* noop */
        }
        window.updateTokenCount?.();
        return;
      }
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        send();
      }
    }
  }

  function onSendClick() {
    send();
  }

  function send() {
    window.dispatchEvent(new CustomEvent('jarvis:composer-send'));
  }

  // Khởi tạo: phục hồi draft 1 lần khi mount (app.js cũ làm điều này)
  $effect(() => {
    if (!ta) return;
    try {
      ta.value = localStorage.getItem('jarvis_draft') || '';
    } catch {
      /* noop */
    }
    autosize();
    window.updateTokenCount?.();
  });

  // Vanilla/bridge có thể đưa text vào ô nhập (follow-up chips, selection toolbar...)
  $effect(() => {
    const setFromBridge = (e: Event) => {
      const text = (e as CustomEvent<string>).detail;
      if (typeof text !== 'string' || !ta) return;
      ta.value = text;
      ta.focus();
      onInput();
    };
    window.addEventListener('jarvis:composer-set-text', setFromBridge);
    return () => window.removeEventListener('jarvis:composer-set-text', setFromBridge);
  });

  // Gửi xong (hoặc abort) pipeline xoá ô nhập qua event này thay cho innerHTML trực tiếp
  $effect(() => {
    const clear = () => {
      if (!ta) return;
      ta.value = '';
      ta.style.height = 'auto';
      try {
        localStorage.removeItem('jarvis_draft');
      } catch {
        /* noop */
      }
      window.updateTokenCount?.();
    };
    window.addEventListener('jarvis:composer-clear', clear);
    return () => window.removeEventListener('jarvis:composer-clear', clear);
  });
</script>

<div class="composer-island">
  <textarea
    id="user-input"
    bind:this={ta}
    class="composer-input"
    rows="1"
    placeholder="Nhắn Jarvis… (Ctrl+Enter để gửi)"
    aria-label="Ô nhập tin nhắn"
    title="Ctrl+Enter gửi · #từ khóa# tìm web khi bật Tìm kiếm Web · Ctrl+K mở lệnh"
    oninput={onInput}
    onkeydown={onKeydown}
  ></textarea>
  <button
    id="send-button"
    type="button"
    aria-label="Gửi tin nhắn"
    class:send-danger={sending}
    onclick={onSendClick}
  >
    {#if sending}
      <span>Dừng</span>
      <svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close" /></svg>
    {:else}
      <span>Gửi</span>
      <svg class="icon icon-sm" viewBox="0 0 24 24">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    {/if}
  </button>
</div>

<style>
  .composer-island {
    display: flex;
    align-items: flex-end;
    gap: 10px;
    flex: 1;
    min-width: 0;
  }
  .composer-input {
    flex: 1;
    background: transparent;
    border: none;
    color: var(--text-main);
    font-size: 1rem;
    outline: none;
    resize: none;
    max-height: var(--input-panel-max-height);
    min-height: 42px;
    line-height: 1.5;
    padding: 8px 0;
    font-family: inherit;
  }
  #send-button {
    background: var(--primary);
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: var(--radius-full);
    font-weight: 600;
    cursor: pointer;
    height: 42px;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: background-color var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast), transform var(--transition-fast), box-shadow var(--transition-fast);
    box-shadow: 0 2px 8px var(--primary-glow);
  }
  #send-button:hover {
    background: var(--primary-hover);
  }
  #send-button:active {
    transform: scale(0.98);
  }
  #send-button.send-danger {
    background: var(--danger);
  }
</style>