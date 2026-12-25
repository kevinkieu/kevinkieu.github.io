# Project Rules & Context

## Read context files first (tiered — do NOT read everything)

Token budget matters: reading all 7 context files costs ~130k tokens. Read in tiers.

**Tier 1 — always read (small):**

1. `AGENTS.md` (this file) — rules and mandatory conventions.
2. `TODO.md` — open work + roadmap checklist (slim; done history lives in archive).
3. `CHANGELOG.md` — only the first 3 entries (newest on top).

**Tier 2 — read only when the task touches it:**

- `summary.md` — one-page current state (architecture, version, sensitive files).
- `MODERNIZATION-PLAN.md` — read section 11 (personalization roadmap P1–P7) for roadmap work;
  earlier sections are closed phase history, read only the phase you need.
- `boicanhduan.json` — machine-readable file/module map; read when you need to locate code.
- `README.md` — user-facing overview; agents normally skip it.

**Archive — never read by default** (`docs/archive/`): full TODO/summary up to 2026-12-16 and
CHANGELOG entries before 2026-12-14. Open only to answer a specific history question.

After finishing work, update the relevant context files (CHANGELOG.md newest on top, TODO.md open
items only — delete finished lines instead of marking them, MODERNIZATION-PLAN.md roadmap ticks,
boicanhduan.json if files were added or removed) so the next session starts accurate.

## Tech Stack

- Frontend: HTML/CSS/Vanilla JS (ES Modules) + Svelte 5 islands cho một phần UI/state
- Target device: Mobile Android & Desktop browser
- Android native (2026-12-23): Kotlin 2.5.0, AGP 8.13.2, Gradle 8.14.9, compileSdk/targetSdk 35,
  minSdk 24; edge-to-edge qua `enableEdgeToEdge` + padding window insets; Back qua
  `OnBackPressedDispatcher`; xin quyền/chọn tệp qua Activity Result API. Cầu nối native WebSocket
  OkHttp `JarvisNativeWs` cho Live là phần nhạy cảm — không đổi hành vi khi nâng toolchain/UI
  native.

## Coding & Execution Rules

- Always inspect existing files before editing; never rewrite an entire file if a targeted edit
  works.
- Keep code modular, clean, and avoid adding unnecessary external libraries.
- Batch related file edits together to minimize tool call rounds.

## Communication

- Think and reason in English, but write all explanations and final summaries in clear, natural
  Vietnamese.
- Never output Chinese characters.

## Adding a model or a provider/platform (mandatory)

These two rules apply to EVERY new model or platform/provider added to Jarvis, without the user
having to ask again.

### 1. New models must accept images

- Images are always attached for every model on every send path: Gemini
  `generateContentStream`/Interactions use `inlineData` / part `type: 'image'`, the
  OpenAI-compatible gateway (OpenRouter/NVIDIA/Cohere) and Experiential Labs use `image_url`.
- `inputModalities` in `COMPAT_MODEL_OPTS` only filters video/audio. NEVER use it (or any other
  static flag) to drop images before sending.
- If the provider/platform rejects the image, show the toast
  `<tên model> does not process images (không xử lý ảnh)` and automatically retry that same turn
  without images, so the user still gets an answer. Reuse the helpers in `js/app.js`:
  `modelLabelOf()`, `isImageRejection()`, `notifyImagesUnsupported()` — keep the same wording and
  the retry-without-image behavior when adding a new send branch.

### 2. New provider API keys must be encrypted and synced to Gist Cloud

- Every provider's keys must behave exactly like the Google keys: obfuscated (`JVENC_`) in Gist
  Cloud and in the backup JSON, restored on another device.
- Storage keys: `jarvis_<provider>_api_1..N` + `jarvis_<provider>_api_name_1..N` and the usage
  counter `jarvis_<provider>_usage`.
- Touch all of these in the same change:
  - `js/api-keys.js`: key pool, slot selects/menus, `cfgMap` (and UI fields in `index.html`).
  - `js/sync.js`: get/set lists, Smart Sync merge, `isLocalAhead`/usage comparison, packaging in
    both push flows, restore in the "Ghi đè Máy" flow.
  - `js/export.js`: keys + names + usage in the backup JSON (the obfuscation check must match
    `_api_` names too).
  - `js/key-config-sync.js`: `externalConfigs` so the keys are obfuscated/synced.
  - `js/quota.js`: per-key usage counter and badge.
- Never store a provider key in plain text on Gist/backup, and never leave a provider out of one of
  those files (that is the bug this rule exists to prevent).

### Checklist when adding a model or provider

- Model: `index.html` optgroup/option → `js/model-registry.js` (`COMPAT_PROVIDERS`,
  `COMPAT_MODEL_OPTS`, `EXPLABS_MODELS`) → `npm run check-models`.
