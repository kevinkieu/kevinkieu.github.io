# Jarvis AI - Project Summary

## Overview

**Jarvis AI** is an advanced, privacy-first Progressive Web App (PWA) and standalone Android WebView
application built with **Vanilla JavaScript (ES Modules)** plus **Svelte 5 islands** for parts of UI
and state. It leverages Google Gemini 4 Live API (dự phòng Gemini 3.8 Live) via bidirectional
WebSockets to deliver instant, human-like voice/video conversations, split-screen bilateral live
interpretation, and real-time internet search capabilities. Live trên Android đi qua cầu nối native
OkHttp (`window.JarvisNativeWs`); trình duyệt/PWA bị Google chặn bắt tay Live (1006) nên Live chỉ
chạy trong app Android.

**Version**: 1.1.180 (android versionCode 180 / versionName 1.1.180; CI tự tăng GitHub release tag,
v1.1.252+ tính đến 2026-12-14).  
**Platforms**: Web, PWA, Android (WebView + native medication alarms)  
**Language**: JavaScript (ES modules, no bundler during dev; esbuild only for production) + Svelte 5
islands

---

## Architecture & Design Patterns

### Module System

- **Vanilla JS IIFE pattern** with modules attached to `window`
- **Svelte 5 islands** for parts of UI/state (`src/svelte-island/session-store.svelte.ts`,
  Sidebar/ChatView)
- **No bundler** during development; `esbuild` used only for production build
- **Module load order** is critical (see `boicanhduan.json`)
- Global state shared via `js/globals.js` and `js/state.js` exposed on `window`;
  sessions/activeId/chatHistory/openTabs/sessionFilter are owned by the Svelte session store
  (`window.__jarvisSessionStore`)

### Data Storage

- **IndexedDB** (`JavissUltimateOS_DB`): chat_sessions, knowledge/vector store, file_library,
  tts_audio_library, session_backup, memory_episodes, memory_facts, kg_entities, kg_edges (v10)
- **localStorage**: API keys, configuration, user preferences, medication data, tombstone IDs
- **SessionStorage**: Search cache (TTL 1 hour)

### External APIs

- Google Gemini (stream, interactions, TTS, embedding)
- OpenRouter (OpenAI-compatible gateway)
- NVIDIA integrate.api.nvidia.com (via CORS proxy)
- Experiential Labs
- Cohere Compatibility API
- Tavily AI, Serper, Jina Reader, Brave Search (web search)
- GitHub Gist (2-way encrypted sync)

---

## Key Features (10 Main Features)

### 1. 🗣️ Dual-Screen Face-to-Face Live Translator

- Gemini 4 Live mặc định (dự phòng 3.8 Live) bilateral interpreter trong một phiên liên tục
- Split-screen UI: top half rotated 180° for opposite person, bottom for user
- 20+ target languages supported
- Real-time VU meter & on-device speech recognition
- 0ms switch latency via persistent WebSocket

### 2. 📞 Multimodal Live Voice & Video Calls

- Model mặc định `models/gemini-4-live` (dự phòng `models/gemini-3.8-live`);
  `thinkingLevel MINIMAL`, camera qua `realtimeInput.video`, không `temperature`, giữ mini-bar khi
  xoay key.
- Ultra-low latency audio: 16kHz PCM input → 24kHz PCM playback
- Live camera streaming for AI "seeing" surroundings
- In-call web grounding: automatic Tavily/Jina Reader search
- Automatic conversation transcript saving
- Smart hangup detection (farewell intent/silence)
- AudioWorklet processor (Phase 4) for audio thread processing
- Barge-in support (gesture actions đã gỡ 2026-12-08)

### 3. 💬 Intelligent Chat & Extended Reasoning

- Multiple Gemini models: 2.5 Flash, 2.5 Pro, 4 Live, 3.8 Live, 3.1 Flash Live Preview
- Extended Thinking Mode: custom thinking token budget
- Multi-engine search grounding: Tavily, Serper, Brave, Jina AI
- Rich markdown: KaTeX/LaTeX math, syntax-highlighted code blocks
- Multimodal uploads: images, PDFs, audio, source code files

