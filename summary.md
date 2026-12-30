# Jarvis AI — Trạng thái hiện tại (rút gọn, 2026-12-23)

> Bản đầy đủ cũ: `docs/archive/summary-2026-12-16.md`. Lịch sử thay đổi: `CHANGELOG.md`. Roadmap chi
> tiết: `MODERNIZATION-PLAN.md` mục 11. Việc đang mở: `TODO.md`.

- **Là gì**: trợ lý AI cá nhân một người dùng — PWA + Android WebView, Vanilla JS ES modules +
  Svelte 5 islands (strangler), không bundler ở dev, esbuild khi build. IndexedDB
  `JavissUltimateOS_DB`, localStorage cho config/key, đồng bộ GitHub Gist 2 chiều.
- **Toolchain Android**: Kotlin 2.5.0, AGP 8.13.2, Gradle 8.14.9, compileSdk/targetSdk 35, minSdk
  24; `MainActivity` dùng `enableEdgeToEdge` + padding insets, `OnBackPressedDispatcher`, Activity
  Result API; cầu nối native WebSocket `JarvisNativeWs` giữ nguyên hành vi. Workflow `build-apk.yml`
  dùng `android/gradlew` (wrapper đã commit, Gradle 8.14.9) thay vì gọi `gradle` hệ thống của runner
  (bản cũ < 8.13 fail với AGP 8.13.2); cache Gradle bằng `actions/cache@v4` chỉ cho
  `~/.gradle/caches/modules-2` + `~/.gradle/wrapper/dists` (thay `setup-gradle@v6` gây 429 stack
  `ProducerGuard`), key theo file build Android; `android/gradle.properties` retry 6 lần/backoff
  1500ms; cache npm bằng `actions/setup-node@v4` (`cache: 'npm'`).
- **Tạo ảnh**: SenseNova U1.6 Lite (`js/image-gen.js` lazy + `css/image-gen.css`, lệnh `/image`, nút
  🎨 Tạo ảnh, tỷ lệ 1:1/9:16/16:9 (+ 2K 2048²/1536×2720/2720×1536), ảnh tham chiếu upload nhiều ảnh
  qua `/images/edits` (`images:[{image_url}]`), `watermark:false`, lưu ảnh + thumbnail tham chiếu
  trong `his[].image`, key `jarvis_sensenova_keys_1..3` đồng bộ Gist/backup JVENC_).
- **Phiên bản**: 1.1.180 (versionCode 180), cache `jarvis-ai-pwa-v222` (`?v=222`, tự tăng mỗi lần
  build bởi `scripts/build-web.mjs`), test 520 (57 file), Playwright 68 E2E (66 pass, 2 lỗi có sẵn ở
  HEAD; spec mới `e2e/briefing-modal-svelte.spec.js` chưa chạy trong shell allowlist). Workflow APK
  chỉ build thủ công (`workflow_dispatch`), tự tăng tag release khi chạy.
- **Typecheck/Svelte**: `svelte-check` `^4.8.2`; `npm run typecheck` chạy `tsc --noEmit` (JS) +
  `typecheck:app` (TS strict) + `typecheck:svelte` (`svelte-check --tsconfig ./tsconfig.app.json`);
  kết quả 0 lỗi, 0 cảnh báo a11y (20 cảnh báo cũ đã sửa sạch ở `SettingsModelApiKeyPage.svelte`,
  `MedicationModal.svelte`, `SyncModal.svelte`, `Sidebar.svelte`, không suppress); CI web-checks
  chạy `npm run typecheck` (JS + TS + Svelte).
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
- **Sửa treo splash Android (2026-12-23)**: rAF hide splash có fallback `setTimeout(100ms)`
  idempotent trong `js/app-search-bootstrap-controller.js`; resolve `window.loadSess` lazy;
  regression test `e2e/boot-failsafe.spec.js`.
- **Sửa treo splash khi resume (2026-12-24)**: `MainActivity` thêm `onPause`/`onResume`/`onRestart`
  gọi `WebView.onPause/onResume/pauseTimers/resumeTimers`, khôi phục insets edge-to-edge và ẩn
  splash; JS `__hideSplashOnResume` + listener `visibilitychange`; regression test
  `e2e/boot-failsafe.spec.js`.
- **Hard failsafe splash 3s (2026-12-25)**: web ẩn splash qua nhiều timer độc lập + failsafe inline
  3s; native `onRenderProcessGone` reload + `scheduleSplashHideFailsafe()` ép ẩn splash ≤3s (cold
  start/resume); regression tests boot-failsafe 9/9.
- **Boot/render stall fix (2026-12-26)**: IndexedDB hang timeout 4s trong `js/database.js`
  (`initDB`/`getAllFromDB`), `loadSess()` fallback tạo phiên mới, watchdog 5s hiện overlay lỗi + nút
  "Tải lại" trong `index.html`. Regression `e2e/boot-ui-render.spec.js` (3 test) pass.
