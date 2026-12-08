import { mount } from 'svelte';
import Island from './Island.svelte';
import { enqueueConfirm } from './confirm-store';

export function mountJarvisIsland(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('svelte-root');
  if (!t) return null;
  return mount(Island, { target: t });
}

if (typeof window !== 'undefined') {
  // Strangler: island override vanilla confirm-modal.js (loaded earlier, acts as fallback)
  window.appConfirm = (message?: string) =>
    enqueueConfirm('confirm', String(message ?? '')).then(v => v === true);
  window.appPrompt = (message: string, defaultValue?: string) =>
    enqueueConfirm('prompt', String(message ?? ''), defaultValue).then(v =>
      typeof v === 'string' ? v : null
    );

  window.mountJarvisIsland = mountJarvisIsland;
  if (document.getElementById('svelte-root')) {
    mountJarvisIsland();
  } else {
    document.addEventListener('DOMContentLoaded', () => mountJarvisIsland());
  }
}