### 4. 💊 Max Care Pill & Health Medication Reminder

- Smart medication/supplement tracking with dosages and formulations
- Android Exact Alarms (`RTC_WAKEUP`): triggers even in deep Doze or terminated app
- Auto-rescheduling on boot (`RECEIVE_BOOT_COMPLETED`)
- Interactive notification actions: "Taken" (log) and "Snooze" (10 min)
- Cloud sync via GitHub Gist (prescriptions + intake history)

### 5. 🎙️ Studio Text-to-Speech (Gemini TTS)

- Natural voices: Charon, Puck, Kore, Fenrir, Aoede, etc.
- Customizable pitch, speaking rate
- MP3/WAV download
- TTS library in IndexedDB with history

### 6. 🛡️ Resilient API Key Pool & Local Encryption

- **Key Pool**: Up to 10 Google API keys
- **Auto-rotation**: When key hits Rate Limit (429) or Quota exhausted (code 1008), auto-swaps to
  next key
- **Client-side privacy**: Keys encrypted as `JVENC_` locally, never sent to third-party servers
- Graceful rate limit recovery with `x-ratelimit-reset` header parsing

### 7. 🧠 Personal Knowledge Base & Second Brain (Permanent Vector Memory)

- **Gemini Embedding 2**: Latest multimodal embedding with fallback to `embedding-001`
- **On-device vector storage**: IndexedDB, zero cloud DB fees
- **Dual-track smart intent filter**:
  - Identity queries: auto-detect personal info questions, load personal profile 0ms latency
  - Privacy protection: general knowledge queries keep personal memory dormant
- **Zero-latency guard**: Bypasses vector lookups on greetings/trivial queries, RAM caching for
  frequent queries
- One-click RAG toggle in chat toolbar/sidebar

### 8. 📚 Document & PDF RAG Studio

- Drag-and-drop ingestion: PDF, TXT, Markdown, CSV, JSON
- Context-aware sliding window chunking with overlap + visual progress
- Fact-grounded responses: AI injects relevant chunks, eliminates hallucinations

### 9. 🔍 Semantic AI Search & Enhanced Mobile Header

- **Dual search modes**: Keyword (fast substring) + AI Semantic (cosine similarity in-browser, ~95%
  match accuracy)
- Mobile optimizations: Enter-key activation in header search, quick search bar in sidebar, smooth
  horizontal scroll

### 10. ☁️ 2-Way Smart Merge Cloud Sync & Background Auto-Sync (GitHub Gist)

- **Smart merge**: Merges chat sessions and personal Vector Memory across devices without
  destructive overwriting
- **Smart deduplication**: Eliminates duplicate memory statements, preserves pre-computed vectors;
  save-time near-duplicate merge (cosine 0.80/0.92 + content-token overlap, conflict guards) and a
  user-triggered "Gộp mục trùng" action; tombstoned removed entries do not resurrect via Gist sync.
- **Tombstone deletion propagation**: Deleting on one device propagates across all synced devices
- **Background auto-sync**: On startup, on learning new memory (debounced)
- **Client-side obfuscation**: API keys salted with XOR before uploading, bypasses GitHub Secret
  Scanners
- **Graceful rate limit recovery**: Detects 403/429, analyzes `x-ratelimit-reset`, pauses auto-sync

---

## File Structure (Key Files)

