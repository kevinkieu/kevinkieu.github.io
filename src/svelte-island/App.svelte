<script>
  let sqliteOn = $state(typeof window !== 'undefined' && window.useSqliteSessions?.());
  let ragItems = $state(0);

  $effect(() => {
    const t = setInterval(() => {
      sqliteOn = typeof window !== 'undefined' && window.useSqliteSessions?.();
    }, 2000);
    return () => clearInterval(t);
  });
</script>

<div class="jarvis-svelte-island" title="Jarvis Svelte island">
  <span class="dot" data-on={sqliteOn}></span>
  <span class="label">Svelte ✓</span>
  <span class="sub">{sqliteOn ? 'SQLite ON' : 'SQLite off'}</span>
</div>

<style>
  .jarvis-svelte-island {
    position: fixed;
    bottom: 12px;
    left: 12px;
    z-index: 9999;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.12);
    font-size: 11px;
    font-family: ui-sans-serif, system-ui, sans-serif;
    color: #e2e8f0;
    backdrop-filter: blur(6px);
    pointer-events: none;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #64748b;
  }
  .dot[data-on='true'] {
    background: #22c55e;
    box-shadow: 0 0 6px #22c55e;
  }
  .label {
    font-weight: 600;
  }
  .sub {
    opacity: 0.6;
  }
</style>
