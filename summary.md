# Jarvis AI — Trạng thái hiện tại (rút gọn, 2026-12-22 chiều)

> Bản đầy đủ cũ: `docs/archive/summary-2026-12-16.md`. Lịch sử thay đổi: `CHANGELOG.md`. Roadmap chi
> tiết: `MODERNIZATION-PLAN.md` mục 11. Việc đang mở: `TODO.md`.

- **Là gì**: trợ lý AI cá nhân một người dùng — PWA + Android WebView, Vanilla JS ES modules +
  Svelte 5 islands (strangler), không bundler ở dev, esbuild khi build. IndexedDB
  `JavissUltimateOS_DB`, localStorage cho config/key, đồng bộ GitHub Gist 2 chiều.
- **Phiên bản**: 1.1.180 (versionCode 180), cache `jarvis-ai-pwa-v197` (tự tăng mỗi lần build), test
  457/457 (53 file), Playwright 37 E2E. Workflow APK chỉ build thủ công (`workflow_dispatch`), tự
  tăng tag release khi chạy.
- **Wave C**: god-file splitting cơ bản xong — lớn nhất `js/dynamic-providers.js` 1055, `app` 1023,
  `sync` 1018, `tts` 1016, `medication` 1008, `live` 1001, `globals` 994, `quota` 970, `chat-render`
  918, `api-keys` 914, `rag` 877, `send-pipeline` 729 dòng. Follow-up chips đã bỏ hẳn.
- **Tính năng chính**: chat đa model (Gemini + gateway OpenAI-compatible, xoay key, failover),
  Gemini 4 Live giọng/video (chỉ app Android qua cầu nối WebSocket gốc OkHttp — trình duyệt bị
  Google chặn 1006, đừng gỡ lại), phiên dịch trực tiếp 2 màn hình, TTS studio, kho tri thức RAG +
  memory tiers + knowledge graph, tìm web Tavily, tủ thuốc Max Care báo thức gốc Android, agent
  loop + MCP, persona.
- **Khởi động lạnh đã nhanh**; lần vẽ lại toàn bộ sau snapshot 15 tin là cố ý bảo vệ dữ liệu — không
  "tối ưu" bỏ đi.
- **Roadmap**: hiện đại hoá đã đóng (Phase 0–3, Phase 7 slice 1+2, Waves 1–3B); cá nhân hóa P1–P6
  hoàn tất, P7 đóng hẳn; còn lại Cổng 0 retest thiết bị thật và các mục tuỳ chọn.
- **File nhạy cảm**: `js/rag.js`, `js/send-pipeline.js`, `js/sync.js`, `js/dynamic-providers.js`,
  `js/api-keys.js`. Quy tắc model/provider mới: xem `AGENTS.md`.
