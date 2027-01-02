# Roadmap cải tiến kỹ thuật 2026 — Jarvis AI

> Cập nhật 2027-01-01 từ trạng thái dự án; kế hoạch gốc lập 2026-12-18 từ đánh giá độc lập của
> Gemini Web (đọc qua MCP Jarvis-Mint), Tony kiểm chứng từng điểm. Đây là kế hoạch chuẩn bị, chưa
> cam kết làm. Nguyên tắc: việc rẻ ít rủi ro trước, lỗi thật sửa trước nợ dài hạn, không đề xuất lại
> thứ sếp đã đóng (P5, P7, native tool-calling, Smart Router).

## Kiểm chứng 3 điểm nghi lỗi thật (Tony, 18/12)

1. **Passphrase cạnh dữ liệu mã hóa — ĐÚNG nhưng chưa kích hoạt.** `js/crypto/key-storage.js` lưu
   `jarvis_keystore_passphrase` vào localStorage; mặc định không có passphrase thì passthrough
   plain. Nếu sau này bật mã hóa at-rest mà giữ nguyên cách này thì vô tác dụng. Việc cần làm khi
   bật: passphrase chỉ giữ trong bộ nhớ phiên hoặc Android Keystore, không lưu cạnh.
2. **VectorIndex.remove lệch chỉ số — LỖI THẬT.** `js/rag/vector-index.js:147` lọc `this.ids` nhưng
   đồ thị HNSW vẫn giữ chỉ số cũ; `search()` map neighbor idx qua `this.ids[idx]` nên sau khi xóa,
   kết quả trả về sai id. Cần tombstone + rebuild, hoặc giữ nguyên mảng và đánh dấu đã xóa.
3. **SQL nối chuỗi — ĐÚNG nhưng rủi ro thấp.** `js/storage/migration-importer.js` nối chuỗi có hàm
   `esc()` thoát ký tự, chỉ chạy lúc nhập dữ liệu một lần, dữ liệu của chính người dùng. Nên chuyển
   sang bind parameter khi đụng vào, không khẩn.

## Sóng A — Rẻ, ít rủi ro (làm trước)

- ~~Bỏ `.map`, `.d.ts`, thư mục `test/` của thư viện khỏi dist/APK (build-web copy nguyên
  assets/).~~ **XONG 2026-12-18** (build-web + sync-web-assets cùng lọc; dist −1,35 MB).
- ~~Service Worker: bỏ `setInterval` 24h (không bao giờ chạy đúng), dọn cache theo sự kiện
  activate/fetch.~~ **XONG 2026-12-18** (`maybeCleanupOldCaches` theo cơ hội ở fetch + activate).
- ~~`fake-indexeddb` chuyển sang devDependencies.~~ **XONG 2026-12-18** (kèm package-lock).
- ~~Sửa VectorIndex.remove (tombstone + rebuild) kèm test hồi quy.~~ **XONG 2026-12-18**
  (tombstone + lọc trong search, meta persist `deleted`, 7 test hồi quy).

## Sóng B — Bảo mật nền

- ~~Gỡ dần `onclick=` inline~~ **XONG slice 1 2026-12-18** (62 handler trong `index.html`,
  `partials/`, `js/` → `data-action` + delegation; grep = 0).
- Modal thủ công → native `<dialog>` + `showModal()` **Wave B đang làm 2026-12-19**: đã migrate
  Settings, Quản lý Nhân vật, Sửa Nhân vật, Kho tri thức/RAG (`#knowledge-modal`,
  `#rag-details-modal`) và Đồng bộ Cloud (`#cloud-sync-modal`) cùng một stack; ESC/×/backdrop chỉ
  đóng dialog trên cùng, trả focus, bố cục mobile toàn màn hình, fallback WebView khi thiếu
  `showModal()`. Playwright mobile 390×844 bao phủ stacking, responsive sau mỗi lần đóng và ảnh chụp
  bằng chứng. Đã migrate thêm: `#file-library-modal`, `#prompt-library-modal`, `#search-modal` (Wave
  B group 3), `#bulk-edit-modal`, `#camera-modal`, `#share-target-modal` (Wave B group 5), và nhóm
  cuối `#live-call-modal`, `#live-translate-modal`, `#max-form-modal`, `#max-medication-modal`,
  `#tts-studio-modal` (Wave B group 6). **Wave B dialog migration hoàn tất 2026-12-19 — không còn
  modal thủ công nào.**
- ~~DOMPurify thay sanitizer tự viết~~ **XONG slice 3 2026-12-19**: DOMPurify local, lazy-load qua
  module-loader, allowlist tường minh và regression tests XSS.
- Nếu bật mã hóa at-rest: passphrase không lưu localStorage, PBKDF2 nâng vòng lặp.

## Sóng C — Hiện đại hóa dần

- ~~MCP client lên Streamable HTTP (header Accept, Mcp-Session-Id, SSE).~~ **XONG slice 2
  2026-12-19**: `js/mcp-client.js` nhận `Accept: application/json, text/event-stream`, bắt/echo
  `Mcp-Session-Id`, parse SSE `data:` lines, fallback 406/plain JSON, giữ backward compatibility.
  Unit tests session ID + SSE.
- CSS: `@layer` ✅ (2026-12-19, slice 1: base/components/theme), `color-mix()` ✅ (2026-12-19, slice
  1: secondary decls cho token glow/shadow/gradient), `@container` — bỏ qua: không component nào
  switch layout theo container width (mọi rule width-based là `@media` viewport, `.theme-pack-grid`
  đã auto-fill minmax tự thích ứng).
