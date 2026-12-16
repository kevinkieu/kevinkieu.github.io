# TODO — Jarvis AI

## Roadmap tiếp theo (2026-12-16) — Cá nhân hóa hiện đại P1–P6

> Chi tiết + checklist từng mục: `MODERNIZATION-PLAN.md` mục 11. Nguồn: đề xuất DeepSeek (Sandbase)
> 2026-12-16, Tony rà soát/xếp thứ tự. Làm Cổng 0 trước, mỗi mục P một commit riêng.

- [ ] Cổng 0 — Retest thiết bị thật: gộp trùng trí nhớ + sync Gist 2 máy, Sidebar mobile, nhấn giữ
      tin nhắn, trích xuất/recall trí nhớ, Live Artifacts, citation, KG suggestion, bấm giờ Live,
      modal Max Care.
- [ ] P1 — Theme Studio + Dynamic Color (preset giao diện, trích màu từ ảnh nền, live preview).
- [ ] P2 — Bố cục & chế độ đọc (cỡ chữ, mật độ, kiểu bong bóng, Reader/Focus mode).
- [ ] P3 — Persona & Identity (tên/avatar trợ lý, persona preset, cách xưng hô).
- [ ] P4 — Voice & Motion (giọng TTS theo ngữ cảnh, sound pack, rung, animation level).
- [ ] P5 — Quick Actions & chế độ phiên (ghim lệnh, session mode chips).
- [ ] P6 — Trang chủ Bento (lưới thẻ widget ở màn hình phiên mới, nạp lười giữ fast-boot).
- [ ] P7 — AI tự học gu trả lời: GÁC LẠI, chỉ xét sau P1–P6 + trí nhớ test dữ liệu thật.

## Vừa hoàn thành (2026-12-16) — Bugfix Kho Tri Thức edit/save khi GoogleGenAI chưa tải (v1.1.180)

- [x] `js/rag.js`: thêm `ensureGenAI()` gọi lazy loader `window.ensureGoogleGenAI()` trước khi dùng
      SDK; áp dụng trong `getEmbedding`, `getEmbeddingsBatch`, `extractAndLearnMemory`,
      `extractPreviewFromSession`, `synthesizePersonaProfile`. `editMemory` đặt trạng thái nút "Đang
      tải thư viện..." → "Đang nhúng..." và chỉ báo lỗi nếu tải SDK thất bại. Thêm
      `test/rag-edit-memory.test.js` (2 test). Version 1.1.180. Tests 367/42 file.

> Cập nhật 2026-12-16. Việc nào xong thì gạch và ghi ngày; đừng để mục đã xong nằm ở đầu danh sách.

## Vừa hoàn thành (2026-12-16) — Bugfix gộp trí nhớ bia thực tế (v1.1.179)

- [x] `js/rag/memory-dedup.js`: guard mâu thuẫn số tổng quát hoá theo đơn vị (`NUMBER_UNITS`,
      `extractNumberUnits`): chỉ chặn khi cùng đơn vị + cùng vị trí (1 lít vs 2 lít, 20 năm vs 30
      năm); số khác đơn vị (2.5 lít / 20 năm / 2 thùng cho 5 người) là chi tiết. Rule `title-entity`
      tổng quát hoá: không yêu cầu tiêu đề giống hệt, chỉ cần cùng thực thể then chốt xuất hiện
      trong nội dung của cả hai (bia gộp "Thói quen uống bia" với "Sở thích nhậu bia"). Vẫn chặn
      whisky vs cà phê, thích vs không thích/ghét, số cùng đơn vị. `mergeMemoryTexts` giữ đủ chi
      tiết.
- [x] Thêm describe hồi quy bia exact (5 test) vào `test/memory-dedup.test.js`: gộp 3 thẻ bia exact
      còn 1 + giữ chi tiết, beer không gộp coffee, beer không gộp không thích/ghét, số cùng đơn vị
      lít/năm vẫn conflict. Cập nhật test whisky vs coffee (coffee variants gộp, whisky tách). Tests
      365/41 file. Version 1.1.179 (versionCode 179), `?v=179`, SW cache v179.
- [ ] Retest nút "Gộp mục trùng" với dữ liệu thật bản v1.1.179 và sync 2 thiết bị Android thật.

## Vừa hoàn thành (2026-12-16) — Bugfix gộp trí nhớ whisky thực tế (v1.1.178)