```
js/
├── app.js                    # Main controller: chat, keys, Max Care, system instructions
├── sync.js                   # GitHub Gist 2-way sync engine
├── live.js                   # Gemini bidirectional live WebSocket
├── translate.js              # Gemini 3.8 bilateral translation
├── tts.js                    # Gemini TTS studio
├── rag.js                    # Gemini Embedding 2 RAG & Vector Engine
├── rag/memory-graph.js       # Memory tiers + knowledge graph pure logic (v10)
├── rag/memory-dedup.js       # Near-duplicate memory detection/merge pure logic
├── model-registry.js         # Model metadata registry
├── provider-registry.js      # Provider Single Source of Truth
├── api-keys.js               # UI + key storage (10 Google + others)
├── sanitize.js               # XSS protection (single sanitization point)
├── send-pipeline.js          # Message sending logic (stream/interactions/failover)
├── chat-render.js            # Chat history renderer (Markdown + KaTeX + highlight)
├── database.js               # IndexedDB management
├── state.js                  # Central state store (window.state)
├── failover.js               # Failover when provider overloaded
├── quota.js                  # UI quota badge per key/provider
├── module-loader.js          # Dynamic module loading
├── modal-loader.js           # Lazy modal HTML loading
├── lazy-libs.js              # CDN loader for heavy libs (pdf.js, html2pdf)
├── extract.js                # YouTube/web extraction
├── search.js                 # Search caching and coordination
├── sync-merge.js             # Smart sync merge helpers
├── briefing.js               # Daily briefing (weather, AI news, Second Brain)
├── medication.js             # Medication management UI
├── persona-config.js         # User personality config
├── key-config-sync.js        # External configs (Tavily, Serper, proxy, watchdog)
├── dynamic-providers.js      # Runtime provider/model management
├── globals.js                # Global vars ($, $$, cfgMap...; sessions/activeId do Svelte store)
├── eventBus.js               # Light pub/sub, emits app:ready
├── confirm-modal.js          # Custom confirm/prompt modals
├── uploads.js                # File upload processing
├── msg-actions.js            # Message actions (delete, retry, edit, pin)
├── offline-queue.js          # Offline message queue (localStorage, max 20)
├── offline-queue-ui.js       # Offline queue UI
├── hands-free.js             # Hands-free voice control
├── message-tts.js            # TTS on messages
├── native-sync.js            # Native config sync
├── session-manager.js        # Session management (tabs, folders, auto-name)
├── session-cleanup.js        # Auto-clean empty sessions >1hr
├── color-tags.js             # Session color tags
├── follow-up-chips.js        # Suggested follow-up chips
├── selection-toolbar.js      # Text selection toolbar
├── web-share-target.js       # PWA share target handler
├── theme-scheduler.js        # Auto/dark/sepia theme by time
├── debug-overlay.js          # Debug console overlay
├── backoff.js                # Exponential+jitter reconnect helper
├── audio-worklet-processor.js# AudioWorklet for live call
├── cipher.js                 # JVENC_ obfuscation/decryption
├── blob.js                   # Blob utilities
├── markup.js                 # Not listed but likely exists
└── ... (total ~130+ files)
src/
└── svelte-island/
    └── session-store.svelte.ts  # Wave 3B Svelte store cho sessions/activeId/chatHistory/openTabs/sessionFilter
Other important files:
- index.html: Main UI entry (~66KB)
- manifest.json: PWA configuration
- sw.js: Service Worker (cache: jarvis-ai-pwa-v176)
- boicanhduan.json: Project architecture map
- CHANGELOG.md: Detailed change history
- package.json: npm scripts and dependencies
```

---

## Development & Build Workflow

### npm Scripts

- `npm test`: Vitest run (41 test files, 356 tests)
- `npm run typecheck`: TypeScript check (tsc --noEmit, root còn 4 lỗi baseline app.js/globals.js)
- `npm run typecheck:app`: TypeScript strict cho `src/svelte-island` (`tsconfig.app.json`, 0 lỗi)
- `npm run lint`: ESLint
- `npm run build:web`: esbuild build to dist/ (minify, bundle)
- `npm run sync-assets`: Mirror web root → Android assets
- `npm run check-assets`: Verify Android assets match web
- `npm run check-map`: Verify boicanhduan.json vs actual files
- `npm run check-models`: Verify model registry consistency

### Key Workflows

1. **Local development**: Run static server (`node scratch/static-server.js` or
   `python -m http.server`), open `index.html`
