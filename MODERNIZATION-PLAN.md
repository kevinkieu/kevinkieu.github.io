# Jarvis AI — Đề xuất hiện đại hóa (Modernization Plan)

> **Tiến độ (cập nhật 2026-12-24):** Wave C god-file splitting cơ bản xong; Settings Svelte slices
> 1–11 đã hoàn tất (`SettingsNav`, Tools, ChatLive, MemoryData, System, PersonaVoice, Appearance,
> Model & API Key, `SettingsShell` search/dialog); slice 10 chuyển shell Kho tri thức RAG sang
> `RagKnowledgeModal`; TTS Studio shell `TtsStudioModal.svelte` đã chuyển markup sang Svelte, giữ
> native dialog, mobile tabs, nested confirm và bridge `js/tts.js`; Medication modal
> `MedicationModal.svelte` giữ hai native dialog sibling, hai Svelte root và bridge
> `js/medication.js`, với kiểm tra geometry desktop/mobile; Sync modal `SyncModal.svelte` giữ native
> dialog, ID/class legacy, bridge `js/sync-cloud-modal.js`/`js/sync.js` và wrapper
> flex/min-height/width, với kiểm tra geometry desktop/mobile; Translate modal
> `TranslateModal.svelte` giữ native dialog `#live-translate-modal`, ID/class legacy, hai nửa
> xoay/chiều, bridge `js/translate.js` và wrapper flex/min-height/width, với kiểm tra geometry
> desktop/mobile; Briefing modal `BriefingModal.svelte` (slice 16) giữ native dialog
> `#daily-briefing-modal`, ID/class legacy, bridge `js/briefing.js` (đã sửa `#btn-discuss-briefing`
> dùng `window.__jarvisCloseModalDialog?.(modal)`), nested `appPrompt` và wrapper
> flex/min-height/width (kèm spec `e2e/briefing-modal-svelte.spec.js`, chưa chạy Playwright trong
> shell allowlist); file lớn nhất `js/dynamic-providers.js` 1055, `app` 1023, `sync` 1018, `tts`
> 1016, `medication` 1008, `live` 1003, `globals` 994, `quota` 970, `chat-render` 918, `api-keys`
> 914, `rag` 875, `send-pipeline` 729 dòng; tests 460 (54 file), Playwright 68 E2E (66 pass, 2 lỗi
> có sẵn ở HEAD). Đã bỏ hẳn follow-up chips (`837595ba`); `scripts/build-web.mjs` tự tăng cache
> version mỗi lần build; workflow APK chỉ build thủ công (`workflow_dispatch`). Waves 1, 2A, 2B, 3A,
> 3B đã xong và push (3A `7343102`, 3B `8f4d4ec`); Wave 3B giữ ranh giới: state phiên/tin nhắn vào
> Svelte reactive store, Sidebar session list Svelte, globals shim removed, vanilla message
> rendering + fast-boot double render giữ nguyên. Bugfix Sidebar mobile v1.1.175 (cần retest thiết
> bị thật). Bugfix RAG memory gần trùng v1.1.176 (`js/rag/memory-dedup.js` + nút Gộp mục trùng +
> `SyncMerge.mergeKnowledge` tombstone/updatedAt, cần retest dữ liệu thật/sync Android) đã vá tiếp
> v1.1.177 (alias chính tả whisky/whiskey, đọc `text`/`content`/`title`, vector `vector`/`embedding`
> nhiều dạng, chặn mâu thuẫn chặt hơn; cần retest dữ liệu thật/sync Android). Smart Model Router
> `/auto` bỏ hẳn 2026-12-16. Đợt 4/Wave 4 (Cloudflare Workers + D1/E2E thay Gist, backup `.jarvis`
> ZIP, BiometricPrompt, Android Share Intent, LiveProvider) anh Huân xác nhận 2026-12-16 không làm —
> Gist sync vẫn là cơ chế đồng bộ. Phase 4 (Voice local) và Phase 6 (Capacitor/Tauri) tiếp tục ngừng
> hẳn. Phase 7 slice 1+2 xong (v1.1.169/170), Wave 3A xong (v1.1.173). Không còn nợ Phase 5/4/6.
> **Roadmap:** cá nhân hóa P1–P6 đã xong, P7 đóng hẳn (không khôi phục); Wave C Settings slices 1–11
> gồm `SettingsNav`, Tools, ChatLive, MemoryData, System, PersonaVoice, Appearance và Model & API
> Key và `SettingsShell` search/dialog; Live accent giọng miền Nam `ad08adec` chưa xác nhận, cần
> APK. At-rest encryption full, Storybook/ADRs, RAG nâng cao là tuỳ chọn, không phải nợ.
>
> **Bối cảnh:** dự án cá nhân, một người dùng, phần cứng rất mạnh (PC + Android mạnh).  
> **Nguyên tắc:** không ngại nặng; ưu tiên sức mạnh, độ tin cậy, trải nghiệm và khả năng mở rộng;
> giữ offline-first, privacy-first, đa provider.  
> **Trạng thái hiện tại:** v1.1.180, Vanilla JS (IIFE trên `window`) + Svelte 5 islands, IndexedDB,
> PWA + Android WebView, đã qua Waves 1–3B + Wave C và P1–P6; Wave C Settings slices 1–11 xong
> (`SettingsNav`, Tools, ChatLive, MemoryData, System, PersonaVoice, Appearance, Model & API Key,
> `SettingsShell`), bốn modal TTS/Medication/Sync/Translate đã migrate Svelte. Dòng giọng miền Nam
> Live `ad08adec` chưa xác nhận, cần kiểm tra trên APK. **Ngày:** 2026-12-24

---

## 1. Tóm tắt hiện trạng

### 1.1 Điểm mạnh (giữ nguyên)

- **Offline-first & privacy-first**: toàn bộ dữ liệu local (IndexedDB + localStorage), key obfuscate
  `JVENC_`, sync tuỳ chọn qua Gist.
- **Đa provider/đa model**: Google Gemini (stream/interactions/live/TTS/embedding), OpenRouter,
  NVIDIA, Cohere, Experiential Labs. (Không dùng LLM cục bộ.)
- **Tính năng sâu**: Live voice/video, thông dịch 2 chiều, RAG vector, TTS studio, medication alarms
  native Android, smart sync 2 chiều.
- **Hiệu năng đã được chăm sóc**: AudioWorklet, embedding batch, virtual scroll, lazy CSS/module,
  service worker v175, Android assets bundle.
- **Chất lượng engineering**: Vitest 460/460 test (54 file), tsc 0 lỗi cho src/svelte-island,
  ESLint, Playwright 68 E2E (66 pass, 2 lỗi có sẵn ở HEAD), CI web-checks,
  check-models/check-map/check-assets.
- **Bảo mật**: sanitize XSS, CSP, WebView bridge lockdown, keystore rotation.

### 1.2 Điểm nghẽn / nợ kỹ thuật (cần hiện đại hóa)

| #   | Vấn đề                                                 | Biểu hiện / bằng chứng                                                                                                                             |
| --- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **State qua `window.*` getter/setter IIFE**            | `globals.js` + `state.js` mirror 25+ biến qua `Object.defineProperty(window, …)`. Dễ split-brain, khó debug, không type-safe.                      |
| 2   | **Không có bundler/dev server trong dev**              | esbuild chỉ ở build; dev chạy static server, không HMR, không TS transform on-the-fly.                                                             |
| 3   | **TypeScript `strict: false`, `noImplicitAny: false`** | Typecheck chỉ bắt syntax/coercion cơ bản; `any` tràn lan.                                                                                          |
| 4   | **IndexedDB thô (raw)**                                | `database.js` tự quản version/index/transaction; không có query builder, migration framework, FTS.                                                 |
| 5   | **Vector search brute-force cosine**                   | RAG worker tính cosine cho toàn bộ kho; chưa có HNSW/ANN index; embedding chỉ từ cloud.                                                            |
| 6   | **UI imperative DOM**                                  | `app.js` ~1023 dòng sau Wave C (các file lớn nhất ≤1055 dòng), `DOM.*` references; render bằng template string + sanitize. Khó component hóa/test. |
| 7   | **Sync qua GitHub Gist**                               | Rate limit 60 req/h, không real-time, merge thủ công; không E2E encryption mạnh.                                                                   |
| 8   | **Android = WebView mirror**                           | Native chỉ medication alarms + file bridge; không biometric, không system share deeply, build Gradle nặng.                                         |
| 9   | **Không có agent/tool framework**                      | Tool use ad-hoc trong send-pipeline; không MCP, không plugin, không scheduler.                                                                     |

