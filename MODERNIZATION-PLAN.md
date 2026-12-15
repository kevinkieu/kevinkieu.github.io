# Jarvis AI — Đề xuất hiện đại hóa (Modernization Plan)

> **Tiến độ (cập nhật 2026-12-14):** Phase 0 ✅, Phase 1 ✅ (parity test SQLite/IDB), Phase 2 ✅
> phần đã chốt (**2.0 Svelte island**, **2.1 Command Palette**, **2.2 ConfirmModal**, **2.3 Composer
> island**, **2.4 multi-pane Ghi chú/Agent**), Phase 3 ✅ phần đã chốt (**hybrid retrieval
> BM25+recency**, **agent loop + tool registry + MCP bridge**, **memory tiers + knowledge graph**).
> 2026-12-11/13: Live lên Gemini 4 Live mặc định + cầu nối WebSocket native OkHttp + Tavily fallback
>
> - chẩn đoán browser bị Google chặn Live; cúp máy không tự gọi lại; Phiên dịch trực tiếp lên 4
>   Live; UI glassmorphism + long-press menu tin nhắn; tăng tốc kết nối. 2026-12-14: boot
>   optimization round 1+2 (splash sớm, main-thread render, lazy module, V8 cache header, offload
>   sessions_backup, fast-boot snapshot, build config) — cold start nhanh, user xác nhận; memory
>   tiers + knowledge graph (IndexedDB v10, js/rag/memory-graph.js, trích xuất thủ công, retrieval
>   1-hop, backup JSON, Gist sync b3e7fe3: payload memoryEpisodes/memoryFacts/kgEntities/kgEdges,
>   union-by-id, newer timestamp wins, empty device không wipe, legacy accepted). Tests 268 / 31
>   file. **Chưa làm:** Tailwind v4 thật (tokens xong), Pyodide runner (đã bỏ), fact-check.
>
> **Bối cảnh:** dự án cá nhân, một người dùng, phần cứng rất mạnh (PC + Android mạnh).  
> **Nguyên tắc:** không ngại nặng; ưu tiên sức mạnh, độ tin cậy, trải nghiệm và khả năng mở rộng;
> giữ offline-first, privacy-first, đa provider.  
> **Trạng thái hiện tại:** v1.1.160, Vanilla JS (IIFE trên `window`), IndexedDB, PWA + Android
> WebView, đã qua nhiều phase tối ưu (A–D, virtual scroll, AudioWorklet, smart sync…).  
> **Ngày:** 2026-12-13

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
  service worker v110, Android assets bundle.
- **Chất lượng engineering**: Vitest 162+ test, tsc 0 lỗi, ESLint, Playwright smoke, CI web-checks,
  check-models/check-map/check-assets.
- **Bảo mật**: sanitize XSS, CSP, WebView bridge lockdown, keystore rotation.

### 1.2 Điểm nghẽn / nợ kỹ thuật (cần hiện đại hóa)

| #   | Vấn đề                                                 | Biểu hiện / bằng chứng                                                                                                        |
| --- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| 1   | **State qua `window.*` getter/setter IIFE**            | `globals.js` + `state.js` mirror 25+ biến qua `Object.defineProperty(window, …)`. Dễ split-brain, khó debug, không type-safe. |
| 2   | **Không có bundler/dev server trong dev**              | esbuild chỉ ở build; dev chạy static server, không HMR, không TS transform on-the-fly.                                        |
| 3   | **TypeScript `strict: false`, `noImplicitAny: false`** | Typecheck chỉ bắt syntax/coercion cơ bản; `any` tràn lan.                                                                     |
| 4   | **IndexedDB thô (raw)**                                | `database.js` tự quản version/index/transaction; không có query builder, migration framework, FTS.                            |
| 5   | **Vector search brute-force cosine**                   | RAG worker tính cosine cho toàn bộ kho; chưa có HNSW/ANN index; embedding chỉ từ cloud.                                       |
| 6   | **UI imperative DOM**                                  | `app.js` ~2.1k dòng, `DOM.*` references; render bằng template string + sanitize. Khó component hóa/test.                      |
| 7   | **Sync qua GitHub Gist**                               | Rate limit 60 req/h, không real-time, merge thủ công; không E2E encryption mạnh.                                              |
| 8   | **Android = WebView mirror**                           | Native chỉ medication alarms + file bridge; không biometric, không system share deeply, build Gradle nặng.                    |
| 9   | **Không có agent/tool framework**                      | Tool use ad-hoc trong send-pipeline; không MCP, không plugin, không scheduler.                                                |