- Android: Kotlin 2.x, Gradle/AGP mới, OnBackPressedDispatcher, Activity Result API, edge-to-edge.
  Chỉ làm khi có nhu cầu thật, tránh phá cầu nối Live.
- Tiếp tục Svelte island cho modal lớn khi sửa tới đâu tách tới đó (strangler), không viết lại toàn
  bộ. **God-file splitting cơ bản xong 2026-12-22** (Wave C): file lớn nhất `js/medication.js` 1156,
  `image-gen` 1154, `api-keys` 1143, `dynamic-providers` 1055, `sync` 1034, `app` 1019, `tts` 1016,
  `live` 1003, `globals` 1001, `quota` 1001, `chat-render` 975, `rag` 875, `send-pipeline` 730 dòng
  (số hiện tại 2027-01-01). Tests 536/536 (57 file), Playwright full E2E 80 tests / 41 file (73
  pass, 7 fail môi trường boot/visual/wave-b).
- Đã bỏ hẳn follow-up chips (2026-12-22, xoá `js/follow-up-chips.js`); `scripts/build-web.mjs` tự
  tăng cache version (`?v=` + `CACHE_NAME`) mỗi lần build; workflow APK chỉ build thủ công
  (`workflow_dispatch`), không tự chạy khi push.
- Wave C Settings Svelte slices 1–9 đã xong: `SettingsNav` (nav 7 danh mục), Tools, ChatLive,
  MemoryData, System, PersonaVoice (`SettingsPersonaVoicePage`) và Appearance
  (`SettingsAppearancePage`), Model & API Key (`SettingsModelApiKeyPage`, giữ bridge legacy).
  Commits slices 1–5 tham chiếu `973804ce`, `c90e4224`, `f73c2f3b`; sửa icon tìm kiếm sidebar nằm
  trong `973804ce`. Slice 9 chuyển shell dialog/search sang `SettingsShell`, giữ ID/bridge và search
  jump.
- Dòng giọng miền Nam Live (`ad08adec`): accent chưa xác nhận, cần kiểm tra trên APK.
- Slice 10 Wave C: shell `#knowledge-modal` (header, bốn tab, vùng chứa pane) chuyển sang
  `RagKnowledgeModal.svelte`; bốn pane, ID/class legacy, nested dialogs và listener RAG vanilla được
  giữ nguyên. Playwright mobile kiểm tra mount/tab/pane/overflow; không đổi API dữ liệu.
- Slices 12–16 Wave C: shell `TtsStudioModal`, `MedicationModal` (2 dialog sibling), `SyncModal`,
  `TranslateModal` và `BriefingModal` (`#daily-briefing-modal`, sửa `#btn-discuss-briefing` dùng
  `window.__jarvisCloseModalDialog?.(modal)`) đã chuyển sang Svelte; giữ nguyên ID/class legacy,
  native dialogs, nested `appConfirm`/`appPrompt`, bridge vanilla và wrapper
  `flex-direction:column; flex:1; min-width:0; min-height:0; width:100%`.

## Kế hoạch tiếp theo — A (Độ tin cậy) trước, B (UX) sau

> Lập 2027-01-02. Làm trọn A trước khi sang B; mỗi lát phải có test/kiểm chứng và CHANGELOG.

### Plan A — Độ tin cậy (làm trước)

- **A1. Sửa selector E2E `e2e/wave-b-dialog-modals.spec.js`** cho BriefingModal sau khi bọc Svelte:
  nút × dùng `#daily-briefing-modal #btn-close-briefing` (header nằm trong wrapper
  `#briefing-modal-svelte-root`, không còn là con trực tiếp của dialog). Chạy lại spec pass.
- **A2. Ổn định E2E môi trường**: rà 7 test fail còn lại (boot/visual/wave-b), tách rõ lỗi sản phẩm
  và flaky môi trường; cô lập từng test, chốt danh sách pass/fail thật.
- **A3. Rà test hồi quy cho các bridge Svelte**: modal shell giữ ID/class legacy, nested dialog,
  ESC/×/backdrop đóng đúng dialog trên cùng; thêm kiểm tra khi thiếu `showModal()`.
- **A4. Kiểm chứng đồng bộ asset**: `npm run sync-assets` + `check-assets` + `check-models` sau mỗi
  lát sửa `partials/`/`src/`, tránh lệch bản web và Android.

### Plan B — UX (làm sau khi A xong)

- **B1. Rà sidebar mobile**: hàng phiên, footer 1 hàng, nút tròn neutral, drawer không trượt; kiểm
  tra trên APK thật (touch/long-press/contextmenu).
- **B2. Rà modal mobile 390×844**: chiều cao, cuộn, safe-area, nút đóng dễ chạm; thống nhất header.
- **B3. Chữ hiển thị**: accent giọng miền Nam Live trên APK, nhãn/toast/empty state nhất quán, không
  cắt chữ trên mobile.
- **B4. Hiệu năng cảm nhận**: fast-boot snapshot (giữ double render có chủ đích), skeleton, giảm
  giật sidebar/drawer trên WebView.

## Không làm

- Native tool-calling, Smart Model Router, P5, P7, Wave 4, Pyodide, bottom nav, model filter,
  follow-up chips: đóng vĩnh viễn, không khôi phục.
- Nâng target es2018: giữ để chạy WebView cũ, chỉ xét khi bỏ hỗ trợ máy cũ.
- Thống nhất build Vite toàn bộ: chỉ khi build-web tự chế gây lỗi thật lặp lại.