- **Watchdog hiển thị thật (2026-12-27)**: APK v1.1.345 vẫn màn hình trống, overlay chẩn đoán 8s
  không hiện vì watchdog 5s + diagnostics chỉ kiểm tra `#session-select`/`#chat-container` tồn tại.
  Nay cả hai kiểm tra hiển thị thật (không `hidden`, display/visibility/opacity không ẩn, kích
  thước > 0), thử ép hiện nếu bị ẩn/cao 0, không được mới hiện overlay chẩn đoán/nút tải lại. Chờ
  test APK trên điện thoại (nhánh `fix/man-hinh-trong`, chưa gộp main).
- **Wave C Svelte**: Settings slices 1–11, `RagKnowledgeModal`, `TtsStudioModal` và
  `MedicationModal` đã migrate; medication giữ hai native dialog sibling, hai Svelte root, ID
  legacy, bridge `js/medication.js` và wrapper flex/min-height/`align-items: center` để dialog không
  cắt nội dung hoặc lệch giữa trên mobile/desktop. Settings gồm `SettingsNav`, bảy trang danh mục,
  shell dialog/ search `SettingsShell`; giữ ID legacy, bridges, nested MCP dialog và search jump.
  Dòng giọng miền Nam Live (`ad08adec`) chưa xác nhận, cần kiểm tra trên APK. Slice 10 thêm shell
  Kho tri thức RAG (`RagKnowledgeModal.svelte`), giữ bốn pane, nested dialogs và bridge RAG vanilla.
  TTS Studio shell (`TtsStudioModal.svelte`) giữ native dialog, mobile tabs, nested confirm và
  bridge `js/tts.js`. Sync modal shell (`SyncModal.svelte`) giữ native dialog `#cloud-sync-modal`,
  ID/class legacy, bridge `js/sync-cloud-modal.js`/`js/sync.js`/`js/sync-gist-push.js`/
  `js/sync-cloud-restore.js`, nested `appConfirm`; root `#sync-modal-svelte-root` flex column /
  `min-height:0` giữ scroll và geometry desktop/mobile. Translate modal shell
  (`TranslateModal.svelte`) giữ native dialog `#live-translate-modal`, hai nửa xoay/chiều, chọn ngôn
  ngữ/model, micro/meter và bridge `js/translate.js`; root `#translate-svelte-root` flex
  column/`min-height:0` giữ geometry desktop/mobile, nested `appConfirm`. Briefing modal shell
  (`BriefingModal.svelte`, slice 16) giữ native dialog `#daily-briefing-modal`, ID/class legacy,
  bridge `js/briefing.js` (đã sửa `#btn-discuss-briefing` gọi
  `window.__jarvisCloseModalDialog?.(modal)`), nested `appPrompt`; root
  `#briefing-modal-svelte-root` flex column/`min-height:0` giữ geometry desktop/mobile (đã thêm spec
  `e2e/briefing-modal-svelte.spec.js`, chưa chạy Playwright trong shell allowlist).
- **Tests**: 510 unit test / 56 file; Playwright 68 E2E (66 pass, 2 lỗi có sẵn ở HEAD). (66 pass; 2
  lỗi có sẵn ở HEAD: smoke delete-session `appNewSess is not defined`, baseline visual
  `chat-mobile.png`; Sync Modal 2/2 và Translate Modal 2/2 pass).
- **Nhắc thuốc đa chu kỳ 2026-12-30**: form Max Care hỗ trợ `once` (tự tắt sau khi reo), `daily`
  (mặc định/cũ), `interval` mỗi N ngày + ngày bắt đầu, `weekdays` T2–CN; logic thuần
  `js/medication-recurrence.js` + mirror Kotlin trong `MedicationAlarmReceiver`/`MainActivity` cho
  đặt alarm, reo và reschedule sau boot; danh sách Tủ thuốc hiện tóm tắt lịch tiếng Việt.
- **Sidebar 2026-12-30**: bỏ bảng chọn màu nhãn (`js/color-tags.js` đã xoá, dữ liệu `session.color`
  cũ vẫn giữ), nút Kho tri thức thành nút tròn thứ 4 cạnh Gist/Thuốc/Cài đặt ở cuối sidebar.
- **Roadmap**: Wave A/B đóng, Wave C đang tiến hành; P5, P7, Smart Router, Wave 4, native
  tool-calling, Pyodide, bottom nav, model filter và follow-up chips đóng vĩnh viễn, không khôi
  phục.
- **File nhạy cảm**: `js/rag.js`, `js/send-pipeline.js`, `js/sync.js`, `js/dynamic-providers.js`,
  `js/api-keys.js`. Quy tắc model/provider mới: xem `AGENTS.md`.