2. **PWA install**: Browser "Install" button or "Add to Home Screen"
3. **Android APK**: GitHub Actions CI builds on push to main/master; `JarvisAI.apk` from Releases
4. **Key management**: obfuscated (`JVENC_`) in Gist/backup, restored on other devices
5. **Model addition**: Must accept images; keys must be encrypted + synced to Gist

### Quy ước gửi tin (chốt 2026-12-08)

- **System instruction luôn đi kèm**: `getDynamicSI()` (js/app.js) trả chuỗi không rỗng (có
  fallback) nên mọi nhánh non-Gemini (NVIDIA, OpenRouter, provider động, Explabs) luôn có
  `messages[0] = { role: 'system', content: … }`; Gemini dùng `config.systemInstruction` (cả
  `generateContentStream` và Interactions). Nhánh agent (`js/agent/agent-chat.js`) có fallback riêng
  `DEFAULT_SI`. Các lượt gọi phụ trợ (auto-name, auto-summary, RAG learn, search keywords, briefing,
  follow-up chips, translate, TTS, ping key) **cố ý không** chèn SI phiên.
- **Không gửi tham số sinh**: body OpenAI-compatible chỉ còn `model`, `messages`, `stream`,
  `max_tokens` (+ `reasoning_effort`/`reasoning`/`include_reasoning`/`chat_template_kwargs`);
  `temperature`/`top_p`/`top_k` đã bị gỡ khỏi payload, khỏi metadata 22 model và khỏi toàn bộ UI
  (fieldset “Tham số Sinh văn bản” đã xoá). Gemini vẫn gửi `temperature: 0.2` mặc định ở nhánh
  stream/interactions và `callGoogle` của agent.
- **Ảnh luôn được đính kèm** ở mọi nhánh; nếu provider từ chối ảnh thì hiện toast “không xử lý ảnh”
  và tự gửi lại lượt đó không kèm ảnh.
- **Hạn chờ khi gọi Google GenAI**: mỗi lần gọi `generateContentStream` bị giới hạn 20s
  (`withGoogleTimeout` trong `js/send-pipeline.js`), stream im lặng quá 25s cũng bị ngắt
  (`nextChunkWithTimeout`); lỗi mang `status: 504` nên `js/failover.js` tự chuyển model dự phòng
  thay vì để khung chat đứng ở “Đang chờ Google…”.

### Testing

- Vitest unit tests in `test/` directory (41 file, 356 test)
- Playwright E2E tests (37 tests)
- Test coverage includes: key validation, blob ops, extract, markdown worker, failover, dynamic
  providers, sync-merge, sanitize, persona-config, JVENC roundtrip, persona-config, assets mirror

---

## Security & Privacy

- **Client-side only**: No middleman server; all data stays in browser
- **API key encryption**: `JVENC_` obfuscation before Gist upload
- **XSS protection**: `js/sanitize.js` is the single sanitization point
- **CSP**: `index.html` has strict CSP Phase 7 (`default-src 'self'`, script-src only esm.sh +
  vendored, `object-src 'none'`, `base-uri 'self'`; `unsafe-inline` retained with documented reason)
- **WebView Android**: Bridge only for `https://appassets.androidplatform.net`
- **Rate limit protection**: Auto-rotation, backoff+jitter reconnect, graceful recovery

---

## Recent Updates (from CHANGELOG)

### 2026-12-16 (Roadmap cá nhân hóa hiện đại P1–P7 — chỉ tài liệu)

- Roadmap hiện đại hoá coi như đóng (Phase 0–3, Phase 7 slice 1+2, Waves 1–3B; Phase 4/5/6, Wave 4,
  Smart Model Router, native tool calling, Pyodide ngừng hẳn). Roadmap tiếp theo là cá nhân hóa hiện
  đại theo đề xuất DeepSeek (Sandbase) 2026-12-16, Tony xếp thứ tự: Cổng 0 retest thiết bị thật → P1
  Theme Studio + Dynamic Color → P2 bố cục & chế độ đọc → P3 Persona & Identity → P4 Voice & Motion
  → P5 Quick Actions & chế độ phiên → P6 trang chủ Bento; P7 AI tự học gu gác lại. Chi tiết:
  `MODERNIZATION-PLAN.md` mục 11, checklist ở `TODO.md`.