| 11 | **Observability đã có cục bộ (Wave 3A)** | `js/observability.js` + Settings: cold start, TTFT
theo provider/model, pill 429/503/failover, dung lượng lưu trữ, redact secret, clear/reset; còn perf
budget CI/Lighthouse nếu muốn. | | 12 | **CSS lớn & inline styles** | `style.css` monolith; nhiều
`style="..."` inline trong HTML partials (slice 2 đã migrate 192 class `.u-*`). |

### 1.3 Ràng buộc không được phá

- Offline-first (phải chạy không mạng).
- Privacy-first (key không rời máy trừ khi user sync).
- Đa provider (không lock-in Google).
- Android APK phải build được qua CI.
- Không phá test hiện có (460).
- **Không dùng LLM cục bộ** (không Ollama/WebLLM/llama.cpp). AI luôn qua cloud provider. (Quyết định
  của chủ dự án.)

---

## 1.5 Progress log (để session khác tiếp tục)

- **2026-12-07 Phase 0** ✅: Vite dev server (`vite.config.ts`, scripts
  `dev`/`dev:host`/`build:vite`); `js/message-search.js` (inverted index) + test; `js/mcp-client.js`
  (MCP client minimal) + test.
- **2026-12-07 Phase 1** ✅: `js/crypto/keystore.js` (AES-GCM+PBKDF2); `js/storage/idb.js` (IDB
  facade); `js/storage/migrations.js` (versioned runner); `js/storage/opfs.js`;
  `js/storage/sqlite.js` (wa-sqlite+OPFS POC). Tests: keystore 4, idb 1 (fake-indexeddb),
  migrations 3.
- **2026-12-07 Phase 1.1** ✅: `js/crypto/key-storage.js` (encrypted key storage adapter, opt-in
  passphrase) + test 4; `js/rag/vector-index.js` (HNSW wrapper) + test 1; vendored `hnswlib-wasm` →
  `assets/vendor/hnswlib/`.
- **2026-12-07 Phase 1.2 (B)** ✅: HNSW candidate narrowing wired into `js/rag.js`
  `searchSimilarVectors` (opt-in `window.__useHnswIndex !== false`, graceful fallback, lazy script
  injection). Default enabled.
- **2026-12-07 Phase 1.2b (A)** ✅: `js/api-keys.js` save path encrypts when passphrase set;
  `initSettingsKeysUI` runs async `decryptStoredKeys()` pass; `window.decryptStoredKeys` exposed.
  **UI passphrase** added to `partials/settings.html` (input + đặt/migrate/tắt) via
  `wireKeystoreUI`. Module scripts added to `index.html`. **Chưa có**: full transparent wiring cho
  sync (cloud).
- **2026-12-07 Phase 1.3** ✅: Vendored `wa-sqlite` → `assets/vendor/wa-sqlite/`. Rewrote
  `js/storage/sqlite.js` (OPFS VFS register, openOpfsDb, exec/query/close, SCHEMA_V1, applySchema,
  meta helpers). Added `js/storage/migration-importer.js` (one-shot IDB→SQLite: sessions+messages,
  vectors→memories, files, tts, FTS rebuild, meta flag). **UI migration button** + **feature flag
  `jarvis_use_sqlite`** + `js/storage/session-store.js` strangler shim (read/write SQLite, IDB
  mirror). Tests 185, check-map/check-assets OK. **Chưa có**: persist HNSW index, read-path parity
  test.
- **2026-12-07 Phase 1 hoàn thiện** ✅: HNSW index được persist (`jarvis_hnsw.idx` + meta
  `jarvis_hnsw_meta_*`, load khi search, rebuild nếu stale). `decryptStoredKeys` decrypt toàn bộ
  provider (Google/OR/EL/NV/CO). Việc còn lại của Phase 1: read-path parity test (flag on/off).
- **2026-12-07 Phase 2.0** ✅: Svelte 5 + @sveltejs/vite-plugin-svelte installed.
  `svelte.config.js`. Island `src/svelte-island/App.svelte` + `main.ts` (status pill SQLite on/off).
  `vite.island.config.ts` → `assets/vendor/jarvis-svelte.js` + `.css` (~78KB). Mounted in
  `index.html` (`#svelte-root`). `npm run build:island`.
- **2026-12-07 Phase 2.1** ✅: Command Palette (Ctrl+K / Cmd+K) Svelte island
  `src/svelte-island/CommandPalette.svelte` + `commands.ts` (8 lệnh: phiên mới, tìm kiếm, cài đặt,
  sync Gist, toggle web search, toggle SQLite, migrate, RAG). E2E Playwright 4/4 passed.
- **2026-12-08 Phase 2.2** ✅: ConfirmModal Svelte (`ConfirmModal.svelte` + `confirm-store.ts`,
  queue-based) thay thế `js/confirm-modal.js` vanilla thông qua override
  `window.appConfirm/appPrompt` trong island (vanilla làm fallback). E2E Playwright 4/4 passed.
  `build:island` wire vào `build:web`. Pattern island xác lập cho component thay thế dần vanilla.
- **2026-12-08 Bugfixes (user report)** ✅: (1) SW v111 — bỏ `headers.set('sw-cached-at')` gây
  `TypeError: Headers are immutable` → mọi fetch non-precache (genai.mjs, /partials/_, /assets/_)
  trả sai → các nút header/TTS/Gemini CDN chết + toast "kiểm tra kết nối mạng". (2) `copyRawText`
  global định nghĩa trong `js/globals.js` (trước chỉ có trong export.js lazy) — nút Copy hết chết.
  (3) Gỡ `content-visibility:auto` + `contain-intrinsic-size` khỏi `.message-container` → scroll khi
  chuyển phiên về đúng đáy. E2E 11/11 (thêm test SW enabled + copy clipboard).
- **2026-12-08 Phase 1 (phần còn lại) ✅**: `test/session-store-parity.test.js` — parity read-path
  SQLite/IDB với adapter SQLite giả in-memory (flag `jarvis_use_sqlite` on/off), round-trip ký tự
  đặc biệt, delete, fallback khi OPFS lỗi. 5 test xanh → Phase 1 khép lại.
- **2026-12-08 Phase 2.3 ✅ — Composer island**: `src/svelte-island/store.svelte.ts` (rune store
  `uiStore`, `subscribeUI`/`snapshot`, persist width/open panel, `PANEL_LIMITS`) + `Composer.svelte`
  mount tại `#composer-root`. **Giữ nguyên id** `#user-input`, `#send-button` để mọi module vanilla
  không phải sửa; gửi tin qua CustomEvent `jarvis:composer-send` (không còn `DOM.sendBtn.onclick`).
  `js/app.js` chuyển `DOM.input`/`DOM.sendBtn` sang lazy getter; `js/send-pipeline.js`,
  `offline-queue-ui.js`, ~~`follow-up-chips.js`~~ (đã xoá 2026-12-22), `selection-toolbar.js`,
  `hands-free.js`, `msg-actions.js` dùng `jarvis:composer-set-text` / `jarvisComposerSetSending`
  thay vì gán DOM.
- **2026-12-08 Phase 2.4 ✅ — Multi-pane**: `SidePanel.svelte` mount tại `#side-panel-root` (panel
  phải resizable, desktop-only, tab **Ghi chú** + **Agent**), toggle qua nút
  `#btn-toggle-side-panel` và lệnh Command Palette "Mở/đóng Panel Ghi chú nhanh".
- **2026-12-08 Phase 3 ✅ — Hybrid retrieval**: `js/rag/hybrid-search.js` (`reciprocalRankFusion`,
  `recencyDecay`, `bm25Score`, `hybridRank` weighted-sum vector 0.6 + BM25 0.25 + recency 0.15).
  Wire vào `js/rag.js` qua `applyHybridRerank` cho cả worker path và main path, tắt bằng
  `window.__useHybridRRF = false`; `js/module-loader.js` nạp trước `rag.js`. 16 test.