- [x] `js/rag/memory-dedup.js`: `compareMemories` thêm bằng chứng tiêu đề: tiêu đề chuẩn hoá giống
      hệt nhau + nội dung của cả hai cùng chứa thực thể then chốt của tiêu đề (ví dụ whisky) => gộp,
      áp dụng sau chặn mâu thuẫn. Không hạ ngưỡng cosine 0.80/0.92 + token >= 50% toàn cục. Ba thẻ
      exact (Sở thích uống rượu Whisky/whisky, nội dung lúc rảnh rỗi / review Việt Nam Gold King /
      Ballantines/Red Label/Teacher's) gộp còn 1; `mergeMemoryTexts` giữ đủ chi tiết. Vẫn chặn
      whisky vs cà phê (thực thể tiêu đề khác), thích vs không thích/ghét whisky (conflict), mâu
      thuẫn số.
- [x] Thêm 4 regression test exact vào `test/memory-dedup.test.js` (23 test): không vector + vector
      realistic gộp còn 1 và giữ chi tiết, không gộp coffee, không gộp không thích/ghét. Tests
      360/41 file. Version 1.1.178 (versionCode 178), `?v=178`, SW cache v178.
- [ ] Retest nút "Gộp mục trùng" với dữ liệu thật bản v1.1.178 và sync 2 thiết bị Android thật.

## Vừa hoàn thành (2026-12-16) — Bugfix gộp trí nhớ whisky tiếng Việt ngắn (v1.1.177)

- [x] Sửa `js/rag/memory-dedup.js`: tokenize chung, alias chính tả an toàn (`whiskey` → `whisky`,
      `coffee`/`cafe` → `caphe`, bigram `cà phê`), dùng token nội dung + tiêu đề đặc thù để tính độ
      phủ; đọc `text`/`content`/`title` ở `textOf`, `mergeMemoryRecords`, `findDuplicateClusters`;
      thêm `coerceVector`/`extractVector`/`vectorToArray` đọc `vector`/`embedding` dạng mảng, typed
      array, `{values}`, array-like, object khoá số, chuỗi JSON; tăng cường chặn mâu thuẫn khác tập
      phủ định (`không`/`ghét`); giữ ngưỡng cosine 0.80/0.92 + token chung >= 50%.
- [x] `js/rag.js`: `memoryVectorOf`/`toPlainVector` dùng chung cho so sánh, gộp và tái sử dụng
      vector; vẫn local, không gọi mạng khi so sánh; xoá mục thừa qua `deleteVectorItem`
      (tombstone).
- [x] Thêm 4 regression test vào `test/memory-dedup.test.js` (19 test): 3 bản ghi whisky thực tế
      khác ngày/tiêu đề/vector (thiếu, `embedding:{values}`, mảng thuần) gộp còn 1; whisky vs cà
      phê/caphe không gộp; chống mâu thuẫn thích/không thích/ghét; bản ghi legacy `.content` +
      vector hỏng/typed array/object khoá số. Tests 356/41 file; Playwright 37/37. Version 1.1.177
      (versionCode 177), `?v=177`, SW cache v177.
- [ ] Retest nút "Gộp mục trùng" và sync 2 thiết bị Android thật trên bản v1.1.177.

## Vừa hoàn thành (2026-12-16) — Bugfix RAG memory gần trùng (v1.1.176)

- [x] Thêm `js/rag/memory-dedup.js` (pure logic, lazy trong `LAZY` + `module-loader.js`): chuẩn hoá
      bỏ dấu, chặn mâu thuẫn phủ định/đối lập/số khác nhau, gộp exact/containment hoặc cosine >=
      0.80 + token nội dung chung >= 50% (>= 75% mạnh), cosine >= 0.92 vẫn cần >= 50% token chung;
      gộp text giữ chi tiết mới, merge records giữ bản cũ nhất/tiêu đề đặc thù/category.
- [x] `addMemoryItem` gộp lúc lưu (không gọi mạng để so sánh), cập nhật timestamp, chỉ nhúng lại khi
      nội dung đổi; bỏ pre-check trùng ở `extractAndLearnMemory` (chỉ 1 embedding/lần lưu);
      `editMemory` dùng `saveVectorItem`; nút **"🧹 Gộp mục trùng"** trong `partials/rag.html` gộp
      các mục đã có (xác nhận, báo kết quả, xoá mục thừa qua `deleteVectorItem` ghi tombstone);
      export API `findDuplicates`/`mergeDuplicates`.
- [x] Sync an toàn: `SyncMerge.mergeKnowledge` lọc `deletedVectorIds` hai phía, so
      `max(updatedAt, createdAt, timestamp)`, cùng timestamp khác nội dung giữ local + `localAhead`,
      Cloud còn mục tombstone => `prunedRemote`; `sync.js` dùng helper; backup JSON mang
      `deletedVectorIds`, import backup gộp tombstone trước `importKnowledge`.
- [x] Thêm `test/memory-dedup.test.js` (15 test: lưu whisky gần trùng còn 1 mục, whisky vs cà phê
      tách riêng, chống phủ định/năm sinh, giữ chi tiết, gộp mục trùng hiện có + tombstone, 0
      embedding khi so sánh, auto-learn 1 embedding, sync không hồi sinh). Tests 352/41 file;
      Playwright 37/37. Version 1.1.176 (versionCode 176), `?v=176`, SW cache v176.
- [ ] Retest nút "Gộp mục trùng" trên dữ liệu thật (bộ nhớ whisky) và sync 2 thiết bị Android thật.
      (Đã retest 2026-12-16 phát hiện lỗi và sửa ở v1.1.177; xem mục v1.1.177 phía trên.)

## Vừa hoàn thành (2026-12-16) — Bugfix Sidebar mobile (v1.1.175)

- [x] Hết nhấp nháy/repaint khi mở/đóng Sidebar trên Android WebView: bỏ transition `transform` (chỉ
      giữ `width` cho tablet/desktop) và đặt `transition: none` cho drawer mobile trong
      `css/style.css`; bỏ `onclick` trực tiếp trùng với delegation ở `js/app.js`; thêm
      `e2e/sidebar-mobile-instant.spec.js`. Tests 337/40 file; Playwright 37/37.

## Vừa hoàn thành (2026-12-16) — Wave 3B (Đợt 3B, hoàn thành theo ranh giới) — v1.1.174

- [x] **Trạng thái phiên/tin nhắn sang Svelte 5 reactive thật**:
      `src/svelte-island/session-store.svelte.ts` (`$state` cho
      `sessions`/`activeId`/`chatHistory`/`openTabs`/`sessionFilter` + bridge
      `window.__jarvisSessionStore` + `snapshotSessionValue` bằng `$state.snapshot`), gọi
      `installSessionBridge()` trong `main.ts` trước khi mount/app.js. Xoá shim
      `sessions`/`activeId`/ `chatHistory`/`openTabs` khỏi `js/globals.js` và shim `sessionFilter`
      khỏi `js/session-manager.js`; `renderSel()` delegate cho Svelte. Sidebar `#session-select` +
      `#session-msg-count` render bằng `$derived`. `database.js`/`sync.js` snapshot plain trước khi
      `put` vào IndexedDB. Test `test/wave3b-session-state.test.js` (2) + `e2e/wave3b.spec.js` (3):
      phiên 20 tin tải đủ qua fast-boot, lưu không cắt lịch sử, baked index
      `editMsg(18)`/`deleteMsg(19)` đúng, phiên legacy nguyên vẹn, Sidebar reactive. **Boundary**:
      `#tabs-container` và DOM tin nhắn (`chat-render.js` markdown/KaTeX/virtual
      scroll/long-press/action row/fact-check/citation/artifact preview) vẫn vanilla; các global
      khác vẫn ở `globals.js`; **fast-boot double render >15 tin giữ nguyên chủ ý** (không phải nợ:
      bảo vệ lịch sử; đã có test full restore/save/index).
- Tests 337 / 40 file; Playwright 37/37.

## Vừa hoàn thành (2026-12-16) — Wave 3A (Đợt 3A) — v1.1.173

- [x] **Observability Dashboard**: `js/observability.js` (classic, nạp sớm, không quét nặng lúc
      boot) + fieldset trong `partials/settings.html` — cold start (JarvisPerf/Navigation Timing),
      TTFT theo provider/model (count/avg/min/max/last, cap 40 cặp), đếm 429/503/failover cửa sổ 7
      ngày (cap 200 event), dung lượng ước lượng IndexedDB/SQLite OPFS/HNSW/localStorage đo khi mở
      dashboard, redact secret/privacy-safe, lưu localStorage `jarvis_observability_v1`, nút Làm
      mới/Xoá số liệu; `send-pipeline.js` gọi `recordTtft`/`recordError`/`recordFailover`. Test
      `test/observability.test.js`.
- [x] **Accent Color Picker, Message Grouping, View Transitions**: `js/accent-color.js` (preset +
      hex tùy chỉnh, lưu `jarvis_accent_color`, ghi đè design tokens theo light/dark/amoled/sepia,
      tự áp lại khi `theme-changed`) + UI trong Settings; `js/message-grouping.js` +
      `chat-render.js` /`session-manager.js`/`send-pipeline.js` gom tin cùng role bằng class
      `msg-group-*` (giữ action row, long-press, fact-check, citation chip);
      `js/view-transitions.js` + `theme-scheduler.js` + `main.ts` (feature-detect, fallback,
      reduced-motion, mobile guard). Test `test/ui-polish.test.js` + `e2e/wave3a.spec.js`.
- [x] **TypeScript strict riêng `src/svelte-island`**: thêm `tsconfig.app.json` (`strict: true`,
      `noEmit`, `allowJs`/`checkJs: false` cho biên JS), script `npm run typecheck:app`; sửa kiểu
      `steps` trong `main.ts`; `tsc -p tsconfig.app.json` xanh. Giới hạn: `tsc` chỉ kiểm tra file
      `.ts`/`.svelte.ts`, chưa kiểm tra script block trong `.svelte` (repo chưa có `svelte-check`);
      root `npm run typecheck` vẫn còn 4 lỗi baseline ở `js/app.js`/`js/globals.js` do `app.js` là
      module runtime nhưng bị tsc xếp vào global script.

## Vừa hoàn thành (2026-12-16) — Wave 2B (Đợt 2B) — v1.1.172

- [x] **Chip trích dẫn RAG/Web [1][2]**: `js/citations.js` chuẩn hoá nguồn thực tế đã truy xuất
      (URL/Web/RAG), `send-pipeline.js` tiêm danh sách nguồn + chỉ dẫn và lưu `msg.citations` /
      `citationsAt`; `chat-render.js` đổi marker thành chip `.citation-chip` (fallback dải Nguồn),
      bấm mở đoạn gốc/liên kết trong SidePanel tab "Xem trước" (modal fallback trên mobile);
      IndexedDB/fast-boot/backup mang theo, `SyncMerge` gộp theo `citationsAt`; tin không nguồn/tin
      cũ giữ nguyên. Test `test/citations.test.js` + `e2e/citations-extraction.spec.js`.
- [x] **Gợi ý trích xuất Knowledge Graph bán tự động cuối phiên dài**: `js/rag/extraction-ui.js`
      (lazy, khai báo `module-loader.js` + `LAZY` build-web) hiện thẻ gợi ý khi phiên >=12 tin
      (không gọi LLM/không tự lưu); `rag.js` tách `extractPreviewFromSession` / `saveExtractionPlan`
      dùng lại pipeline thủ công, modal duyệt facts/entities có checkbox, chỉ ghi IndexedDB v10 khi
      bấm Lưu; tôn trọng `jarvis_memory_tiers_enabled`, giữ lọc secret + confidence >=0.5. Test
      `test/extraction-suggestion.test.js` + E2E.

## Vừa hoàn thành (2026-12-16) — Wave 2A (Đợt 2A) — v1.1.171

- [x] **Live Artifacts tab trong SidePanel** (`SidePanel.svelte`): thêm tab "👁️ Xem trước" cạnh Ghi
      chú/Agent; iframe `sandbox="allow-scripts"` + `srcdoc` (không `allow-same-origin`), textarea
      tự lưu + nút ▶ Xem trước, nút 👁️ Xem trước trên tin nhắn/khối code HTML/SVG; CSP giữ nguyên.
      Test unit `test/artifact-preview.test.js` + E2E `e2e/artifact-preview.spec.js`.
- [x] **Lưu fact-check cùng tin nhắn**: `msg.factCheck` chuẩn hoá, lưu qua `saveToDB` (IndexedDB +
      SQLite song song + fast-boot snapshot, không đổi schema), khôi phục badge khi render lịch sử,
      tin cũ không có factCheck load y nguyên; backup/export + Gist sync mang theo và merge theo
      `checkedAt` (không mất dữ liệu). Test `test/fact-check-persistence.test.js` + `sync-merge`.

## Vừa hoàn thành (2026-12-15) — Wave 1 (Đợt 1) — v1.1.170

- [x] Vá 5 test E2E đỏ (composer-panel, sw.spec) — mở menu "…" trước khi bấm; thêm CSS dropdown; sửa
      `window.JarvisAgent` bị ghi đè bởi agent-loop. Playwright 26/26.
- [x] Phase 7 slice 2: inline style → class token (ChatView/Sidebar + 192 class `.u-*` cho
      partials), focus trap 13 modal `role="dialog"` (Tab/Escape/restore), CSP giữ `unsafe-inline`
      kèm lý do cụ thể.
- [x] Icon SVG inline sprite (Lucide, 1.75px) thay emoji header/sidebar/composer.
- [x] Bỏ "v3.3 Mobile", nhãn phiên bản đọc động từ meta thật.
- [x] Composer mobile gọn: chip phụ vào action sheet "+" (desktop giữ nguyên).
- [x] Model Picker popover (lọc, nhóm provider, badge Vision/Reasoning/Fast, key status).

## Vừa hoàn thành (2026-12-15) — Phase 7 Hardening (slice 1): CSP + accessibility + visual regression

- [x] **CSP siết chặt** (`index.html`, v1.1.169): `default-src 'self'`; `script-src` chỉ CDN
      `https://esm.sh` (phần còn lại đã vendor); `style-src` bỏ `https:`; thêm `font-src`,
      `form-action 'none'`, `frame-src 'self'`. Giữ `unsafe-inline` (inline handler/polyfill/style),
      `wasm-unsafe-eval` (wa-sqlite/hnswlib), `connect-src https:` (provider động + Gist/search).
- [x] **Accessibility**: aria-label cho nút icon-only (header, Live, panel, sync/translate),
      aria-label cho 13 `role="dialog"`, chip màu phiên thành `<button>` (bàn phím), `Escape` đóng
      modal, tăng tương phản `--text-muted` nền sáng & sepia đạt WCAG AA.
- [x] **Visual regression**: `e2e/visual-regression.spec.js` (3 ảnh mobile 390×844, Playwright sẵn
      có, baseline kèm theo). Không thêm dependency.
- [x] Phase 7 còn lại: focus trap đầy đủ cho modal, gỡ dần `unsafe-inline`, at-rest encryption full,
      ADRs/Storybook. (observability dashboard + E2E mở rộng đã làm ở Wave 3A 2026-12-16, v1.1.173.)

## Vừa hoàn thành (2026-12-14) — Boot optimization round 1+2 + Memory Tiers/Knowledge Graph

- [x] **Boot optimization round 1** (082d5d9, 2026-12-14): splash ẩn ở app-shell ready + skeleton
      `#chat-container` (fallback 8s); first history render trên main thread, bỏ markdown worker
      (`window.__jarvisBootRender`); `getAllDataJson` loại `jarvis_sessions_backup`; bỏ warm-up
      `genai.mjs` 1.07MB (lazy khi gửi Google đầu); script tag sqlite/migration/keystore/key-storage
      bỏ, dynamic import khi dùng; flag migration `jarvis_huanmu_checked_v1`; `syncBackupFromMain`
      defer idle. Release v1.1.252.
- [x] **Boot optimization round 2** (46c5720, 2026-12-14, user-directed qua OpenCode):
      `Cache-Control: immutable` cho asset tĩnh trong `shouldInterceptRequest`; offload
      `jarvis_sessions_backup` ra `sessions_backup.json` (async atomic write, read fallback prefs,
      `setItem` redirect); fast-boot snapshot `jarvis_fast_boot_session` (metadata + 15 tin cuối)
      render ngay rồi đồng bộ IndexedDB; `storage/sqlite.js` vào build-web LAZY. Cold start giờ
      nhanh (trước
  > 10s splash), người dùng xác nhận.
- [x] **Memory Tiers + Knowledge Graph** (f25c14d + b3e7fe3, 2026-12-14, Phase 3 remainder):
      IndexedDB v9→v10 additive stores `memory_episodes`/`memory_facts`/`kg_entities`/`kg_edges`;
      pure logic `js/rag/memory-graph.js`; nút trích xuất thủ công trong Knowledge modal tab "Trí
      nhớ & Đồ thị" (Gemini Flash Lite, JSON-only, drop confidence <0.5, secret regex filter, không
      auto-extract); retrieval 1-hop tiêm `[Trí nhớ dài hạn]` cap ~1500 ký tự trong send-pipeline;
      flag `jarvis_memory_tiers_enabled`; backup JSON export/import bao gồm
      episodes/facts/entities/edges; **Gist sync đã tích hợp** (b3e7fe3: payload
      memoryEpisodes/memoryFacts/kgEntities/kgEdges, union theo id, timestamp mới hơn thắng, máy
      rỗng không xoá dữ liệu bên kia, payload legacy được chấp nhận). Tests 268/31.