### 2026-12-16 (Bugfix gộp trí nhớ tiếng Việt ngắn & vector kiểu cũ — v1.1.177)

- `js/rag/memory-dedup.js`: alias chính tả an toàn (`whiskey` → `whisky`, `coffee`/`cafe` → `caphe`,
  bigram `cà phê`), tính token nội dung + tiêu đề đặc thù, đọc `text`/`content`/`title` ở
  `textOf`/`mergeMemoryRecords`/`findDuplicateClusters`, thêm `coerceVector`/`extractVector`/
  `vectorToArray` đọc vector từ `vector`/`embedding` dạng mảng, typed array, `{values}`, array-like,
  object khoá số, chuỗi JSON; chặn mâu thuẫn khác tập phủ định (`không`/`ghét`) chặt hơn; giữ ngưỡng
  cosine 0.80/0.92 + token chung >= 50%.
- `js/rag.js`: `memoryVectorOf`/`toPlainVector` dùng chung cho so sánh/gộp/tái sử dụng vector; vẫn
  local, không gọi mạng khi so sánh; xoá mục thừa qua `deleteVectorItem` (tombstone).
- Thêm 4 regression test thực tế vào `test/memory-dedup.test.js` (19 test): 3 bản ghi whisky khác
  ngày/tiêu đề/vector (thiếu, `embedding:{values}`, mảng thuần) gộp còn 1; whisky vs cà phê/caphe
  không gộp; chống mâu thuẫn thích/không thích/ghét; bản ghi legacy `.content` + vector hỏng/typed
  array/object khoá số. Vitest 356/41 file; Playwright 37/37.

### 2026-12-16 (Bugfix RAG memory gần trùng — v1.1.176)

- `js/rag/memory-dedup.js` (lazy, LAZY build-web + module-loader): chuẩn hoá bỏ dấu, chặn mâu thuẫn
  phủ định/đối lập/số khác nhau, gộp khi exact/containment hoặc cosine >= 0.80 kèm token nội dung
  chung >= 50% (>= 75% mạnh), cosine >= 0.92 vẫn cần >= 50% token chung; gộp text giữ chi tiết mới,
  merge records giữ bản cũ nhất/tiêu đề đặc thù/category khác personal, báo removedIds.
- `js/rag.js`: `addMemoryItem` gộp lúc lưu (vector mới + vector local, không gọi mạng so sánh), chỉ
  nhúng lại khi nội dung gộp đổi; bỏ pre-check `searchSimilarVectors` ở `extractAndLearnMemory` (1
  embedding/lần lưu); `editMemory` schedule sync; nút "Gộp mục trùng" trong `partials/rag.html` gộp
  các mục đã có, xoá mục thừa qua `deleteVectorItem` để ghi tombstone; API `findDuplicates` /
  `mergeDuplicates`.
- Sync/backup: `SyncMerge.mergeKnowledge` tôn trọng `deletedVectorIds` hai phía, so timestamp hiệu
  dụng `max(updatedAt, createdAt, timestamp)`, cùng timestamp khác nội dung giữ local +
  `localAhead`, Cloud còn mục tombstone => `prunedRemote`/`localAhead`; `sync.js` dùng helper;
  backup JSON thêm `deletedVectorIds` và app.js gộp tombstone khi import backup. Thêm
  `test/memory-dedup.test.js`. Vitest 352/41 file; Playwright 37/37.

### 2026-12-16 (Quyết định phạm vi và trạng thái Waves 1–3B)

- Waves 1, 2A, 2B, 3A, 3B đã xong và push (`3A 7343102`, `3B 8f4d4ec`); Wave 3B giữ ranh giới: state
  phiên/tin nhắn vào Svelte reactive store, Sidebar session list Svelte, globals shim removed,
  vanilla message rendering + fast-boot double render giữ nguyên.