- **2026-12-08 Phase 3 ✅ — Agent loop + tool registry + MCP**: `js/agent/tool-registry.js`
  (`ToolRegistry`, validate tham số, timeout/bắt lỗi; default tools: `get_current_time`, `calculate`
  parser an toàn không `eval`, `search_knowledge`, `mcp_list_tools`, `mcp_call_tool`),
  `js/agent/agent-loop.js` (`runAgent` planner→executor→critic, LLM tiêm từ ngoài,
  `extractJsonAction`, dừng theo final/maxSteps/3 lỗi liên tiếp), `js/agent/mcp-tools.js` (đọc/ghi
  cấu hình MCP `jarvis_mcp_servers`). Bridge `window.JarvisAgent` do island cung cấp; tab Agent hiển
  thị registry và chạy thử tool. 20 test.
- **2026-12-08 Phase 3 ✅ — Nối agent vào chat thật**: `js/agent/agent-chat.js` (`parseAgentCommand`
  cho `/agent <mục tiêu>`, Agent mode `jarvis_agent_mode`, `resolveAgentTarget` gateway/Google-aux,
  `makeLLM` non-streaming + timeout/abort, `runTurn`, `formatStepsHtml`). `js/send-pipeline.js` chạy
  `runAgentChatTurn` (trace trong bong bóng chat + tab Agent, lưu history/saveToDB). UI toggle ở tab
  Agent + lệnh Command Palette. Build-web copy `js/agent/*` vào dist. 7 unit test +
  `e2e/agent-mode.spec.js` 2 test. Persist trace xuống disk đã xong 2026-12-15 (localStorage,
  v1.1.161).
- **2026-12-08 Kiểm tra cuối**: `vitest` 226/226, Playwright 15/15, `build:island` ~129.8 KB JS,
  typecheck/lint 0 lỗi, check-map/check-assets/check-models/check-bundle OK; Android assets 161
  file.
- **Tests**: 226 passed, typecheck 0 errors, lint 0 errors, check-map/check-assets OK. Android
  assets 161 file.
- **2026-12-23 Nâng cấp toolchain Android ✅**: khảo sát AGP 8.5.2/Gradle 8.7/Kotlin 1.9.24 → nâng
  an toàn AGP 8.13.2, Gradle 8.14.9, Kotlin 2.5.0, thêm activity-ktx 1.10.1; `MainActivity` chuyển
  sang `OnBackPressedDispatcher`, Activity Result API, `enableEdgeToEdge` + insets mọi API; giữ
  nguyên cầu nối native WebSocket OkHttp cho Live; `npm test` 460/460,
  `assembleDebug`/`assembleRelease` OK.
- **2026-12-24 Sửa CI build APK ✅**: workflow `.github/workflows/build-apk.yml` bỏ `gradle wrapper`
  bằng Gradle hệ thống của runner (bản cũ < 8.13 fail cấu hình AGP 8.13.2) và bỏ `setup-gradle@v3`;
  dùng `android/gradlew` wrapper đã commit (Gradle 8.14.9), kiểm tra `gradle-wrapper.properties`.
  Xác minh local `assembleDebug`/`assembleRelease` BUILD SUCCESSFUL, `npm test` 460/460, không để
  lại daemon.
- **2026-12-24 Bật cache CI build APK ✅**: `.github/workflows/build-apk.yml` dùng
  `gradle/actions/setup-gradle@v6` với `gradle-version: wrapper` (giữ Gradle 8.14.9 cho AGP 8.13.2,
  không tải 9.6), `cache-provider: basic`, `cache-disabled: false`; `actions/setup-node@v4` bật
  `cache: 'npm'` theo `package-lock.json`. `npm test` 460/460, `check-map` OK.
- **2026-12-25 Sửa cache CI build APK sau fail compile ✅**: stack
  `ProducerGuard`/`DefaultCacheAwareExternalResourceAccessor` do tải lạnh bị Maven Central trả 429
  (retry mặc định 3 lần/backoff ngắn không đủ). Thay `setup-gradle@v6` bằng `actions/cache@v4` chỉ
  cache `~/.gradle/caches/modules-2` + `~/.gradle/wrapper/dists` (key theo file build Android +
  restore-keys OS, không cache Gradle User Home/lock); giữ wrapper Gradle 8.14.9; thêm
  `systemProp.org.gradle.internal.repository.max.tentatives=6` và `initial.backoff=1500` vào
  `android/gradle.properties`. Local `assembleRelease` BUILD SUCCESSFUL, `--stop` tắt daemon,
  `npm test` 489/489 (56 file), check-models/check-assets/check-map OK. Chưa chạy lại Actions.

- **2026-12-14 Boot optimization round 1 ✅**: splash sớm + skeleton, main-thread first render, no
  markdown worker, getAllDataJson excludes backup, genai warm-up removed, sqlite/migration/keystore/
  key-storage dynamic import, flag `jarvis_huanmu_checked_v1`, syncBackupFromMain defer idle.
  Release v1.1.252.
- **2026-12-14 Boot optimization round 2 ✅**: Cache-Control immutable header; offload
  `jarvis_sessions_backup` ra `sessions_backup.json`; fast-boot snapshot `jarvis_fast_boot_session`;
  `storage/sqlite.js` vào build-web LAZY. Cold start nhanh, user xác nhận. Lesson: fast-boot double
  render cho phiên >15 tin là CỐ Ý/bảo vệ.
- **2026-12-14 Phase 3 remainder ✅**: Memory Tiers + Knowledge Graph — IndexedDB v10 stores
  `memory_episodes`/`memory_facts`/`kg_entities`/`kg_edges`; `js/rag/memory-graph.js` (module-loader
  - build-web LAZY); trích xuất thủ công (Gemini Flash Lite, JSON-only, drop confidence <0.5, secret
    regex filter); retrieval 1-hop tiêm `[Trí nhớ dài hạn]` cap ~1500 ký tự; flag
    `jarvis_memory_tiers_enabled`; backup JSON export/import; Gist sync đã tích hợp (b3e7fe3:
    payload memoryEpisodes/memoryFacts/kgEntities/kgEdges, union-by-id, newer timestamp wins, empty
    device không wipe, legacy accepted). Tests 268/31.
- **2026-12-16 Bugfix gộp trí nhớ whisky ngắn & vector kiểu cũ (v1.1.177)**:
  `js/rag/memory-dedup.js` alias chính tả an toàn (`whiskey`→`whisky`, `coffee`/`cafe`→`caphe`),
  token nội dung + tiêu đề đặc thù, đọc `text`/`content`/`title`, đọc vector nhiều dạng
  (`vector`/`embedding`, typed array, `{values}`, array-like, object khoá số, chuỗi JSON), chặn khác
  tập phủ định; `js/rag.js` `memoryVectorOf`/`toPlainVector` dùng chung; thêm 4 regression test thực
  tế (tổng 19 test file). Tests 356/41 file; Playwright 37/37. Cần retest dữ liệu thật/sync Android.
- **2026-12-16 Bugfix RAG memory gần trùng (v1.1.176)**: `js/rag/memory-dedup.js` (lazy) gộp trí nhớ
  gần trùng lúc lưu theo cosine 0.80/0.92 + token nội dung chung, chặn phủ định/đối lập/số khác
  nhau, gộp chi tiết mới và giữ bản cũ nhất; `extractAndLearnMemory` bỏ pre-check embedding thừa;
  nút "Gộp mục trùng" trong `partials/rag.html` gộp các mục đã có + xoá mục thừa qua
  `deleteVectorItem` (tombstone); `SyncMerge.mergeKnowledge` tôn trọng tombstone hai phía, so
  `max(updatedAt, createdAt, timestamp)`, cùng timestamp khác nội dung giữ local + `localAhead`;
  backup JSON thêm `deletedVectorIds` và app.js gộp tombstone khi import backup. Tests 352/41 file;
  Playwright 37/37. Cần retest dữ liệu thật/sync Android.
- **2026-12-16 Bugfix Sidebar mobile (v1.1.175)**: drawer mobile mở/đóng tức thời, hết nhấp
  nháy/repaint trên WebView Android — bỏ transition `transform` khỏi `.sidebar`, `transition: none`
  cho drawer `<=768px`; bỏ `onclick` trực tiếp trùng delegation ở `js/app.js`; thêm
  `e2e/sidebar-mobile-instant.spec.js`. Tests 337/40; Playwright 37/37. Cần retest thiết bị thật.