## Vừa hoàn thành (2026-12-13) — Live/Phiên dịch + cầu nối native + UI glass + long-press menu

- [x] **Live default model `models/gemini-4-live`** (dự phòng `models/gemini-3.8-live`):
      `thinkingConfig.thinkingLevel = MINIMAL` (chỉ 4-live), camera qua `realtimeInput.video` (bỏ
      `mediaChunks`), bỏ `temperature` khỏi setup, giữ mini-bar khi xoay key. (a94cb82, 2026-12-13)
- [x] **Chẩn đoán Google chặn Live từ browser/WebView (1006)** với cả raw key lẫn ephemeral token;
      kết luận browser/PWA Live không kết nối được; hiện rõ "chỉ chạy trong app Android", không xoay
      key (f894363, 2026-12-13).
- [x] **Cầu nối WebSocket gốc OkHttp** trong `MainActivity` (`window.JarvisNativeWs`) + adapter
      `window.createLiveWebSocket` trong `js/globals.js`; `live.js`/`translate.js` dùng adapter;
      Tavily fallback key nhúng trong `js/search.js` (user key ưu tiên); sửa `toolResponse` shape
      `{id, name, response:{result}}`. (57ae640, 2026-12-13)
- [x] **Cúp máy Live không tự gọi lại** — gỡ handler trước khi close (85c548c, 2026-12-13).
- [x] **Phiên dịch trực tiếp nâng lên Gemini 4 Live mặc định** (7067784, 2026-12-13): 3.8 dự phòng,
      3.5 preview giữ, migration pref `jarvis_translate_model_pref_v2`. Người dùng xác nhận OK.
- [x] **Tăng tốc kết nối Live/Phiên dịch trên Android** (f305d8e, 2026-12-13): raw-key URL, micro +
      URL song song (`window.geminiLiveConnectUrl`). Chờ người dùng đo lại thời gian.
- [x] **UI glassmorphism hiện đại** (1f21c04, 2026-12-13): tokens light/dark, fake-glass trên phone,
      `backdrop-filter` tắt ≤768px. Người dùng duyệt.
- [x] **Bỏ FAB tạo mới nổi**, cặp nút cuộn lên/xuống 38px glass stacked bên phải (f179c41,
      2026-12-13).
- [x] **Hàng nút hành động tin nhắn ẩn mặc định** (7f2d11f + 0befcf6, 2026-12-13): long-press 450ms
      mới xổ; desktop hover/right-click; chạm ra ngoài/Esc đóng; bỏ qua `contextmenu` trong 1s sau
      long-press. Chờ retest trên phone.

## Vừa hoàn thành (2026-12-11) — Splash defer + Live fail-fast pre-setup

- [x] **Splash defer + Live fail-fast pre-setup failure handling** (ef50d1e, 2026-12-11): xoay tối
      đa 3 key khi Live thất bại ở bước tiền-setup; defer splash.

## Còn chờ người dùng kiểm tra (2026-12-16)

- [ ] Retest Sidebar mobile trên thiết bị Android thật sau fix v1.1.175 (mở/đóng tức thời, hết nhấp
      nháy/repaint).
- [ ] Trích xuất trí nhớ từ một phiên thật + recall ở phiên mới (memory tiers).
- [ ] Retest menu nhấn giữ tin nhắn trên phone sau fix `0befcf6`.
- [ ] Đo lại thời gian kết nối Live sau `f305d8e` (raw-key + micro song song).
- [ ] Xác nhận styling modal Max Care trên phone.

## Lộ trình hiện đại hóa (trạng thái 2026-12-16, Waves 1–3B xong/push; Wave 4 ngừng hẳn)

- [x] Phase 0 ✅, Phase 1 ✅.
- [x] Phase 2 ✅ đóng 2026-12-15: design tokens v1.1.163, Sidebar island v1.1.164, ChatView island
      v1.1.165 (Tailwind v4 thật chưa gắn, island dùng CSS variables). Hotfix boot WebView cũ
      v1.1.166–168 (polyfill, guard onclick, target es2018, splash failsafe, thứ tự nạp island cho
      tabs/sidebar), chờ sếp cài APK CI mới nhất xác nhận.