- Provider: `index.html` key fieldset + optgroup → `js/api-keys.js` → `js/app.js` (key
  selection/rotation) → `js/quota.js` → `js/sync.js` → `js/export.js` → `js/key-config-sync.js` →
  `js/model-registry.js`.
- Finish with `node --check` on touched JS, `npm run check-models`, `npm run sync-assets`,
  `npm run check-assets`, and update `CHANGELOG.md` + `boicanhduan.json`.

## Durable lessons / rules (chốt 2026-12-13)

### Live WebSocket / native bridge

- **Live chỉ chạy trong app Android.** Google chặn bắt tay WebSocket Live từ trình duyệt/WebView
  (đóng 1006) với cả raw API key lẫn ephemeral token (`auth_tokens` + endpoint
  `BidiGenerateContentConstrained`). Text chat REST và native OkHttp thì OK. Kết luận: browser/PWA
  Live không thể kết nối. Khi browser gọi Live/Phiên dịch → hiện rõ "chỉ chạy trong app Android",
  không xoay key, không hiện raw 400/1006. KHÔNG debug lại vấn đề này.
- **Cầu nối WebSocket gốc OkHttp là bắt buộc trên Android.** `MainActivity` cung cấp
  `window.JarvisNativeWs` (`connect`/`send`/`close` theo id, hỗ trợ ≥2 socket đồng thời, frame nhị
  phân relay dưới dạng UTF-8, không log URL/token). `js/globals.js` có adapter
  `window.createLiveWebSocket` (fallback `new WebSocket` cho PWA). `live.js`/`translate.js` phải
  dùng adapter này, không gọi `new WebSocket` trực tiếp.
- **Trên Android dùng URL raw-key** `BidiGenerateContent?key=...` (bỏ qua vòng xin thẻ tạm), mở
  micro
  - chuẩn bị URL song song (`window.geminiLiveConnectUrl`). Browser vẫn phải mint ephemeral token.
- **Cúp máy Live: gỡ handler trước khi close.** `endLiveCall` phải đặt
  `liveWs.onopen/onmessage/onerror/onclose = null` TRƯỚC `liveWs.close()`. Nếu không, `onclose` đến
  sau `cleanupLive()` đặt `isLiveSetupComplete=false` sẽ bị hiểu nhầm là lỗi tiền-setup → xoay key
  và tự gọi lại sau khi người dùng đã cúp máy.

### UI / glass & message actions

- **Glass UI: không bật `backdrop-filter` toàn cục trên mobile.** `css/style.css` tắt
  `backdrop-filter` cho `*` ở `max-width: 768px` vì WebView GPU yếu; trên phone dùng gradient
  "fake-glass" thay thế. Desktop giữ blur.
- **Hàng nút hành động tin nhắn ẩn mặc định.** Chỉ hiện khi nhấn giữ tin nhắn 450ms (rung nhẹ) hoặc
  hover/right-click trên desktop; chạm ra ngoài/Esc đóng. Khi nhấn giữ trên Android WebView, sự kiện
  `contextmenu` bắn ngay sau bộ hẹn giờ — phải bỏ qua `contextmenu` trong 1s sau long-press, nếu
  không menu vừa xổ ra đã bị đóng lại ngay.
- **Sidebar mobile không trượt/repaint (v1.1.175).** `.sidebar` bỏ `transform` khỏi transition (chỉ
  còn `width` cho tablet/desktop) và drawer `<=768px` đặt `transition: none`; `js/app.js` chỉ dùng
  document click delegation cho `#toggle-sidebar-btn`/`#close-sidebar-btn`/`#sidebar-overlay`, không
  gắn `onclick` trực tiếp trùng. Fix đã có E2E `e2e/sidebar-mobile-instant.spec.js`; vẫn cần retest
  trên thiết bị Android thật.

### Live model defaults (2026-12-13)

- Live default model: `models/gemini-4-live` (dự phòng `models/gemini-3.8-live`).
- Phiên dịch trực tiếp default Gemini 4 Live (`thinkingLevel MINIMAL`, không `temperature`), 3.8 dự
  phòng, 3.5 translate preview giữ lại; migration pref một lần qua `jarvis_translate_model_pref_v2`.
- 4-live bắt buộc `thinkingConfig.thinkingLevel = MINIMAL` (cần cho blocking tool calls); camera qua
  `realtimeInput.video` (đã bỏ `mediaChunks`); bỏ `temperature` khỏi setup; giữ mini-bar khi xoay
  key.

### Boot / fast-boot snapshot (2026-12-14)