- **2026-12-16 Wave 3B ✅ (v1.1.174)**: trạng thái phiên/tin nhắn sang Svelte 5 `$state` store thật
  (`src/svelte-island/session-store.svelte.ts`, `window.__jarvisSessionStore`, `$state.snapshot`
  trước khi ghi IndexedDB/sync); xoá shim `sessions`/`activeId`/`chatHistory`/`openTabs` ở
  `js/globals.js` và `sessionFilter` ở `js/session-manager.js`; Sidebar session select +
  `#session-msg-count` reactive `$derived`. Boundary: tabs + DOM tin nhắn vẫn vanilla; fast-boot
  double render >15 tin giữ nguyên. Tests `test/wave3b-session-state.test.js` +
  `e2e/wave3b.spec.js`. fieldset Settings, cold start, TTFT theo provider/model, 429/503/failover 7
  ngày cap 200 event, đo dung lượng IndexedDB/SQLite OPFS/HNSW/localStorage khi mở, clear/reset,
  privacy-safe, hook `send-pipeline.js`); Accent Color Picker (`js/accent-color.js`, preset + hex,
  token CSS theo light/dark/amoled/sepia); Message Grouping (`js/message-grouping.js` +
  chat-render/session-manager/ send-pipeline giữ action row/long-press/fact-check/citation); View
  Transitions có fallback/ reduced-motion/mobile guard (`js/view-transitions.js`, theme-scheduler,
  main.ts panel); TypeScript strict riêng `src/svelte-island` qua `tsconfig.app.json` +
  `npm run typecheck:app` (tsc không kiểm tra markup `.svelte`). Test thêm
  `test/observability.test.js`, `test/ui-polish.test.js`, `e2e/wave3a.spec.js`; Playwright 33/33.
- **2026-12-16 Wave 2B ✅ (v1.1.172)**: chip trích dẫn RAG/Web `[1][2]` (nguồn thực tế đã truy xuất,
  `msg.citations` persist + SyncMerge, click mở đoạn gốc/link trong SidePanel tab Xem trước, modal
  fallback mobile); gợi ý trích xuất Knowledge Graph bán tự động cuối phiên dài (`extraction-ui.js`
  lazy, preview `extractPreviewFromSession` → modal duyệt facts/entities → chỉ lưu khi bấm
  `saveExtractionPlan`, tôn trọng flag + secret filter + confidence >=0.5). Tests 320/37, Playwright
  31/31.
- **2026-12-16 Wave 2A ✅ (v1.1.171)**: Live Artifacts preview tab trong SidePanel (iframe
  sandbox) + lưu fact-check cùng tin nhắn (`msg.factCheck`, sync merge theo `checkedAt`).

### Việc tiếp theo (ưu tiên)

Trạng thái 2026-12-16: Waves 1, 2A, 2B, 3A, 3B đã xong và push (3A `7343102`, 3B `8f4d4ec`); Wave 3B
giữ ranh giới: state phiên/tin nhắn vào Svelte reactive store, Sidebar session list Svelte, globals
shim removed, vanilla message rendering + fast-boot double render giữ nguyên. Bugfix Sidebar mobile
v1.1.175 cần retest thiết bị thật. Smart Model Router `/auto` bỏ hẳn 2026-12-16. Đợt 4/Wave 4
(Cloudflare Workers

- D1/E2E thay Gist, backup `.jarvis` ZIP, BiometricPrompt, Android Share Intent, LiveProvider) anh
  Huân xác nhận 2026-12-16 không làm; Gist sync vẫn là cơ chế đồng bộ. Phase 4 (Voice local) và
  Phase 6 (Capacitor/Tauri) NGỪNG HẲN 2026-12-15. Phase 7 slice 1+2 + Wave 3A xong. Tests 337/40;
  Playwright 37.

Thứ tự khuyến nghị tiếp theo:

Xem mục Lộ trình tiếp theo bên dưới (đợt 1–3B xong; đợt 4 ngừng hẳn, không phải nợ).

## Lộ trình tiếp theo

Roadmap đợt 1–3B đã xong và push; đợt 4 ngừng hẳn theo xác nhận anh Huân 2026-12-16 (không phải nợ),
Gist sync giữ nguyên. File này giữ kế hoạch hiện đại hóa và lịch sử các phase.

## 2. Mục tiêu hiện đại hóa

1. **Sức mạnh**: tận dụng phần cứng mạnh — GPU WebGPU (rendering/compute cho UI & vector), OPFS,
   WASM, ANN vector, SQLite. (Không chạy LLM cục bộ.)
2. **Độ tin cậy**: type-safe, reactive state, transactional data, E2E encryption, crash recovery.
3. **Trải nghiệm**: instant, mượt, command palette, multi-pane, voice-first, offline AI.
4. **Khả năng mở rộng**: plugin/MCP, agent loop, tool registry, provider registry đã có → chuẩn hóa.
5. **DX**: Vite + TS strict + Storybook + CI perf budget.

---

## 3. Kiến trúc mục tiêu (Target Architecture)

```
┌─────────────────────────────────────────────────────────────┐
│                      Presentation Layer                     │
│  Svelte 5 / SolidJS components  +  Tailwind v4 design tokens│
│  Virtual list, command palette (cmdk), multi-pane layout     │
├─────────────────────────────────────────────────────────────┤
│                      Application Layer                      │
│  Vite + TypeScript strict   │  Signals store (Preact signals)│
│  Router (view transitions)  │  Service Worker (Workbox)      │
├─────────────────────────────────────────────────────────────┤
│                      Domain / Agent Layer                   │
│  Chat orchestrator  │  Tool registry (MCP client)           │
│  Memory/RAG service │  Voice pipeline (VAD/Silero, STT/TTS) │
│  Sync engine (CRDT-ish) │  Scheduler / automation           │
├─────────────────────────────────────────────────────────────┤
│                      Data Layer                             │
│  wa-sqlite (OPFS) ─ sessions, messages, memory, files       │
│  HNSW vector index (WASM) ─ embeddings                      │
│  OPFS ─ blobs (audio, images, pdf)                          │
│  Encrypted keystore (Web Crypto) ─ API keys                 │
├─────────────────────────────────────────────────────────────┤
│                      Runtime / Bridge                       │
│  Web Workers (markdown, search, embedding, vector)          │
│  Android: Capacitor (native plugins)                        │
└─────────────────────────────────────────────────────────────┘
```

**Nguyên tắc di chuyển**: strangler fig — bọc dần, không big-bang. Giữ `window.*` shim cho đến khi
module mới thay thế hoàn toàn.

---

## 4. Các trục hiện đại hóa (chi tiết)

### A. Toolchain & ngôn ngữ

| Hạng mục    | Hiện tại                | Đề xuất                                                                    | Lợi ích                                     |
| ----------- | ----------------------- | -------------------------------------------------------------------------- | ------------------------------------------- |
| Bundler/dev | esbuild build-only      | **Vite 6** (dev server HMR + build)                                        | HMR < 50ms, TS on-the-fly, plugin ecosystem |
| Ngôn ngữ    | JS + JSDoc, tsc checkJs | **TypeScript strict** dần theo module                                      | Type safety, refactor an toàn               |
| Lint/format | ESLint + Prettier       | + Biome (optional, nhanh) hoặc giữ ESLint 9 flat                           |                                             |
| Test        | Vitest                  | + Playwright component tests, + visual regression (Playwright screenshots) |                                             |
| Storybook   | Không                   | **Storybook 8** cho component UI                                           | Isolated dev, docs                          |
| CI          | web-checks              | + perf budget (Lighthouse CI), bundle size gate, typecheck strict          |                                             |

**Bước đầu (Phase 1)**: đưa Vite vào mà không đổi code: `vite.config.ts` với `build.rollupOptions`,
dev server serve root. Giữ classic scripts như entry. Sau đó migrate từng module sang ESM+TS.

### B. State management