- [x] Phase 3 ✅ đóng 2026-12-15: fact-check pipeline xong (v1.1.162), Pyodide bỏ theo quyết định
      của sếp (memory tiers + knowledge graph + Gist sync đã xong).
- [x] Phase 7 ✅ slice 1 xong 2026-12-15 (v1.1.169): CSP siết chặt, accessibility
      (aria-label/contrast/Escape/chip bàn phím), visual regression mobile. Slice 2 xong 2026-12-15
      (v1.1.170): inline style → class token, focus trap 13 modal, giữ `unsafe-inline` kèm lý do.
      Wave 3A 2026-12-16 (v1.1.173): Observability Dashboard cục bộ, Accent Picker, Message
      Grouping, View Transitions, TypeScript strict `src/svelte-island`.
- ⛔ Phase 4 (Voice local) và Phase 6 (Capacitor/Tauri): NGỪNG HẲN 2026-12-15.
- ⛔ Phase 5 (Sync/backend Cloudflare Workers + D1, mã hoá E2E thay Gist, backup `.jarvis` ZIP,
  BiometricPrompt, Android Share Intent, lớp LiveProvider): NGỪNG HẲN 2026-12-16 theo xác nhận anh
  Huân; không phải nợ. Gist sync vẫn là cơ chế đồng bộ.
- Còn: at-rest encryption full; Storybook/ADRs (không bắt buộc). Observability và E2E mở rộng đã
  xong Wave 3A/3B.

Thứ tự khuyến nghị tiếp theo:

Xem mục Lộ trình tiếp theo bên dưới.

## Lộ trình tiếp theo (cập nhật 2026-12-16, theo đề xuất Gemini, đã bỏ tool-calling)

Jarvis là trợ lý cá nhân, không phải coding agent. Sếp quyết định bỏ hẳn vụ nâng cấp agent native
tool calling / MCP Streamable HTTP, không đưa vào kế hoạch. Tính đến 2026-12-16: **Đợt 1, 2A, 2B,
3A, 3B đã xong và push** (3A `7343102`, 3B `8f4d4ec`); Wave 3B giữ ranh giới Svelte store cho state
phiên/tin nhắn, Sidebar session list Svelte, globals shim removed, vanilla message rendering +
fast-boot double render giữ nguyên. Smart Model Router `/auto` bỏ hẳn; Đợt 4/Wave 4 (Cloudflare
Workers + D1/E2E thay Gist, backup `.jarvis` ZIP, BiometricPrompt, Android Share Intent,
LiveProvider) anh Huân xác nhận không làm; Gist sync vẫn là cơ chế đồng bộ. Phase 4/6 và native tool
calling tiếp tục ngừng hẳn. Sidebar mobile v1.1.175 cần retest thiết bị thật.

### Đợt 1 — Nhanh, thấy rõ ngay

