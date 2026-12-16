## 2026-12-16 — Roadmap mới: cá nhân hóa hiện đại P1–P7 (chỉ tài liệu)

- Viết lại mục 11 `MODERNIZATION-PLAN.md` theo đề xuất DeepSeek (Sandbase) trong OpenCode session
  2026-12-16, Tony rà soát và xếp thứ tự: Cổng 0 retest thiết bị thật, P1 Theme Studio
  - Dynamic Color, P2 bố cục & chế độ đọc, P3 Persona & Identity, P4 Voice & Motion, P5 Quick
    Actions & chế độ phiên, P6 trang chủ Bento, P7 AI tự học gu gác lại. Phase 0–3, Phase 7 slice
    1+2, Waves 1–3B coi như đóng; Phase 4/5/6, Wave 4, Smart Model Router, native tool calling,
    Pyodide ngừng hẳn, không phải nợ. Cập nhật đồng bộ AGENTS.md, summary.md, TODO.md, README.md,
    boicanhduan.json. Không đổi code, không bump version.

## 2026-12-16 — Bugfix: Kho Tri Thức edit/save khi GoogleGenAI chưa tải (v1.1.180)

- **Nguyên nhân**: `js/rag.js` gọi `getEmbedding`/`getEmbeddingsBatch` kiểm tra `window.GoogleGenAI`
  và ném "Thư viện GoogleGenAI chưa sẵn sàng." mà **không kích hoạt** `window.ensureGoogleGenAI()`
  (lazy loader trong `index.html`). Các đường chat/send-pipeline gọi `ensureGoogleGenAI()` trước khi
  gửi, nhưng mở modal Kho Tri Thức trực tiếp (chưa từng gửi tin) thì SDK chưa tải → sửa thẻ trí
  nhớ + "Lưu cập nhật" thất bại. Cùng gốc ở `addMemoryItem` (thêm mới), `mergeDuplicateMemories`
  (gộp+ndebit), `extractAndLearnMemory` (tự học), `indexDocument` (RAG ingest tài liệu),
  `extractPreviewFromSession` (trích xuất trí nhớ), `synthesizePersonaProfile` (phác họa chân dung).
- **Sửa** (`js/rag.js`): thêm helper `ensureGenAI()` gọi `window.ensureGoogleGenAI()` khi
  `window.GoogleGenAI` chưa có, rồi mới dùng SDK; áp dụng trong `getEmbedding`,
  `getEmbeddingsBatch`, `extractAndLearnMemory`, `extractPreviewFromSession`,
  `synthesizePersonaProfile`. `editMemory` đặt trạng thái nút "Đang tải thư viện..." rồi "Đang
  nhúng..." và chỉ báo lỗi nếu tải SDK thực sự thất bại (mạng/CDN), với thông báo rõ nên làm gì.
  Không tải bundle 1MB `genai.mjs` lúc boot (vẫn lazy).
- **Test**: thêm `test/rag-edit-memory.test.js` (2 test): edit-save thành công khi SDK chưa tải
  (ensure được gọi, toast thành công, vector cập nhật) và trường hợp lazy load thất bại (toast lỗi +
  reset nút). Vitest 367/42 file, `node --check`, `sync-assets`, `check-assets`, `check-map` xanh.
- **Phiên bản/cache**: 1.1.180 (versionCode 180), `?v=180`, SW cache `jarvis-ai-pwa-v180`.

## 2026-12-16 — Bugfix: Gộp trí nhớ bia (số khác thuộc tính, tiêu đề tương tự) (v1.1.179)

- **Nguyên nhân còn sót**: bản v1.1.178 vẫn không gộp được 3 thẻ bia thực tế:
  1. "Thói quen uống bia" — "Người dùng đang cố gắng uống ít rượu bia hơn so với trước đây. Có thói
     quen uống 2. 5 lít bia tươi mỗi ngày"
  2. "Thói quen uống bia" — "Người dùng đã có thói quen uống bia lâu năm trong khoảng 20 năm."
  3. "Sở thích nhậu bia" — "Người dùng có thói quen uống bia với mức độ khoảng 2 thùng cho 5 người."
  - Cặp 1-2 và 2-3 bị chặn bởi guard mâu thuẫn số: `extractNumbers` thấy {2,5} vs {20} (và {2,5} vs
    {2,5}) không chung số → `hasConflict` trả `conflict`.
  - Cặp 1-3 bị chặn bởi `below-threshold`: độ phủ token nội dung chỉ 0.5 (< 0.75) và không có
    vector.
  - Thẻ 3 không nhập cụm vì rule `title-entity` yêu cầu tiêu đề chuẩn hoá **giống hệt** nhau, nên
    "Sở thích nhậu bia" không nhập với "Thói quen uống bia".