- Thay `window.*` IIFE bằng **Preact Signals** (hoặc Svelte runes) trong store module.
- `state.ts` typed, immutable updates, derived signals (e.g. `activeSession`, `filteredSessions`).
- Devtools: signals devtools.
- Migration: tạo `js/state/store.ts` mới song song; `globals.js` re-export shim; xóa shim khi không
  còn consumer (grep `window.`).

### C. Data layer (SQLite + OPFS)

- **wa-sqlite** (WASM) với OPFS VFS → DB file thật trong origin private file system.
- Schema versioned migrations (up/down), transactional.
- FTS5 cho full-text search tin nhắn/tài liệu.
- Vector: lưu embedding as `Float32Array` blob; index HNSW (`hnswlib-wasm` hoặc `usearch`) rebuild
  khi load, persist index file trong OPFS.
- Blobs (audio, ảnh, PDF) → OPFS thay vì IndexedDB base64 (giảm RAM, zero-copy).
- Migration từ IndexedDB: one-shot importer (`migrateFromIndexedDB`) chạy lần đầu.

**Lợi ích**: query SQL, join session↔message↔memory, FTS tức thì, vector ANN O(log n).

### D. AI & RAG

- **Hybrid retrieval**: BM25 (FTS5) + cosine vector + recency decay → RRF fusion → cross-encoder
  re-rank (local WASM model, e.g. `bge-reranker` qua transformers.js).
- **Semantic chunking**: chunk theo heading/paragraph, overlap token-based (tiktoken WASM).
- **Knowledge graph**: entity extraction (NER via local model) → nodes/edges trong SQLite; traversal
  cho multi-hop.
- **Memory tiers**: working (session) → episodic (summary) → semantic (facts) → procedural (skills).
  Auto-promote.
- **LLM**: chỉ cloud provider (Google, OpenRouter, NVIDIA, Cohere, Experiential Labs). Không local
  LLM.
- **Agent loop**: planner → tool executor → critic; tool registry chuẩn (MCP client). Hỗ trợ code
  execution (Pyodide), browser (Playwright via native), file ops, search.
- **Fact-check**: claim extraction → search → badge.

### E. Voice & Audio

- **VAD**: Silero VAD (WASM) thay heuristic; auto endpointing ~1.5s silence + punctuation.
- **Wake word**: Porcupine (WASM) on-device.
- **STT/TTS**: dùng cloud (Gemini TTS, provider speech). Không dùng model cục bộ. (VAD/wake word có
  thể chạy on-device vì là mô hình nhỏ chuyên biệt, không phải LLM.)
- **Live API**: giữ Gemini Live; thêm OpenAI Realtime + ElevenLabs Conversational AI làm provider;
  abstraction `LiveProvider`.
- **WebRTC**: cân nhắc thay WebSocket PCM cho audio path (lower jitter) — optional, phức tạp; giữ WS
  trước.

### F. UI/UX

- **Component framework**: Svelte 5 (runes) hoặc SolidJS. Lý do: compile-time, bundle nhỏ, reactive
  fine-grained, không VDOM overhead. Khuyến nghị **Svelte 5** (DX tốt, SvelteKit optional).
- **Design system**: Tailwind v4 + design tokens (CSS variables) đã có → migrate.
- **Command palette**: `cmdk`-style (Ctrl+K) cho mọi action.
- **Multi-pane**: chat | RAG | notes side-by-side trên desktop (resizable panels).
- **View Transitions API** cho chuyển route/tab mượt.
- **Virtual list**: giữ, nhưng dùng `@tanstack/svelte-virtual`.
- **Accessibility**: focus management, screen reader, keyboard nav (đã một phần).
- **Theming**: light/dark/sepia + accent color picker (TODO còn lại).

### G. Sync & backend ⛔ NGỪNG HẲN 2026-12-16 (anh Huân xác nhận; không phải nợ)

⛔ Không làm các mục dưới đây; **Gist sync vẫn là cơ chế đồng bộ**:

- **Thay Gist bằng self-hosted sync**: Cloudflare D1 + Workers (hoặc Supabase) với E2E encryption
  (client encrypt payload bằng passphrase-derived key, server chỉ lưu ciphertext).
- **Real-time**: WebSocket/SSE push thay polling.
- **CRDT (Yjs/Automerge)** cho concurrent edits (multi-device cùng lúc) — với single user vẫn hữu
  ích cho offline merges.
- **Conflict resolution**: last-write-wins per field + tombstone.
- **Backup**: export encrypted `.jarvis` bundle (ZIP) với checksum; restore wizard.

### H. Android / Desktop runtime ⛔ NGỪNG HẲN 2026-12-15/2026-12-16 (không phải nợ)

⛔ Không làm các mục dưới đây; Android vẫn là WebView mirror + medication alarms:

- **Capacitor 6** thay vì raw WebView+Gradle: native plugins (biometric, filesystem, share,
  notifications, alarms) chuẩn, build đơn giản hơn, web code unchanged.
- Hoặc **Tauri 2** (mobile beta) nếu muốn Rust backend + smaller bundle; Android WebView vẫn.
- Native alarms giữ (AlarmManager) qua plugin.
- **Desktop**: Tauri desktop build → app desktop (Windows/Linux/macOS) với system tray, global
  shortcut, native notifications — tận dụng phần cứng mạnh cho UI/rendering, không chạy LLM cục bộ.
- Biometric unlock cho keystore.

### I. Security & privacy

- **At-rest encryption**: IndexedDB/SQLite DB file mã hoá AES-GCM (key từ passphrase qua
  PBKDF2/Argon2 WASM). Transparent layer.
- **API keys**: không lưu localStorage plain; lưu trong encrypted keystore (IndexedDB) + memory only
  decrypted.
- **CSP strict**: loại bỏ `unsafe-inline` bằng cách move inline handlers → addEventListener; nonce
  cho script.
- **Subresource Integrity** cho CDN (đã có SRI cho lazy-libs → mở rộng).
- **Audit**: dependency scanning (npm audit, Dependabot), OWASP ZAP on proxy.

### J. Observability & quality

- **Error tracking**: Sentry self-hosted hoặc local (giữ `error_log` + export).
- **Perf**: Web Vitals (LCP/INP/CLS) → IndexedDB; dashboard trong app.
- **Perf budget CI**: Lighthouse CI trên PR; bundle size gate (đã có check-bundle-size).
- **Visual regression**: Playwright screenshot compare.
- **E2E**: mở rộng Playwright (login flow, sync, live call mock).

### K. Plugin / MCP / Automation ⛔ NGỪNG HẲN 2026-12-16 (nâng cấp native tool calling/MCP Streamable HTTP)

⛔ Không làm nâng cấp agent native tool calling / MCP Streamable HTTP (Jarvis không dùng để code).
Giữ nguyên agent loop/tool registry/MCP client hiện có, không mở rộng thêm:

- **MCP client** trong app: connect to MCP servers (filesystem, github, brave, etc.) → tools
  available to agent.
- **Plugin system**: load user plugins từ OPFS (JS module) với sandbox (iframe/worker) + permission
  manifest.
- **Scheduler**: cron-like automations (đã có automation tool ở harness level; port vào app) →
  reminders, auto-summary, auto-sync.

---

## 5. Lộ trình theo giai đoạn

> Effort ước tính cho 1 developer (bạn) làm bán thời gian; phần cứng mạnh giúp chạy test/build
> nhanh.

### Phase 0 — Chuẩn bị (1–2 tuần) — Quick wins, không phá code

- [x] Đưa **Vite** vào làm dev server + build, giữ source hiện tại (entry points từ index.html). Cấu
      hình `vite.config.ts`, dev proxy cho NVIDIA/CORS. ✅
- [x] Bật **TypeScript strict cho `src/svelte-island`**: tạo `tsconfig.app.json` (`strict: true`,
      `noEmit`, `allowJs`/`checkJs: false` cho biên JS), script `npm run typecheck:app`; giữ `js/`
      checkJs. Lưu ý `tsc` chỉ kiểm tra `.ts`/`.svelte.ts`, chưa kiểm tra block `<script lang="ts">`
      trong `.svelte` (repo chưa có `svelte-check`). (Wave 3A, 2026-12-16, v1.1.173)