- Smart Model Router `/auto` bỏ hẳn theo quyết định chủ dự án 2026-12-16.
- Đợt 4/Wave 4 (Cloudflare Workers + D1 sync với mã hoá E2E thay Gist, backup `.jarvis` ZIP +
  checksum, BiometricPrompt, Android Share Intent, lớp LiveProvider) anh Huân xác nhận 2026-12-16
  không làm; không phải nợ. Gist sync vẫn là cơ chế đồng bộ.
- Phase 4 (Voice local), Phase 6 (Capacitor/Tauri), native tool calling/MCP Streamable HTTP tiếp tục
  ngừng hẳn. Sidebar mobile v1.1.175 cần retest trên thiết bị Android thật. Tests 337/40 file;
  Playwright 37/37.

### 2026-12-16 (Bugfix Sidebar mobile — v1.1.175, cần retest thiết bị thật)

- Drawer mobile mở/đóng tức thời, hết nhấp nháy/repaint trên Android WebView: bỏ transition
  `transform` khỏi `.sidebar`, `transition: none` cho drawer `<=768px`; bỏ `onclick` trực tiếp trùng
  delegation ở `js/app.js`; thêm `e2e/sidebar-mobile-instant.spec.js`. 337 test / 40 file;
  Playwright 37/37.

### 2026-12-16 (Wave 3B — v1.1.174, hoàn thành theo ranh giới)

- Session/message state sang Svelte 5 `$state` store thật
  (`src/svelte-island/session-store.svelte.ts`)
  - bridge `window.__jarvisSessionStore` (`$state.snapshot` trước khi ghi IndexedDB/sync); xoá shim
    `sessions`/`activeId`/`chatHistory`/`openTabs` ở `js/globals.js` + `sessionFilter` ở
    `js/session-manager.js`; Sidebar session select + `#session-msg-count` reactive `$derived`.
- Boundary: tabs + message DOM (`chat-render.js`/virtual scroll/long-press/action row/fact-check/
  citation/artifact) vẫn vanilla; fast-boot double render >15 tin giữ nguyên. Test
  `test/wave3b-session-state.test.js` + `e2e/wave3b.spec.js`; 337 test / 40 file; Playwright 37/37.

### 2026-12-16 (Wave 3A — v1.1.173)

- Observability Dashboard cục bộ (`js/observability.js` + Settings section + hook
  `send-pipeline.js`): cold start, TTFT theo provider/model, pill 429/503/failover 7 ngày (cap 200
  event), đo dung lượng IndexedDB/SQLite OPFS/HNSW/localStorage khi mở dashboard, redact secret,
  clear/reset. Không quét lúc boot, không lưu nội dung/key.
- Accent Color Picker (`js/accent-color.js`, preset + hex, token CSS theo light/dark/amoled/sepia);
  Message Grouping (`js/message-grouping.js` + chat-render/session-manager/send-pipeline giữ action
  row/long-press/fact-check/citation); View Transitions có fallback/reduced-motion/mobile guard
  (`js/view-transitions.js`, theme-scheduler, main.ts panel).
- TypeScript strict riêng `src/svelte-island` (`tsconfig.app.json`, `npm run typecheck:app`); tsc
  chưa kiểm tra block `.svelte` vì chưa có `svelte-check`.
- Tests 335 / 39 file; Playwright 33/33.

### 2026-12-16 (Wave 2B — v1.1.172)

- Citation chips RAG/Web: `js/citations.js` + `msg.citations` persist/sync merge; `[1][2]` thành
  chip bấm mở đoạn gốc/link trong SidePanel tab Xem trước (modal fallback mobile); tin không nguồn
  giữ nguyên. E2E `e2e/citations-extraction.spec.js`.
- Gợi ý trích xuất Knowledge Graph bán tự động cuối phiên dài: `js/rag/extraction-ui.js` (lazy) +
  `rag.js` tách preview/save, modal duyệt facts/entities, chỉ lưu khi bấm duyệt, tôn trọng
  `jarvis_memory_tiers_enabled` + secret filter + confidence >=0.5.