- **Fast-boot double render là CỐ Ý và bảo vệ.** `saveToDB` lưu snapshot compact (metadata + 15 tin
  cuối) vào `localStorage['jarvis_fast_boot_session']`; `loadSess` render ngay từ cache rồi đồng bộ
  IndexedDB. Với phiên >15 tin, màn hình sẽ render 2 lần (preview 15 tin → full). **KHÔNG** "tối ưu"
  bỏ lần render thứ hai nếu chưa khôi phục đầy đủ `chatHistory` và sửa baked action-button indices
  của preview: preview chỉ có 15 tin với chỉ số baked; bỏ full re-render sẽ để `chatHistory` bị cắt
  cụt và lưu sẽ phá huỷ lịch sử. Chỉ tắt double render khi đã restore full `chatHistory` + fix baked
  indices.
- **Cache-Control immutable cho asset tĩnh**: `MainActivity.shouldInterceptRequest()` gắn
  `Cache-Control: public, max-age=31536000, immutable` cho `.js/.mjs/.css/.woff2` để V8 bytecode
  cache reuse; giữ nguyên header cũ.
- **Offload `jarvis_sessions_backup`** ra file `sessions_backup.json` (async atomic write
  `.tmp`→rename, read fallback prefs, `setItem` redirect + xoá prefs); `js/native-sync.js` và
  `js/session-manager.js` ưu tiên method mới, tương thích APK cũ.
- **`storage/sqlite.js` đưa vào build-web LAZY**; splash ẩn ở app-shell ready + skeleton trong
  `#chat-container` (fallback 8s); history render đầu trên main thread, bỏ markdown worker
  (`window.__jarvisBootRender`); `getAllDataJson` loại `jarvis_sessions_backup`; warm-up `genai.mjs`
  1.07MB bỏ (lazy khi gửi Google đầu tiên); script tag `sqlite/migration/keystore/key-storage` bỏ,
  dynamic import khi dùng; flag migration `jarvis_huanmu_checked_v1`; `syncBackupFromMain` defer
  idle.
- Cold start Android giờ nhanh (trước >10s splash); người dùng xác nhận.

### Memory tiers & Knowledge Graph (2026-12-14, Phase 3 remainder)

- **IndexedDB v9→v10 additive** stores: `memory_episodes`, `memory_facts`, `kg_entities`, `kg_edges`
  (giữ dữ liệu cũ).
- **Pure logic** `js/rag/memory-graph.js` (module-loader + build-web LAZY): normalize tiếng Việt
  không dấu, containsSecret/filterSecrets, findEntityIndex/mergeEntity, expandOneHop, rankFacts,
  parseExtractionJSON, matchEntitiesInText, buildMemoryContext. 30+ test.
- **Trích xuất thủ công** từ phiên (button trong Knowledge modal, tab "Trí nhớ & Đồ thị"): Gemini
  Flash Lite, JSON-only, drop confidence <0.5, regex-filter secret, không auto-extract nền.
- **Truy hồi 1-hop** entity match tiêm khối `[Trí nhớ dài hạn]` cap ~1500 ký tự trong send-pipeline,
  rỗng/lỗi = không tiêm.
- **Feature flag** `jarvis_memory_tiers_enabled`; backup JSON export/import bao gồm
  episodes/facts/entities/edges; **Gist sync đã tích hợp** (b3e7fe3): payload
  `memoryEpisodes`/`memoryFacts`/`kgEntities`/`kgEdges`, hợp nhất union theo id (bản có timestamp
  mới hơn thắng), máy rỗng không xoá dữ liệu bên kia, payload legacy được chấp nhận.

### Wave C Settings Svelte & trạng thái 2026-12-22

- **Settings Svelte slices 1–5** (commits `973804ce`, `c90e4224`, `f73c2f3b`): `SettingsNav`,
  `SettingsToolsPage`, `SettingsChatLivePage`, `SettingsMemoryDataPage`, `SettingsSystemPage` mount
  lazy theo danh mục trong `js/settings-modal-controller.js`; phải giữ nguyên ID/class legacy và
  bridge vanilla (`initExternalConfigs`, `initCollapsibleSections`, storage/export listeners). Còn
  các danh mục Settings khác và shell search/dialog cũ (vanilla) — tiếp tục strangler, không viết
  lại toàn bộ.
- **Follow-up chips đã gỡ vĩnh viễn** (`837595ba`); không khôi phục. `scripts/build-web.mjs` tự tăng
  cache version (`?v=` + `CACHE_NAME`) mỗi lần build; APK chỉ build thủ công (`workflow_dispatch`).
- **Live accent**: dòng giọng miền Nam `ad08adec` đã thêm cuối `getLiveCallSI()`; accent chưa xác
  nhận, cần kiểm tra trên APK.
- **TTS Studio shell**: `TtsStudioModal.svelte` giữ outer native `#tts-studio-modal`, ID/class
  legacy, mobile `data-mobile-tab` và nested confirm; `js/tts.js` tiếp tục là behavior/bridge owner.