- [x] Thêm **svelte-check** `^4.8.2`: script `npm run typecheck:svelte`
      (`svelte-check --tsconfig     ./tsconfig.app.json`), gộp vào `npm run typecheck` (JS + TS +
      Svelte) và bước CI web-checks; sửa 15 lỗi thật (boolean attribute `selected`/`controls`,
      listener `jarvis-rag-tab-changed` bằng `$effect`) và sửa sạch 20 cảnh báo a11y bằng
      `label for`/`aria-labelledby`/`tabindex` (không suppress) — kết quả 0 lỗi, 0 cảnh báo.
      (2026-12-23)
- [ ] Thêm **Storybook** + 3 component đầu (Button, Modal, MessageBubble) để làm quen. (chưa)
- [x] **Biome/ESLint**: perf budget script `scripts/check-bundle-size.js` → npm script
      `check-bundle` (CI web-checks). ✅
- [ ] Thêm **Lighthouse CI** (perf budget). (chưa)
- [x] **OPFS probe**: feature-detect + fallback IndexedDB; utility `js/storage/opfs.js`. ✅
- [x] Cập nhật `CHANGELOG.md`, `boicanhduan.json`. ✅

**Deliverable**: dev HMR, build Vite ra dist tương đương; 0 regression (test xanh).

### Phase 1 — Data layer (3–4 tuần)

- [x] `js/crypto/keystore.js` (AES-GCM+PBKDF2) ✅
- [x] `js/storage/idb.js` (IDB facade) ✅
- [x] `js/storage/migrations.js` (versioned runner) ✅
- [x] `js/storage/opfs.js` (OPFS probe) ✅
- [x] `js/storage/sqlite.js` (wa-sqlite+OPFS POC) ✅
- [x] `js/crypto/key-storage.js` (encrypted key storage adapter) ✅
- [x] `js/rag/vector-index.js` (HNSW wrapper) + vendored lib ✅
- [x] HNSW candidate narrowing wired vào rag.js (opt-in) ✅
- [x] Encrypted save + async decrypt pass trong api-keys.js (opt-in) ✅
- [x] Tích hợp **wa-sqlite** + OPFS VFS; schema v1 (sessions, messages, memories, files, tts) ✅
- [x] Migration importer từ IndexedDB (one-shot, idempotent, có progress UI):
      `js/storage/migration-importer.js` + nút UI trong Cài đặt ✅
- [x] FTS5 cho messages/memories (`messages_fts`, rebuild khi migrate) ✅
- [x] HNSW persist index file (`jarvis_hnsw.idx` + meta, rebuild nếu stale) ✅
- [x] UI passphrase + encrypt at-rest cho API key (opt-in, `decryptStoredKeys` toàn bộ provider) ✅
      — còn treo: wiring trong sync cloud (key upload vẫn cần xác nhận)
- [x] Giữ IndexedDB shim cho rollback (feature flag `jarvis_use_sqlite` + parity test 5/5) ✅

**Deliverable**: app chạy trên SQLite/OPFS; search FTS < 50ms; vector search ANN.

### Phase 2 — State & UI framework (4–6 tuần)

- [x] Chọn framework: **Svelte 5** — setup `src/` với Vite plugin (`vite.island.config.ts`). ✅
- [x] Migrate state → signals store: `src/svelte-island/store.svelte.ts` (rune store, bridge
      `window.JarvisUI`). ✅
- [x] Migrate component đầu — **đã xong**: Composer (giữ id `#user-input`/`#send-button`, event
      `jarvis:composer-send`), ConfirmModal, Command Palette, SidePanel multi-pane. ✅
- [x] Migrate Sidebar (v1.1.164) + ChatView shell (v1.1.165) → Svelte island, đóng Phase 2
      2026-12-15. Render tin nhắn giữ vanilla trong container island.
- [x] Strangler fig (một phần, Wave 3B v1.1.174): trạng thái phiên/tin nhắn (`sessions`, `activeId`,
      `chatHistory`, `openTabs`, `sessionFilter`) đã sang Svelte 5 `$state` store
      (`src/svelte-island/session-store.svelte.ts`) + bridge `window.__jarvisSessionStore`; xoá shim
      `globals.js` cho 4 biến này; Sidebar session select + message count reactive `$derived`. Còn:
      tabs/message DOM vẫn vanilla, các global khác vẫn ở `globals.js`, fast-boot double render >15
      tin giữ nguyên.
- [x] Command palette (Ctrl+K / Cmd+K) — 9 lệnh. ✅
- [x] Multi-pane layout trên desktop: `#side-panel-root` resizable (Ghi chú + Agent). ✅
- [x] Design tokens (css/tokens.css) xong 2026-12-15 v1.1.163; Tailwind v4 thật chưa gắn (island
      dùng CSS variables, gắn khi có nhu cầu utility).

**Deliverable**: UI chính chạy Svelte; bundle size ≤ hiện tại + 20%; test E2E xanh.

### Phase 3 — AI/RAG/Agent (4–6 tuần)

- [x] Hybrid retrieval (vector + BM25 + recency): `js/rag/hybrid-search.js`, weighted-sum
      (`hybridRank`) + RRF, wire `applyHybridRerank` vào `js/rag.js`, tắt bằng
      `window.__useHybridRRF`. 16 test. (rerank model mạnh hơn chưa làm) ✅
- [x] Knowledge graph. (Phase 3 remainder: js/rag/memory-graph.js + stores kg_entities/kg_edges,
      dedupe/merge/1-hop) ✅
- [x] Memory tiers (ngắn/dài/trung). (Phase 3 remainder: memory_episodes/memory_facts + retrieval
      injection) ✅
- [x] Gist sync cho Memory tiers + Knowledge graph (b3e7fe3): payload
      memoryEpisodes/memoryFacts/kgEntities/kgEdges, union-by-id, newer timestamp wins, empty device
      không wipe, legacy accepted. ✅
- [x] Agent loop + tool registry + MCP client: `js/agent/tool-registry.js`, `agent-loop.js`,
      `mcp-tools.js` (config `jarvis_mcp_servers`) + `js/mcp-client.js` (Phase 0), bridge
      `window.JarvisAgent`. 20 test. Nối agent vào luồng chat đã xong 2026-12-08
      (`js/agent/agent-chat.js`); eval set chưa làm. Nâng cấp native tool calling/MCP Streamable
      HTTP ngừng hẳn 2026-12-16. ✅
- [x] Code execution sandbox (Pyodide): bỏ theo quyết định của sếp 2026-12-15, đóng Phase 3.
- [x] Fact-check pipeline. (xong 2026-12-15, v1.1.162)

**Deliverable**: RAG chính xác hơn (đo bằng eval set cá nhân); agent thực hiện tác vụ nhiều bước.

### Phase 4 — Voice (3–4 tuần) ⛔ NGỪNG HẲN 2026-12-15 (không phải nợ)

⛔ Không làm các mục dưới đây (ngừng hẳn, không phải nợ):

- Silero VAD + endpointing.
- Porcupine wake word.
- Whisper local STT (offline).
- Piper local TTS (offline).
- Live provider abstraction (Gemini / OpenAI Realtime / ElevenLabs).
- Barge-in robust.

### Phase 5 — Sync & backend (3–4 tuần) ⛔ NGỪNG HẲN 2026-12-16 (anh Huân xác nhận; không phải nợ)

⛔ Không làm các mục dưới đây (Wave 4 ngừng hẳn, Gist sync vẫn là cơ chế đồng bộ):

- Cloudflare D1 + Workers sync endpoint (hoặc Supabase).
- E2E encryption payload.
- Real-time push (WebSocket).
- CRDT merge (Yjs) cho sessions/messages.
- Backup/restore wizard encrypted.

### Phase 6 — Android/Desktop runtime (3–4 tuần) ⛔ NGỪNG HẲN 2026-12-15 (không phải nợ)

⛔ Không làm các mục dưới đây (ngừng hẳn, không phải nợ):

- Capacitor 6 migration (hoặc Tauri 2).
- Native plugins: biometric, FS, share, notifications, alarms.
- Tauri desktop build (system tray, global shortcut, native notifications).
- At-rest encryption unlock bằng biometric/passphrase.

### Phase 7 — Hardening & polish (2–3 tuần)