| 11 | **Không có observability** | `error_log` IndexedDB store nhưng không dashboard/telemetry;
không perf budget CI. | | 12 | **CSS lớn & inline styles** | `style.css` monolith; nhiều
`style="..."` inline trong HTML partials. |

### 1.3 Ràng buộc không được phá

- Offline-first (phải chạy không mạng).
- Privacy-first (key không rời máy trừ khi user sync).
- Đa provider (không lock-in Google).
- Android APK phải build được qua CI.
- Không phá test hiện có (162+).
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
  `offline-queue-ui.js`, `follow-up-chips.js`, `selection-toolbar.js`, `hands-free.js`,
  `msg-actions.js` dùng `jarvis:composer-set-text` / `jarvisComposerSetSending` thay vì gán DOM.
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

### Việc tiếp theo (ưu tiên)

Trạng thái 2026-12-15 (main): Phase 0 ✅, Phase 1 ✅; Phase 2 ✅ đóng 2026-12-15 (tokens v1.1.163,
Sidebar v1.1.164, ChatView v1.1.165, hotfix boot WebView cũ v1.1.168 (thứ tự nạp island,
tabs/sidebar) đã xác nhận ổn trên điện thoại 2026-12-15); Phase 3 ✅ đóng 2026-12-15 (fact-check
xong v1.1.162, Pyodide bỏ theo quyết định của sếp) (memory tiers + knowledge graph + Gist sync đã
xong); Phase 5 (Sync/backend) chưa bắt đầu; Phase 4 (Voice local) và Phase 6 (Capacitor/Tauri) NGỪNG
HẲN 2026-12-15, không phải nợ; Phase 7 (Hardening) slice 1 xong 2026-12-15 v1.1.169 (CSP,
accessibility, visual regression; commit 2152a89). CI release chỉ còn một file JarvisAI.apk
(0840602).

Thứ tự khuyến nghị tiếp theo:

Xem mục Lộ trình tiếp theo bên dưới (đợt 1–4, ưu tiên dùng cá nhân).

## Lộ trình tiếp theo (cập nhật 2026-12-15, theo đề xuất Gemini, đã bỏ tool-calling)

Jarvis là trợ lý cá nhân, không phải coding agent. Sếp quyết định bỏ hẳn vụ nâng cấp agent native
tool calling / MCP Streamable HTTP, không đưa vào kế hoạch.

### Đợt 1 — Nhanh, thấy rõ ngay