- [x] Vá 5 test E2E đỏ (composer-panel, sw.spec: nút đã dời vào #header-more-panel). ✅ 2026-12-15,
      v1.1.170: mở menu "…" trước khi bấm, giữ assertion; thêm CSS dropdown + sửa
      `window.JarvisAgent` bị ghi đè; Playwright 26/26.
- [x] Phase 7 slice 2: chuyển inline style sang class CSS tokens, focus trap 13 modal, gỡ dần
      unsafe-inline khỏi CSP. ✅ 2026-12-15, v1.1.170: ChatView/Sidebar → class token; partials →
      192 class `.u-*` (`css/inline-migrated.css`); focus trap (Tab/Escape/restore) trong
      `js/app.js`; `unsafe-inline` giữ lại kèm lý do chi tiết trong comment CSP.
- [x] Icon SVG đồng nhất (nét 1.75px kiểu Lucide, inline sprite) thay emoji header/sidebar/composer.
      ✅ 2026-12-15, v1.1.170.
- [x] Bỏ nhãn v3.3 Mobile cũ trong ChatView (hoặc đồng bộ động theo version thật). ✅ 2026-12-15:
      đọc `meta[name=jarvis-app-version]`, `bump-version.js` đồng bộ meta + package.json.
- [x] Gom gọn composer mobile: chip phụ vào nút + (action sheet), chỉ lộ Đính kèm/Web/RAG. ✅
      2026-12-15: nút "+" action sheet (Kho tri thức, TTS, Bản tin, Dịch, Đồng bộ); desktop giữ
      nguyên.
- [x] Model Picker popover: lọc nhanh, nhóm provider, badge Vision/Reasoning/Fast, quota/key pool.
      ✅ 2026-12-15: `<select id="model-select">` vẫn là nguồn state/persistence/event.

### Đợt 2A — Trải nghiệm lõi (phần đầu)

- [x] Live Artifacts tab trong SidePanel: iframe sandbox xem HTML/CSS/SVG/biểu đồ AI tạo. ✅
      2026-12-16, v1.1.171: tab "Xem trước" + `sandbox="allow-scripts"` `srcdoc`, nút Xem trước trên
      tin nhắn/khối code HTML/SVG; CSP không đổi.
- [x] Lưu fact-check xuống IndexedDB/SQLite cùng tin nhắn (hiện chỉ ở RAM). ✅ 2026-12-16, v1.1.171:
      `msg.factCheck` + `saveFactCheckResult` → `saveToDB`, khôi phục badge khi load,
      backup/export + Gist sync merge theo `checkedAt`; tin cũ load y nguyên.

### Đợt 2B — Trải nghiệm lõi (phần sau, chạm luồng trả lời/trí nhớ)

- [x] Chip trích dẫn RAG/Web [1][2], bấm mở đoạn gốc trong SidePanel. ✅ 2026-12-16, v1.1.172:
      `js/citations.js` + `send-pipeline.js` lưu `msg.citations`, `chat-render.js` render chip,
      SidePanel tab Xem trước hiện đoạn gốc/link (modal mobile fallback), sync merge theo
      `citationsAt`.
- [x] Gợi ý trích xuất Knowledge Graph bán tự động cuối phiên dài, duyệt preview trước khi lưu. ✅
      2026-12-16, v1.1.172: `js/rag/extraction-ui.js` (lazy) + `rag.js` tách preview/save, modal
      duyệt facts/entities, chỉ lưu khi bấm duyệt, tôn trọng flag + secret filter +
      confidence >=0.5.

### Đợt 3A — Vận hành và giao diện

- [x] Observability Dashboard: cold start, TTFT theo provider/model, lỗi 429/503/failover, dung
      lượng SQLite/IndexedDB/HNSW. ✅ 2026-12-16, v1.1.173: `js/observability.js` + Settings
      section + `send-pipeline.js` hooks; local-only, cap/redact, clear/reset, test
      `observability.test.js`.
- [x] Accent Color Picker, Message Grouping, View Transitions khi đổi theme/mở panel. ✅ 2026-12-16,
      v1.1.173: `js/accent-color.js`, `js/message-grouping.js`, `js/view-transitions.js` +
      `theme-scheduler.js`/`main.ts`/`chat-render.js`/`session-manager.js`/`send-pipeline.js`;
      `test/ui-polish.test.js` + `e2e/wave3a.spec.js`.
- [x] TypeScript strict riêng cho `src/svelte-island` (`tsconfig.app.json`). ✅ 2026-12-16,
      v1.1.173: `strict: true`, `npm run typecheck:app` xanh; chỉ áp cho file `.ts`/`.svelte.ts`,
      chưa có `svelte-check` cho markup `.svelte`.

### Đợt 3B — Chuyển danh sách tin nhắn (rủi ro cao, làm sau cùng)

- [x] **Hoàn thành theo ranh giới (v1.1.174)** — chuyển trạng thái phiên/tin nhắn sang Svelte
      reactive thật (`$state`/`$derived`): `src/svelte-island/session-store.svelte.ts` + bridge
      `window.__jarvisSessionStore`; xoá shim `sessions`/`activeId`/`chatHistory`/`openTabs` ở
      `js/globals.js` và `sessionFilter` ở `js/session-manager.js`; Sidebar session select + msg
      count reactive. Test data-safety `test/wave3b-session-state.test.js` + `e2e/wave3b.spec.js`.
      Boundary: tabs + DOM tin nhắn vẫn vanilla; các global khác giữ ở `globals.js`; **fast-boot
      double render >15 tin giữ nguyên chủ ý** (bảo vệ lịch sử; không phải nợ).
- [x] **Chủ ý giữ fast-boot double render >15 tin** (không bỏ): chỉ bỏ khi chứng minh restore đủ
      `chatHistory` + sửa baked index trước mọi thao tác save; hiện đã có test full
      restore/save/index sau render, nhưng chưa đổi flow preview nên vẫn giữ double render cho an
      toàn.

### Ngừng hẳn — không phải nợ

- Phase 4 (Voice local) và Phase 6 (Capacitor/Tauri): ngừng hẳn theo quyết định của sếp 2026-12-15.
- Agent native tool calling / MCP Streamable HTTP: bỏ hẳn, Jarvis không dùng để code.
- Smart Model Router /auto: bỏ hẳn theo quyết định của sếp 2026-12-16.
- Đợt 4 (Sync Cloudflare Workers + D1/E2E thay Gist, backup .jarvis ZIP, BiometricPrompt, Android
  Share Intent, lớp LiveProvider): anh Huân đã confirm không làm ngày 2026-12-16, không phải nợ.

## Vừa hoàn thành (2026-12-08) — Engine `interactions` treo + system instruction cho mọi nhánh

- [x] **System instruction không còn bị bỏ sót**: bỏ mọi guard `if (compatSI)` / `if (dynamicSI)` —
      gateway/provider động/Explabs luôn có
      `messages[0] = { role: 'system', content: getDynamicSI() }`, Gemini luôn gửi
      `systemInstruction` (stream + interactions), agent có fallback `DEFAULT_SI`. Thêm 2 test trong
      `test/agent-chat.test.js` (payload gateway có SI; có fallback mặc định). Đã kiểm chứng thật:
      đặt chỉ thị phiên “chỉ trả lời ZEBRA-42” → Gemini 3.6 Flash trả đúng. (2026-12-08)
- [x] **Engine `interactions` treo ở “⏳ Đang chờ Google…”**: hai nguyên nhân — (1)
      `currentThinking`/`currentContent` dùng trong nhánh ENGINE 1 nhưng chưa khai báo
      (`ReferenceError`, nên trả lời 200 vẫn không hiện chữ; khối `catch` của ENGINE 2 cũng dính);
      (2) Google trả `503 UNAVAILABLE (high demand)` sau ~40s mà app không có hạn chờ nào. Đã sửa:
      khai báo biến ở phạm vi dùng chung, thêm `withGoogleTimeout` (20s/lần gọi, ngắt request, lỗi
      `status: 504`) + `nextChunkWithTimeout` (25s không có chunk), và truyền `err.status` cho
      `switchToFailoverModel`. Kiểm chứng thật: 20s sau tự chuyển Gemini 3.5 Flash Lite và trả lời;
      engine `stream` cũng failover đúng khi Flash Lite trả 503. (2026-12-08)

## Vừa hoàn thành (2026-12-08) — Nhóm lỗi người dùng báo + xác minh trên localhost

- [x] **Gateway không gửi tham số sinh nữa**: body OpenAI-compatible chỉ còn
      `model`/`messages`/`stream`/`max_tokens` (+ reasoning) — bỏ `temperature`/`top_p`/`top_k`
      (`js/send-pipeline.js`, `js/agent/agent-chat.js`). Đây là cách chốt thay cho hướng "chỉ gửi
      top_p/top_k khi model khai báo" + tự gỡ tham số khi bị 400 (đã thử, đã gỡ bỏ);
      `COMPAT_STRIPPABLE_PARAMS` chỉ còn tham số thật sự có trong body. Fieldset "🎛️ Tham số Sinh
      văn bản" (slider `#temperature`/`#top-p`/`#top-k`) **đã gỡ hẳn** vì không lượt gọi nào dùng
      (Gemini cũng không đọc slider), kèm toàn bộ wiring: `DOM.temp/topP/topK` (`js/app.js`),
      `s.tmp/tpp/top` (`js/session-manager.js`, `js/native-sync.js`), setting `temperature` trong
      `js/sync.js` và `temperature/topP/topK` trong `updateModel()` (`js/dynamic-providers.js`). Dọn
      nốt: bỏ `temperature/topP/topK` khỏi metadata 22 model (`js/provider-registry.js` + mapping
      của `js/dynamic-providers.js` + fingerprint Gist trong `js/sync.js`), và
      `sanitizeSessionForBackup()` (`js/export.js`) xoá `tmp/tpp/top` khỏi backup JSON. Android
      native không có tham chiếu nào.
- [x] **`#model-select` thiếu optgroup "🌐 Experiential Labs"**: `syncMissingBuiltins()` trong
      `js/dynamic-providers.js` bổ sung provider/model built-in còn thiếu trong localStorage cũ (một
      lần theo tag `jarvis_builtin_sync_tag`); model Explabs vẫn được nhận diện qua
      `window.EXPLABS_MODELS`. (2026-12-08)
- [x] **Section Cài đặt không gập**: `makeCollapsibleSection()` đặt `max-height` tường minh + rule
      CSS `.collapsible-content-wrapper.collapsed` trong `css/style.css`. (2026-12-08)
- [x] **Thanh nổi "Svelte / SQLite off"** đã bỏ khỏi `src/svelte-island/App.svelte` (island
      rebuild); trạng thái feature flag nay là câu `SQLite: ON/OFF` trong fieldset SQLite/OPFS
      (`#sqlite-flag-status`, cập nhật bởi `wireSqliteMigrationUI`). (2026-12-08)
- [x] **Xác minh thủ công trên localhost (http://127.0.0.1:8125)**: optgroup Explabs có đủ 3 model;
      không còn thanh nổi; Ctrl+K palette chạy; Cài đặt: 16/16 fieldset gập/mở được (42px → 0 → 42)
      và lưu trạng thái; câu SQLite ON/OFF đổi đúng; body gửi thật chỉ có
      `model, messages, stream, max_tokens, reasoning_effort` cho model động, NVIDIA và Explabs.
      (2026-12-08)
- Lưu ý khi test local: Service Worker chuẩn hoá cache key `?v=` nên phải unregister SW + xoá cache
  (hoặc hard reload) mới thấy JS mới.

## Vừa hoàn thành (2026-12-08) — Phase 3 (nối agent vào chat thật)

- [x] `js/agent/agent-chat.js`: resolve provider/key (gateway hoặc Google aux), `makeLLM`
      non-streaming (timeout 60s, abort), `runTurn` (registry ưu tiên island), `formatStepsHtml`.
- [x] `js/send-pipeline.js`: nhánh `/agent <mục tiêu>` + Agent mode sau offline queue; có ảnh/tệp
      thì chuyển chat thường (không bỏ ảnh); lưu history/saveToDB/scheduleAutoSync như lượt thường.
- [x] UI: toggle Agent mode ở tab Agent (`SidePanel.svelte`), lệnh Command Palette, CSS trace.
- [x] Build: `build-web.mjs` copy `js/agent/*` vào `dist/` (tạo cả thư mục con).
- [x] Test: `test/agent-chat.test.js` 7 test + `e2e/agent-mode.spec.js` 2 test. (2026-12-08)

## Vừa hoàn thành (2026-12-08) — Phase 1 (parity) + Phase 2 (Composer/multi-pane) + Phase 3 (hybrid/agent)

- [x] `test/session-store-parity.test.js`: parity read-path SQLite/IDB (flag on/off), round-trip ký
      tự đặc biệt, delete, fallback OPFS lỗi — 5 test. Phase 1 khép lại. (2026-12-08)
- [x] `src/svelte-island/store.svelte.ts`: rune store dùng chung (`uiStore`, `subscribeUI`,
      `snapshot`, persist width/open, `PANEL_LIMITS`). (2026-12-08)
- [x] `Composer.svelte` mount `#composer-root`, giữ id `#user-input`/`#send-button`; gửi qua
      CustomEvent `jarvis:composer-send`; vanilla chuyển `DOM.input`/`DOM.sendBtn` sang lazy getter.
      (2026-12-08)
- [x] `SidePanel.svelte` mount `#side-panel-root`: panel phải resizable (desktop), tab Ghi chú +
      Agent, toggle bằng `#btn-toggle-side-panel` và lệnh Command Palette. (2026-12-08)
- [x] `js/rag/hybrid-search.js`: RRF + BM25 + recency + `hybridRank` weighted-sum — 16 test; wire
      `applyHybridRerank` vào `js/rag.js` (worker + main path, tắt bằng `window.__useHybridRRF`).
      (2026-12-08)
- [x] `js/agent/tool-registry.js`, `agent-loop.js`, `mcp-tools.js`: registry + loop thuần (LLM tiêm
      từ ngoài), tool an toàn (`calculate` không eval), MCP bridge `window.JarvisAgent` — 20 test.
      (2026-12-08)
- [x] E2E `e2e/composer-panel.spec.js` (composer gửi được, panel toggle, tab Agent chạy tool) — toàn
      bộ Playwright 15/15, vitest 226/226, typecheck/lint 0 lỗi. (2026-12-08)
- [x] Phase 2 đóng 2026-12-15 (tokens + Sidebar + ChatView island).
- [x] Phase 3 (phần đã làm): memory tiers + knowledge graph (f25c14d, 2026-12-14).
- [x] Phase 3 đóng 2026-12-15: fact-check xong, Pyodide bỏ.
- [x] **Nối `window.JarvisAgent.runAgent` vào luồng chat thật**: `/agent <mục tiêu>` + Agent mode
      (`js/agent/agent-chat.js`), trace từng bước trong bong bóng chat + tab Agent, lưu history như
      lượt chat thường; 7 unit test + 2 E2E `e2e/agent-mode.spec.js`. (2026-12-08)
- [x] Persist trace agent xuống disk (localStorage, `js/agent/agent-trace-store.js`, giới hạn 100
      entry/30 ngày, redact secret) — 2026-12-15, v1.1.161, tests 276/32.

## Vừa hoàn thành (2026-12-07) — Phase 1.1 hiện đại hóa (keystore + vector index)

- [x] `js/crypto/key-storage.js`: adapter mã hoá key at-rest (passphrase opt-in, migration
      plain→encrypted). (2026-12-07)
- [x] `js/rag/vector-index.js`: HNSW (hnswlib-wasm) wrapper, fallback brute-force. (2026-12-07)
- [x] Test: key-storage (4), vector-index (1) — xanh. (2026-12-07)
- [x] UI passphrase + migrate button trong Cài đặt (wireKeystoreUI). (2026-12-07)
- [x] Wire HNSW vào rag.js searchSimilarVectors (vendored lib). (2026-12-07)
- [ ] Persist HNSW index (hiện rebuild mỗi search).
- [x] Vendor wa-sqlite → `assets/vendor/wa-sqlite/` (synced). (2026-12-07)
- [x] `js/storage/sqlite.js` rewritten: OPFS VFS register, openOpfsDb, exec/query/close, SCHEMA_V1,
      applySchema, meta helpers. (2026-12-07)
- [x] `js/storage/migration-importer.js`: one-shot IDB→SQLite (sessions+messages, vectors→memories,
      files, tts, FTS rebuild, meta flag). (2026-12-07)
- [x] Test migration-importer (skip if unsupported) — xanh. (2026-12-07)
- [x] UI migration button + status trong Cài đặt (wireSqliteMigrationUI). (2026-12-07)
- [x] `js/storage/session-store.js` strangler shim IDB↔SQLite + feature flag `jarvis_use_sqlite` +
      toggle trong Cài đặt. (2026-12-07)
- [x] Persist HNSW index (save/load `jarvis_hnsw.idx` + meta `jarvis_hnsw_meta_*`). (2026-12-07)
- [x] `decryptStoredKeys` decrypt toàn bộ provider (Google/OR/EL/NV/CO). (2026-12-07)
- [ ] Vendor wa-sqlite + hnswlib-wasm vào assets/vendor cho production.

## Vừa hoàn thành (2026-12-07) — Phase 1 hiện đại hóa (data layer, nền tảng)

- [x] `js/crypto/keystore.js`: encrypted keystore AES-GCM + PBKDF2 (at-rest cho API key).
      (2026-12-07)
- [x] `js/storage/idb.js`: IndexedDB facade async (CRUD) — swap point cho SQLite. (2026-12-07)
- [x] `js/storage/migrations.js`: migration runner versioned (up/down). (2026-12-07)
- [x] `js/storage/opfs.js`: OPFS probe + helpers. (2026-12-07)
- [x] `js/storage/sqlite.js`: wa-sqlite + OPFS adapter POC (lazy, browser-only). (2026-12-07)
- [x] Test: keystore (4), idb (1, fake-indexeddb), migrations (3) — xanh. (2026-12-07)
- [ ] Swap IndexedDB → SQLite/OPFS cho sessions/messages (Phase 1.1, cần migration importer).
- [ ] HNSW vector index (hnswlib-wasm) tích hợp vào RAG.
- [ ] Encrypted keystore wire vào api-keys.js (thay localStorage plain).

## Vừa hoàn thành (2026-12-08) — Sửa lỗi người dùng báo cáo (đợt 2)

- [x] **compatRes is not defined**: khai báo `compatRes`/`compatErrText`/`compatBase`/`compatUrl`
      nằm trong `try` (block-scoped) → `catch (compatErr)` truy cập → ReferenceError "compatRes is
      not defined" khi provider compat (OpenRouter/Cohere/Explabs/dynamic) gặp lỗi. Đã đưa khai báo
      ra ngoài try. (2026-12-08)

## Vừa hoàn thành (2026-12-08) — Sửa lỗi người dùng báo cáo

- [x] **Header buttons "không phản hồi" + TTS báo "mất mạng" + Gemini báo lỗi CDN**: nguyên nhân là
      Service Worker trả `image/webp` cho `genai.mjs` và `Failed to fetch` cho mọi `/partials/*` và
      `/assets/*` chưa cache (do `clone.headers.set('sw-cached-at', …)` ném
      `TypeError: Headers are immutable` trong `sw.js` → `.catch` fallback sai). Đã bỏ mutation
      headers, bump cache v111. (2026-12-08)
- [x] **Copy nút tin nhắn không hoạt động**: `copyRawText` chỉ tồn tại trong `js/export.js` (nạp
      lười) → ReferenceError. Định nghĩa global `copyRawText` trong `js/globals.js`. Test E2E copy
      clipboard xanh. (2026-12-08)
- [x] **Chuyển tab luôn tải tin từ đầu**: `content-visibility: auto` +
      `contain-intrinsic-size: 140px` trên `.message-container` làm sai `scrollHeight` (ước lượng
      140px/tin) → đã gỡ (khôi phục fix 2026-12-01), test scroll đến đáy OK. (2026-12-08)
- [x] E2E Playwright 11/11 (thêm test SW enabled cho 6 nút header + test copy), unit 185 xanh.
      (2026-12-08)

## Vừa hoàn thành (2026-12-07) — Phase 2.2 hiện đại hóa (ConfirmModal Svelte)

- [x] `src/svelte-island/ConfirmModal.svelte` + `confirm-store.ts` (queue-based, thay thế
      confirm-modal.js vanilla). (2026-12-07)
- [x] `island` override `window.appConfirm`/`appPrompt` (strangler; vanilla làm fallback).
      (2026-12-07)
- [x] E2E Playwright 4/4 passed (delete session qua Svelte modal). (2026-12-07)
- [x] `npm run build:island` vào `build:web`; bundle bundle còn 660KB budget. (2026-12-07)

## Vừa hoàn thành (2026-12-07) — Phase 2.1 hiện đại hóa (Command Palette)

- [x] `src/svelte-island/commands.ts`: 8 lệnh (phiên mới, tìm kiếm, cài đặt, sync Gist, toggle web
      search, toggle SQLite, migrate, RAG). (2026-12-07)
- [x] `src/svelte-island/CommandPalette.svelte`: Ctrl/Cmd+K, fuzzy filter, ↑↓/Enter/Esc, overlay.
      (2026-12-07)
- [x] E2E Playwright: command palette mở/đóng OK (4/4 passed). (2026-12-07)

## Vừa hoàn thành (2026-12-07) — Phase 2.0 hiện đại hóa (Svelte island)

- [x] Cài svelte 5 + @sveltejs/vite-plugin-svelte; `svelte.config.js`. (2026-12-07)
- [x] `src/svelte-island/App.svelte` + `main.ts`: island status pill (SQLite on/off). (2026-12-07)
- [x] `vite.island.config.ts` build → `assets/vendor/jarvis-svelte.js` + `.css` (~78KB).
      (2026-12-07)
- [x] Mount vào `index.html` (`#svelte-root`), `npm run build:island`. (2026-12-07)

## Vừa hoàn thành (2026-12-07) — Phase 0 hiện đại hóa (infra)

- [x] Vite dev server + scripts `dev`/`dev:host`/`build:vite`, `vite.config.ts` (HMR cho ESM, serve
      classic script nguyên). (2026-12-07)
- [x] `js/message-search.js`: inverted index nhẹ (tokenize, AND/OR, score, highlight, JSON
      roundtrip) — bước đệm trước SQLite FTS5. (2026-12-07)
- [x] `js/mcp-client.js`: MCP client minimal (JSON-RPC 2.0 over HTTP: initialize, tools/list,
      tools/call, resources). (2026-12-07)
- [x] Test: `test/message-search.test.js` (6), `test/mcp-client.test.js` (3) — xanh. (2026-12-07)
- [ ] Storybook + component gallery — hoãn đến Phase 2 (khi có Svelte components).
- [ ] MiniSearch dependency — thay bằng inverted index tự viết (không thêm dep).
- [ ] Wire message-search/MCP vào UI — Phase 3.

## Vừa hoàn thành (2026-12-02) — Hiện đại hóa UI / PWA / Chat

- [x] Design System trong `css/style.css`: tokens màu/semantic/radius/shadow/transition, 3 theme
      Light/Dark/Sepia, sidebar 3 chế độ (drawer / thu gọn / cố định), modal full-screen mobile,
      focus-visible, prefers-reduced-motion/contrast, print styles. (2026-12-02)
- [x] Bottom Navigation 5 tab (Chat, TTS, Tri thức, Cài đặt, Đồng bộ) + FAB "Tin nhắn mới" trên
      mobile, kèm handler trong `index.html`. (2026-12-02)
- [x] FAB không còn bị input panel che: đặt `bottom: 200px` (đo tại 390×844 → FAB bottom 644 < input
      top 652). (2026-12-02)
- [x] Tab RAG xuống 2 hàng trên mobile (`css/rag.css` flex-wrap), hết cắt ngang. (2026-12-02)
- [x] Hết khoảng trống lớn giữa khung nhập và Bottom Nav: `safe-area-inset-bottom` chỉ còn cộng một
      lần (token `--bottom-nav-height`), panel cách nav đúng 10px. (2026-12-02)
- [x] PWA: `sw.js` v108 (cache cleanup, background sync, periodic briefing sync, push, offline
      fallback), `manifest.json` 5 App Shortcuts + display_override + file handlers mở rộng.
      (2026-12-02)
- [x] Chat: Virtual Scroll IntersectionObserver (batch 20, buffer 200px) trong `chat-render.js`;
      thinking `<details>` mặc định thu gọn. (2026-12-02)
- [x] Offline queue tự flush khi có mạng (`FLUSH_OFFLINE_QUEUE`, `__jarvisSendQueuedMessage`).
      (2026-12-02)
- [x] Test local xanh (63 file JS, check-models, check-map, không console error), gửi thật Gemini
      3.5 Flash Lite SSE 200; sync 82 asset Android; commit `665fcfb`, push `main`. (2026-12-02)

## Vừa hoàn thành (2026-12-01) — Scroll fix & Tối ưu APK / Khởi động

- [x] Sửa lỗi chuyển phiên bị nhảy scroll lên giữa lịch sử chat: gỡ `content-visibility: auto` trên
      `.message-container`, thêm `__switchSeq` chống race và `pinChatToBottom()` trong
      `js/session-manager.js`. (2026-12-01)
- [x] Android APK: đổi `.commit()` → `.apply()` trong `MainActivity.kt`, thêm
      `resConfigs "vi", "en"` vào `build.gradle`, nén icon `mipmap-*` và `icon-192`/`icon-512` sang
      WebP lossless, loại `icon-180.png` khỏi APK `assets/`. (2026-12-01)
- [x] Giảm tải khởi động: tách `#settings-modal`, `#max-medication-modal` (+ `#max-form-modal`),
      `#daily-briefing-modal` sang `partials/`, lazy-load `medication.js` / `live.js` /
      `briefing.js` / `export.js` + CSS phụ, và gộp 16 script `CLASSIC` pre-module thành
      `classic.bundle.min.js`. (2026-12-01)

## Đang ưu tiên

### 1. 💻 LLM local & offline

- [x] ~~Ollama local~~ — đã gỡ toàn bộ (2026-11-26), không dùng nữa.
- [x] ~~WebLLM / WebGPU (zero-install trong trình duyệt)~~ — **đã gỡ 2026-12-08** cùng
      `js/local-llm.js`, `js/gesture-manager.js`, `js/gesture-settings.js` (chốt: AI luôn qua
      cloud). Optgroup "🧠 Offline (WebLLM)", lệnh `/local`, `ensureLocalLLM` trong Cài đặt và
      `autoLocalOffline` trong send-pipeline đã bỏ theo; model `local:*` không còn tồn tại.
- [x] ~~Phase 4 — Bộ định tuyến model (`/auto`)~~ — bỏ hẳn theo quyết định chủ dự án 2026-12-16
      (Smart Model Router không còn trong kế hoạch).

### 2. 🎙️ Giọng nói

- [ ] Wake word on-device thật sự (`@picovoice/porcupine-web` hoặc tương đương) + AudioWorklet, thay
      cho việc phải bấm nút / dùng Quick Settings Tile.
- [ ] VAD chính xác hơn (silero-vad WASM), tự ngắt sau ~1.5s im lặng, tự thêm dấu câu.
- [x] Kiểm tra lại barge-in: đang đọc TTS mà người dùng nói thì cắt ngay và bắt đầu lượt mới.
      (2026-11-27: đã sửa — barge-in trước đây chết im lặng do module scope; nay rebind qua
      appendFn.)

### 3. 🧠 Trí nhớ & chống bịa

- [x] Gộp trùng khi lưu trí nhớ (`addMemoryItem` so text chuẩn hoá + cosine ≥ 0.93).
- [x] Ghi nhớ nhanh bằng lệnh chat `/remember <nội dung>`.
- [x] Phân cấp trí nhớ: session summary → topic cluster → knowledge graph — đã làm
      2026-12-14/2026-12-16: stores `memory_episodes`/`memory_facts`/`kg_entities`/`kg_edges`
      (IndexedDB v10), trích xuất thủ công + gợi ý bán tự động Wave 2B, retrieval 1-hop, Gist sync
      union-by-id. (còn tự động nền không làm theo quyết định.)
- [x] Fact-check câu trả lời (claim extraction → search → badge) — 2026-12-15, v1.1.162, tests
      292/33; ✅ 2026-12-16 Wave 2A đã persist xuống IndexedDB/SQLite cùng tin nhắn + khôi phục
      badge.
- [ ] RAG nâng cao còn lại: chunk theo ngữ nghĩa, cross-encoder re-ranker (đã có hybrid BM25 +
      cosine + recency và trích dẫn nội tuyến [1][2] Wave 2B).

## Kỹ thuật / nợ dọn dẹp

- [x] ~~`npm run typecheck` đỏ vì `checkJs: false`~~ — đã bật `checkJs: true`, đưa `types/**/*.d.ts`
      vào `include` và sửa hết lỗi: hiện `tsc --noEmit` = 0 lỗi.
- [x] ~~Test chép lại logic thay vì chạy mã production~~ — `search/extract/blob/markdown.worker` giờ
      nạp chính file trong `js/`; thêm `test/sanitize.test.js`, `test/sync-merge.test.js`.
- [x] Tách `DOM.sendBtn.onclick` (~2.500 dòng) thành `js/send-pipeline.js` (Giai đoạn 5).
- [x] Dọn `js/app.js` thành shell (~1.727 dòng) + module
      helper/session/hands-free/TTS/native-sync/offline-ui (Giai đoạn 1-4, 6).
- [x] Service Worker: precache lấy đúng danh sách asset mà `index.html` của bản đang chạy tham chiếu
      (`STATIC_ASSETS` chỉ còn vỏ + CSS), nên bản dist không còn precache 15 file 404 và bản root
      không còn precache tràn 59 file. Fallback `escapeHtml` của `chat-render.js` không còn là
      no-op. (2026-11-30)
- [x] `persona-config.js` đã có test riêng (`test/persona-config.test.js`).

- [x] Phase 1 security hardening (2026-11-27): XSS (session/file/doc/medication names), eventBus
      off() crash, barge-in dead code, Explabs 2 nguồn sự thật, không mirror secret sang native
      bridge, whitelist import backup JSON, RAG editMemory ghi đúng trường vector, debug-overlay
      escapeHtml no-op + vòng lặp gesture shake.
- [x] Rotate keystore (2026-11-27): key ký release cũ lộ công khai → tạo key mới, cập nhật 4 GitHub
      Secrets, CI build APK mới, dọn git history (xoá keystore + build.gradle chứa mật khẩu khỏi mọi
      commit, xoá 142 tag, force-push).
- [x] Phase 3 PWA (2026-11-27): apple-touch-icon PNG thật (iOS), theme-color động, input 16px,
      overscroll-behavior, manifest hiện đại (id relative, orientation any, maskable tách), a11y
      (role/aria-label/prefers-reduced-motion), Background Sync + Notification infra, cache v97,
      ?v=82 cho 4 CSS còn thiếu. `on*`/style nguy hiểm) và áp dụng cho chat render, stream renderer,
      briefing, export PDF/Word, prompt library, tên tệp đính kèm; thêm CSP trong `index.html`; sửa
      `escapeHtml` trong `markdown.worker.js` (trước đây là no-op nên `data-code` bị vỡ).
- [x] Phase 4 hiệu năng (2026-11-28): AudioWorklet cho Live Call (fallback ScriptProcessor),
      embedding batch (`getEmbeddingsBatch`, lô 8 chunk), backoff reconnect (exponential + jitter
      cho fetch Gist), CI web job (`web-checks.yml`), stack Android (sdk 35, AGP 8.5.2, Gradle 8.7,
      Kotlin 1.9.24, appcompat/webkit/material mới). Cache v98.
- [x] Khóa WebView bridge: chỉ nạp từ `https://appassets.androidplatform.net`, chặn điều hướng
      remote trong WebView (mở bằng trình duyệt), chỉ cấp Micro/Camera cho origin nội bộ, tắt
      `allowFileAccess`/universal access/third-party cookie/cleartext, validate tên tệp + MIME khi
      lưu file, `MedicationAlarmReceiver` đặt `exported=false`.
- [x] Smart Sync: hợp nhất THEO TỪNG TIN NHẮN (`js/sync-merge.js`) thay vì chọn cả phiên theo số
      lượng; ghi IndexedDB trong một transaction (clear + put) để không mất dữ liệu khi lỗi; thuốc
      có `updatedAt` + tombstone `jarvis_deleted_med_ids`, lịch sử uống thuốc có tombstone riêng nên
      không hồi sinh từ Cloud.
- [x] Android: sửa thứ tự tham số `saveBase64File(base64, filename, mime)`; release build luôn được
      ký (keystore riêng, không có thì debug key) và CI kiểm tra bằng `apksigner`; thêm Kotlin
      plugin nên `JarvisTileService` thực sự được biên dịch; Tile mở Live Call hands-free thay vì
      wake word đã gỡ; Gradle 8.2 yêu cầu JDK 17 (không chạy JDK 25).
- [x] Build/test: `build:web --check` giờ build thật vào thư mục tạm; `dist/` có đủ file
      (`sanitize.min.js`, `sync-merge.min.js`, `rag.worker.js`); Service Worker tự dò asset từ
      `index.html`, precache từng file và chuẩn hoá cache key `?v=`.
- [x] Tối ưu: RAG dùng `js/rag.worker.js` khi kho ≥ 400 mục (fallback main thread), render lịch sử
      song song vào fragment rồi gắn một lần.
- [x] Dọn asset: `icon.png` (1,3 MB ảnh nguồn) không còn bị đóng gói vào APK/dist; bỏ chặn zoom
      trong viewport để tăng accessibility.

## Vừa hoàn thành (2026-11-29) — Fix Orcarouter / Gateway / Global Context

- [x] Sửa `ReferenceError: compatRes is not defined` — `let compatRes`/`compatErrText` nằm trong
      `try` (block-scoped) nên `catch` anh em không thấy; đã đưa ra trước `try`. (commit 70cab02)
- [x] 429 `free_rate_limited` (Orcarouter) = hạn chế vĩnh viễn → bỏ retry 3 lần, báo lỗi ngay.
- [x] Global Context không mất: thêm `jarvis_global_context` vào backup JSON (`export.js`) +
      auto-sync Gist debounce 2s khi nhập (`api-keys.js`). Nội dung cũ đã mất — nhập lại 1 lần.
- [x] `normalizeCompatBaseUrl` bỏ đuôi `/chat/completions` — dán cả endpoint đầy đủ cũng chạy đúng.
      (commit 784d49e)
- [x] Cập nhật `CHANGELOG.md`, `boicanhduan.json`, `TODO.md`.

## Vừa hoàn thành (2026-11-29) — UI Polish + Accessibility + Native feel

- [x] Tier 1 UI polish: focus rings, micro-animations an toàn, toast slide-in, empty states, loading
      skeleton, message bubble polish (css/style.css).
- [x] Tier 4 Accessibility: `:focus-visible` outlines, `prefers-reduced-motion` override.
- [x] Tier 5 Native feel: haptic feedback khi gửi tin / xóa tin / xóa phiên (navigator.vibrate).
- [x] ~~Tier 2/3: virtual scroll + thêm theme (Sepia)~~ — đã làm 2026-12-02 (xem mục đầu).
- [ ] Tier 2/3 còn lại: message grouping, sticky header, accent color picker — để sau.

## Vừa hoàn thành (2026-11-29) — LLM/infra

- [x] Single source of truth cho `AUX_FALLBACK_MODELS`: `rag.js`, `briefing.js`, `hands-free.js`,
      `session-manager.js`, `dynamic-providers.js` đọc từ `window.AUX_FALLBACK_MODELS` thay vì
      hardcode.
- [x] Thêm `thinkingConfig: { thinkingLevel: 'minimal' }` cho 11 tác vụ phụ Flash Lite.
- [x] Fallback loop `AUX_FALLBACK_MODELS` cho Prompt Enhance + YouTube summary (sidebar + share
      target).
- [x] `auxGoogleKey` (Google key) cho auto-name / RAG learn / trích xuất từ khóa khi model chính là
      compat gateway.
- [x] Tính năng "tìm kiếm": input chứa "tìm kiếm" + toggle search bật → Gemini 3.5 Flash Lite trích
      xuất từ khóa → search → nạp cho model chính.
- [x] SRI (sha384) cho CDN lazy-libs; build hash cache busting ở `build:web`; sửa proxy NVIDIA/Kilo
      ESM.
- [x] Cập nhật `CHANGELOG.md`, `boicanhduan.json`, `TODO.md`.

## Vừa hoàn thành (2026-11-26)

- [x] Sửa luồng Gist Cloud: máy mới đồng bộ 2 chiều kéo được API key, base URL của provider động và
      Global Context. `js/sync.js`: D2 bỏ qua key không có ở Cloud, fallback Global Context từ
      top-level settings, manual pull lưu localStorage. Android assets đã sync.

## Vừa hoàn thành (2026-11-30) — Hiệu năng khởi động + APK bundle + fix regression

- [x] Tách 4 modal nặng (TTS, Phiên dịch 2 màn hình, Kho tri thức/RAG, Đồng bộ Gist) sang
      `partials/*.html` nạp theo nhu cầu qua `js/modal-loader.js`. `index.html` 172KB → 125KB, DOM
      node khởi động 1311 → 916. (commit 6717750)
- [x] SW precache tối giản: bỏ module lazy (rag/sync/tts/translate) + chỉ precache 2 CDN lib cần cho
      chat (`marked`, `@google/genai`), bỏ ~1.5MB tải sẵn; thêm nhánh network-first cho
      `/partials/*.html`. Cache v103 → v104.
- [x] APK ship bản bundle: `scripts/sync-web-assets.js --source dist`, `build-apk.yml` và
      `web-checks.yml` chạy `npm run build:web` rồi sync từ dist/ (34 file thay vì 79 raw JS).
- [x] Sửa regression: `build-web.mjs` `CLASSIC` thiếu 10 script cổ điển (chat-ui-helpers, ui-notify,
      session-manager, hands-free, message-tts, native-sync, offline-queue-ui, confirm-modal,
      backoff, send-pipeline) → 404 → mất phiên/tin nhắn và menu không hoạt động trên Android/web.
      Đã verify bằng Playwright (0 lỗi JS, sessions load). (commit bc4a721)
- [x] C.2/C.3/C.4: KaTeX + highlight CSS lazy (loại 2 link chặn render khỏi `<head>`), genai
      `fetchpriority="high" → "low"`, backdrop-filter `blur(8px) → 4px` ở live.css/translate.css.
      (commit a9cee3e)
- [x] Cập nhật `boicanhduan.json`, `CHANGELOG.md`, `TODO.md`.

## Hiệu năng & hiện đại (Phase A–D) — hoàn thành 2026-12-01

- [x] **Phase A (nhẹ/nhanh):** WebP encode cho upload ảnh, lazy CSS (live/tts/translate/rag), lazy
      images, tree-shake + modulepreload trong build, content-visibility cho `.message-container`.
- [x] **Phase B (nhanh):** requestIdleCallback cho auto-name/condense/auto-learn, WebView tuning
      (render priority, offscreenPreRaster, hardwareAccelerated).
- [x] **Phase C (hiện đại):** `<dialog>` native cho confirm-modal, File System Access API cho
      downloadBlob, color-scheme theo theme, container-type cho message container.
- [x] **Phase D (PWA APIs):** Badging API (offline queue count), File Handling API (manifest +
      launchQueue).
- [x] Cập nhật `boicanhduan.json`, `CHANGELOG.md`, `TODO.md`, cache buster, sync assets, build web.

## Ghi chú vận hành

- `npm run sync-assets` sau mỗi lần sửa `js/` / `css/` (mirror sang `android/app/src/main/assets`).
- `npm run check-models`, `npm run check-assets`, `npm run check-map` trước khi commit.
- Thêm model/provider mới: xem quy tắc bắt buộc trong `AGENTS.md` (ảnh + mã hoá key + sync Gist).