- [x] CSP tightening slice 1 (2026-12-15, v1.1.169): `default-src 'self'`, `script-src` chỉ CDN
      `https://esm.sh`, `style-src` bỏ `https:`, thêm `font-src`/`form-action`/`frame-src`. Slice 2
      (2026-12-15, v1.1.170): chuyển inline style tĩnh sang class token; `unsafe-inline` vẫn giữ vì
      `style="display:…"` do JS đọc/ghi, ~240 style sinh động trong `js/*.js`, và 4 `<script>`
      inline + handler inline (đã ghi lý do trong `index.html`).
- [ ] At-rest encryption full.
- [x] Observability dashboard. (Wave 3A, 2026-12-16, v1.1.173: `js/observability.js` + Settings
      section + hook send-pipeline; local-only, cap/redact, clear/reset; test observability.test.js)
- [x] Visual regression nhẹ (`e2e/visual-regression.spec.js`, 3 ảnh mobile 390×844, Playwright sẵn
      có) + E2E mở rộng dần.
- [x] Accessibility audit slice 1 (2026-12-15): aria-label nút icon-only + dialog, chip màu thành
      button (bàn phím), Escape đóng modal, tăng tương phản `--text-muted` đạt WCAG AA. Slice 2
      (v1.1.170): **focus trap** 13 modal `role="dialog"` (Tab/Shift+Tab luân chuyển, Escape đóng,
      trả focus khi đóng). Còn nợ: WCAG 2.2 AA toàn diện.
- [ ] Documentation (Storybook, ADRs).

**Tổng thời lượng ước tính**: ~26–33 tuần (6–8 tháng) nếu làm bán thời gian. Có thể cắt Phase 4/6
nếu ưu tiên web-only.

---

## 6. Quick wins (tuần 1–2, rủi ro thấp)

1. **Vite dev server** (không đổi source) → HMR ngay. ✅
2. **Command palette** (Ctrl+K) cho action hiện có → UX nhảy vọt, effort thấp. ✅
3. **MCP client** minimal (connect 1 server) → mở tool ecosystem ngay. ✅
4. **FTS cho IndexedDB**? Không có FTS native → chuyển sang SQLite sớm (FTS5 ✅); còn lại dùng
   `js/message-search.js` (inverted index) cho search tin nhắn nhanh. ✅
5. **Web Vitals logging** vào IndexedDB + view trong settings. (đã có Observability Dashboard cục bộ
   ở Wave 3A 2026-12-16; vẫn chưa đẩy Web Vitals vào IndexedDB)
6. **Accent color picker** (TODO còn lại) + message grouping. ✅ Wave 3A 2026-12-16, v1.1.173.
7. ~~**Pyodide code runner** trong chat (sandbox)~~ bỏ 2026-12-15 theo quyết định của sếp.
8. **MCP server config + gọi tool** (tab Agent, `js/agent/mcp-tools.js`). ✅

---

## 7. Rủi ro & chiến lược giảm thiểu

| Rủi ro                                   | Giảm thiểu                                                                  |
| ---------------------------------------- | --------------------------------------------------------------------------- |
| Big-bang rewrite vỡ app                  | Strangler fig, feature flag, giữ shim, test E2E mỗi phase                   |
| Framework bundle tăng kích thước         | Tree-shaking, code splitting, dynamic import; gate bundle size CI           |
| wa-sqlite/OPFS không support (Safari cũ) | Fallback IndexedDB; feature-detect                                          |
| Cloud provider outage/rate limit         | Failover chain hiện có (Flash Lite) + retry/backoff; thêm provider fallback |
| CSP strict phá inline handlers           | Refactor dần; giữ `unsafe-inline` đến Phase 7                               |
| Sync backend chi phí                     | Không còn kế hoạch backend mới 2026-12-16; Gist sync vẫn là cơ chế đồng bộ. |
| Mất dữ liệu migration                    | Backup tự động trước migration; rollback flag; test migration trên bản copy |

---

## 8. Non-goals (không làm)

- Không chuyển sang cloud-first (giữ offline-first).
- Không multi-tenant / SaaS (cá nhân only).
- Không gỡ Android (giữ medication alarms native).
- Không thay thế Gemini Live ngay (chỉ thêm provider abstraction).
- Không làm Wave 4/Đợt 4 (Cloudflare Workers + D1/E2E thay Gist, backup `.jarvis` ZIP,
  BiometricPrompt, Android Share Intent, lớp LiveProvider) — anh Huân xác nhận 2026-12-16; Gist sync
  vẫn là cơ chế đồng bộ.
- Không nâng cấp native tool calling / MCP Streamable HTTP (Jarvis không dùng để code).
- Không làm Phase 4 (Voice local) và Phase 6 (Capacitor/Tauri) — ngừng hẳn 2026-12-15.

---

## 9. Metrics of success

- **Type safety**: `tsc --noEmit` strict 0 lỗi trên `src/`.
- **Performance**: cold start < 1.5s (desktop), INP < 100ms, vector search < 50ms (10k vectors).
- **Reliability**: 0 data loss migration (verified by test), sync success ≥ 99%.
- **Bundle**: main bundle ≤ 250KB gz (hiện tại xem check-bundle-size).
- **Test**: coverage ≥ 70% trên domain layer.
- **UX**: command palette usage, zero console errors trong E2E.

---

## 10. Quyết định đã chốt (theo chủ dự án)

1. **Framework**: **Svelte 5** (runes) — compile-time, bundle nhỏ, reactive fine-grained.
2. **Runtime Android**: WebView mirror + native medication alarms giữ nguyên; **Capacitor 6 KHÔNG
   làm** (ngừng hẳn 2026-12-15).
3. **Desktop**: Tauri 2 **KHÔNG làm** (ngừng hẳn 2026-12-15).
4. **Sync backend**: **Gist sync giữ nguyên**; Cloudflare D1 + Workers + E2E encryption + real-time
   push
   - backup `.jarvis` ZIP **KHÔNG làm** (ngừng hẳn 2026-12-16 theo anh Huân).
5. **Local LLM**: **Không dùng** (không Ollama/WebLLM). AI luôn qua cloud. VAD/wake word on-device
   vẫn dùng (mô hình nhỏ chuyên biệt, không phải LLM).
6. **Smart Model Router /auto**: **bỏ hẳn** 2026-12-16.
7. **Native tool calling / MCP Streamable HTTP**: **bỏ hẳn** 2026-12-16.
8. **Ưu tiên phase**: Phase 0 + 1 + 3 trước; Phase 4/6 ngừng hẳn; Wave 4 ngừng hẳn; Waves 1–3B xong
   và push 2026-12-16.

> Ghi chú phần cứng: tận dụng phần cứng mạnh cho rendering/UI/Workers/SQLite/ANN, không chạy LLM cục
> bộ.

---

## 11. Roadmap tiếp theo — Cá nhân hóa hiện đại (P1–P7, chốt hướng 2026-12-16)

> Nguồn: đề xuất của DeepSeek (Sandbase) trong OpenCode session 2026-12-16, Tony rà soát và xếp lại
> thứ tự. Phase 0–3, Phase 7 slice 1+2, Waves 1–3B đã đóng. Phase 4/5/6, Wave 4, Smart Model Router
> `/auto`, native tool calling/MCP Streamable HTTP, Pyodide: ngừng hẳn, không phải nợ. Nguyên tắc
> mọi mục P: offline-first, không thư viện nặng, giữ fast-boot, không `backdrop-filter` trên mobile
> ≤768px, tôn trọng `prefers-reduced-motion`, setting mới phải vào backup + Gist sync như setting
> cũ, mỗi mục một commit riêng kèm test và cập nhật CHANGELOG/TODO/boicanhduan.json.

### Cổng 0 — Retest thiết bị thật (làm trước P1, không viết code mới)

- [ ] Gộp mục trùng trí nhớ với dữ liệu thật + sync Gist 2 thiết bị Android.
- [ ] Sidebar mobile hết giật sau v1.1.175; phiên dài + menu nhấn giữ tin nhắn.
- [ ] Trích xuất trí nhớ từ phiên thật + recall ở phiên mới; sửa thẻ trí nhớ.
- [ ] Live Artifacts, citation chips, KG suggestion duyệt trước lưu.
- [ ] Bấm giờ kết nối Live; styling modal Max Care trên phone.

### P1 — Theme Studio + Dynamic Color (ưu tiên 1)

