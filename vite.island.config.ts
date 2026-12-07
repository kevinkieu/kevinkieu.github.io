import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Phase 2.0: build Svelte island bundle into assets/vendor/jarvis-svelte.js
export default defineConfig({
  plugins: [svelte()],
  build: {
    lib: {
      entry: 'src/svelte-island/main.ts',
      formats: ['es'],
      fileName: () => 'jarvis-svelte.js',
    },
    outDir: 'assets/vendor',
    emptyOutDir: false,
    minify: 'esbuild',
    target: 'es2020',
    rollupOptions: {
      output: {
        assetFileNames: 'jarvis-svelte.[ext]',
      },
    },
  },
});
