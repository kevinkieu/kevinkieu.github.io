import { defineConfig } from 'vite';

// Phase 0 — Vite dev server (strangler fig, không thay thế build:web).
// Mục tiêu: HMR cho module ESM, serve static cho classic script & asset hiện có.
// Production build vẫn dùng scripts/build-web.mjs (esbuild) cho đến Phase 1+.
export default defineConfig({
  root: '.',
  publicDir: false,
  server: {
    port: 5173,
    strictPort: false,
    open: false,
    // CORS proxy cho NVIDIA (tuỳ chọn, chỉ dev). Bật khi cần test NVIDIA từ localhost.
    proxy: {
      '/nvidia-proxy': {
        target: 'https://integrate.api.nvidia.com',
        changeOrigin: true,
        rewrite: p => p.replace(/^\/nvidia-proxy/, ''),
      },
    },
  },
  // Tránh Vite cố bundle toàn bộ classic script (globals.js khai báo let toàn cục).
  // Chỉ transform module ESM; classic script được serve nguyên.
  optimizeDeps: {
    // Pre-bundle các lib nặng nếu import qua ESM; app hiện nạp qua CDN/script tag.
    include: [],
  },
  build: {
    outDir: 'dist-vite',
    emptyOutDir: true,
    // Không dùng cho production hiện tại; giữ để thử nghiệm.
    rollupOptions: {
      input: 'index.html',
    },
  },
});