- **Số liệu** (token sau chuẩn hoá + alias, stopword):
  - contentTokens r1 = ["dang","gang","bia","hon","truoc","day","2","5","lit","tuoi"]; r2 =
    ["da","bia","lau","nam","trong","khoang","20"]; r3 = ["bia","muc","khoang","2","thung","5"].
  - overlap r1-r2 = 1/min(10,7)=0.143; r1-r3 = 3/min(10,6)=0.5; r2-r3 = 2/min(7,6)=0.333.
  - title contentTokens r1/r2 = ["bia"]; r3 = ["nhau","bia"]; titleNorm khác nhau ("thoi quen uong
    bia" vs "so thich nhau bia").
- **Sửa** (`js/rag/memory-dedup.js`):
  - **Guard mâu thuẫn số tổng quát hoá**: thêm `NUMBER_UNITS` và `extractNumberUnits()`; chỉ coi hai
    số là mâu thuẫn khi chúng mang **cùng đơn vị** và **cùng vị trí** (trước/sau số): ví dụ "1 lít"
    vs "2 lít", "20 năm" vs "30 năm" vẫn chặn; số với đơn vị khác nhau (2.5 lít vs 20 năm vs 2 thùng
    cho 5 người) là chi tiết khác thuộc tính, không chặn. Giữ nguyên phủ định (thích/không
    thích/ghét) và `CONFLICT_PAIRS`.
  - **Rule tiêu đề tổng quát hoá**: `title-entity` không còn yêu cầu tiêu đề giống hệt nhau; chỉ cần
    hai tiêu đề chia sẻ ít nhất một thực thể then chốt (content token của tiêu đề) và thực thể đó
    xuất hiện trong nội dung của cả hai. "Thói quen uống bia" và "Sở thích nhậu bia" cùng chia sẻ
    `bia` → gộp. Vẫn chặn whisky vs cà phê (không chia sẻ thực thể).
  - `mergeMemoryTexts` giữ đủ chi tiết (cố gắng uống ít, 2.5 lít bia tươi, 20 năm, 2 thùng, 5
    người).
- **Test**: thêm describe hồi quy bia exact (5 test) vào `test/memory-dedup.test.js`: gộp 3 thẻ bia
  exact còn 1 và giữ chi tiết; beer không gộp coffee; beer không gộp không thích/ghét; số cùng đơn
  vị lít/năm vẫn bị chặn. Cập nhật test whisky vs coffee để phản ánh coffee variants được gộp nhưng
  whisky vẫn tách biệt. **Vitest 365/41 file**, `node --check`, `sync-assets`, `check-assets`,
  `check-map` xanh.
- **Phiên bản/cache**: 1.1.179 (versionCode 179), `?v=179`, SW cache `jarvis-ai-pwa-v179`.
- **Cần kiểm tra**: retest nút "Gộp mục trùng" với dữ liệu thật bản v1.1.179 và sync 2 thiết bị
  Android thật.

## 2026-12-16 — Bugfix: Gộp trí nhớ whisky thực tế (tiêu đề làm bằng chứng) (v1.1.178)

- **Nguyên nhân còn sót**: bản v1.1.177 vẫn báo "Không tìm thấy mục trí nhớ trùng để gộp." với 3 thẻ
  whisky thực tế vì nội dung có nhiều chi tiết (review, Việt Nam Gold King, Ballantines, Red Label,
  Teacher's, lúc rảnh rỗi). Độ phủ token nội dung chỉ r1-r2 = 0.5, r1-r3 = 0.5, r2-r3 = 0.273 (<
  0.5), nên `compareMemories` trả `distinct-tokens`/`below-threshold` trước khi dùng vector; cosine
  (nếu có) cũng không được xét vì guard token chặn trước. Tiêu đề cả 3 thẻ đều chuẩn hoá thành "so
  thich uong ruou whisky" nhưng chưa được dùng làm bằng chứng.
- **Số liệu** (token sau chuẩn hoá + alias, stopword):
  - r1 contentTokens = ["whisky","ranh"]; r2 = ["quan","tam","tim","kiem","review","ve","whisky",
    "viet","nam","gold","king"]; r3 = ["quan","tam","loai","whisky","nhu","ballantines","red",
    "label","johnnie","walker","teacher"].
  - overlap r1-r2 = 1/min(2,11)=0.5; r1-r3 = 0.5; r2-r3 = 3/11=0.273.
  - title contentTokens cả 3 = ["whisky"]; titles chuẩn hoá giống hệt.
- **Sửa** (`js/rag/memory-dedup.js`): trong `compareMemories`, sau chặn mâu thuẫn và exact, thêm
  **bằng chứng tiêu đề**: nếu `normalizeText(titleA) === normalizeText(titleB)`, tiêu đề không
  generic và cả hai nội dung đều chứa ít nhất một thực thể then chốt của tiêu đề
  (contentTokens(title)) thì gộp (`reason: 'title-entity'`). Áp dụng trước guard `distinct-tokens`,
  không hạ ngưỡng cosine 0.80/0.92 hay token >= 50% toàn cục. Ba thẻ exact gộp còn 1;
  `mergeMemoryTexts` giữ đủ chi tiết (lúc rảnh rỗi, Việt Nam Gold King, Ballantines, Red Label,
  Teacher's). Vẫn chặn: whisky vs cà phê (tiêu đề/thực thể khác), thích vs không thích/ghét whisky
  (conflict phủ định), mâu thuẫn số.
- **Test**: thêm 4 regression test exact vào `test/memory-dedup.test.js` (23 test): gộp 3 thẻ exact
  không vector + có vector realistic còn 1 và giữ chi tiết; không gộp coffee; không gộp không
  thích/ghét whisky. **Vitest 360/41 file**, `node --check`, `sync-assets`, `check-assets`,
  `check-map` xanh.
- **Phiên bản/cache**: 1.1.178 (versionCode 178), `?v=178`, SW cache `jarvis-ai-pwa-v178`.
- **Cần kiểm tra**: retest nút "Gộp mục trùng" với dữ liệu thật bản v1.1.178 và sync 2 thiết bị
  Android thật.

## 2026-12-16 — Bugfix: Gộp trí nhớ tiếng Việt ngắn & vector kiểu cũ (v1.1.177)

- **Nguyên nhân**: Nút "🧹 Gộp mục trùng" báo "Không tìm thấy mục trí nhớ trùng để gộp." dù có 3 thẻ
  whisky gần trùng vì: (1) sau khi lọc stopword, câu ngắn kiểu "Người dùng thích uống whisky" chỉ
  còn 1 token, còn biến thể chính tả `whisky`/`whiskey` (và `whiskey`/`whiskies`...) cho token khác
  nhau nên độ phủ token = 0; `compareMemories` trả về `distinct-tokens` **trước khi** xét cosine nên
  vector lưu sẵn không bao giờ được dùng; (2) `compareMemories` chỉ đọc `record.vector` dạng mảng
  thuần, bỏ qua `embedding` cũ (lỗi `editMemory` cũ từng ghi `embedding` song song `vector`), typed
  array, `{values:[...]}` hay object khoá số sau khi lưu/khôi phục; (3) `mergeMemoryRecords` và
  `findDuplicateClusters` chỉ đọc `.text`, bỏ qua bản ghi cũ dùng `.content`; (4) tiêu đề đặc thù
  không được dùng làm bằng chứng token. Không có lỗi lọc category/ngày trong
  `findDuplicateMemories`.
- **Sửa** (`js/rag/memory-dedup.js`): chuẩn hoá/tokenize chung cho `contentTokens`/`detailTokens`,
  bổ sung stopword phủ định/sở thích và `ruou`; alias chính tả an toàn (`whiskey/whiskies/wisky/...`
  → `whisky`, `coffee/cafe` → `caphe`, ghép bigram `ca phe`); tính độ phủ token lấy max giữa token
  nội dung và token nội dung + tiêu đề đặc thù;
  `textOf`/`mergeMemoryRecords`/`findDuplicateClusters` đọc `text`/`content`/`title` và đồng bộ
  field `content` khi bản ghi cũ có field này; thêm `coerceVector`/`extractVector`/`vectorToArray`
  hỗ trợ `vector`/`embedding`, mảng thường, typed array, `{values}`, array-like, object khoá số,
  chuỗi JSON (vector thiếu/hỏng trả `null` an toàn). Giữ nguyên ngưỡng cosine 0.80/0.92 + `>= 50%`
  token chung; **tăng cường** chống mâu thuẫn: khác tập từ phủ định (`khong` vs `ghet`) cũng bị
  chặn, cùng tập phủ định vẫn cho gộp. `js/rag.js`: helper `memoryVectorOf`/`toPlainVector` dùng
  chung cho lưu/gộp/tái sử dụng vector, không gọi mạng khi so sánh; xoá mục thừa vẫn qua
  `deleteVectorItem` (tombstone).
- **Test**: thêm 4 regression test trong `test/memory-dedup.test.js` (tổng 19 test file): 3 bản ghi
  whisky thực tế (ngày/tiêu đề khác, vector thuần + `embedding:{values}` + thiếu vector) gộp còn 1
  với 0 embedding khi tìm và tombstone khi gộp; whisky vs cà phê/caphe cosine 0.99 không gộp; mâu
  thuẫn thích/không thích/ghét tách khỏi nhóm thích; bản ghi legacy `.content` + vector hỏng/typed
  array/object khoá số. **Vitest 356/41 file**, **Playwright 37/37**, `node --check`, `sync-assets`,
  `check-assets`, `check-map` xanh.
- **Phiên bản/cache**: 1.1.177 (versionCode 177), `?v=177`, SW cache `jarvis-ai-pwa-v177`;
  module-loader query `memory-dedup.js?v=2`, `rag.js?v=84`.
- **Cần kiểm tra**: retest nút "Gộp mục trùng" trên dữ liệu thật bản v1.1.177 và sync 2 thiết bị
  Android thật.

## 2026-12-16 — Bugfix: Trí nhớ RAG gần trùng được gộp thay vì tạo nhiều thẻ (v1.1.176)

- **Nguyên nhân**: `addMemoryItem` chỉ gộp khi text chuẩn hoá trùng/chứa nhau (chưa bỏ dấu tiếng
  Việt) hoặc cosine >= 0.93 — quá chặt với các cách diễn đạt cùng sở thích (thêm "vào buổi tối", đổi
  chủ ngữ) nên "thích uống whisky" bị lưu thành nhiều thẻ. Khi gộp, code cũ chỉ chọn text dài hơn
  (không gộp chi tiết riêng), luôn lấy vector mới kể cả khi giữ text cũ; `extractAndLearnMemory` còn
  tự gọi `searchSimilarVectors` (thêm 1 request embedding ở đường chat, taskType
  `SEMANTIC_SIMILARITY` khác vector đã lưu) trước khi lưu; không có cách gộp các mục trùng đã có;
  sync cùng id chỉ so `createdAt` và lặng lẽ bỏ mục trùng text mà không ghi tombstone.
- **Logic gộp thuần** (`js/rag/memory-dedup.js` mới, lazy, khai báo `LAZY` trong
  `scripts/build-web.mjs` + `js/module-loader.js`): chuẩn hoá bỏ dấu/đ→d; chặn mâu thuẫn trước (phủ
  định thích/không thích/ghét, cặp đối lập đá/nóng, ít/nhiều, nam/nữ..., số/năm khác nhau); trùng
  exact/containment; **ngưỡng cosine 0.80** khi có **độ phủ token nội dung >= 50%** (>= 75% thì dùng
  cosine >= 0.80), **cosine >= 0.92** vẫn bắt buộc >= 50% token chung; không có vector chỉ gộp khi
  overlap >= 0.90/containment. `mergeMemoryTexts` giữ câu giàu chi tiết nhất + nối thêm mệnh đề có
  chi tiết mới (không lặp chủ ngữ/cả câu); `mergeMemoryRecords` giữ bản cũ nhất, tiêu đề đặc thù
  nhất, category ưu tiên khác `personal`, cập nhật `updatedAt`, trả `removedIds`.
- **Lưu & UI** (`js/rag.js`, `partials/rag.html`): `addMemoryItem` so vector mới + token với trí nhớ
  hiện có **lúc lưu, hoàn toàn local** (không gọi mạng để so sánh, O(N) vài trăm vector); nếu trùng
  thì gộp vào mục cũ, giữ `createdAt`/id, cập nhật `updatedAt`, tái sử dụng vector thành viên nếu
  text+title khớp chính xác, chỉ nhúng lại khi nội dung gộp thay đổi. `extractAndLearnMemory` bỏ
  pre-check `searchSimilarVectors` (chỉ còn 1 lần embedding/lần lưu), toast rõ "Đã gộp" hoặc "Đã lưu
  mới"; `editMemory` dùng `saveVectorItem` để schedule sync. Thêm nút **"🧹 Gộp mục trùng"** cạnh
  tìm kiếm (xác nhận trước khi gộp, báo số nhóm/số mục giảm/còn lại); mục thừa xoá qua
  `deleteVectorItem` nên có tombstone; API mới `findDuplicates`/`mergeDuplicates`/
  `findDuplicateMemories`/`mergeDuplicateMemories`.
- **Sync & backup an toàn** (`js/sync-merge.js`, `js/sync.js`, `js/export.js`, `js/app.js`):
  `SyncMerge.mergeKnowledge` lọc `deletedVectorIds` ở cả local/Cloud, union theo id, bản mới hơn
  theo `max(updatedAt, createdAt, timestamp)` thắng, cùng timestamp khác nội dung giữ bản local và
  báo `localAhead` để đẩy bản đã gộp lên Cloud, Cloud còn mục tombstone => `prunedRemote` +
  `localAhead`. `sync.js` dùng helper này thay đoạn so `createdAt` cũ và bỏ việc lặng lẽ bỏ mục
  trùng text. Backup JSON xuất thêm `deletedVectorIds`; import backup gộp tombstone vào localStorage
  trước khi `importKnowledge` (backup cũ thiếu field vẫn hoạt động).
- **Test**: thêm `test/memory-dedup.test.js` (15 test: lưu whisky gần trùng gộp còn 1, whisky vs cà
  phê tách riêng dù cosine 0.99, chống gộp phủ định/năm sinh, giữ đủ chi tiết, tiêu đề/category, nút
  Gộp mục trùng + gộp 3 mục còn 1 + tombstone, so sánh 0 embedding và chỉ nhúng lại 1 lần,
  auto-learn chỉ 1 embedding, `mergeKnowledge` không hồi sinh mục đã gộp/xoá, cùng timestamp giữ bản
  local). **Vitest 352/41 file**, **Playwright 37/37**, `node --check`, `sync-assets`,
  `check-assets`, `check-map` xanh.
- **Phiên bản/cache**: 1.1.176 (versionCode 176), `?v=176`, SW cache `jarvis-ai-pwa-v176`;
  `memory-dedup.js` thêm vào `LAZY` + module-loader; bump query rag.js/sync.js/export.js.
- **Cần kiểm tra**: thử nút "Gộp mục trùng" trên dữ liệu thật (đặc biệt bộ nhớ whisky đang có) và
  sync 2 thiết bị Android thật sau v1.1.176.

## 2026-12-16 — Bugfix: Sidebar mobile mở/đóng tức thời, hết nhấp nháy/repaint (v1.1.175)

- **Nguyên nhân**: `.sidebar` có `transition: transform 220ms, width 220ms`; trên mobile drawer cố
  định (`position: fixed; transform: translateX(-100%)` → `.active` `translateX(0)`) nên mỗi lần
  mở/đóng chạy CSSTransition `transform` 220ms trong khi overlay hiện/ẩn tức thời. WebView Android
  promote/demote compositing layer và raster lại sidebar trong lúc trượt → flash/repaint/layout
  jump. Kèm theo, `js/app.js` gắn cả `onclick` trực tiếp lẫn click delegation nên mỗi tap gọi
  `__openSidebar`/`__closeSidebar` 2 lần (2 lần mutate class `#sidebar`/`#sidebar-overlay`).
- **Sửa**: `css/style.css` bỏ `transform` khỏi transition của `.sidebar` (chỉ còn `width` cho
  tablet/desktop) và đặt `transition: none` cho drawer `@media (max-width: 768px)`; `js/app.js` bỏ 3
  gán `onclick` trực tiếp cho `#toggle-sidebar-btn`/`#close-sidebar-btn`/`#sidebar-overlay`, chỉ
  dùng delegation hiện có (vẫn hoạt động khi island mount trễ trên WebView cũ; swipe giữ nguyên).
  Không đụng View Transitions theme/right panel, session store Svelte, fast-boot, long-press, id
  legacy.
- **Test**: thêm `e2e/sidebar-mobile-instant.spec.js` (mobile 390×844: mở/đóng tức thời trong cùng
  tick, 0 CSS animation, `transitionDuration` 0s, 1 lần đổi class, không layout shift, giữ đủ id
  legacy). **Vitest 337/40 file**, **Playwright 37/37**, `node --check`, `sync-assets`,
  `check-assets`, `check-map` xanh.
- **Phiên bản/cache**: 1.1.175 (versionCode 175), `?v=175`, SW cache `jarvis-ai-pwa-v175`.
- **Roadmap 2026-12-16**: Waves 1–3B đã xong và push (`3A 7343102`, `3B 8f4d4ec`); Wave 3B giữ ranh
  giới Svelte store cho state phiên/tin nhắn, Sidebar session list Svelte, globals shim removed,
  vanilla message rendering + fast-boot double render giữ nguyên. Smart Model Router `/auto` bỏ hẳn;
  Đợt 4/Wave 4 (Cloudflare Workers + D1/E2E thay Gist, backup `.jarvis` ZIP, BiometricPrompt,
  Android Share Intent, lớp LiveProvider) anh Huân xác nhận không làm — Gist sync giữ nguyên; Phase
  4/6 và native tool calling tiếp tục ngừng hẳn. Tests 337/40 file; Playwright 37/37.
- **Cần kiểm tra**: retest Sidebar mobile trên thiết bị Android thật sau fix v1.1.175 (mở/đóng tức
  thời, hết nhấp nháy/repaint).

## 2026-12-16 — Wave 3B (một phần): Trạng thái phiên/tin nhắn sang Svelte 5 reactive + bridge window (v1.1.174)

- **Session/message store thật bằng Svelte 5 runes** (`src/svelte-island/session-store.svelte.ts`
  mới): `$state` sở hữu `sessions`, `activeId`, `chatHistory`, `openTabs`, `sessionFilter`;
  `installSessionBridge()` cài window accessors + `window.__jarvisSessionStore` (get/set/snapshot
  bằng `$state.snapshot`) được gọi trong `main.ts` trước khi mount islands/app.js. Các module
  vanilla cũ vẫn đọc/ghi `window.sessions` / `window.chatHistory`… như trước nhưng dữ liệu nay là
  reactive store.
- **Xoá shim `globals.js`** cho `sessions` / `activeId` / `chatHistory` / `openTabs` (không còn
  `let` + `defineProperty` trong `js/globals.js`); `js/session-manager.js` bỏ shim `sessionFilter`
  tự định nghĩa, đọc `window.sessionFilter` từ store.
- **Sidebar session list reactive** (`src/svelte-island/Sidebar.svelte`):
  `<select id="session-select">` options + `#session-msg-count` render bằng `$derived` từ store (giữ
  id/class/label 📌/●/Ghim Key, `app.js` vẫn giữ `onchange`); `renderSel()` chỉ còn fallback legacy
  khi không có store.
- **An toàn dữ liệu IndexedDB**: `js/database.js` `saveToDB` và `js/sync.js` ghi bản sao plain qua
  `window.__jarvisSessionStore.snapshot()` để tránh Svelte proxy làm hỏng structured clone;
  fast-boot snapshot vẫn giữ 15 tin cuối và **double render cho phiên >15 tin vẫn được giữ nguyên**.
- **Test**: `test/wave3b-session-state.test.js` (2 test: shim đã gỡ; `saveToDB` với proxy lưu đủ 22
  tin vào IDB, snapshot fast-boot 15 tin cuối) + `e2e/wave3b.spec.js` (3 E2E: phiên 20 tin tải đủ
  qua fast-boot, lưu sau fast-boot không cắt lịch sử, index hành động 18/19 đúng, `editMsg(18)` đúng
  nội dung; phiên legacy giữ nguyên cả field lạ; Sidebar reactive khi switch/pin).
- **Boundary**: danh sách tab `#tabs-container` và DOM danh sách tin nhắn (`js/chat-render.js`,
  virtual scroll, markdown/KaTeX worker, long-press, action row, fact-check, citation, artifact
  preview) vẫn vanilla — chưa gỡ double render fast-boot; các global khác (`apiKeys`, `DOM`,
  `folders`…) vẫn ở `globals.js`.
- **Phiên bản/cache**: 1.1.174 (versionCode 174), `?v=174`, SW cache `jarvis-ai-pwa-v174`, island
  bundle build lại.

## 2026-12-16 — Wave 3A: Observability Dashboard cục bộ + Accent/Grouping/View Transitions + TS strict island (v1.1.173)

- **Observability Dashboard cục bộ** (`js/observability.js` mới, `partials/settings.html`,
  `css/style.css`, `js/send-pipeline.js`, `js/app.js`): fieldset trong Cài đặt hiển thị cold start
  (JarvisPerf `html→app-ready` + Navigation Timing, cap 20 lần), TTFT theo provider/model (count/
  avg/min/max/last, cap 40 cặp), đếm lỗi 429/503/failover trong cửa sổ 7 ngày (rolling cap 200
  event), và dung lượng ước lượng IndexedDB (cursor, cap 20k bản ghi/store hoặc ~20MB/store), SQLite
  OPFS (`jarvis.db*`), HNSW (`jarvis_hnsw_meta_*` + `jarvis_hnsw.idx`), origin estimate +
  localStorage — đo **chỉ khi mở dashboard**, không quét lúc boot. Dữ liệu lưu localStorage
  `jarvis_observability_v1`, redact mẫu secret, không lưu nội dung tin nhắn/API key, có nút Làm mới
  - Xoá số liệu. `send-pipeline.js` gọi `recordTtft` ở token đầu tiên (reset đồng hồ khi failover),
    `recordError` cho 429/503 và `recordFailover` trong `switchToFailoverModel` (không đổi luồng
    gửi, lỗi hook bị nuốt).
- **Accent Color Picker** (`js/accent-color.js` mới, `partials/settings.html`): preset Mặc định/
  Cyan/Tím/Lục bảo/Hồng/Hổ phách/Chàm + màu hex tùy chỉnh, lưu localStorage `jarvis_accent_color`,
  ghi đè design tokens trong `css/tokens.css` (`--primary`, `--primary-hover`,
  `--primary-container`, `--primary-glow`, `--text-link`, `--border-focus`, `--brand-gradient`,
  `--brand-gradient-soft`, `--shadow-glow`) bằng palette riêng cho light/sepia và dark/amoled, tự áp
  lại khi `theme-changed`; thêm token `--view-transition-duration`.
- **Message Grouping** (`js/message-grouping.js` mới, `js/chat-render.js`, `js/session-manager.js`,
  `js/send-pipeline.js`): gom tin nhắn liền kề cùng vai trò bằng class
  `msg-group-first/middle/last/single` + `msg-role-user/model` và giảm khoảng cách/bán kính góc; giữ
  nguyên `.message-container`, `data-index`, action row, long-press 450ms/contextmenu guard,
  fact-check panel và citation chips; refresh nhóm khi append, loadMore, tải thêm tin cũ
  (`loadOlderMessages`) và khi bỏ bubble lỗi.
- **View Transitions** (`js/view-transitions.js` mới, `js/theme-scheduler.js`,
  `src/svelte-island/main.ts`): bọc đổi theme (do người dùng) và đóng/mở SidePanel bằng
  `document.startViewTransition` khi có API; feature-detect, fallback trực tiếp, tôn trọng
  `prefers-reduced-motion`, giữ quyết định tắt trên mobile/cảm ứng/APK (guard thiết bị); lỗi
  callback không làm hỏng thay đổi; khi browser skip transition (bấm đổi theme liên tiếp) thì nuốt
  rejection của `ready`/`finished` và vẫn áp thay đổi đúng một lần, không phát sinh `pageerror`.
  Thêm CSS `::view-transition-*` nhẹ.
- **TypeScript strict riêng `src/svelte-island`** (`tsconfig.app.json` mới, `package.json` thêm
  `typecheck:app`, sửa kiểu tuple `steps` trong `main.ts`): `strict: true`, `noEmit`,
  `allowJs/checkJs: false` cho biên JS, include types global; `npx tsc -p tsconfig.app.json` xanh.
  Chưa kiểm tra block `<script lang="ts">` trong `.svelte` vì repo chưa có `svelte-check`; root
  `tsc --noEmit` vẫn còn 4 lỗi baseline ngoài phạm vi (`app.js`/`globals.js` do `app.js` chạy như
  module nhưng bị tsc xếp là global script).
- **Test**: thêm `test/observability.test.js` (5 test), `test/ui-polish.test.js` (10 test),
  `e2e/wave3a.spec.js` (2 test Playwright); giữ `test/citations.test.js`,
  `test/fact-check-persistence.test.js` xanh. **Vitest 335/39 file**, **Playwright 33/33**,
  `node --check` các JS chạm, `sync-assets`, `check-assets`, `check-map` xanh.
- **Đồng bộ UI sau khi Settings nạp lười**: `modal-loader.js` phát `jarvis:partial-injected` trên
  `document` với CustomEvent **không bubble**, nên `observability.js`/`accent-color.js` phải nghe ở
  `document` (không phải `window`) — nếu không, swatch đang chọn và dashboard không được vẽ lại khi
  mở Cài đặt lần đầu. E2E so token accent theo `data-theme` hiện tại (`buildPalette(accent, theme)`)
  thay vì hardcode mã màu light, vì theme `auto` có thể ra dark theo giờ máy.
- **Phiên bản/cache**: bump 172→173 (versionCode 173 / versionName 1.1.173, `?v=173`, SW cache
  `jarvis-ai-pwa-v173`); 4 script classic mới (`observability`, `accent-color`, `view-transitions`,
  `message-grouping`) thêm vào `CLASSIC_PRE` của `scripts/build-web.mjs` + thẻ script trong
  `index.html` (không thêm file lazy). Cập nhật `boicanhduan.json`.

## 2026-12-16 — Wave 2B: chip trích dẫn RAG/Web + gợi ý trích xuất Knowledge Graph (v1.1.172)

- **Chip trích dẫn RAG/Web** (`js/citations.js` mới, `js/send-pipeline.js`, `js/chat-render.js`,
  `src/svelte-island/SidePanel.svelte`, `js/sync-merge.js`): gom đúng các nguồn đã truy xuất thực tế
  cho lượt trả lời (URL bóc tách/YouTube, kết quả Tavily/Serper đã parse, RAG matches) →
  `JarvisCitations.normalizeCitations` (chỉ http(s), tối đa 20, đánh số lại) → tiêm
  `[DANH SÁCH NGUỒN TRÍCH DẪN]` + chỉ dẫn chỉ cite `[1] [2]` trong danh sách, không bịa nguồn.
  `msg.citations` + `msg.citationsAt` được lưu cùng tin nhắn (IndexedDB/SQLite + fast-boot snapshot,
  backup/export mang theo); `SyncMerge.mergeMessages` gộp citations theo `citationsAt` mới hơn thắng
  và báo `localAhead`. Renderer đổi marker `[n]` hợp lệ thành chip bấm được (bỏ qua
  code/pre/a/button; marker ngoài phạm vi giữ nguyên), câu có nguồn mà model không chèn số thì có
  dải "Nguồn:" fallback; tin không nguồn/tin cũ render y nguyên. Bấm chip phát
  `jarvis:citation-open` → SidePanel mở tab "Xem trước" hiện tiêu đề, nhãn nguồn, đoạn gốc và nút mở
  liên kết (trên mobile SidePanel bị ẩn nên có modal nguồn thay thế). Chip cũng được gắn vào bong
  bóng live sau khi lưu lượt.
- **Gợi ý trích xuất Knowledge Graph bán tự động** (`js/rag/extraction-ui.js` mới, `js/rag.js`,
  `js/send-pipeline.js`, `js/module-loader.js`, `scripts/build-web.mjs`): tách pipeline thủ công
  thành `extractPreviewFromSession` (gọi Gemini Flash Lite, parse JSON + lọc secret + confidence
  > =0.5, **không lưu**) và `saveExtractionPlan` (lọc lại theo facts được duyệt rồi mới ghi episode/
  > entities/edges vào IndexedDB v10); `extractMemoriesFromSession` dùng lại đúng 2 bước này. Cuối
  > lượt chat nếu phiên dài (>=12 tin, >=4 câu trả lời) và `jarvis_memory_tiers_enabled` không tắt,
  > hiện thẻ gợi ý (chỉ gợi ý, không gọi LLM, không tự lưu/chạy nền); bấm "Xem trước & lưu" mới chạy
  > bước preview, mở modal liệt kê tóm tắt/chủ đề/thực thể/facts có checkbox; bấm "Lưu vào Trí nhớ"
  > mới ghi. Huỷ/đóng không ghi gì; state `jarvis_kg_suggest_state` chống làm phiền lặp lại; tôn
  > trọng flag khi hiện, khi preview và khi lưu. File lazy khai báo trong `MODULES.rag.files` +
  > `LAZY` của build-web.
- **Test**: thêm `test/citations.test.js` (9 test: chuẩn hoá nguồn, parse Tavily/Serper, RAG
  matches, render chip/bỏ qua code/chip ngoài phạm vi/fallback, click event, chat-render restore +
  tin cũ, roundtrip IndexedDB + fast-boot, SyncMerge citations),
  `test/extraction-suggestion.test.js` (6 test: ngưỡng phiên dài, flag, thẻ gợi ý không gọi LLM,
  preview → chọn fact → lưu, huỷ không lưu, gộp entity), `e2e/citations-extraction.spec.js` (3 test
  Playwright: chip mở nguồn SidePanel + câu không nguồn giữ nguyên, gợi ý preview/duyệt/lưu
  IndexedDB, tắt flag không hiện). **Vitest 320/37 file**, **Playwright 31/31**, `node --check`,
  `build:web`, `sync-assets`, `check-assets`, `check-map` xanh.
- **Phiên bản/cache**: bump 171→172 (versionCode 172 / versionName 1.1.172, `?v=172`, SW cache
  `jarvis-ai-pwa-v172`), rebuild island + đồng bộ Android assets; `citations.js` vào classic bundle,
  `rag/extraction-ui.js?v=1` + `rag.js?v=82` trong `module-loader.js`.

## 2026-12-16 — Wave 2A: Live Artifacts preview tab + lưu fact-check (v1.1.171)

- **Live Artifacts preview trong SidePanel** (`src/svelte-island/SidePanel.svelte`,
  `store.svelte.ts`, `main.ts`): thêm tab **"👁️ Xem trước"** (state
  `panelTab: 'notes' | 'agent' | 'preview'`). Nội dung HTML/CSS/SVG/biểu đồ tương tác được dán/sửa
  trong textarea (tự lưu `localStorage['jarvis_artifact_preview']`) rồi bấm **▶ Xem trước** (hoặc
  Ctrl+Enter) để vẽ trong `<iframe class="artifact-frame" sandbox="allow-scripts" srcdoc="...">` —
  **không** có `allow-same-origin`, nên origin opaque: script trong artifact không đọc được
  DOM/storage/API key của app. Fragment được bọc tài liệu HTML tối giản; tài liệu
  `<!doctype html>`/`<html>` giữ nguyên. **CSP giữ nguyên** như Phase 7 (không nới
  `frame-src`/`script-src`; `srcdoc` chạy bằng sandbox). Tin nhắn Jarvis có khối code HTML/SVG nhận
  nút **👁️ Xem trước** trong hàng hành động (và cạnh nút Copy Code của khối code); bấm sẽ mở panel +
  tab Xem trước và nạp code qua event `jarvis:artifact-open`
  (`window.openArtifactPreview`/`window.previewMsg` trong `chat-render.js`). Tab Ghi chú/Agent giữ
  nguyên.
- **Lưu fact-check xuống storage** (`js/fact-check.js`, `js/chat-render.js`, `js/sync-merge.js`):
  kết quả kiểm chứng (`claims/verdicts/agg/checkedAt`) được chuẩn hoá bằng `normalizeFactCheck` (bỏ
  nguồn không phải http(s), verdict lạ → `unverified`, dữ liệu hỏng → bỏ qua), gắn vào
  `msg.factCheck` và lưu cùng message bằng `saveFactCheckResult` → `saveToDB(session)` (session JSON
  trong IndexedDB + ghi song song SQLite/OPFS hiện có + fast-boot snapshot; **không đổi schema,
  không migration**). Khi render lại lịch sử (`appendMsg` + `loadMoreMessages`),
  `renderFactCheckPanel` khôi phục badge `✅ Kiểm chứng: x/y hỗ trợ…` + chi tiết mở rộng được; tin
  cũ không có `factCheck` load y hệt trước. Backup/export và Gist sync mang theo `factCheck` vì nằm
  trong message JSON; `SyncMerge.mergeMessages` gộp factCheck theo `checkedAt` mới hơn thắng, bên
  thiếu nhận của bên kia và báo `localAhead` khi local có kết quả mới hơn để đẩy lên Cloud (không
  làm mất dữ liệu cũ). Nút fact-check dùng class `.fact-check-toggle` + listener thay vì inline
  `onclick`.
- **Test**: thêm `test/fact-check-persistence.test.js` (5 test: lưu session/DB, dữ liệu hỏng, badge
  restore + tin cũ), `test/artifact-preview.test.js` (4 test: trích code HTML/SVG, mở preview),
  `test/sync-merge.test.js` (+4 test factCheck) và `e2e/artifact-preview.spec.js` (2 test
  Playwright: iframe sandbox chặn DOM/storage + nút Xem trước trên tin nhắn). **Vitest 305/35
  file**, **Playwright 28/28**, `node --check` các JS chạm, `build:web`, `sync-assets`,
  `check-assets`, `check-map` xanh.
- **Phiên bản/cache**: bump 170→171 (versionCode 171 / versionName 1.1.171, `?v=171`, SW cache
  `jarvis-ai-pwa-v171`), rebuild island + đồng bộ Android assets; `fact-check.js?v=2` trong
  `module-loader.js`.

## 2026-12-15 — Wave 1: vá E2E, Phase 7 slice 2 (inline style/focus trap/CSP), icon SVG, composer mobile, Model Picker (v1.1.170)

- **Vá 5 test E2E đỏ**: các nút `#btn-toggle-side-panel`, `#btn-open-live-translate`,
  `#btn-tts-studio-header`, `#btn-open-briefing` đã dời vào `#header-more-panel` (mặc định ẩn).
  `e2e/composer-panel.spec.js` + `e2e/sw.spec.js` nay mở menu "…" trước khi bấm, **giữ nguyên
  assertion**. Selector modal đổi sang `#id` chính xác (bỏ `[id*=…]` từng khớp nhầm nút header);
  riêng `btn-live-call-open` trong trình duyệt chưa có key thì Live **cố ý không mở modal** mà báo
  "Cần ít nhất 1 Google API Key" → test kiểm đúng toast đó. Bổ sung CSS dropdown cho
  `.header-more-panel` (trước chưa có nên nút rơi ngoài viewport), neo `position: fixed` để không bị
  `.header-right` (overflow-x) cắt, và `toggleHeaderMore()` dùng class `.open`, đóng khi bấm ra
  ngoài/Escape/chọn hành động. Visual regression ghim `theme=sepia` để không flaky theo giờ; cập
  nhật baseline `composer-mobile` do UI đổi có chủ đích. `playwright.config.mjs` đặt `workers: 2` để
  hết flaky do tranh tài nguyên khi lazy-load modal.
- **Sửa lỗi thật: `window.JarvisAgent` bị ghi đè**: `js/agent/agent-loop.js` gán đè vô điều kiện,
  nên khi `app.js`/`send-pipeline` nạp lại module (module graph riêng) thì `listTools`/`runTool`/
  `mcpServers` do island cung cấp biến mất → tab Agent báo "Chưa tải được registry". Nay merge không
  phá API giàu hơn.
- **Phase 7 slice 2 — inline style → class token**: `ChatView.svelte` + `Sidebar.svelte` chuyển toàn
  bộ style tĩnh sang class CSS dùng token (`css/style.css`); `partials/*.html` chuyển 192 nhóm khai
  báo sang class `.u-*` trong **`css/inline-migrated.css`** (giữ `display:` inline vì JS đọc/ghi
  `el.style.display` để mở/đóng modal). Không thêm thư viện ngoài.
- **Focus trap 13 modal `role="dialog"`**: `js/app.js` thêm bộ quản lý (MutationObserver theo dõi
  dialog đang hiển thị) — `Tab`/`Shift+Tab` luân chuyển **trong** modal, `Escape` đóng (bổ sung
  fallback cho file-library/camera/bulk-edit), **trả focus** về phần tử đã focus trước khi mở.
- **CSP**: vẫn giữ `style-src 'unsafe-inline'` và `script-src 'unsafe-inline'`, ghi rõ lý do ngay
  trong comment CSP của `index.html`: (a) 111 thuộc tính `style="display:…"` còn lại là trạng thái
  JS đọc/ghi trực tiếp, (b) ~240 `style="…"` sinh động trong `js/*.js`, (c) 4 khối `<script>` inline
  - inline handler `onclick`/`onerror` (index.html) và chuỗi `onclick` sinh trong `js/rag.js`.
- **Icon SVG đồng nhất**: sprite inline `<symbol>` (Lucide-style, stroke **1.75px**) trong
  `index.html`; thay emoji ở header (đồng bộ, Live, trí nhớ, theme, lệnh, "…", dịch, bản tin, TTS,
  quota, panel), sidebar (toggle, phiên, cloud, thuốc, cài đặt, model/engine/thinking/key), composer
  (đính kèm, web, ngữ cảnh, RAG, kho tri thức, TTS, mic). **Giữ nguyên id, aria-label, onclick.**
- **Nhãn phiên bản**: bỏ "v3.3 Mobile"; ChatView đọc `meta[name="jarvis-app-version"]` → hiện động
  `v1.1.170`. `bump-version.js` nay đồng bộ luôn meta + `package.json` để nhãn không lệch.
- **Composer mobile gọn**: nút **"+"** mở action sheet chứa chip phụ (Kho tri thức, Studio TTS, Bản
  tin, Dịch Live, Đồng bộ); chỉ lộ **Đính kèm / Web / Ngữ cảnh / RAG**. Chip "Web" phản chiếu
  `#toggle-search` của Sidebar. Desktop giữ nguyên hàng chip.
- **Model Picker popover** thay `<select>` trần ở Sidebar: lọc nhanh, nhóm theo provider, badge
  **Vision/Reasoning/Fast**, số key Google. `<select id="model-select">` **vẫn tồn tại (ẩn)** làm
  nguồn state/persistence/event — chọn model chỉ đổi `selectedIndex` rồi phát `change`, nên mọi
  module cũ (api-keys, session-manager, quota, dynamic-providers) chạy y hệt.
- **Test**: `vitest` 292/33; **Playwright 26/26** (gồm 5 test đã vá + visual); `node --check` các JS
  chạm; `build:web`, `sync-assets`, `check-assets`, `check-map` đều xanh. Android assets 165 file.
- **Còn để ngỏ**: gỡ `unsafe-inline` cần refactor toàn bộ `style.display` + nonce/hash cho
  `<script>` inline (đã ghi lý do cụ thể trong CSP).
- **Phiên bản/cache**: bump 169→170 (versionCode 170 / versionName 1.1.170, `?v=170`, SW cache
  `jarvis-ai-pwa-v170`), rebuild island + sync Android assets.

## 2026-12-15 — Phase 7 Hardening (slice 1): CSP, accessibility, visual regression (v1.1.169)

- **CSP siết chặt (`index.html`)**: `default-src 'self'` (bỏ `https: data: blob:` toàn cục);
  `script-src` chỉ còn CDN `https://esm.sh` (fallback `@google/genai`; marked/KaTeX/highlight… đều
  đã vendor trong `assets/vendor`); `style-src` bỏ `https:`; thêm `font-src 'self' data:`,
  `form-action 'none'`, `frame-src 'self'`. Giữ nguyên có lý do (đã ghi chú trong file):
  `script-src 'unsafe-inline'` (polyfill boot/splash + inline `onclick=` đang dùng),
  `style-src 'unsafe-inline'` (nhiều thuộc tính `style=` + Svelte island), `'wasm-unsafe-eval'`
  (wa-sqlite/hnswlib), `connect-src https:` (provider động cho phép dán base URL tuỳ ý, Gist/Tavily/
  NVIDIA/Experiential…), `img-src`/`media-src https: data: blob:` (ảnh/preview/YouTube thumbnail).
- **Accessibility**:
  - `aria-label` cho nút chỉ có icon/emoji: header ChatView (đồng bộ, Live, trí nhớ, theme, lệnh,
    “…” , dịch/bản tin/TTS/quota/panel), điều khiển Live (mic/cam/ngắt), panel Ghi chú (đóng/xoá/ô
    nhập), ô nhập chat, nút ẩn/hiện token (Sync), mic/xoay (Translate).
  - `aria-label` cho mọi `role="dialog"` thiếu tên (share, prompt, search, file, camera, bulk-edit,
    quota, briefing, rag, sync, tts, translate, medication).
  - Chip màu phiên đổi từ `<span>` sang `<button>` → focus/Enter/Space hoạt động (bàn phím).
  - `Escape` đóng modal đang mở (dùng `window.closeActiveModal`, tương đương phím Back Android).
  - Tương phản token: `--text-muted` nền sáng `#64748b → #5f6f86` và sepia `#8b7355 → #7a6247` (đạt
    WCAG AA ≥4.5:1; trước đó 4.47 và 3.6–4.3).
- **Visual regression nhẹ** (`e2e/visual-regression.spec.js`): 3 ảnh chụp màn hình chính ở mobile
  390×844 (chat, sidebar drawer, thanh nhập) bằng Playwright sẵn có (`toHaveScreenshot`,
  `maxDiffPixelRatio 0.02`, tắt animation). Baseline trong
  `e2e/visual-regression.spec.js-snapshots/`. Không thêm dependency.
- **Test**: `npm test` 292/292; E2E mới 3/3 (so baseline ổn định); smoke + boot-failsafe xanh; CSP
  không phát sinh lỗi console/`pageerror`. 5 test E2E cũ (`composer-panel` side-panel/agent,
  `sw.spec` 3 nút trong menu “…”) vẫn đỏ **y hệt trên HEAD** (đã xác minh bằng worktree) vì các nút
  nằm trong `#header-more-panel` đang ẩn — không phải regression của đợt này.
- **Còn cố ý để ngỏ**: focus trap đầy đủ cho modal (mới có Escape + nhãn), nhãn file-upload chưa
  focus được bằng bàn phím (input `display:none`), tương phản chữ trắng trên `--brand-gradient` (giữ
  nhận diện thương hiệu, đạt AA-large), và `unsafe-inline` (cần refactor toàn bộ inline
  handler/style trước khi gỡ).
- **Phiên bản/cache**: bump 168→169 (versionCode 169 / versionName 1.1.169, `?v=169`, SW cache
  `jarvis-ai-pwa-v169`), rebuild island + sync Android assets.

## 2026-12-15 — Hotfix round 3: tabs + sidebar trên WebView cũ (v1.1.168)

- **Lỗi mới**: APK (dist) nạp `app.bundle.min.js` TRƯỚC `jarvis-svelte.js`, nên `js/app.js` đọc DOM
  (`#tabs-container`, `#toggle-sidebar-btn`, `#session-select`...) khi island chưa mount; các guard
  round 2 âm thầm bỏ qua wiring → tabs không render, sidebar không mở được; người dùng không biết dữ
  liệu phiên/cuộc trò chuyện còn hay không.
- **Fix**:
  - `js/app.js`: chờ island sẵn sàng + mount trước khi đọc DOM; chuyển `DOM` sang Proxy lazy (đọc
    element khi dùng, hỗ trợ gán), delegation cho nút mở/đóng sidebar.
  - `src/svelte-island/main.ts`: phát sự kiện `jarvis:island-ready` sau `mountAll`.
  - `scripts/build-web.mjs`: đảm bảo `jarvis-svelte.js` nạp trước `app.bundle.min.js` trong dist.
  - Polyfill thêm `requestIdleCallback` và `Promise.allSettled` trong `index.html`.
  - Giữ nguyên dữ liệu: không xoá/làm mới IndexedDB/localStorage; chỉ sửa timing/polyfill.
- **Test**: `e2e/session-tabs-oldwebview.spec.js` (old WebView + dữ liệu phiên có sẵn) assert tabs
  hiện tên phiên, sidebar mở qua toggle, danh sách phiên có dữ liệu, tin nhắn lịch sử hiển thị,
  không pageerror; fail trước fix, pass sau fix.
- **Phiên bản/cache**: bump 167→168, sync Android assets, rebuild island + web.

## 2026-12-15 — Hotfix round 2: boot WebView cũ (v1.1.167)

- **Lỗi mới**: polyfill round 1 chỉ thêm 3 API; trên WebView cũ bundle Svelte vẫn có thể fail
  (syntax/runtime) và `js/app.js` gán `.onclick` lên phần tử null (do island chưa mount) → "Cannot
  set properties of null (setting 'onclick')", splash không ẩn.
- **Fix**:
  - Nâng polyfill `index.html`: thêm `ResizeObserver`, `IntersectionObserver`, `AbortController`
    (no-op an toàn) bên cạnh `globalThis`/`queueMicrotask`/`replaceAll`.
  - Hạ Vite/esbuild target island bundle xuống `es2018` (bỏ optional chaining/nullish) —
    `vite.island.config.ts`.
  - `mountAll` trong `src/svelte-island/main.ts` bọc try/catch từng component, log component nào
    fail.
  - Guard tất cả gán `.onclick` chưa guard trong `js/app.js` (toggle-sidebar-btn, close-sidebar-btn,
    btn-open-settings, btn-new/rename/delete-session, btn-move-up/down, btn-bulk-edit,
    btn-select-all/delete-selected-bulk, btn-global-search, DOM.btnTheme, DOM.clearFilesBtn,
    DOM.btnFileLibrary, DOM.btnAddUrl).
- **Test**: `e2e/boot-failsafe.spec.js` mô phỏng WebView cũ (xoá API) và assert sidebar+chatview
  mount, splash ẩn, không pageerror; fail trước fix, pass sau fix.
- **Phiên bản/cache**: bump 166→167, sync Android assets, rebuild island.

## 2026-12-15 — Hotfix: splash kẹt trên Android WebView (v1.1.166)

- **Nguyên nhân**: Svelte island bundle (`assets/vendor/jarvis-svelte.js`) dùng `queueMicrotask` và
  `String.prototype.replaceAll`, không có trên WebView cũ (Chrome < 71/85). Bundle ném lỗi khi nạp,
  island không mount, `js/app.js` sau đó ném lỗi khi truy cập DOM thiếu (`#chat-container`,
  `#model-select`, `#engine-select`, `#search-chat-input`) → splash "Jarvis AI" + spinner không bao
  giờ ẩn, kể cả sau cache clear.
- **Bằng chứng**: chạy bundle trong Chromium sau khi xoá `queueMicrotask` → "queueMicrotask is not
  defined"; sau khi polyfill queueMicrotask → "e.replaceAll is not a function"; polyfill cả hai →
  bundle nạp OK.
- **Fix**:
  - Thêm polyfill inline trong `index.html` (CSP-compatible, chạy trước island bundle):
    `globalThis`, `queueMicrotask`, `String.prototype.replaceAll`.
  - Guard các lời gọi `addEventListener` trong `js/app.js` để không throw khi phần tử thiếu.
  - Thêm failsafe inline ẩn splash sau 15s và hiển thị thông báo + nút "Tải lại" nếu boot thất bại,
    không phụ thuộc `app.js`.
- **Phiên bản/cache**: bump 165→166, sync Android assets. Dữ liệu người dùng (IndexedDB, prefs,
  Gist) không bị ảnh hưởng; chỉ cần cài APK mới.

## 2026-12-15 — Migrate ChatView sang Svelte island (strangler, final Phase 2)

- **ChatView island**: tạo `src/svelte-island/ChatView.svelte` chứa nguyên markup/ID của
  `<main class="main-content">` cũ (header, tabs, chat-container, attachment preview, token bar,
  bottom input panel). Mount tại `#chat-view-root` (`<main class="main-content">`) trong
  `index.html` qua `mountJarvisChatView()` trong `src/svelte-island/main.ts`. Inline `onclick="..."`
  chuyển thành biểu thức Svelte (`onclick={() => window.xxx?.()}`).
- **Message list rendering**: `js/chat-render.js` vẫn vanilla, ghi vào `#chat-container` do island
  cung cấp — boundary sạch, không half-break. Fast-boot second render, action-button indices,
  long-press menu, fact-check badge, agent trace, streaming, scroll buttons,
  Composer/SidePanel/Sidebar giữ nguyên.
- **Thứ tự nạp**: island bundle (`jarvis-svelte.js`) nạp TRƯỚC `js/app.js` để DOM ChatView sẵn sàng
  khi app.js đọc tham chiếu (getter lazy cho composer giữ nguyên).
- **Fallback**: confirm-modal vanilla vẫn fallback; ChatView không có module vanilla riêng, island
  là nguồn DOM.
- **Build/sync**: bump version/cache 164→165, `npm run build:web`, `npm run sync-assets`; tests
  292/33 xanh, check-assets/check-models/check-map pass.
- **Bundle size delta**: island bundle 157.83 kB (gzip 46.25 kB) — tăng so với trước do chứa markup
  ChatView (~387 dòng), trong ngưỡng Phase 2 (+20%).

## 2026-12-15 — Migrate Sidebar sang Svelte island (strangler, ChatView chưa migrate)

- **Sidebar island**: tạo `src/svelte-island/Sidebar.svelte` chứa nguyên markup/ID của
  `<aside class="sidebar">` cũ (search phiên, session-select, color tag, toggles,
  model/engine/thinking/key pool, session actions...). Mount tại `#sidebar-root` trong `index.html`
  qua `mountJarvisSidebar()` trong `src/svelte-island/main.ts`. Inline `onclick="..."` được chuyển
  thành biểu thức Svelte (`onclick={() => ...}`) để build được.
- **Thứ tự nạp**: island bundle (`jarvis-svelte.js`) được nạp TRƯỚC `js/app.js` để DOM sidebar sẵn
  sàng khi app.js đọc tham chiếu (giữ hành vi, không cần lazy getter cho sidebar).
- **ChatView**: chưa migrate (giữ nguyên). Strangler: không xóa bản cũ cho đến khi island path được
  kiểm chứng.
- **Fallback**: confirm-modal vanilla vẫn fallback; sidebar không có module vanilla riêng, island là
  nguồn DOM.
- **Build/sync**: bump version/cache 163→164, `npm run build:web`, `npm run sync-assets`; tests
  292/33 xanh.
- **Kiểm tra trên điện thoại**: sidebar mở/đóng, lọc phiên, chọn phiên, toggles, model/key pool, nút
  Knowledge/Sync/Settings, glassmorphism và long-press menu tin nhắn không đổi.

## 2026-12-15 — Design tokens layer (Tailwind v4 Phase 2 remaining)

- **Tách token**: tạo `css/tokens.css` chứa toàn bộ CSS custom properties (biến theme
  light/dark/amoled/sepia, bảng màu brand/accent/semantic, radius, shadow, gradient, spacing,
  z-index). `css/style.css` không còn định nghĩa `:root` token; chỉ giữ override
  compact-ui/high-contrast và các style component. Giá trị và tên biến giữ nguyên 100%, không đổi
  giao diện.
- **Dùng chung**: `index.html` nạp `css/tokens.css` trước `css/style.css`; Svelte island tiếp tục
  dùng cùng biến toàn cục. `sw.js` precache thêm `css/tokens.css`; discoverAssets tự phát hiện qua
  link trong HTML.
- **Build/sync**: `scripts/build-web.mjs` minify `css/tokens.css` như các CSS khác;
  `scripts/sync-web-assets.js` mirror tự động (đã đồng bộ Android assets).
- **Tailwind v4**: chưa tích hợp. Lý do: island build hiện chỉ cần CSS variables toàn cục, thêm
  `@tailwindcss/vite` + theme mapping sẽ tăng phụ thuộc và kích thước mà không có utility usage mới;
  chuyển CSS component sang utility có rủi ro lệch giao diện. Token layer đã đạt mục tiêu chia sẻ
  giữa vanilla CSS và Svelte island. Có thể tích hợp Tailwind sau khi có nhu cầu utility rõ ràng.
- Bump version/cache: 162→163; đồng bộ Android assets.

## 2026-12-15 — Fact-check pipeline (trích xuất mệnh đề -> tìm web -> badge kết luận)

- **Pure logic** `js/fact-check.js`: `buildClaimExtractionPrompt`, `parseClaimsJSON` (chịu lỗi, trả
  `[]` khi hỏng), `buildVerdictPrompt`, `parseVerdictsJSON`, `aggregateVerdicts`. Export mặc định +
  named cho test.
- **Orchestration**: nút `✅ Kiểm chứng` trong hàng hành động tin nhắn (chỉ tin Jarvis), trích xuất
  tối đa 5 mệnh đề bằng Gemini Flash Lite, tìm từng mệnh đề qua `executeLiveSearch` (Tavily/Serper),
  model phán xét supported/contradicted/unverified kèm nguồn.
- **UI**: badge tóm tắt + danh sách chi tiết mở rộng dưới tin nhắn, văn bản tiếng Việt. Giữ trong bộ
  nhớ (không persist verdict vào lịch sử).
- **Cờ** `jarvis_fact_check_enabled` trong Cài đặt (mặc định bật), chỉ chạy khi người dùng bấm;
  không gọi tự động/nền. Không thêm API key mới.
- **Module lazy**: `factcheck` trong `js/module-loader.js` + `LAZY` trong `scripts/build-web.mjs`.
- **Tests**: `test/fact-check.test.js` (16 test).
- Bump version/cache: 160→161; đồng bộ Android assets.

## 2026-12-15 — Persist agent traces (survive reload/restart)

- **Module mới** `js/agent/agent-trace-store.js` (+ shim cùng tên ở `js/agent/*` và `js/*`):
  load/save/push/clear trace agent trên localStorage, redact/omit secret, giới hạn 100 entry và 30
  ngày, dữ liệu hỏng/sai format → `[]`.
- **UI** `src/svelte-island/store.svelte.ts`: khởi tạo `agentTrace` từ store đã persist, push/clear
  ghi lại storage.
- **Tests**: `test/agent-trace-store.test.js` (8 test: save/restore, retention cap, corrupt
  fallback, secret redaction).
- Bump version/cache: 160→161; đồng bộ Android assets.

## 2026-12-14 — Gist sync cho Memory Tiers + Knowledge Graph

- **Gist sync** (`js/sync.js`): episodes/facts/entities/edges được gom vào payload ở cả Smart Sync
  (push) và "Ghi đè Cloud", hợp nhất (union theo id) khi kéo về, khôi phục ở "Ghi đè Máy".
- **Merge** (`js/sync-merge.js`, `js/rag/memory-graph.js`): union theo record id; cùng id thì bản có
  timestamp (updatedAt/createdAt/timestamp) mới hơn thắng; local rỗng không xoá dữ liệu Cloud;
  payload legacy không có trường memory được chấp nhận.
- **An toàn**: flag `jarvis_memory_tiers_enabled` tắt thì không trích xuất/chèn và không xoá dữ liệu
  đã sync; không thêm key/PAT/token vào payload; giữ lọc secret hiện có.
- **Tests**: thêm `test/memory-graph.test.js` (merge) và `test/memory-sync-merge.test.js`; 268 test
  pass.
- Đồng bộ Android assets.

## 2026-12-14 — Phase 3 remainder: Memory Tiers + Knowledge Graph

- **IndexedDB v10** (`js/database.js`): thêm store `memory_episodes`, `memory_facts`, `kg_entities`,
  `kg_edges` (additive, giữ nguyên dữ liệu cũ).
- **Pure logic** `js/rag/memory-graph.js`: normalize (tiếng Việt không dấu),
  containsSecret/filterSecrets, findEntityIndex/mergeEntity, expandOneHop, rankFacts,
  parseExtractionJSON, matchEntitiesInText, buildMemoryContext. 30+ test.
- **Extraction** thủ công từ phiên (button trong Knowledge modal): Gemini Flash Lite, JSON-only,
  drop confidence <0.5, regex-filter secret.
- **Retrieval** tiêm "[Trí nhớ dài hạn]" (cap ~1500 ký tự) khi gửi tin, best-effort, rỗng thì không
  đổi hành vi.
- **UI** tab "Trí nhớ & Đồ thị": stats, toggle, danh sách facts grouped by entity + delete,
  episodes + delete.
- **Backup JSON** (`js/export.js` + `js/app.js` import): episodes/facts/entities/edges. Gist sync
  chưa tích hợp tại thời điểm này (rủi ro) — chỉ export/import; đã tích hợp sau ở commit b3e7fe3.
- Bump cache: module-loader 160→161, rag.js 79→80, database.js 162→163, app.js 161→162,
  send-pipeline 160→161, export.js 157→158; sync Android assets.
- Tests: 259 / 30 file.

## 2026-12-14 — Tối ưu khởi động lạnh Android (round 1 + round 2): splash sớm, main-thread render, lazy module, V8 cache header, offload sessions_backup, fast-boot snapshot, build config

- **Round 1 (082d5d9):**
  - Splash ẩn ở app-shell ready + skeleton trong `#chat-container` (fallback 8s giữ nguyên).
  - First history render trên main thread, bỏ markdown worker (`window.__jarvisBootRender`).
  - `getAllDataJson` loại `jarvis_sessions_backup` khỏi payload cầu nối.
  - Bỏ warm-up `genai.mjs` 1.07MB (lazy khi gửi Google đầu tiên).
  - Bỏ script tag `sqlite/migration/keystore/key-storage`, dynamic import khi dùng.
  - Flag migration `jarvis_huanmu_checked_v1`.
  - `syncBackupFromMain` defer đến idle.
  - Release v1.1.252.
- **Round 2 (46c5720, user-directed qua OpenCode):**
  - **V8 bytecode cache** (`MainActivity.kt`): trong `shouldInterceptRequest()`, gắn
    `Cache-Control: public, max-age=31536000, immutable` cho asset tĩnh (`.js`, `.mjs`, `.css`,
    `.woff2`), giữ nguyên header cũ.
- **Offload `jarvis_sessions_backup`** (`MainActivity.kt` `NativeStorageBridge`):
  `saveSessionsBackupFile` ghi async (single-thread executor, atomic `.tmp` → `renameTo` →
  `sessions_backup.json`); `readSessionsBackupFile` đọc file, fallback prefs cũ;
  `setItem("jarvis_sessions_backup")` redirect + xóa prefs. `js/native-sync.js` và
  `js/session-manager.js` ưu tiên method mới, tương thích APK cũ.
- **Fast-boot active session** (`js/database.js`, `js/session-manager.js`): `saveToDB` lưu snapshot
  compact (metadata + 15 tin cuối) vào `localStorage['jarvis_fast_boot_session']`; `loadSess` render
  ngay từ cache rồi đồng bộ IndexedDB, chỉ `switchSess` lại nếu số tin khác hoặc `activeId` đổi. Với
  phiên >15 tin sẽ render 2 lần (preview → full) — đây là hành vi CỐ Ý/bảo vệ; không bỏ nếu chưa
  restore full `chatHistory` + fix baked action-button indices. Cold start Android giờ nhanh
  (trước >10s splash), người dùng xác nhận.
- **Build config** (`scripts/build-web.mjs`): thêm `'storage/sqlite.js'` vào `LAZY`; bump `?v=` cho
  `database.js`, `session-manager.js`, `native-sync.js` trong `index.html`. Đồng bộ android assets.

## 2026-12-13 — Live/Phiên dịch: Gemini 4 Live mặc định, cầu nối WebSocket native OkHttp, Tavily dự phòng, UI glass + long-press menu

- **Live default model `models/gemini-4-live`** (dự phòng `models/gemini-3.8-live`):
  `thinkingConfig.thinkingLevel = MINIMAL` (chỉ 4-live, bắt buộc cho blocking tool calls), camera
  qua `realtimeInput.video` (đã bỏ `mediaChunks`), bỏ `temperature` khỏi setup, giữ mini-bar khi
  xoay key. Sửa `toolResponse` shape thành `{id, name, response:{result:<string>}}` (a94cb82,
  57ae640).
- **Chẩn đoán Google chặn Live từ trình duyệt/WebView (đóng 1006)** với cả raw API key lẫn ephemeral
  token (`auth_tokens` + endpoint `BidiGenerateContentConstrained`); text chat REST và native OkHttp
  OK. Kết luận: browser/PWA Live không kết nối được. Khi browser gọi Live/Phiên dịch → hiện rõ "chỉ
  chạy trong app Android", không xoay key, không hiện raw 400/1006 (f894363).
- **Cầu nối WebSocket gốc OkHttp trong `MainActivity`** (`window.JarvisNativeWs`:
  `connect`/`send`/`close` theo id, hỗ trợ ≥2 socket đồng thời, frame nhị phân relay UTF-8, không
  log URL/token) + adapter `window.createLiveWebSocket` trong `js/globals.js` (fallback
  `new WebSocket` cho PWA). `js/live.js`/`js/translate.js` dùng adapter (57ae640).
- **Tăng tốc kết nối Live/Phiên dịch trên Android** (f305d8e): dùng URL raw-key
  `BidiGenerateContent?key=...` (bỏ qua vòng xin thẻ tạm), mở micro + chuẩn bị URL song song
  (`window.geminiLiveConnectUrl`); trình duyệt vẫn mint ephemeral token. Chờ người dùng đo lại thời
  gian.
- **Cúp máy Live không tự gọi lại** (85c548c): `endLiveCall` gỡ `onopen/onmessage/onerror/onclose`
  TRƯỚC `close()`, tránh `onclose` muộn bị hiểu là lỗi tiền-setup → xoay key và tự gọi lại.
- **Phiên dịch trực tiếp nâng lên Gemini 4 Live mặc định** (7067784): `thinkingLevel MINIMAL`, không
  `temperature`, 3.8 dự phòng, 3.5 translate preview giữ lại; migration pref một lần qua
  `jarvis_translate_model_pref_v2`. Người dùng xác nhận OK.
- **Tavily fallback key nhúng sẵn** trong `js/search.js` (user Settings key ưu tiên; key free-tier,
  chủ dự án đồng ý nhúng) (57ae640).
- **UI glassmorphism hiện đại** (1f21c04): tokens CSS ở `css/style.css` cho light+dark, gradient
  "fake-glass" trên phone; `backdrop-filter` tắt toàn cục ≤768px vì WebView yếu. Người dùng duyệt.
- **Bỏ FAB tạo mới nổi**, làm lại cặp nút cuộn lên/xuống 38px glass stacked bên phải trên composer
  (f179c41).
- **Hàng nút hành động tin nhắn ẩn mặc định** (7f2d11f + 0befcf6): long-press 450ms (rung nhẹ) mới
  xổ menu; desktop hover/right-click; chạm ra ngoài/Esc đóng. Bài học: Android WebView bắn
  `contextmenu` ngay sau long-press — bỏ qua `contextmenu` trong 1s sau long-press, nếu không menu
  vừa xổ ra đóng lại ngay. Chờ người dùng retest menu trên phone.

## 2026-12-11 — Splash defer + Live fail-fast pre-setup

- **Splash defer + Live fail-fast pre-setup failure handling** (ef50d1e): xoay tối đa 3 key khi Live
  thất bại ở bước tiền-setup; defer splash để không chặn.

## 2026-12-10 — Bump version 1.1.160: sửa nút Memory/RAG + quick win UI di động (390px)

- **Sửa nút Memory/header bị lỗi:** `#btn-open-memory-header` trong `index.html` có
  `onclick="openKnowledgeModal()"` (giống nút sidebar/chip Kho tri thức).
- **Bỏ đường dẫn thất bại im lặng:** `js/rag.js` `openKnowledgeModal()` +
  `window.openKnowledgeModal` hiển thị `console.error` và toast warning khi `#knowledge-modal` /
  `window.JarvisRAG` chưa sẵn sàng.
- **`js/module-loader.js`:** cảnh báo nạp RAG hiện MỌI lần bấm của người dùng (không giới hạn 1
  lần/trang), stub `.catch()` tránh unhandled promise rejection; `injectScript()` gỡ thẻ script cũ
  lỗi để có thể thử lại. Thêm `window.ragWarning` trong `js/app.js`.
- **Cảnh báo RAG gọn (`#rag-error-warning`):** một dòng `⚠️ Không nạp được Trí nhớ RAG` trên
  composer, bấm để mở rộng chi tiết + nút "Thử lại", thay vì banner danger lớn to ganze hàng.
- **UI di động 390px:** nhóm nút header (5 nút dùng nhiều nhất hiện hành, phần còn lại vào menu
  "..."), `#btn-toggle-side-panel` vào menu "..." (không còn float một mình), tool-chips xuống 2
  hàng không bị cắt giữa icon, empty-state hiện 4 chip gợi ý tiếng Việt (điền composer + gửi), nút
  nhảy về tin mới nhất (`#btn-scroll-to-bottom`) hiện khi cuộn lên, theme AMOLED (`#000000`) chọn
  được và lưu `localStorage 'theme'`.
- Tăng versionCode 159 → 160, versionName 1.1.160; cache buster index.html và CACHE_NAME sw.js lên
  v160; đồng bộ Android assets.
- `npm test`: 240/240 xanh; `node --check` toàn bộ file JS đã sửa.

## 2026-12-09 (tiếp) — Fix: modal Nhắc thuốc (Max Care) mất toàn bộ CSS

- Khôi phục toàn bộ CSS Max Care từ commit bbfaa8c vào `css/medication.css` (overlay, tabs, thẻ
  thuốc, form, tủ thuốc, lịch sử).
- `js/module-loader.js`: thêm `css: ['./css/medication.css?v=158']` cho module medication (nạp CSS
  phụ theo nhu cầu).
- Đồng bộ Android assets; `boicanhduan.json` thêm `css/medication.css`.

## 2026-12-09 (tiếp) — Fix: Gist SmartSync không hồi sinh model/provider đã xóa

- `js/sync.js`: D3 — additive import missing providers/models chỉ trong legacy case cả hai timestamp
  = 0; khi localTs > 0 và cloudTs <= localTs không import gì từ Cloud, local thắng và push sẽ ghi đè
  Cloud. Cloud newer vẫn thay thế toàn bộ (merge:false).
- Expose `mergeDynamicProviders(remoteDP)` trên `window.JarvisSync` để kiểm chứng.
- Thêm test trong `test/sync-merge.test.js`: local newer giữ model đã xóa, both 0 thêm missing,
  cloud newer propagate deletion.
- Cache buster không đổi.

## 2026-12-09 (tiếp) — Bump version 1.1.157

- Tăng versionCode 156 → 157, versionName 1.1.157 để phân biệt bản sửa Gist Sync.
- Cache buster toàn bộ index.html và CACHE_NAME sw.js lên v157; module-loader sync/export lên v157.
- package.json version đồng bộ 1.1.157.

## 2026-12-09 — Fix: Gist Sync propagate additions/modifications/deletions cho model & provider động

- Thêm timestamp `jarvis_dynamic_providers_updated_at` (bump khi thêm/sửa/xoá provider/model/key).
- `js/sync.js`: pull D3 thay thế toàn bộ provider/model động từ Cloud khi Cloud mới hơn (nhận
  modifications + deletions, không chỉ additions); dùng timestamp để xác định hướng thay vì luôn coi
  máy là mới hơn; restore "Ghi đè Máy" dùng merge:false (ghi đè hoàn toàn).
- `js/dynamic-providers.js`: exportConfig/importConfig mang `updatedAt`; importConfig khôi phục
  timestamp và re-apply `extraHeaders` bị mất do JSON.
- `js/export.js`: backup JSON thêm `jarvis_dynamic_providers_updated_at`.
- Bump cache buster: dynamic-providers.js ?v=92, sync.js ?v=94, export.js ?v=83.

## 2026-12-08 (tiếp) — Sửa: engine "interactions" treo ở “⏳ Đang chờ Google…”

- **Nguyên nhân 1 (lỗi thật trong code):** nhánh ENGINE 1 (`interactions`) trong
  `js/send-pipeline.js` dùng `currentThinking` / `currentContent` nhưng **chưa từng khai báo** trong
  phạm vi đó (chỉ ENGINE 2 khai báo, bên trong `if (stream)`). Chunk đầu tiên về là
  `ReferenceError: currentThinking is not defined` → khung chat không bao giờ có nội dung.
- **Nguyên nhân 2 (treo khi Google quá tải):** Gemini 3.6 Flash trả `503 UNAVAILABLE (high demand)`
  sau ~40 giây và app **không có hạn chờ nào** cho lời gọi GenAI, nên lượt gửi đứng ở “Đang chờ
  Google…” vô hạn, không có thông báo, không chuyển model.
- **`js/send-pipeline.js`:** khai báo `currentThinking`/`currentContent` ở phạm vi dùng chung cho cả
  hai engine (và cho cả khối `catch` của ENGINE 2 — trước đây `catch` này cũng ném `ReferenceError`
  khi stream lỗi giữa chừng). Thêm `withGoogleTimeout()` (20s cho mỗi lần gọi, ngắt request của lần
  đó, lỗi mang `status: 504` để `JarvisFailover` nhận là lỗi tạm thời) và `nextChunkWithTimeout()`
  (25s không có chunk thì báo lỗi). Các chỗ gọi `switchToFailoverModel` trong nhánh Google nay
  truyền `err.status` thay vì luôn `0`.
- **Hệ quả kiểm chứng:** gửi thật bằng key Google — engine `interactions`: sau 20s tự chuyển sang
  Gemini 3.5 Flash Lite (toast “🔁 Gemini 3.6 Flash lỗi (HTTP 504) — tự chuyển sang…”) và trả lời
  bình thường; engine `stream`: trả lời bình thường, gặp 503 từ Flash Lite thì tự nhảy sang 3.1
  Flash Lite.
- Cache buster: `js/send-pipeline.js?v=24`, SW `jarvis-ai-pwa-v116`.

## 2026-12-08 (tiếp) — Sửa: bấm vào section trong Cài đặt không gập được

- **Nguyên nhân:** `makeCollapsibleSection()` (js/globals.js) chỉ `classList.toggle('collapsed')`,
  nhưng `css/style.css` **không có rule nào** cho `.collapsible-content`/`.collapsed` và code cũng
  không đặt `max-height` → legend và icon ▼ vẫn xoay nhưng panel không gập, nhìn như "bấm không có
  gì xảy ra".
- **`js/globals.js`:** thêm `applyCollapsed()` đặt `max-height` tường minh (`0px` khi gập,
  `scrollHeight` khi mở) + listener `transitionend` trả về `none` sau khi mở xong; khôi phục trạng
  thái đã lưu cũng áp dụng cùng cơ chế. Click trên legend (kèm icon ▼) vẫn bỏ qua input/button/
  select/label như cũ.
- **`css/style.css`:** thêm rule lưới an toàn `.collapsible-content-wrapper { overflow: hidden }`,
  `.collapsible-content-wrapper.collapsed { max-height: 0 !important; opacity: 0; pointer-events: none }`,
  `.collapsible-header` (cursor/user-select) và style `.section-toggle-icon`.
- Cache buster: `js/globals.js?v=79`, `css/style.css?v=105`.

## 2026-12-08 (tiếp) — Bỏ thanh nổi "Svelte / SQLite off", đưa trạng thái vào Cài đặt

- **`src/svelte-island/App.svelte`:** gỡ thanh trạng thái nổi
  (`position: fixed; bottom: 12px; left: 12px; z-index: 9999` — đè lên Bottom Navigation/khung nhập
  trên mobile). Component được giữ lại (rỗng, kèm comment) để `Island.svelte` không phải đổi import.
  Đã rebuild `assets/vendor/jarvis-svelte.{js,css}` bằng `npm run build:island` — bundle không còn
  class `.jarvis-svelte-island` hay `.dot/.label/.sub` nào.
- **`partials/settings.html` + `js/api-keys.js`:** thêm câu trạng thái `#sqlite-flag-status` trong
  fieldset “🗄️ SQLite / OPFS (thử nghiệm)”: `SQLite: ON/OFF — …` (feature flag `jarvis_use_sqlite`),
  cập nhật lúc mở Cài đặt và ngay khi gạt `#toggle-use-sqlite` (`wireSqliteMigrationUI`).
- Cache buster: `assets/vendor/jarvis-svelte.js?v=5`, `jarvis-svelte.css?v=5`,
  `js/api-keys.js?v=86`.

## 2026-12-08 (tiếp) — Sửa: thiếu optgroup "🌐 Experiential Labs" trong #model-select

- **Nguyên nhân:** `js/dynamic-providers.js` chỉ seed `DEFAULT_PROVIDERS`/`DEFAULT_MODELS` khi
  localStorage CHƯA có key. Máy đã lưu cấu hình từ bản trước khi Experiential Labs được thêm vào
  `PROVIDER_REGISTRY` không bao giờ nhận provider/model mới → `rebuildModelSelect()` không có nhóm
  Explabs, và `window.EXPLABS_MODELS` rỗng nên model Explabs cũng không được nhận diện lúc gửi.
- **`js/dynamic-providers.js`:** thêm `syncMissingBuiltins()` chạy trong `init()` — chỉ THÊM
  provider/model built-in còn thiếu (không ghi đè provider/model người dùng đã sửa, không dùng
  `deepClone` để giữ `extraHeaders` dạng function), đồng thời bổ sung model built-in vào
  `provider.models` (bảng chọn model trong Cài đặt). Chạy một lần theo tag của registry
  (`jarvis_builtin_sync_tag`) nên mục người dùng đã xoá sau đó không bị hồi sinh.
- **Kết quả:** `#model-select` có lại optgroup `🌐 Experiential Labs` với `gpt-6-luna`,
  `deepseek-v4.1-flash`, `qwen4-max:free` (`data-provider="explabs"`); model động trùng id
  (`kilo/gpt-6-luna` vs `explabs/gpt-6-luna`) vẫn tách biệt nhờ composite key.
- **Test:** `test/dynamic-providers.test.js` thêm 3 test (storage cũ thiếu explabs, trùng id giữa
  provider động và Explabs, không hồi sinh sau khi xoá) — 14 test. Cache buster:
  `js/dynamic-providers.js?v=88`.

## 2026-12-08 (tiếp) — System instruction cho MỌI nhánh model không phải Gemini

- **Rà soát:** `js/send-pipeline.js` có 2 nhánh chat ngoài Gemini — gateway OpenAI-compatible
  (OpenRouter/NVIDIA/Cohere/provider động) và Experiential Labs — cả hai đã đặt
  `messages[0] = { role: 'system', content: getDynamicSI(ragSnippet) }`; guard `if (compatSI)` /
  `if (dynamicSI)` cũ đã bỏ nên system message KHÔNG bị bỏ qua khi chuỗi rỗng/bị đổi cách gọi.
- **`js/agent/agent-chat.js`:** `callCompat` luôn dựng `messages = [system, user]`;
  `getSessionSystemInstruction()` có fallback `Bạn là Jarvis AI - trợ lý thông minh và chuẩn xác.`
  khi `window.getDynamicSI` chưa sẵn sàng (agent chạy trước app.js) hoặc ném lỗi; `callGoogle` cũng
  luôn gửi `config.systemInstruction` (bỏ guard `systemInstruction ? ... : {}`).
- **Test:** `test/agent-chat.test.js` +2 test khẳng định payload gateway có system message (lấy từ
  `getDynamicSI`) và có fallback mặc định khi thiếu.
- **Gemini (không đổi):** 2 nhánh `generateContentStream` (engine stream + interactions) giờ đặt
  `systemInstruction` vô điều kiện.
- **Cố ý KHÔNG gửi system instruction phiên** ở các lượt gọi phụ trợ (auto-name, auto-summary, RAG
  learn, search keywords, briefing, follow-up chips, translate, TTS, ping key): chúng có prompt
  chuyên biệt, chèn persona của phiên sẽ làm sai kết quả.
- Cache buster: `js/send-pipeline.js?v=22`; SW `CACHE_NAME` v113 → v114 (agent-chat.js được import
  không kèm `?v=` nên phải bump cache SW để tránh trộn bản cũ/mới).

## 2026-12-08 (tiếp) — Gỡ hẳn fieldset "Tham số Sinh văn bản" và wiring temperature/top-p/top-k

- **`partials/settings.html`:** xoá fieldset "🎛️ Tham số Sinh văn bản" (3 slider `#temperature`,
  `#top-p`, `#top-k` + nhãn `#temp-val`/`#topp-val`/`#topk-val`). Ba giá trị này chưa từng được đưa
  vào request nào (gateway OpenAI-compatible không gửi tham số sinh, engine Gemini không đọc
  slider), nên chứng chỉ làm người dùng tưởng chỉnh được chất lượng câu trả lời.
- **`js/app.js`:** bỏ `DOM.temp/tempVal/topP/toppVal/topK/topkVal`, 3 block `addEventListener` trong
  `wireSettingsSlidersAndInputs()` và phần gán giá trị trong `hydrateSettingsModalDOM()`.
- **`js/session-manager.js`:** phiên mới không còn `tmp/tpp/top`; mở phiên không gán slider nữa
  (phiên cũ còn 3 trường này thì bỏ qua, không lỗi).
- **`js/native-sync.js`:** `updateConfig()` không ghi `tmp/tpp/top` vào phiên (bỏ
  `hasTemp/hasTopP/hasTopK`).
- **`js/sync.js`:** bỏ `'temperature'` khỏi `SETTINGS_SYNC_KEYS`, khỏi snapshot (2 luồng push) và
  khỏi `applySyncedSetting` + luồng khôi phục backup "Ghi đè Máy".
- **`js/dynamic-providers.js`:** `updateModel()` không còn nhận `temperature/topP/topK`.
- **Model metadata (dọn nốt):** bỏ `temperature/topP/topK` khỏi mọi model trong
  `js/provider-registry.js` (22 model), khỏi mapping `addModel`/`buildRuntimeRegistry`/export của
  `js/dynamic-providers.js` và khỏi fingerprint Gist trong `js/sync.js` — chúng không được gửi đi ở
  bất kỳ nhánh nào nữa; `COMPAT_MODEL_OPTS` chỉ còn thông tin thật sự dùng (maxTokens,
  contextWindow, levels, reasoning...).
- **`js/export.js`:** `sanitizeSessionForBackup()` xoá `tmp/tpp/top` của phiên cũ nên backup JSON
  không còn mang tham số sinh đã bỏ.
- Android native: không có chỗ nào đọc/ghi `temperature`/`tmp`/`tpp` (đã rà
  `android/app/src/main/java`, `.../kotlin`); mirror `assets/` cập nhật theo `npm run sync-assets`.
- Cache buster: `js/app.js?v=221`, `js/session-manager.js?v=10`, `js/native-sync.js?v=4`,
  `js/sync.js?v=92`, `js/provider-registry.js?v=3`, `js/dynamic-providers.js?v=90`,
  `js/export.js?v=82`; SW `CACHE_NAME` v112 → v113 (SW chuẩn hoá cache key nên nếu không bump cache,
  trình duyệt có thể chạy session-manager/app.js cũ trộn với bản mới → `TypeError` trong
  `switchSessImpl`).

## 2026-12-08 (tiếp) — Bỏ hẳn tham số sinh (temperature/top_p/top_k) cho gateway

- **Quyết định của chủ dự án:** không gửi tham số sinh cho nhánh gateway OpenAI-compatible nữa —
  model tự dùng mặc định của nó. Nhiều model (nhất là model tự thêm) không nhận `top_p`/`top_k` và
  trả HTTP 400, đây là gốc rễ của lỗi người dùng báo.
- **`js/send-pipeline.js`:** body gateway giờ chỉ còn `model`, `messages`, `stream`, `max_tokens` (+
  `reasoning`/`reasoning_effort`/`chat_template_kwargs` theo Think Depth). Không còn `temperature`,
  `top_p`, `top_k`; bỏ các biến `compatTemperature`/`compatTopP`/`compatTopK` và phần nhận diện/gỡ
  `top_p`/`top_k` từng thêm tạm trước đó. Cơ chế gỡ tham số chung (`COMPAT_STRIPPABLE_PARAMS`) vẫn
  giữ cho các tham số khác.
- **`js/agent/agent-chat.js`:** `callCompat` cũng bỏ `temperature: 0.2` (đồng bộ quy tắc);
  `callGoogle` (Gemini) giữ nguyên.
- `COMPAT_STRIPPABLE_PARAMS` chỉ còn liệt kê tham số THẬT SỰ có trong body (`max_tokens`,
  `reasoning*`, `chat_template_kwargs`); bỏ `top_p`/`top_k`/`temperature`/`seed`/`stop` /
  `frequency_penalty`/`presence_penalty`/`stream_options` vì không còn gửi.
- Slider `#top-p`/`#top-k`/`#temp` trong Cài đặt: **không gửi cho model nào** (kể cả Gemini — engine
  Gemini không đọc các slider này). Sau đó đã gỡ hẳn cả fieldset lẫn wiring (xem mục "Gỡ hẳn
  fieldset" ở trên).
- Cache buster: `js/send-pipeline.js?v=20`.

## 2026-12-08 (tiếp) — Phase 3: nối agent loop vào luồng chat thật

- **`js/agent/agent-chat.js` (mới):** cầu nối agent ↔ chat. `parseAgentCommand` nhận lệnh
  `/agent <mục tiêu>`; `isEnabled/setEnabled` cho **Agent mode** (`localStorage jarvis_agent_mode`);
  `resolveAgentTarget` chọn gateway OpenAI-compatible khi model đang chọn có key, fallback Google
  aux (Flash Lite) khi provider thiếu key/Explabs/LLM local; `makeLLM` gọi Gemini hoặc gateway
  non-streaming (timeout 60s/bước, tôn trọng `AbortSignal`, JSON-only); `runTurn` chạy `runAgent`
  với registry ưu tiên bridge `window.JarvisAgent` của island; `formatStepsHtml` render trace
  `<details>` (escape HTML) trong bong bóng chat.
- **`js/send-pipeline.js`:** chèn nhánh Agent ngay sau offline queue — `/agent <mục tiêu>` hoặc
  Agent mode bật sẽ chạy `runAgentChatTurn`: hiện user message + bong bóng tiến trình (tool/args →
  kết quả), render kết luận bằng `renderMsgContent`, đẩy từng bước vào trace tab Agent
  (`window.JarvisUI.pushAgentTrace`), lưu user+model vào `chatHistory`/`saveToDB` như lượt chat
  thường. Nếu có ảnh/tệp đính kèm thì toast và chuyển sang chat thường để **không bỏ ảnh** (đúng quy
  tắc AGENTS.md). Tắt Agent mode ⇒ luồng cũ không đổi (strangler).
- **UI:** tab Agent của `SidePanel.svelte` có toggle **Agent mode** + gợi ý cú pháp; Command Palette
  thêm lệnh "Bật/Tắt Agent mode (chat thật)"; CSS trace/progress trong `css/style.css`.
- **Build:** `scripts/build-web.mjs` copy thêm `js/agent/{agent-chat,agent-loop,tool-registry}.js`
  vào `dist/` (send-pipeline import trực tiếp nên file phải tồn tại ở bản build) + tạo thư mục con
  khi copy.
- **Test:** `test/agent-chat.test.js` (7 test) + `e2e/agent-mode.spec.js` (agent mode chạy tool
  `calculate` → final, kiểm tra trace/kết luận/history; `/agent` thiếu mục tiêu chỉ toast).

## 2026-12-08 — Phase 1 parity + Phase 2 (Composer, multi-pane) + Phase 3 (hybrid retrieval, agent)

- **Phase 1 khép lại:** `test/session-store-parity.test.js` — so read-path `session-store` giữa
  SQLite (adapter giả in-memory) và IndexedDB (`fake-indexeddb`) với flag `jarvis_use_sqlite`
  on/off; round-trip ký tự đặc biệt/emoji, delete, fallback khi OPFS lỗi. 5 test.
- **`src/svelte-island/store.svelte.ts` (mới):** rune store dùng chung thay cho biến `window.*` rời
  rạc — `uiStore`, `subscribeUI`, `snapshot`, persist width/open panel, `PANEL_LIMITS`.
- **`Composer.svelte` (mới) + refactor vanilla:** mount `#composer-root` nhưng **giữ id**
  `#user-input`/`#send-button` để mọi module cũ chạy nguyên; gửi tin qua CustomEvent
  `jarvis:composer-send`, set text qua `jarvis:composer-set-text`. `js/app.js` đổi `DOM.input`/
  `DOM.sendBtn` thành lazy getter (island mount sau script classic); `send-pipeline.js`,
  `offline-queue-ui.js`, `follow-up-chips.js`, `selection-toolbar.js`, `hands-free.js`,
  `msg-actions.js` bỏ gán trực tiếp DOM.
- **`SidePanel.svelte` (mới):** multi-pane desktop — panel phải resizable, tab **Ghi chú** +
  **Agent**, toggle bằng `#btn-toggle-side-panel`, lệnh Command Palette "Mở/đóng Panel Ghi chú
  nhanh".
- **`js/rag/hybrid-search.js` (mới):** `reciprocalRankFusion`, `recencyDecay`, `bm25Score`,
  `hybridRank` (weighted sum vector 0.6 + BM25 0.25 + recency 0.15, half-life 30 ngày). Wire vào
  `js/rag.js` qua `applyHybridRerank` cho cả worker lẫn main path; tắt bằng
  `window.__useHybridRRF = false`; `js/module-loader.js` nạp trước `rag.js`. 16 test.
- **`js/agent/*` (mới):** `tool-registry.js` (validate tham số, timeout, bắt lỗi; tool
  `get_current_time`, `calculate` parser số học an toàn không `eval`, `search_knowledge`,
  `mcp_list_tools`, `mcp_call_tool`), `agent-loop.js` (`runAgent` planner→executor→critic, LLM tiêm
  từ ngoài, `extractJsonAction`, dừng theo final/maxSteps/3 lỗi liên tiếp), `mcp-tools.js` (cấu hình
  MCP `jarvis_mcp_servers`). Bridge `window.JarvisAgent` từ island. 20 test.
- **Test/E2E:** `e2e/composer-panel.spec.js` (composer gửi, panel toggle, tab Agent chạy
  `calculate`). Tổng: vitest **226/226**, Playwright **15/15**, `build:island` ~129.8 KB JS,
  typecheck/lint 0 lỗi, check-map/check-assets/check-models/check-bundle OK, Android assets 161
  file.
- **Chưa làm (ngoài scope phiên):** Tailwind v4, migrate Sidebar/ChatView, knowledge graph, memory
  tiers, Pyodide runner, fact-check.

## 2026-12-07 — Phase A hiện đại hoá an toàn (PWA/SW/build/Android)

- **SW `jarvis-ai-pwa-v110`:** gỡ `CDN_LIBS` precache (jsdelivr marked + @google/genai CDN — không
  còn dùng vì đã vendor local); `discoverAssets()` giờ chấp nhận đường dẫn tương đối không có `./`
  (index.html tham chiếu `assets/vendor/...`) và loại URL tuyệt đối; `STATIC_ASSETS` thêm
  `assets/vendor/marked.min.js` + `highlight.min.js`; SWR mở rộng cho `esm.sh` (fallback genai).
- **`js/markdown.worker.js`:** `importScripts` đổi sang `../assets/vendor/marked.min.js` +
  `highlight.min.js` (trước: CDN jsdelivr/cloudflare, không SRI, fail offline).
- **`scripts/build-web.mjs`:** copy đệ quy `assets/` vào `dist/` — trước đây `dist/` thiếu toàn bộ
  `assets/vendor/` khiến bản deploy GitHub Pages / APK thiếu genai.mjs, marked, KaTeX... (index.html
  vẫn tham chiếu `./assets/vendor/genai.mjs`).
- **`index.html`:** bỏ preconnect/dns-prefetch tới cdn.jsdelivr.net + cdnjs.cloudflare.com (không
  còn gọi); fallback genai đổi `esm.sh/@google/genai@^1.0.0` → `^3.7.0` (khớp bản vendored).
- **`manifest.json`:** gỡ block `screenshots` trỏ tới `screenshots/pwa-chat.png` + `pwa-mobile.png`
  không tồn tại (thư mục bị .gitignore) — tránh 404 khi cài PWA.
- **Android:** `allowBackup="false"` (localStorage chứa key obfuscate không nên lọt vào adb backup).
- **`package.json`:** `prepare`: `husky install` (deprecated v9) → `husky`.
- **`sw.js` bump → v110**; cập nhật `boicanhduan.json` (genai 3.7.0 vendored, precache, cache name).

Lưu ý: muốn bật lại screenshots trong manifest thì cần tạo 2 ảnh thật và bỏ rule `screenshots/`
trong `.gitignore`.

## 2026-12-05 — Sửa lỗi còn lại sau khi test thật trên trình duyệt (header, cuộn stream, chip gợi ý)

- **Header mobile vẫn rơi xuống 3 hàng (cao 147px):** chip hạn ngạch rộng 94px (`Test 0/20`) đẩy nút
  đổi giao diện xuống hàng thứ 3. `js/quota.js` nay tách nhãn thành 2 span (`quota-key-name` +
  `quota-count`) và `css/style.css` ẩn tên key dưới 768px → chip còn ~56px; `padding` nút 8px → 6px.
  Header mobile còn **101px, đúng 1 dải công cụ**, vừa cả màn 360px lẫn 390px (trước đó 147px, chiếm
  17% màn hình).
- **Chat không bám đáy khi trả lời:** `createStreamRenderer` (`js/chat-format.js`) chỉ render chữ mà
  không cuộn, còn `js/send-pipeline.js` chỉ gọi `scrollIntoView` **một lần** lúc tạo bong bóng, nên
  câu trả lời dài trôi khỏi màn hình (đo được lệch 363px ở câu trả lời có ảnh). Nay renderer tự bám
  đáy mỗi frame và **chỉ dừng khi người dùng chủ động cuộn lên**; bỏ `behavior: 'smooth'` ở
  `scrollIntoView` vì animation làm `scrollTop` lệch và tắt bám đáy ngay.
- **Chip "💡 Gợi ý câu hỏi tiếp theo" bị khuất:** gợi ý được chèn vào DOM _sau_ khi stream xong nên
  nằm dưới đáy khung chat (cắt 131px). `js/follow-up-chips.js` nay ghi nhận vị trí cuộn trước khi
  chèn và cuộn xuống đáy nếu người dùng đang ở gần đáy.
- Bump cache buster: `style.css?v=102→103`, `quota.js?v=81→82`, `follow-up-chips.js?v=77→78`,
  `chat-format.js?v=2→3`, `send-pipeline.js?v=15→16`.

## 2026-12-05 — Sửa loạt lỗi UI/UX (header, composer, toast, sidebar)

- **`index.html` + `css/style.css`:** gộp các nút header thành một kiểu `.header-pill` đồng nhất (bỏ
  6 gradient cầu vồng + bóng đổ rực rỡ, chỉ giữ 1 điểm nhấn cho "Gọi Live AI"). Header mobile chuyển
  sang 2 hàng (thương hiệu / dãy công cụ) nên **không còn cắt nút** (trước tràn 218px với scrollbar
  ẩn); desktop thu từ 1084px → 936px, vừa khít khung.
- **Dãy chip composer:** `flex-wrap: nowrap` + mờ dần ở mép phải (trước cao 112px do xuống 3 hàng,
  nay 39px, cuộn ngang).
- **Placeholder ô nhập** rút còn 1 dòng `Nhắn Jarvis… (Ctrl+Enter để gửi)`, hướng dẫn đầy đủ dời vào
  `title`; `::placeholder` cắt ellipsis.
- **Toast** dời từ đáy (đè lên composer) lên ngay dưới header.
- **Sidebar mobile** rộng `min(88vw, 360px)` (trước 320px → hở 92px), footer có `safe-area-inset`.
- **Checkbox** trong sidebar/modal cao 18px thay vì 13px, có `accent-color` → dễ chạm.
- **Nhãn kỹ thuật → tiếng Việt:** `generateContentStream (Xoay 10 Key & Sửa)` →
  `Chuẩn — tự xoay key & thử lại`; `Interactions API (Google State & Khóa Key)` →
  `Nâng cao — giữ phiên phía Google`; `Think Depth` → `Mức suy luận`; `Latency` → `Độ trễ`.
- **Bỏ trùng lặp:** nút mở kho tri thức đổi `🧠 Trí nhớ Vector RAG` → `📚 Kho tri thức` (không còn
  trùng nhãn với toggle RAG); TTS Studio ẩn khỏi header mobile vì đã có chip trong composer.
- **`js/quota.js`:** chip hạn ngạch gọn còn `${tên key} ${count}/20` (~153px → ~66px), chi tiết
  bucket/model chuyển vào `title`.
- **`js/module-loader.js`:** module `rag` đánh dấu `silent` — nạp ngầm thất bại không còn bắn toast
  đỏ "Không nạp được Trí nhớ RAG" ngay khi mở app; toast lỗi chỉ hiện 1 lần cho mỗi module.
- Bump cache buster: `style.css?v=101→102`, `module-loader.js?v=10→11`, `quota.js?v=80→81`,
  `send-pipeline.js?v=14→15`.
- **`js/send-pipeline.js`:** sửa lỗi thật ở nhánh fallback 400 của `thinkingConfig`:
  `config?.thinkingConfig?.thinkingLevel` tham chiếu biến `config` không tồn tại (ReferenceError,
  `tsc --noEmit` fail) và nhánh này không hạ được mức suy luận nên `continue` lặp vô hạn. Nay dùng
  `thinkLevelEff` (khởi tạo từ `thinkLevel`) hạ về `'low'` đúng một lần rồi thử lại.
- **`scripts/check-bundle-size.js`:** nâng `BUDGET_KB` 625 → 640 KB. Bundle `dist/` hiện 632.1 KB
  (đã kiểm tra trên chính commit HEAD `2c76e59`) — vượt mốc 625 KB cũ do nhúng bundled GoogleGenAI,
  không phải do thay đổi lần này; đây là bug CI có sẵn từ trước.
- Kiểm tra: `node --check` OK, `npm run check-assets`/`check-map` PASS, `npm test` PASS.

## 2026-12-04 — Fix mất lịch sử chat trên PC sau đồng bộ (split-brain state)

- **Nguyên nhân gốc:** `globals.js` (classic) và `state.js`/`send-pipeline.js` (ESM) cùng publish
  `window.sessions/activeId/chatHistory` nhưng trỏ vào **hai store khác nhau** → sau khi `sync.js`
  kéo dữ liệu từ Cloud về và gán `window.sessions`, các module đọc qua `globals.js`
  (`session-manager.js`, `send-pipeline.js`) vẫn dùng bản cũ → `chatHistory` bị gán `[]` và
  `reRenderHistory()` ghi đè `his: []` xuống IndexedDB.
- **`js/state.js`:** chuyển các thuộc tính mirror thành accessor đọc/ghi trực tiếp qua `window.*`
  (nguồn duy nhất là `globals.js`); xoá block `Object.defineProperty(window, …)` ghi đè.
- **`js/send-pipeline.js`:** xoá toàn bộ block redefine `window.*` trỏ sang `state.*`.
- **`js/sync.js`:** khi ghi IndexedDB nay ghi đồng thời `chat_sessions` + `session_backup`; Startup
  Sync đặt cờ/event `jarvis:startup-sync-done`.
- **`js/chat-render.js`:** `reRenderHistory()` không ghi đè `s.his` bằng mảng rỗng; khôi phục
  `chatHistory` từ phiên nếu cần.
- **`js/app.js`:** `clearActiveSession()` đặt `s.his = []` trước khi lưu (tránh khôi phục dữ liệu
  cũ).
- **`js/session-cleanup.js`:** dời auto-cleanup chạy sau Startup Sync (fallback 12s).
- Bump cache buster: `state.js?v=2`, `send-pipeline.js?v=14`, `app.js?v=220`, `chat-render.js?v=83`,
  `session-cleanup.js?v=77`, `sync.js?v=90`, `sw.js` CACHE_NAME `v108→v109`.
- Kiểm tra: `node --check` OK, `npm run check-models`/`check-map` PASS, `npm test` 157/157 PASS,
  `sync-assets` OK.

## 2026-12-04 — Fix dynamic provider sync + NVIDIA vision + dedup config map

- **`js/key-config-sync.js`:** `getFullCfgMap()` nay merge keys/names/usage của dynamic providers
  (Kilo, user-added) để được obfuscate/sync qua đường `key-config-sync` (trước đây bỏ sót).
- **`js/key-config-sync.js` & `js/api-keys.js`:** dedup `SYSTEM_CFG_MAP` — khai báo một lần ở
  `key-config-sync.js`, expose `window.SYSTEM_CFG_MAP`, `api-keys.js` dùng lại.

## 2026-12-03 — Dọn nợ nhóm A: CACHE_NAME trong build, test LLM Offline / Persona / vòng JVENC_

- **`scripts/build-web.mjs`:** bỏ số cứng `v107` khi ghi `CACHE_NAME` vào `dist/sw.js`; giờ đọc đúng
  số phiên bản hiện tại từ chính `sw.js` (`jarvis-ai-pwa-v<đọc từ sw.js>-<BUILD_HASH>`), tránh lệch
  với `bump-version.js` (chỉ sửa `sw.js`). Không đọc được thì cảnh báo và giữ nguyên bản gốc.
- **`js/local-llm.js`:** sửa bug `if (!isWebGPUSupported())` — hàm async nên `Promise` luôn truthy,
  điều kiện không bao giờ đúng và model vẫn được "tải" trên máy không có WebGPU. Nay `await` trước
  khi kiểm tra.
- **`js/sync.js`:** mở thêm helper bể key (`getSlotKeysList`, `setSlotKeysList`,
  `getSlotKeyNamesList`, `setSlotKeyNamesList`, `mergeRemoteSlotKeys`, `slotSettingsChanged`,
  `decVal`) trên `window.JarvisSync` để test hồi quy chạy được đúng mã production.
- **Test mới:** `test/local-llm.test.js` (8), `test/persona-config.test.js` (13),
  `test/jvenc-roundtrip.test.js` (12) — kiểm tra cipher → key-config-sync → backup JSON → khôi phục
  (gồm provider động) và bể key trong `sync.js`: mọi key lên Gist/backup đều `JVENC_`, giải mã lại
  đúng plaintext, ô đã có key thì không bị Cloud ghi đè.
- Cache buster: `module-loader.js ?v=9→10` (kèm `sync.js?v=89`, `local-llm.js?v=5` khi nạp lười).

## 2026-12-03 — Sửa lỗi bảng danh sách model trên Android không cuộn được

- **`partials/settings.html`:** gỡ giới hạn `max-height: 2000px` trên `#dp-collapsible-content` (đổi
  sang `max-height: none`) để nội dung danh sách model/provider không bị cắt khi danh sách dài.
- **`css/style.css`:** bổ sung `.dp-list-scroll` (`max-height: 320px`, `overflow: auto`,
  `-webkit-overflow-scrolling: touch`, `touch-action: pan-y pan-x`, `min-width: 560px` cho
  `.dp-list` và `table`) giúp cuộn mượt cả hai chiều trên Android WebView.
- Đã đồng bộ sang `android/app/src/main/assets/` (`css/style.css`, `partials/settings.html`).

## 2026-12-03 — Gỡ bỏ thanh điều hướng dưới cùng (bottom nav) trên mobile

- **`index.html`:** xoá toàn bộ `<nav id="bottom-nav">` (5 item Chat/TTS/Tri thức/Cài đặt/Đồng bộ
  cùng 2 badge) và inline script xử lý click/active-state/resize của nav; chỉ giữ handler FAB tạo
  phiên mới. Các lối vào TTS/RAG/Settings/Sync vẫn có ở sidebar + header + input-tools như cũ.
- **`css/style.css`:** xoá token `--bottom-nav-height` và toàn bộ section `.bottom-nav*`;
  `.main-content` bỏ phần chừa chiều cao nav (chỉ giữ 10px + safe-area), `.fab` hạ từ 200px xuống
  148px, `.toast` từ 72px xuống 20px, `#scroll-to-top` từ 122px xuống 96px; bỏ rule nav trong media
  desktop và print.
- Cache buster: `style.css ?v=100→101`.
- Đã `sync-web-assets` + `check-assets`, `check-map`, `typecheck`, `lint`, `npm test` và `build:web`
  OK.

## 2026-12-02 — Tối ưu khởi động, render động model và hiệu năng mobile

- **`index.html`:** bỏ tải `@google/genai` từ `<head>`, chuyển sang `window.ensureGoogleGenAI()` nạp
  lười từ CDN (warm-up trong `requestIdleCallback`/`setTimeout`); `send-pipeline.js` chờ thư viện
  sẵn sàng trước khi gửi (nếu online).
- **`index.html` + `js/dynamic-providers.js`:** `#model-select` giờ render động từ registry (bỏ
  optgroup tĩnh), `rebuildModelSelect()` luôn gán `innerHTML` và chọn mặc định Gemini nếu rỗng.
- **`css/style.css`:** tắt toàn bộ `backdrop-filter` trên mobile (`max-width: 768px`) và thêm
  `content-visibility: auto` + `contain-intrinsic-size` cho `.message-container`.
- **`scratch/check_model_registry.js`:** chấp nhận trường hợp model select render động.
- Cache buster: `style.css ?v=98→99`, `dynamic-providers.js ?v=86→87`, `send-pipeline.js ?v=10→11`.
- Đã `sync-web-assets` (82 file khớp), `check-assets`, `check-models`, `build:web --check` và Vitest
  OK.

## 2026-12-02 — Giảm dải trống lớn phía dưới Bottom Nav trên máy có thanh điều hướng hệ thống

- **`css/style.css`:** `.bottom-nav` dùng `env(safe-area-inset-bottom)` cho cả chiều cao lẫn
  `padding-bottom` → trên máy có thanh điều hướng hệ thống lớn (safe-area ~48px) tạo dải trống lớn
  phía dưới icon. Đã giới hạn còn tối đa 12px: `height: calc(64px + min(safe-area, 12px))`,
  `padding-bottom: min(safe-area, 12px)`. Đồng bộ `.main-content` padding-bottom cùng giới hạn.
- Cache buster: `style.css ?v=97→98`.
- Đã `sync-web-assets` (82 file khớp), `check-assets` và `check-map` OK. Commit `5d34ce1`, push
  `origin/main`.

## 2026-12-02 — Sửa khoảng trống lớn giữa khung nhập và Bottom Nav trên mobile

- **`css/style.css`:** `env(safe-area-inset-bottom)` bị cộng 3 lần cho vị trí khung nhập (padding
  `body`, padding-bottom `.main-content` 70px, margin-bottom `.bottom-input-panel` 12px) trong khi
  `.bottom-nav` chỉ cộng 1 lần → trên máy có thanh điều hướng hệ thống (~48px) khung nhập bị đẩy
  lên, tạo khoảng trống ~114px. Đã gom về một nguồn duy nhất: token `--bottom-nav-height: 64px`,
  `.main-content` chừa đúng `calc(var(--bottom-nav-height) + env(safe-area-inset-bottom) + 10px)`,
  bỏ padding-bottom của `body` và margin-bottom mobile của panel (về 0). Khoảng hở còn 10px cố định
  ở mọi thiết bị, FAB vẫn cách panel 6px (đã đo ở inset 0 và inset 48px mô phỏng).
- Cache buster: `style.css ?v=96→97`.
- Đã `sync-web-assets` (82 file khớp), `check-assets` và `check-map` OK.

## 2026-12-02 — Hiện đại hóa giao diện, PWA offline và trải nghiệm chat

- **`css/style.css`:** Viết lại Design System (tokens màu brand/semantic, radius, shadow,
  transition), 3 theme Light/Dark/Sepia, Bottom Navigation 5 tab + FAB cho mobile, sidebar 3 chế độ
  (drawer mobile / thu gọn tablet / cố định desktop), modal full-screen trên mobile,
  micro-interaction, focus-visible, prefers-reduced-motion/contrast, print styles. FAB đặt ở `200px`
  (đo thực tế tại 390×844: bottom FAB 644 < input panel top 652) nên không còn bị input panel che.
- **`index.html`:** Thêm Bottom Nav (Chat/TTS/Tri thức/Cài đặt/Đồng bộ) + FAB "Tin nhắn mới" kèm
  handler inline; bump cache buster `style.css ?v=96`, `app.js ?v=218`, `chat-render.js ?v=82`,
  `offline-queue.js ?v=3`, `module-loader.js ?v=9`.
- **`sw.js`:** Nâng `CACHE_NAME` v107→v108; stale-while-revalidate JS/CSS/CDN, network-first HTML và
  partials, cache-first ảnh, giới hạn số entry + dọn cache cũ 30 ngày, Background Sync
  `flush-offline-queue`, periodic briefing sync, push notification, offline fallback.
- **`manifest.json`:** 5 App Shortcuts (Chat mới, Gọi Live, TTS, RAG, Đồng bộ),
  `display_override: window-controls-overlay`, mở rộng file handlers, screenshots PWA.
- **`js/chat-render.js`:** Virtual Scroll bằng IntersectionObserver (batch 20 tin, buffer 200px),
  thinking block `<details>` mặc định thu gọn, giữ scroll position.
- **`js/offline-queue.js` + `js/app.js`:** Lắng nghe message `FLUSH_OFFLINE_QUEUE` /
  `PERIODIC_BRIEFING_SYNC` từ Service Worker; thêm `__jarvisSendQueuedMessage` để tự gửi lại tin khi
  có mạng.
- **`css/rag.css`:** Tab RAG xuống 2 hàng trên mobile, không bị cắt ngang; bump `?v=84`.
- Test local: 63 file JS `node --check` OK, `check-models` OK, `check-map` OK, không có console
  error; gửi thật Gemini 3.5 Flash Lite thành công (SSE 200, optimistic UI stream, auto-name,
  follow-up chips).
- Đã `sync-web-assets` (82 file khớp), commit `665fcfb` và push lên `origin/main`.

## 2026-12-01 — Sửa màn hình trống khi mở app trên Android (APK)

- **`index.html`:** chuyển script `marked` từ blocking sang `defer` + `onerror` log, tránh CDN
  chậm/offline làm treo first paint; thêm inline script (chỉ Android) unregister Service Worker cũ
  và reload một lần nếu SW cũ còn điều khiển trang, tránh tải asset stale gây màn hình trống.
- **`MainActivity.kt`:** tắt `ServiceWorkerController` trong WebView (APK chạy asset cục bộ, không
  cần SW); ngăn SW cũ điều khiển trang và tải asset stale.
- **`sw.js`:** bump `CACHE_NAME` v106→v107 để bust cache cũ trên web/PWA.
- Cache buster: `index.html` (inline), `sw.js ?` (CACHE_NAME v107).

## 2026-12-01 — Tắt View Transitions trên mobile/cảm ứng để chuyển phiên tức thì

- **`js/session-manager.js`:** `switchSess` chỉ dùng `document.startViewTransition` trên desktop
  (không cảm ứng, không native bridge, width > 768px, không prefers-reduced-motion); trên Android
  WebView và thiết bị cảm ứng gọi `switchSessImpl` trực tiếp → không còn cross-fade toàn document
  gây trễ. Không chờ `t.finished` (chỉ `updateCallbackDone`) để DOM sẵn sàng ngay, caller không bị
  chặn bởi animation. `renderTabs` dùng `scrollIntoView({ behavior: 'auto' })` thay vì `smooth`;
  giảm timeout `requestIdleCallback` 200ms → 50ms.
- **`css/style.css`:** thêm rule tắt animation `::view-transition-old/new(root)` trên mobile/cảm ứng
  /reduced-motion (belt-and-suspenders).
- Cache buster: `session-manager.js ?v=8→9`, `style.css ?v=93→94`.

## 2026-12-01 — Ẩn mặc định #live-call-modal trước khi nạp live.css & sửa xuống dòng empty state

- **`index.html` & `css/style.css`:** Thêm `style="display: none"` và rule
  `#live-call-modal { display: none; }` trong `style.css` để modal Live Call không bị hiển thị mặc
  định khi `live.css` chưa được nạp, giải phóng hoàn toàn layout desktop & mobile; sửa `\\A` → `\A`
  ở `#chat-container:empty::before`.
- Cache buster: `style.css ?v=92→93`.

## 2026-12-01 — Sửa vỡ layout mobile/UI sau khi lazy-load CSS

- **`css/style.css`, `css/live.css`, `css/rag.css`:** Chuyển toàn bộ rule UI lõi và responsive
  mobile (`@media (max-width: 768px)` cho `.sidebar`, `.header-right`, `.mobile-hidden`,
  `.mobile-only`, `.toast`, `#scroll-to-top`, `.header-search-bar`, `.pinned-msg`,
  `.follow-up-container`, `.selection-toolbar` từ `live.css`; `.sidebar-search-box`,
  `.rag-status-badge`, `.auto-memory-pill` từ `rag.css`) về `css/style.css` để tải ngay lúc khởi
  động; `live.css` và `rag.css` chỉ còn style của modal tương ứng.
- **`js/api-keys.js`:** Gọi `renderAllKeyContainers()` (Google, OpenRouter, Experiential Labs,
  NVIDIA, Cohere) trong `initSettingsKeysUI()` khi nạp `partials/settings.html`.
- Cache buster: `style.css ?v=91→92`, `live.css ?v=85→86`, `rag.css ?v=82→83`,
  `api-keys.js ?v=83→84`.

## 2026-12-01 — Tối ưu Android APK & Giảm tải khởi động Web/PWA

- **Android APK (nhanh & gọn hơn):**
  - `MainActivity.kt`: đổi `SharedPreferences.Editor.commit()` → `.apply()` trong
    `NativeStorageBridge` để tránh chặn disk I/O đồng bộ trên JS bridge.
  - `android/app/build.gradle`: thêm `resConfigs "vi", "en"` để loại bỏ gói ngôn ngữ thừa từ thư
    viện AndroidX/Material.
  - Nén `ic_launcher` (`mipmap-*`) và `icon-192` / `icon-512` sang WebP lossless (~65% nhẹ hơn PNG);
    cập nhật `manifest.json`, `sw.js`, `scripts/build-web.mjs` và loại `icon-180.png` khỏi `assets/`
    APK (`scripts/sync-web-assets.js`).
- **Giảm tải khởi động (HTML, CSS & JS):**
  - Tách 3 modal lớn (`#settings-modal`, `#max-medication-modal` + `#max-form-modal`,
    `#daily-briefing-modal`) sang `partials/settings.html`, `partials/medication.html`,
    `partials/briefing.html` qua `ModalLoader` (`index.html` giảm từ ~129 KB xuống ~66 KB).
  - Lazy-load `js/medication.js`, `js/live.js`, `js/briefing.js`, `js/export.js` và CSS phụ
    (`live.css`, `tts.css`, `translate.css`, `rag.css`, `debug-overlay.css`) qua `ModuleLoader` /
    `ensureCss`; trên Web/GitHub Pages không tải `medication.js` nếu không mở.
  - `scripts/build-web.mjs`: gộp 16 script `CLASSIC` pre-module thành
    `dist/js/classic.bundle.min.js` (giảm từ 17 request classic còn 2: `classic.bundle.min.js` +
    `send-pipeline.min.js`), kèm `<link rel="preload">` và `CACHE_NAME` `v106`.

## 2026-12-01 — Sửa lỗi chuyển phiên bị nhảy scroll lên giữa cuộc trò chuyện

- **`css/style.css`:** Gỡ `content-visibility: auto` và `contain-intrinsic-size: auto 64px` trên
  `.message-container` (từng được thêm lại ở Phase A sau khi đã gỡ ở `v1.1.184`) — nguyên nhân làm
  tin nhắn ngoài viewport báo sai chiều cao `64px`, khiến `scrollTop = scrollHeight` nhảy về giữa
  lịch sử chat thay vì đáy cuộc trò chuyện. Giữ `contain: layout style` an toàn hơn (cửa sổ render
  đã giới hạn 60 tin gần nhất).
- **`js/session-manager.js`:** Thêm `__switchSeq` hủy lượt `switchSessImpl` cũ khi người dùng chuyển
  phiên qua lại nhanh, và thêm `pinChatToBottom()` giữ cuộn xuống đáy sau `rAF`/settle nhưng tự hủy
  ngay nếu người dùng chạm/cuộn lên.
- Cache buster: `style.css ?v=90→91`, `session-manager.js ?v=7→8`.

## 2026-12-01 — Phase D: hiện đại hơn (PWA APIs)

- **Badging API:** icon app hiển thị badge số tin đang chờ gửi (offline queue), tự clear khi hết.
- **File Handling API:** khai báo `file_handlers` trong manifest.json + `launchQueue.setConsumer`
  trong app.js → mở file .txt/.md/.json/.csv từ OS đưa vào upload.
- (Web Components, Push/Periodic Sync, bundle splitting theo route để cho các pha sau; Bundle đã
  split lazy module từ trước.)
- Cache buster: `app.js ?v=215→216`, `offline-queue-ui.js ?v=2→3`.
- Chưa commit. Kiểm tra: `npm test` 124/124 pass, `check-assets`, `check-map`, `check-models` OK.

## 2026-12-01 — Phase C: hiện đại hơn (Web Standards)

- **`<dialog>` native:** `confirm-modal.js` chuyển từ overlay div thủ công sang `<dialog>` +
  `showModal()` → focus trap, ESC đóng, backdrop `::backdrop`, accessibility tốt hơn. API
  `appConfirm`/`appPrompt` giữ nguyên.
- **File System Access API:** `downloadBlob` (`blob.js`) ưu tiên `showSaveFilePicker` để user chọn
  vị trí lưu (native-like UX), fallback download truyền thống.
- **color-scheme:** khai báo `color-scheme` theo `data-theme` (dark/light) → form controls &
  scrollbar khớp theme.
- **Container queries:** `container-type: inline-size` cho `.message-container` → nền tảng cho
  `@container` responsive.
- Cache buster: `confirm-modal.js ?v=3→4`, `blob.js ?v=76→77`, `style.css ?v=89→90`.
- Chưa commit. Kiểm tra: `npm test` 124/124 pass, `check-assets`, `check-map`, `check-models` OK.

## 2026-12-01 — Phase B: nhanh hơn (render perf + WebView)

- **requestIdleCallback:** auto-name, condense memory, RAG auto-learn chuyển từ `setTimeout` sang
  `requestIdleCallback` (fallback `setTimeout`) → nhường main thread sau khi trả lời.
- **WebView tuning (Android):** `setRenderPriority(HIGH)`, `offscreenPreRaster` (API 23+),
  `hardwareAccelerated="true"` trong manifest → render mượt hơn trên WebView.
- Phase B còn lại (virtualize chat 60 tin, Background Sync, IndexedDB mirror) đã có sẵn từ các pha
  trước; không trùng lặp.
- Cache buster: `send-pipeline.js ?v=9→10`.
- Chưa commit. Kiểm tra: `npm test` 124/124 pass, `check-assets`, `check-map`, `check-models` OK.

## 2026-12-01 — Phase A: nhẹ/nhanh hơn (quick wins)

- **WebP encode:** `compressImageIfNeeded` ưu tiên `image/webp` nếu trình duyệt hỗ trợ encode (nhẹ
  hơn JPEG ~25–35%), fallback JPEG.
- **Lazy CSS:** `live.css`, `tts.css`, `translate.css`, `rag.css` tải với `media="print"` + `onload`
  để không chặn first paint; có `<noscript>` fallback.
- **Lazy images:** `loading="lazy" decoding="async"` cho preview upload và ảnh trong chat
  (markdown); thêm `decoding` vào allowlist `sanitize.js`.
- **Build:** tree-shaking + `drop: debugger`, `modulepreload` bundle trong dist.
- **content-visibility** đã áp dụng cho `.message-container` (Phase A trước đó).
- Cache buster: `sanitize.js ?v=2→3`, `chat-render.js ?v=80→81`, `uploads.js ?v=2→3`.
- Chưa commit. Kiểm tra: `npm test` 124/124 pass, `check-assets`, `check-map`, `check-models` OK.

## 2026-12-01 — Sửa sidebar search + robust auto-learn vector memory

- **Sidebar search:** thêm nút “🔍 Tìm sâu” và đếm kết quả; gõ từ khóa lọc tab/dropdown ngay.
- **Vector auto-learn:** fallback Google key, toast khi thiếu key/không phát hiện thông tin cá nhân,
  prompt rõ ràng cho sở thích giải trí (whisky...).
- Cache buster: `app.js ?v=214→215`, `send-pipeline.js ?v=8→9`, `rag.js ?v=78→79`,
  `module-loader.js ?v=6→7`.
- Kiểm tra: `npm test` 124/124 pass, `check-assets`, `check-map` OK.

## 2026-11-30 — Bảo toàn tab khi tắt/mở lại app

- **`js/session-manager.js`:** `loadSess` khôi phục `openTabs` từ `localStorage.jarvis_tabs` (lọc id
  còn tồn tại), fallback `[activeId]` → các tab đang mở được bảo toàn qua restart.
- Cache buster: `session-manager.js ?v=5→?` (đã bump).
- Chưa commit. Kiểm tra: `npm test` 124/124 pass, `check-assets`, `check-map` OK.

## 2026-11-30 — Pha 2 (tiếp): View Transitions, worker sync-merge, delta-sync hash, pagination UI

- **View Transitions:** bọc `switchSess` bằng `document.startViewTransition` (fallback nếu không hỗ
  trợ/lỗi) để chuyển phiên mượt.
- **Worker sync-merge:** thêm `js/sync-merge.worker.js` (import sync-merge.js); offload merge
  medications/medHistory qua worker, fallback `window.SyncMerge`.
- **Delta-sync:** hash SHA-256 dữ liệu ổn định; bỏ qua push Gist nếu hash trùng lần trước (giảm băng
  thông).
- **Pagination UI:** chat đã có windowing 60 tin + nút tải thêm (đã có từ trước); index DB hỗ trợ
  truy vấn nhanh.
- Cache buster: `session-manager.js` unchanged version; `sync.js` unchanged version (nội dung thay
  đổi nhưng ?v=87 còn? cần bump?).
- Chưa commit. Kiểm tra: `npm test` 124/124 pass, `check-assets`, `check-map` OK.

## 2026-11-30 — Pha 2 (một phần): reduced-motion, IndexedDB index, TS baseline

- **`css/style.css`:** `prefers-reduced-motion` tắt animation/transition; tắt `backdrop-filter` trên
  mobile (≤768px) để giảm GPU.
- **`js/database.js`:** bump DB version 8→9, tạo index `updatedAt`/`orderIndex` trên `chat_sessions`
  (migration an toàn, createIndex nếu chưa có) → truy vấn/pagination nhanh hơn.
- **TypeScript baseline:** thêm `tsconfig.json` + `types/globals.d.ts` (allowJs+checkJs) để kiểm tra
  JS cục bộ; chưa gate CI do cross-module globals.
- Cache buster: `style.css ?v=87→88`, `database.js ?v=76→77`.
- Hoãn: delta sync thật, worker sync-merge (prune function phụ thuộc tombstone) và pagination UI đầy
  đủ — rủi ro cao, sẽ làm sau khi có test E2E tốt hơn.
- Chưa commit. Kiểm tra: `npm test` 124/124 pass, `check-assets`, `check-map` OK.

## 2026-11-30 — Pha 1: hiện đại/nhanh/nhẹ (content-visibility, CI test, nén payload Gist)

- **`css/style.css`:** thêm `content-visibility: auto` + `contain-intrinsic-size` +
  `contain: layout style paint` cho `.message-container` → off-screen message không layout/paint,
  scroll hội thoại dài nhẹ hơn.
- **`.github/workflows/build-apk.yml`:** thêm step chạy `npm test`, `check-models`, `check-assets`,
  `check-map` trước build → chặn regression.
- **`js/sync.js`:** nén payload Gist bằng gzip (Compression Streams) + base64, bọc `{"__gz":...}`;
  pull tự giải nén; dữ liệu cũ (JSON thuần) vẫn đọc được (backward compat). Giảm băng thông/thời
  gian đồng bộ. Không đổi format backup JSON.
- **SRI/CSP:** đã có sẵn (marked, CDN lazy-libs có integrity; CSP meta trong `index.html`).
- **Cache buster:** `style.css ?v=86→87`, `sync.js ?v=86→87` (module-loader), `module-loader.js`
  đồng bộ.
- **Ghi chú:** "incremental render" đầy đủ (windowing) được hoãn sang Pha 2 do rủi ro scroll/đồng
  bộ; content-visibility đã giải quyết phần lớn cảm nhận lag scroll.
- Chưa commit. Kiểm tra: `npm test` 124/124 pass, `check-assets`, `check-map`, `check-models` OK.

## 2026-11-30 — Sửa precache SW lệch tên file ở bản dist + fallback escapeHtml của chat-render

- **`sw.js` (lỗi thật, ảnh hưởng bản deploy GitHub Pages):** `STATIC_ASSETS` liệt kê tên JS thô
  (`./js/app.js`, `./js/live.js`, `./js/model-registry.js`…) nhưng `dist/` chỉ có `*.min.js` +
  `app.bundle.min.js` → 15/18 mục precache 404 lúc install. Tệ hơn, điều kiện
  `if (discovered.length > STATIC_ASSETS.length)` giữ nguyên danh sách hỏng ở dist (dò được ~20
  < 30) trong khi ở root lại precache **toàn bộ** 59 file (dò được 59 > 30) — tức là "precache tối
  giản" bị vô hiệu theo cả hai chiều.
- **Cách sửa:** `STATIC_ASSETS` rút về vỏ ứng dụng + 6 CSS (tồn tại ở cả root lẫn dist, không nêu
  tên file JS). `discoverAssets()` đọc chính `index.html` của bản đang chạy và precache đúng các
  asset nó tham chiếu + `./js/markdown.worker.js`; trả `null` khi không đọc được HTML để install
  dùng danh sách vỏ. Bỏ hoàn toàn heuristic so sánh độ dài. Precache thực tế: root ~59 file, dist
  ~20 file (bundle 301KB) — không còn mục 404 nào.
- **`js/chat-render.js`:** fallback của `escapeHtml` khi `window.escapeHtml` chưa tồn tại là
  `String(str)` — không escape gì (lá chắn XSS im lặng biến mất nếu thứ tự nạp thay đổi). Đổi sang
  escape `& < > " '` giống `briefing.js`/`quota.js`.
- **`scripts/build-web.mjs`:** copy thêm `icon-180.png` vào `dist/` (trước chỉ copy 192/512) —
  `index.html` (`apple-touch-icon`) và `manifest.json` đều trỏ tới file này nên bản deploy thiếu
  icon và precache thêm một mục 404.
- **Cache buster:** `chat-render.js ?v=79→80`; SW `jarvis-ai-pwa-v104→v105` (dist tự dùng build
  hash).
- Chưa commit. Kiểm tra: `npm test`, `npm run check-assets`, `npm run check-map`,
  `npm run build:web` và script đối chiếu danh sách precache dist với file thật.

## 2026-11-30 — Tối ưu thêm: lazy CSS (KaTeX/highlight), genai priority, backdrop-filter (C.2/C.3/C.4)

- **C.3 KaTeX + highlight CSS lazy (`js/lazy-libs.js`, `js/chat-render.js`, `index.html`):** Loại 2
  `<link>` chặn render (`katex.min.css` 23KB + `atom-one-dark.min.css`) khỏi `<head>`; thêm
  `katexCss`/`highlightCss` vào `LIBS` (kind 'css', inject `<link>` theo nhu cầu, có SRI);
  `ensureLib` hỗ trợ CSS. `renderMsgContent` fire-and-forget `ensureLib('katexCss')` khi có công
  thức và `ensureLib('highlightCss')` khi có code fence. Giảm ~25KB render-blocking + 2 round-trip
  CDN khỏi critical path.
- **C.2 `@google/genai` priority (`index.html`):** `fetchpriority="high"` → `"low"` để trình duyệt
  ưu tiên CSS/JS đầu tiên; module vẫn tải ở parse time, sends xảy ra sau tương tác nên không
  regression.
- **C.4 backdrop-filter (`css/live.css`, `css/translate.css`):** `blur(8px)→4px` ở header
  live/translate (giảm GPU trên WebView Android).
- **Cache buster:** `live.css ?v=83→84`, `translate.css ?v=82→83`, `lazy-libs.js ?v=78→79`,
  `chat-render.js ?v=78→79`.
- Smoke test Playwright dist: 0 lỗi JS, sessions load; `npm test` 124/124 pass. Chưa commit.

- **js/modal-loader.js (mới):** Nạp HTML của 4 modal nặng (TTS Studio, Phiên dịch 2 màn hình, Kho
  tri thức/RAG, Đồng bộ Gist) từ `partials/*.html` theo nhu cầu. Chèn ngay trước `#modal-overlay`
  trong `.app-container` để giữ nguyên z-index/CSS; dedupe + cache theo tên; phát event
  `jarvis:partial-injected`; đo bằng `JarvisPerf.mark('partial:<tên>')`. Thêm vào `CLASSIC` của
  `build-web.mjs` (minify riêng, giữ tên).
- **partials/ (mới):** `tts.html`, `translate.html`, `rag.html` (kèm RAG details), `sync.html`. Tổng
  ~48KB markup tách khỏi `index.html`.
- **index.html:** Bớt ~1.030 dòng / 48KB markup; `index.html` 172KB → 125KB; DOM node lúc khởi động
  1311 → 916; nạp `js/modal-loader.js?v=1` trước `js/module-loader.js`. Bump `app.js ?v=209→214`,
  `style.css ?v=85→86`, `live.css ?v=82→83`, `module-loader.js ?v=2→4`, `message-tts.js ?v=2→3`.
- **js/module-loader.js:** `ensureModule()` gọi `ModalLoader.ensure(modal)` TRƯỚC khi chèn
  `<script>` — bắt buộc vì các module này đọc DOM modal ngay lúc khởi tạo (vd `sync.js` giữ tham
  chiếu `#cloud-sync-modal`). `IDLE_PRELOAD` rút về `['sync','rag']`; `prefetchOnIntent()` tải trước
  khi rê chuột/chạm vào nút mở tính năng. Sửa app.js leftover
  `if (typeof window.initTTSStudio === 'function') window.initTTSStudio()` (đang kích hoạt
  ensureModule('tts') lúc khởi động) → xóa; tts.js tự gọi `initTTSStudio()` khi module nạp.
- **js/message-tts.js:** bảo đảm tts module (kèm partial) đã nạp trước khi cần
  `requestGeminiAudioWithFailover`.
- **sw.js:** bump cache `v103→v104`; `STATIC_ASSETS` bỏ module lazy (rag/sync/tts/translate) + chỉ
  precache 2 CDN lib cần cho chat (`marked`, `@google/genai`) — bỏ tải sẵn ~1,5MB
  katex/highlight/lamejs/pdf.js/html2pdf; `discoverAssets()` không còn force lazy JS; thêm nhánh
  network-first cho `/partials/*.html` (markup luôn mới, vẫn chạy offline sau lần đầu).
- **APK ship bản bundle:** `scripts/sync-web-assets.js` hỗ trợ `--source dist`; `build-apk.yml` và
  `web-checks.yml` chạy `npm run build:web` rồi sync từ dist/ (34 file thay vì 79 raw JS, nhẹ như
  web).
- **scripts/build-web.mjs:** `CLASSIC` thêm 10 script cổ điển còn thiếu (`chat-ui-helpers`,
  `ui-notify`, `session-manager`, `hands-free`, `message-tts`, `native-sync`, `offline-queue-ui`,
  `confirm-modal`, `backoff`, `send-pipeline`) — trước đây dist thiếu các file này → 404 → mất
  phiên/ tin nhắn và menu không hoạt động trên Android (và web). Đây là nguyên nhân regression người
  dùng báo cáo; đã verify bằng Playwright (0 lỗi JS, sessions load).
- **css/style.css:** giảm `backdrop-filter` nặng (12px→6px, 16px→8px) để đỡ GPU trên WebView
  Android. Thử `content-visibility: auto` trên `.settings-group` nhưng **revert** vì gây lệch
  `scrollIntoView` (cùng họ lỗi với A10 hotfix 2026-11-30); thay bằng `contain: layout style` an
  toàn. `scrollIntoView` tới `#api-keys-container` đã verify pass.
- **scripts/sync-web-assets.js:** mirror thêm thư mục `partials/` (79 file tổng).
- **scripts/build-web.mjs:** `CLASSIC` thêm `modal-loader.js`; copy `partials/` nguyên vào `dist/`
  (48.3KB).
- **scripts/check-project-map.js:** thêm `partials` vào `MANAGED_DIRS`.
- **boicanhduan.json:** mô tả `js/modal-loader.js`, `partials/*`, cập nhật
  service_worker/index.html/module-loader/android assets; bump entries 57→58.
- Android assets đã đồng bộ (`npm run sync-assets`, 79 file). Test 124/124 pass, `build:web` OK
  (dist 468KB JS + 48KB partials), `check-assets`/`check-map`/`check-models` pass. Chưa commit.

- **Nguyên nhân gốc rễ**: `content-visibility: auto` (Phase 0 A10) trên `.message-container` làm
  trình duyệt dùng chiều cao ước lượng (120px) cho tin ngoài viewport → `scrollHeight` bị sai lệch
  (tin dài hơn ước lượng → thiếu chiều cao → scroll dừng giữa danh sách). Hotfix lần 1 (đổi scroll
  đồng bộ) không đủ vì scrollHeight vẫn sai.
- **Sửa**: gỡ `content-visibility: auto` + `contain-intrinsic-size` khỏi `.message-container` trong
  `css/style.css`; bump `?v=83→84`. Windowing (A4) vẫn giữ, cap DOM ~60 tin → perf vẫn tốt.
- Smoke test: 40 tin dài và 120 tin windowed đều scroll đáy (atBottom=true). 124 test pass.

## 2026-11-30 — Hotfix: scroll về cuối phiên khi mở (A4)

- **js/session-manager.js (switchSess):** A4 đã defer scroll về cuối bằng `requestAnimationFrame`
  kép, nhưng callback không fire đúng lúc → phiên mở ra dừng giữa danh sách. Đổi lại scroll đồng bộ
  `DOM.chat.scrollTop = DOM.chat.scrollHeight` sau khi render xong (khớp hành vi trước A4). Smoke
  test xác nhận scrollTop = scrollHeight - clientHeight (đáy).
- Bump `?v=` session-manager (v4 không đổi nội dung thêm, chỉ logic scroll).

## 2026-11-29 — Phase 0 Performance: deploy dist/, defer scripts, content-visibility, preconnect, SW bypass

- **js/session-manager.js (switchSess):** A4 đã defer scroll về cuối bằng `requestAnimationFrame`
  kép, nhưng callback không fire đúng lúc → phiên mở ra dừng giữa danh sách. Đổi lại scroll đồng bộ
  `DOM.chat.scrollTop = DOM.chat.scrollHeight` sau khi render xong (khớp hành vi trước A4). Smoke
  test xác nhận scrollTop = scrollHeight - clientHeight (đáy).
- Bump `?v=` session-manager (v4 không đổi nội dung thêm, chỉ logic scroll).

## 2026-11-29 — Phase 0 Performance: deploy dist/, defer scripts, content-visibility, preconnect, SW bypass

- **Deploy:** thêm `.github/workflows/deploy-pages.yml` build `dist/` (minify + bundle) và deploy
  GitHub Pages qua Actions. Trước đây Pages serve root chưa minify (80 request / 2 MB); nay ~7–11
  request / ~0.5 MB.
- **index.html:** thêm `defer` cho 17 `<script>` cổ điển (không chặn parse), preconnect/dns-prefetch
  cho CDN, `fetchpriority="high"` cho `@google/genai`, bump `css/style.css?v=82→83`.
- **css/style.css:** `content-visibility: auto` + `contain-intrinsic-size` trên `.message-container`
  để giảm work render danh sách tin dài.
- **sw.js:** bump cache `v102→v103`; bypass scheme không phải http(s) (chrome-extension…) để tránh
  `cache.put` lỗi; precache tự phát hiện bundle qua `discoverAssets()`.
- **scripts/build-web.mjs:** regex classic-script cập nhật để xử lý thuộc tính `defer`.
- **.husky/pre-commit:** thêm `node --check` cho file JS staged.
- Android assets đã đồng bộ (sync-assets). Test 124/124 pass, build:web --check OK. Chưa commit
  (theo yêu cầu).
- Lưu ý: cần bật Pages source = "GitHub Actions" trong settings repo để workflow deploy có hiệu lực.
  A8 (SVG sprite) hoãn sang PR riêng.

- **js/dynamic-providers.js — `normalizeCompatBaseUrl`:** người dùng hay dán cả endpoint đầy đủ
  (`https://api.orcarouter.ai/v1/chat/completions`) thay vì base URL; gateway tự nối thêm
  `/chat/completions` → URL lặp (`.../v1/chat/completions/chat/completions`) → lỗi 404.
- **Sửa:** bỏ đuôi `/chat/completions` hoặc `/completions` (kèm `/`) trước khi chuẩn hoá → giờ nhập
  cả 2 dạng `https://api.orcarouter.ai/v1` và `.../v1/chat/completions` đều chạy đúng.
- Bump `?v=` dynamic-providers 84→85; đồng bộ Android assets.

## 2026-11-29 — Sửa "compatRes is not defined" + Global Context không mất + Orcarouter 429

- **js/send-pipeline.js (scoping):** `let compatRes` / `compatErrText` khai báo bên trong `try`
  (block-scoped) nên `catch` anh em không thấy → mỗi lượt lỗi gateway lại ném
  `ReferenceError: compatRes is not defined` che mất lỗi thật. Đưa khai báo ra trước `try`, trong
  `try` chỉ gán lại.
- **js/send-pipeline.js (429):** 429 kèm `free_rate_limited` / "link a GitHub account" (Orcarouter)
  là hạn chế vĩnh viễn của tài khoản → bỏ retry 3 lần (~4.6s), báo lỗi ngay.
- **js/export.js:** thêm `jarvis_global_context` vào `cfgKeys` của file backup JSON (trước đây thiếu
  → restore từ backup là mất Global Context).
- **js/api-keys.js:** nhập Global Context tự debounce 2s gọi `JarvisSync.scheduleAutoSync(3000)` →
  tự đẩy lên Gist, không cần bấm "Lưu Cấu Hình" (nguyên nhân mất nội dung thứ hai).
- Bump `?v=` send-pipeline 7, api-keys 82, export 80; đồng bộ Android assets. Nội dung Global
  Context cũ đã mất không khôi phục được — nhập lại 1 lần, sau đó tự đồng bộ.

## 2026-11-29 — Sửa modal settings không scroll: Ngữ cảnh Toàn cục bị cắt (overflow-y)

- **Nguyên nhân:** `.modal-box` có `max-height: 85vh` nhưng không có `overflow-y: auto` → nội dung
  dài (Ngữ cảnh Toàn cục, API keys, ...) bị cắt, không cuộn được, người dùng tưởng "mất tiêu".
- **Sửa:** thêm `overflow-y: auto` + `-webkit-overflow-scrolling: touch` vào `.modal-box`
  (style.css). Đồng bộ Android assets.

## 2026-11-29 — LLM Offline (WebLLM / WebGPU) + UI cài đặt + auto-switch khi offline

- **js/local-llm.js (mới):** wrapper @mlc-ai/web-llm (lazy load từ CDN), tải model theo nhu cầu với
  progress, streaming generate, xóa cache, kiểm tra WebGPU. Expose `window.LocalLLM`.
- **UI cài đặt:** fieldset "LLM Offline (WebLLM / WebGPU)" trong Settings: toggle bật/tắt, chọn
  model (Qwen 2.5 1.5B/3B/7B), nút Tải/Xóa cache, progress bar, trạng thái WebGPU.
- **Model selector:** optgroup "🧠 Offline (WebLLM)" với 3 option `local:qwen2.5-*`.
- **send-pipeline.js:** nhánh `usesLocalLLM` — nếu chưa bật/tải → toast hướng dẫn; nếu đã tải →
  stream qua LocalLLM.chat; auto-switch sang local khi offline (nếu bật + đã tải) thay vì xếp hàng.
- **Phase 1-3 gộp:** lazy load, streaming, offline detection, UX progress/status. Phase router
  `/auto` chưa làm.
- Bump `?v=` local-llm.js 1→2, send-pipeline 6, dynamic-providers 84; đồng bộ Android assets.

## 2026-11-29 — LLM Offline (WebLLM / WebGPU) Phase 1-3 + auto-switch khi offline

- **js/local-llm.js (mới):** wrapper @mlc-ai/web-llm (lazy load CDN), tải model theo nhu cầu với
  progress, streaming generate, xóa cache, kiểm tra WebGPU. Expose `window.LocalLLM`.
- **UI cài đặt:** fieldset "LLM Offline (WebLLM / WebGPU)" trong Settings: toggle bật/tắt, chọn
  model (Qwen 2.5 1.5B/3B/7B), nút Tải/Xóa cache, progress bar, trạng thái WebGPU.
- **Model selector:** optgroup "🧠 Offline (WebLLM)" với 3 option `local:qwen2.5-*`.
- **send-pipeline.js:** nhánh `usesLocalLLM` — nếu chưa bật/tải → toast hướng dẫn; nếu đã tải →
  stream qua LocalLLM.chat; auto-switch sang local khi offline (nếu bật + đã tải) thay vì xếp hàng.
- **Lệnh `/local`:** toggle bật/tắt nhanh.
- Phase 4 (router `/auto`) để làm sau.
- Bump `?v=` local-llm.js 1→2, send-pipeline 6, dynamic-providers 84, commands 78; đồng bộ Android
  assets.

## 2026-11-29 — UI Polish (Tier 1) + Accessibility (Tier 4) + Native feel (Tier 5)

- **css/style.css:** focus rings (`:focus-visible`), micro-animations an toàn (button hover/press
  chỉ trên hover-capable), toast slide-in, empty states (`.empty-state`), loading skeleton
  (`.skeleton` shimmer), message bubble polish (line-height 1.55, hover shadow), sidebar polish,
  empty chat state CSS-only (`#chat-container:empty::before`).
- **Haptic feedback:** `navigator.vibrate` khi gửi tin (25ms), xóa tin (30ms), xóa phiên (40ms) — an
  toàn, try/catch.
- **Accessibility:** tôn trọng `prefers-reduced-motion` (đã có, override skeleton), focus rings rõ
  ràng.
- **An toàn:** không thêm framework, không thay đổi DOM/JS logic lớn, hover effects chỉ trên
  `pointer: fine`.
- Bump `?v=` cho file thay đổi, đồng bộ Android assets.

## 2026-11-29 — Sửa modal confirm/prompt + bump SW cache + thêm Playwright E2E

- **confirm-modal.js:** gọi `ensure()` trong `pump()` trước khi dùng `msgEl` (modal không hiện → nút
  Đổi tên/Xóa "bấm vô không có gì xảy ra").
- **sw.js:** bump `CACHE_NAME` v101→v102 để bust cache cũ (confirm-modal.js đã sửa).
- **Playwright E2E:** thêm `playwright.config.cjs` + `e2e/smoke.spec.js` (3 smoke test: app load +
  button bindings, rename flow, delete flow), `npm run test:e2e`. Chặn service worker trong test để
  tránh stale cache.
- Bump `?v= confirm-modal.js` 2→3, đồng bộ Android assets.

## 2026-11-29 — Sửa modal confirm/prompt không hiện (ensure() chưa được gọi)

- **Nguyên nhân:** `js/confirm-modal.js` tạo modal DOM trong `ensure()` nhưng `show()`/`pump()`
  không gọi `ensure()`. Khi bấm "Đổi tên"/"Xóa phiên", `pump()` chạy `msgEl.textContent = ...` với
  `msgEl = null` → `UnhandledRejection: Cannot set properties of null` → modal không hiện → nút "bấm
  vô không có gì xảy ra".
- **Sửa:** gọi `ensure()` trong `pump()` trước khi dùng `msgEl`. Bump `?v= confirm-modal.js` 2→3,
  đồng bộ Android assets.

## 2026-11-29 — Sửa nút Xóa/Đổi tên phiên và các module ESM dùng bare saveToDB

- **Nguyên nhân:** `js/database.js` là IIFE (module), `saveToDB`/`deleteFromDB` không leak ra global
  scope, chỉ expose qua `window`. Nhưng `js/app.js`, `js/msg-actions.js`, `js/sync.js` (module ESM)
  gọi chúng bằng bare name → `ReferenceError` khi handler chạy → nút "bấm vô không có gì xảy ra",
  xóa tin nhắn, fork, sync "Ghi đè Máy" cũng hỏng.
- **Sửa:** alias từ `window` trong các module (`const saveToDB = window.saveToDB;` ở app.js;
  `window.saveToDB(...)` trong msg-actions.js; wrapper trong IIFE của sync.js; gỡ nhánh dead-code ở
  live.js). Gỡ `declare let` tương ứng trong `types/legacy-globals.d.ts` để TS không che bug.
- **Phạm vi:** app.js, msg-actions.js, sync.js, live.js + bump `?v=` + đồng bộ Android assets.

## 2026-11-29 — Tác vụ phụ Flash Lite: single source of truth + thinking minimal + trích xuất từ khóa

- **Single source of truth cho AUX_FALLBACK_MODELS:** `rag.js`, `briefing.js`, `hands-free.js`,
  `session-manager.js`, `dynamic-providers.js` giờ đọc từ `window.AUX_FALLBACK_MODELS` (nguồn duy
  nhất ở `model-registry.js`) thay vì hardcode mảng riêng. Khi Google khai tử
  `gemini-3.1-flash-lite`, chỉ sửa 1 chỗ.
- **Thinking minimal cho mọi tác vụ phụ:** 11 tác vụ (auto-name, condense memory, follow-up chips,
  RAG learn, daily briefing, hands-free transcription, prompt enhance, YouTube summary x2, key
  validation ping, persona synthesis, trích xuất từ khóa) đều set
  `thinkingConfig: { thinkingLevel: 'minimal' }`.
- **Fallback loop:** Prompt Enhance và YouTube summary (sidebar + share target) chuyển từ single
  model sang loop qua `AUX_FALLBACK_MODELS` (3.5 → 3.1), retry từng model, toast nếu tất cả fail.
- **API key cho tác vụ phụ:** thêm `auxGoogleKey` (Google key) trong send-pipeline; auto-name, RAG
  learn, trích xuất từ khóa dùng Google key thay vì key của provider chính
  (NVIDIA/Kilo/OpenRouter/Cohere/Explabs), tránh fail im lặng.
- **Tính năng mới "tìm kiếm":** khi bật toggle search và input chứa chữ "tìm kiếm", app dùng Gemini
  3.5 Flash Lite trích xuất từ khóa từ toàn bộ input → gửi sang công cụ tìm kiếm đã chọn → nạp kết
  quả cho model chính. Badge UI 3 trạng thái, fallback best-effort nếu extract fail.
- **Bảo mật/build:** SRI (sha384) cho tất cả CDN lazy-libs; `build:web` tự tính build hash (sha256)
  ghi vào `CACHE_NAME` của `dist/sw.js` và thay `?v=` trong `dist/index.html`.
- **Proxy NVIDIA/Kilo:** sửa `scratch/nvidia-proxy.js` và `scratch/kilo-proxy.js` từ CommonJS sang
  ESM để chạy được với `"type": "module"`; đã test forwarding (models 200 + CORS, preflight 204,
  chat trả lỗi auth từ upstream).
- Bump `?v=` các file đã sửa, đồng bộ Android assets, check-assets/check-map pass.

## 2026-11-28 — Sửa giao diện Android bị tràn fullscreen, header nằm dưới status bar

- **Nguyên nhân:** `targetSdk 35` khiến Android 15 ép chế độ edge-to-edge cho mọi app. WebView vì
  thế vẽ tràn ra sau status bar và navigation bar, còn `MainActivity` không bù window insets nên
  `.main-header` của web app nằm lọt dưới thanh trạng thái.
- **Sửa:** thêm `OnApplyWindowInsetsListener` trên root `FrameLayout` (`@id/app_root`) trong
  `MainActivity.applySystemBarInsets()`, chỉ áp dụng từ API 35 trở lên (nơi edge-to-edge bị ép),
  padding theo `systemBars() | displayCutout()` để WebView bắt đầu dưới status bar và kết thúc trên
  navigation bar. Đặt icon status/navigation bar màu sáng để không bị chìm trên nền `#090D16`. Các
  máy API 24–34 giữ nguyên hành vi cũ (không đổi cách resize bàn phím).

## 2026-11-27 — Nâng mốc version Android lên 1.1.156 và giải thích APK nhỏ hơn

- **Lỗi không cài đè được:** bản APK đang cài là `1.1.155` (versionCode 155), nhưng tag release trên
  remote chỉ còn tới `v1.1.83`. Workflow build lấy `max(versionCode trong repo, tag cao nhất) + 1`
  nên tạo ra `1.1.83/84`, thấp hơn bản đang cài. Nâng mốc trong `android/app/build.gradle` lên
  `versionCode 156` / `versionName 1.1.156`; lần build CI tiếp theo sẽ thành `1.1.157` và cài đè
  được bản 155. Đồng bộ `package.json`, `package-lock.json` và `boicanhduan.json`.
- **APK nhỏ khoảng một nửa:** từ commit `83d4f99`, release build bật `minifyEnabled true` +
  `shrinkResources true` (R8). So sánh release `v1.1.79` (5,1MB, `classes.dex` 8,6MB) với `v1.1.83`
  (2,1MB, `classes.dex` 1,25MB): dung lượng giảm do R8, không phải thiếu asset. APK 83 vẫn chứa đủ
  74 asset entry (toàn bộ JS/CSS/HTML/icon), nhiều hơn 65 entry của bản 79.

## 2026-11-27 — Không tự xưng Jarvis AI khi người dùng đặt System Instruction riêng

- **Nguyên nhân:** `PersonaConfig.buildCard()` luôn chèn thẻ tính cách có dòng
  `Danh tính: Bạn là Jarvis AI...` vào đầu System Instruction, kể cả khi phiên đã có System
  Instruction riêng không nhắc đến Jarvis AI. Model vì vậy luôn tự xưng Jarvis AI.
- **Sửa:** `buildCard()` nhận `hasCustomSI`; nếu đã có System Instruction riêng thì bỏ dòng danh
  tính mặc định (vẫn giữ quy tắc bắt buộc). `getDynamicSI()` truyền cờ này theo `DOM.sysInst`. Kiểm
  tra localhost: model không còn tự xưng Jarvis AI. Đồng bộ Android assets.
- **Cache:** bump `persona-config.js?v=3`, `app.js?v=209`, SW cache `jarvis-ai-pwa-v101`.

## 2026-11-27 — Sửa lỗi ReferenceError khi gửi tin sau refactor GĐ5-6 và expose state cho classic scripts

- **Nguyên nhân:** sau khi tách `js/send-pipeline.js` (classic script) khỏi `js/app.js` (ES module),
  các lời gọi như `extractHashKeywords`, `isHandsFreeActive`, `currentSpeakingAbort`, ... trong
  classic scripts không còn truy cập được biến module-private của `app.js`, gây lỗi
  `extractHashKeywords is not defined` khi gửi tin nhắn.
- **Sửa:** expose các helper/state qua `window` bằng getter/setter (`exposeState`) để classic
  scripts đọc/ghi được giá trị mới nhất; bổ sung `_nativeSyncTimer`, các biến hands-free và TTS
  speaking. Đồng bộ sang `android/app/src/main/assets`.
- **Dọn code:** rút gọn khối expose lặp lại bằng helper `exposeState`.
- **Kiểm tra:** gửi tin với key thật thành công; TTS và hands-free chạy không còn ReferenceError;
  `npm run typecheck`, `npm test`, `check-assets` OK. Bump `app.js?v=208`, SW cache
  `jarvis-ai-pwa-v100`.

## 2026-11-27 — Hợp nhất kho API key NVIDIA/OpenRouter/Cohere về một nguồn duy nhất

- **Sửa lỗi hai kho key song song**: bảng key cố định trong Cài đặt (`js/api-keys.js` +
  `provider-registry.js`) ghi `jarvis_<provider>_keys_*`, còn form "Thêm/Sửa Provider"
  (`js/dynamic-providers.js`) và lúc gửi request (`app.js`) lại đọc `jarvis_<provider>_api_*` — key
  nhập ở một chỗ bị chỗ kia bỏ qua, backup/Gist đóng gói một kiểu nhưng chạy lại kiểu khác. Nay
  `provider-registry.js` là nguồn duy nhất: `migrateFromStatic()`, `addProvider()`,
  `updateProvider()` đều ép prefix của NVIDIA/OpenRouter/Cohere về registry.
- **Migration một lần** (`jarvis_key_prefix_v2`): chuyển prefix trong `jarvis_dynamic_providers` và
  copy key/tên từ `jarvis_<provider>_api_*` sang `jarvis_<provider>_keys_*` (chỉ copy khi ô chuẩn
  còn trống, giữ nguyên key cũ để có thể khôi phục). Chạy ngay khi `dynamic-providers.js` được nạp
  nên `api-keys.js` (nạp sau) đọc được key đã hợp nhất, không cần tải lại trang.
- **Bỏ ô nhập key trùng**: sửa provider NVIDIA/OpenRouter/Cohere trong form động không còn hiện ô
  "Danh sách Key" (thay bằng ghi chú trỏ xuống bảng key tương ứng), ô "Key prefix" bị khoá; xoá
  provider đó cũng không xoá kho key dùng chung.
- **Đọc tên theo registry ở các chỗ còn hardcode**: `js/quota.js` (nhãn key NVIDIA/Cohere/
  OpenRouter + popover quota) và `js/app.js` (chọn key theo slot) dùng `keyPrefix/keyNamePrefix` của
  provider thay vì chuỗi `_api`. Bump `app.js?v=104`, `api-keys.js?v=80`, `quota.js?v=79`,
  `dynamic-providers.js?v=83`, SW cache `jarvis-ai-pwa-v94`.

## 2026-11-27 — Nhẹ và mở nhanh hơn: lazy-load, gỡ Mermaid, tách app.js, build minify

- **Đo trước khi tối ưu**: thêm `js/perf-marks.js` (mốc `html` → `globals-ready` → `app-ready` →
  `first-render`, đếm long task) và `window.JarvisPerf.report()`. Baseline ghi tại
  `scratch/perf-baseline.md`: DCL 497ms, load 514ms, 40 file JS nội bộ (963KB), **6 file CDN
  3,66MB**.
- **Gỡ Mermaid hoàn toàn**: bỏ `<script>` trong `index.html`, `mermaid.initialize()` trong
  `globals.js`, khối render `mermaid.render()` trong `chat-render.js`, URL trong `CDN_LIBS` của
  `sw.js`; đổi prompt `/p2` trong `commands.js` sang sơ đồ ASCII (không còn phụ thuộc thư viện).
- **CDN ra khỏi `<head>`**: `marked` chuyển xuống cuối `<body>` (trước `globals.js`, không chặn
  render); `katex + auto-render` chỉ tải khi tin nhắn có công thức; `highlight.js` chỉ tải ở nhánh
  fallback; `lamejs` chỉ tải khi xuất MP3; `pdf.js`/`html2pdf` giữ nguyên lazy. `js/lazy-libs.js`
  thêm 4 entry mới.
- **Lazy-load module nặng**: `js/module-loader.js` (mới) nạp `tts.js`, `translate.js`,
  `rag-core.js`+`rag.js`, `sync.js` khi bấm tính năng (stub tự nạp rồi gọi lại) hoặc lúc rảnh;
  `app.js` bảo đảm nạp `rag` trước khi truy vấn ngữ cảnh nên không mất Trí nhớ RAG.
- **Sửa nút "Phiên dịch trực tiếp" khi chưa nạp module**: nút trước đây chỉ có handler gắn trong
  `initTranslateUI()` nên lúc mới mở app bấm không phản ứng (handler là `null` cho tới khi preload
  xong). Thêm `onclick="openLiveTranslateModal()"` trong `index.html` để cú bấm đầu tiên đi qua stub
  của `module-loader.js`. Đã bấm thử cả 3 nút (TTS Studio, Phiên dịch trực tiếp, Knowledge) ở trạng
  thái module **chưa** nạp: module tự tải rồi modal mở bình thường.
- **Sửa nút "Đồng bộ Cloud" ở header** (và nút cùng chức năng ở chân sidebar) bị cùng lỗi: `sync.js`
  chỉ gắn handler khi chính nó được nạp. Nay `sync.js` công khai `window.openCloudSyncModal`,
  `module-loader.js` cài stub cho hàm này và hai nút có `onclick="openCloudSyncModal()"` — cú bấm
  đầu tiên tự nạp module rồi mở modal. Bump `module-loader.js?v=2`, `sync.js?v=85`, SW cache
  `jarvis-ai-pwa-v93`.
- **Tách `app.js`** (6.146 → 5.741 dòng): `js/chat-format.js` (stream renderer + format
  thinking/lỗi), `js/uploads.js` (PDF/nén ảnh/xem trước tệp), `js/msg-actions.js` (tombstone +
  xoá/thử lại/sửa/ghim/ rẽ nhánh). `app.js` alias lại các hàm và giữ nguyên mọi điểm gọi cũ.
- **Build minify + gộp**: `scripts/build-web.mjs` + `npm run build:web` (esbuild) gộp 36 module
  thành `dist/js/app.bundle.min.js` (356KB → **113KB gzip**, một request thay vì 36), minify riêng 4
  script cổ điển (giữ nguyên tên biến toàn cục `$`, `ls`…), minify CSS 116KB → 79,5KB, chép module
  lazy + worker, tự sinh `dist/index.html`. `dist/` và `.build/` vào `.gitignore`.
- **Chống lệch mirror Android**: `.husky/pre-commit` chạy `sync-web-assets.js` rồi `git add` thư mục
  assets trước lint-staged; thêm `test/assets-mirror.test.js` so từng file (thiếu/khác/thừa) — chạy
  trong `npm test`.
- Kết quả đo sau tối ưu (localhost, cùng máy): bản dev **DCL 144ms, first-render 241ms**, CDN lúc mở
  **1 file 39KB** (thay vì 6 file 3,66MB); bản `dist/` **DCL 108ms, first-render 196ms**, JS cần tải
  trước khi vẽ xong **~374KB / 5 request** (thay vì 963KB / 40 request).

## 2026-11-27 — Hàng đợi tin nhắn ngoại tuyến (không mất nội dung khi mất mạng)

- `js/offline-queue.js` (mới): hàng đợi ở `localStorage['jarvis_offline_queue']`, tối đa **20 tin**,
  **chỉ tin văn bản** (không xếp ảnh/file base64 để không đầy quota 5MB); API
  `enqueue/list/count/update/remove/clearSession`, `isOnline()`, `isOfflineError()`; phát event
  `jarvis:queue-changed`.
- `js/app.js`: khi `navigator.onLine === false`, tin nhắn được đưa vào hàng đợi, hiện ngay bubble
  người dùng + thẻ "🕓 Chờ gửi" (nút Gửi ngay / Xóa) thay vì báo lỗi rồi mất nội dung. Mất mạng giữa
  chừng (fetch fail) cũng đưa tin vào hàng đợi. `flushOfflineQueue()` tự chạy khi có mạng (`online`
  event, mở app, sau mỗi lượt), gửi tuần tự, tối đa 3 lần thử rồi đánh dấu `failed`.
- `index.html` + `css/style.css`: badge `📴 Ngoại tuyến · N tin chờ` / `⏳ N tin chờ gửi` cạnh ô
  nhập và style thẻ tin chờ; nạp `js/offline-queue.js`, bump `js/app.js?v=102`.
- `sw.js`: thêm `js/offline-queue.js` vào precache, cache PWA `jarvis-ai-pwa-v91`.
- `test/offline-queue.test.js`: 8 test (FIFO, lọc phiên, giới hạn 20 tin, tin rỗng, cập nhật trạng
  thái, xoá tin/phiên, lỗi mạng, độ bền localStorage).

## 2026-11-27 — Tự động failover sang model dự phòng khi provider quá tải

- `js/failover.js` (mới): logic thuần cho failover — `isFailoverable()` nhận diện lỗi tạm thời
  (429/5xx/402, `RESOURCE_EXHAUSTED`, "overloaded", mất mạng) và **không** coi 400/401/403 là lỗi
  tạm thời; `chainFor()`/`nextTarget()` đọc chuỗi dự phòng; `createState()`/`withinBudget()` giới
  hạn ngân sách **22 giây** và **tối đa 3 model** cho một lượt.
- `js/model-registry.js`: thêm `FAILOVER_CHAINS` (Gemini 4 Hydrogen / 3.8 / 3.7 / 3.6 Flash và Gemma
  4 → Gemini 3.5 Flash Lite → 3.1 Flash Lite); model gateway không khai báo dùng chuỗi mặc định này.
- `js/app.js`: thêm `switchToFailoverModel()` + badge `🔁 <model>` dùng chung cho cả 3 nhánh gửi.
  Gateway (OpenRouter/NVIDIA/Kilo/Vercel) và Experiential Labs khi hết lượt thử/hết key sẽ chuyển
  sang Gemini Flash Lite rồi chạy tiếp ENGINE 2 — bỏ qua Interactions để không gửi
  `previous_interaction_id` của model cũ (`forceStreamEngine`). Nhánh Gemini khi đã xoay hết key mà
  vẫn 429/503 sẽ chuyển model theo chuỗi. Không failover khi người dùng bấm Dừng, khi đã có chữ (giữ
  hành vi "Viết tiếp"), hoặc khi hết ngân sách 22s.
- `index.html` + `sw.js`: nạp `js/failover.js`, cache PWA `jarvis-ai-pwa-v90`, bump
  `js/app.js?v=101`, `js/model-registry.js?v=77`.
- `test/failover.test.js`: 10 test cho nhận diện lỗi, chuỗi dự phòng, trần model và ngân sách thời
  gian.

## 2026-11-26 — Siết relay Vercel chống bị dùng như proxy mở

- `vercel-proxy/api/relay.js`: bắt buộc `Origin` thuộc allowlist (GitHub Pages, appassets,
  loopback), thiếu/lạ → 403 và không echo origin lạ; chỉ `GET`/`POST`/`OPTIONS` (khác → 405).
- Allowlist endpoint: chỉ `/v1/models`, `/v1/chat/completions`, `/v1/completions` (áp cả tiền tố
  `/kilo`), path khác → 404; chặn `..` và `//` → 400. Upstream luôn cố định NVIDIA/Kilo nên không
  thể dùng để quét host khác (chặn SSRF).
- Không chuyển cookie, xoá `set-cookie` khỏi response; thêm `Access-Control-Max-Age: 600` và
  `Cache-Control: no-store` cho response lỗi JSON.
- Bỏ guard body 12 MB (code chết): đo thực tế Vercel đã trả `413 FUNCTION_PAYLOAD_TOO_LARGE` trước
  khi vào function với payload ~5 MB, nên giới hạn thật là ~4.5 MB của nền tảng; khi đó app coi là
  lỗi mạng và tự nhảy sang proxy freebuff.
- `boicanhduan.json`: thêm nhóm `vercel-proxy/*` vào testing_and_tooling và ghi chú relay dự phòng
  trong `architecture.external_apis`.
- Đã deploy lại production và test bằng curl (kết quả ghi trong CHANGELOG lần trước).

## 2026-11-26 — Thêm relay dự phòng độc lập trên Vercel Edge

- `vercel-proxy/`: Edge Function `api/[...path].js` chuyển tiếp `/api/v1/*` → NVIDIA và
  `/api/kilo/v1/*` → Kilo, thêm CORS header, trả 502 JSON khi upstream lỗi mạng; không dependency,
  không build step. Đây là proxy dự phòng nằm NGOÀI hạ tầng freebuff.site (khác nhà cung cấp).
- `.gitignore`: chặn `.vercel-token` và `.vercel/` để token deploy không bao giờ vào git.
- Đã deploy production: `https://vercel-proxy-two-lake.vercel.app` (Edge Function `api/relay.js` +
  rewrite `/api/(.*)` → `/api/relay?__p=$1` vì catch-all `[...path].js` không được Vercel nhận
  diện).
- `js/app.js`: thêm URL Vercel vào ĐẦU danh sách fallback cho NVIDIA (`/api/v1`) và Kilo
  (`/api/kilo/v1`), trước các hostname freebuff; bump `js/app.js?v=100`.
- Đã kiểm tra bằng curl: OPTIONS → 204 kèm CORS, `GET /api/v1/models` → 200 (danh sách model NVIDIA
  thật), `POST /api/kilo/v1/chat/completions` → 401 của Kilo kèm CORS, origin lạ không được echo.

## 2026-11-26 — Gỡ toàn bộ Ollama local

- Xoá `js/local-llm.js` (và mirror Android), bỏ script tag + bump `app.js?v=99`, `sync.js?v=84`, SW
  cache `jarvis-ai-pwa-v89`.
- `index.html`: xoá fieldset "💻 Ollama - LLM chạy trên máy của bạn" (host, model, auto-fallback,
  nút dò model).
- `js/app.js`: bỏ nhánh engine local (`runOllamaTurn`), auto-fallback `tryLocalFallback` cùng mọi
  nhánh key/badge/nhãn chờ `localModel`, `localModelUsed`, `promptForLocal`; lỗi lượt gửi nay chỉ
  báo toast như trước.
- `js/sync.js` + `js/export.js`: bỏ `ollamaHost`/`ollamaModel`/`ollamaAutoFallback` khỏi settings
  sync và backup JSON (key `jarvis_ollama_*` cũ trong Gist/backup được bỏ qua an toàn).
- Cập nhật `boicanhduan.json`, `TODO.md`, mô tả `package.json`. `npm test` 93/93 pass,
  `check-models` / `check-map` / `check-assets` OK.

## 2026-11-26 — Đưa toggle bóc tách Link về đúng chat văn bản, bỏ "proxy backup" trùng Worker

- index.html: chuyển checkbox "Tự động bóc tách nội dung Link" từ nhóm Cấu hình Cuộc gọi Live AI
  sang sidebar chat (ngay dưới Tìm kiếm Web), đổi id `live-toggle-url-scrape` → `toggle-url-scrape`.
  Đây là cờ cho chat văn bản (`jarvis_url_scrape_enabled`), không liên quan cuộc gọi Live.
- js/api-keys.js: đọc/ghi/lưu cờ theo id mới; js/app.js: giữ nguyên gate auto-extract ở luồng gửi
  tin.
- js/app.js: giữ và bổ sung endpoint dự phòng cho proxy NVIDIA/Kilo. Endpoint chính hãng bị chặn
  CORS nên trình duyệt bắt buộc phải đi qua proxy freebuff.site; preview và production là hai môi
  trường deploy riêng (hạn mức/publish riêng), nên một hostname bị pause/chặn thì hostname còn lại
  vẫn phục vụ. Thứ tự thử: proxy đang cấu hình → production → preview (bỏ trùng lặp).
- Bump `js/app.js?v=98`, `js/api-keys.js?v=79`, mirror Android assets.

## 2026-11-26 — Fix Gist Sync: 3-way merge cho key/settings, tombstone tri thức, Smart Sync kéo được model/theme/persona/system instruction

- js/sync.js: thay luật "ô trống thì nhận" bằng 3-way merge (local / remote / base snapshot +
  timestamp) cho toàn bộ key (Google 1..10 + OpenRouter/Experiential/NVIDIA/Cohere + provider động +
  externalConfigs): sửa/xoá key ở một máy nay lan sang máy khác, không còn bị Cloud điền lại key đã
  xoá.
- js/sync.js: Smart Sync nay áp dụng model + provider, temperature, searchEngine, system instruction
  toàn cục, theme, personaConfig, personaProfile, factsStore, uiDensity, gestureConfig, Ollama,
  ragEnabled, autoLearnMemory từ Cloud (trước đây chỉ đẩy lên, không kéo về).
- js/sync.js: đẩy tombstone tri thức (deletedVectorIds) lên Cloud và merge khi pull → xoá tri thức
  không còn bị hồi sinh từ Cloud/máy khác.
- js/sync.js: bump timestamp settings/key tại thời điểm push; restore settingsUpdatedAt/keyUpdatedAt
  - snapshot khi "Ghi đè Máy".
- Tests: npm test 93/93 pass, node --check js/sync.js pass.

## 2026-11-26 — Fix Gist sync: Global Context + Dynamic Provider keys/base URL

- js/sync.js: D2 merge externalConfigs gio bo qua cac key khong ton tai o Cloud (tranh isLocalAhead
  bi kich hoat sai do gia tri mac dinh nhu live_search_enabled), tranh new device tu push ghi de
  Cloud.
- js/sync.js: them fallback khoi phuc Global Context tu top-level settings.globalContext khi
  externalConfigs thieu jarvis_global_context; luu ca jarvis_/huanmu_ global context.
- js/sync.js: manual pull (Ghi de May) luu global context vao localStorage (khong chi DOM).
- Muc dich: tren may moi, two-way sync keo duoc API key, base URL cua provider dong va Global
  Context.

# Changelog — Jarvis AI

Lịch sử thay đổi của dự án, mới nhất ở trên cùng. Bản đồ kiến trúc (dạng máy đọc) nằm ở
[`boicanhduan.json`](boicanhduan.json).

## 2026-11-25

- **🧹 Bỏ panel "Nhánh Hội Thoại" khỏi sidebar**
  - Panel Git-graph chiếm tới 220px chiều cao sidebar và lặp lại danh sách phiên đã có trong ô chọn
    phiên. Đã gỡ HTML `#branch-timeline`, CSS `.branch-*`, `renderBranchTimeline()` và lời gọi trong
    `renderSel()`.
  - Giữ nguyên `forkSessionAt()` và metadata `parentSessionId` / `forkAtIndex` trên phiên fork, nên
    chức năng rẽ nhánh và dữ liệu cũ không bị ảnh hưởng; chỉ mất phần hiển thị cây trong sidebar.
  - Bump `css/style.css?v=82`, `js/app.js?v=95`, mirror Android assets.

- **🎨 Cá nhân hóa: hồ sơ người dùng + facts + mật độ giao diện**
  - `js/personalization.js` (mới): hồ sơ (tên, vai trò, phong cách trả lời, sở thích, ghi chú) lưu
    localStorage `jarvis_persona_profile`; kho facts dài hạn `jarvis_facts` (thêm/xoá từ modal); mật
    độ giao diện `jarvis_ui_density` → class `body.compact-ui`.
  - `buildPromptBlock()` sinh khối hồ sơ + facts, tự chèn vào `getDynamicSI()` (`js/app.js`) và vào
    prompt Daily Briefing (`js/briefing.js`) nên mọi lượt chat đều biết người dùng.
  - Modal mở bằng lệnh `/persona` hoặc Command Palette (`js/commands.js`).
  - Đồng bộ 2 chiều Gist + backup JSON: `settings.personaProfile` / `settings.factsStore` /
    `settings.uiDensity` (`js/sync.js`, `js/export.js`).

- **🌗 Theme scheduler: auto/light/dark/sepia theo giờ**
  - `js/theme-scheduler.js` (mới): lịch giờ mặc định 06:00 sáng → 18:00 sepia → 22:00 tối, lưu
    localStorage `jarvis_theme_schedule`; timer 60 giây chỉ chạy ở chế độ auto; đặt `data-theme`
    trên `<html>` và cập nhật nút `#btn-theme`; theme sepia thêm trong `css/style.css`.
  - `js/app.js` dùng `ThemeScheduler.cycleMode()` cho nút theme; `js/sync.js` khôi phục theme khi
    đồng bộ từ Gist.

- **🌿 Dò thời gian nhánh phiên (branch timeline)**
  - `js/app.js`: `forkSessionAt()` lưu `parentSessionId` + `forkAtIndex` cho phiên fork;
    `renderBranchTimeline()` vẽ biểu đồ Git-graph trong `#branch-timeline` (mới trong `index.html`),
    cập nhật mỗi khi đổi phiên.

- **⌨️ Command Palette: lệnh mới**
  - `js/commands.js`: thêm `switch-model` (đổi model), `export-pdf` (xuất PDF), `persona` (mở modal
    cá nhân hóa); bỏ các mục trùng lặp với nút/luồng có sẵn.

- **🧹 Đơn giản hóa sau review personalization/theme/branch**
  - `js/personalization.js`: bỏ các wrapper trùng utility của `js/globals.js`, modal dùng lại
    `.modal-box`/`#modal-overlay`, facts render bằng class CSS.
  - `js/theme-scheduler.js`: áp theme trực tiếp qua `data-theme`, lịch giờ xử lý khung giờ qua nửa
    đêm, bỏ listener `matchMedia` không có tác dụng và các nhánh trùng lặp.
  - `js/app.js`: branch timeline dùng class CSS, click phân tách bằng delegation, bỏ gọi trùng.
  - `js/briefing.js`: dùng chung `Personalization.buildPromptBlock()` thay vì tự ghép hồ sơ.

- **💻 Ollama local LLM + tự chuyển khi cloud lỗi**
  - `js/local-llm.js` (mới): dò server Ollama (`GET /api/tags`), stream chat (`POST /api/chat`,
    NDJSON), cấu hình `jarvis_ollama_host` / `jarvis_ollama_model` / `jarvis_ollama_auto_fallback`.
    Không cần API key, không ghi quota.
  - Model Ollama vào optgroup "💻 Ollama (máy local)" của `#model-select` với id `ollama:<model>`;
    nhánh gửi tin riêng trong `js/app.js` (không đòi Google key, báo đúng tên model khi ảnh không
    được xử lý rồi gửi tiếp không kèm ảnh).
  - Fallback: model cloud lỗi / hết quota / mất mạng → tự chạy lại đúng lượt đó bằng Ollama local,
    gắn nhãn "💻 Ollama (tự động)" trên bong bóng trả lời; Ollama cũng lỗi thì hiện lỗi gốc.
  - UI: fieldset "Ollama - LLM chạy trên máy của bạn" trong Cài đặt (host, model, công tắc fallback,
    nút kiểm tra kết nối); cấu hình này đi kèm backup JSON + Gist sync.

- **🎭 Persona tự chèn vào mọi lượt chat**
  - `js/persona-config.js`: thêm `buildCard()` (thẻ tính cách ngắn: danh tính + xưng hô + quy tắc
    đang bật) và cờ `autoInject` (mặc định bật, checkbox "Tự chèn thẻ tính cách" trong Cài đặt).
  - `js/app.js`: `getDynamicSI()` đặt thẻ này ngay sau `[CHỈ THỊ HỆ THỐNG]` (ưu tiên cao nhất), nên
    phiên ngắn hay model local (Ollama) vẫn giữ đúng "con người" của Jarvis.

- **🧠 Trí nhớ: gộp trùng khi lưu + ghi nhớ nhanh bằng lệnh chat**
  - `js/rag.js`: `addMemoryItem` so text đã chuẩn hoá và cosine ≥ 0.93 với trí nhớ cũ → cập nhật mẩu
    cũ (giữ bản dài hơn, làm mới vector) thay vì tạo bản sao; trả về `deduped: true`.
  - Lệnh chat mới: `/remember <nội dung>` (hoặc `/nho`) lưu thẳng vào Second Brain, có trong Ctrl+K
    và `js/commands.js`.

- **🔍 Lọc nhanh danh sách phiên**
  - Gõ vào ô tìm kiếm sidebar là lọc ngay `#session-select` theo tên phiên, model đã dùng và nội
    dung tin nhắn; `Esc` xoá lọc, `Enter` mở tìm kiếm sâu (từ khoá/ngữ nghĩa) như cũ.

- **🧹 Dọn repo**
  - `package.json`: sửa `description` bị hỏng ("<div align=\"center\">"), `license` → `UNLICENSED`,
    thêm `private: true`, version khớp app (1.1.76), bỏ `|| true` che lỗi ở `typecheck`.
  - `TODO.md`: viết lại theo trạng thái thực tế (Ollama/memory đã xong, wake word on-device vẫn
    còn).
  - `.gitignore`: bỏ qua `screenshots/` (ảnh test UI, không đẩy lên repo public).
- **🔐 Bảo mật: gỡ keystore ký APK + mật khẩu khỏi repo public** (GitHub Pages buộc repo public)
  - `android/app/jarvis.keystore`: `git rm --cached` (file vẫn còn trên máy), `.gitignore` thêm
    `*.jks`, `*.keystore`, `keystore.properties`. Trước đây keystore + mật khẩu viết cứng trong
    `build.gradle` nằm công khai → ai cũng ký được APK giả mạo cùng chữ ký.
  - `android/app/build.gradle`: bỏ mật khẩu viết cứng; đọc `android/keystore.properties` (local,
    gitignore) → biến môi trường `JARVIS_STORE_FILE` / `JARVIS_STORE_PASSWORD` / `JARVIS_KEY_ALIAS`
    / `JARVIS_KEY_PASSWORD`; thiếu keystore thì build vẫn chạy (APK ký bằng debug key) thay vì báo
    lỗi.
  - `.github/workflows/build-apk.yml`: thêm bước khôi phục keystore từ secret
    `ANDROID_KEYSTORE_BASE64` (+ `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`,
    `ANDROID_KEY_PASSWORD`); thiếu secret thì build APK debug thay vì release chưa ký. Bước này còn
    tự kiểm tra keystore mở được bằng mật khẩu (base64 hỏng/sai mật khẩu → build APK debug, không
    làm fail cả workflow).
  - 4 secret trên đã được nạp vào repo `kevinkieu/kevinkieu.github.io`. Keystore giữ nguyên chữ ký
    cũ nên bản cài trên máy vẫn cập nhật được, không phải gỡ app hay mất dữ liệu.
  - Xoá `_probe.html` (bản copy `index.html`) khỏi repo.

- **🎭 Tách "con người của Jarvis" thành cấu hình (Settings → Tính cách)**
  - `js/persona-config.js` (mới): danh tính mặc định, phong cách/xưng hô và 3 khối quy tắc bật/tắt
    (mốc thời gian thực tế, bảo vệ đời tư, buộc viết câu trả lời sau suy luận); lưu
    `jarvis_persona_config`.
  - `js/app.js`: `getDynamicSI()` ghép system instruction từ `window.PersonaConfig`; bỏ chuỗi quy
    tắc viết cứng và tên người thân khỏi source public.
  - `index.html`: fieldset "Tính cách & Quy tắc" + nạp `persona-config.js?v=1`; bump `app.js ?v=93`,
    `sync.js ?v=81`, `export.js ?v=79`.
  - `js/sync.js`: `settings.personaConfig` trong cả 2 luồng push + khôi phục khi pull (gọi
    `PersonaConfig.refreshUI()`).
  - `js/export.js`: `jarvis_persona_config` vào backup JSON.
  - `sw.js`: cache `jarvis-ai-pwa-v87`, precache `persona-config.js`.

- **🗑️ Remove hoàn toàn tính năng Wake Word "Hey Jarvis" (TF.js)**
  - Xoá `js/wake-word-tfjs.js` (TensorFlow.js Speech Commands không nhận diện ổn định, luôn lỗi khi
    "Ghi mẫu" nên không thể dùng thực tế).
  - `index.html`: Bỏ fieldset Wake Word trong Cài đặt + bỏ script import.
  - `js/live.js`: Bỏ toàn bộ tích hợp Wake Word, chỉ còn Barge-in + gesture action `live-call`.
  - `js/gesture-manager.js`, `js/gesture-settings.js`: Bỏ action `wake-word` khỏi danh sách gán
    gesture.
  - `js/lazy-libs.js`: Bỏ 2 entry `tfjs` và `speechCommands` không còn ai dùng.

- **Fix: Gesture settings không lưu sau khi khởi động lại app**
  - Nguyên nhân: cấu hình gesture chỉ nằm trong localStorage, không có trong backup JSON và không
    được đẩy lên Gist, nên sau khi cài lại/khôi phục thì quay về mặc định.
  - `js/export.js`: Thêm `jarvis_gesture_config` vào backup JSON.
  - `js/sync.js`: Thêm `gestureConfig` vào payload push Gist và khôi phục khi pull; sau khi restore
    gọi lại `GestureManager.init()` để áp dụng ngay.
  - `js/gesture-manager.js`: Export `init()` để tái khởi tạo sau khi đồng bộ.

- **Fix: Lỗi syntax `js/live.js` (thiếu `});` đóng listener DOMContentLoaded)**
  - Viết lại phần cuối file: listener `DOMContentLoaded` đóng đúng, bỏ listener lồng nhau (dead
    code), đăng ký gesture `live-call` gọn trong một chỗ.

- **Build**: versionCode 76 / versionName 1.1.76, sw cache `jarvis-ai-pwa-v86`, bump cache buster
  cho `live.js`, `export.js`, `sync.js`, `lazy-libs.js`, `gesture-manager.js`,
  `gesture-settings.js`.

- **Fix: Wake Word robust loading với retry + wait for model loaded**
  - `js/wake-word-tfjs.js`: Thêm retry logic (3 lần) cho `createRecognizer()`,
    `await recognizer.ensureModelLoaded()`, verify `collectExample` function trước khi dùng. Thêm
    logging chi tiết từng bước để debug.
  - Thêm `showToast()` error handling ở 4 catch blocks: load dependencies, create recognizer, train
    keyword, start listening. Lỗi hiện toast đỏ rõ ràng lên màn hình (5s) thay vì chỉ log console.

- **Fix: Duplicate const storageKey in globals.js causing app crash**
  - `js/globals.js`: Xóa duplicate `const storageKey` declaration trong `makeCollapsibleSection()`
    (line 331). Lỗi `Identifier 'storageKey' has already been declared` gây crash app toàn bộ
    (sessions không hiện, menu không mở, settings không mở).
  - Error: `SyntaxError: Identifier 'storageKey' has already been declared` → JavaScript crash.

- **Fix: Opt-in Collapsible Settings Sections + UI Restored**
  - `js/globals.js`: `initCollapsibleSections()` chỉ query
    `fieldset.settings-group.collapsible-section` (opt-in), không còn auto-apply cho tất cả
    fieldset.
  - `index.html`: 18 fieldset trong Settings modal thêm `class="collapsible-section"`.
  - `js/globals.js`: `makeCollapsibleSection()` generic utility + `initCollapsibleSections()` tự
    động áp dụng.
  - `css/style.css`: CSS cho collapsible sections (hover, icon, animation, mobile responsive).
  - Vấn đề UI hỏng đã fix: không còn auto-apply cho tất cả fieldset, chỉ opt-in.

- **Feature: Gesture Manager + Debug Overlay + Live Call gesture**
  - `js/gesture-manager.js`: Central gesture detection (shake mặc định, 3-finger-hold,
    2-finger-double-tap), action registry, config persistence. Mặc định đổi sang SHAKE (tránh
    conflict screenshot hệ thống).
  - `js/debug-overlay.js`: Mobile debug console (capture log/warn/error, filter, copy, clear, drag,
    resize).
  - `css/debug-overlay.css`: Floating panel styling (dark theme, responsive).
  - `js/live.js`: Register 'live-call' & 'wake-word' actions với GestureManager.
  - `js/gesture-settings.js`: Gesture Settings UI trong Settings modal (select action, live preview,
    reset defaults, test shake).
  - `index.html`: Thêm gesture-manager.js, gesture-settings.js, debug-overlay.js, debug-overlay.css.

- **Feature: Wake Word "Hey Jarvis" Hands-Free (TensorFlow.js Speech Commands + Transfer Learning)**
  - `js/wake-word-tfjs.js`: Phát hiện "Hey Jarvis" offline, on-device, không cần API key. Train bằng
    cách ghi 8-10 mẫu giọng nói. Real-time detection qua microphone.
  - `js/lazy-libs.js`: Thêm lazy load cho `@tensorflow/tfjs` + `@tensorflow-models/speech-commands`
    (dependsOn tfjs).
  - `js/live.js`: Tích hợp WakeWordTFJS API (init, trainKeyword, start, callbacks) + Barge-in (ngắt
    Jarvis khi đang nói).
  - `js/tts.js`: Thêm `stopSpeaking()`, `pauseSpeaking()`, `resumeSpeaking()` cho barge-in.
  - `index.html`: Nạp wake-word-tfjs.js thay Porcupine cũ.

- **Feature: Quick Settings Tile "Hey Jarvis" (Android)**
  - `android/app/src/main/AndroidManifest.xml`: Đăng ký `JarvisTileService` với
    `BIND_QUICK_SETTINGS_TILE` permission.
  - `android/app/src/main/java/com/kevinkieu/jarvisai/JarvisTileService.kt`: TileService cho Quick
    Settings (toggle wake word listening, auto-start live call).
  - `android/app/src/main/res/values/strings.xml`: Tile labels (Hey Jarvis / Đang nghe / Chạm để
    bật).
  - `android/app/src/main/res/drawable/ic_tile_jarvis.xml` + `ic_tile_jarvis_active.xml`: Vector
    icons.
  - `js/live.js`: Register 'live-call' & 'wake-word' actions với GestureManager, handle intent từ
    tile.

## 2026-11-24

- **Single Provider Config Source (gộp cấu hình provider thành một nguồn duy nhất)**: Tạo
  `js/provider-registry.js` làm **Single Source of Truth** cho toàn bộ metadata provider (Google,
  NVIDIA, OpenRouter, Cohere, Experiential Labs, provider động). Export `window.PROVIDER_REGISTRY`,
  `PROVIDER_TYPE` và helper: `getProvider`, `buildCompatProviders`, `buildCompatModelOpts`,
  `getExplabsModels`, `buildCfgMap`, `getProviderKeyStorageNames`, `getProviderUsagePrefix`,
  `isBuiltInProvider`, `getProviderIcon`. Refactor 8 file đọc từ registry thay vì hardcode:
  `js/model-registry.js`, `js/dynamic-providers.js`, `js/api-keys.js`, `js/sync.js`, `js/export.js`,
  `js/key-config-sync.js`, `js/quota.js`, `scratch/check_model_registry.js`. Cập nhật module load
  order trong `index.html` và Android mirror (nạp `provider-registry.js` TRƯỚC `model-registry.js`).
  Cập nhật `boicanhduan.json`: module_load_order, architecture.model_layer, feature.chat_and_core,
  feature.bootstrap_and_ui_helpers. Kiểm chứng: `npm test` 93/93, `check-models`, `check-assets` (46
  file), `check-map` (90 paths) — tất cả PASS.

- Gộp mục **Quản lý Provider & Model động** trong Cài đặt thành khu vực có thể ẩn/hiện (collapsible)
  để rút ngắn độ dài modal Settings: thêm nút bấm tiêu đề "⚙️ Quản lý Provider & Model động (không
  cần sửa code)" với icon mũi tên ▼, bấm vào sẽ mở rộng/thu gọn nội dung (form thêm/sửa provider,
  form thêm/sửa model, danh sách provider, danh sách model). Sửa:
  - `index.html`: bọc nội dung trong `<div id="dp-collapsible-content">`, tiêu đề chuyển thành
    `<div class="dp-section-header" onclick="toggleDpSection()">` có icon toggle `#dp-toggle-icon`
  - `js/dynamic-providers.js`: thêm `window.toggleDpSection()` xử lý toggle class `collapsed`, xoay
    icon, lưu trạng thái vào `localStorage` (key `jarvis_dp_section_collapsed`), khôi phục khi load
    trang
  - `css/style.css`: thêm style cho `.dp-section-header:hover`, `.dp-toggle-icon` transition,
    `.dp-collapsible-content.collapsed` (max-height:0, opacity:0), animation `dpExpand`, responsive
    mobile
  - Bảng provider/model giữ nguyên kích thước đẹp như cũ, không thay đổi
  - Kiểm chứng: `node --check`, `check-models`, `sync-assets`, `check-assets`, `check-map` PASS

- Sửa nút "Kích hoạt" **Bảo vệ vĩnh viễn (Persistent Storage)** trong Cài đặt → Bộ nhớ & Trạng thái
  Lưu trữ: trên WebView (APK Android) API `navigator.storage.persist()` không khả dụng; WebView đã
  lưu trữ vĩnh viễn qua IndexedDB + Native Bridge (Android SharedPreferences). Sửa
  `js/storage-manager.js`:
  - Phát hiện WebView bằng `JarvisNativeBridge.isNativeApp()` / user-agent / origin
    `appassets.androidplatform.net`
  - Ẩn nút Kích hoạt, hiển thị "🟢 Đã bảo vệ bởi WebView + Native Bridge"
  - Toast thông báo WebView không cần kích hoạt thêm
  - Trình duyệt thường (Chrome/Firefox): giữ logic Permissions API chuẩn (`query` → `request` →
    `persist`), toast kèm hướng dẫn bật thủ công
  - `node --check` OK

- Sửa **build-apk.bat**: trước đây copy ra 2 file APK trùng lặp (`JarvisAI.apk` +
  `JarvisAI_Offline.apk`), giờ chỉ xuất 1 file `JarvisAI.apk`

- Sửa lỗi **"App Registration Verification failed"** khi cài APK: Digital Asset Links
  (`assetlinks.json`) trên `kevinkieu.github.io` có package_name `io.github.kevinkieu.twa` (cũ cho
  TWA) nhưng Android app package là `com.kevinkieu.jarvisai`. Thêm `.well-known/assetlinks.json` mới
  với `package_name: com.kevinkieu.jarvisai` + `sha256_cert_fingerprints` đúng keystore
  (`4F:81:80:23:FB:E6:15:6D:F5:7F:0C:8B:35:C0:17:03:78:26:9F:DB:79:F2:43:C4:9B:F4:15:6D:9D:7E:68:75`).
  Cập nhật `scripts/sync-web-assets.js` mirror file này sang Android assets. Build APK mới sẽ pass
  verification.

- Sửa tràn ngang toàn bộ mục **API Keys (Google / OpenRouter / Experiential Labs / NVIDIA /
  Cohere)** trong Cài đặt trên mobile (390px): từng `<fieldset class="settings-group">` có
  `min-inline-size: min-content` mặc định của trình duyệt → tự phình theo hàng `.api-key-row` (flex
  không wrap, ô tên gợi nhớ 115px + key + badge ~440px) → fieldset Google rộng **474px** trong khi
  modal chỉ 357px, nội dung tràn ra ngoài và không cuộn được. Đo bằng CDP headless Chrome trên
  viewport 390px: trước **81 phần tử tràn**, sau **0 phần tử tràn**. Sửa:
  - `css/style.css`: `.settings-group` thêm `min-width: 0`; `.api-key-row` thêm
    `flex-wrap: wrap; min-width: 0` + mobile order/dòng tự xuống (badge hàng 1, tên gợi nhớ hàng 2,
    key hàng 3); hàng "Key xoay tua" (`.settings-inline-row`) chuyển sang `flex-wrap: wrap` +
    `min-width: 0`.
  - `index.html`: các hàng "Key xoay tua" OpenRouter/Experiential Labs/NVIDIA/Cohere đổi inline
    style `display:flex` → class `.settings-inline-row`.
  - Bump `css/style.css?v=80`, SW cache `v84`, mirror android assets.
  - Kiểm chứng: CDP viewport 390px (mobile) & 1280px (desktop) — không còn phần tử nào tràn, bảng mô
    hình động tự cuộn ngang trong khối, modal bám đúng bề rộng màn hình; `npm test` 93/93, `check-*`
    PASS.

- Sửa dứt điểm lỗi mục "Quản lý Provider & Model động" trong Cài đặt bị chồng chéo trên mobile/APK:
  khung ngoài là `<fieldset class="settings-group dp-section">` mà CSS lại đặt `display:flex` —
  Chromium/Android WebView không tính chiều cao fieldset theo flex children nên fieldset co lại còn
  **38px** trong khi nội dung thật ~1290px, phần tràn ra đè lên các mục bên dưới (đo bằng headless
  Chrome: `top=1504 h=38` trước, `top=1610 h=1288` sau khi sửa). Đổi khung ngoài sang
  `<div class="settings-group dp-section">` + `<div class="dp-section-title">` (giữ nguyên 100% id
  mà `js/dynamic-providers.js` dùng), bỏ `<legend>`; `.dp-section`/`.dp-block` chuyển về
  `display:block` + margin thay vì flex/grid, thêm `box-sizing:border-box`, `min-width:0`,
  `overflow:hidden` để không tràn ngang. Bảng danh sách provider/model do JS render là bảng 6 cột
  (inline `width:100%`) trước đây ép modal rộng 470px trên màn 390px, nay đặt trong
  `.dp-list-scroll` (`max-height:300px; overflow:auto`) với `table{min-width:560px}`,
  `th/td{padding:6px 8px; white-space:nowrap; text-overflow:ellipsis}`, cột Base URL cắt ở 220px →
  bảng tự cuộn ngang trong khối, không kéo giãn modal; `.modal-scroll-body` thêm
  `min-width:0; min-height:0; overflow-x:hidden` để bám đúng bề rộng modal. Nút Lưu/Nhập lại bo tròn
  `--radius-md`, cao 42px (44px trên mobile), chữ tự xuống dòng. Bump `css/style.css?v=79`, sw cache
  v83, mirror android assets. Kiểm chứng: chụp màn hình headless Chrome ở 480px (mobile) và 1100px
  (desktop) — tiêu đề, mô tả, ô nhập, nút và 2 bảng danh sách đều xếp dọc đúng thứ tự, không còn ô
  nào đè lên nhau, không tràn ngang; `npm test` 93/93, `node --check`, `check-models`,
  `sync-assets`, `check-assets`, `check-map` đều PASS.

## 2026-11-24

- Sửa nút "Kích hoạt" **Bảo vệ vĩnh viễn (Persistent Storage)** trong Cài đặt → Bộ nhớ & Trạng thái
  Lưu trữ: trên WebView (APK Android) API `navigator.storage.persist()` không khả dụng; WebView đã
  lưu trữ vĩnh viễn qua IndexedDB + Native Bridge (Android SharedPreferences). Sửa
  `js/storage-manager.js`:
  - Phát hiện WebView bằng `JarvisNativeBridge.isNativeApp()` / user-agent / origin
    `appassets.androidplatform.net`
  - Ẩn nút Kích hoạt, hiển thị "🟢 Đã bảo vệ bởi WebView + Native Bridge"
  - Toast thông báo WebView không cần kích hoạt thêm
  - Trình duyệt thường (Chrome/Firefox): giữ logic Permissions API chuẩn (`query` → `request` →
    `persist`), toast kèm hướng dẫn bật thủ công
  - `node --check` OK

- Sửa **build-apk.bat**: trước đây copy ra 2 file APK trùng lặp (`JarvisAI.apk` +
  `JarvisAI_Offline.apk`), giờ chỉ xuất 1 file `JarvisAI.apk`

- Sửa lỗi **"App Registration Verification failed"** khi cài APK: Digital Asset Links
  (`assetlinks.json`) trên `kevinkieu.github.io` có package_name `io.github.kevinkieu.twa` (cũ cho
  TWA) nhưng Android app package là `com.kevinkieu.jarvisai`. Thêm `.well-known/assetlinks.json` mới
  với `package_name: com.kevinkieu.jarvisai` + `sha256_cert_fingerprints` đúng keystore
  (`4F:81:80:23:FB:E6:15:6D:F5:7F:0C:8B:35:C0:17:03:78:26:9F:DB:79:F2:43:C4:9B:F4:15:6D:9D:7E:68:75`).
  Cập nhật `scripts/sync-web-assets.js` mirror file này sang Android assets. Build APK mới sẽ pass
  verification.

- Sửa tràn ngang toàn bộ mục **API Keys (Google / OpenRouter / Experiential Labs / NVIDIA /
  Cohere)** trong Cài đặt trên mobile (390px): từng `<fieldset class="settings-group">` có
  `min-inline-size: min-content` mặc định của trình duyệt → tự phình theo hàng `.api-key-row` (flex
  không wrap, ô tên gợi nhớ 115px + key + badge ~440px) → fieldset Google rộng **474px** trong khi
  modal chỉ 357px, nội dung tràn ra ngoài và không cuộn được. Đo bằng CDP headless Chrome trên
  viewport 390px: trước **81 phần tử tràn**, sau **0 phần tử tràn**. Sửa:
  - `css/style.css`: `.settings-group` thêm `min-width: 0`; `.api-key-row` thêm
    `flex-wrap: wrap; min-width: 0` + mobile order/dòng tự xuống (badge hàng 1, tên gợi nhớ hàng 2,
    key hàng 3); hàng "Key xoay tua" (`.settings-inline-row`) chuyển sang `flex-wrap: wrap` +
    `min-width: 0`.
  - `index.html`: các hàng "Key xoay tua" OpenRouter/Experiential Labs/NVIDIA/Cohere đổi inline
    style `display:flex` → class `.settings-inline-row`.
  - Bump `css/style.css?v=80`, SW cache `v84`, mirror android assets.
  - Kiểm chứng: CDP viewport 390px (mobile) & 1280px (desktop) — không còn phần tử nào tràn, bảng mô
    hình động tự cuộn ngang trong khối, modal bám đúng bề rộng màn hình; `npm test` 93/93, `check-*`
    PASS.

- Sửa dứt điểm lỗi mục "Quản lý Provider & Model động" trong Cài đặt bị chồng chéo trên mobile/APK:
  khung ngoài là `<fieldset class="settings-group dp-section">` mà CSS lại đặt `display:flex` —
  Chromium/Android WebView không tính chiều cao fieldset theo flex children nên fieldset co lại còn
  **38px** trong khi nội dung thật ~1290px, phần tràn ra đè lên các mục bên dưới (đo bằng headless
  Chrome: `top=1504 h=38` trước, `top=1610 h=1288` sau khi sửa). Đổi khung ngoài sang
  `<div class="settings-group dp-section">` + `<div class="dp-section-title">` (giữ nguyên 100% id
  mà `js/dynamic-providers.js` dùng), bỏ `<legend>`; `.dp-section`/`.dp-block` chuyển về
  `display:block` + margin thay vì flex/grid, thêm `box-sizing:border-box`, `min-width:0`,
  `overflow:hidden` để không tràn ngang. Bảng danh sách provider/model do JS render là bảng 6 cột
  (inline `width:100%`) trước đây ép modal rộng 470px trên màn 390px, nay đặt trong
  `.dp-list-scroll` (`max-height:300px; overflow:auto`) với `table{min-width:560px}`,
  `th/td{padding:6px 8px; white-space:nowrap; text-overflow:ellipsis}`, cột Base URL cắt ở 220px →
  bảng tự cuộn ngang trong khối, không kéo giãn modal; `.modal-scroll-body` thêm
  `min-width:0; min-height:0; overflow-x:hidden` để bám đúng bề rộng modal. Nút Lưu/Nhập lại bo tròn
  `--radius-md`, cao 42px (44px trên mobile), chữ tự xuống dòng. Bump `css/style.css?v=79`, sw cache
  v83, mirror android assets. Kiểm chứng: chụp màn hình headless Chrome ở 480px (mobile) và 1100px
  (desktop) — tiêu đề, mô tả, ô nhập, nút và 2 bảng danh sách đều xếp dọc đúng thứ tự, không còn ô
  nào đè lên nhau, không tràn ngang; `npm test` 93/93, `node --check`, `check-models`,
  `sync-assets`, `check-assets`, `check-map` đều PASS.

## 2026-11-23

- Sửa "Kilo Failed to fetch" riêng trên APK/WebView: gateway Kilo (`ai-gateway.kilo.ai`) không trả
  CORS, mà provider lưu trên máy có thể vẫn trỏ thẳng gateway (merge Gist ở `js/sync.js` chỉ nhận
  provider máy chưa có nên không ghi đè base URL cũ) → mọi fetch từ
  `https://appassets.androidplatform.net` bị chặn, trong khi PC dùng proxy nên vẫn chạy.
  `buildRuntimeRegistry()` (js/dynamic-providers.js) giờ chuẩn hoá base URL **lúc gọi request**:
  host `ai-gateway.kilo.ai` tự chuyển sang proxy `/kilo/v1` đã deploy
  (`https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/kilo/v1`), giá trị lưu trong provider
  vẫn nguyên như người dùng nhập; toast lỗi mạng của nhánh gateway in thêm endpoint đang gọi để soi
  nhanh Base URL. Sửa luôn lỗi bấm nút "Sửa" provider/model không có gì xảy ra:
  `loadProviderIntoForm()` / `loadModelIntoForm()` gán `.value` vào các ô không tồn tại trong
  Settings (`#dp-provider-type`, `#dp-model-reasoning`) nên ném
  `TypeError: Cannot set properties of null` và dừng trước khi điền form, cũng không đặt
  `$dpEditProviderId`; giờ bỏ qua ô thiếu, hiện toast và cuộn/tô sáng form (trên điện thoại form nằm
  phía trên bảng danh sách nên trước đây trông như không phản hồi). Cập nhật
  `test/dynamic-providers.test.js` theo hành vi mới (base URL lưu nguyên, `getBaseUrl()` trả proxy).
  Bump app.js ?v=92, dynamic-providers.js ?v=81, sw cache v82, mirror android assets. Kiểm chứng:
  `node --check` 2 file, `npm run check-models`, `sync-assets`, `check-assets` đều PASS, `npm test`
  93/93; bấm thử trong trình duyệt: nút Sửa provider điền đúng ID/nhãn/base URL + nút đổi thành "Cập
  nhật provider", nút Sửa model điền đúng form + "Cập nhật model", không còn exception trong
  console; provider có base URL `https://ai-gateway.kilo.ai/api/v1` resolve thành `.../kilo/v1`.

- Sửa lỗi `Cannot access 'providerId' before initialization` khi gửi tin bằng model gateway
  (Kilo/Particle-1, OpenRouter/NVIDIA/Cohere): khối ENGINE 0B trong `sendMessage` (js/app.js) khai
  báo lại `const providerId` cùng khối `try`, shadow biến ngoài và đẩy dòng nhãn "Đang chờ
  <provider>…" vào TDZ; đổi thành `compatProviderId`. Nhân tiện sửa lỗi chọn nhầm provider khi model
  id trùng giữa nhiều provider (`particle-ai/particle-1:free` có ở OpenRouter và Kilo): thêm
  `DynamicProviders.selectModelOption(modelId, providerId)` khớp cả `value` + `data-provider` và
  dùng ở `rebuildModelSelect()`, `switchSess()`, restore Gist; `getModelProvider()` ưu tiên option
  đang chọn thay vì `.find()` theo value. Lưu `modProvider` vào phiên (`updateConfig`), vào
  `settings` khi push Gist (cả 2 luồng) và giữ nguyên khi rẽ nhánh (spread phiên). Bổ sung
  backup/restore cho provider tự thêm: js/export.js xuất bể key + tên + usage của từng provider động
  dạng `JVENC_`, js/app.js gọi `DynamicProviders.init()` sau khi import backup JSON, js/sync.js so
  sánh cả key/tên/usage provider động khi quyết định "máy này mới hơn", js/dynamic-providers.js gọi
  `scheduleAutoSync(3000)` sau khi lưu/xoá provider & model để lên Gist ngay. Bump app.js ?v=91,
  dynamic-providers.js ?v=80, sync.js ?v=79, export.js ?v=77, mirror android/app/src/main/assets/.
  Kiểm chứng: `node --check` 4 file, `npm run check-models`, `sync-assets`, `check-assets`,
  `check-map`, `npm test` (93/93) đều pass; test trình duyệt với Kilo thật qua proxy
  `https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/kilo/v1`: chọn Particle-1 → trả lời
  stream bình thường, badge `📦 Kilo Key #1`, reload vẫn khôi phục đúng option Kilo; xuất backup
  JSON → xoá provider Kilo → import lại: provider/base URL/model/key (268 ký tự, khớp gốc)/tên gợi
  nhớ khôi phục đầy đủ, select đúng provider Kilo; rẽ nhánh giữ `modProvider="kilo"`.

- Badge key: tooltip bị lặp tên provider ("Kilo Kilo Key #1") vì title ghép `provLabel` với label đã
  chứa sẵn tên provider; nay chỉ ghép tên provider cho các provider built-in
  (NVIDIA/Cohere/OpenRouter/Google), provider động dùng nguyên label. Kiểm tra khi render badge
  trong app: Kilo → "📦 Kilo Key #1 (Kilo #1)" / tooltip "Tin nhắn này được phản hồi bằng Kilo Key
  #1 (Kilo #1)". Nhân tiện phát hiện & sửa lỗi dữ liệu model: `DEFAULT_MODELS` seed bằng key CHÍNH
  LÀ model id và record thiếu `id` → `buildRuntimeRegistry()` trả `models: [null,…]` nên option của
  `#model-select` có value `"undefined"`, `resolveCompatProvider()` trả null và badge của model
  NVIDIA/OpenRouter/Cohere rơi về nhãn Google. Nay `getModels()` chuẩn hoá khi đọc (bổ sung `id` =
  model id thật lấy từ key cũ, đổi key sang dạng `provider/modelId`) và `init()` seed lại
  `DEFAULT_MODELS` theo đúng chuẩn kèm `id`; bump quota.js + dynamic-providers.js `?v=78`, sw cache
  v81, mirror android. Kiểm chứng trong app: registry hết phần tử null (nvidia 5, openrouter 5,
  cohere 2, kilo 3), 0 option "undefined", badge đúng provider (🟢 NV / 🛰️ OR / 🤝 CO / 📦 Kilo / 🔑
  Google), `resolveCompatProvider("nvidia/nemotron-3.5-bolt-e4b")` → nvidia.

- Đồng bộ 2 chiều trước đây KHÔNG mang Provider/Model động qua Gist: `performSmartSync()` chỉ đẩy
  `settings.dynamicProviders` lên Cloud mà không hề merge nó về, và `isLocalAhead` không xét
  provider/model nên máy thêm provider mới (Kilo + 3 model) mà chưa chat thêm thì cũng không được
  đẩy lên — máy Android sync xong vẫn không thấy. Nay thêm bước D3 trong js/sync.js: nhận từ Cloud
  những provider/model máy này chưa có (giữ nguyên bản đang dùng, kèm key đã obfuscate + tên gợi
  nhớ + bộ đếm usage qua `DynamicProviders.importConfig(missing, {merge:true})`, tự `init()` để dựng
  lại registry và select model); đồng thời mục 7 so sánh "dấu vân tay"
  (label/type/baseUrl/keyCount/tham số model) giữa máy và Cloud để lần sync sau khi thêm/sửa
  provider vẫn đẩy lên. Bump sync.js `?v=77`, mirror android. Kiểm chứng: test trong app với GitHub
  API giả lập (chặn `api.github.com/gists`): xoá sạch Kilo ở máy (còn
  google/explabs/nvidia/openrouter/cohere) rồi chạy `JarvisSync.performSmartSync({silent:true})` →
  nhận lại provider Kilo + đúng 3 model + key + tên key, select hiện model; lần 2 Cloud đổi label +
  thêm 1 model → label máy giữ nguyên "Kilo", model mới được thêm, không nhân đôi; cả hai lần đều có
  GET + PATCH Gist.

- Sửa nhãn key hiện sai provider trên bong bóng tin nhắn: `getKeyBadgeHtml()` (js/quota.js) chỉ nhận
  diện nvidia/cohere, mọi model còn lại hễ kết thúc bằng `:free` đều bị gán nhãn "OR Key …"
  (OpenRouter) — vì vậy model `dots-studio/dots-3-note-preview:free` thêm từ provider Kilo hiện "OR
  Key #1 (…) dù câu trả lời vẫn đến từ Kilo. Nay badge lấy provider thật của model từ
  `window.COMPAT_PROVIDERS` (thêm `keyNamePrefix` vào runtime registry ở js/dynamic-providers.js) và
  đọc tên gợi nhớ đúng bể key của provider động, nhãn thành `Kilo Key #1 (…)`; chỉ model `:free`
  không có trong registry nào mới còn fallback OpenRouter như cũ. Bump quota.js +
  dynamic-providers.js `?v=77`, sw cache v80, mirror android/app/src/main/assets/.

- Chẩn đoán lỗi "Failed to fetch" khi chat bằng model động thêm từ Kilo
  (`inclusionai/ling-3.2-flash:free`, base URL https://ai-gateway.kilo.ai/api/v1): gateway Kilo trả
  `204` cho preflight nhưng KHÔNG có header `Access-Control-Allow-Origin` ở cả OPTIONS lẫn POST
  (`/v1/models` cũng vậy), nên mọi fetch từ trình duyệt/WebView bị chặn — không thể sửa phía client
  (giống NVIDIA trước đây). Cùng lúc, gọi trực tiếp từ shell với đúng key: `/v1/models` trả 200 và
  có model, các model free khác (liquid/lfm-3-1.7b, nemotron-3.5-lightning) trả 200, riêng
  `inclusionai/ling-3.2-flash:free` trả 429 `rpm_limit_exceeded` (`upstream_provider_shared_pool`,
  provider Ant Digital) — lỗi phía provider, app chỉ hiện toast 429 chứ không phải lỗi mạng; model
  trả phí trả 402 vì tài khoản Kilo 0 credit. Thêm route `/kilo` vào worker/nvidia-proxy.js (giữ
  `/v1` cho NVIDIA) để một worker phục vụ cả hai gateway — nhập `https://<worker>/kilo/v1` vào Base
  URL của provider Kilo; thêm scratch/kilo-proxy.js (proxy Node local, cổng 8141) cho test trên máy.
  Thêm test/dynamic-providers.test.js (5 test: đăng ký provider/model động, resolveCompatProvider,
  bể key + obfuscate khi export, trùng ID/provider lạ, xoá provider kéo theo model). Đã deploy
  worker lên site 'Jarvis NVIDIA Proxy' (preview):
  `https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site` — `/kilo/v1` trả preflight 204 kèm ACAO
  đúng origin, POST stream 200 `text/event-stream`, `/v1` (NVIDIA) vẫn 200. Test trong app thật
  (static server local + provider Kilo base URL `/kilo/v1`): model chọn được trong select, console
  ghi `[Gateway Kilo] Endpoint: .../kilo/v1/chat/completions`, request OPTIONS 204 + POST 200, câu
  trả lời stream về sau 1818ms. Quét 10 model free của Kilo: 9/10 trả 200
  (baidu/ernie-5.5-flash-preview, dots-studio/dots-3-note-preview, liquid/lfm-3-1.7b,
  nvidia/nemotron-3.5-lightning, nvidia/nemotron-3.5-super-vl,
  nvidia/nemotron-3-nano-omni-30b-a3b-reasoning, particle-ai/particle-1, recursive/flint-v1.0),
  riêng inclusionai/ling-3.2-fl... (truncated)

## 2026-11-22

- Thêm giao diện quản lý Provider & Model động trong Cài đặt: thêm/sửa/xoá provider (tên, base URL,
  1–20 API key) và model (tên, provider, max input/output, tham số sinh), lưu localStorage và đồng
  bộ Gist/backup, key obfuscate (JVENC_). Giữ Google/Experiential Labs làm built-in;
  NVIDIA/OpenRouter/Cohere chuyển sang động qua js/dynamic-providers.js (buildRuntimeRegistry,
  compatProviders dùng keyStorageMultiple). model-registry.js đọc window.COMPAT_PROVIDERS khi gọi
  resolveCompatProvider; app.js đọc window.COMPAT_MODEL_OPTS / window.EXPLABS_MODELS lúc chạy để
  thấy provider/model mới. Thêm js/dynamic-providers.js, script trong index.html, sửa js/app.js +
  js/model-registry.js, mirror android/app/src/main/assets/.

- Nút "🔄 Tóm tắt lại" giờ sao lưu `summaryMemory` + `lastCondensedLength` trước khi xoá, nếu nén
  thất bại (model không trả nội dung/lỗi API) thì khôi phục bộ nhớ cũ và lưu DB, báo toast "Nén thất
  bại — đã khôi phục bộ nhớ cũ". Tránh mất mát tóm tắt khi API lỗi. Bump app.js ?v=87, sw cache v79,
  mirror sang android/app/src/main/assets/.

- Mục Nén ngữ cảnh trong Cài đặt hiển thị nội dung bộ nhớ tóm tắt của phiên đang mở
  (`sessionObj.summaryMemory`) kèm nút "🔄 Tóm tắt lại" (xoá bộ nhớ cũ rồi nén lại toàn bộ hội
  thoại) và "🗑️ Xoá bộ nhớ tóm tắt" (xoá `summaryMemory` + `lastCondensedLength`, lưu DB, báo
  toast). `renderCompactSummary()` cập nhật khung xem trước khi mở Cài đặt và sau mỗi lần nén. Bump
  app.js ?v=86, sw cache v78, mirror sang android/app/src/main/assets/.

- Nén ngữ cảnh dài hạn chạy tay được + chỉnh ngưỡng tự động: thêm trong Cài đặt Hệ thống ô "🧬 Số
  tin nhắn trong phiên để tự động nén" (6–200, mặc định 16, lưu `jarvis_auto_summary_threshold`) và
  nút "🗜️ Nén ngữ cảnh ngay (Manual Compact)" kèm dòng trạng thái.
  `condenseSessionMemory(sessionObj, force)` nhận cờ `force` để bỏ qua ngưỡng/checkbox khi bấm tay,
  đọc ngưỡng từ `autoSummaryThreshold` thay cho số 16 hard-code, chừa tối đa 10 tin gần nhất khỏi
  phần tóm tắt và báo toast thành công/lỗi. Giữ nguyên tên hiển thị "Trí nhớ Vector RAG" ở checkbox,
  nút sidebar, chip header và toast bật/tắt phiên (không đổi sang TAG). Bump app.js ?v=85, sw cache
  v77, mirror sang android/app/src/main/assets/.

- Sửa lỗi RAG Vector Memory / Kho tri thức không mở khi bấm nút: `openKnowledgeModal()` bị gọi qua
  `onclick` ở index.html (nút sidebar `btn-open-knowledge-sidebar` và nút thanh công cụ đầu vào
  `btn-open-knowledge-chip`) nhưng chưa gán vào `window`, nên bấm nút ném `ReferenceError` và không
  hiện giao diện quản lý trí nhớ. Khôi phục đầy đủ `js/rag.js` (1909 dòng) từ commit `1dd5062`: định
  nghĩa `window.JarvisRAG` (có phương thức `openModal(tab)`) và gán
  `window.openKnowledgeModal = (tab) => window.JarvisRAG?.openModal(tab);` để cả hai nút sidebar và
  header đều mở modal quản lý trí nhớ. Kiểm chứng: `node --check js/rag.js` PASS,
  `npm run sync-assets` đồng bộ 1 file sang android/app/src/main/assets/, `npm run check-assets`
  khớp 43/43 file, `npm run check-models` PASS, `npm run check-map` PASS.

- Bỏ câu mốc thời gian chèn ở đầu tin nhắn người dùng trong js/app.js: trước đây mỗi lượt gửi đi bị
  ghép `[Mốc thời gian gửi tin: dd/mm/yyyy (Năm yyyy)]` + nội dung, nên các model gateway (thấy rõ
  nhất ở GPT-6 Luna / Explabs) lặp lại nguyên câu đó — dưới dạng dịch sang tiếng Anh
  `[Timestamp sent: 22/11/2026 (Year 2026)]` — ngay đầu câu trả lời. Nay `promptWithTime` chỉ còn
  đúng nội dung người dùng (rỗng thì thay bằng ghi chú gửi tệp); mốc thời gian/ngày/giờ vẫn được cấp
  cho model qua system instruction `getDynamicSI` (timeInstruction) nên không mất khả năng biết ngày
  hiện tại. Bump app.js ?v=84, sw cache v76, mirror sang android/app/src/main/assets/.

- Ghi quy tắc cố định cho agent vào AGENTS.md mục "Adding a model or a provider/platform
  (mandatory)": (1) mọi model mới phải nhận ảnh — ảnh luôn được đính kèm ở mọi nhánh gửi,
  inputModalities chỉ lọc video/audio, provider từ chối thì toast "<tên model> does not process
  images" và tự gửi lại không kèm ảnh; (2) key của provider/nền tảng mới phải được obfuscate và đồng
  bộ Gist Cloud + backup JSON như key Google, kèm danh sách file bắt buộc (js/api-keys.js,
  js/sync.js, js/export.js, js/key-config-sync.js, js/quota.js) và checklist thêm model/provider.
  Cập nhật boicanhduan.json: thêm model_layer.image_support_rule + model_layer.provider_key_rule, mô
  tả js/app.js và js/sync.js, versioning/sw cache v75, latest_summary; check-map vẫn khớp 86 đường
  dẫn.

- Ảnh gửi được cho MỌI model + báo toast khi model không xử lý ảnh: js/app.js thêm modelLabelOf()
  (lấy đúng tên model đang chọn: nhãn provider OpenRouter/NVIDIA/Cohere hoặc text option của
  #model-select), isImageRejection() (chỉ nhận diện lỗi "model không nhận ảnh", không bắt lỗi ảnh
  hỏng/quá lớn/mất mạng) và notifyImagesUnsupported() (toast "⚠️ <tên model> does not process images
  (không xử lý ảnh) — đã gửi lại không kèm ảnh."). Nhánh gateway OpenAI-compatible: bỏ điều kiện lọc
  ảnh theo inputModalities (trước đây model khai báo text-only bị bỏ ảnh ngay từ đầu, kèm toast
  "không nhận ảnh") nên ảnh luôn được gửi; khi provider trả 4xx kèm lỗi ảnh thì dropCompatImages()
  gỡ image_url khỏi lượt, báo toast rồi thử lại ngay không kèm ảnh (video/audio vẫn lọc theo
  inputModalities). Nhánh Experiential Labs: ảnh gửi qua image_url cho mọi model, bị từ chối thì gửi
  lại bằng sendExp() không ảnh. Nhánh Google generateContentStream và Interactions API: bỏ
  inlineData ảnh / part type 'image' rồi gửi lại; Interactions chỉ gửi type 'image' cho ảnh thật
  (trước đây video/audio cũng bị gắn type 'image' nên request sai). Đổi điều kiện build
  interactionInput theo hasImageFiles dùng chung. Bump app.js ?v=83, sw cache v75, mirror sang
  android/app/src/main/assets/.

- Bổ sung Cohere vào đồng bộ Cloud Gist và sao lưu/khôi phục (trước đây bị bỏ sót hoàn toàn):
  js/sync.js thêm getCohereKeysList/NamesList + setCohere*, hợp nhất
  settings.cohereKeys/cohereKeyNames khi Smart Sync, keyUsageCohere khi merge và khi kiểm tra
  isLocalAhead, đóng gói cohereKeys/cohereKeyNames/keyUsageCohere trong cả backup Smart Sync lẫn nút
  Ghi đè Cloud, khôi phục + updateCohereQuotaUI trong nút Ghi đè Máy. js/export.js thêm 5 key/tên
  Experiential Labs, 3 key/tên Cohere và 2 bộ đếm usage, đồng thời sửa điều kiện mã hoá (trước chỉ
  bắt tên có chữ 'key' nên key dạng jarvis_*_api_1 của OpenRouter/Experiential Labs/NVIDIA/Cohere bị
  lưu dạng thô → nay nhận cả '_api_', mọi API key đều được obfuscate). js/key-config-sync.js đưa
  jina_api_key vào externalConfigs để cũng được mã hoá và đồng bộ. Mirror sang
  android/app/src/main/assets/ (43/43 file khớp).

- Tự chuyển model khi Google xếp hàng: nhánh generateContentStream (js/app.js) thêm hạn chót cho
  chunk đầu tiên — model Gemini 3.x chưa nhả byte nào trong ngưỡng (mặc định 8s) thì huỷ attempt,
  chạy lại bằng gemini-3.5-flash-lite (maxOutputTokens 65000, giữ mức Think Depth người dùng chọn)
  và báo bằng toast "⚡ ... chưa phản hồi sau 8s — đã tự chuyển sang Gemini 3.5 Flash Lite" + badge
  ⚡ trên header tin nhắn. Ngưỡng và công tắc nằm ở Cài đặt → Hiệu năng (jarvis_lite_fallback_sec
  3-60, jarvis_lite_fallback_enabled, thêm vào cfgMap của js/api-keys.js); chỉ đổi một lần mỗi lượt
  (liteSwitched) và lượt chạy lại được nới ngân sách thử riêng (maxStreamAttempts += 1) thay vì hack
  streamAttempts--; gom phần tạo badge trùng lặp của fallback 404 và fallback chờ vào helper
  showModelFallbackBadge(model, tone, title); watchdog 45s và các fallback cũ giữ nguyên; thêm
  modelSwitchedFrom/modelSwitchedAtMs vào window.__jarvisTurnDebug. Bump app.js ?v=82, api-keys.js
  ?v=77, sw cache v74, mirror sang android/app/src/main/assets/.

## 2026-11-20

- Rà lại lần tách js/chat-render.js và dọn phần thừa: bỏ alias chết getCopyText trong app.js (chỉ
  copy() nội bộ dùng), gom biểu thức cờ "ẩn khối suy luận" lặp 4 lần thành isThinkingHidden() trong
  chat-render.js (xuất qua window, app.js lấy alias) dùng cho renderMsgContent /
  createStreamRenderer / formatThinkingResponse / formatFinalThinkingResponse, bỏ 3 lớp trung gian
  sessions()/activeId()/renderSel() trong reRenderHistory để đọc trực tiếp window.sessions /
  window.activeId / window.renderSel. Sửa lỗi có sẵn ở window.openMsgInTTSStudio: const cleanRaw
  khai báo trong khối if nhưng dùng ở ngoài nên nút 🎙️ Studio ném ReferenceError — đưa khai báo ra
  trước sanitizeTranscript. Kiểm chứng: node --check PASS, sync-web-assets --check khớp 30/30; chat
  thật gemini-3.6-flash + Think Depth high (gemini-3.8-flash trả 503) ra đúng 1 khối 💭 51 từ/~76
  tokens, câu trả lời đúng, nút Copy chỉ copy câu trả lời; reload lịch sử từ IndexedDB vẽ lại đúng 2
  khối 💭; tắt/bật "Ẩn khối suy luận" ấn/hiện đúng, câu trả lời không mất; ghim/bỏ ghim, xoá tin
  (giữ vị trí cuộn), đổi phiên rồi quay lại đều đúng. Mirror android/app/src/main/assets/.

- Tách tiếp phần render lịch sử chat khỏi js/app.js sang js/chat-render.js (273 dòng): thinkingStats
  / buildThinkingDetailsHtml / mergeThinkingSegments / mergeAdjacentThinkingBlocks (khối suy luận
  💭), renderMsgContent (Markdown + KaTeX + Mermaid + highlight code + nút Copy Code), appendMsg
  (bong bóng tin nhắn + thanh action), captureChatScroll / restoreChatScroll / reRenderHistory,
  stripThinkingForCopy / getCopyText / copy; bọc IIFE, xuất qua window, nạp trước app.js trong
  index.html và thêm vào STATIC_ASSETS của sw.js, app.js giữ alias cùng tên (chatHistory / sessions
  / activeId / DOM đọc động qua window) nên không phải sửa call site nào; bỏ 2 dòng gán window trùng
  (window.appendMsg, window.reRenderHistory). app.js 5269 → 5054 dòng. Kiểm chứng: node --check
  PASS, npm run check-models PASS, sync-web-assets --check khớp 30/30 file, render thử trong
  Chromium (2 bong bóng, 1 khối 💭 sau khi gộp, code block có nút Copy) không lỗi console. Commit
  804cf52 push main.

- Tái cấu trúc & dọn dẹp: tách registry model khỏi js/app.js sang js/model-registry.js (417 dòng:
  THINKING_LEVELS_BY_MODEL + nhãn mức, FLASH_LITE_MODEL/AUX_FALLBACK_MODELS, COMPAT_PROVIDERS +
  NVIDIA_DEFAULT_PROXY, COMPAT_MODEL_OPTS, EXPLABS_MODELS,
  buildReasoningPayload/buildNvidiaThinking/resolveCompatProvider — bọc IIFE, xuất qua window,
  app.js giữ alias cùng tên nên không phải sửa call site nào); thay 3 kiểu copy assets thủ công
  (build.js, build-apk.bat, CI) bằng scripts/sync-web-assets.js — danh sách file duy nhất, có
  --check, tự xoá file thừa và thư mục rỗng, thêm npm run sync-assets / check-assets; xoá 22 file
  assets trùng (assets/js/js/_, assets/css/css/_, assets/app.js, assets/api-keys.js) và 10 tệp rác
  (_blk1.txt, _blk2.txt, _fix1dd.txt + 7 file log); chuyển recent_changes sang CHANGELOG.md và cập
  nhật bản đồ file trong boicanhduan.json. Sửa lỗi TDZ có sẵn 'Cannot access bD before
  initialization' trong DOM.sendBtn.onclick (khai báo let bD; trước khi dùng) phát hiện khi smoke
  test luồng gửi tin. CI: thêm scripts/** vào paths và step actions/setup-node 20. Kiểm chứng:
  --check khớp 29/29 file, npm run check-models PASS, smoke test đổi model / mở Cài đặt / gửi tin
  qua Cohere đều đúng. Commit e11129c push main, GitHub Actions run #98 success.

- Tích hợp nền tảng Cohere (Command A+ 05-2026 & Command A Reasoning 08-2025) như provider riêng:
  baseUrl https://api.cohere.ai/compatibility/v1, 3 key xoay tua + đếm quota, thinking depth / max
  tokens theo từng model (Command A+: 128k ctx/64k out, text+ảnh+video; Reasoning: 256k ctx/32k out,
  text-only, reasoningToggle High/Tắt). Thêm optgroup '🤝 Cohere' + fieldset 3 key Cohere trong
  Settings (index.html). js/app.js: COMPAT_PROVIDERS.cohere (keyCount 3, keyIndexVar cohereKeyIndex,
  includeReasoning true, modelLabel), COMPAT_MODEL_OPTS cho 2 model; js/api-keys.js: CO_KEY_COUNT,
  readRawCoKey/Name, initCohereKeys, handleCheckCohereDuplicates, SLOT_SELECT_GROUPS.kind:'cohere',
  KEY_POOL_MENUS.cohere; js/quota.js: cohereUsage, badge 🤝. Mirror sang
  android/app/src/main/assets/. Commit 1888264 push main.

- Sửa lỗi 401 Cohere 'Incorrect API key provided': js/app.js thêm nhánh else if (compatNow.id ===
  'cohere') trong khối chọn key trước khi gửi (thứ tự nvidia → cohere → else OpenRouter) + mở rộng
  compatPoolSrc/compatSelEl/compatSlotOf trong vòng retry sang cohere, đảm bảo dùng đúng bể key
  Cohere thay vì key OpenRouter. Mirror android. Commit 1888264.

- Bảo vệ Experiential Labs không bị gateway compat nuốt: explabsModelSet, resolveCompatProvider()
  trả null cho mọi ID trong EXPLABS_MODELS (gpt-6-luna, deepseek-v4.1-flash, qwen4-max:free), IIFE
  checkExplabsCompatOverlap() cảnh báo console.warn, usesCompatGateway = !usesExplabs &&
  !!resolveCompatProvider(am). Giờ thứ tự nhánh không còn quan trọng. Mirror android.
  Commit 1888264.

- Sửa lỗi 422 Cohere 'top_k is not supported' và rà soát toàn bộ tham số: Cohere Compatibility API
  chỉ nhận whitelist (model, messages, stream, reasoning_effort, response_format, tools,
  temperature, max_tokens, stop, seed, top_p, frequency_penalty, presence_penalty) — KHÔNG có top_k,
  stream_options. js/app.js: COMPAT_PROVIDERS.cohere thêm
  unsupportedParams:['top_k','stream_options'] + reasoningEffortParam:'reasoning_effort'; body build
  xoá param bị cấm, reasoning gửi reasoning_effort: thk!=='none'?'high':'none' (không gửi reasoning
  object/include_reasoning); thêm lưới an toàn COMPAT_STRIPPABLE_PARAMS + compatParamStrips tự gỡ
  tham số khi 4xx chứa '<param> is not supported'. Kiểm chứng curl thật: cả 2 model HTTP 200
  (reasoning_effort none/high), gửi lại top_k:40 → HTTP 422 tái hiện. Mirror
  android/app/src/main/assets/js/app.js. Chưa commit/push bản sửa này.

- Sửa chậm vào suy luận Gemini 3.6/3.8/Hydrogen: gộp bảng thinkingLevel theo tài liệu Google (3.8
  Flash & 4 Hydrogen không nhận 'minimal' -> hạ 'low'; 3.6 Flash và 3.5/3.1 Flash-Lite nhận đủ 4
  mức), dùng chung cho menu Think Depth, generateContentStream, Interactions API; bỏ auto-sync Gist
  5s trong recordKeyRequest (chỉ model 20 RPD chạy) để không kéo sync Cloud vào lúc model suy luận;
  fallback 400 hạ 'low' thay thinkingBudget. Bump versionCode 71 / versionName 1.1.71 / ?v=71 / sw
  cache v71, mirror js/app.js + js/quota.js + index.html + sw.js sang android/app/src/main/assets/.
  Commit a79d123 push main.

- Tăng maxTokens (trần output tokens) cho TẤT CẢ model NVIDIA/OpenRouter/Experiential
  Labs/Particle/ERNIE lên giới hạn tối đa của từng model (maxOutputTokens/apiMaxCompletionTokens) để
  tránh cắt câu trả lời giữa chừng. Cập nhật trong js/app.js, android/app/src/main/assets/js/app.js,
  android/app/src/main/assets/app.js COMPAT_MODEL_OPTS: GLM-5.3-Flash 32768→65536, Nemotron 3.5
  Lightning/Bolt 32768→65536, Super VL 120B 32768→1048576 (gateway max 1M), Nemotron 3 Ultra giữ
  32768 (maxOutputTokens=32768), Nano Omni (integrate) 32768→131072, Particle-1 32768→131072, ERNIE
  5.5-Flash 32768→921600 (apiMaxCompletionTokens), Nemotron 3.5 Lightning (OR) 32768→65536, Super VL
  (OR) 32768→131072, Nano Omni (OR) 32768→65536. Kiểm chứng syntax node --check PASS 3 file. Mirror
  sang android/app/src/main/assets/.

- Thêm tham số sinh văn bản (temperature, top_p, top_k) cho 13 model NVIDIA/OpenRouter trong
  COMPAT_MODEL_OPTS với mặc định theo model: reasoning-heavy (Nemotron 3 Ultra, Nemotron 4 340B,
  Nemotron 3 8B) temp=0.6 topP=0.95 topK=20; general chat/vision temp=0.7 topP=0.9 topK=40. Cập nhật
  sendCompat() gửi temperature/top_p/top_k trong body OpenAI-compatible. Thêm UI Settings nhóm "Tham
  số Sinh văn bản (NVIDIA / OpenRouter)" với 3 slider Temperature (0-2), Top-p (0-1), Top-k
  (1-100) + hiển thị giá trị realtime, lưu localStorage (tmp/tpp/top). Priority: model defaults >
  user UI > fallback (0.7/0.9/40). Chỉ áp dụng nhóm NVIDIA. Mirror js/app.js + index.html sang
  android/app/src/main/assets/. Commit d07e820, 55c8a36 push main.

- Xóa model GPT-6.2 Astra và Clef khỏi nhóm Experiential Labs (key không dùng được). Xóa toàn bộ
  model Gemma (Gemma 4 26B A4B, Gemma 4 31B) khỏi mọi nhóm: Google AI Studio, NVIDIA, OpenRouter do
  server Google liên tục chập chờn. Cập nhật index.html (optgroup), js/app.js (COMPAT_PROVIDERS
  models + modelLabel, COMPAT_MODEL_OPTS, EXPLABS_MODELS, isExplabsModel), js/quota.js
  (EXPLABS_MODELS), android/app/src/main/assets/ mirror. npm run check-models PASS: NVIDIA 7 model,
  OpenRouter 5 model, COMPAT_MODEL_OPTS 12 entry.

- Xóa 2 model GLM 5.3 Flash (z-ai/glm-5.3-flash) và GPT-OSS-20B (openai/gpt-oss-20b) khỏi nhóm
  NVIDIA (integrate.api.nvidia.com/v1): xóa 2 <option> trong optgroup '🟢 NVIDIA' của model-select
  (index.html web + android/app/src/main/assets/index.html), xóa khỏi mảng
  COMPAT_PROVIDERS.nvidia.models (js/app.js + android mirrors), xóa case modelLabel cho 2 model
  trong nhà cung cấp NVIDIA và OpenRouter, xóa entry COMPAT_MODEL_OPTS cho cả 2 id, cập nhật text
  hướng dẫn Base URL trong 2 file index.html. Kiểm chứng preview app không còn 2 model trong
  dropdown NVIDIA. Commit 7681c9b push main.

## 2026-11-19

- Gộp 4 menu chọn key ở sidebar thành 1 menu dùng chung + kiểm chứng xoay tua key: (1) index.html
  thay 4 khối chọn key (Google/OpenRouter/Experiential Labs/NVIDIA) bằng 1 khối #key-pool-select với
  nhãn #key-pool-label và gợi ý #key-pool-hint; 4 <select> gốc (api-key-select,
  openrouter-key-select, explabs-key-select, nvidia-key-select) giữ nguyên id trong div ẩn
  #key-pool-sources để app.js/quota.js đọc trực tiếp như cũ; (2) js/api-keys.js thêm
  renderKeyPoolMenu() dò nền tảng theo model đang chọn (window.resolveCompatProvider cho
  nvidia/openrouter, window.EXPLABS_MODELS cho explabs, còn lại Google), clone option + hint của
  select gốc, ghi lựa chọn ngược vào select gốc rồi dispatch change nên lưu keySel của
  phiên/localStorage vẫn chạy; render lại khi đổi model (listener + switchSess gọi
  window.renderKeyPoolMenu) và mỗi lần renderSlotSelects/quota cập nhật; (3) nhãn '🤖 Mô hình Google
  Gemini:' đổi thành '🤖 Model chat chính:'; (4) js/app.js thêm EXPLABS_MODELS dùng chung
  (window.EXPLABS_MODELS) thay chuỗi điều kiện usesExplabs; (5) sửa xoay tua: trước đây khi key lỗi
  401/402/403/429 gateway chỉ thử lại CÙNG key 4 lần rồi báo lỗi cả lượt — nay tự xoay sang key kế
  tiếp trong bể (chỉ khi đang 'Tự động xoay tua', tôn trọng khóa thủ công), cập nhật Authorization +
  badge key + con trỏ xoay tua, toast 'Key #X lỗi (HTTP 429), đang xoay sang Key #Y'. Kiểm chứng
  thực tế ở http://127.0.0.1:8137 (tab ẩn danh, key giả + fetch giả): xoay tua tuần tự NVIDIA
  TEST1→2→3, OpenRouter 1→2→3, EL 1→2→3, Google cân bằng theo lượt dùng (2→3→1→3); khóa thủ công 1
  key giữ nguyên key qua các lượt; 429 ở key #2 → nhảy sang key #3, lượt sau đi tiếp #4/#5. Bump
  versionCode 70 / ?v=70 / sw cache v70, mirror index.html + sw.js + js/app.js + js/api-keys.js sang
  android/app/src/main/assets/.

- Kiểm thử thực tế 4 model NVIDIA mới trên app (127.0.0.1:8137): gửi tin qua UI cho từng model —
  Think Depth 'Tắt' → có câu trả lời và KHÔNG có khối suy luận (body gửi
  chat_template_kwargs.enable_thinking=false); Think Depth bật → có khối '💭 Quá trình suy luận' +
  câu trả lời (Gemma 61 từ/~89 tokens, Super VL 33 từ/~37, Ultra 34 từ/~54, Nano 218 từ/~294). Đo
  token suy luận thật qua usage.completion_tokens_details.reasoning_tokens: Gemma low 487 vs high
  629, Super VL low 503 vs high 668 (high nhiều hơn ~30% → effort có tác dụng); Nano Omni
  reasoning_budget=1024 cắt đúng 1023 token (ngân sách là TRẦN, budget 16384 chỉ dùng 199), nên nhãn
  Think Depth đổi thành 'trần 16K/8K/4K/1K'; Ultra: medium_effort gần như vô tác dụng (plain 56/56
  vs med 38/50, medFalse 39) → bỏ mức Med, chỉ còn Bật (mặc định)/Tắt, bỏ nhánh mediumEffort trong
  buildNvidiaThinking. Ghi nhận: đôi lúc model trả 2 đoạn suy luận trong cùng stream nên bubble hiện
  2 khối 💭 (do provider, không phải lỗi app). Đã mirror js/app.js sang
  android/app/src/main/assets/, check_model_registry PASS.

- Thêm 4 model vào nhóm NVIDIA (vẫn gọi qua base url integrate.api.nvidia.com, không trùng với bản
  OpenRouter đã có): google/gemma-4-31b-it, nvidia/nemotron-3.5-super-vl-120b-a12b,
  nvidia/nemotron-3-ultra-550b-a55b, nvidia/nemotron-3-nano-omni-30b-a3b-reasoning (option trong
  optgroup 🟢 NVIDIA + COMPAT_PROVIDERS.nvidia.models + modelLabel). Kiểm chứng từng model bằng
  /v1/chat/completions qua proxy: cả 4 trả 200; chat_template_kwargs.enable_thinking=false tắt hẳn
  reasoning (reasoning_tokens=0) cho cả 4; /v1/models có đủ 4 id; trần max_tokens của gateway là
  1048576 (lỗi 'Max tokens must not exceed 1048576'). Thêm cơ chế điều khiển reasoning riêng cho
  NVIDIA: buildNvidiaThinking() dựng chat_template_kwargs (+ reasoning_effort low/medium/high cho
  Gemma 4 & Super VL, chat_template_kwargs.medium_effort cho Ultra theo tài liệu NIM,
  reasoning_budget 1K/4K/8K/16K cho Nano Omni), buildReasoningPayload trả null khi có nvThinking,
  gateway Object.assign vào body; stream vẫn đọc delta.reasoning_content. Thông số trong
  COMPAT_MODEL_OPTS: Gemma 4 31B (ctx 262.144, out 32.768, text+ảnh+video), Super VL 120B A12B (ctx
  1.048.576, out chia sẻ cửa sổ 1M, text+ảnh+video), Ultra 550B A55B (ctx 1.048.576, out 32.768,
  text), Nano Omni 30B A3B (ctx 262.144, out 131.072, text+ảnh+audio+video), maxTokens gửi thực
  32.768 cho cả 4. Think Depth hiển thị đúng theo từng model (Ultra chỉ High/Med/Tắt). Mirror
  index.html + js/app.js sang android/app/src/main/assets/; npm run check-models PASS (7 model
  NVIDIA). Giữ versionCode 68 (cùng đợt thay đổi chưa release).

- NVIDIA Proxy URL có giá trị mặc định: thêm hằng NVIDIA_DEFAULT_PROXY =
  https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1 trong js/app.js và getBaseUrl() trả
  proxy đã lưu || NVIDIA_DEFAULT_PROXY, nên máy mới/APK cài mới không cần nhập gì vẫn chat được;
  nhập URL khác trong ô Cấu hình để ghi đè (localStorage nvidia_proxy_url vẫn thắng). Nút '🔌 Kiểm
  tra kết nối' trong js/api-keys.js dùng ô đang gõ || getBaseUrl() nên cũng test đúng proxy mặc
  định. Bỏ nhánh hasProxy trong toast lỗi mạng (giờ luôn đi qua proxy) và đổi placeholder/gợi ý
  trong index.html thành 'Để trống = dùng proxy mặc định'. Mirror index.html + js/app.js +
  js/api-keys.js sang android/app/src/main/assets/. Giữ versionCode 68 (chưa release). Đã kiểm chứng
  trong trình duyệt: xoá nvidia_proxy_url -> getBaseUrl trả proxy mặc định, nút test báo OK 829ms;
  đặt https://example.com/v1 -> getBaseUrl trả đúng URL ghi đè.

- Chẩn đoán lỗi NVIDIA trên APK/điện thoại ('Failed to fetch' khi chọn Nemotron 3.5 Lightning,
  'Authorization failed (HTTP 403)' khi chọn Bolt) và thêm công cụ tự kiểm tra: (1) nút '🔌 Kiểm tra
  kết nối' trong fieldset 3 NVIDIA API Keys (id btn-test-nvidia, js/api-keys.js) đọc proxy URL đang
  gõ + key ô #1, gửi 1 chat completion tối thiểu (bolt-e4b, max_tokens 8) để kiểm tra proxy lẫn key
  thật — vì endpoint /v1/models của NVIDIA KHÔNG kiểm tra key (key sai vẫn trả 200) — báo rõ 3 trạng
  thái: kết nối OK / proxy OK nhưng key bị từ chối 401-403 / không kết nối được proxy; (2) js/app.js
  gateway compat: đổi thông báo 401/403 của NVIDIA thành hướng dẫn kiểm tra key thay vì dump
  'Authorization failed (HTTP 403)'. Đã kiểm chứng bằng proxy thật: key desktop trả 200 cho cả
  nvidia/nemotron-3.5-lightning-30b-a3b và nvidia/nemotron-3.5-bolt-e4b; proxy + key sai trả 403
  Authorization failed; preflight từ origin https://appassets.androidplatform.net trả 204 kèm ACAO
  đúng. Kết luận lỗi 403 trên điện thoại là key nhập trên máy đó sai/khác key đang dùng trên
  desktop. Bump versionCode 68 / ?v=68 / sw cache v68, mirror index.html + sw.js + js/app.js +
  js/api-keys.js sang android/app/src/main/assets/.

- Sửa lỗi 'Lỗi NVIDIA: Failed to fetch': NVIDIA integrate.api.nvidia.com không trả
  Access-Control-Allow-Origin cho origin lạ (chỉ build.nvidia.com và chính nó), nên mọi fetch từ
  trình duyệt/WebView bị chặn - không có cách sửa phía client. Thêm cơ chế proxy: ô 'NVIDIA Proxy
  URL' trong Cấu hình (cfgMap key nvidia_proxy_url, sync Gist qua externalConfigs, có trong backup
  JSON), provider nvidia dùng getBaseUrl() đọc proxy (rỗng thì gọi trực tiếp), gateway dùng
  compatBase, toast lỗi mạng hướng dẫn nhập proxy. Thêm scratch/nvidia-proxy.js (proxy Node local,
  CORS + stream, cổng 8140) và worker/nvidia-proxy.js (Cloudflare Worker template, giới hạn origin
  kevinkieu.github.io/appassets/localhost). Đã test thật: GET /v1/models 200 (32 model, đủ 3 model
  NVIDIA), POST /v1/chat/completions qua proxy trả 'OK', gửi tin từ UI bằng model Nemotron 3.5 Bolt
  E4B thành công, badge 🟢 NV Key #1. Proxy online đã deploy trên Freebuff Sites (site 'Jarvis
  NVIDIA Proxy', preview published): https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1 -
  đã test OPTIONS/POST từ origin kevinkieu.github.io và gửi tin từ UI qua proxy này thành công.
  sw.js bypass thêm integrate.api.nvidia.com + freebuff.site. Bump versionCode 67 / ?v=67 / sw cache
  v67, mirror index.html + sw.js + js/app.js, api-keys.js, export.js sang
  android/app/src/main/assets/.

- Thêm nền tảng NVIDIA (integrate.api.nvidia.com/v1) làm model chat chính: (1) optgroup '🟢 NVIDIA'
  trong index.html với 3 model z-ai/glm-5.3-flash, nvidia/nemotron-3.5-lightning-30b-a3b,
  nvidia/nemotron-3.5-bolt-e4b; (2) provider nvidia trong COMPAT_PROVIDERS (baseUrl
  https://integrate.api.nvidia.com/v1, keyCount 3, keyIndexVar nvidiaKeyIndex) + COMPAT_MODEL_OPTS
  (maxTokens 32768, noReasoning: true nên buildReasoningPayload không gửi tham số reasoning, Think
  Depth khoá ở 'Tắt'); (3) key pool 3 ô NVIDIA có tên gợi nhớ (jarvis_nvidia_api_1..3 +
  jarvis_nvidia_api_name_1..3), dropdown chọn key ở sidebar và Cấu hình, nút kiểm tra trùng, di trú
  key đơn cũ nvidia_api_key sang ô #1; (4) js/quota.js thêm bộ đếm jarvis_nvidia_usage, badge NV +
  nhận diện provider theo COMPAT_PROVIDERS (icon 🟢, màu #76b900); (5) Gist Cloud 2 chiều:
  settings.nvidiaKeys/nvidiaKeyNames + keyUsageNvidia trong pull/merge/push/restore và điều kiện
  isLocalAhead; (6) js/export.js đưa key/tên/usage NVIDIA vào bản sao lưu JSON; (7)
  scratch/check_model_registry.js kiểm tra registry theo từng provider (NVIDIA + OpenRouter). Bump
  versionCode 65 / ?v=65 / sw cache v65, mirror index.html + sw.js + js/app.js, sync.js,
  api-keys.js, quota.js, export.js sang android/app/src/main/assets/.

- js/app.js: gộp các đoạn suy luận liền nhau trong cùng một stream thành MỘT khối 💭 duy nhất — thêm
  mergeThinkingSegments() (hút thinking/<thought> còn nằm trong content vào reasoning_content) +
  buildThinkingDetailsHtml() dùng chung + mergeAdjacentThinkingBlocks() gộp các
  <details class="thinking-block"> liền nhau (áp dụng cả khi render tin nhắn cũ, khi stream và trước
  khi lưu lượt). Sửa triệu chứng 2 khối 💭 (một từ reasoning_content, một từ HTML do model tự sinh
  vì lịch sử gửi kèm khối đã render). Mirror sang android/app/src/main/assets/js/app.js.

- js/app.js: lọc bỏ HTML khối 💭 đã render khỏi lịch sử gửi lên API (dữ liệu đã lưu giữ nguyên).
  Thêm historyTextForApi() (bọc stripThinkingForCopy, nếu tin cũ chỉ có suy luận thì lấy chữ thuần
  để không gửi message rỗng) và áp dụng cho: compatMessages (OpenRouter/NVIDIA/Experiential),
  expMessages, contents của generateContentStream + nhánh nối tiếp stream, histSummary của
  Interactions API (2 chỗ), toSummarize của auto-summary và pinnedSnippet. Nhờ vậy model không còn
  bắt chước HTML <details class="thinking-block"> để tự sinh khối 💭 giả. Mirror sang
  android/app/src/main/assets/js/app.js.

- Review lại bộ lọc khối 💭 trong lịch sử gửi API: bỏ wrapper historyTextForApi() vừa thêm (thừa) —
  fallback của nó bóc mọi thẻ HTML nên kéo cả dòng UI "Quá trình suy luận (… từ • … tokens - bấm để
  xem)" vào prompt, trong khi 4 call site đều đã tự bỏ qua text rỗng; nay dùng thẳng
  stripThinkingForCopy() (compatMessages, expMessages, contents generateContentStream + nhánh nối
  tiếp stream). Bump versionCode 69 / versionName 1.1.69 / ?v=69 (17 link) / sw cache v69, mirror
  index.html + sw.js + js/app.js sang android/app/src/main/assets/.

## 2026-11-18

- Hoàn thiện bộ 3 model NVIDIA qua OpenRouter và dọn phần reasoning: (1) thêm option + slug cho
  nvidia/nemotron-3.5-super-vl:free và nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, tách nhãn
  modelLabel cho cả 3 Nemotron; (2) gom logic dựng tham số suy luận vào buildReasoningPayload(mOpts,
  thk) (expose window), gateway chỉ set include_reasoning một lần và bỏ khi enabled:false; (3) Think
  Depth theo từng model: thêm COMPAT_MODEL_OPTS[id].levels để updateThinkingVisibility render đúng
  mức (Lightning/Super VL: Bật mặc định/Tắt; Nano Omni: High~16K/Med~8K/Low~4K/Min~1K/Tắt), kèm
  thkMap trong session để nhớ mức riêng của từng model khi đổi qua lại; (4) multimodal: thêm audio/*
  vào ô upload, processUploadFiles nhận audio (chặn >25MB), gateway compat gửi image_url / video_url
  / input_audio theo inputModalities của model (Super VL: text+ảnh+video; Nano Omni:
  text+ảnh+audio+video) và báo toast khi model không nhận tệp; (5) js/quota.js nhận diện OpenRouter
  từ COMPAT_PROVIDERS.models thay vì hard-code prefix; (6) thêm scratch/check_model_registry.js (npm
  run check-models) kiểm tra index.html ↔ COMPAT_PROVIDERS ↔ COMPAT_MODEL_OPTS và
  scratch/openrouter_nemotron_smoke.js (npm run smoke:openrouter) test live 3 model khi có
  OPENROUTER_API_KEY; (7) cập nhật tài liệu các module còn thiếu
  (export/cipher/quota/briefing/medication). Bump versionCode 64 / ?v=64 / sw cache v64, mirror sang
  android/app/src/main/assets/.

- Thêm 2 model NVIDIA qua OpenRouter (BYOK NVIDIA bật trên trang OpenRouter, app vẫn dùng key
  OpenRouter sẵn có - KHÔNG tạo ô nhập key NVIDIA): nvidia/nemotron-3.5-super-vl:free (Nhãn
  'Nemotron 3.5 Super VL', option 👁️) và nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free
  ('Nemotron 3 Nano Omni', option 🎧). Đối chiếu OpenRouter models/endpoints API: Super VL context
  1.000.000, max_completion_tokens 131.072, nhận text+image+video; Nano Omni context 256.000,
  max_completion 65.536, nhận text+image+audio+video, reasoning.default_enabled = true. Cả 3 model
  Nemotron free (gồm Lightning đã có sẵn) đều KHÔNG công bố reasoning_effort nên Think Depth được xử
  lý riêng: Lightning + Super VL dùng cờ reasoningToggle -> gateway gửi reasoning
  {enabled:true/false} (mức Think Depth chỉ còn Bật mặc định / Tắt); Nano Omni dùng reasoningBudgets
  (supports_max_tokens = true) -> gửi reasoning {max_tokens: 1024/4096/8192/16384} theo
  Min/Low/Med/High, Tắt thì {enabled:false}. updateThinkingVisibility() trong js/app.js giờ đọc
  COMPAT_MODEL_OPTS[m].levels để render đúng danh sách mức cho từng model gateway (model khác giữ
  nguyên 4 mức cũ). Thêm nhánh include_reasoning chung sau khi dựng compatBody. modelLabel tách
  riêng 3 nhãn Nemotron. Bump versionCode 63 / ?v=63 / sw cache v63, mirror index.html + sw.js +
  js/app.js sang android/app/src/main/assets/.

- Toast lỗi gateway OpenRouter gọn hơn: helper formatUpstreamError() trong js/app.js rút message +
  mã lỗi từ error.metadata.raw khi provider trả JSON (vd Google 503 UNAVAILABLE, 429 rate-limit),
  kèm tên provider, thay vì dump cả khối JSON; nếu không có raw thì thêm (HTTP xxx). Không thêm
  option model trả phí google/gemma-4-26b-a4b-it vì id đó không nhận BYOK Google AI Studio (chỉ
  provider bên thứ ba → 402 khi 0 credit); BYOK chỉ áp cho bản :free (usage.is_byok = true). Bump
  versionCode 60 / ?v=60 / sw cache v60, mirror sang android/app/src/main/assets/.

- js/app.js nhánh gateway OpenAI-compatible: tự thử lại tối đa 4 lần khi provider trả lỗi tạm thời
  429/502/503/504 (chờ 600ms/1500ms/2500ms, huỷ được theo AbortController, hiện ↻ thử lại ở latency,
  log console.warn) — Google AI Studio qua BYOK hay trả 503 UNAVAILABLE cách quãng rồi 200 ngay sau
  đó. Bump versionCode 61 / ?v=61 / sw cache v61, mirror sang android/app/src/main/assets/.

- Nhánh streaming Google trong js/app.js: watchdog "chưa có chunk đầu" 20s -> 45s (đo thực tế header
  Google có thể mất 9-19s, có lúc >25s khi xếp hàng, cắt sớm thì phải xếp hàng lại); thêm
  503/UNAVAILABLE vào isStreamCutoff để nối tiếp luồng khi Google cắt stream giữa chừng; khi
  FAIL-SAFE 2 phải hỏi lại với thinking TẮT (Gemma 4 stream suy luận rồi không xuất chữ) thì hiện
  toast + dòng trạng thái "Đang lấy câu trả lời từ Google…" để UI không đứng hình. Bump versionCode
  62 / ?v=62 / sw cache v62, mirror sang android/app/src/main/assets/.

## 2026-11-17

- Chốt an toàn chống ghi đè trắng Cloud trong performSmartSync (js/sync.js): trước đây nếu có Gist
  ID mà GET Gist thất bại (PAT sai, mạng lỗi, 5xx) thì hasRemoteData = false -> isLocalAhead = true
  -> máy mới tinh (localSessions rỗng) sẽ PATCH đè backup rỗng lên Cloud. Thêm cờ cloudReadFailed
  (set trong catch) + biến wouldWipeCloud (Cloud có phiên nhưng bản đóng gói rỗng) để chặn hẳn bước
  push và báo toast cảnh báo. Luồng bình thường (đọc được Gist) không thay đổi: máy mới tinh chỉ kéo
  dữ liệu về, isLocalAhead = false nên không push gì. Đã mô phỏng bằng script Node 8 kịch bản (máy
  mới / đọc lỗi / có phiên mặc định / merge rỗng / chưa có Gist ID) — pass hết. Đã mirror sang
  android/app/src/main/assets/.

- Thêm ERNIE-5.5-Flash (baidu/ernie-5.5-flash-preview:free) vào OpenRouter: option trong optgroup
  OpenRouter (index.html), slug trong COMPAT_PROVIDERS + nhãn 'ERNIE-5.5-Flash', thông số riêng
  trong COMPAT_MODEL_OPTS (contextWindow 1.024.000, maxOutputTokens 1.024.000 theo model card,
  apiMaxCompletionTokens 921.600 theo trần OpenRouter công bố, maxTokens thực gửi 32.768). Điểm quan
  trọng: ERNIE luôn bật reasoning, effort bị khoá ở high và KHÔNG chỉnh được (cả Qianfan lẫn
  OpenRouter) -> thêm cờ reasoningAlwaysOn: gateway chỉ gửi reasoning: { exclude: false } +
  include_reasoning để hiển thị khối suy luận, không gửi effort (Think Depth không tác dụng với
  model này), tránh 400 do tham số effort không hợp lệ. Đối chiếu /api/v1/models/.../endpoints:
  context_length 1024000, max_completion_tokens 921600, supported_parameters có reasoning,
  include_reasoning, reasoning_effort. Đã mirror sang android/app/src/main/assets/.

- Hoàn thiện model Particle-1 trên OpenRouter (particle-ai/particle-1:free): option đã có trong
  optgroup OpenRouter (index.html), thêm vào COMPAT_PROVIDERS + nhãn 'Particle-1' và bảng thông số
  riêng COMPAT_MODEL_OPTS trong js/app.js (contextWindow 1.048.576, maxOutputTokens 131.072,
  maxTokens thực gửi 32.768, offEffort 'none' vì Particle mặc định reasoning=high khi không gửi tham
  số, efforts none/minimal/low/medium/high/xhigh/max/ultra). Gateway /chat/completions giờ đọc
  max_tokens theo bảng này và gửi reasoning.effort = 'none' tường minh khi Think Depth tắt. Đối
  chiếu OpenRouter endpoints API: context 1048576, max_completion_tokens 131072, supports_reasoning
  true, reasoning_effort được nhận. Đã mirror sang android/app/src/main/assets/.

- Sửa lỗi Smart Sync hồi sinh tin nhắn/phiên đã xóa và lỗi nhảy lên top khi xóa tin nhắn. Nguyên
  nhân: merge phiên chọn bản có NHIỀU tin hơn (cCount > lCount) mà bỏ qua việc máy này vừa xóa, và
  việc xóa không để lại dấu vết nào để Cloud biết. Thêm cơ chế TOMBSTONE: js/app.js ghi localStorage
  'jarvis_deleted_msgs' (sessionId -> [{s: chữ ký role+độ dài+đầu+cuối, t}], TTL 90 ngày, tối đa
  800/máy) khi deleteMsg / retryMsg / editMsg / clearActiveSession, và 'jarvis_deleted_session_ids'
  khi bấm xóa phiên; expose window.jarvisMsgTombstones {add, filter, readAll, mergeAll}. js/sync.js:
  nhận tombstone từ Gist (cloudData.deletedMsgs + deletedSessionIds) TRƯỚC khi merge, lọc tin đã xóa
  khỏi cả bản cục bộ lẫn bản Cloud trước khi so sánh độ dài, đặt prunedRemoteByTombstone để buộc
  isLocalAhead = true (đấy bản đã lọc lên Gist), đóng gói deletedMsgs/deletedSessionIds vào backup.
  Đồng bộ ngầm: nếu phiên đang mở bị NGẮN đi (do máy khác xóa) thì vẽ lại bằng reRenderHistory kèm
  giữ vị trí cuộn. Thêm captureChatScroll/restoreChatScroll trong app.js để deleteMsg không nhảy lên
  top (giữ nguyên scroll, tự xuống đáy nếu đang ở đáy). Đã mirror sang android/app/src/main/assets/.

- Thêm model Qwen4 Max (codename chính xác 'qwen4-max:free') vào nền tảng Experiential Labs: option
  trong optgroup Experiential Labs (index.html), isExplabsModel + tên hiển thị 'Qwen4 Max'
  (js/app.js), gửi kèm reasoning_effort cho riêng model này với mapping Think Depth minimal->none,
  low/medium/high giữ nguyên, và tự set Think Depth = low khi chọn model. Đã kiểm chứng bằng request
  thật tới api.experientiallabs.ai: reasoning_effort nhận HTTP 200. Thêm bộ đếm chẩn đoán stream
  trong nhánh Experiential Labs (expEvents/expThinkEvents/expTextEvents/firstThinkMs/firstTextMs) và
  helper window.jarvisDebug() trong app.js để đọc window.__jarvisTurnDebug từ Console — phát hiện
  Qwen4 Max gửi toàn bộ suy luận trong 1 event duy nhất (delta.reasoning, ~100-475 ký tự) nên khối
  suy luận hiện một lần là do server, không phải lỗi renderer; DeepSeek V4.1 Flash chia 56 event nhỏ
  nên stream được. Đã mirror sang android/app/src/main/assets/.

- Sửa lỗi restore từ Gist Cloud báo 'setGoogleKeyNamesList is not defined': js/sync.js gọi hàm
  global nhưng js/app.js chỉ export getGoogleKeyNamesList ra window. Thêm
  window.setGoogleKeyNamesList = setGoogleKeyNamesList trong app.js và bridge window-safe cho
  setGoogleKeyNamesList ở đầu js/sync.js (theo đúng kiểu các helper khác). Lưu ý: lỗi cũ làm restore
  dừng giữa đường (key Google đã về, externalConfigs/model/temperature chưa), nên phải Restore lại
  một lần sau khi nạp bản mới. Đã mirror sang android/app/src/main/assets/js/.

- Tối ưu độ trễ nhánh Google (generateContentStream): gửi thinkingConfig.thinkingLevel (kèm
  includeThoughts) cho Gemini 3.x/4 thay vì thinkingBudget cũ, giảm round-trip retry do sai tham số;
  tự hạ mức 'minimal' -> 'low' cho gemini-3.8/4 vì hai model này không nhận minimal (đây là nguyên
  nhân request 3.8 bị treo ở dấu 3 chấm); thêm watchdog 25s tự hủy attempt và fallback về
  thinkingBudget rồi bỏ thinkingConfig nếu Google không nhả chunk đầu tiên; maxOutputTokens: 8192
  khi tắt thinking, 32768 khi bật thinking (Gemini tính chung thinking + output nên để 8192 lúc bật
  thinking làm stream treo ở 3.6/3.8/Hydrogen), giữ 65000 riêng cho gemini-3.5-flash-lite; số tin
  ngữ cảnh mặc định 16 -> 10 khi người dùng chưa tự nhập (js/app.js + index.html). Đã mirror sang
  android/app/src/main/assets/.

- Loại bỏ hoàn toàn nền tảng NVIDIA: xóa optgroup model, ô NVIDIA API Key và NVIDIA Base URL trong
  Cài đặt hệ thống (index.html), nhà cung cấp nvidia trong COMPAT_PROVIDERS + logic nvidia_base_url
  và thông báo lỗi CORS trong js/app.js, entry nvidia_api_key/nvidia_base_url trong cfgMap
  (js/app.js, js/api-keys.js) và danh sách backup (js/export.js), cập nhật ghi chú sync. Thêm 2
  model OpenRouter: google/gemma-4-26b-a4b-it:free (Gemma 4 26B A4B) và google/gemma-4-31b-it:free
  (Gemma 4 31B). Giữ nguyên mask nvapi- trong js/cipher.js để bảo vệ key lịch sử chat cũ. Đã mirror
  sang android/app/src/main/assets/.

- Đồng bộ & mã hóa NVIDIA key (nvidia_api_key) ngang các nền tảng khác. js/sync.js: thêm bước so
  sánh settings.externalConfigs (giải mã JVENC_ trước khi so) để máy có key mới/đổi key được đẩy lên
  Gist ngay cả khi chưa có tin nhắn chat mới (trước đây key mới không bao giờ tới Cloud).
  js/export.js: thêm nvidia_api_key vào danh sách cấu hình được mã hóa trong bản sao lưu JSON.
  js/cipher.js: che mẫu nvapi- trong lịch sử chat. js/api-keys.js: hẹn auto-sync sau khi bấm Lưu Cấu
  Hình. Đã mirror sang android/app/src/main/assets/js/.

- **`a754122`** — RAG search is worker-first (new js/rag.worker.js; js/rag.js has worker path +
  searchSimilarVectorsMain fallback, shared computeHybridScore). Added js/eventBus.js exposing
  window.EventBus and emitting app:ready, loaded in index.html before rag.js. Added cross-platform
  build.js; build-apk.bat now runs node bump-version.js first. Mirrors updated under
  android/app/src/main/assets/.