- **Medication modal shell**: `partials/medication.html` giữ hai native dialog sibling
  `#max-medication-modal` và `#max-form-modal` cùng fallback markup/hai Svelte root;
  `MedicationModal.svelte` nhận prop `part: 'main' | 'form'` để sở hữu markup bên trong cả hai
  dialog; `js/medication.js` tiếp tục là behavior/bridge owner. Không lồng dialog form vào dialog
  chính vì form phải mở độc lập được.
- **Cloud sync modal shell**: `SyncModal.svelte` sở hữu markup bên trong `#cloud-sync-modal`;
  `partials/sync.html` giữ native dialog shell + root `#sync-modal-svelte-root` (fallback markup),
  CSS root `display:flex; flex-direction:column; flex:1; min-width:0; min-height:0; width:100%` để
  giữ scroll/layout/geometry; `js/sync-cloud-modal.js`, `js/sync.js`, `js/sync-gist-push.js`,
  `js/sync-cloud-restore.js` tiếp tục sở hữu behavior/bridge và nested `appConfirm` ConfirmModal.
  Mount lazy khi `jarvis:partial-injected` tên `sync` (và bước `mountAll`), guard
  `svelteSyncModal='1'`, fallback khôi phục markup khi lỗi; E2E `e2e/sync-modal-svelte.spec.js` kiểm
  tra desktop + mobile.
- **Translate modal shell**: `TranslateModal.svelte` sở hữu markup bên trong `#live-translate-modal`
  (hai nửa xoay/chiều, chọn ngôn ngữ khách, chọn model + badge, trạng thái, micro/meter, nút đóng);
  `partials/translate.html` giữ native dialog + root `#translate-svelte-root`/fallback markup; CSS
  root flex-column/`flex:1`/`min-width:0`/ `min-height:0`/`width:100%` trong `css/translate.css`;
  `js/translate.js` tiếp tục sở hữu behavior/WebSocket/bridge và pref model. Mount lazy khi
  `jarvis:partial-injected` tên `translate` (và `mountAll`), guard `svelteTranslateModal='1'`,
  fallback khi lỗi; E2E `e2e/translate-modal-svelte.spec.js` kiểm tra desktop + mobile, nested
  `appConfirm` và bridge.
- Tests: 460 / 54 file (Playwright 68 E2E; 66 pass, 2 lỗi có sẵn ở HEAD).

### svelte-check & typecheck (2026-12-23)

- `npm run typecheck` = `tsc --noEmit` (JS) + `typecheck:app` (`tsconfig.app.json`) +
  `typecheck:svelte` (`svelte-check --tsconfig ./tsconfig.app.json`), chạy trong CI web-checks. Kết
  quả hiện tại: 0 lỗi, 0 cảnh báo (đã sửa sạch 20 cảnh báo a11y ở 4 file bằng `label for`/
  `aria-labelledby`/`tabindex`, không tắt/suppress, giữ nguyên hành vi).
- Svelte 5 + svelte-check: dùng boolean attribute (`selected`, `controls`), không viết
  `selected=""`/`controls=""`; custom event trên `window` dùng `$effect` +
  `window.addEventListener`/cleanup `removeEventListener` thay cho `on:custom-event` trên
  `<svelte:window>`.

### Android CI / Gradle wrapper (2026-12-24)

- **Không gọi `gradle` hệ thống của GitHub runner để tạo wrapper**
  (`gradle wrapper --gradle-version ...`). Runner có thể cài Gradle < 8.13, không tương thích AGP
  8.13.2, sẽ fail ngay khi cấu hình project. Luôn dùng `android/gradlew` +
  `android/gradle/wrapper/gradle-wrapper.properties` đã commit (Gradle 8.14.9); workflow chỉ
  `chmod +x android/gradlew` rồi chạy trực tiếp wrapper.
- **Không dùng `gradle/actions/setup-gradle`.** Cấu hình basic cache của nó từng gây fail compile
  (stack `ProducerGuard`/`DefaultCacheAwareExternalResourceAccessor`) khi tải lạnh bị Maven Central
  trả 429. Dùng `actions/cache@v4` chỉ cho `~/.gradle/caches/modules-2` + `~/.gradle/wrapper/dists`
  (KHÔNG cache Gradle User Home/lock), key theo
  `hashFiles('android/**/*.gradle', 'android/gradle.properties', 'android/gradle/wrapper/gradle-wrapper.properties')` +
  `restore-keys` theo OS. Giữ `android/gradlew` Gradle 8.14.9; `setup-node@v4` bật `cache: 'npm'`.
- `android/gradle.properties` đặt `systemProp.org.gradle.internal.repository.max.tentatives=6` và
  `initial.backoff=1500` để retry 429/5xx lâu hơn. Không dùng `setup-java` `cache: gradle` song song
  vì sẽ chồng cache Gradle User Home.