- [x] Vá 5 test E2E đỏ (composer-panel, sw.spec: nút đã dời vào #header-more-panel). ✅ 2026-12-15,
      v1.1.170 (mở menu "…" trước khi bấm, giữ assertion; thêm CSS dropdown; sửa
      `window.JarvisAgent` bị ghi đè; Playwright 26/26).
- [x] Phase 7 slice 2: chuyển inline style sang class CSS tokens, focus trap 13 modal, gỡ dần
      unsafe-inline khỏi CSP. ✅ 2026-12-15, v1.1.170 (ChatView/Sidebar → class token; partials →
      192 class `.u-*`; focus trap Tab/Escape/restore; `unsafe-inline` giữ lại kèm lý do chi tiết).
- [x] Icon SVG đồng nhất (nét 1.75px kiểu Lucide, inline sprite) thay emoji header/sidebar/composer.
      ✅ 2026-12-15, v1.1.170.
- [x] Bỏ nhãn v3.3 Mobile cũ trong ChatView (hoặc đồng bộ động theo version thật). ✅ 2026-12-15
      (đọc meta `jarvis-app-version`, bump-version đồng bộ meta + package.json).
- [x] Gom gọn composer mobile: chip phụ vào nút + (action sheet), chỉ lộ Đính kèm/Web/RAG. ✅
      2026-12-15 (desktop giữ nguyên).
- [x] Model Picker popover: lọc nhanh, nhóm provider, badge Vision/Reasoning/Fast, quota/key pool.
      ✅ 2026-12-15 (`<select id="model-select">` vẫn là nguồn state/persistence/event).

### Đợt 2 — Trải nghiệm lõi

- [ ] Live Artifacts tab trong SidePanel: iframe sandbox xem HTML/CSS/SVG/biểu đồ AI tạo.
- [ ] Lưu fact-check xuống IndexedDB/SQLite cùng tin nhắn (hiện chỉ ở RAM).
- [ ] Chip trích dẫn RAG/Web [1][2], bấm mở đoạn gốc trong SidePanel.
- [ ] Gợi ý trích xuất Knowledge Graph bán tự động cuối phiên dài, duyệt preview trước khi lưu.

### Đợt 3 — Thông minh và vận hành

- [ ] Smart Model Router /auto theo ý định + quota (hỏi nhanh Flash Lite, khó Pro/Reasoning, ảnh/tài
      liệu dài model Vision context lớn).
- [ ] Observability Dashboard: cold start, TTFT theo provider/model, lỗi 429/503/failover, dung
      lượng SQLite/IndexedDB/HNSW.
- [ ] Accent Color Picker, Message Grouping, View Transitions khi đổi theme/mở panel.
- [ ] TypeScript strict riêng cho src/svelte-island (tsconfig.app.json).

### Đợt 4 — Hạ tầng dài hạn

- [ ] Phase 5: Sync Cloudflare Workers + D1, delta sync, push real-time, mã hoá E2E thay Gist
      (JVENC_ chỉ là obfuscation); backup .jarvis ZIP + checksum, đọc tương thích backup cũ.
- [ ] BiometricPrompt mở khoá passphrase keystore; Android Share Intent nhận ảnh/PDF/link.
- [ ] Lớp LiveProvider tách logic audio/UI khỏi giao thức Gemini.

### Để sau cùng — rủi ro cao

- [ ] Chuyển danh sách phiên/tin nhắn sang Svelte reactive thật (/), xoá shim globals.js; chỉ khi đó
      mới nâng fast-boot bỏ double render. Chạm lịch sử chat, test kỹ.

### Ngừng hẳn — không phải nợ

- Phase 4 (Voice local) và Phase 6 (Capacitor/Tauri): ngừng hẳn theo quyết định của sếp 2026-12-15.
- Agent native tool calling / MCP Streamable HTTP: bỏ hẳn, Jarvis không dùng để code.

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

### G. Sync & backend

- **Thay Gist bằng self-hosted sync**: Cloudflare D1 + Workers (hoặc Supabase) với E2E encryption
  (client encrypt payload bằng passphrase-derived key, server chỉ lưu ciphertext).
- **Real-time**: WebSocket/SSE push thay polling.
- **CRDT (Yjs/Automerge)** cho concurrent edits (multi-device cùng lúc) — với single user vẫn hữu
  ích cho offline merges.
- **Conflict resolution**: last-write-wins per field + tombstone.
- **Backup**: export encrypted `.jarvis` bundle (ZIP) với checksum; restore wizard.

### H. Android / Desktop runtime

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

### K. Plugin / MCP / Automation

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
- [ ] Bật **TypeScript strict dần**: tạo `tsconfig.app.json` strict cho thư mục mới `src/`; giữ
      `js/` checkJs warn. (chưa — `src/*.ts` chưa nằm trong typecheck hiện tại)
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
- [ ] Strangler fig: `globals.js` shim gọi store; xoá khi consumer = 0. (chưa — shim hiện chạy song
      song với island, chưa dọn consumer)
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
      `window.JarvisAgent`. 20 test. (chưa: nối agent vào luồng chat thật + eval set) ✅
- [x] Code execution sandbox (Pyodide): bỏ theo quyết định của sếp 2026-12-15, đóng Phase 3.
- [x] Fact-check pipeline. (xong 2026-12-15, v1.1.162)

**Deliverable**: RAG chính xác hơn (đo bằng eval set cá nhân); agent thực hiện tác vụ nhiều bước.

### Phase 4 — Voice (3–4 tuần)

- [ ] Silero VAD + endpointing.
- [ ] Porcupine wake word.
- [ ] Whisper local STT (offline).
- [ ] Piper local TTS (offline).
- [ ] Live provider abstraction (Gemini / OpenAI Realtime / ElevenLabs).
- [ ] Barge-in robust.

### Phase 5 — Sync & backend (3–4 tuần)

- [ ] Cloudflare D1 + Workers sync endpoint (hoặc Supabase).
- [ ] E2E encryption payload.
- [ ] Real-time push (WebSocket).
- [ ] CRDT merge (Yjs) cho sessions/messages.
- [ ] Backup/restore wizard encrypted.

### Phase 6 — Android/Desktop runtime (3–4 tuần)

- [ ] Capacitor 6 migration (hoặc Tauri 2).
- [ ] Native plugins: biometric, FS, share, notifications, alarms.
- [ ] Tauri desktop build (system tray, global shortcut, native notifications).
- [ ] At-rest encryption unlock bằng biometric/passphrase.

### Phase 7 — Hardening & polish (2–3 tuần)

- [x] CSP tightening slice 1 (2026-12-15, v1.1.169): `default-src 'self'`, `script-src` chỉ CDN
      `https://esm.sh`, `style-src` bỏ `https:`, thêm `font-src`/`form-action`/`frame-src`. Slice 2
      (2026-12-15, v1.1.170): chuyển inline style tĩnh sang class token; `unsafe-inline` vẫn giữ vì
      `style="display:…"` do JS đọc/ghi, ~240 style sinh động trong `js/*.js`, và 4 `<script>`
      inline + handler inline (đã ghi lý do trong `index.html`).
- [ ] At-rest encryption full.
- [ ] Observability dashboard.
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
5. **Web Vitals logging** vào IndexedDB + view trong settings. (chưa)
6. **Accent color picker** (TODO còn lại) + message grouping. (chưa)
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
| Sync backend chi phí                     | Cloudflare free tier đủ cho single user; self-host optional                 |
| Mất dữ liệu migration                    | Backup tự động trước migration; rollback flag; test migration trên bản copy |

---

## 8. Non-goals (không làm)

- Không chuyển sang cloud-first (giữ offline-first).
- Không multi-tenant / SaaS (cá nhân only).
- Không gỡ Android (giữ medication alarms native).
- Không thay thế Gemini Live ngay (chỉ thêm provider abstraction).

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
2. **Runtime Android**: **Capacitor 6** (native plugins chuẩn, build đơn giản, web code unchanged).
3. **Desktop**: **Tauri 2** (system tray, global shortcut, native notifications).
4. **Sync backend**: **Cloudflare D1 + Workers** (free tier đủ single user) + E2E encryption +
   real-time push.
5. **Local LLM**: **Không dùng** (không Ollama/WebLLM). AI luôn qua cloud. VAD/wake word on-device
   vẫn dùng (mô hình nhỏ chuyên biệt, không phải LLM).
6. **Ưu tiên phase**: Phase 0 + 1 + 3 trước; hoãn Phase 4 (voice local) / Phase 6 nếu thiếu thời
   gian.

> Ghi chú phần cứng: tận dụng phần cứng mạnh cho rendering/UI/Workers/SQLite/ANN, không chạy LLM cục
> bộ.

---

## 11. Bước tiếp theo đề xuất

1. Đọc plan này, chọn framework + runtime + backend (mục 10).
2. Tạo branch `modernize/phase0`, implement Vite dev server + Storybook + MCP client minimal (quick
   wins).
3. Viết ADR (Architecture Decision Record) cho mỗi quyết định lớn vào `docs/adr/`.
4. Cập nhật `TODO.md` với các phase đã chọn.
5. Bắt đầu Phase 1 (data layer) — đây là nền tảng cho mọi phase sau.

---

_Tài liệu này là đề xuất, chưa phải cam kết. Mỗi phase nên có PR riêng, test xanh, và cập nhật
CHANGELOG + boicanhduan.json theo quy tắc AGENTS.md._