- [x] Gói giao diện sẵn (preset): Minimal, Cyberpunk, Nature, Pastel, AMOLED thuần đen, Sepia đọc
      sách (slice 1 xong 2026-12-17): `css/theme-packs.css` + `js/theme-pack.js`, localStorage
      `jarvis_theme_pack_v1`, backup/Gist sync như reading prefs.
- [x] Dynamic color kiểu Material You: tải ảnh nền → trích palette bằng canvas → tự sinh
      accent/hover/glow/link (slice 2 xong 2026-12-17: `js/dynamic-color.js` +
      `js/theme-wallpaper.js`, contrast guard ≥4.5 light/dark).
- [x] Ảnh nền cá nhân sau chat, slider độ mờ/độ sáng; mobile ≤768px tắt blur thật, dùng gradient giả
      kính như hiện tại (slice 2 xong 2026-12-17: IndexedDB + fallback quota, desktop blur / mobile
      chỉ dim).
- [x] Live preview trong Settings trước khi lưu; lưu `jarvis_theme_pack_v1` (JSON config gồm
      `{pack, palette, wallpaper}`), vào backup/Gist (palette + thiết lập; ảnh gốc không sync).
- Effort vừa, rủi ro thấp: chỉ chạm CSS tokens + Settings, không đụng logic gửi.

### P2 — Bố cục & chế độ đọc (ưu tiên 2) ✅ HOÀN THÀNH 2026-12-17

- [x] Cỡ chữ slider (14-20px) + mật độ tin nhắn (compact/comfortable) qua CSS variables (P2 slice
      1).
- [x] Kiểu bong bóng (Mặc định / Bo tròn nhiều / Vuông/gọn) qua CSS var `--bubble-border-radius`,
      lưu `jarvis_bubble_style`, sync backup/Gist.
- [x] Reader mode: câu trả lời mở khung đọc toàn chiều rộng, font serif, giãn dòng (P2 slice 1).
- [x] Focus mode: ẩn chrome phụ, giữ hội thoại + composer input/send + nút thoát/Esc, lưu
      `jarvis_focus_mode`, sync backup/Gist.
- ~~Tuỳ chỉnh thanh điều hướng dưới~~: **dropped by user decision (2026-12-17)** — không giữ bottom
  nav; xoá `js/bottom-nav-prefs.js`, prefs key `jarvis_bottom_nav`, sync/backup entries. P2
  otherwise complete.
- Lưu `jarvis_reading_prefs` (+ sibling keys). Effort thấp–vừa, rủi ro thấp.

### P3 — Persona & Identity (ưu tiên 3) ✅ HOÀN THÀNH 2026-12-17

- [x] Tên trợ lý + avatar (emoji, ảnh tải lên nén ≤512px/≤600KB lưu IndexedDB cục bộ, **không sync
      Gist**).
- [x] Nhiều persona (tạo/sửa/xoá/chuyển đổi), mỗi persona: tên, avatar, system prompt, giọng
      TTS/Live ưu tiên, quy tắc (mốc thời gian, bảo vệ đời tư, buộc viết hoàn chỉnh, autoInject thẻ
      tính cách). Active persona áp dụng khắp mọi nơi: chat UI/header, system prompt mọi send path
      (chat, gateway, Experiential Labs, Live, briefing, agent).
- [x] Persona preset: mặc định + tùy chỉnh (UI modal quản lý), system instruction tự tiêm qua
      `getDynamicSI()` (đã mở rộng `js/persona-config.js` + `js/persona-store.js`).
- [x] Tên người dùng + cách xưng hô từ active persona áp vào lời chào, briefing, nhắc thuốc.
- Effort vừa, rủi ro thấp–trung bình: đụng system instruction nên đã test payload gửi đi (426 test
  pass).

### P4 — Voice & Motion (ưu tiên 4) ✅ HOÀN THÀNH 2026-12-17

- [x] Giọng TTS riêng cho chat / briefing / phiên dịch + tốc độ đọc mặc định.
- [x] Âm thanh gửi tin, chuông nhắc thuốc (sound pack nhẹ), mức rung tắt/nhẹ/mạnh.
- [x] Animation level: Đầy đủ / Tinh tế / Tắt, tuân `prefers-reduced-motion`, tự giảm trên máy yếu;
      dùng lại `js/view-transitions.js`.
- Effort thấp, rủi ro thấp: nhiều setting đã có sẵn, chủ yếu gom vào một object prefs.

### P5 — Quick Actions & chế độ phiên ❌ ĐÓNG HẲN 2026-12-18 (sếp không thích, không làm)

- [ ] Ghim lệnh yêu thích vào composer/command palette (`/tomtat`, `/dich`, `/nhac`, prompt library,
      macro tự định nghĩa).
- [ ] Session mode chips: Học tập / Công việc / Sức khỏe / Sáng tạo — mỗi mode gắn model + system
      instruction + màu nhãn; chọn một chạm khi tạo phiên, dùng lại color tags sẵn có.
- Lưu `jarvis_quick_actions_v1` + `jarvis_session_modes_v1`. Effort vừa, rủi ro thấp–trung bình.

### P6 — Trang chủ Bento cá nhân hóa (đã xong; không phải việc tiếp theo)

- [x] Slice 1 (2026-12-18): Màn hình phiên mới thành lưới thẻ (bento grid): lời chào theo giờ, thời
      tiết (placeholder), bản tin ngày từ cache (`briefing.js`), thuốc sắp uống (`medication.js`),
      trí nhớ nổi bật (facts), nhắc việc, quick prompts. Không gọi API lúc boot.
- [x] Slice 1 (2026-12-18): Bật/tắt từng thẻ; lưu layout `jarvis_home_layout_v1`; đồng bộ
      backup/Gist (settings.homeLayout). Sắp xếp (drag-reorder) để slice 2.
- [x] Slice 2 (2026-12-18): Kéo thả sắp xếp thẻ (mouse + touch, long-press 450ms hoặc drag handle),
      lưu thứ tự vào `jarvis_home_layout_v1.order` (mở rộng shape backward-compat), đồng bộ/backup
      qua settings.homeLayout không cần sync code mới.
- [x] Slice 3 (2026-12-18): Trau chuốt thẻ Bento: spacing/typography đồng bộ theme packs
      light/dark/AMOLED, mobile ≤768px đọc tốt, touch target ≥44px, min-height chống nhảy layout,
      empty state có chủ đích. Fast-boot kiểm tra: ~234–242ms tới `#user-input`, splash ẩn, không
      API/lazy read mới; bundle JS 863.1 KB / 900 KB.
- [x] Slice 1 (2026-12-18): Dùng **vanilla module** `js/home-dashboard.js` thay vì Svelte island:
      empty-state đã do `renderEmptyState()` trong `session-manager.js` sở hữu DOM trong
      `#chat-container`; Svelte island mount/unmount + fast-boot double render sẽ phức tạp và rủi
      ro; vanilla giữ fast-boot, không tăng `dist/js` budget (classic bundle).
- Effort trung bình–cao, rủi ro trung bình: thêm UI lớn nhất trong roadmap này.

### P7 — AI tự học gu trả lời ❌ ĐÓNG HẲN 2026-12-18 — không khôi phục (sếp không thích, không làm)

- Lưu sở thích phong cách ("thích trả lời ngắn", "gọi tôi là sếp") vào memory tiers, tự tiêm vào
  system instruction, có nút chỉnh/xoá trong Kho tri thức.
- Chỉ xét lại sau khi P1–P6 ổn định và trí nhớ đã test dữ liệu thật: đụng RAG + system instruction,
  hành vi khó đoán nếu làm sớm.

### Ngoài roadmap P (tuỳ chọn, không phải nợ)

- At-rest encryption full (mã hoá toàn bộ dữ liệu lưu trên máy) — món bảo mật duy nhất còn giá trị
  thật, cân nhắc độc lập với P1–P6.
- RAG nâng cao: chunk theo ngữ nghĩa, cross-encoder re-ranker, eval set.
- Tailwind v4 thật, Web Vitals vào IndexedDB, Storybook/ADRs, Lighthouse CI.

---

_Tài liệu này là đề xuất, chưa phải cam kết. Mỗi phase nên có PR riêng, test xanh, và cập nhật
CHANGELOG + boicanhduan.json theo quy tắc AGENTS.md._
