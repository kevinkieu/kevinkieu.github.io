# Jarvis AI — Trạng thái hiện tại (rút gọn, 2026-12-22 tối)

> Bản đầy đủ cũ: `docs/archive/summary-2026-12-16.md`. Lịch sử thay đổi: `CHANGELOG.md`. Roadmap chi
> tiết: `MODERNIZATION-PLAN.md` mục 11. Việc đang mở: `TODO.md`.

- **Là gì**: trợ lý AI cá nhân một người dùng — PWA + Android WebView, Vanilla JS ES modules +
  Svelte 5 islands (strangler), không bundler ở dev, esbuild khi build. IndexedDB
  `JavissUltimateOS_DB`, localStorage cho config/key, đồng bộ GitHub Gist 2 chiều.
- **Phiên bản**: 1.1.180 (versionCode 180), cache `jarvis-ai-pwa-v201` (`?v=201`, tự tăng mỗi lần
  build bởi `scripts/build-web.mjs`), test 457/457 (53 file), Playwright 37 E2E. Workflow APK chỉ
  build thủ công (`workflow_dispatch`), tự tăng tag release khi chạy.
- **Wave C**: god-file splitting cơ bản xong — lớn nhất `js/dynamic-providers.js` 1055, `app` 1023,
  `sync` 1018, `tts` 1016, `medication` 1008, `live` 1003, `globals` 994, `quota` 970, `chat-render`
  918, `api-keys` 914, `rag` 875, `send-pipeline` 729 dòng. Follow-up chips đã bỏ hẳn (`837595ba`).
- **Tính năng chính**: chat đa model (Gemini + gateway OpenAI-compatible, xoay key, failover),
  Gemini 4 Live giọng/video (chỉ app Android qua cầu nối WebSocket gốc OkHttp — trình duyệt bị
  Google chặn 1006, đừng gỡ lại), phiên dịch trực tiếp 2 màn hình, TTS studio, kho tri thức RAG +
  memory tiers + knowledge graph, tìm web Tavily, tủ thuốc Max Care báo thức gốc Android, agent
  loop + MCP, persona.
- **Khởi động lạnh đã nhanh**; lần vẽ lại toàn bộ sau snapshot 15 tin là cố ý bảo vệ dữ liệu — không
  "tối ưu" bỏ đi.
- **Wave C Settings**: Svelte slices 1–5 hoàn tất (điều hướng 7 danh mục, Công cụ, Chat & Live, Bộ
  nhớ & Dữ liệu, Hệ thống); commits `973804ce`, `c90e4224`, `f73c2f3b`. Còn các danh mục Settings
  khác và shell search/dialog cũ. Đã gồm sửa icon tìm kiếm sidebar. Dòng giọng miền Nam Live
  (`ad08adec`) chưa xác nhận, cần kiểm tra trên APK.
- **Roadmap**: Wave A/B đóng, Wave C đang tiến hành; P5, P7, Smart Router, Wave 4, native
  tool-calling, Pyodide, bottom nav, model filter và follow-up chips đóng vĩnh viễn, không khôi
  phục.
- **File nhạy cảm**: `js/rag.js`, `js/send-pipeline.js`, `js/sync.js`, `js/dynamic-providers.js`,
  `js/api-keys.js`. Quy tắc model/provider mới: xem `AGENTS.md`.
