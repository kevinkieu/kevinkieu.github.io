import { mount } from 'svelte';
import Island from './Island.svelte';

export function mountJarvisIsland(target?: HTMLElement | null) {
  const t = target ?? document.getElementById('svelte-root');
  if (!t) return null;
  return mount(Island, { target: t });
}

if (typeof window !== 'undefined') {
  window.mountJarvisIsland = mountJarvisIsland;
  if (document.getElementById('svelte-root')) {
    mountJarvisIsland();
  } else {
    document.addEventListener('DOMContentLoaded', () => mountJarvisIsland());
  }
}