- Tests 320 / 37 file; Playwright 31/31.

### 2026-12-16 (Wave 2A — v1.1.171)

- Live Artifacts preview tab "Xem trước" trong SidePanel: iframe `sandbox="allow-scripts"` +
  `srcdoc` (không `allow-same-origin`), editor HTML/CSS/SVG tự lưu, nút Xem trước trên tin nhắn/khối
  code HTML/SVG; CSP Phase 7 giữ nguyên. E2E `e2e/artifact-preview.spec.js`.
- Fact-check persist: `msg.factCheck` chuẩn hoá + `saveFactCheckResult` lưu cùng session qua
  `saveToDB` (IndexedDB + SQLite song song + fast-boot snapshot), khôi phục badge khi render lịch
  sử; backup/export + Gist sync mang theo, merge theo `checkedAt`; tin cũ load y nguyên.
- Tests 305 / 35 file; Playwright 28/28.

### 2026-12-14 (Boot optimization round 1+2 + Memory Tiers/Knowledge Graph)

- Boot round 1 (082d5d9): splash ẩn ở app-shell ready + skeleton `#chat-container` (fallback 8s);
  history render đầu trên main thread, bỏ markdown worker (`window.__jarvisBootRender`);
  `getAllDataJson` loại `jarvis_sessions_backup`; warm-up `genai.mjs` 1.07MB bỏ (lazy khi gửi Google
  đầu); script tag sqlite/migration/keystore/key-storage bỏ, dynamic import khi dùng; flag migration
  `jarvis_huanmu_checked_v1`; `syncBackupFromMain` defer idle. Release v1.1.252.
- Boot round 2 (46c5720): `Cache-Control: immutable` cho asset tĩnh trong `shouldInterceptRequest`;
  offload `jarvis_sessions_backup` ra `sessions_backup.json` (async atomic write, read fallback
  prefs, setItem redirect); fast-boot snapshot `jarvis_fast_boot_session` (metadata + 15 tin cuối)
  render ngay rồi đồng bộ IndexedDB; `storage/sqlite.js` vào build-web LAZY. Cold start nhanh
  (trước >10s splash), người dùng xác nhận. Lesson: fast-boot double render cho phiên >15 tin là CỐ
  Ý/bảo vệ — không bỏ nếu chưa restore full `chatHistory` + fix baked indices.
- Memory Tiers + Knowledge Graph (f25c14d, Phase 3 remainder): IndexedDB v9→v10 additive stores
  `memory_episodes`, `memory_facts`, `kg_entities`, `kg_edges`; pure logic `js/rag/memory-graph.js`
  (module-loader + build-web LAZY); nút trích xuất thủ công trong Knowledge modal tab "Trí nhớ & Đồ
  thị" (Gemini Flash Lite, JSON-only, drop confidence <0.5, secret regex filter, không
  auto-extract); retrieval 1-hop entity match tiêm `[Trí nhớ dài hạn]` cap ~1500 ký tự trong
  send-pipeline (rỗng/lỗi = không tiêm); flag `jarvis_memory_tiers_enabled`; backup JSON
  export/import bao gồm episodes/facts/entities/edges; Gist sync đã tích hợp (b3e7fe3: payload
  memoryEpisodes/memoryFacts/kgEntities/kgEdges, union-by-id, newer timestamp wins, empty device
  không wipe, legacy accepted). Tests 292/33.

### 2026-12-13 (Live + Phiên dịch + cầu nối native + UI glass + long-press)

- Live default `models/gemini-4-live` (dự phòng 3.8), `thinkingLevel MINIMAL`, camera
  `realtimeInput.video`, bỏ `temperature`, giữ mini-bar khi xoay key (a94cb82).
- Diagnosis: Google chặn Live WebSocket từ browser/WebView (1006) với cả raw key và ephemeral token;
  browser/PWA Live không thể kết nối → chỉ chạy trong app Android (f894363).
