# Jarvis AI — Trạng thái hiện tại (rút gọn, 2026-12-16)

> Bản đầy đủ cũ: `docs/archive/summary-2026-12-16.md`. Lịch sử thay đổi: `CHANGELOG.md`. Roadmap chi
> tiết: `MODERNIZATION-PLAN.md` mục 11. Việc đang mở: `TODO.md`.

- **Là gì**: trợ lý AI cá nhân một người dùng — PWA + Android WebView, Vanilla JS ES modules +
  Svelte 5 islands (strangler), không bundler ở dev, esbuild khi build. IndexedDB
  `JavissUltimateOS_DB`, localStorage cho config/key, đồng bộ GitHub Gist 2 chiều.
- **Phiên bản**: 1.1.180 (versionCode 180), cache `jarvis-ai-pwa-v180`, test 367/42 file, Playwright
  37 E2E. CI tự tăng tag release APK.
- **Tính năng chính**: chat đa model (Gemini + gateway OpenAI-compatible, xoay key, failover),
  Gemini 4 Live giọng/video (chỉ app Android qua cầu nối WebSocket gốc OkHttp — trình duyệt bị
  Google chặn 1006, đừng gỡ lại), phiên dịch trực tiếp 2 màn hình, TTS studio, kho tri thức RAG +
  memory tiers + knowledge graph, tìm web Tavily, tủ thuốc Max Care báo thức gốc Android, agent
  loop + MCP, persona.
- **Khởi động lạnh đã nhanh**; lần vẽ lại toàn bộ sau snapshot 15 tin là cố ý bảo vệ dữ liệu — không
  "tối ưu" bỏ đi.
- **Roadmap**: hiện đại hoá đã đóng (Phase 0–3, Phase 7 slice 1+2, Waves 1–3B). Tiếp theo là cá nhân
  hóa P1–P6 (Theme Studio → Bento), P7 gác lại; trước đó Cổng 0 retest thiết bị thật.
- **File nhạy cảm**: `js/rag.js`, `js/send-pipeline.js`, `js/sync.js`, `js/dynamic-providers.js`,
  `js/api-keys.js`. Quy tắc model/provider mới: xem `AGENTS.md`.