- Cầu nối WebSocket native OkHttp trong `MainActivity` (`window.JarvisNativeWs`) + adapter
  `window.createLiveWebSocket` trong `js/globals.js`; `live.js`/`translate.js` dùng adapter; Tavily
  fallback key nhúng trong `js/search.js` (user key ưu tiên); sửa `toolResponse` shape
  `{id, name, response:{result}}` (57ae640).
- Cúp máy không tự gọi lại: gỡ handler trước khi close (85c548c).
- Phiên dịch trực tiếp default Gemini 4 Live, 3.8 dự phòng, 3.5 preview giữ; migration pref v2
  (7067784).
- Tăng tốc kết nối trên Android: raw-key URL, micro + URL song song (f305d8e).
- UI glassmorphism (tokens light/dark, fake-glass trên phone, backdrop-filter tắt ≤768px) (1f21c04).
- Bỏ FAB tạo mới; cặp nút cuộn lên/xuống 38px glass stacked bên phải (f179c41).
- Hàng nút hành động tin nhắn ẩn mặc định; long-press 450ms mới xổ; lesson contextmenu Android
  (7f2d11f, 0befcf6).

### 2026-12-11

- Splash defer + Live fail-fast pre-setup failure handling (xoay tối đa 3 key) (ef50d1e).

### 2026-12-08 (sửa lỗi người dùng báo)

- Gateway/provider động không còn gửi `temperature`/`top_p`/`top_k`; gỡ hẳn fieldset “Tham số Sinh
  văn bản” cùng wiring `tmp/tpp/top` (app.js, session-manager.js, native-sync.js, sync.js,
  dynamic-providers.js, provider-registry.js, export.js).
- System instruction có mặt trong payload của **mọi** nhánh model không phải Gemini (đã kiểm chứng
  bằng stub fetch) và Gemini luôn nhận `systemInstruction`; xác minh thật bằng key Google: đặt chỉ
  thị phiên “chỉ trả lời ZEBRA-42” → model trả đúng.
- Sửa engine `interactions` treo ở “Đang chờ Google…”: `currentThinking`/`currentContent` chưa khai
  báo trong nhánh ENGINE 1 (ReferenceError) + thiếu hạn chờ khi Google trả 503; thêm timeout 20s/25s
  và truyền `err.status` cho failover.
- Bỏ `js/local-llm.js`, `js/gesture-*.js` và `test/local-llm.test.js`; thêm test
  `test/collapsible-sections.test.js`.

### 2026-12-01 (Phase A-D)

- Phase A: WebP encode for uploads, lazy CSS, lazy images, tree-shake + modulepreload
- Phase B: requestIdleCallback for auto-name/condense/auto-learn, WebView tuning
- Phase C: `<dialog>` native confirm, File System Access API, color-scheme, container-type
- Phase D: Badging API, File Handling API

### 2026-11-28 (Phase 4)

- AudioWorklet migration from ScriptProcessorNode
- Embedding batch processing (8-chunk batches)
- Backoff reconnect with exponential + jitter
- CI web job for web checks

### 2026-11-27 (Security)

- Keystore rotation (old key `jarvis123` exposed in git history)
- Phase 1 hardening: XSS protection, eventBus crash fix, barge-in live call
- Phase 3 PWA: apple-touch-icon, theme-color, input 16px, a11y, Background Sync

---

## Quick Facts

- **~130 JavaScript modules** in `js/`
- **6 CSS files** for themed styling
- **7 large modals** loaded lazily via `modal-loader.js`
- **10 Google API keys** maximum in key pool
- **Gemini 4 Live** as the primary live conversation engine (dự phòng 3.8 Live)
- **IndexedDB database**: `JavissUltimateOS_DB`
- **PWA cache version**: `jarvis-ai-pwa-v175`
- **Android**: versionCode 175 / versionName 1.1.175 (CI APK tự tăng tag cao hơn)
- **Build**: esbuild bundles 32 modules into `dist/js/app.bundle.min.js`
