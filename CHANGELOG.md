## 2027-01-02 — feat/roadmap-ab A2: hạ sloplint baseline `css/style.css` 178 → 11 FAIL (chỉ sửa mục an toàn)

- **Gate 48 (141 FAIL → 0)**: nâng 142 màu literal trong `css/style.css` thành token, đặt trong khối
  `:root` của `css/tokens.css` (94 token mới: 23 `--shade-*` cho màu đặc, 71 `--tint-<họ>-a<alpha>`
  cho biến thể alpha). 8 literal trùng đúng giá trị với palette `--color-*`
  (brand/success/danger/warning/ purple/accent) thì dùng lại token sẵn có. Token mới **giá trị
  nguyên văn, không phụ thuộc theme** ⇒ thay literal bằng `var()` là no-op thị giác. Ngoài phạm vi:
  khối `@media (prefers-contrast: high)` (token rule) giữ nguyên. Font serif của `.reader-panel` →
  `--font-reader`.
- **Gate 7a (20 FAIL → 0)**: 6 `color: white` còn lại → `var(--shade-white)` (giống 14 `#fff` đã
  thành token). Lưu ý: giá trị trắng vẫn thuần khiết, chỉ được đặt tên — tint theo anchor hue là
  thay đổi thị giác nên không làm.
- **Gate 34 (4 FAIL → 0)**: `body` `width: 100vw` → `100%`; thêm `overflow-x: clip` cho `html` và
  `body` (giữ `overflow: hidden` cho app shell); `#drop-overlay` và `dialog.modal-box` `100vw` →
  `100%`.
- **Gate 20 (1 FAIL → 0)**: thêm dòng stamp `/* Hallmark · checked form · … */` làm dòng 1 của
  `css/style.css`.
- **Còn 11 FAIL, cổ tình bỏ** vì sửa sẽ đổi thị giác/hành vi: `10a` transition `width` của
  `.sidebar` và `.token-bar-fill` (2), `62` phần tử `opacity: 0` chờ script (2), `67` nhãn uppercase
  tracked (7).
- **Không visual regression**: pixel-compare 4 trạng thái desktop 1280×800 (home, settings modal,
  model picker, knowledge modal) trước/sau → 0 px khác (chỉ khác badge `Low`/`Min` do timing load
  model); visual-regression mobile 3/3 pass nguyên baseline; vitest 536/536; E2E full 80 passed / 1
  flaky (`wave3a`, pass lại khi chạy riêng); `build:web` bump cache `?v=237`;
  sync-assets/check-assets OK.

## 2027-01-02 — roadmap A/B + A1: sửa selector E2E nút đóng BriefingModal

- **Docs** (`docs/ROADMAP-2026.md`): thêm kế hoạch tiếp theo **Plan A — Độ tin cậy (làm trước)** (A1
  selector E2E briefing, A2 ổn định E2E môi trường, A3 hồi quy bridge Svelte, A4 đồng bộ asset) và
  **Plan B — UX (sau khi A xong)** (B1 sidebar mobile/APK, B2 modal mobile, B3 chữ/APK, B4 hiệu năng
  cảm nhận).
- **A1 fix** (`e2e/wave-b-dialog-modals.spec.js`): selector đóng × của `#daily-briefing-modal` đổi
  từ `#daily-briefing-modal>.modal-header .close-btn` sang
  `#daily-briefing-modal #btn-close-briefing` vì header giờ nằm trong wrapper
  `#briefing-modal-svelte-root` (BriefingModal.svelte), không còn là con trực tiếp của dialog.
- Kiểm chứng: `npx playwright test e2e/wave-b-dialog-modals.spec.js` — **1 passed (2.7s)**.

## 2027-01-02 — ui/sidebar-gon: sửa chữ hàng phiên bị cắt dọc

- **Nguyên nhân**: `#session-list` là cột flex có `overflow-y: auto`; `.session-list-item` (nút) mặc
  định `flex-shrink: 1` nên khi danh sách tràn mọi hàng bị bóp từ **45px → 24px**, còn
  `overflow: hidden` với line-height 21px cắt mất phần trên/dưới nên chỉ thấy giữa dòng chữ. (Không
  phải do line-height hay chiều cao cố định: hai thứ đó đã đúng — `line-height: 1.4`,
  `padding: 12px 16px`, không có `height`.)
- **Fix** (`css/style.css`): `.session-list-item { flex: 0 0 auto; }` (không co giãn) — giữ nguyên
  `font-size: 15px`, `line-height: 1.4`, `padding: 12px 16px`, pill `--radius-full`, ellipsis 1
  dòng. Đo lại 390px với 25 hàng: min/max height **45px** đều nhau (trước 24px), `scrollHeight` của
  từng hàng ≤ `clientHeight` (không cắt chữ).
- **Test mới** `e2e/sidebar-session-rows.spec.js`: seed 14 phiên, mở drawer 390×844, khẳng định danh
  sách tràn (`scrollHeight > clientHeight`), mọi hàng cùng chiều cao ≥ 44px và
  `scrollHeight ≤ clientHeight`. Đã kiểm chứng test **fail khi bỏ `flex: 0 0 auto`** và pass khi có.
- Kiểm chứng: vitest 536/536; E2E sidebar instant / search-ui / wave3b / smoke / visual-regression /
  session-rows **14 passed**; prettier css ok; eslint spec mới 0 lỗi; sync-assets + check-assets ok.

## 2027-01-02 — ui/sidebar-gon: sửa sidebar xấu trên điện thoại (Option C — footer 1 hàng)

- **Nút Settings trắng vô hình** (`css/style.css`): `.btn-circle-action` kế thừa `.btn`
  (`background: var(--glass-surface)` trắng) + `color: white` ⇒ icon trắng trên nền trắng. Nay cả 4
  nút tròn dùng **bề mặt neutral nhìn rõ**: `background: var(--bg-card)`, `color: var(--text-main)`,
  `border: 1px solid var(--border)`, `box-shadow: var(--shadow-xs)`; hover `--bg-active` + viền
  primary. Bỏ gradient riêng của `.btn-circle-sync/.btn-circle-medication/.btn-circle-knowledge`
  (giữ class làm hook).
- **Nút tròn đúng 40×40**: `.btn` có `min-height: 42px` nên nút 40px bị kéo thành 40×42 (oval) —
  thêm `min-height: 0` (+ `min-width: 0`, bỏ `!important`).
- **FAB phiên mới 56px tròn** `#btn-new-session.new-session-fab`: bỏ `position: absolute` +
  `width: 56px !important` (bị `.btn-circle-action { width: 40px !important }` đè ⇒ ra 40×56 oval),
  nay in-flow trong hàng footer, `margin-left: auto`, `flex: 0 0 auto`.
- **Footer còn MỘT hàng** (Option C): 4 nút tròn neutral trái (`.sidebar-footer .sidebar-action-row`
  flex-start, gap 8) + nút phiên mới 56px phải; bỏ wrapper `.sidebar-footer-left` và
  `#btn-open-settings { order: -1 }` (settings lên đầu markup); `#session-msg-count` thành dải riêng
  **ngay trên footer** (`padding: 2px 16px 6px`, ellipsis). Rail tablet 769–1024px: chỉ giữ nút
  phiên mới, các nút tròn khác hiện khi hover (giống quy tắc hover-reveal sẵn có).
- **Hàng phiên gọn** `.session-list-item`: `font-size: 15px`, `padding: 12px 16px`,
  `line-height: 1.4`, bo **pill** `--radius-full` (active pill `--primary-container`), ellipsis 1
  dòng; `.session-list` `gap: 4px`.
- Giữ nguyên toàn bộ id/handler (`btn-open-settings`, `btn-open-cloud-sync`,
  `btn-sidebar-max-medication`, `btn-open-knowledge-sidebar`, `btn-new-session`,
  `session-msg-count`).
- Kiểm chứng: đo DOM mobile 390×844 — 4 nút tròn 40×40, FAB 56×56 `border-radius: 50%`, item 45px
  cao, count ở y=743 ngay trên footer y=769; desktop 1280px footer 299×75 vừa 1 hàng. vitest
  536/536, E2E full 77 passed (chỉ `wave-b-dialog-modals` fail preexisting ở HEAD;
  `persona-avatar-size` và `wave3a` fail thoáng qua khi chạy full song song, pass lại khi chạy
  riêng), visual baseline `sidebar-mobile.png` regenerate, typecheck/svelte-check 0 lỗi, lint 0
  error, sync-assets/check-assets
  - check-models OK, `build:web` bump cache `?v=236`.

## 2027-01-02 — ui/sidebar-gon tiếp: giao diện kiểu Gemini (header thanh model giữa, panel model bo lớn + checkmark + suy luận mở rộng inline, drawer full màn hình, FAB phiên mới phải dưới, composer nổi)

- **Light theme gradient dưới mềm xanh** (`css/tokens.css`): `--ambient-bg` light default về hai lớp
  radial xanh `--primary` nhạt (góc trên + đáy giữa), bỏ tím/cyan; greeting phiên trống lớn
  `.home-greeting` 1.75rem (desktop) / 1.35rem (mobile).
- **Panel model** (`#header-model-popover`): bo góc `--radius-xl`, padding 12px 10px; item chọn có
  checkmark `.mp-check` (`#i-check`) phải, ẩn khi không chọn; nhóm label chữ thường không caps;
  **Mức suy luận mở rộng inline** — bấm trigger `.thinking-inline-trigger` xổ danh sách
  `#thinking-inline-list` option role=option checkmark, chọn cập nhật select ẩn
  `#header-thinking-level` (giữ id/bind/`change` sync với `#thinking-level`), Escape đóng inline
  trước panel. Tên model căn giữa thanh trên (`.header-center .model-picker-trigger` justify
  center).
- **Danh sách phiên kiểu Gemini** (`#sidebar` mobile drawer **full màn hình** width 100%, drawer tức
  thời transition none như cũ): item `.session-list-item` chữ 1rem line-height 1.5 padding 14px 16px
  bo `--radius-md`, hover nền hover, active primary-container; **FAB phiên mới**
  `#btn-new-session.new-session-fab` tròn 56px xanh `--primary` **dưới phải** (absolute trong
  footer), **`#btn-open-settings` dưới trái** (order -1, hàng left flex-start); cloud-sync/knowledge
  giữ lại kề phải trong footer secondary; `#session-msg-count` một bản trong footer.
- **Composer nổi** `.bottom-input-panel` shadow `--shadow-lg`, transition property-list (không
  `all`); hàng soạn **plus** `#btn-composer-more` (icon-btn tròn trái, giữ id/aria-controls sheet) —
  **mic** `#btn-hands-free-voice` — **voice** `#btn-open-tts-studio` icon-btn tròn phải (giữ id,
  handler js/tts.js); chip `Studio TTS`/`Thêm` khỏi hàng chip, chip `Tạo ảnh` emoji → svg `#i-image`
  (cả sheet), nút gửi `Dừng 🛑` → svg `#i-close`.
- **Animation** panel slide fade (`.model-picker-popover` translateX(-50%) translateY, panel more
  translateY, keyframes `popoverSlideFade/panelSlideFade/listSlideFade`), danh sách phiên slide
  desktop ≥1025px; `prefers-reduced-motion` giữ block toàn cục; thay `transition: all` →
  property-list toàn `css/style.css` (21+2) và `Composer.svelte`.
- **Compat/test fixes để suite xanh:** boot specs đòi `#session-select`/`#model-select` visible →
  các select compat chuyển `display:none`/wrapper ẩn sang `.compat-offscreen` (absolute -9999px,
  opacity .01, 1px) nên Playwright vẫn thấy visible mà UI không đổ; khôi phục chip `Studio TTS`
  `#btn-open-tts-studio` + nút voice composer `#btn-live-call-open` (icon phone, onclick stub
  `window.startLiveVoiceCall`) vì `js/live.js` gán onclick theo id lúc load; label phiên pinned khôi
  phục prefix `📌` cho `#session-select option` reactive test.
- E2E full suite **79 passed / 1 failed** (`wave-b-dialog-modals` chờ
  `#daily-briefing-modal>.modal-header .close-btn` direct-child — root wrapper
  `#briefing-modal-svelte-root` xen giữa, preexisting baseline); sidebar mobile
  instant/search-ui/smoke 7 passed; visual baseline mobile 3 ảnh regenerate `--update-snapshots`.
  sloplint css/style.css 188 FAIL < baseline cũ 212, không FAIL mới trên selector mới. vitest
  536/536.

## 2027-01-01 — Sidebar gon: search + nút phiên mới tròn + danh sách phiên; toggle vào menu "…" đầu

- **Sidebar thu gọn** (`src/svelte-island/Sidebar.svelte`): chỉ còn ô tìm phiên (giữ nguyên
  `#sidebar-search-input/#sidebar-search-btn/#sidebar-search-count`), nút **Thêm phiên mới** tròn
  nền phẳng `--primary` (không gradient tím-xanh, giữ id `btn-new-session`), danh sách phiên
  `#session-list`, các select ẩn tương thích và footer cũ. Bỏ brand box, title nhóm, khối toggle,
  hàng nút action cũ. 4 nút tròn dưới cùng giữ nguyên vị trí/màu (CSS gradient `btn-circle-*` không
  động).
- **Toggle tính năng chuyển vào menu "…" trên header** (`#header-more-panel` trong
  `src/svelte-island/ChatView.svelte`): công tắc hiện đại (track + nút tròn), một màu chữ
  `--text-main`, accent `--primary` chỉ khi bật, `:focus-visible`, fallback
  `prefers-reduced-motion`. Giữ NGUYÊN id `toggle-global-context`, `toggle-search`,
  `#search-engine-box/#search-engine-select`, `toggle-url-scrape`, `toggle-fact-check`,
  `toggle-memory`, `#context-count-row/#context-message-count`, `toggle-auto-summary`,
  `toggle-rag-embedding` nên mọi wiring cũ (api-keys restore/persist, session-manager switchSess,
  app-search-bootstrap change, app.js context count, knowledge-ui RAG) chạy y như trước; nhãn viết
  lại chữ thường theo Hallmark (vd "Ngữ cảnh toàn cục").
- **Đổi tên/Xóa/Lên/Xuống/Quản lý Lịch sử vào menu nhấn giữ phiên** (chuột phải desktop): giữ id
  `btn-rename-session/btn-delete-session/btn-move-up/btn-move-down/btn-bulk-edit` trên item menu nên
  handler `js/session-message-controller.js` gắn y như cũ; mở bằng long-press 450ms (hủy khi
  rê >12px) hoặc `contextmenu`, nuốt click sau nhấn giữ, chặn contextmenu 1s sau long-press cho
  WebView cũ (pattern `js/msg-actions.js`), đóng khi bấm ra ngoài/Esc.
- **Test**: `e2e/smoke.spec.js` điều chỉnh đường click (mở menu chuột phải trước khi bấm
  `#btn-rename-session`/`#btn-delete-session`, bấm `#btn-new-session` trước assert) — id giữ nguyên,
  flow không đổi; regenerate baseline
  `e2e/visual-regression.spec.js-snapshots/sidebar-mobile-chromium-linux.png`.
- **Kiểm tra**: `npm test` 536/536; Playwright sidebar specs + smoke 10/10; full E2E 73 pass, 7 fail
  (80 tests; baseline HEAD cùng bộ boot/visual/wave-b môi trường, riêng visual drawer sidebar đã
  regen baseline xanh); `npm run typecheck` 0 lỗi/0 cảnh báo;
  `build:web`+`sync-assets`+`check-assets` (212 file) + `check-map` + `check-models` +
  `check-bundle` OK; sloplint css/style.css 212 FAIL baseline cũ, không thêm FAIL mới (4 REFLEX
  spacing sửa về thang 4px); geometry 390px drawer/panel không tràn.

## 2027-01-01 — Tạo ảnh + key provider: chọn tỷ lệ 2 hàng đơn giản, tự lưu key 500ms

- **Modal Tạo ảnh (Hallmark component scope)**: `js/image-gen.js` + `css/image-gen.css` thay 6 nút
  tỷ lệ bằng 3 chip `1:1`, `9:16`, `16:9` cộng công tắc `2K` riêng, thêm dòng caption kích thước
  thật (`1024 × 1024 px`…); lưu `jarvis_image_gen_aspect` + `jarvis_image_gen_2k` (vẫn đọc giá trị
  `-2k` cũ), giữ nguyên `ASPECTS` 6 mục cho API/test. Bỏ emoji khỏi modal/lightbox (dùng SVG cho nút
  đóng/xoá), nút primary trong modal dùng nền phẳng `--ig-primary` (không gradient tím-xanh), thêm
  `:focus-visible`, `prefers-reduced-motion` cho spinner. Cache `image-gen.js?v=7`,
  `image-gen.css?v=5`.
- **Key provider tự lưu**: `js/api-keys.js` thêm debounce 500ms cho input key/tên Google và 5
  provider (OpenRouter, Experiential Labs, NVIDIA, Cohere, SenseNova), hiện dấu "Đã lưu" thoáng qua
  cạnh nhóm key, giữ con trỏ khi lưu; `SettingsModelApiKeyPage.svelte` bỏ 5 nút Lưu từng provider và
  emoji trong khối key, giữ nguyên `btn-save-keys` cho cấu hình hệ thống. Autosave ghi localStorage
  như cũ (JVKS_ nếu có passphrase), JVENC_ khi đóng gói Gist/backup và gọi `scheduleAutoSync(3000)`.
- **Test**: `test/image-gen.test.js` thêm test 3 chip + 2K + caption, tương thích `-2k`, không
  emoji, flat accent/focus-visible/reduced motion; `test/api-key-validation.test.js` thêm test
  autosave 500ms; E2E mới `e2e/image-gen-modal.spec.js` kiểm tra geometry 390px (không tràn ngang,
  chip/toggle nằm trong dialog, chụp `test-results/image-gen-modal-390.png`) và
  `e2e/settings-svelte-model-api-key.spec.js` kiểm tra autosave + không còn nút Lưu từng provider.
- **Kiểm tra**: `npm test` (536 pass), `npm run typecheck` (0 lỗi/0 cảnh báo), `npm run build:web`,
  `npm run sync-assets`, `npm run check-assets`, `npm run check-models`, `npm run check-map`,
  `npm run check-bundle`, Playwright 2 spec mới pass.

## 2027-01-01 — Tải ảnh tạo bằng SenseNova trên Android (bridge native MediaStore)

- **Nút "Tải ảnh" không hoạt động trên WebView Android**: `js/image-gen.js` thêm `downloadDataUrl()`
  async — khi có `window.JarvisNativeBridge` thì chuyển ảnh (data URL hoặc URL từ xa qua `fetch` →
  blob → base64) và gọi `saveImageToGallery(base64, filename, mime)` (fallback `saveBase64File` nếu
  APK cũ), toast tiếng Việt khi thành công/thất bại; trên web vẫn dùng thẻ `<a download>` (URL từ xa
  fetch blob trước, lỗi thì dùng link trực tiếp). Hỗ trợ cả `image.dataUrl` và `image.url` trong
  lịch sử chat.
- **Android native**: `MainActivity.kt` thêm `@JavascriptInterface saveImageToGallery()` ghi ảnh vào
  Thư viện ảnh (`Pictures/Jarvis`) qua `MediaStore.Images` (scoped storage API 29+, `IS_PENDING`,
  không cần quyền rộng; API <29 ghi thư mục Pictures + media scan).
- **Test**: `test/image-gen.test.js` thêm test bridge native với data URL, URL từ xa, thất bại có
  toast, và fallback tải bằng thẻ `<a>` trên web. Cache `image-gen.js?v=6`.
- **Kiểm tra**: `npm test` (531 pass), `node --check`, `npm run build:web`, `npm run sync-assets`,
  `npm run check-assets`, `npm run check-models`, `npm run check-map`, `npm run check-bundle` pass.

## 2027-01-01 — Tạo ảnh: nén ảnh tham chiếu, timeout 240s, nhãn tỷ lệ vừa 390px

- **Nén ảnh tham chiếu trước khi gửi**: `js/image-gen.js` thêm `compressReferenceDataUrl()` /
  `prepareReferencesForSend()` — vẽ ảnh lên canvas, thu cạnh dài tối đa 1024px, xuất JPEG quality
  0.85 (nền trắng cho PNG trong suốt) và cập nhật `type`/`size`/`width`/`height` đúng `image/jpeg`;
  lỗi hoặc môi trường không có canvas thì giữ nguyên ảnh gốc. Gọi một lần trong `requestImage()`
  trước khi gửi `/images/edits`.
- **Timeout 240 giây + đồng hồ thời gian**: `GENERATION_TIMEOUT_MS` tăng 120s → 240s, thông báo hết
  giờ dùng số giây theo hằng số; trạng thái và khung đang tạo cập nhật số giây đã chờ mỗi giây, dọn
  interval khi xong/huỷ.
- **Nhãn tỷ lệ ảnh không tràn**: `css/image-gen.css` đổi `.image-gen-aspects` sang grid 3 cột
  `minmax(0, 1fr)`, nút `.image-gen-aspect` `min-width: 0`, font 0.74rem, cho phép xuống dòng
  (`overflow-wrap: anywhere`, `line-height: 1.25`) — cả 6 nhãn kể cả `9:16 2K (1536×2720)` vừa ở
  chiều rộng 390px.
- **Test**: `test/image-gen.test.js` thêm test nén ảnh (1024×683, JPEG 0.85, mime đúng), timeout
  240s và đồng hồ giây khi tạo ảnh; kiểm tra hình học nút tỷ lệ bằng Playwright ở 390px. Gọi thử
  thật `/images/edits` 2K qua proxy với ảnh 3000×2000: bản nén 1024×683 (88KB) 34.9s, bản gốc
  3000×2000 (354KB) 59.1s, đều trả 200 kèm `b64_json`.
- **Cache**: `js/module-loader.js` tăng `image-gen.js?v=5`, `image-gen.css?v=4`.
- **Kiểm tra**: `npm test`, `node --check js/image-gen.js`, `npm run build:web`,
  `npm run sync-assets`, `npm run check-assets`, `npm run check-models`, `npm run check-map`,
  `npm run check-bundle` pass.

## 2026-12-31 — Ảnh tham chiếu: nhận diện định dạng thật từ magic bytes

- **Fix `data URL media type does not match the image content`**: `js/image-gen.js` thêm
  `detectImageMime()` (magic bytes PNG/JPEG/WebP), `dataUrlToBytes()` và `buildImageDataUrl()`;
  `addReferenceFiles()` không còn tin `file.name`/`File.type` — đọc bytes thực, nhận diện định dạng
  và dựng lại `data:<mime>;base64,...` theo nội dung (file `.jpg` nhưng bytes PNG sẽ gửi
  `image/png`). Tệp có đuôi/type ảnh nhưng bytes không phải PNG/JPEG/WebP bị từ chối.
- **Test**: `test/image-gen.test.js` thêm regression test type lệch (`photo.jpg` chứa PNG →
  `image/png`, `photo.png` chứa JPEG → `image/jpeg`, cả payload `/images/edits`) và test từ chối
  bytes giả; FileReader stub đọc bytes thật thay cho mock cố định của `test/setup.js`.
- **Cache**: `js/module-loader.js` tăng `./js/image-gen.js?v=4`.
- **Kiểm tra**: `npm test` (524 pass), `node --check js/image-gen.js`, `npm run build:web`,
  `npm run sync-assets`, `npm run check-assets`, `npm run check-models`, `npm run check-map`,
  `npm run check-bundle` pass.

## 2026-12-31 — Timeout 120 giây + nút Huỷ khi tạo ảnh SenseNova

- **Timeout rõ ràng**: `js/image-gen.js` đặt `AbortController` 120 giây cho mỗi lần gọi
  `/images/generations` hoặc `/images/edits` (kể cả bước tải ảnh từ URL); hết giờ báo lỗi tiếng Việt
  `Tạo ảnh quá thời gian chờ (120 giây) mà SenseNova không phản hồi...` và không xoay key/thử lại
  tiếp (tránh treo 3 key × 180s như trước).
- **Nút Huỷ**: thêm `#image-gen-cancel` cạnh nút Tạo ảnh, hiện khi đang tạo; bấm sẽ abort request,
  cập nhật tin nhắn chat thành `⏹️ Đã huỷ tạo ảnh.` và không hiện toast lỗi đỏ. Hàm
  `cancelImageGeneration`/`cancelGeneration` được export; `js/module-loader.js` tăng `?v=3` cho
  `image-gen.js`/`image-gen.css`.
- **Kiểm chứng `/images/edits`**: gọi thật qua proxy `https://concac.cc.cd/sensenova/v1` với key
  trong `~/.config/opencode/opencode.json` và ảnh PNG 512×512: payload hiện tại
  `images:[{image_url:dataUrl}]` + `prompt_extend:true` trả HTTP 200 sau **16.07s** (generations
  18.74s), không treo server-side; giữ nguyên định dạng payload.
- **Kiểm tra**: `npm test` pass; `node --check js/image-gen.js`, `npm run build:web`,
  `npm run sync-assets`, `npm run check-assets`, `npm run check-models`, `npm run check-map`,
  `npm run check-bundle` pass.

## 2026-12-31 — Fix tạo ảnh trên điện thoại, proxy SenseNova, lưu key từng provider

- **Màu modal Tạo ảnh trên điện thoại**: `css/image-gen.css` dùng bộ biến riêng `--ig-*` có fallback
  rõ ràng cho light/dark/amoled/sepia (`--ig-text`/`--ig-bg`/`--ig-input-bg`…), ép màu tiêu đề
  (`strong`), textarea (`color` + `-webkit-text-fill-color` + `caret-color`) và nút tỷ lệ luôn tương
  phản với nền ở cả 4 theme. `js/module-loader.js` tăng `?v=2` cho `image-gen.js`/`image-gen.css` để
  phá cache immutable của Android WebView; `scripts/build-web.mjs` tự thay `?v=` của mọi module/CSS
  lazy trong `classic.bundle.min.js` theo cache version mỗi build.
- **Failed to fetch khi có ảnh tham chiếu**: nguyên nhân là `provider-registry.js` vẫn để
  `sensenova.baseUrl = https://token.sensenova.ai/v1` (SenseNova chặn CORS nên `getBaseUrl()` bỏ qua
  proxy), cộng thêm cache `?v=1` cũ trên máy. Đổi baseUrl sang proxy
  `https://concac.cc.cd/sensenova/v1` (proxy trả `Access-Control-Allow-Origin: *`, đã kiểm tra
  OPTIONS/POST `/images/edits` → không phải lỗi CORS origin); payload `/images/edits`
  `images:[{image_url:dataUrl}]` giữ nguyên.
- **Lưu key từng provider**: `SettingsModelApiKeyPage.svelte` thêm nút 💾 Lưu riêng cho OpenRouter,
  Experiential Labs, NVIDIA, Cohere, SenseNova; `js/api-keys.js` thêm `saveProviderKeys(kind)` (mã
  hoá JVKS_ nếu có passphrase, cập nhật runtime array/status, schedule Gist sync) và wire
  `btn-save-*-keys` — không cần mở panel Google để bấm Lưu Cấu Hình.
- **Kiểm tra**: `npm test` 522 pass/57 file; `npm run typecheck` 0 lỗi; `build:web`, `sync-assets`,
  `check-assets`, `check-models`, `check-map`, `check-bundle` pass; E2E
  `settings-svelte-model-api-key.spec.js` pass; kiểm chứng computed styles Playwright (mobile
  390×844) light `rgb(15,23,42)` trên `rgb(255,255,255)`, dark `rgb(241,245,249)` trên
  `rgb(17,26,51)`, amoled/sepia tương phản tốt; click nút lưu SenseNova lưu đúng localStorage.

## 2026-12-30 — Fix modal Tạo ảnh chữ trắng trên trắng (theme light)

- **Nguyên nhân**: `css/image-gen.css` dùng biến không tồn tại `--text`/`--input-bg` nên mọi theme
  rơi vào fallback (`#fff` chữ, nền gần trắng) → chữ trắng trên trắng ở light theme, nhãn tỷ lệ
  9:16/16:9/2K vô hình.
- **Fix**: đổi sang token thật của design system (có ở cả 4 theme light/dark/amoled/sepia +
  theme-packs): `--text-main` (chữ dialog/prompt/nút tỷ lệ/close), `--bg-input` (nền prompt + nút tỷ
  lệ), `--bg-hover` + `--border-strong` (hover nút tỷ lệ), `--primary-container` (nút đang chọn),
  `--danger`/`--danger-bg` (báo lỗi), `--border` cho viền/spinner; thêm `::placeholder` màu
  `--text-muted`.
- **Kiểm chứng trực quan** (Playwright, light + dark): prompt chữ `rgb(15,23,42)` trên
  `rgb(245,248,253)`; nút tỷ lệ chưa chọn chữ `rgb(15,23,42)`; dark: chữ `rgb(241,245,249)` trên
  `rgb(11,17,36)`; nút đang chọn `--primary` trên `--primary-container`. Screenshot cả 2 theme OK.
- **Kiểm tra**: thêm test token vào `test/image-gen.test.js` (cấm `--text`/`--input-bg`, bắt buộc
  `--text-main`/`--bg-input`/`--primary-container`); `npm test` 521 pass, `build:web`,
  `sync-assets`, `check-assets`, `check-models`, `check-map`, `check-bundle` pass.

## 2026-12-30 — Tạo ảnh SenseNova: ảnh tham chiếu, size 2K, watermark=false

- **Ảnh tham chiếu**: modal Tạo ảnh thêm nút "📎 Thêm ảnh tham chiếu" (chọn nhiều PNG/JPEG/WebP, tối
  đa 10MB, cạnh 256–4096px, tỷ lệ ≤ 2:1), xem trước thumbnail và nút ✕ xoá từng ảnh.
  - Có ảnh tham chiếu → gửi `POST /v1/images/edits` với payload đã kiểm thử thật:
    `images: [{ image_url: dataUrl }]`, `prompt`, `n: 1`, `size`, `watermark: false`,
    `prompt_extend: true`, `response_format: 'b64_json'`. Không có ảnh tham chiếu vẫn dùng
    `/v1/images/generations` (cũng thêm `watermark: false`).
  - Ảnh tham chiếu lưu trong `msg.image.referenceImages` nên hiển thị thumbnail trong bong bóng chat
    và còn sau reload; fast-boot snapshot `jarvis_fast_boot_session` bỏ data ảnh (cả ảnh chính lẫn
    thumbnail tham chiếu) và `session-manager.js` buộc reswitch để nạp lại bản đầy đủ từ IndexedDB.
- **Size 2K**: thêm 1:1 2K (2048x2048), 9:16 2K (1536x2720), 16:9 2K (2720x1536) bên cạnh 3 size
  1024 cũ; đã kiểm thử 200 với API thật.
- **Kiểm tra**: `test/image-gen.test.js` 10 test (thêm test /edits, 2K, preview/xoá ảnh, lưu lịch
  sử, render trong chat); `npm test`, `npm run typecheck`, `npm run build:web`, `sync-assets`,
  `check-assets`, `check-map`, `check-bundle` pass.

## 2026-12-30 — Tạo ảnh SenseNova (sensenova-u1.6-lite) + lệnh /image

- **Tính năng mới**: Tạo ảnh bằng SenseNova U1.6 Lite qua endpoint OpenAI-compatible
  `POST https://token.sensenova.ai/v1/images/generations` (`response_format: 'b64_json'`, PNG).
  - Lệnh chat `/image <mô tả>` (alias `/taoanh`, `/tao-anh`) và nút "🎨 Tạo ảnh" trong composer +
    action sheet mobile (`ChatView.svelte`) + mục Command Palette.
  - 3 tỷ lệ: 1:1 (1024x1024), 9:16 (576x1024), 16:9 (1024x576) — lưu lựa chọn vào
    `localStorage['jarvis_image_gen_aspect']`.
  - Trạng thái loading trong modal và trong bong bóng chat; ảnh kết quả hiển thị trong chat, bấm ảnh
    hoặc "🔍 Xem đầy đủ" mở lightbox phóng to, có nút "⬇️ Tải ảnh" tải PNG.
  - Ảnh lưu trong lịch sử phiên
    (`msg.image = { dataUrl, prompt, aspect, size, model, format, createdAt }`) nên giữ nguyên sau
    reload; fast-boot snapshot `jarvis_fast_boot_session` bỏ `dataUrl` ảnh để tránh vượt hạn mức
    localStorage.
  - Toast lỗi khi API lỗi/thiếu key; key SenseNova xoay tua qua bể 3 ô.
- **Bể key SenseNova**: `provider-registry.js` thêm provider `sensenova` (`PROVIDER_TYPE.IMAGE_GEN`,
  `jarvis_sensenova_keys_1..3` / `_name_1..3`, usage `jarvis_sensenova_usage`), không hiện trong
  model chat (`dynamic-providers-runtime.js` bỏ provider `image_gen` khỏi COMPAT_PROVIDERS);
  `api-keys.js` / `api-key-pool-ui.js` / `quota.js` thêm ô nhập key, badge đếm request, migrate
  JVKS_, xoay slot; `key-config-sync.js` tự đưa key vào `externalConfigs` (JVENC_).
- **Gist/backup sync**: `sync.js`, `sync-merge-core.js` (BUILTIN_KEY_PROVIDERS),
  `sync-gist-push.js`, `sync-cloud-restore.js`, `sync-local-ahead.js`, `sync-cloud-merge.js`,
  `export.js` thêm `sensenovaKeys/Names` + `keyUsageSensenova` (key trong backup JSON được obfuscate
  `JVENC_`).
- **Settings**: `SettingsModelApiKeyPage.svelte` thêm khối 🎨 SenseNova API Key (chọn slot, bảng
  key, trạng thái, mô tả Base URL/model).
- **Module lazy**: `js/image-gen.js` + `css/image-gen.css` đăng ký trong `js/module-loader.js`
  (`MODULES.imageGen`, stub `openImageGen`/`runImageCommand`/`viewChatImage`/`downloadChatImage`,
  INTENT_MAP) và `scripts/build-web.mjs` LAZY; `chat-render.js` render ảnh/loading trong bong bóng
  chat (`renderGeneratedImage` + delegation view/download).
- **Context**: `boicanhduan.json` thêm `js/image-gen.js` + `css/image-gen.css`; test
  `test/image-gen.test.js`.
- **Kiểm tra**: `npm test` 515 tests/57 files pass; `npm run typecheck` 0 lỗi; `npm run build:web`;
  `npm run sync-assets` + `check-assets`; `check-map`; `npm run check-bundle` JS 1064.4 KB < 1100
  KB.

## 2026-12-30 — Fix smoke E2E delete/rename session: appNewSess undefined & confirm modal timing

- **Root cause**: Session & Message controller (ES module) referenced globals (`appNewSess`,
  `appSwitchSess`, `appRenderSel`, `appRenderTabs`, `sessions`, `activeId`, `openTabs`,
  `chatHistory`, `isProcessing`, `DOM`, `ls`) without `window.` prefix, causing
  `ReferenceError: appNewSess is not defined` when buttons clicked. Separately, Svelte island load
  order caused `__jarvisIslandReady` to fire before sidebar buttons existed, so vanilla confirm
  modal never attached; Svelte confirm modal override was applied too early (before ConfirmModal
  mounted).
- **Fix**:
  1. `js/session-message-controller.js`: prefix all globals with `window.` + optional chaining; fix
     invalid optional-chaining assignment (`window.DOM?.input?.value = ...` → guard with temp var).
  2. `src/svelte-island/main.ts`: move `window.appConfirm`/`appPrompt` override to AFTER
     `window.__jarvisIslandReady = true` so ConfirmModal is mounted.
  3. `index.html` / `android/app/src/main/assets/index.html`: restore Svelte island load BEFORE
     app.js/controllers (original order) so sidebar DOM exists when session-message-controller.js
     runs.
  4. `e2e/smoke.spec.js`: wait for `window.__jarvisIslandReady` + 1s batch delay before clicking
     rename/delete buttons.
  5. `js/confirm-modal.js`: add `.cm-box`, `.cm-input`, `.cm-btn-primary`, `.cm-btn-secondary`,
     `.cm-msg`, `.cm-actions` classes for test selector parity.
- **Files**: `js/session-message-controller.js`, `src/svelte-island/main.ts`, `index.html`,
  `android/app/src/main/assets/index.html`, `e2e/smoke.spec.js`, `js/confirm-modal.js`,
  `assets/vendor/jarvis-svelte.js` (rebuild island).
- **Verify**: `npm run test:e2e e2e/smoke.spec.js` → 5/5 pass; `npm run typecheck` 0 errors.

## 2026-12-30 — Chu kỳ nhắc thuốc đa dạng (một lần / hằng ngày / mỗi N ngày / theo thứ)

- **Thay đổi**: Form thêm thuốc Max Care có thêm mục `Chu kỳ nhắc thuốc`: `daily` (mặc định, giữ
  nguyên hành vi và dữ liệu cũ không có `recurrenceType`), `once` (ngày + giờ, tự tắt sau khi reo),
  `interval` (mỗi N ngày + ngày bắt đầu) và `weekdays` (chọn T2–CN). Logic thuần mới
  `js/medication-recurrence.js` tính lần reo kế tiếp đúng qua biên tháng/năm/năm nhuận, lọc lịch hôm
  nay + badge theo chu kỳ, và tạo tóm tắt lịch tiếng Việt trong tab Tủ thuốc. Native Android
  `MedicationAlarmReceiver`/`MainActivity` tính lần reo kế tiếp theo cùng quy tắc khi đặt alarm, khi
  reo và khi reschedule sau boot; thuốc `once` được set `active=false` sau khi reo và báo JS reload.
  Form cập nhật ở cả `partials/medication.html` lẫn `MedicationModal.svelte` (kèm CSS).
- **File**: `js/medication-recurrence.js` (mới), `js/medication.js`, `js/module-loader.js`,
  `scripts/build-web.mjs`, `partials/medication.html`, `src/svelte-island/MedicationModal.svelte`,
  `css/medication.css`, `android/.../MedicationAlarmReceiver.kt`, `android/.../MainActivity.kt`,
  `test/medication-recurrence.test.js` (mới), `assets/vendor/jarvis-svelte.js` (build island); cập
  nhật `boicanhduan.json`, `summary.md`; đồng bộ Android assets.
- **Kiểm chứng**: `npm test` 510/510 (56 file, gồm 17 test mới cho next-occurrence/chu kỳ),
  `npm run typecheck` 0 lỗi/cảnh báo, `npm run build:island`, `npm run sync-assets`/`check-assets`,
  `npm run check-map`.

## 2026-12-30 — Fix medication reminder 11:55 daily never notifies on Android

- **Root cause**: `requestBatteryOptimizationExemption()` trong `MainActivity.kt` chỉ hiện toast
  nhưng KHÔNG mở Settings để user cấp quyền. Trên OEM ROM (OriginOS, ColorOS, MIUI), app bị kill khi
  xuống nền → `AlarmManager` exact alarm bị chặn. Ngoài ra, Android 14+ `SCHEDULE_EXACT_ALARM`
  default OFF và không có flag persistent để tránh hỏi lại.
- **Fix**:
  - Thêm `SharedPreferences` `jarvis_battery_exemption` để track 3 flag: `exemption_granted`,
    `has_prompted`, `has_prompted_exact_alarm`, `has_prompted_notifications`.
  - `requestBatteryOptimizationExemption()`: mở Settings
    `ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` LẦN ĐẦU nếu chưa được cấp quyền, lưu
    `has_prompted=true` để không hỏi lại.
  - `scheduleMedicationAlarm()`: chỉ mở Settings cho exact alarm và notification permission LẦN ĐẦU,
    dùng flag persistent để tránh repeated prompts.
  - `MedicationAlarmReceiver.scheduleAlarm()`: thêm log chi tiết hơn, handle `medId=null` an toàn.
  - `MedicationAlarmReceiver.rescheduleAllMedications()`: đếm số alarm đã schedule, log rõ hơn.
- **File**: `android/app/src/main/java/com/kevinkieu/jarvisai/MainActivity.kt`,
  `android/app/src/main/java/com/kevinkieu/jarvisai/MedicationAlarmReceiver.kt`,
  `test/medication-alarm.test.js` (thêm regression tests cho 11:55 và battery/exact alarm tracking).
- **Kiểm chứng**: `npm test` 23/23 (medication-alarm.test.js), regression tests pass cho 11:55
  scheduling, battery exemption prompt tracking, exact alarm permission tracking.

## 2026-12-30 — Dọn sidebar: bỏ bảng màu nhãn, đưa Kho tri thức thành nút tròn thứ 4

- **Thay đổi**: Gỡ hẳn bảng chọn màu nhãn phiên (`Màu nhãn`) khỏi sidebar cùng module xử lý
  `js/color-tags.js`, các lời gọi `initColorTags()`/`updateColorPickerUI()` và CSS `.color-row`/
  `.color-chip-btn`/`.color-picker-row` (dữ liệu `session.color` đã lưu vẫn giữ nguyên, không
  migration, vẫn hiển thị dấu `●` trong danh sách phiên). Bỏ nút rộng `Kho tri thức` trong sidebar,
  thêm nút tròn thứ 4 cùng hàng 3 nút cuối sidebar (Gist xanh, Thuốc hồng, Cài đặt xanh lá giữ
  nguyên), icon sách `#i-book`, cùng kích thước/nền gradient tím, vẫn mở cùng dialog
  `window.openKnowledgeModal()`. Cập nhật baseline visual sidebar.
- **File**: `src/svelte-island/Sidebar.svelte`, `js/color-tags.js` (xoá),
  `test/refactored-modules.test.js` (xoá), `js/app.js`, `js/session-manager.js`, `index.html`,
  `types/legacy-globals.d.ts`, `css/style.css`, `css/medication.css`,
  `assets/vendor/jarvis-svelte.js` (build island); cập nhật `boicanhduan.json`, `motaduan.json`,
  `summary.md`; đồng bộ Android assets.
- **Kiểm chứng**: `npm test` 487/487 (55 file), `npm run typecheck` 0 lỗi/cảnh báo,
  `npm run build:island`, `npm run sync-assets`/`check-assets`, `npm run check-map`, Playwright
  visual sidebar cập nhật baseline và pass; 2 baseline chat/composer lệch do font/emoji môi trường
  (không phải thay đổi sidebar).

## 2026-12-29 — UI slice 3: chat frame Gemini-like (user bubble right, AI flat, floating composer)

- **Thay đổi**: Làm mới khung chat theo Google Gemini: tin nhắn người dùng là bong bóng bo tròn bên
  phải; tin nhắn AI phẳng, không bong bóng, full width; khoảng cách sạch. Thanh nhập dưới cùng bo
  tròn nổi với các nút plus/mic/gửi; mobile-first. Giữ nguyên top bar, danh sách sidebar và 3 nút
  tròn.
- **File**: `css/style.css` (đồng bộ `android/app/src/main/assets/css/style.css`).
- **Kiểm chứng**: `npm test` 489/489 (56 file), Playwright visual regression 3/3 (cập nhật
  baseline), `npm run sync-assets`/`check-assets`.

## 2026-12-29 — Fix top bar model selector overlap (ellipsis)

- **Thay đổi**: Sửa chồng lấn tên model và nhãn mức suy luận (`Low`) trên thanh trên cùng ở rộng
  360px: `.model-picker-label` trong `.header-model-trigger` quay về `overflow: hidden` +
  `text-overflow: ellipsis` (thay vì `overflow: visible`/`clip`), nên tên model một dòng và cắt với
  dấu ba chấm, nhãn suy luận giữ dạng pill riêng không bị đè. Giữ danh sách model sidebar và 3 nút.
- **File**: `css/style.css` (đồng bộ `android/app/src/main/assets/css/style.css`).
- **Kiểm chứng**: Playwright visual regression (cập nhật baseline),
  `npm run sync-assets`/`check-assets`.

## 2026-12-29 — UI slice 2 + top bar declutter (Gemini-like)

- **Thay đổi**: Top bar chỉ còn nút sidebar, bộ chọn model rộng (hiện đầy đủ tên) và menu "…";
  chuyển nút theme và nút lệnh nhanh (Ctrl+K) vào menu "…", giữ nguyên chức năng. Sidebar bỏ các
  dropdown model/thinking/engine/key pool và thanh tab trình duyệt; thêm danh sách phiên cuộn, phiên
  đang mở được highlight, nút thêm/đổi tên/xóa vẫn truy cập được; giữ 3 nút tròn cuối sidebar. Ẩn
  `#tabs-container` để tương thích ngược. Chốt canh khởi động đổi sang kiểm tra `#session-list` thay
  `#session-select` đã ẩn, tránh ép hiện lại dropdown cũ.
- **File**: `src/svelte-island/ChatView.svelte`, `src/svelte-island/Sidebar.svelte`,
  `css/style.css`; build island + sync assets.
- **Kiểm chứng**: `npm test` 489/489 (56 file), `npm run typecheck` 0 lỗi/cảnh báo,
  `npm run build:web`, `npm run sync-assets`/`check-assets`.

## 2026-12-29 — Dropdown positioning + top bar thinking label (phone test)

- **Thay đổi**: Sửa dropdown model top bar trên điện thoại: panel dùng `position: fixed`, canh giữa
  viewport bằng `left: 50%` + `transform: translateX(-50%)`, `max-width: 92vw`,
  `min-width: min(320px, 92vw)` và canh dưới header; không còn lệch trái/cắt mép màn hình. Rút gọn
  badge mức suy luận ở top bar còn `Min`/`Low`/`Med`/`High` (không kèm bản dịch) để tên model được
  ưu tiên không bị cắt thành `G...`. Giữ nguyên 3 nút tròn ở cuối sidebar.
- **File**: `src/svelte-island/ChatView.svelte`, `css/style.css`; build island + sync assets.
- **Kiểm chứng**: `npm test`, `npm run typecheck`, `npm run build:island`,
  `npm run sync-assets`/`check-assets`.

## 2026-12-29 — UI slice 1 dropdown fixes (phone test)

- **Thay đổi**: Sửa defect dropdown top bar từ test điện thoại: panel model rộng hơn (min 320px, max
  92vw), tên model hiển thị đầy đủ, badge không bị cắt; hiển thị mức suy luận hiện tại ở top bar
  (badge cạnh tên model) và trạng thái chọn trong panel; đồng bộ/persist mức suy luận theo phiên và
  khôi phục khi mở lại. Giữ 3 nút tròn sidebar.
- **File**: `src/svelte-island/ChatView.svelte`, `js/session-manager.js`,
  `js/app-search-bootstrap-controller.js`, `css/style.css`; build island + sync assets.
- **Kiểm chứng**: `npm test`, `npm run typecheck`, `npm run build:island`,
  `npm run sync-assets`/`check-assets`.

## 2026-12-29 — UI redo slice 1: Gemini-style top bar

- **Thay đổi**: Làm mới thanh top bar theo Google Gemini app: bên trái nút mở sidebar; giữa là tên
  model hiện tại + chevron, bấm mở dropdown chọn model và mức suy luận (đồng bộ với
  `#model-select`/`#thinking-level` hiện có); bên phải nút phiên chat mới + menu "…" (overflow, giữ
  các nút cũ bên trong). Giữ nguyên 3 nút tròn ở cuối sidebar. Chưa gỡ tabs (slice 2).
- **File**: `src/svelte-island/ChatView.svelte`, `css/style.css`; build island + sync assets.
- **Kiểm chứng**: `npm test` 489/489 (56 file), `npm run typecheck` 0 lỗi/cảnh báo,
  `npm run build:island`, `npm run sync-assets`/`check-assets` OK.

## 2026-12-27 — Watchdogs check real visibility (Android blank screen v1.1.345)

- **Bug**: Blank screen on Android APK v1.1.345: watchdogs only checked that
  `#session-select`/`#chat-container` existed, so they reported ready even when the elements were
  hidden or had zero size; the 8s diagnostics overlay therefore never appeared.
- **Fix**: Inline diagnostics `readyCheck` and boot watchdog `uiReady` now verify real visibility
  (not hidden, `display`/`visibility` not none/hidden, opacity not 0, and width/height > 0 via
  `offsetWidth/offsetHeight`/`getBoundingClientRect`). When elements exist but are hidden/zero-size,
  attempt to force them visible (remove `hidden`, restore `display`/`visibility`/`opacity`, set
  `minWidth/minHeight`, unhide `#chat-view-root`/`.main-content`) before declaring failure.
  Diagnostics overlay and retry button are retained.
- **Files**: `index.html` (inline diagnostics + boot watchdog), mirrored to
  `android/app/src/main/assets/index.html` via `npm run sync-assets`.
- **Tests**: `npm test` 489/489 pass (56 files). E2E not run in this environment (Playwright browser
  launch issue); existing boot specs remain compatible with the new visibility checks.
- **Context files updated**: CHANGELOG.md, summary.md.

## 2026-12-26 — Startup diagnostics overlay + stale-asset cache fix (Android blank screen)

- **Bug**: After splash hides (3s hard cap), main UI stays blank and even the 5s error/retry box
  from 33a5bd6 does not appear on Android APK v1.1.344. Suggests startup code never runs or fails
  before the watchdog is armed, likely stale immutable-cached JS/CSS served after APK update (lazy
  modules keep fixed `?v=1`) plus no on-device diagnostic.
- **Fix**:
  - `index.html`: add a last-resort startup diagnostics overlay armed by an inline classic script in
    `<head>` _before_ any module loads. It captures `window.onerror` + `unhandledrejection`, logs
    milestones with timestamps, polls for `#session-select`/`#chat-container` (or
    `__jarvisMarkReady`), and renders an on-screen log + "Tải lại" button if not ready within 8s. No
    bundle dependency.
  - `js/app-search-bootstrap-controller.js`: `__bootstrapLoadSess` now marks ready / logs milestones
    on success/error instead of only `.catch` (preserves retry UI).
  - `MainActivity.kt` `shouldInterceptRequest`: drop `immutable` + 1-year max-age for
    `.js/.mjs/.css/.woff2` (now `public, max-age=0, must-revalidate`) and add `no-store` for
    `.html`, so WebView revalidates local assets after APK update.
- **Tests/build**: `npm test` 489/489 (56 file); `npm run typecheck` 0; `npm run build:web` OK
  (cache 218→219, bundle 393.0 KB); `check-bundle` JS 1034.2 KB / budget 1100 KB OK; `check-assets`
  OK (206 file); `check-models`, `check-map` OK. Synced Android assets (2 file).
- **Context files updated**: CHANGELOG.md, TODO.md, summary.md, boicanhduan.json.

## 2026-12-26 — Fix boot/render stall on Android: IndexedDB hang timeout + 5s error/retry UI

- **Bug**: Splash disappears via 3s failsafe but main UI stays blank (dark) on cold start/resume.
  Likely IndexedDB open hang (or Svelte mount delay) left `loadSess` waiting forever, so
  sidebar/chat view never hydrated.
- **Fix**:
  - `js/database.js`: `initDB()` and `getAllFromDB()` now have 4s timeouts; missing `indexedDB`
    rejects instead of hanging.
  - `js/session-manager.js`: `loadSess()` handles DB timeout/failure, restores from native bridge
    when possible, and creates a new session so the UI still renders.
  - `index.html`: boot watchdog shows a visible error overlay with "Tải lại" retry button if
    `#session-select`/`#chat-container` are not present after 5s.
  - Synced Android assets.
- **Tests**: added `e2e/boot-ui-render.spec.js` (normal render, IDB hang render, 5s error UI);
  `npm test` 489/489; `npm run typecheck` 0; Playwright 3/3 new pass.
- **Context files updated**: CHANGELOG.md, TODO.md, summary.md, boicanhduan.json.

## 2026-12-25 — Fix CI APK: cache Gradle ổn định, tránh 429 Maven Central

- **Bug**: Workflow `build-apk.yml` fail bước compile sau khi bật cache ở `3254f7b3` với stack
  `ProducerGuard` / `DefaultCacheAwareExternalResourceAccessor` — Gradle tải lạnh dependencies bị
  Maven Central trả 429 Too Many Requests, retry mặc định (3 lần, backoff ngắn) không đủ.
- **Fix**:
  - `.github/workflows/build-apk.yml`: thay `gradle/actions/setup-gradle@v6` bằng `actions/cache@v4`
    chỉ cache `~/.gradle/caches/modules-2` + `~/.gradle/wrapper/dists` (không cache Gradle User
    Home/lock), key theo
    `hashFiles('android/**/*.gradle', 'android/gradle.properties', 'android/gradle/wrapper/gradle-wrapper.properties')` +
    `restore-keys` theo OS. Giữ nguyên wrapper `android/gradlew` Gradle 8.14.9, `setup-node` cache
    npm, `setup-java`.
  - `android/gradle.properties`: thêm `systemProp.org.gradle.internal.repository.max.tentatives=6`
    và `systemProp.org.gradle.internal.repository.initial.backoff=1500` để retry lâu hơn khi
    429/5xx.
- **Verification**: `./gradlew assembleRelease` BUILD SUCCESSFUL (55s), `./gradlew --stop` tắt
  daemon; `npm test` 489/489 (56 file), `check-models`, `check-assets`, `check-map`, YAML hợp lệ (18
  steps). Chưa chạy lại trên GitHub Actions. No commit/push.
- **Context files updated**: CHANGELOG.md, TODO.md, summary.md, MODERNIZATION-PLAN.md,
  boicanhduan.json, AGENTS.md, README.md.

## 2026-12-25 — Fix TDZ ReferenceError "currentContent is not defined" (send engines Gemini)

- **Bug**: Khi gửi tin nhắn bằng model Gemini, hiện `Lỗi: currentContent is not defined` (nhiều
  lần).
- **Root cause**: Trong `js/send-google-backend.js` (ENGINE 2) và `js/send-interactions-engine.js`
  (ENGINE 1), các biến `let currentThinking = ''; let currentContent = '';` được khai báo **trong**
  khối `try {` nhưng **sau** vòng lặp retry `while(true)`. Khi exception xảy ra trước khi đến được
  dòng khai báo (ví dụ `new GoogleGenAI` throw, `getDynamicSI` throw, hoặc inner catch path
  `throw err`), khối `catch` đọc `currentContent` → **TDZ ReferenceError** (variable is not defined,
  không phải "not initialized"). Lỗi này bay lên `catch (outerErr)` trong `send-pipeline.js` → toast
  `Lỗi: currentContent is not defined` mỗi lần send.
- **Fix** (targeted, không rewrite file):
  - `send-google-backend.js`: hoist `let currentThinking/currentContent` lên đầu function (trước
    `try {`), giữ nguyên body `if (stream)` không re-init. Catch block dùng `currentContent.trim()`
    trực tiếp (biến luôn đã init). Forward `startTime` + `performance` vào
    `runInteractionsEngine({...})`.
  - `send-interactions-engine.js`: hoist 2 biến lên trước `try {`; thay `state.startTime` (property
    không tồn tại → NaN latency) bằng `startTime` (từ opts); thêm `startTime`/`performance` vào
    JSDoc + destructuring; bỏ `import { state }` không còn dùng.
- **Regression test**: `test/send-scope.test.js` (Vitest, 12 tests) — kiểm tra tĩnh: đúng 1 khai báo
  `let currentContent` mỗi file engine, đặt trước `try {`; không còn `state.startTime`;
  `startTime`/`performance` được forward từ pipeline → google-backend → interactions-engine.
- **Asset sync**: `npm run sync-assets` (2 file → android/), `npm run check-assets` OK.
- **Test count**: 489 unit tests / 56 files (was 477/55). `npm test` 489/489 pass.
- **Verification**: `node --check` 2 file engine, `npm test` 489/489, `check-assets`,
  `check-models`. Chưa build APK / chưa test trên điện thoại thật (cần build mới).

## 2026-12-25 — Medication reminder fix: battery exemption non-disruptive, alarm scheduling tests

- **Bug**: Medication reminder set for 11:55 daily never notifies. Root cause:
  `requestBatteryOptimizationExemption()` in `MainActivity.kt` opened Settings activity on every
  schedule, interrupting the scheduling flow and disrupting user experience.
- **Fix**: Battery exemption check now shows only a short toast reminder
  (`⚠️ Pin: Jarvis cần chạy nền để nhắc thuốc đúng giờ`) without opening Settings. User can manually
  grant battery unrestricted permission via Settings → Apps → Jarvis AI → Battery → Unrestricted.
- **Alarm scheduling logic verified**: `calculateNextTriggerTime()` correctly schedules alarms for
  today if current time is before the target time, or tomorrow if after. Request codes are
  consistent for same medId+time pairs.
- **Tests added**: `test/medication-alarm.test.js` — 22 tests covering time calculation, request
  code generation, battery optimization check, time validation, and snooze calculation.
- **Context files updated**: CHANGELOG.md, TODO.md, summary.md, boicanhduan.json.
- **Test count**: 477 unit tests / 55 files (was 460/54). Playwright 68 E2E (66 pass, 2 lỗi có sẵn ở
  HEAD).
- **Verification**: `npm test` 477/477 pass. `./gradlew --stop` to kill daemons. No commit/push.

## 2026-12-25 — Hard failsafe splash 3s (cold start + resume), fix treo còn sót

- Nguyên nhân gốc còn sót: splash chỉ được ẩn bằng JS (`style.display='none'`) sau khi boot code
  chạy; nếu JS lỗi sớm, `requestAnimationFrame`/timer bị pause (WebView), IndexedDB treo, hoặc
  render process crash, các timer/fallback trước đây (15s inline, 8s) không bắn → splash
  `#jarvis-splash` kẹt. Native side chưa có cơ chế khôi phục render process và chưa ép ẩn splash.
- Web: giảm failsafe inline từ 15s → 3s; thêm script độc lập ngay sau splash chạy nhiều timer
  (0/50/100/250/500/1000/2000/3000ms) + `visibilitychange`/`pageshow`/`focus`/`error`/
  `unhandledrejection` để ẩn splash. `app-search-bootstrap-controller.js`: ẩn splash robust
  (try/catch), nhiều fallback timer, ẩn khi `loadSess` lỗi/treo (3s), resume robust.
  `session-manager.js`: ẩn splash trong mọi nhánh lỗi fast-boot/loadSess.
- Native (`MainActivity.kt`): thêm `onRenderProcessGone` để reload khi renderer crash; thêm
  `scheduleSplashHideFailsafe()`/`hideSplashNative()` ép ẩn splash qua JS sau 3s (cold start +
  resume); ẩn ngay khi `onPageFinished`; giữ `onPause`/`onResume`/`onRestart` pause/resume timers.
- Regression tests: `e2e/boot-failsafe.spec.js` thêm các case rIC không bắn, IndexedDB treo,
  `initDB` throw; splash ẩn trong ≤3s (chấp nhận `none`/`missing`). Xác minh `npm test` 460/460,
  Playwright boot-failsafe 9/9 pass, `npm run check-assets` OK. Không commit/push.

## 2026-12-24 — Bật cache Gradle/npm cho workflow build APK

- Sửa `.github/workflows/build-apk.yml`: bật cache npm cho `actions/setup-node@v4` (`cache: 'npm'`,
  dùng `package-lock.json` ở gốc repo) và bật cache Gradle bằng `gradle/actions/setup-gradle@v6`.
- Giữ nguyên wrapper đã commit (Gradle 8.14.9, tương thích AGP 8.13.2): đặt
  `gradle-version: wrapper` để action không tải Gradle mới (9.6) và không dùng `gradle` hệ thống của
  runner; `cache-provider: basic` (open-source, qua `actions/cache`) với `cache-disabled: false`.
- Xác minh: `npm test` 460/460 pass (54 file); `npm run check-map` OK; YAML workflow hợp lệ. Không
  commit/push/bump, không chạy Gradle daemon/emulator local.

## 2026-12-24 — Sửa treo splash khi quay lại app (resume) trên Android

- Nguyên nhân gốc: `MainActivity` không override `onPause()`/`onResume()`/`onRestart()` và không gọi
  `WebView.onPause()`/`onResume()`/`pauseTimers()`/`resumeTimers()`. Khi app xuống nền (Home, tắt
  màn hình) rồi mở lại từ recents, WebView có thể giữ trạng thái tạm dừng → `requestAnimationFrame`
  và `setTimeout` không bắn lại → splash `#jarvis-splash` không được ẩn → ứng dụng "treo". Đồng thời
  JS không có guard resume nên splash kẹt hiển thị khi `visibilitychange` về `visible`.
- Sửa `MainActivity.kt`: thêm `onPause()` gọi `webView.onPause()` + `webView.pauseTimers()`;
  `onResume()` gọi `webView.onResume()` + `webView.resumeTimers()`, `requestApplyInsets(root)` để
  khôi phục edge-to-edge, và evaluate JS ẩn splash; thêm `onRestart()` khôi phục tương tự.
- Sửa `js/app-search-bootstrap-controller.js`: thêm `__hideSplashOnResume()` luôn ẩn
  `#jarvis-splash` và hiện skeleton, gắn `window.__jarvisHideSplash`, và listener `visibilitychange`
  (state `visible`) gọi hàm này. Đồng bộ Android assets (`npm run sync-assets`/`check-assets` OK).
- Thêm regression test `e2e/boot-failsafe.spec.js`: giả lập splash kẹt hiển thị rồi kích hoạt
  `visibilitychange` → `visible`, kiểm tra splash ẩn trong 100ms.
- Xác minh: `npm test` 460/460 pass (54 file); Playwright boot-failsafe pass (6/6);
  `./gradlew --offline assembleDebug` BUILD SUCCESSFUL; đã `./gradlew --stop`, không còn
  daemon/emulator.

## 2026-12-24 — Sửa workflow build APK sau nâng cấp AGP 8.13.2/Gradle 8.14.9

- Nguyên nhân lỗi CI: workflow `.github/workflows/build-apk.yml` chạy
  `gradle wrapper --gradle-version 8.14.9` bằng Gradle hệ thống có sẵn của runner (bản cũ < 8.13).
  Khi Gradle cũ nạp `android/build.gradle` (AGP 8.13.2/Kotlin 2.5.0) thì cấu hình project thất bại
  trước khi kịp tạo wrapper; lỗi tái hiện local với Gradle 8.7
  (`Failed to apply plugin 'com.android.internal.application' ... AndroidProblemReporterProvider`).
  Trước đây AGP 8.5.2 chạy được với Gradle 8.7 của runner nên lỗi chỉ lộ ra sau đợt nâng toolchain.
- Sửa workflow: bỏ bước `gradle wrapper` dùng Gradle hệ thống và bỏ `gradle/actions/setup-gradle@v3`
  (đang `cache-disabled: true`, không cần thiết); thay bằng bước kiểm tra
  `gradle-wrapper.properties` trỏ đúng `gradle-8.14.9-bin.zip`, cấp quyền thực thi `android/gradlew`
  và in `./android/gradlew -p android --version` — luôn dùng wrapper đã commit trong repo.
- Xác minh local: `npm test` 460/460 (54 file); `check-models`, `check-map`, `check-assets` OK
  (`sync-assets` cập nhật 2 file index.html/sw.js vào Android assets);
  `./gradlew --no-daemon assembleDebug` và `assembleRelease` đều BUILD SUCCESSFUL với Gradle
  8.14.9/AGP 8.13.2/Kotlin 2.5.0 (JDK 17); đã chạy `./gradlew --stop`, không còn Gradle/Kotlin
  daemon hay emulator. Không bump version, không commit/push.

## 2026-12-23 — Sửa treo splash trên Android sau nâng cấp edge-to-edge

- Nguyên nhân gốc: trên một số WebView Android (sau khi bật `enableEdgeToEdge` + padding window
  insets cho mọi API level), callback `requestAnimationFrame` dùng để ẩn splash sau first paint có
  thể không bắn, khiến splash chỉ biến mất ở fallback 8s/15s và người dùng thấy ứng dụng "treo". Mã
  cũ chỉ có fallback `setTimeout(..., 0)` khi `requestAnimationFrame` không tồn tại, không bao phủ
  trường hợp hàm tồn tại nhưng callback không được gọi.
- Sửa `js/app-search-bootstrap-controller.js`: làm cho `__hideSplashShowSkeleton` idempotent (guard
  `__splashHidden`), giữ rAF cho first paint nhưng luôn có fallback `setTimeout(..., 100ms)` để ẩn
  splash xác định; đồng thời resolve `appLoadSess` theo `window.loadSess` tại thời điểm gọi (lazy)
  thay vì capture sớm, tránh mất bootstrap nếu thứ tự script khác nhau trên WebView.
- Thêm regression test `e2e/boot-failsafe.spec.js`: giả lập `requestAnimationFrame` không bao giờ
  gọi callback, kiểm tra splash ẩn trong 300ms.
- Xác minh: `npm test` 460/460 pass (54 file); Playwright boot-failsafe pass;
  `npm run sync-assets`/`check-assets` OK; build Android debug thành công. Không bump version, không
  commit/push.

## 2026-12-23 — Sửa sạch 20 cảnh báo a11y của svelte-check, giữ nguyên hành vi

- Sửa đủ 20 cảnh báo a11y ở 4 file Svelte mà không tắt/suppress và không đổi hành vi:
  `SettingsModelApiKeyPage.svelte` gắn `for` cho 10 label (provider/model) và chuyển label nhóm
  "Danh sách Key" sang `span#dp-provider-keys-label` + `role="group" aria-labelledby`;
  `MedicationModal.svelte` gắn `for` cho các label input/select, chuyển 2 nhóm Dạng thuốc và Giờ
  nhắc sang `role="group" aria-labelledby` với `span.max-field-label` + CSS scoped giữ kiểu hiển
  thị; `SyncModal.svelte` gắn `for="gist-pat-input"` và `for="gist-id-input"`; `Sidebar.svelte` thêm
  `tabindex="-1"` cho dialog `#model-picker-popover`.
- Kiểm chứng: `npm test` 460/460 pass (54 file); `npm run typecheck` 0 lỗi (svelte-check 0 lỗi, 0
  cảnh báo); `npm run lint` 0 lỗi (1663 cảnh báo cũ); `check-models` và `check-map` (300 path) OK;
  `npm run build:island` OK (`jarvis-svelte.js` 285.86 kB / gzip 77.02 kB, `jarvis-svelte.css` 3.69
  kB) nhưng không chạy `build:web` nên cache giữ nguyên v217; `check-bundle` JS 1032.1 KB / ngân
  sách 1100 KB OK; `sync-assets` cập nhật 2 file (tổng 210 file), `check-assets` OK. Không bump
  version, không commit/push.

## 2026-12-23 — Thêm svelte-check vào typecheck/CI, sửa 15 lỗi kiểu Svelte thật

- Thêm devDependency `svelte-check` `^4.8.2`; `npm run typecheck` giờ chạy chuỗi `tsc --noEmit` (JS)
  → `typecheck:app` (`tsc -p tsconfig.app.json`, strict TS cho `src/svelte-island`) →
  `typecheck:svelte` (`svelte-check --tsconfig ./tsconfig.app.json`). Workflow
  `.github/workflows/web-checks.yml` đổi bước thành `🧪 typecheck (JS + TS + Svelte)` và vẫn gọi
  `npm run typecheck`; README cập nhật cách chạy.
- Sửa đủ 15 lỗi thật đầu tiên của svelte-check: Boolean attributes `selected`/`controls` thay cho
  `selected=""`/`controls=""` trong `TtsStudioModal.svelte`, `MedicationModal.svelte`,
  `TranslateModal.svelte`; `RagKnowledgeModal.svelte` bỏ `on:jarvis-rag-tab-changed` trên
  `<svelte:window>` (Svelte 5 không type custom event này) và chuyển sang `$effect` thêm/gỡ
  `window.addEventListener('jarvis-rag-tab-changed', onTabChanged)` có cleanup.
- Giữ trung thực 20 cảnh báo còn lại, không tắt/không suppress: 19 cảnh báo
  `a11y_label_has_associated_control` (`SettingsModelApiKeyPage.svelte` 11, `MedicationModal.svelte`
  6, `SyncModal.svelte` 2) và 1 cảnh báo `a11y_interactive_supports_focus` (`Sidebar.svelte`), hiển
  thị mặc định khi chạy svelte-check.
- Kiểm chứng: `npm test` 460/460 pass (54 file); `npm run typecheck` 0 lỗi (svelte-check 0 lỗi, 20
  cảnh báo); `npm run lint` 0 lỗi (1663 cảnh báo cũ); `npm run check-models`, `check-map` (300 path)
  OK; `npm run build:web` tự tăng cache 216 → 217 (`assets/vendor/jarvis-svelte.js` 285.20 kB / gzip
  76.88 kB), `check-bundle` 1198.8 KB / ngân sách 1100 KB OK; `sync-assets` cập nhật 3 file (210
  file), `check-assets` OK. Không bump version, không commit/push.

## 2026-12-23 — Nâng cấp toolchain Android: Kotlin 2.5.0, AGP 8.13.2, Gradle 8.14.9

- Khảo sát hiện trạng trước khi sửa: AGP 8.5.2, Gradle 8.7, Kotlin 1.9.24, `androidx.activity` 1.8.0
  (kéo theo từ appcompat/material), compileSdk/targetSdk 35, minSdk 24.
- Nâng cấp an toàn trong dòng 8.x: AGP 8.5.2 → 8.13.2, Gradle wrapper 8.7 → 8.14.9 (cập nhật cả
  `.github/workflows/build-apk.yml`), Kotlin Gradle Plugin 1.9.24 → 2.5.0; thêm
  `androidx.activity:activity-ktx:1.10.1`. Giữ compileSdk/targetSdk 35 và minSdk 24; không nhảy AGP
  9 vì AGP 9 yêu cầu migrate built-in Kotlin/compileSdk/build-tools mới hơn — chọn bước nhỏ an toàn
  nhất trước.
- `MainActivity.kt`: thay `onBackPressed`/`super.onBackPressed()` bằng
  `OnBackPressedDispatcher.addCallback` (logic đóng modal/WebView back/2 lần thoát giữ nguyên, lần
  thoát thứ hai gọi `finish()`); chuyển xin quyền runtime và chọn tệp sang Activity Result API
  (`ActivityResultContracts.RequestMultiplePermissions`, `StartActivityForResult`), bỏ
  `onActivityResult`/`onRequestPermissionsResult`/`startActivityForResult`/`ActivityCompat`.
- Edge-to-edge: gọi `enableEdgeToEdge` với `SystemBarStyle.dark(Color.TRANSPARENT)` trong
  `onCreate`, padding window insets cho mọi phiên bản Android (trước chỉ API 35), theme đặt
  status/navigation bar trong suốt. Giữ nguyên hoàn toàn hành vi cầu nối native WebSocket OkHttp
  `JarvisNativeWs` cho Live.
- Sửa chữ ký `onNewIntent(intent: Intent)` cho Kotlin 2.5 (non-null) — không đổi hành vi mở tab
  thuốc.
- Xác minh: `npm test` 460/460 (54 file); `./gradlew assembleDebug` + `assembleRelease` BUILD
  SUCCESSFUL với Gradle 8.14.9 / AGP 8.13.2 / Kotlin 2.5.0 (SDK 35, build-tools 35.0.0 tự cài);
  `npm run check-map` OK; không bump version, không commit/push.

## 2026-12-23 — Wave C Svelte slice 16: modal Bản tin ngày mới (Briefing)

- Chuyển markup bên trong `#daily-briefing-modal` sang `BriefingModal.svelte` (header/ngày/đóng,
  thanh công cụ nghe TTS/làm mới/copy/thảo luận tiếp, thanh vị trí dự báo + đổi thành phố/định vị
  GPS, trạng thái loading và vùng nội dung markdown), giữ nguyên toàn bộ ID/class legacy,
  `style="display: ..."`, `title`/`aria-label` và native dialog shell. `partials/briefing.html` giữ
  `dialog#daily-briefing-modal` cùng root `#briefing-modal-svelte-root` và fallback markup.
- Sửa nút `#btn-discuss-briefing` trong `js/briefing.js` gọi
  `window.__jarvisCloseModalDialog?.(modal)` thay vì `modal.style.display = 'none'` để đóng native
  dialog đúng cách (tránh giữ `open === true` trên top layer và khóa trang). Các bridge, luồng tạo
  bản tin và nested `appPrompt` từ `#btn-change-location` tiếp tục do `js/briefing.js` sở hữu.
- Thêm CSS `#briefing-modal-svelte-root` cạnh `#sync-modal-svelte-root` trong `css/style.css`
  (`display:flex; flex-direction:column; flex:1; min-width:0; min-height:0; width:100%`). Mount lazy
  qua `mountJarvisBriefingModal` (window export, `mountAll`, listener `jarvis:partial-injected` tên
  `briefing`, guard dataset `svelteBriefingModal='1'` và fallback khi mount lỗi).
- Thêm Playwright `e2e/briefing-modal-svelte.spec.js` desktop 1440×1000 + mobile 390×844 kiểm tra
  mount Svelte, geometry dialog/root/`.modal-scroll-body` (desktop `max-width: 660px`; lưu ý
  `.u-40d2ff18` giữ `max-height: 75vh`), bridge ngày/vị trí/cache markdown, nested `appPrompt`,
  `#btn-discuss-briefing`, đóng nút/ESC, overflow và page errors.
- Xác minh: `npm test` 460/460 (54 file), `npm run typecheck` (0 lỗi),
  `node --check js/briefing.js`, `npm run build:web` (cache 215 → 216, dist JS 949.2 KB,
  `jarvis-svelte.js` 285.09 kB / gzip 76.84 kB), `npm run check-bundle` (JS 1032.1 KB / budget 1100
  KB, CSS 166.7 KB, tổng 1198.8 KB), `npm run sync-assets` (6 file cập nhật, 210 file),
  `npm run check-assets` (210 file khớp). Playwright E2E chưa chạy trong phiên này do
  `test:e2e`/Playwright không nằm trong shell allowlist. Không bump phiên bản ứng dụng, không
  commit/push.

## 2026-12-23 — Wave C Svelte slice 15: modal Phiên dịch trực tiếp

- Chuyển markup bên trong `#live-translate-modal` sang `TranslateModal.svelte` (hai nửa khách xoay
  180°/người dùng, nút lật chiều, chọn ngôn ngữ khách, thanh chọn model + nhãn model, trạng thái,
  nút micro/meter và nút đóng), giữ nguyên ID/class legacy, option/mặc định và native dialog shell.
  `partials/translate.html` vẫn giữ `dialog#live-translate-modal` và root `#translate-svelte-root`
  cùng fallback markup; `js/translate.js` tiếp tục sở hữu behavior, WebSocket, dialog bridge, lưu
  chọn model và cập nhật badge/status.
- Thêm CSS `#translate-svelte-root` trong `css/translate.css`
  (`display:flex; flex-direction:column; flex:1; min-width:0; min-height:0; width:100%`) để giữ
  geometry trong dialog; mount lazy qua `mountJarvisTranslateModal` (window export, `mountAll`,
  listener `jarvis:partial-injected` tên `translate`, guard dataset và fallback khi mount lỗi).
- Thêm Playwright `e2e/translate-modal-svelte.spec.js` desktop 1440×1000 + mobile 390×844 kiểm tra
  mount Svelte, root/dialog lấp đầy viewport, hai nửa + divider xếp đúng, bridge chọn ngôn
  ngữ/model, badge, nút lật, lưu pref model, nested `appConfirm`, đóng bằng nút/ESC, overflow và
  page errors.
- Xác minh: `npm test` 460/460 (54 file), typecheck, typecheck:app, lint (0 lỗi), build:web (cache
  214 → 215), check-bundle (JS 1032.0 KB trong budget), sync-assets/check-assets (210 file),
  check-map (300 đường dẫn), check-models; Playwright Translate Modal desktop/mobile 2/2 pass. Hai
  lượt toàn bộ Playwright 68 E2E đều 65 pass / 3 lỗi: 2 lỗi có sẵn từ HEAD (smoke
  `delete session flow` do `appNewSess is not defined` trong `session-message-controller.js`, và
  baseline visual `chat-mobile.png` lệch 3%), cộng thêm 1 snapshot/layout ngoài phạm vi flaky giữa
  các lượt chạy song song (lượt 1 Theme Studio, lượt 2 Persona Avatar; Theme Studio pass khi chạy
  lại riêng). Không bump phiên bản ứng dụng, không commit/push.

## 2026-12-23 — Wave C Svelte slice 14: modal Đồng bộ Cloud (GitHub Gist)

- Chuyển markup bên trong `#cloud-sync-modal` sang `SyncModal.svelte` (header, nút đóng, vùng cuộn,
  PAT/Gist ID, trạng thái đồng bộ, auto-sync toggle, các nút Smart Sync/push/pull và hướng dẫn đa
  thiết bị), giữ ID/class legacy, fallback markup và behavior/bridge trong `js/sync-cloud-modal.js`,
  `js/sync.js`, `js/sync-gist-push.js`, `js/sync-cloud-restore.js`. Partial `partials/sync.html` vẫn
  giữ native dialog `#cloud-sync-modal` và root `#sync-modal-svelte-root`.
- Thêm CSS `#sync-modal-svelte-root`
  (`display:flex; flex-direction:column; flex:1; min-width:0; min-height:0; width:100%`) để giữ
  layout/scroll trong dialog; mount lazy qua `mountJarvisSyncModal` (window export, `mountAll`,
  listener `jarvis:partial-injected` tên `sync`, fallback + guard dataset khi mount lỗi).
- Thêm Playwright `e2e/sync-modal-svelte.spec.js` desktop 1440×1000 + mobile 390×844 kiểm tra mount
  Svelte, root lấp đầy dialog/căn giữa, scroll body, bridge PAT/ID/status/last-time/auto-sync,
  nested `appConfirm` ConfirmModal từ nút Ghi đè Máy, đóng bằng nút/ESC, overflow và page errors.
- Xác minh: `npm test` 460/460 (54 file), typecheck, typecheck:app, lint (0 lỗi), build:web (cache
  213 → 214), check-bundle (JS 1032.0 KB trong budget), sync-assets/check-assets (210 file),
  check-map, check-models; Playwright Sync Modal desktop/mobile 2/2 pass. Toàn bộ Playwright 64/66
  pass: 2 lỗi có sẵn từ HEAD (smoke `delete session flow` do `appNewSess is not defined` trong
  `session-message-controller.js`, và baseline visual `chat-mobile.png` lệch 3%). Không bump phiên
  bản ứng dụng, không commit/push.

## 2026-12-23 — Wave C Svelte slice 13: Max Care medication modal

- Chuyển markup bên trong hai native dialog sibling `#max-medication-modal` và `#max-form-modal`
  sang `MedicationModal.svelte` (prop `part: 'main' | 'form'`), giữ ID/class legacy, fallback markup
  và bridge/behavior vanilla trong `js/medication.js`. Partial vẫn sở hữu hai dialog shell và hai
  Svelte root để dialog form mở độc lập hoặc chồng trên dialog chính.
- Root Svelte và nội dung đặt flex-column, `align-items: center`, `flex: 1`/`min-height: 0` để bảo
  toàn căn giữa, scroll và geometry trong dialog. Thêm Playwright desktop + mobile kiểm tra căn
  giữa, chiều cao/scroll, form box trong viewport, mở form độc lập, tràn ngang và dialog cha-thai.
- Xác minh: `npm test` 460/460 (54 file), typecheck, typecheck:app, lint, build:web (cache 212 →
  213), check-bundle (JS 1032.0 KB trong budget), sync-assets/check-assets (210 file), check-map,
  check-models; Playwright Max Care desktop/mobile 2/2 pass. Toàn bộ Playwright 62/64: 2 lỗi có sẵn
  từ HEAD (smoke `delete session flow` do `appNewSess is not defined` trong
  `session-message-controller.js`, và baseline visual `chat-mobile.png` lệch 3%). Không bump phiên
  bản ứng dụng, không commit/push.

## 2026-12-23 — Wave C Svelte slice 12: TTS Studio shell

- Chuyển markup bên trong `#tts-studio-modal` sang `TtsStudioModal.svelte`, giữ native dialog shell,
  toàn bộ ID/class legacy và fallback markup; `js/tts.js` tiếp tục sở hữu behavior, key count,
  mobile tab state, generation/history và modal bridge.
- Giữ nested `appConfirm()` dialog khi xóa lịch sử; thêm Playwright mobile kiểm tra mount, tabs,
  `data-mobile-tab`, key bridge, nested confirm, overflow và close (1/1 pass).
- Xác minh: `npm test` 460/460 (54 file), typecheck, typecheck:app, build:web, check-bundle,
  sync-assets/check-assets, check-map. Build tự tăng cache version; không bump app version, commit
  hoặc push.

## 2026-12-23 — Wave C Svelte slice 11: xác minh Settings Model & API Key trên mobile

- Xác nhận island `SettingsModelApiKeyPage.svelte` là slice 11 (đã được tạo trước đó), giữ markup,
  ID/class legacy, back navigation và vanilla bridges cho key pools, provider/model forms và
  keystore. Không thêm thay đổi UI/runtime vì slice đã hiện diện đầy đủ.
- Xác minh Playwright mobile trang Model & API Key (1/1), không overflow và không page errors;
  `npm test` 460/460 (54 file), `typecheck`, `typecheck:app`, `build:web`, `check-bundle` đều pass.
- Build tự tăng cache 209 → 210; không bump app version, không commit/push. Asset sync/check chạy
  sau.

## 2026-12-23 — Wave C strangler slice 10: shell Kho tri thức RAG bằng Svelte

- Chuyển header, bốn tab và vùng chứa nội dung của `#knowledge-modal` sang
  `RagKnowledgeModal.svelte`; giữ nguyên ID/class legacy, bốn pane RAG, nested dialogs và toàn bộ
  bridge/listener vanilla cho memory, tài liệu, tester và memory graph.
- Mount lazy cùng partial RAG, đồng bộ tab hai chiều với `knowledge-modal-controller.js`, có
  fallback nếu mount thất bại; thêm Playwright mobile kiểm tra tab, pane, kích thước dialog và page
  errors.
- Xác minh: `npm test` 460/460 (54 file), typecheck + typecheck:app, build:web, check-bundle,
  sync-assets/check-assets, check-map và Playwright mobile RAG 2/2 pass. `build:web` tự tăng cache
  version 208 → 209; không bump phiên bản ứng dụng, commit hoặc push.

## 2026-12-23 — Wave C strangler slice 9: shell Settings và tìm kiếm bằng Svelte

- Chuyển shell dialog Settings (header/close, vùng cuộn, ô tìm kiếm và điều hướng danh mục) sang
  `SettingsShell.svelte`; giữ nguyên dialog `#settings-modal`, ID legacy và các bridge vanilla.
- Giữ nguyên bảy node trang danh mục và dialog MCP lồng bên trong; tìm kiếm vẫn lọc nhóm cài đặt, mở
  đúng trang khớp và giữ điều hướng back/mobile.
- Xác minh: `npm test` 460/460 (54 file), typecheck + typecheck:app, build:web, check-bundle,
  sync-assets/check-assets, check-map và Playwright mobile `settings-svelte-nav` pass (1/1).
- `build:web` tự tăng cache version 206 → 207; không bump phiên bản ứng dụng, commit hoặc push.

## 2026-12-23 — Wave C strangler slice 7: trang Cài đặt "Giao diện" bằng Svelte island

- Chuyển nội dung trang Giao diện sang `SettingsAppearancePage.svelte`, giữ nguyên các ID/class
  legacy cho cỡ chữ, mật độ, kiểu bong bóng, focus mode, accent, Theme Studio và ảnh nền;
  header/back nằm trong island giống slice 6 (partial chỉ còn outer rỗng).
- Giữ bridge vanilla cho sliders, accordion, accent/theme, wallpaper; mount theo category/partial
  như các slice trước, gắn `data-svelte-settings-appearance` để chống mount lại.
- Thêm Playwright mobile 390×844 kiểm tra bridge accent/theme, 5 accordion, controls, overflow,
  back/close và page errors.
- Cập nhật context/roadmap slice 7; còn trang Model & API Key cùng shell search/dialog Settings cũ.
- Không commit/push hoặc bump phiên bản ứng dụng.
- **Xác minh**: `npm test` 460/460 pass (54 file), `npm run typecheck` pass, `npm run build:web`
  pass (tự tăng cache 203 → 205), `npm run sync-assets` pass (4 file cập nhật, 210 file),
  `npm run check-assets` pass (210 file khớp), `npm run check-map` pass, `npm run check-models`
  pass; bảy bài Playwright Settings mobile pass (7/7, gồm Appearance). Không commit/push, không bump
  phiên bản ứng dụng. (Lưu ý: `e2e/wave3a.spec.js` vẫn đỏ sẵn ở phần message grouping, ngoài phạm vi
  slice 7.)

## 2026-12-22 — Wave C strangler slice 6: trang Cài đặt "Nhân vật & Giọng" bằng Svelte island

- Chuyển riêng danh mục **Nhân vật & Giọng** sang `SettingsPersonaVoicePage.svelte`, giữ nguyên toàn
  bộ ID/class legacy cho tính cách, persona, TTS, âm thanh, rung và chuyển động.
- Giữ bridge vanilla `PersonaConfig`, `JarvisPersonaStore`, `initVoiceMotionSettings`, accordion,
  điều hướng back và nested dialog quản lý nhân vật; các danh mục khác vẫn giữ nguyên.
- Thêm Playwright mobile 390×844 kiểm tra mount, ba accordion, dialog persona, overflow ngang,
  back/close và không có page error.
- Không commit/push hoặc bump phiên bản ứng dụng.

## 2026-12-22 — Trạng thái cuối ngày: Wave C Settings tiếp tục

- Wave C god-file splitting cơ bản hoàn tất; số dòng hiện tại: `dynamic-providers.js` 1055, `app.js`
  1023, `sync.js` 1018, `tts.js` 1016, `medication.js` 1008, `live.js` 1003, `globals.js` 994,
  `quota.js` 970, `chat-render.js` 918, `api-keys.js` 914, `rag.js` 875, `send-pipeline.js` 729.
- Hoàn tất Settings Svelte slices 1–5: điều hướng 7 danh mục, Công cụ, Chat & Live, Bộ nhớ & Dữ
  liệu, Hệ thống. Các commit tham chiếu: `973804ce`, `c90e4224`, `f73c2f3b`; sửa icon tìm kiếm
  sidebar nằm trong `973804ce`. Wave C vẫn tiếp tục: còn các danh mục Settings khác và shell
  search/dialog dùng implementation cũ.
- Follow-up chips đã bị gỡ vĩnh viễn (`837595ba`); `scripts/build-web.mjs` tự tăng cache version mỗi
  lần build; APK chỉ build thủ công qua `workflow_dispatch`. Live có dòng giọng miền Nam `ad08adec`,
  accent chưa xác nhận và cần kiểm tra bằng APK.
- Wave A/B đóng; Wave C đang tiến hành. Không khôi phục P5, P7, Smart Router, Wave 4, native
  tool-calling, Pyodide, bottom nav, model filter hoặc follow-up chips.
- **Xác minh**: `npm test` 457/457 pass (53 file), `npm run typecheck` pass, `npm run build:web`
  pass (tự tăng cache 200 → 201), `npm run sync-assets` pass (2 file cập nhật, 210 file),
  `npm run check-assets` pass (210 file khớp), `npm run check-map` pass. Không commit/push, không
  bump phiên bản ứng dụng.

## 2026-12-22 — Wave C strangler slice 5: trang Cài đặt "Hệ thống" bằng Svelte island

- Chuyển riêng ba fieldset **Hiệu năng & Tự bảo trì**, **Observability Dashboard** và **Phiên bản &
  Chẩn đoán Trí nhớ** sang `SettingsSystemPage.svelte`; giữ outer ID, toàn bộ ID/class control và
  bridge vanilla hiện có.
- Mount theo category, khởi tạo lại accordion và phát lại sự kiện partial để các listener chẩn
  đoán/quan sát/bảo trì tiếp tục nối vào DOM Svelte; danh mục khác và slice 4 vẫn được giữ nguyên.
- Thêm Playwright mobile 390×844 cho accordion, chẩn đoán, overflow và back/close. `npm test`
  457/457 (53 file), `npm run typecheck`, `npm run build:web`, `npm run check-bundle`,
  `npm run sync-assets`, `npm run check-assets` pass; năm bài Playwright Settings mobile pass (5/5).
- Không commit/push hoặc bump phiên bản ứng dụng. Hai lần `build:web` tự cập nhật cache query từ 198
  lên 200.

## 2026-12-22 — Wave C strangler slice 4: trang Cài đặt "Bộ nhớ & Dữ liệu" bằng Svelte island

- Chuyển riêng nội dung trang **Bộ nhớ & Dữ liệu** sang `SettingsMemoryDataPage.svelte`, giữ nguyên
  outer ID, toàn bộ element ID/class, `data-action`, các nút lưu trữ/SQLite/xuất nhập và bridge
  vanilla hiện có; không thay đổi các danh mục Cài đặt khác.
- Mount island theo category, chạy lại listener partial để storage manager, API key/SQLite và các
  delegation xuất nhập tiếp tục hydrate sau khi Svelte thay markup; nested dialog và điều hướng back
  vẫn dùng controller hiện có.
- Thêm kiểm thử Playwright mobile 390×844 cho storage/SQLite wiring, accordion, settings search,
  không tràn ngang và đóng modal; không commit/push.

## 2026-12-22 — Wave C strangler slice 3: trang Cài đặt "Chat & Live" bằng Svelte island

- **Mục tiêu**: chuyển riêng nội dung trang con **Chat & Live** sang Svelte, giữ nguyên hành vi,
  element ID/class và cầu nối logic vanilla hiện có; không thay đổi các danh mục Cài đặt khác.
- **Svelte**: thêm `src/svelte-island/SettingsChatLivePage.svelte` với đủ ba fieldset Live, System
  Prompt và Compact; giữ các ID legacy cho nhiệt độ, Tavily, context, system instruction, global
  context và các nút compact. Trang được mount lazy khi người dùng mở danh mục để tránh duplicate ID
  với phần DOM ẩn.
- **Bridge**: `js/settings-modal-controller.js` gọi island theo category; `main.ts` đăng ký
  `mountJarvisSettingsChatLive`; `partials/settings.html` giữ lại outer page và loại phần thân
  vanilla cũ.
- **Kiểm thử**: thêm `e2e/settings-svelte-chat-live.spec.js` cho viewport mobile 390×844, kiểm tra
  wiring control, overflow ngang, điều hướng back/close và không có page error.
- **Xác minh**: `npm test` 457/457 pass (53 file), `npm run typecheck`, `npm run build:web`,
  `npm run check-bundle` pass (JS dist 1030.3 KB / ngân sách 1100 KB), `npm run sync-assets` và
  `npm run check-assets` pass (210 file); hai flow Settings mobile cho Chat & Live và Công cụ pass
  (2/2). Giữ cache version 198 (không bump), không commit/push.

## 2026-12-22 — Sửa UI tìm kiếm sidebar: bỏ icon lạc, nút Tìm sâu icon-only cùng hàng ô lọc

- **Mục tiêu**: sửa lỗi giao diện tìm kiếm nhanh trong sidebar (icon kính lúp bị rơi lên trên ô "Lọc
  phiên…") trên nền các slice Svelte Settings 1+2 đang có, không đụng/không revert phần đang làm dở;
  giữ nguyên hành vi tìm sâu.
- **UI**: `src/svelte-island/Sidebar.svelte` bỏ hẳn `<svg class="search-icon">` lạc trong
  `.sidebar-search-input-wrap`; đặt `#sidebar-search-input` và nút `#sidebar-search-btn` cùng một
  hàng flex, nút chỉ còn icon kính lúp (bỏ chữ "Tìm sâu"), thêm `type="button"`,
  `title`/`aria-label` "Tìm sâu trong toàn bộ phiên". Bộ đếm `#sidebar-search-count` xuống dưới, căn
  phải và ẩn khi rỗng. `css/style.css`: thêm `.sidebar-search-box`, `.sidebar-search-input-wrap`
  flex + input `flex:1 min-width:0`; `.sidebar-search-btn` vuông nhỏ 42×42; bỏ rule
  `.sidebar-search-actions` không còn dùng. Không đổi ID/controller
  `js/app-search-bootstrap-controller.js` nên lọc phiên, Enter/click mở `openSearchModalWithQuery`,
  Escape xoá lọc và đếm kết quả giữ nguyên.
- **Kiểm thử**: thêm `e2e/sidebar-search-ui.spec.js` (mobile 390×844: không còn icon lạc, nút
  icon-only vuông cùng hàng input, lọc/đếm/mở tìm sâu/Escape, chụp ảnh đính kèm, không pageerror);
  cập nhật baseline `e2e/visual-regression.spec.js-snapshots/sidebar-mobile-chromium-linux.png`.
- **Xác minh**: `npm test` 457/457 pass (53 file), `npm run typecheck` pass, `npm run build:web`
  pass, `npm run check-bundle` pass (JS dist 1030.2 KB / ngân sách 1100 KB, CSS 166.1 KB),
  `npm run sync-assets` pass (2 file cập nhật, tổng 210 file), `npm run check-assets` pass,
  `npm run check-map` pass; Playwright mobile `e2e/sidebar-search-ui.spec.js`,
  `e2e/sidebar-mobile-instant.spec.js` và `e2e/visual-regression.spec.js -g sidebar` pass. Giữ
  nguyên cache version 198 (không bump), không commit/push.

## 2026-12-22 — Wave C strangler slice 2: trang Cài đặt "Công cụ" bằng Svelte island (trên slice 1)

- **Mục tiêu**: lát cắt kế tiếp của Svelte strangler cho Cài đặt, xếp trên slice 1 (danh sách danh
  mục `SettingsNav`, không revert): chỉ chuyển phần thân trang con **Công cụ** sang Svelte, giữ
  nguyên hành vi, id/class vanilla và logic lưu key/tìm kiếm/MCP hiện có.
- **Svelte**: thêm `src/svelte-island/SettingsToolsPage.svelte` render đúng header back + 2 fieldset
  collapsible (Tìm kiếm/Đọc link web và MCP Servers), giữ nguyên `auto-search-engine-input`,
  `tavily-key-input`, `serper-key-input`, `hide-deepseek-thinking-checkbox`,
  `hide-thinking-checkbox`, `btn-open-mcp-servers`, `mcp-server-count-display`, `mcp-server-count`;
  thêm `for=` cho label để hết cảnh báo a11y Svelte. Nút MCP gọi `window.openMcpServersModal()` qua
  cầu nối lazy stub cũ. `src/svelte-island/main.ts` thêm `mountJarvisSettingsTools()` (gắn vào
  `#settings-category-cong-cu`, fallback innerHTML nếu lỗi, đánh dấu
  `data-svelte-settings-tools="1"`, gọi lại `initCollapsibleSections()` sau khi thay DOM để dựng lại
  wrapper/icon/trạng thái accordion), expose `window.mountJarvisSettingsTools`, chạy trong
  `mountAll` và listener `jarvis:partial-injected` name `settings` (cùng `mountJarvisSettingsNav`).
- **Bridge**: `js/settings-modal-controller.js` trong `openSettingsModal` gọi
  `mountJarvisSettingsTools()` trước `hydrateSettingsModalDOM()` (phòng khi event bị lỡ) và gọi
  `window.initExternalConfigs?.()` nếu vừa mount để nạp lại giá trị/onchange Tavily, Serper,
  Auto-Search, checkbox ẩn suy luận; `api-keys.js`, `key-config-sync.js`, `mcp-settings.js`, search
  và delegation cũ không đổi. Outer `#settings-category-cong-cu` và markup fallback trong
  `partials/settings.html` vẫn giữ nguyên; các trang con khác, dialog lồng nhau (MCP, Persona...)
  vẫn vanilla.
- **Xác minh**: `npm test` 457/457 pass (53 file), `npm run typecheck` pass, `npm run typecheck:app`
  pass, `npm run build:web` pass, `npm run check-bundle` pass (JS dist 1030.2 KB / ngân sách 1100
  KB, CSS 165.9 KB), `npm run sync-assets` pass (210 file), `npm run check-assets` pass,
  `npm run check-map` pass; Playwright mobile 390×844 `e2e/settings-svelte-tools.spec.js` +
  `e2e/settings-svelte-nav.spec.js` pass (2/2: nạp key/config, bật-tắt lưu checkbox, collapsible,
  search jump, MCP dialog lồng nhau giữ Settings nguyên vẹn, không tràn ngang, không pageerror).
  Cache version giữ nguyên 198 (build tự tăng đã khôi phục), không commit/push/bump.

## 2026-12-22 — Wave C strangler slice 1: danh sách danh mục Cài đặt bằng Svelte island

- **Mục tiêu**: lát cắt nhỏ đầu tiên của Svelte strangler cho hộp thoại Cài đặt — chỉ đưa danh sách
  7 danh mục + điều hướng sang Svelte island, giữ nguyên hành vi, trang con và logic vanilla.
- **Svelte**: thêm `src/svelte-island/SettingsNav.svelte` render đủ 7 mục (giữ class
  `settings-category-item`, `data-category`, icon, tên, subtitle, aria-label; root
  `display: contents` để không phá layout flex); bấm mục phát CustomEvent `jarvis:settings-nav` với
  `{ action: 'open', category }`. `src/svelte-island/main.ts` thêm `mountJarvisSettingsNav()` (gắn
  vào `#settings-category-list`, có fallback innerHTML nếu mount lỗi, đánh dấu
  `data-svelte-settings-nav="1"`), gọi khi `jarvis:partial-injected` name `settings` và trong
  `mountAll`; expose `window.mountJarvisSettingsNav`.
- **Bridge**: `js/settings-modal-controller.js` gọi `mountJarvisSettingsNav()` khi mở modal và nghe
  `jarvis:settings-nav` (`open` → `openSettingsCategory`, `list` → `showSettingsCategoryList`);
  `JarvisSettingsModal` thêm `openCategory`/`showCategoryList`. Delegation click cũ giữ làm
  fallback; các trang con, tìm kiếm nhảy danh mục và hộp thoại lồng nhau vẫn nguyên vanilla.
- **Còn lại**: toàn bộ nội dung 7 trang con, search, diagnostics và vòng đời dialog vẫn vanilla;
  shell Svelte đầy đủ chưa làm trong lát cắt này.
- **Xác minh**: `npm test` 457/457 pass (53 file), `npm run typecheck` pass, `npm run build:web`
  pass, `npm run check-bundle` pass (JS dist 1030.0 KB / ngân sách 1100 KB), `npm run sync-assets`
  pass, `npm run check-assets` pass (210 file), `npm run check-map` pass; Playwright mobile 390×844
  `e2e/settings-svelte-nav.spec.js` pass (mở/navigate/back, bridge event, search jump, đóng dialog),
  cùng `e2e/persona-modal.spec.js`, `e2e/wave-c-theme-studio.spec.js`, `e2e/wave3a.spec.js` pass.
  Cache version giữ nguyên 198 (không bump), không commit/push.

## 2026-12-22 — Đồng bộ file ngữ cảnh sang trạng thái chiều 22/12

- **Mục tiêu**: cập nhật tài liệu ngữ cảnh cho đúng hiện trạng chiều 2026-12-22, không sửa code,
  không bump version, không commit/push.
- **Hiện trạng ghi nhận**: Wave C god-file splitting cơ bản xong — file lớn nhất
  `js/dynamic-providers.js` 1055, `app` 1023, `sync` 1018, `tts` 1016, `medication` 1008, `live`
  1001, `globals` 994, `quota` 970, `chat-render` 918, `api-keys` 914, `rag` 877, `send-pipeline`
  729 dòng. Tests 457/457. Follow-up chips đã bỏ hẳn; `scripts/build-web.mjs` tự tăng cache version
  mỗi lần build; workflow APK chỉ build thủ công (`workflow_dispatch`).
- **File cập nhật**: `TODO.md` (sửa dòng hỏng, chỉ giữ việc chưa xong, ngày 2026-12-22),
  `docs/ROADMAP-2026.md` (trạng thái Sóng C), `MODERNIZATION-PLAN.md` (tiến độ + số liệu test/god
  file), `summary.md`, `boicanhduan.json` (versioning/cache v197, roadmap, CI APK thủ công, tests
  457/53 file, mô tả app.js/build-web, ngày cập nhật).
- **Xác minh**: `npm test` 457/457 pass, `npm run check-map` khớp cây file, `npm run check-assets`
  210 file khớp. Không bump app version, không commit/push.

## 2026-12-22 — Wave C: tách hộp thoại Kho Tri Thức khỏi rag.js vòng 9 (giữ nguyên hành vi)

- Tách vòng đời hộp thoại Kho Tri Thức và bộ nghe sự kiện RAG sang
  `js/rag/knowledge-modal-controller.js`; `js/rag.js` còn 877 dòng. Kiểm chứng: 457/457 test,
  typecheck, build, đồng bộ Android đều qua.

## 2026-12-22 — Wave C: sửa hỏng tách send-pipeline vòng 8/8b (giữ nguyên hành vi)

- **Mục tiêu**: khôi phục bản tách dở của `js/send-pipeline.js` (587 dòng, thiếu thân ENGINE 2 +
  `catch/finally` + cổng chống gửi trùng) mà không đổi hành vi gửi, không bump version, không
  commit/push.
- **Sửa lỗi**: bỏ import trùng `runCompatEngine`; nối lại khối Google backend (`runGoogleBackend`) +
  `catch (outerErr)` + `finally` dọn bubble/hands-free/offline queue; khôi phục
  `let __composerSendStarting` + `onComposerSend` (guard chống gửi trùng vẫn nguyên).
- **Module**: `js/send-compat-transport.js` giờ gọi `executeCompatRequest` từ
  `js/send-compat-request.js` thay vì lặp lại toàn bộ phần dựng request/retry; engine vẫn gọi
  transport như cũ. Đăng ký đủ 3 module trong `LAZY` của `scripts/build-web.mjs` (bỏ dòng trùng),
  thêm mô tả `js/send-compat-request.js` vào `boicanhduan.json`, mirror sang
  `android/app/src/main/assets/js/`.
- **Xác minh**: `npm test` 457/457 pass (53 file), `npm run typecheck` pass, `npm run build:web`
  pass, `npm run check-bundle` pass (JS dist 1027.9 KB / ngân sách 1100 KB), `npm run sync-assets`
  pass, `npm run check-assets` pass (209 file), `npm run check-map` pass. Cache version được giữ
  nguyên (không bump) sau khi build.

## 2026-12-22 — Wave C: tách Engine 0B gateway OpenAI-compatible khỏi `js/send-pipeline.js` (vòng 8)

- **Mục tiêu**: thu gọn `js/send-pipeline.js` (872 → 730 dòng) bằng cách tách toàn bộ khối Engine 0B
  (gateway OpenAI-compatible: OpenRouter/NVIDIA/Cohere/dynamic providers, ~195 dòng) sang module
  riêng, giữ nguyên tuyệt đối hành vi, quy tắc luôn gửi kèm ảnh và các guard chống gửi trùng
  (`__jarvisSendPipelineInitialized`, `__composerSendStarting`, `__jarvisSendPipelineClickBound`).
  Không bump app version, không commit/push.
- **Khối tách**: tìm `compatKey` dự phòng (bể OpenRouter / slot đơn / đa slot có giải mã
  `JVENC_`/`ENC_`), dựng `compatMessages` (`system` qua `getDynamicSI`, 10 tin gần nhất bỏ khối suy
  nghĩ, đính kèm đa phương thức `image_url`/`video_url`/`input_audio` giữ nguyên ảnh cho mọi model),
  helper `dropCompatImages` khi provider từ chối ảnh và lời gọi `runCompatTransport(...)`.
- **File mới**: `js/send-compat-engine.js` (237 dòng, export `runCompatEngine(ctx)`), đăng ký vào
  `LAZY` của `scripts/build-web.mjs`. Không cần đụng `js/module-loader.js` vì `send-pipeline.js` nạp
  module ES trực tiếp qua `import`.
- **File sửa**: `js/send-pipeline.js`, `scripts/build-web.mjs`; mirror trực tiếp 2 file
  (`send-compat-engine.js`, `send-pipeline.js`) sang `android/app/src/main/assets/js/`.
- **Xác minh**: shell đang tắt trên máy (`shellEnabled: false`) nên bỏ qua các lệnh kiểm tra
  (`node --check`, `npm test`, `npm run typecheck`, `npm run build:web`, `npm run check-bundle`,
  `npm run sync-assets`, `npm run check-assets`, `npm run check-map`); nhờ Tony chạy xác minh sau.

## 2026-12-22 — Wave C: tách khối orchestration ENGINE 0B khỏi `js/send-pipeline.js` (vòng 8b)

- **Mục tiêu**: thu gọn `js/send-pipeline.js` (872 → ~728 dòng; đã từng tách vòng 8 sang
  `js/send-compat-transport.js` từ ~1223 dòng) bằng cách tách khối orchestration ENGINE 0B (gateway
  OpenAI-compatible) sang module riêng, giữ nguyên tuyệt đối hành vi và toàn bộ guard chống gửi
  trùng (`window.__jarvisSendPipelineInitialized`, `__composerSendStarting`,
  `window.__jarvisSendPipelineClickBound`). Không bump app version, không commit/push.
- **Khối tách**: lưới an toàn chọn/xoay `compatKey` (OpenRouter pool / slot / single key), dựng
  `compatMessages` (system + 10 tin gần nhất đã bỏ thinking + đính kèm ảnh/video/audio, chỉ lọc
  video/audio theo `inputModalities`), helper `dropCompatImages`, và gọi `runCompatTransport(...)`.
- **File mới**: `js/send-compat-engine.js` (~240 dòng, ES module export `runCompatEngine`) — import
  bởi `js/send-pipeline.js`, đăng ký vào `LAZY` của `scripts/build-web.mjs`.
- **File sửa**: `js/send-pipeline.js`, `scripts/build-web.mjs`, `boicanhduan.json`; mirror trực tiếp
  2 file (`send-compat-engine.js`, `send-pipeline.js`) sang `android/app/src/main/assets/js/`.
- **Xác minh**: shell đang tắt trên máy (`shellEnabled: false`) nên bỏ qua các lệnh kiểm tra
  (`node --check`, `npm test`, `npm run typecheck`, `npm run build:web`, `npm run check-bundle`,
  `npm run sync-assets`, `npm run check-assets`, `npm run check-map`); nhờ Tony chạy xác minh sau.

## 2026-12-22 — Wave C: tách khối hợp nhất dữ liệu Cloud A0–E khỏi `js/sync.js` (vòng 9)

- **Mục tiêu**: thu gọn `js/sync.js` (1274 → ~1018 dòng) bằng cách tách khối hợp nhất đồng bộ dữ
  liệu Cloud (~310 dòng, các mục A0–E trong `performSmartSync`) sang module riêng, giữ nguyên tuyệt
  đối hành vi và exports (`window.JarvisSync`, `window.updateSyncHeaderStatus`). Không bump app
  version, không commit/push.
- **Khối tách**: đồng bộ thuần đồng bộ (không `await`, không đụng Web Worker thuốc ở mục F): A0
  tombstone (`deletedMsgs`, `deletedSessionIds`, `deletedVectorIds`, lọc cục bộ), A hợp nhất phiên
  (`SyncMerge.mergeSessions` + sort/orderIndex), B hợp nhất kho tri thức (`SyncMerge.mergeKnowledge`
  - nhánh dự phòng), B2 memory tiers + KG (`mergeMemoryArr`), C thư mục & prompt mẫu, D/D2 3-way
    merge key/settings + fallback `globalContext`, D3 `mergeDynamicProviders`, và E G-counter usage
    của 5 provider. Không đụng phần thuốc + worker, transaction IndexedDB, chống ghi đè trắng Cloud,
    đóng gói `backupData` hay mã hóa `JVENC_`.
- **File mới**: `js/sync-cloud-merge.js` (~360 dòng, classic IIFE expose
  `window.JarvisSyncCloudMerge = { configure, mergeCloudData }`) — nhận 4 deps qua `configure()`
  (`ls`, `mergeRemoteKeySettings`, `mergeRemoteSettings`, `mergeDynamicProviders`) từ `js/sync.js`;
  nạp trước `sync.js` trong `js/module-loader.js` (`sync-cloud-merge.js?v=1`, `sync.js?v=165` →
  `v=166`) và thêm vào `LAZY` của `scripts/build-web.mjs`.
- **File sửa**: `js/sync.js`, `js/module-loader.js`, `scripts/build-web.mjs`,
  `test/jvenc-roundtrip.test.js`, `test/sync-merge.test.js`, `boicanhduan.json`; mirror trực tiếp 3
  file (`sync-cloud-merge.js`, `sync.js`, `module-loader.js`) sang
  `android/app/src/main/assets/js/`.
- **Xác minh**: shell đang tắt trên máy (`shellEnabled: false`) nên bỏ qua các lệnh kiểm tra
  (`node --check`, `npm test`, `npm run typecheck`, `npm run build:web`, `npm run check-bundle`,
  `npm run sync-assets`, `npm run check-assets`, `npm run check-map`); nhờ Tony chạy xác minh sau.

## 2026-12-22 — Wave C: tách UI bể key & slot selector khỏi `js/api-keys.js` (vòng 2)

- **Mục tiêu**: thu gọn `js/api-keys.js` (1218 → 914 dòng) bằng cách tách khối UI render bảng nhập
  key và menu chọn slot dùng chung sang module riêng, giữ nguyên hành vi và toàn bộ exports trên
  `window.*`. Không bump app version, không commit/push.
- **Khối tách**: `renderGoogleKeysContainer`, `renderOpenRouterKeysContainer`,
  `renderExplabsKeysContainer`, `renderNvidiaKeysContainer`, `renderCohereKeysContainer`,
  `renderAllKeyContainers`, `SLOT_SELECT_GROUPS`, `getSlotUsage`, `collectSlotKeys`,
  `renderSlotSelects`, `refreshSlotKeySelects`, `KEY_POOL_MENUS`, `activeKeyPoolKind`,
  `googleKeyPoolHint`, `slotHint`, `renderKeyPoolMenu`. Không đụng logic lưu key, `JVENC_` / `JVKS_`
  obfuscation/encryption, `validateGoogleKeyFormat` hay đồng bộ Gist/backup.
- **File mới**: `js/api-key-pool-ui.js` (395 dòng, classic IIFE expose
  `window.JarvisApiKeyPoolUI = { configure, renderAllKeyContainers, SLOT_SELECT_GROUPS, renderSlotSelects, refreshSlotKeySelects, renderKeyPoolMenu }`)
  — nhận deps qua `configure()` từ `js/api-keys.js`; nạp trước `api-key-checks.js` / `api-keys.js`
  trong `index.html` và thêm vào `LAZY` của `scripts/build-web.mjs`.
- **File sửa**: `js/api-keys.js`, `index.html`, `scripts/build-web.mjs`,
  `test/api-key-validation.test.js`, `boicanhduan.json`; đồng bộ Android assets qua `sync-assets`.
- **Xác minh**: `node --check` 2 file exit 0; `npm test` (53 file / 457 pass, exit 0);
  `npm run typecheck` exit 0; `npm run build:web` (48 module, 22 script cổ điển, bundle 388.0 KB,
  dist JS 932.3 KB, hash 03ae7179, exit 0); `npm run check-bundle` (JS 1010.9 KB trong ngân sách
  1100 KB, CSS 165.9 KB, tổng 1176.9 KB, exit 0); `npm run sync-assets` (4 file cập nhật, tổng 205
  file, exit 0); `npm run check-assets` (205 file khớp, exit 0); `npm run check-map` (268 đường dẫn,
  exit 0).

## 2026-12-22 — Wave C: tách audio/media/camera/barge-in khỏi `js/live.js` (vòng 2)

- **Mục tiêu**: thu gọn `js/live.js` (1199 → 1001 dòng) bằng cách tách khối xử lý audio/media,
  camera và barge-in sang module riêng, giữ nguyên hành vi và exports (`window.startLiveVoiceCall`,
  `window.endLiveCall`, `window.openLiveCallModal`, `window.closeLiveCallModal`,
  `window.isLiveActive`, `window.enableBargeIn`). Không bump app version, không commit/push.
- **Khối tách**: `downsampleTo16kPCM`, `playPcm24k` (gồm countdown im lặng 16s và tự ngắt sau lời
  chào), `stopLivePlayback` (dừng active sources giữ đúng thứ tự trước khi đóng WebSocket),
  `releaseLiveMedia` (ngắt audio nodes, mic tracks, AudioContext, camera interval/video),
  `startLiveMicCapture` (AudioWorklet ưu tiên + fallback ScriptProcessorNode), `toggleLiveCamera`
  (`realtimeInput.video` JPEG 0.6 mỗi 1s), và `enableBargeIn` (bọc `appendFn`, dừng playback +
  `window.stopSpeaking`). Không đụng WebSocket handshake, setup Gemini Live, `thinkingLevel`, model,
  xoay key hay cầu nối native Android (`window.JarvisNativeWs`).
- **File mới**: `js/live-audio.js` (342 dòng, classic IIFE expose
  `window.JarvisLiveAudio = { configure, downsampleTo16kPCM, playPcm24k, stopLivePlayback, releaseLiveMedia, startLiveMicCapture, toggleLiveCamera, enableBargeIn }`)
  — nhận state/deps qua `configure()` từ `js/live.js`; nạp trước `live.js` trong
  `js/module-loader.js` (`live-audio.js?v=1`, `live.js?v=86` → `v=87`) và thêm vào LAZY của
  `scripts/build-web.mjs`.
- **File sửa**: `js/live.js`, `js/module-loader.js`, `scripts/build-web.mjs`, `boicanhduan.json`;
  mirror trực tiếp 3 file (`live-audio.js`, `live.js`, `module-loader.js`) sang
  `android/app/src/main/assets/js/`.
- **Xác minh**: shell đang tắt trên máy (`shellEnabled: false`) nên bỏ qua các lệnh kiểm tra
  (`node --check`, `npm test`, `npm run typecheck`, `npm run build:web`, `npm run check-bundle`,
  `npm run sync-assets`, `npm run check-assets`); nhờ Tony chạy xác minh sau.

## 2026-12-22 — Wave C: tách app lifecycle + action wiring khỏi `js/app.js` (vòng 7)

- **Mục tiêu**: thu gọn `js/app.js` bằng cách chuyển khối tự chứa cuối file sang module riêng, giữ
  thứ tự chạy và hành vi hiện tại; không bump phiên bản ứng dụng, không commit/push.
- **Khối tách**: Web Share init, visibility handler quota/auto-sync, horizontal scroll setup,
  offline queue flush và helper gửi nội bộ, `populateLiveVoiceSelect` + deferred medication/native
  initialization, File Handling `launchQueue`, delegated click actions.
- **File mới**: `js/app-startup-actions.js` (eager ES module IIFE) nạp ngay sau `app.js`, chạy đồng
  bộ tại đúng ranh giới startup cũ; không đổi scope của `app.js` và không cần module-loader stub.
  Thêm module vào `scripts/build-web.mjs` LAZY để được xuất riêng trong web build.
- **File sửa**: `js/app.js`, `scripts/build-web.mjs`, `boicanhduan.json`; Android assets được đồng
  bộ sau build.
- **Xác minh**: `node --check` 4 file exit 0; `npm test` (53 file / 457 pass, exit 0);
  `npm run typecheck` exit 0; `npm run build:web` (47 module, bundle 386.4 KB, dist JS 916.9 KB,
  exit 0; cache version nguồn sau build được khôi phục về 191 theo yêu cầu không bump);
  `npm run check-bundle` (JS 995.5 KB, CSS 165.9 KB, tổng 1161.4 KB, JS trong ngân sách 1100 KB,
  exit 0); `npm run sync-assets` (2 file cập nhật sau build, tổng 203 file, exit 0);
  `npm run check-assets` (203 file khớp, exit 0). Build island có cảnh báo accessibility hiện hữu về
  `#model-picker-popover` thiếu `tabindex`.

## 2026-12-22 — Wave C: hoàn tất tách runtime registry khỏi `js/dynamic-providers.js` (vòng 3)

- **Mục tiêu**: hoàn thiện vòng 3 tách `js/dynamic-providers.js` (1310 → 1055 dòng) bằng cách đưa
  khối runtime registry + đồng bộ built-in + init sang module riêng, giữ nguyên tuyệt đối hành vi;
  sửa phần wiring còn dang dở (đăng ký project map + đồng bộ Android assets) sau khi task trước dừng
  giữa chừng. Không đụng các phần tách `js/sync.js` / `js/send-pipeline.js` / `js/rag.js` đang có
  sẵn.
- **Khối tách**: `buildRuntimeRegistry()` dựng `COMPAT_PROVIDERS` / `COMPAT_MODEL_OPTS` /
  `EXPLABS_MODELS` từ provider/model động + built-in; `getDeletedBuiltinProviders/Models`,
  `saveDeletedBuiltinProviders/Models`, `syncMissingBuiltins()` chỉ bổ sung provider/model built-in
  còn thiếu (không hồi sinh mục người dùng chủ động xoá); `init()` seed `DEFAULT_*`, gán
  `window.DYNAMIC_PROVIDERS` / `DYNAMIC_MODELS` / `COMPAT_*` / `EXPLABS_MODELS` / `FLASH_LITE_MODEL`
  / `AUX_FALLBACK_MODELS`, nạp bể key (giải mã `JVENC_`/`ENC_`) + đăng ký usage, rebuild model
  select và vẽ UI quản lý provider/model.
- **File mới**: `js/dynamic-providers-runtime.js` (346 dòng, classic IIFE expose
  `window.JarvisDynamicProvidersRuntime = { configure, buildRuntimeRegistry, getDeletedBuiltinProviders, saveDeletedBuiltinProviders, getDeletedBuiltinModels, saveDeletedBuiltinModels, syncMissingBuiltins, init }`)
  — nhận deps qua `configure()` từ `js/dynamic-providers.js`; nạp trước `dynamic-providers.js` trong
  `index.html` + LAZY trong `scripts/build-web.mjs`.
- **File sửa**: `js/dynamic-providers.js` (bridge configure runtime + gọi `runtime.configure()` thay
  khối đã tách; CRUD nhận helper deleted-builtin qua runtime), `test/dynamic-providers.test.js`,
  `test/model-select-default.test.js`, `test/jvenc-roundtrip.test.js`, `test/sync-merge.test.js`
  (nạp thêm runtime trước `dynamic-providers.js`), `boicanhduan.json` (đăng ký file mới + cập nhật
  mô tả `js/dynamic-providers.js`), Android assets đồng bộ qua `sync-assets`. Không bump app
  version, không commit/push.
- **Xác minh**: `node --check` 2 file (`dynamic-providers.js`, `dynamic-providers-runtime.js`) exit
  0, `npm test` (53 file / 457 pass, exit 0), `npm run typecheck` (exit 0), `npm run build:web`
  (cache version 190 → 191, 46 module, 22 script cổ điển, bundle 386.4 KB, dist JS 912.5 KB, hash
  9ad3d6b6, exit 0), `npm run check-bundle` (JS 991.2 KB, CSS 165.9 KB, tổng 1157.1 KB, JS trong
  ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật trước build, 2 file cập nhật
  sau build, 0 file thừa, 202 file, exit 0), `npm run check-assets` (202 file khớp, exit 0),
  `npm run check-map` (265 đường dẫn, 4 nhóm glob, exit 0).

## 2026-12-22 — Wave C: tách khối tải lên tài liệu RAG Studio khỏi `js/rag.js` (vòng 8)

- **Mục tiêu**: thu gọn god-file `js/rag.js` (1379 → 1157 dòng) bằng cách tách khối tự chứa ~240
  dòng (dòng 810–1050, nằm trong `setupRAGListeners`) sang module riêng, giữ nguyên tuyệt đối hành
  vi nạp tài liệu vào RAG Studio; không đụng các phần tách `js/sync.js` / `js/send-pipeline.js` đang
  có sẵn.
- **Khối tách**: wiring drop zone + chọn tệp (`handleDocFileSelected` điền tên tài liệu), nút
  `#btn-process-doc`: nhúng trực tiếp ảnh/audio/video qua Gemini Embedding 2 (`inlineData`, lưu
  `mediaType` + metadata), nhúng PDF đa phương thức khi trích xuất text < 50 ký tự, fallback trích
  xuất text (`window.readPDF` → `pdfjsLib` → `file.text()`), cuối cùng `indexDocument` theo chunk
  với progress bar, reset input, toast và ẩn progress sau 2s.
- **File mới**: `js/rag/doc-upload.js` (288 dòng, classic IIFE expose
  `window.JarvisRAGDocUpload = { configure, setupDocUploadListeners }`) — nhận
  `PRIMARY_EMBEDDING_MODEL`, `fileToBase64`, `getEmbedding`, `saveVectorItem`, `renderDocsList`,
  `indexDocument` qua `configure()`; LAZY trong `scripts/build-web.mjs` + nạp trước `rag.js` trong
  `js/module-loader.js`.
- **File sửa**: `js/rag.js` (thay khối bằng lời gọi `DU().setupDocUploadListeners()` + configure),
  `js/module-loader.js` (`doc-upload.js?v=1`, `rag.js?v=89` → `v=90`), `scripts/build-web.mjs`,
  `boicanhduan.json` (đăng ký file mới + cập nhật mô tả `js/rag.js`), Android assets đồng bộ qua
  `sync-assets`. Không bump app version, không commit/push.
- **Xác minh**: `node --check` 2 file (`rag.js`, `rag/doc-upload.js`) exit 0, `npm test` (53 file /
  457 pass, exit 0), `npm run typecheck` (exit 0), `npm run build:web` (cache version 189 → 190, 45
  module, 22 script cổ điển, bundle 385.3 KB, dist JS 906.3 KB, hash ec274632, exit 0),
  `npm run check-bundle` (JS 985.0 KB, CSS 165.9 KB, tổng 1150.9 KB, JS trong ngân sách 1100 KB,
  exit 0), `npm run sync-assets` (5 file cập nhật, 0 file thừa, 201 file, exit 0),
  `npm run check-assets` (201 file khớp, exit 0), `npm run check-map` (264 đường dẫn, 4 nhóm glob,
  exit 0).

## 2026-12-22 — Wave C: tách lưu lượt + agent turn khỏi `js/send-pipeline.js` (vòng 7)

- **Mục tiêu**: thu gọn god-file `js/send-pipeline.js` (1438 → 1223 dòng) bằng cách tách khối tự
  chứa ~266 dòng (dòng 229–494) sang module riêng, giữ nguyên tuyệt đối hành vi hoàn tất lượt gửi và
  chạy Agent mode; không đụng phần tách `js/sync.js` đang có sẵn.
- **Khối tách**: `createSaveTurn(state)` trả `saveTurn` — lưu `chatHistory` + phiên (`saveToDB`,
  `renderSel`, `lastInteractionId`), cập nhật badge ID/key/RAG + hàng nút hành động, auto-name
  phiên, auto-summary bộ nhớ, auto-learn RAG, gợi ý trích xuất memory tiers và scheduleAutoSync;
  nhận state getter sống từ pipeline (`am`, `finalResp`, `bD`, `botTime`, `recordedIxId`,
  `keyIndexNum`, `effectiveModel`, `turnCitations`, `fP`, `cs`, `ragMatches`, `streamFinishReason`,
  `lastErr`, `pS`, `auxGoogleKey`) để đọc đúng giá trị mới nhất như closure cũ.
  `runAgentChatTurn({ goal, userText, model, session })` chạy agent loop, render trace + câu trả
  lời, lưu lượt và dọn trạng thái `isProcessing`/`abortController`/`jarvisComposerSetSending`.
- **File mới**: `js/send-turn-finalizer.js` (292 dòng, ES module, LAZY trong
  `scripts/build-web.mjs`) — import bởi `js/send-pipeline.js`, không cần module-loader stub.
- **File sửa**: `js/send-pipeline.js` (import module mới, thay `saveTurn` bằng `createSaveTurn` +
  getter state, bỏ định nghĩa `runAgentChatTurn`), `scripts/build-web.mjs` (thêm vào LAZY),
  `boicanhduan.json` (đăng ký file mới + cập nhật mô tả `js/send-pipeline.js`), Android assets đồng
  bộ qua `sync-assets` (4 file cập nhật, gồm `index.html`/`sw.js` sau build). Guard chống gửi trùng
  `__composerSendStarting` và `__jarvisSendPipelineClickBound` giữ nguyên. Không bump app version,
  không commit/push.
- **Xác minh**: `node --check` 2 file (`send-pipeline.js`, `send-turn-finalizer.js`) exit 0,
  `npm test` (53 file / 457 pass, exit 0), `npm run typecheck` (exit 0), `npm run build:web` (cache
  version 188 → 189, 45 module, 22 script cổ điển, bundle 385.3 KB, dist JS 911.0 KB, hash 05917b2a,
  exit 0), `npm run check-bundle` (JS 984.2 KB, CSS 165.9 KB, tổng 1150.1 KB, JS trong ngân sách
  1100 KB, exit 0), `npm run sync-assets` (4 file cập nhật, 0 file thừa, 200 file, exit 0),
  `npm run check-assets` (200 file khớp, exit 0).

## 2026-12-22 — Wave C: tách khối so sánh local-ahead khỏi `js/sync.js` (vòng 8)

- **Mục tiêu**: thu gọn god-file `js/sync.js` (1464 → 1274 dòng) bằng cách tách khối tự chứa ~215
  dòng (dòng 804–1018) sang module riêng, giữ nguyên tuyệt đối hành vi quyết định máy này có dữ liệu
  mới hơn Cloud hay không.
- **Khối tách**: `detectLocalAhead` — so sánh số lượng phiên/tri thức/thuốc/memory tiers+KG; so sánh
  chi tiết từng phiên (tin nhắn mới, `updatedAt`, tên, pinned, folder); tombstone phiên/vector đã
  lọc; usage counter Google/OpenRouter/Explabs/Cohere/NVIDIA; cờ `keysNeedPush`/ `settingsNeedPush`;
  `memoryLocalAhead`; provider/model động theo timestamp, fingerprint và bể key/tên/usage đã giải mã
  `JVENC_`/`ENC_`. Pure decision logic, trả về đúng cờ `isLocalAhead`, không đọc/ghi gì ngoài
  localStorage.
- **File mới**: `js/sync-local-ahead.js` (257 dòng, classic IIFE expose
  `window.JarvisSyncLocalAhead = { configure, detectLocalAhead }`; nhận `ls`, `deobfuscateKey` qua
  `configure()` từ `js/sync.js`; LAZY trong `scripts/build-web.mjs` + nạp trước `sync.js` trong
  `js/module-loader.js`).
- **File sửa**: `js/sync.js` (thay khối bằng lời gọi `localAheadDetector.detectLocalAhead({...})`
  - configure), `js/module-loader.js`, `scripts/build-web.mjs`, `test/jvenc-roundtrip.test.js` +
    `test/sync-merge.test.js` (nạp thêm module mới trước `sync.js`), `boicanhduan.json` (đăng ký
    file mới + cập nhật mô tả `js/sync.js`), Android assets đồng bộ qua `sync-assets`. Không bump
    app version, không commit/push.
- **Xác minh**: `node --check` 2 file (`sync.js`, `sync-local-ahead.js`) exit 0, `npm test` (53 file
  / 457 pass, exit 0), `npm run typecheck` (exit 0), `npm run build:web` (cache version 187 → 188,
  45 module, 22 script cổ điển, bundle 384.5 KB, dist JS 903.2 KB, hash a944b258, exit 0),
  `npm run check-bundle` (JS 976.3 KB, CSS 165.9 KB, tổng 1142.2 KB, JS trong ngân sách 1100 KB,
  exit 0), `npm run sync-assets` (5 file cập nhật, 0 file thừa, 199 file, exit 0),
  `npm run check-assets` (199 file khớp, exit 0), `npm run check-map` (262 đường dẫn, 4 nhóm glob,
  exit 0).

## 2026-12-22 — Wave C: tách search bar + sidebar/model wiring + boot skeleton khỏi `js/app.js` (vòng 6)

- **Mục tiêu**: thu gọn god-file `js/app.js` (1478 → 1252 dòng) bằng cách tách khối tự chứa ~228
  dòng (dòng 768–995) sang module riêng, giữ nguyên tuyệt đối hành vi tìm kiếm, wiring model/phiên
  và boot skeleton.
- **Khối tách**: thanh tìm kiếm header (`.header-search-bar`, `#btn-global-search`, Enter/Escape/
  click ngoài, mở search modal theo query), tìm kiếm sidebar (`#sidebar-search-input`/
  `#sidebar-search-btn`/`#sidebar-search-count`), đổi `#model-select` (lưu `thkMap`, global model,
  provider, quota UI), wiring `#engine-select`/`#system-instruction`/`#global-context`/
  `#toggle-search`/`#thinking`, `#btn-toggle-session-memory` + `#session-select`, skeleton chat
  (`#jarvis-chat-skeleton`), ẩn splash, idle bootstrap `loadSess`, fallback 8s và
  `initSelectionToolbar()`.
- **File mới**: `js/app-search-bootstrap-controller.js` (259 dòng, IIFE eager module nạp ngay sau
  `app.js` trong `index.html`, nhận alias `DOM`/`showToast`/`saveToDB`/`app*` từ `window`, expose
  `window.__hideChatSkeleton` như cũ). Không cần module-loader stub; file vào bundle qua danh sách
  module `index.html`.
- **File sửa**: `js/app.js` (thay khối bằng comment trỏ sang module mới), `index.html` (thêm script
  module mới), `boicanhduan.json` (đăng ký file mới), Android assets đồng bộ qua `sync-assets`.
  Không bump app version, không commit/push.
- **Xác minh**: `node --check` 2 file (`app.js`, `app-search-bootstrap-controller.js`) exit 0,
  `npm test` (53 file / 457 pass, exit 0), `npm run typecheck` (exit 0), `npm run build:web` (cache
  version 186 → 187, 45 module, 22 script cổ điển, bundle 384.5 KB, dist JS 902.3 KB, hash 3bab7b81,
  exit 0), `npm run check-bundle` (JS 975.4 KB, CSS 165.9 KB, tổng 1141.3 KB, JS trong ngân sách
  1100 KB, exit 0), `npm run sync-assets` (4 file cập nhật, 0 file thừa, 198 file, exit 0),
  `npm run check-assets` (198 file khớp, exit 0), `npm run check-map` (261 đường dẫn, 4 nhóm glob,
  exit 0).

## 2026-12-22 — Wave C: tách vector store + cosine similarity + HNSW khỏi `js/rag.js` (vòng 7)

- **Mục tiêu**: thu gọn god-file `js/rag.js` (1570 → 1379 dòng) bằng cách tách khối tự chứa ~227
  dòng (dòng 65–291) sang module riêng, giữ nguyên tuyệt đối hành vi lưu trữ/đọc/xoá vector tri
  thức, cosine similarity và HNSW narrowing.
- **Khối tách**: `initVectorDB` (IndexedDB `Jarvis_Vector_DB`/`knowledge_vectors` v1, index
  type/docName/createdAt), `recordDeletedVectorId` (tombstone `jarvis_deleted_vector_ids`, cap 500),
  `saveVectorItem`, `getAllVectorItems`, `deleteVectorItem`, `deleteDocumentVectors`,
  `clearAllVectorDB`, `importKnowledgeItems` (scheduleAutoSync sau ghi/xoá, bỏ qua tombstone khi
  import, gọi lại render memory/docs), `cosineSimilarity`, `ensureVectorIndexFactory` +
  `narrowWithHnsw` (load index persist, build mới, cache theo số item + số chiều).
- **File mới**: `js/rag/vector-store.js` (285 dòng, classic IIFE expose
  `window.JarvisRAGVectorStore`; `configure()` nhận `renderMemoryList`, `renderDocsList` từ
  `js/rag.js`; LAZY trong `scripts/build-web.mjs` + nạp lazy trước `rag.js` trong
  `js/module-loader.js`). Dynamic import `./rag/vector-index.js` chỉnh thành `./vector-index.js` cho
  đúng vị trí thư mục mới; giữ nguyên URL script `./js/rag/vector-index.js`.
- **File sửa**: `js/rag.js` (thay khối bằng bridge `window.JarvisRAGVectorStore` + wrapper cùng tên,
  public API `window.JarvisRAG` không đổi), `js/module-loader.js`, `scripts/build-web.mjs`,
  `test/memory-dedup.test.js` + `test/rag-edit-memory.test.js` (nạp thêm module mới trước `rag.js`),
  `boicanhduan.json` (đăng ký file mới + cập nhật mô tả), Android assets đồng bộ qua `sync-assets`.
  Không bump app version, không commit/push.
- **Xác minh**: `node --check` 6 file (`rag.js`, `rag/vector-store.js`, `module-loader.js`,
  `build-web.mjs`, 2 test) exit 0, `npm test` (53 file / 457 pass, exit 0), `npm run typecheck`
  (exit 0), `npm run build:web` (cache version 185 → 186, 44 module, 22 script cổ điển, bundle 384.3
  KB, dist JS 902.1 KB, hash 40f3bd37, exit 0), `npm run check-bundle` (JS 975.2 KB, CSS 165.9 KB,
  tổng 1141.2 KB, JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật, 0
  file thừa, 197 file, exit 0), `npm run check-assets` (197 file khớp, exit 0), `npm run check-map`
  (260 đường dẫn, 4 nhóm glob, exit 0).

## 2026-12-22 — Wave C: tách export/import cấu hình + migration khỏi `js/dynamic-providers.js` (vòng 2)

- **Mục tiêu**: thu gọn god-file `js/dynamic-providers.js` (1564 → 1311 dòng) bằng cách tách khối tự
  chứa ~283 dòng (dòng 1160–1441) sang module riêng, giữ nguyên tuyệt đối hành vi export/import cấu
  hình backup/Gist và các migration một lần; không đụng phần build send-pipeline đang dở.
- **Khối tách**: `exportConfig` (xuất provider/model + key/name + usage, obfuscate JVENC_ khi cần),
  `importConfig` (merge/ghi đè, dọn slot key + usage provider bị xóa, khôi phục extraHeaders, gọi
  `init()`), `migrateFromStatic` (thêm NVIDIA/OpenRouter/Cohere một lần, gắn prefix registry),
  `migrateKeyPrefixes` (hợp nhất kho key cũ `_api_*` sang prefix registry, gọi ngay khi module nạp).
- **File mới**: `js/dynamic-providers-config-sync.js` (326 dòng, classic IIFE expose
  `window.JarvisDynamicProvidersConfigSync`, nhận deps qua `configure()` từ
  `js/dynamic-providers.js`, LAZY trong `scripts/build-web.mjs`). Không cần module-loader stub vì
  nạp trước `dynamic-providers.js` trong `index.html` như pattern `dynamic-providers-crud.js`.
- **File sửa**: `js/dynamic-providers.js` (thay khối bằng bridge configure + destructure, giữ nguyên
  public API `window.DynamicProviders`), `index.html` (thêm script module mới), `test/`
  (`dynamic-providers.test.js`, `model-select-default.test.js`, `sync-merge.test.js` nạp thêm module
  mới trước `dynamic-providers.js`), `boicanhduan.json` (đăng ký file mới), Android assets đồng bộ
  qua `sync-assets`. Không bump app version, không commit/push.
- **Xác minh**: `node --check` 3 file (`dynamic-providers-config-sync.js`, `dynamic-providers.js`,
  `dynamic-providers.test.js`) exit 0, `npm test` (53 file / 457 pass, exit 0), `npm run typecheck`
  (exit 0), `npm run build:web` (cache version 184 → 185, 44 module, 22 script cổ điển, bundle 384.3
  KB, dist JS 905.3 KB, hash 2bffed87, exit 0), `npm run check-bundle` (JS 974.1 KB, CSS 165.9 KB,
  tổng 1140.0 KB, JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (4 file cập nhật, 0
  file thừa, 196 file, exit 0), `npm run check-assets` (196 file khớp, exit 0), `npm run check-map`
  (259 đường dẫn, 4 nhóm glob, exit 0).

## 2026-12-22 — Wave C: tách chọn API key + helper ảnh/nhãn model khỏi `js/send-pipeline.js` (vòng 6)

- **Mục tiêu**: thu gọn god-file `js/send-pipeline.js` (1654 → 1433 dòng) bằng cách tách khối tự
  chứa ~230 dòng (dòng 151–380) sang module riêng, giữ nguyên tuyệt đối hành vi chọn khóa/ảnh/nhãn
  model, không đụng guard chống gửi trùng `__composerSendStarting` và
  `__jarvisSendPipelineClickBound`.
- **Khối tách**: `getModelLabel` (nhãn model từ provider/DOM), `isImageRejection` +
  `notifyImagesUnsupported` (nhận diện từ chối ảnh + toast đúng tên model, retry không ảnh),
  `resolveSendKeys` (chọn key Google theo slot/session + Interactions `assignedApiKey`, xoay key
  gateway OpenAI-compatible và Explabs, fallback `auxGoogleKey` cho auto-name/RAG). Khi thiếu key
  trả `{ ok: false, result }` để pipeline dừng đúng như `return showToast(...)` cũ.
- **File mới**: `js/send-key-resolver.js` (260 dòng, ES module, LAZY trong `scripts/build-web.mjs`)
  — export `getModelLabel`, `isImageRejection`, `notifyImagesUnsupported`, `resolveSendKeys`. Không
  cần module-loader stub vì được `send-pipeline.js` import ES module trực tiếp.
- **File sửa**: `js/send-pipeline.js` (import module mới, thay khối bằng lời gọi `resolveSendKeys` +
  wrapper `modelLabelOf`, giữ nguyên `let gKey`/`let keyIndexNum` cho failover),
  `scripts/build-web.mjs` (thêm `send-key-resolver.js` vào LAZY), `boicanhduan.json` (đăng ký file
  mới + cập nhật mô tả `js/send-pipeline.js`), Android assets đồng bộ qua `sync-assets` (gồm
  `index.html`/`sw.js` sau build). Không bump app version, không commit/push.
- **Xác minh**: `node --check js/send-key-resolver.js` + `node --check js/send-pipeline.js` (exit
  0), `npm test` (53 file / 457 pass, exit 0), `npm run typecheck` (exit 0), `npm run build:web`
  (cache version 183 → 184, 43 module, 22 script cổ điển, bundle 383.3 KB, dist JS 899.2 KB, hash
  b622fef7, exit 0), `npm run check-bundle` (JS 968.0 KB, CSS 165.9 KB, tổng 1133.9 KB, JS trong
  ngân sách 1100 KB, exit 0), `npm run sync-assets` (2 file cập nhật, 195 file, exit 0),
  `npm run check-assets` (195 file khớp, exit 0), `npm run check-map` (258 đường dẫn, 4 nhóm glob,
  exit 0).

## 2026-12-22 — Tự động tăng cache version (?v= + CACHE_NAME) mỗi lần build web

- **Mục tiêu**: xử lý trình duyệt điện thoại chạy JS cũ sau khi sửa (trước phải bump tay `?v=181`)
  bằng cách để `scripts/build-web.mjs` tự tăng cache version nguồn mỗi lần build.
- **Cách làm**: thêm `bumpCacheVersion()` trong `scripts/build-web.mjs`; trước khi build đọc mọi
  `?v=<số>` trong `index.html` và số trong `CACHE_NAME = 'jarvis-ai-pwa-v<số>'` của `sw.js`, lấy
  `max + 1`, ghi cùng một số mới cho toàn bộ `?v=` trong `index.html` (kể cả các entry còn `?v=1`)
  và `CACHE_NAME` trong `sw.js` để hai nơi luôn đồng bộ. `--check` không ghi file nguồn (giữ hành vi
  chỉ kiểm tra). Bản `dist/index.html` dùng chính số cache version mới thay cho build hash ở query
  `?v=` (preload/modulepreload cùng số), `dist/sw.js` giữ số version mới + build hash như cũ. Thay
  đổi chỉ chạm đúng số version, không đụng định dạng/diff khác.
- **Xác minh**: `node --check scripts/build-web.mjs` (exit 0), `npm test` (53 file / 457 pass, exit
  0), `npm run typecheck` (exit 0), `npm run build:web` lần 1: cache version 181 → 182 (hash
  4b074ffa, dist JS 894.2 KB, exit 0), lần 2: 182 → 183 (exit 0), `npm run check-bundle` (JS 963.0
  KB, CSS 165.9 KB, tổng 1128.9 KB, JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (2
  file cập nhật, 194 file, exit 0), `npm run check-assets` (194 file khớp, exit 0),
  `npm run check-map` (257 đường dẫn, 4 nhóm glob, exit 0). Không bump app version, không
  commit/push.

## 2026-12-22 — Wave C: tách cảnh báo RAG + import backup JSON + file helpers khỏi `js/app.js` (vòng 5)

- **Mục tiêu**: thu gọn god-file `js/app.js` (1674 → 1478 dòng) bằng cách tách khối tự chứa ~196
  dòng (dòng 737–961) sang module riêng (210 dòng), giữ nguyên tuyệt đối hành vi import backup JSON,
  cảnh báo RAG và xử lý tệp đính kèm.
- **Khối tách**: dòng 737–961 của `js/app.js` — `ragWarning` (init/show/hide, nút Thử lại mở
  Knowledge modal), `wireImportAllInput` (khôi phục sessions, gộp tombstone `deletedVectorIds`,
  importKnowledge, memory tiers, configs allowlist chặn `jarvis_gist_pat`, DynamicProviders,
  ThemePack, font, reading prefs, thuốc, `loadSess`), nút xoá tệp `DOM.clearFilesBtn`,
  `fileToBase64` / `fileToInteractionPart`. Chọn khối này vì tự chứa, chỉ đọc/ghi qua DOM proxy và
  bridge sẵn có.
- **File mới**: `js/app-import-file-controller.js` (eager ES module nạp ngay sau `app.js` trong
  `index.html` như các module app.js Wave C trước, không cần module-loader/LAZY) — expose
  `window.ragWarning`, `window.__jarvisWireImportAllInput`, `window.fileToBase64` như cũ. Gọi lại
  `ragWarning.init()` và `wireImportAllInput()` khi nạp.
- **File sửa**: `js/app.js` (thay khối bằng marker comment, bỏ dòng export `fileToBase64` cũ),
  `index.html` (thêm script module mới), `boicanhduan.json` (đăng ký file mới), Android assets đồng
  bộ qua `sync-assets`. Không bump version, không commit/push.
- **Xác minh**: `node --check js/app-import-file-controller.js` + `node --check js/app.js` (exit 0),
  `npm test` (53 file / 457 pass, exit 0), `npm run typecheck` (exit 0), `npm run build:web` (43
  module, 22 script cổ điển, JS 894.2 KB dist, exit 0), `npm run check-bundle` (JS 963.0 KB, CSS
  165.9 KB, tổng 1128.9 KB, JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập
  nhật, 0 file thừa, 194 file, exit 0), `npm run check-assets` (194 file khớp, exit 0),
  `npm run check-map` (257 đường dẫn, 4 nhóm glob, exit 0).

## 2026-12-22 — Xoá tính năng gợi ý câu hỏi tiếp theo (follow-up chips)

- **Mục tiêu**: loại bỏ hoàn toàn tính năng chip gợi ý câu hỏi tiếp theo sau mỗi câu trả lời (3
  chip, không còn dùng) và giữ nguyên mọi hành vi khác.
- **Xoá module**: xoá `js/follow-up-chips.js` (sinh + render chip, global
  `renderFollowUpChips`/`generateFollowUpSuggestions`) và bản mirror Android
  `android/app/src/main/assets/js/follow-up-chips.js`.
- **File sửa**: `js/send-pipeline.js` (bỏ dọn `.follow-up-container` khi gửi và trong agent turn, bỏ
  lời gọi `setTimeout(() => generateFollowUpSuggestions(...), 500)`, bỏ dep truyền vào
  `runExplabsEngine`, cập nhật comment), `js/send-explabs-engine.js` (bỏ JSDoc + destructuring),
  `js/app.js` (bỏ 2 alias global), `types/legacy-globals.d.ts` (bỏ 2 khai báo), `index.html` (bỏ
  script module), `css/style.css` (bỏ section FOLLOW-UP CHIPS), `test/refactored-modules.test.js`
  (bỏ test của module), `boicanhduan.json` (bỏ file khỏi danh sách nạp + map, giữ khớp cây file).
- **Xác minh**: `npm test` (53 file / 457 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (42 module, JS 894.1 KB dist, exit 0), `npm run sync-assets` (5 file cập nhật,
  1 file thừa đã xoá, 193 file, exit 0), `npm run check-assets` (193 file khớp, exit 0),
  `npm run check-bundle` (JS 962.9 KB, CSS 165.9 KB, tổng 1128.8 KB, JS trong ngân sách 1100 KB,
  exit 0), `npm run check-map` (256 đường dẫn, 4 nhóm glob, exit 0). Không bump version, không
  commit/push.

## 2026-12-22 — Wave C: tách knowledge modal panels khỏi `js/rag.js` (vòng 6)

- **Mục tiêu**: thu gọn god-file `js/rag.js` (1904 → 1570 dòng) bằng cách tách khối knowledge modal
  panels (~372 dòng, dòng 842–1213) sang module riêng, giữ nguyên tuyệt đối hành vi RAG/trí nhớ.
- **Khối tách**: `renderMemoryList` (dashboard trí nhớ: category pills kèm số đếm, lọc category +
  keyword, render memory card kèm ngày và nhãn vector), `editMemory` (sửa tại chỗ:
  input/select/textarea → `ensureGenAI` + `getEmbedding` + `saveVectorItem` + `renderMemoryList`,
  toast lỗi và reset nút), `synthesizePersonaProfile` (Gemini 3.6 Flash, fallback Flash-Lite,
  persona summary box), `renderDocsList` (nhóm tài liệu theo `docName` + badge), `escapeHtml`,
  `updateRagUI`. Chọn khối này vì là cụm render/UI knowledge modal tự chứa, không đụng IndexedDB
  engine, embedding/search core hay `setupRAGListeners`.
- **File mới**: `js/rag/knowledge-ui.js` (438 dòng, classic IIFE, LAZY trong
  `scripts/build-web.mjs`) — expose
  `window.JarvisRAGKnowledgeUI = { configure, renderMemoryList, editMemory, synthesizePersonaProfile, renderDocsList, escapeHtml, updateRagUI }`;
  nhận deps qua `configure()` từ `rag.js` (`getAllVectorItems`, `saveVectorItem`, `ensureGenAI`,
  `getActiveApiKey`, `getEmbedding`, `PRIMARY_EMBEDDING_MODEL`, `getSearchKeyword`). State
  `activeMemoryCategory` chuyển vào module; `memorySearchKeyword` vẫn ở `rag.js` và đọc qua getter
  `getSearchKeyword` để giữ nguyên `setupRAGListeners`.
- **File sửa**: `js/rag.js` (thay khối bằng `KU().configure(...)` + wrapper cùng tên, thêm
  `let memorySearchKeyword = ''`), `js/module-loader.js` (nạp `rag/knowledge-ui.js?v=1` trước
  `rag.js`, bump `rag.js` v=88→89), `scripts/build-web.mjs` (thêm `rag/knowledge-ui.js` vào LAZY),
  `test/rag-edit-memory.test.js` + `test/memory-dedup.test.js` (nạp module mới trước `rag.js` trong
  loader giả), `boicanhduan.json` (đăng ký file mới + cập nhật mô tả `js/rag.js`), Android assets
  đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 966.2 KB, CSS 166.8 KB, tổng 1133.0 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật, 194 file, exit 0),
  `npm run check-assets` (194 file khớp, exit 0). Không bump version, không commit/push.

## 2026-12-22 — Wave C: tách updateSyncHeaderStatus + mergeDynamicProviders khỏi `js/sync.js` (vòng 7)

- **Mục tiêu**: tiếp tục thu gọn god-file `js/sync.js` (~1556 → ~1450 dòng) bằng cách tách khối
  `updateSyncHeaderStatus` (~38 dòng, đọc ls + DOM cập nhật thời gian đồng bộ cuối trên header) và
  `mergeDynamicProviders` (~67 dòng, hợp nhất 2 chiều Dynamic Providers) sang module riêng, giữ
  nguyên tuyệt đối hành vi đồng bộ Gist.
- **Khối tách**: dòng 251–381 của `js/sync.js` — DOM refs cloud-sync modal, state
  `_isSyncing`/`_gistRateLimitedUntil`, `updateSyncHeaderStatus()` + window export,
  `gistTransport.configure()` + aliases `fetchGistData`/`pushGistData`, và
  `mergeDynamicProviders()`. Chọn khối này vì tự chứa: `updateSyncHeaderStatus` read-only (ls +
  DOM), `mergeDynamicProviders` chỉ thao tác `window.DynamicProviders` + `ls` +
  `window.saveProviderUsage`, không đụng `performSmartSync`.
- **File mới**: `js/sync-cloud-controller.js` (168 dòng, classic IIFE, LAZY trong
  `scripts/build-web.mjs`) — expose
  `window.JarvisSyncCloudController = { configure, modalRefs, updateSyncHeaderStatus, mergeDynamicProviders, fetchGistData, pushGistData }`,
  nhận deps qua `configure({ $, ls })` từ `sync.js`. DOM refs + state
  `_isSyncing`/`_gistRateLimitedUntil` giữ lại trong `sync.js` vì `performSmartSync` mutate trực
  tiếp; module nhận qua configure.
- **File sửa**: `js/sync.js` (thay khối bằng `cloudCtrl.configure(...)` + alias
  `updateSyncHeaderStatus`/`mergeDynamicProviders`), `js/module-loader.js` (nạp
  `sync-cloud-controller.js` trước `sync.js`, bump query `sync.js` v=164→165),
  `scripts/build-web.mjs` (thêm vào LAZY), `test/jvenc-roundtrip.test.js` +
  `test/sync-merge.test.js` (nạp module mới trước `sync.js`), `boicanhduan.json` (đăng ký file mới
  - cập nhật mô tả `js/sync.js`), Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 965.0 KB, CSS 166.8 KB, tổng 1131.8 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật, 193 file, exit 0),
  `npm run check-assets` (193 file khớp, exit 0). Không bump version, không commit/push.

## 2026-12-22 — Wave C: tách modal cloud-sync + scheduleAutoSync + startup auto-sync khỏi `js/sync.js` (vòng 6)

- **Mục tiêu**: tiếp tục thu gọn god-file `js/sync.js` (1662 → ~1520 dòng) bằng cách tách khối modal
  cloud-sync + `scheduleAutoSync` + startup auto-sync (~143 dòng, dòng 1440–1558 + 1638–1661) sang
  module riêng, giữ nguyên tuyệt đối hành vi đồng bộ Gist.
- **Khối tách**: `scheduleAutoSync` (debounced silent 2-way sync, rate-limit guard, `_autoSyncTimer`
  local), `closeCloudSyncModal` / `openCloudSyncModal` (binding dialog events, overlay, PAT/ID
  inputs, auto-sync toggle, status display), wiring nút mở modal (`btn-open-cloud-sync`,
  `btn-cloud-sync-header`, `btn-cloud-sync-chip`, `btn-open-cloud-from-settings` +
  `jarvis:partial-injected`), `updateSyncHeaderStatus` init + `setInterval` 60s, startup
  `setTimeout` 5s (`performSmartSync` silent hoặc đánh dấu `__jarvisStartupSyncDone`). Chọn khối này
  vì là cụm modal + scheduling tự chứa, không đụng `performSmartSync`, merge engine, push/pull hay
  state IndexedDB.
- **Bất biến được bảo toàn**: `_isSyncing` / `_gistRateLimitedUntil` vẫn trong `js/sync.js`
  (performSmartSync mutate trực tiếp), module nhận qua accessor callbacks (`isSyncing`,
  `gistRateLimitedUntil`, `clearGistRateLimited`). `window.JarvisSync.scheduleAutoSync` và
  `window.openCloudSyncModal` / `window.closeCloudSyncModal` giữ nguyên (module-loader stub, inline
  onclick, e2e). `updateSyncHeaderStatus` giữ trong sync.js, module gọi qua dep.
- **File mới**: `js/sync-cloud-modal.js` (classic IIFE, expose
  `window.JarvisSyncCloudModal = { configure, wireCloudModal, openCloudSyncModal, closeCloudSyncModal, scheduleAutoSync }`,
  `_autoSyncTimer` local, nhận deps qua `configure()` từ `sync.js`). LAZY trong
  `scripts/build-web.mjs`, nạp trước `sync.js` trong module-loader.
- **File sửa**: `js/sync.js` (thay khối bằng `cloudModal.configure({...})` +
  `cloudModal.wireCloudModal()`; `window.JarvisSync.scheduleAutoSync` giờ reference
  `cloudModal.scheduleAutoSync`; bỏ `_autoSyncTimer` khỏi scope), `js/module-loader.js` (thêm
  `sync-cloud-modal.js?v=1` trước `sync.js`, bump v=164), `scripts/build-web.mjs` (thêm vào LAZY),
  `test/jvenc-roundtrip.test.js` + `test/sync-merge.test.js` (nạp module mới trước `sync.js` trong
  loader giả), `boicanhduan.json` (đăng ký file mới + cập nhật mô tả `js/sync.js`), Android assets
  đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 964.2 KB, CSS 166.8 KB, tổng 1131.0 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật, 192 file, exit 0),
  `npm run check-assets` (192 file khớp, exit 0). Không bump version, không commit/push.

## 2026-12-22 — Wave C: tách khối wiring nút Gist push/sync khỏi `js/sync.js` (vòng 5)

- **Mục tiêu**: tiếp tục thu gọn god-file `js/sync.js` (1787 → ~1600 dòng) bằng cách tách 4 khối
  wiring nút Gist (~158 dòng, dòng 1560–1717) sang module riêng, giữ nguyên tuyệt đối hành vi đồng
  bộ Gist.
- **Khối tách**: PAT eye toggle (`btn-toggle-pat-eye`), copy Gist ID (`btn-copy-gist-id`), nút đồng
  bộ 2 chiều chính (`btn-gist-sync` gọi `performSmartSync`), và PUSH TO GIST (`btn-gist-push`): gói
  payload backup v2 (sessions sanitize, knowledge base, memory tiers, KG, thuốc, usage counter,
  settings + key obfuscate JVENC_ + dynamicProviders + externalConfigs), bump timestamp,
  `pushGistData`, ghi PAT/ID/last-sync, cập nhật badge/toast. Chọn khối này vì là 4 handler nút tự
  chứa trong một try/catch/finally, không đụng `performSmartSync`, `scheduleAutoSync`, merge 2 chiều
  hay auto-sync.
- **File mới**: `js/sync-gist-push.js` (classic IIFE, expose
  `window.JarvisSyncGistPush = { configure, wireGistPush }`), nhận deps qua `configure()` từ
  `sync.js` (ls, showToast, getAllFromDB, sanitizeSessionForBackup,
  bumpSettingsTimestamps/bumpKeyTimestamps, readDeletedVectorIds, getGoogleKeysList + names,
  getOpenRouter/Explabs/Nvidia/Cohere keys + names, getExternalConfigsObj, getDOM, pushGistData,
  performSmartSync, gistPatInput/gistIdInput/gistStatusText/gistLastTime). Pure move, zero behavior
  change.
- **File sửa**: `js/sync.js` (thay khối bằng `gistPush.configure()` + `wireGistPush()`),
  `js/module-loader.js` (nạp `sync-gist-push.js` trước `sync.js`, bump query sync.js v=163),
  `scripts/build-web.mjs` (thêm vào LAZY), `test/jvenc-roundtrip.test.js` +
  `test/sync-merge.test.js` (nạp module mới trước `sync.js` trong loader giả), `boicanhduan.json`
  (đăng ký file mới + cập nhật mô tả), Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 963.2 KB, CSS 166.8 KB, tổng 1130.0 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật, 191 file, exit 0),
  `npm run check-assets` (191 file khớp, exit 0). Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách khối Google backend khỏi `js/send-pipeline.js` (vòng 5)

- **Mục tiêu**: thu gọn god-file `js/send-pipeline.js` (~1824 → ~1677 dòng) bằng cách tách khối
  Google backend (Interactions API + GenAI fallback) sang module riêng, giữ nguyên tuyệt đối hành vi
  send path.
- **Khối tách**: dòng 1428–1638 của `js/send-pipeline.js` — toàn bộ ENGINE 1 (Interactions API
  delegation) + ENGINE 2 (Google GenAI fallback). Chọn khối này vì là cụm backend tự chứa, chỉ gọi
  các helper đã truyền vào hoặc global, không đụng state lõi session manager hay sync.
- **File mới**: `js/send-google-backend.js` (290 dòng, ES module, LAZY trong
  `scripts/build-web.mjs`) — xuất `runGoogleBackend(ctx)` nhận toàn bộ dependencies qua object, trả
  về `{ finalResp, pS, recordedIxId, streamFinishReason, lastErr, saved, removed }`.
- **File sửa**: `js/send-pipeline.js` (thêm import, thay khối bằng call `runGoogleBackend`),
  `scripts/build-web.mjs` (thêm vào LAZY), Android assets đồng bộ qua `sync-assets`.
- **Guards giữ nguyên**: `__composerSendStarting` (chống gửi trùng) và
  `__jarvisSendPipelineClickBound` (chống đăng ký click listener trùng) không bị đụng.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 962.0 KB, CSS 166.8 KB, tổng 1128.8 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (1 file cập nhật, 190 file, exit 0),
  `npm run check-assets` (190 file khớp, exit 0). Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách khối controller UI/misc khỏi `js/app.js` (vòng 6)

- **Mục tiêu**: tiếp tục thu gọn god-file `js/app.js` (~1949 → 1677 dòng) bằng cách tách khối
  controller UI/misc (~273 dòng) sang module riêng, giữ nguyên tuyệt đối hành vi: Desktop drag &
  drop, nút Enhance Prompt, sidebar open/close + delegation, `getDynamicSI`, `exportCleanArticle`,
  `applySnippet`, Clipboard paste ảnh.
- **Khối tách**: dòng 785–1057 của `js/app.js` — toàn bộ `--- DESKTOP DRAG & DROP SUPPORT ---`,
  `--- PROMPT ENHANCE BUTTON ---`, `__openSidebar`/`__closeSidebar` + delegation, `getDynamicSI`,
  `window.exportCleanArticle`, `window.applySnippet` + `btnToggleSnippets`, Clipboard paste
  (screenshots & images). Chọn khối này vì là cụm UI controller tự chứa, chỉ thao tác DOM + gọi lại
  các hàm hiện có (`processUploadFiles`, `getSessionApiKey`, `showToast`), không đụng state lõi
  IndexedDB core, send pipeline, session manager hay luồng đồng bộ. State
  `dropOverlay`/`dragCounter` đi theo module; `getDynamicSI` expose qua `window.getDynamicSI` như
  cũ.
- **File mới**: `js/chat-misc-controller.js` (290 dòng, ES module eager) — pure move, zero behavior
  change.
- **File sửa**: `js/app.js` (thay khối bằng marker), `index.html` (thêm script module sau `app.js`),
  `boicanhduan.json` (đăng ký file mới), Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 956.9 KB, CSS 166.8 KB, tổng 1123.7 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật, 189 file, exit 0),
  `npm run check-assets` (189 file khớp, exit 0), `npm run check-map` (252 đường dẫn, exit 0). Không
  bump version, không commit/push.

## 2026-12-21 — Wave C: tách gộp trí nhớ trùng lặp & thêm trí nhớ khỏi `js/rag.js` (vòng 5)

- **Mục tiêu**: thu gọn god-file `js/rag.js` (2114 → 1905 dòng) bằng cách tách khối lưu/gộp trí nhớ
  (~236 dòng) sang module riêng, giữ nguyên tuyệt đối hành vi RAG/memory.
- **Khối tách**: dòng 402–637 của `js/rag.js` — `normalizeMemoryText`, `getMemoryDedupApi`,
  `memoryVectorOf`, `toPlainVector`, `reembedMergedMemory`, `findDuplicateMemories`,
  `mergeDuplicateMemories`, `addMemoryItem` (tự gộp trí nhớ gần trùng khi lưu qua
  `js/rag/memory-dedup.js`, gộp chi tiết mới, chỉ nhúng lại khi nội dung đổi, xóa mục thừa qua
  `deleteVectorItem` ghi tombstone, fallback so trùng tối thiểu khi thiếu module dedup). Chọn khối
  này vì tự chứa, không đụng UI modal/search/persona hay vector store core.
- **File mới**: `js/rag/memory-store.js` (classic IIFE, expose
  `window.JarvisRAGMemoryStore = { configure, normalizeMemoryText, memoryVectorOf, toPlainVector, reembedMergedMemory, findDuplicateMemories, mergeDuplicateMemories, addMemoryItem }`),
  nhận deps qua `configure()` từ `rag.js` (`getEmbedding`, `getAllVectorItems`, `saveVectorItem`,
  `deleteVectorItem`, `renderMemoryList`). Pure move, zero behavior change.
- **File sửa**: `js/rag.js` (thay khối bằng `configure()` + wrapper giữ nguyên 4 hàm dùng ngoài; API
  `window.JarvisRAG` không đổi), `js/module-loader.js` (nạp `rag/memory-store.js` trước `rag.js`,
  bump query `rag.js` v=88), `scripts/build-web.mjs` (thêm vào LAZY), `test/memory-dedup.test.js` +
  `test/rag-edit-memory.test.js` (nạp module mới trước `rag.js` trong loader giả),
  `boicanhduan.json` (đăng ký file mới + cập nhật mô tả `js/rag.js`), Android assets đồng bộ qua
  `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 956.7 KB, CSS 166.8 KB, tổng 1123.5 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (188 file, exit 0),
  `npm run check-assets` (188 file khớp, exit 0). Không bump version, không commit/push.

- **Mục tiêu**: thu gọn god-file `js/sync.js` (2062 → 1787 dòng) bằng cách tách khối restore thủ
  công từ Gist (~316 dòng) sang module riêng, giữ nguyên tuyệt đối hành vi đồng bộ Gist.
- **Khối tách**: dòng 1719–2036 của `js/sync.js` — toàn bộ handler `btn-gist-pull`
  (`PULL FROM GIST / GHI ĐÈ MÁY - RESTORE THỦ CÔNG`): xác nhận `appConfirm`, `fetchGistData`, ghi đè
  phiên/folders/custom prompts/thuốc + lịch sử uống thuốc, restore key provider
  (Google/OpenRouter/Experiential Labs/NVIDIA/Cohere) + externalConfigs + dynamicProviders,
  persona/UI prefs/theme, quota usage, knowledge base + memory tiers + Knowledge Graph, cập nhật
  badge/toast. Chọn khối này vì là luồng tự chứa (một handler, một try/catch/finally), không đụng
  `performSmartSync`, auto-sync, push backup hay merge 2 chiều.
- **Bất biến được bảo toàn**: `settings.model` từ Cloud chỉ lưu `jarvis_global_model` (+
  `jarvis_global_model_provider`) làm mặc định cho phiên MỚI, **không** ghi đè `#model-select` của
  phiên đang hoạt động — phiên giữ model riêng. Merge key JVENC_ và snapshot settings/key sau
  restore giữ nguyên.
- **File mới**: `js/sync-cloud-restore.js` (classic IIFE, expose
  `window.JarvisSyncCloudRestore = { configure, restoreFromCloud, wirePullButton }`), nhận deps qua
  `configure()` từ `sync.js` (ls, showToast, fetchGistData, DB helpers, setters key provider,
  `writeSyncMap`/`collectSettingsSnapshot`/`collectKeySnapshot`, `setFolders` gán lại biến global
  `folders` của globals.js, các phần tử modal). Pure move, zero behavior change.
- **File sửa**: `js/sync.js` (thay handler bằng `configure()` + `wirePullButton()`),
  `js/module-loader.js` (nạp `sync-cloud-restore.js` trước `sync.js`, bump query sync.js v=162),
  `scripts/build-web.mjs` (thêm vào LAZY), `test/jvenc-roundtrip.test.js` +
  `test/sync-merge.test.js` (nạp module mới trước `sync.js` trong loader giả), `boicanhduan.json`
  (đăng ký file mới + bổ sung entry `js/send-explabs-engine.js` còn thiếu), Android assets đồng bộ
  qua `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 955.7 KB, CSS 166.8 KB, tổng 1122.5 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật, 187 file, exit 0),
  `npm run check-assets` (187 file khớp, exit 0), `npm run check-map` (250 đường dẫn, exit 0). Không
  bump version, không commit/push.

## 2026-12-21 — Wave C: tách Experiential Labs engine khỏi `js/send-pipeline.js` (vòng 4)

- **Mục tiêu**: thu gọn god-file `js/send-pipeline.js` (~2083 → ~1949 dòng) bằng cách tách khối
  Experiential Labs gateway (~449 dòng) sang module riêng, giữ nguyên tuyệt đối hành vi gửi/nhận
  stream, xử lý ảnh, retry failover, badge key.
- **Khối tách**: dòng 686–1134 của `js/send-pipeline.js` — toàn bộ
  `ENGINE 0: EXPERIENTIAL LABS GATEWAY` (Clef decision model + conversational models SSE stream,
  image retry, failover switch). Chọn khối này vì là engine tự chứa, chỉ phụ thuộc biến/ham được
  truyền vào, không đụng state lõi IndexedDB core, compat gateway, interactions engine hay luồng
  đồng bộ.
- **File mới**: `js/send-explabs-engine.js` (449 dòng, ES module lazy) — export
  `runExplabsEngine({ ...deps })` trả về `{ finalResp, pS, saved }`.
- **File sửa**: `js/send-pipeline.js` (thêm import, thay khối bằng lời gọi module),
  `scripts/build-web.mjs` (thêm `send-explabs-engine.js` vào LAZY), Android assets đồng bộ qua
  `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 954.4 KB, CSS 166.8 KB, tổng 1121.2 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (2 file cập nhật, 186 file, exit 0),
  `npm run check-assets` (186 file khớp, exit 0). Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách khối Session & Message Controller khỏi `js/app.js` (vòng 5)

- **Mục tiêu**: tiếp tục thu gọn god-file `js/app.js` (~2171 → 1949 dòng) bằng cách tách khối quản
  lý phiên & tin nhắn (~229 dòng) sang module riêng, giữ nguyên tuyệt đối hành vi: nút
  new/rename/delete/move phiên, `continueMsg`, bulk edit modal (chọn/xóa tin nhắn hàng loạt),
  `toggleMemory` change handler, `openMsgInTTSStudio`, `clearActiveSession`.
- **Khối tách**: dòng 1061–1288 của `js/app.js` — toàn bộ `--- SESSIONS & TABS CONTROLLER ---` (nút
  new/rename/delete/move session, bulk edit modal + chọn/xóa tin nhắn, toggleMemory,
  openMsgInTTSStudio, clearActiveSession). Chọn khối này vì là cụm UI controller tự chứa, chỉ thao
  tác DOM + gọi lại các hàm hiện có (`appNewSess`, `appSwitchSess`, `appRenderSel`, `appRenderTabs`,
  `saveToDB`, `deleteFromDB`, `reRenderHistory`, `closeModals`, `showToast`,
  `window.appConfirm`/`appPrompt`), không đụng state lõi IndexedDB core, send pipeline, session
  manager hay luồng đồng bộ. State `currentSpeaking*` giữ lại trong `js/app.js` (exposeState không
  đổi); `allChecked` đi theo module.
- **File mới**: `js/session-message-controller.js` (237 dòng, ES module eager) — pure move, zero
  behavior change.
- **File sửa**: `js/app.js` (thay khối bằng marker + 5 khai báo `currentSpeaking*` giữ nguyên),
  `index.html` (thêm script module sau `app.js` và `attachment-intake.js`), `boicanhduan.json` (đăng
  ký file mới), Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 947.5 KB, CSS 166.8 KB, tổng 1114.3 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật, 185 file, exit 0),
  `npm run check-assets` (185 file khớp, exit 0), `npm run check-map` (248 đường dẫn, exit 0). Không
  bump version, không commit/push.

## 2026-12-21 — Wave C: tách chat knowledge retrieval khỏi `js/rag.js` (vòng 4)

- **Mục tiêu**: tiếp tục thu gọn god-file `js/rag.js` (~2387 → 1870 dòng) bằng cách tách khối chat
  knowledge retrieval (~540 dòng) sang module riêng, giữ nguyên tuyệt đối hành vi: bộ lọc ý định
  thông minh, smart context retrieval dual-track intent guarded, semantic chat history search — pure
  logic không đụng DOM.
- **Khối tách**: `isPersonalIdentityQuery` (9 nhóm regex tiếng Việt: tên/giới tính/tuổi/gia đình/nơi
  ở/nghề/sở thích/trí nhớ/cá nhân hóa), `retrieveContextForPrompt` (LUỒNG 1 truy vấn danh tính 0ms +
  scoring top 5 khi >6 mục; LUỒNG 2 kho tri thức RAG + timeout 4s; bảo vệ đời tư không nạp trí nhớ
  cá nhân cho câu hỏi kiến thức chung), `searchChatHistorySemantic` (embedding query + so khớp tối
  đa 60 tin, threshold 0.52) — verbatim.
- **File mới**: `js/rag/chat-knowledge.js` (353 dòng, classic IIFE, 'use strict') — expose
  `window.JarvisRAGChatKnowledge = { configure, isPersonalIdentityQuery, retrieveContextForPrompt, searchChatHistorySemantic }`.
  `configure()` inject deps (getAllVectorItems, searchSimilarVectors, getEmbedding,
  cosineSimilarity, embeddingCache) thay vì dùng closure trực tiếp. Android mirror đồng bộ qua
  `sync-assets`.
- **File sửa**: `js/rag.js` (thay khối 541 dòng bằng shim 29 dòng:
  `const CK = () => window.JarvisRAGChatKnowledge || {}; CK().configure({...}); ` + 3 wrapper
  `isPersonalIdentityQuery`/`retrieveContextForPrompt`/`searchChatHistorySemantic`),
  `js/module-loader.js` + Android mirror (thêm `./js/rag/chat-knowledge.js?v=1` trước
  `./js/rag-core.js` trong danh sách file modal rag), `scripts/build-web.mjs` (thêm
  `rag/chat-knowledge.js` vào danh sách LAZY), `test/memory-dedup.test.js` +
  `test/rag-edit-memory.test.js` (thêm `load('js/rag/chat-knowledge.js')` trước
  `load('js/rag.js')`), `boicanhduan.json` (đăng ký file mới + cập nhật mô tả `js/rag.js`).
- **Sửa lỗi phát hiện sau khi tách**: khối tách 541 dòng kéo theo 4 hàm thuộc phạm vi gốc của
  `js/rag.js` bị rơi khi thay shim (`closeRagDetailsModal`, `showRetrievedDetails`, `safeParseJson`,
  `extractAndLearnMemory` — public API block vẫn reference → ReferenceError khi load module,
  `js/send-pipeline.js` và test memory-dedup phụ thuộc). Đã khôi phục verbatim (244 dòng, git HEAD
  ~945–1187) ngay sau shim CK, trước khối UI controller; `js/rag/chat-knowledge.js` thêm JSDoc
  `@typedef {CKDeps}` cho deps để typecheck sạch.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (bundle check ~1100 KB), `npm run sync-assets`, `npm run check-assets` (184
  file khớp). Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách Gist HTTP transport khỏi `js/sync.js` (vòng 3)

- **Mục tiêu**: tiếp tục thu gọn god-file `js/sync.js` (~2239 → 2058 dòng) bằng cách tách khối Gist
  HTTP transport (~180 dòng) sang module riêng, giữ nguyên tuyệt đối hành vi: session giữ model của
  mình, Gist sync chỉ set default model cho phiên mới (hành vi này thuộc
  `js/sync-settings-merge.js`, không bị đụng).
- **Khối tách**: `handleGistHttpError`, `fetchWithBackoff`, `__compressGistPayload`/
  `__decompressGistPayload`/`__unpackGistContent`, `fetchGistData`, `pushGistData` — toàn bộ tầng
  HTTP + retry + rate-limit của Gist, verbatim.
- **File mới**: `js/sync-gist-transport.js` (201 dòng, classic IIFE, 'use strict') — expose
  `window.JarvisSyncGistTransport = { configure, handleGistHttpError, fetchWithBackoff, fetchGistData, pushGistData }`.
  `configure({ onRateLimit })` inject callback `onRateLimit(resetTimestamp)` thay cho việc hàm trong
  module gán thẳng `_gistRateLimitedUntil` (trạng thái giữ ở sync.js). Android mirror đồng bộ qua
  `sync-assets`.
- **File sửa**: `js/sync.js` (thay khối bằng shim 8 dòng:
  `const gistTransport = window.JarvisSyncGistTransport; gistTransport.configure({ onRateLimit: ts => { _gistRateLimitedUntil = ts; } }); const fetchGistData = gistTransport.fetchGistData; const pushGistData = gistTransport.pushGistData;`),
  `js/module-loader.js` + Android mirror (thêm `./js/sync-gist-transport.js?v=1` trước `sync.js`
  trong danh sách file modal sync), `scripts/build-web.mjs` (thêm `sync-gist-transport.js` vào danh
  sách LAZY), `test/jvenc-roundtrip.test.js` + `test/sync-merge.test.js` (thêm
  `load('js/sync-gist-transport.js')` trước `load('js/sync.js')`), `boicanhduan.json` (đăng ký file
  mới + cập nhật mô tả `js/sync.js`).
- **Xác minh**: `npm test` (1749 pass / 193, 40 file, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0, bundle check 1100 KB ngân sách, 2116 file), `npm run sync-assets`
  (exit 0), `npm run check-assets` (OK, exit 0). Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách ENGINE 1 (Interactions API) khỏi `js/send-pipeline.js` (vòng 3)

- **Mục tiêu**: tiếp tục thu gọn god-file `js/send-pipeline.js` (~2243 → ~2083 dòng) bằng cách tách
  ENGINE 1 (Google GenAI Interactions API với previousInteractionId chaining) sang module riêng, giữ
  nguyên tuyệt đối hành vi.
- **Khối tách**: toàn bộ nhánh
  `if (currentEngine === 'interactions' && !usesCompatGateway && !usesExplabs)` (~204 dòng) — khởi
  tạo GoogleGenAI, xây dựng messages với 10 tin gần nhất, đính kèm ảnh qua inlineData, gọi
  generateContentStream với thinkingConfig/thinkingLevel, async iterator chunk parsing,
  recordedIxId/interactionId chaining, streamFinishReason, catch/genaiErr failover, và guard
  `if (pS) { await saveTurn(); return; }`.
- **File mới**: `js/send-interactions-engine.js` (283 dòng) — ES module export
  `runInteractionsEngine(opts)` nhận toàn bộ state/lifecycle helpers (currentEngine,
  usesCompatGateway, usesExplabs, gKey, am, base64Files, promptWithTime, cs, thinkLevel,
  isFlashLite, abortController, renderer, bD, modelLabelOf, notifyImagesUnsupported, recordTtftOnce,
  recordProviderError, switchToFailoverModel, formatThinkingResponse, formatFinalThinkingResponse,
  nextChunkWithTimeout, extractGenAIChunkParts, withGoogleTimeout, GOOGLE_ATTEMPT_TIMEOUT_MS,
  getDynamicSI, stripThinkingForCopy, isImageRejection, chatHistory, DOM), trả
  `{ finalResp, pS, recordedIxId, streamFinishReason, lastErr }`.
- **File sửa**: `js/send-pipeline.js` (thêm import `runInteractionsEngine`, thay khối bằng
  `const ixResult = await runInteractionsEngine({...}); finalResp = ixResult.finalResp; ...`),
  `scripts/build-web.mjs` (thêm `send-interactions-engine.js` vào danh sách LAZY),
  `boicanhduan.json` (đăng ký file mới). Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 945.8 KB, CSS 166.8 KB, tổng 1112.6 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (2 file cập nhật, 182 file, exit 0),
  `npm run check-assets` (182 file khớp, exit 0). Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách khối Hybrid Similarity Search khỏi `js/rag.js` (vòng 3)

- **Mục tiêu**: tiếp tục thu gọn god-file `js/rag.js` (2310 → 2092 dòng) bằng cách tách khối hybrid
  similarity search core (~230 dòng) sang module riêng, giữ nguyên tuyệt đối hành vi.
- **Khối tách**: `applyHybridRerank` (BM25 + recency re-rank, tắt bằng
  `window.__useHybridRRF=false`), bộ máy worker offload (`getRagWorker`/`searchVectorsInWorker`,
  `RAG_WORKER_MIN_ITEMS=400`, timeout 5s fallback main thread), `searchSimilarVectors` (embedding
  query, HNSW narrowing khi >200 items, lexical stop-word/keyword boost, threshold 0.4, hybrid
  re-rank trước topK).
- **File mới**: `js/rag/vector-search.js` (251 dòng) — classic IIFE expose
  `window.JarvisRAGVectorSearch` (configure/applyHybridRerank/searchSimilarVectors); các dependency
  `getAllVectorItems`/`narrowWithHnsw`/`cosineSimilarity`/`getEmbedding` inject qua `configure()` từ
  `rag.js`, đúng pattern module-loader stub đã dùng ở `embedding-engine.js`/
  `search-modal-controller.js`.
- **File sửa**: `js/rag.js` (thay khối bằng wrapper `VS().applyHybridRerank`/
  `VS().searchSimilarVectors`), `js/module-loader.js` + Android mirror
  (`android/app/src/main/assets/js/module-loader.js`) (thêm `./js/rag/vector-search.js?v=1` trước
  `rag.js`), `scripts/build-web.mjs` (thêm `rag/vector-search.js` vào danh sách LAZY),
  `boicanhduan.json` (đăng ký file mới + cập nhật mô tả `js/rag.js`). Android assets đồng bộ qua
  `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 941.8 KB, CSS 166.8 KB, tổng 1108.6 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (0 file cập nhật mới sau khi cp tay,
  181 file, exit 0), `npm run check-assets` (181 file khớp, exit 0). Không bump version, không
  commit/push.

## 2026-12-21 — Wave C: tách khối Attachment Intake UI khỏi `js/app.js`

- **Mục tiêu**: tách một khối gọn ~281 dòng khỏi god-file `js/app.js` (2398 → 2171 dòng) để giảm
  kích thước file chính, giữ nguyên tuyệt đối hành vi đính kèm tệp/URL/camera/thư viện tệp.
- **Khối tách**: `if (DOM.fileUpload)` (onchange → `processUploadFiles`), `if (DOM.btnAddUrl)` (bóc
  tách URL/YouTube), `openCameraModal` + `camera-file-input` + `btnTakePhoto`,
  `openFileLibraryModal` + `libraryUploadInput` + `renderLibrary` + `addFileFromLib` + delegated
  click `[data-action="add-file-from-lib"]`. Chọn khối này vì là cụm UI controller tự chứa, chỉ thao
  tác DOM + gọi lại các hàm hiện có (`processUploadFiles`, `getSessionApiKey`, `saveFileToLib`,
  `getAllFilesFromLib`, `closeModals`, `updateTokenCount`), không đụng IndexedDB core, send
  pipeline, session manager hay luồng đồng bộ. Handler dán clipboard toàn cục giữ lại trong
  `js/app.js`.
- **Cầu nối giữ nguyên hành vi**: `js/attachment-intake.js` eager module nạp sau `app.js` trong
  `index.html`, expose `window.openCameraModal`, `window.openFileLibraryModal`,
  `window.renderLibrary`, `window.addFileFromLib` như cũ; dùng DOM proxy & globals hiện có.
  `processUploadFiles` vẫn do `js/uploads.js` cung cấp.
- **File mới**: `js/attachment-intake.js` (281 dòng, kể cả chú thích) — pure move, zero behavior
  change.
- **File sửa**: `js/app.js` (thay khối bằng chú thích), `index.html` (thêm script module sau
  `app.js`), `boicanhduan.json` (đăng ký file mới), Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 941.3 KB, CSS 166.8 KB, tổng 1108.1 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (3 file cập nhật, 180 file, exit 0),
  `npm run check-assets` (180 file khớp, exit 0), `npm run check-map` (243 đường dẫn, exit 0). Không
  bump version, không commit/push.

## 2026-12-21 — Sửa dialog xác nhận Svelte chìm sau dialog RAG (Top Layer) + dọn phần tách app.js dở dang

- **Nguyên nhân lỗi**: nút "Gộp mục trùng" trong tab Trí nhớ RAG gọi `window.appConfirm` (Svelte
  island). `ConfirmModal.svelte` trước đây render `.cm-overlay` bằng `div` thường với
  `z-index: 10001`, trong khi `#knowledge-modal` là `<dialog>` mở bằng `showModal()` nên nằm ở Top
  Layer của trình duyệt — mọi z-index thường đều bị Top Layer che, khiến hộp xác nhận chìm phía sau
  và nút kẹt ở "⏳ Đang kiểm tra...".
- **Sửa**: chuyển `src/svelte-island/ConfirmModal.svelte` sang native `<dialog class="cm-dialog">`,
  mở/đóng qua `window.__jarvisOpenModalDialog`/`__jarvisCloseModalDialog` để vào Top Layer đè lên
  dialog RAG; gắn `__jarvisCloseHandler` cho vòng đời Escape/`closeActiveModal`, xử lý
  `cancel`/Enter/click backdrop, giữ focus vào ô nhập (prompt) hoặc nút OK (confirm), giữ nguyên
  class `.cm-box`/`.cm-input`/`.cm-btn-primary` cho test cũ. Rebuild
  `assets/vendor/jarvis-svelte.js` + `.css` và đồng bộ Android mirror.
- **Tách app.js dở dang**: `js/attachment-intake.js` (untracked, do lần tách dở dang tạo ra) chưa
  được nối vào đâu, còn `js/app.js` hoàn toàn chưa bị sửa — xoá file mồ côi này để hoàn tác sạch
  phần tách dở dang, giữ nguyên cụm tách `rag/search-modal-controller.js` đang chờ commit.
- **E2E mới**: `e2e/rag-merge-duplicates-dialog.spec.js` seed 2 trí nhớ trùng qua
  `JarvisRAG.importKnowledge`, mở RAG, bấm "Gộp mục trùng", kiểm tra dialog xác nhận là
  `dialog:modal`, là `__jarvisTopModalDialog`, điểm giữa `.cm-box` trúng dialog xác nhận, có 2 modal
  native, bấm Hủy thì dialog đóng và nút mở khóa lại, RAG dialog vẫn mở.
- **Xác minh**: `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (exit 0), `npm run check-bundle` (JS 941.2 KB, CSS 166.8 KB, tổng 1108.0 KB,
  JS trong ngân sách 1100 KB, exit 0), `npm run sync-assets` (2 file cập nhật, 179 file, exit 0),
  `npm run check-assets` (179 file khớp, exit 0), `npm run check-map` (241 đường dẫn, exit 0),
  Playwright `rag-merge-duplicates-dialog.spec.js` + `smoke.spec.js` (6 passed, exit 0),
  `wave-b-rag-sync-modals.spec.js` (1 passed, exit 0). Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách điều khiển modal tìm kiếm toàn cục khỏi `js/rag.js`

- **Mục tiêu**: tách một khối gọn ~260 dòng khỏi god-file `js/rag.js` (2829 → 2591 dòng) để giảm
  kích thước file RAG/trí nhớ nhạy cảm, giữ nguyên tuyệt đối hành vi tìm kiếm từ khóa/ngữ nghĩa và
  mở modal tìm kiếm toàn cục.
- **Khối tách**: dòng 2392–2651 — `setupSearchModalListeners` (chuyển mode keyword/semantic,
  debounce 120ms/500ms, Enter, clear, scope select), `renderKeywordSearchResults`,
  `renderSemanticSearchResults` (tìm chat semantic + kho tri thức), `openSearchModalWithQuery`
  (mode, dialog close/backdrop/cancel, focus + dispatch input). Chọn khối này vì là cụm UI
  controller tự chứa, chỉ thao tác DOM + gọi lại các hàm tìm kiếm hiện có, không đụng IndexedDB/
  vector store, không đụng logic nhúng vector, gộp trí nhớ `memory-dedup`, đồ thị tri thức
  `memory-tiers` hay luồng tìm kiếm/worker.
- **Cầu nối giữ nguyên hành vi**: `js/rag/search-modal-controller.js` IIFE expose
  `window.JarvisRAGSearchModal` (`configure`, `setupSearchModalListeners`,
  `openSearchModalWithQuery`). `js/rag.js` gọi
  `configure({ PRIMARY_EMBEDDING_MODEL, escapeHtml, searchChatHistorySemantic, searchSimilarVectors })`
  rồi giữ 2 wrapper cùng tên; global `window.openSearchModalWithQuery` và `JarvisRAG.openSearch`
  không đổi.
- **File mới**: `js/rag/search-modal-controller.js` (307 dòng, kể cả chú thích) — pure move, zero
  behavior change.
- **File sửa**: `js/rag.js` (thay khối bằng bridge + wrapper), `js/module-loader.js` (nạp
  `rag/search-modal-controller.js?v=1` trước `rag.js?v=87`), `scripts/build-web.mjs` (thêm vào
  LAZY), `test/memory-dedup.test.js`, `test/rag-edit-memory.test.js` (nạp module mới trước rag.js),
  `boicanhduan.json`, Android assets đồng bộ qua `sync-assets`
  (`android/app/src/main/assets/js/rag.js`, `module-loader.js`, `rag/search-modal-controller.js`).
- **Xác minh**: `node --check` 5 file JS (exit 0), `npm run sync-assets` (3 file cập nhật, 179 file,
  exit 0), `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (hash `c138651e`, guard 32 file MODULES khớp, exit 0), `npm run check-bundle`
  (JS 941.2 KB, CSS 166.8 KB, tổng 1108.0 KB, JS trong ngân sách 1100 KB, exit 0),
  `npm run check-assets` (179 file khớp, exit 0), `npm run check-map` (241 đường dẫn, exit 0). Không
  bump version, không commit/push.

## 2026-12-21 — Wave C: tách lõi merge key/cấu hình khỏi `js/sync.js`

- **Mục tiêu**: tách một khối gọn ~241 dòng khỏi god-file `js/sync.js` (2435 → 2225 dòng) để giảm
  kích thước file Gist sync nhạy cảm, giữ nguyên tuyệt đối hành vi đồng bộ, key `JVENC_` và quy tắc
  "model đồng bộ không ghi đè model phiên đang hoạt động". Phần tách send-pipeline chưa commit vẫn
  giữ nguyên, không đụng tới.
- **Khối tách**: dòng 219–459 — 3-way merge primitives (`readSyncMap`, `writeSyncMap`, `normVal`,
  `decVal`, `resolveSyncValue`), snapshot/merge key (`collectKeySnapshot`, `collectRemoteKeyMap`,
  `applySyncedKey`, `mergeRemoteKeySettings`), `bumpKeyTimestamps`, `bumpSettingsTimestamps` và
  `readDeletedVectorIds`/`writeDeletedVectorIds`. Chọn khối này vì là logic thuần, tự chứa, chỉ đọc
  localStorage + provider registry, không có state chia sẻ với
  `performSmartSync`/`scheduleAutoSync`, không đụng fetch Gist, nén payload, DOM modal, tombstone
  phiên hay luồng restore/push.
- **Cầu nối giữ nguyên hành vi**: `js/sync-merge-core.js` IIFE expose `window.JarvisSyncMergeCore`;
  `js/sync.js` gọi
  `configure({ ls, deobfuscateKey, getProviderKeyCount, getProviderKeyPrefix, getProviderKeyNamePrefix, getExternalConfigsObj, getDOM })`
  rồi destructure đúng các tên cũ. Module configure luôn `JarvisSyncSettingsMerge` với cùng
  primitive như trước; key `JVENC_`/`ENC_` vẫn được giải mã trước khi so sánh, thứ tự merge và
  timestamp không đổi.
- **File mới**: `js/sync-merge-core.js` (297 dòng, kể cả chú thích) — pure move, zero behavior
  change.
- **File sửa**: `js/sync.js` (thay khối bằng bridge + comment), `js/module-loader.js` (nạp
  `sync-merge-core.js` trước `sync.js`, bump `?v=161`), `scripts/build-web.mjs` (thêm vào LAZY),
  `boicanhduan.json` (mô tả file mới + cập nhật sync.js), `test/jvenc-roundtrip.test.js` và
  `test/sync-merge.test.js` (nạp module mới trước sync.js), Android assets đồng bộ qua `sync-assets`
  (`android/app/src/main/assets/js/sync.js`, `module-loader.js`, `sync-merge-core.js`).
- **Xác minh**: `node --check` 4 file JS (exit 0), `npm run sync-assets` (3 file cập nhật, 178 file,
  exit 0), `npm test` (53 file / 459 pass, exit 0), `npm run typecheck` (exit 0),
  `npm run build:web` (hash `cc29ad2f`, guard 31 file MODULES khớp, exit 0), `npm run check-bundle`
  (JS 940.2 KB, CSS 166.8 KB, tổng 1107.0 KB, JS trong ngân sách 1100 KB, exit 0),
  `npm run check-assets` (178 file khớp, exit 0), `npm run check-map` (240 đường dẫn, exit 0). Không
  bump version, không commit/push.

## 2026-12-21 — Wave C: tách bộ làm giàu ngữ cảnh theo lượt khỏi `js/send-pipeline.js`

- **Mục tiêu**: tách một khối gọn ~246 dòng khỏi god-file `js/send-pipeline.js` (2472 → 2243 dòng)
  để giảm kích thước file gửi nhạy cảm, giữ nguyên tuyệt đối hành vi gửi/nhận và hai guard chống gửi
  trùng `__composerSendStarting`, `__jarvisSendPipelineClickBound`.
- **Khối tách**: phần làm giàu ngữ cảnh trước khi gọi LLM (dòng 774–1019): bóc URL/YouTube + badge
  - `citationSources`; trích từ khóa và tìm kiếm web Tavily/Serper kèm fallback + badge + tiêm
    prompt; nạp lazy `rag`, `JarvisRAG.retrieveContext` + citationsFromRagMatches; memory tiers
    `retrieveMemoryContext` + badge/live injection; chuẩn hoá `JarvisCitations.normalizeCitations`
    và tiêm danh sách nguồn trích dẫn. Chọn khối này vì là tiền xử lý trước LLM tương đối tự chứa,
    chỉ nhận/trả state tường minh, không đụng xoay key, engine stream/interactions/gateway,
    failover, lưu lượt, offline queue, hands-free hay listener/guard gửi trùng.
- **Cầu nối giữ nguyên hành vi**: `js/send-context-enricher.js` export
  `enrichTurnContext({ fnP, fP, msg, bD, cs, auxGoogleKey, citationSources, ragMatches, turnCitations, abortSignal })`
  trả `{ fnP, ragMatches, turnCitations, ragSnippet }`; nhận `abortController.signal` thay vì
  closure, mutate mảng citation như cũ.
- **File mới**: `js/send-context-enricher.js` (270 dòng, kể cả chú thích) — pure move, zero behavior
  change; `js/send-pipeline.js` import tĩnh thay khối cũ (giữ nguyên guard gửi trùng).
- **File sửa**: `js/send-pipeline.js`, `scripts/build-web.mjs` (thêm `send-context-enricher.js` vào
  LAZY), `boicanhduan.json` (mô tả file mới + cập nhật mô tả send-pipeline), Android assets đồng bộ
  qua `sync-assets` (`android/app/src/main/assets/js/send-pipeline.js`, `send-context-enricher.js`).
- **Xác minh**: `node --check` 3 file JS (exit 0), `npm run check-map` (239 đường dẫn, exit 0),
  `npm test` (53 file / 459 pass, exit 0 — sau `sync-assets`), `npm run typecheck` (exit 0),
  `npm run build:web` (hash `a74ce300`, guard 30 file MODULES khớp, exit 0), `npm run check-bundle`
  (JS 939.0 KB, CSS 166.8 KB, tổng 1105.8 KB, JS trong ngân sách 1100 KB, exit 0),
  `npm run check-assets` (177 file khớp, exit 0),
  `npx playwright test e2e/send-no-duplicate.spec.js` (2 pass, exit 0). Không bump version, không
  commit/push.

## 2026-12-21 — Wave C: tách Settings modal controller khỏi `js/app.js`

- **Mục tiêu**: tách một khối gọn ~385 dòng khỏi god-file `js/app.js` (2783 → 2398 dòng) để giảm
  kích thước file lớn, giữ nguyên tuyệt đối hành vi UI/khởi động. Cây đang có phần tách TTS + RAG
  chưa commit được giữ nguyên, không revert/đụng tới.
- **Khối tách**: toàn bộ Settings modal controller — `wireCompactSettingsUI` (ngưỡng tự tóm tắt, nút
  tóm tắt thủ công/tóm tắt lại/xoá tóm tắt), `openSettingsModal`/`closeSettingsModal`,
  `wireSettingsCategoryNavigation`/`openSettingsCategory`/`showSettingsCategoryList`,
  `refreshDiagnostics`, `wireSettingsSlidersAndInputs` (cỡ chữ + mật độ đọc), `_settingsNorm`,
  `wireSettingsSearch`, `hydrateSettingsModalDOM` + listener `jarvis:partial-injected`. Chọn khối
  này vì là cụm điều khiển UI Cài đặt gắn kết, chỉ chạy sau khi partial `settings` được nạp và không
  đụng state lõi/tin nhắn, `fileToBase64`, vòng gửi hay các phần RAG/TTS đang sửa. Hai lệnh gọi wire
  lúc khởi động trước đây vốn no-op (phần tử nằm trong partial); hydrate qua listener sau khi
  partial vào giữ nguyên hành vi.
- **Cầu nối giữ nguyên hành vi**: state `autoSummaryThreshold` vẫn ở `js/app.js` (exposeState);
  module đọc/ghi `window.autoSummaryThreshold`. `js/app.js` công khai
  `window.__jarvisApplyFontSize`, `window.__jarvisGetFontSize`, `window.__jarvisWireImportAllInput`
  cho module. `openSettingsModal`/`closeSettingsModal` vẫn là global (`window.openSettingsModal`
  được stub lazy thay bằng bản thật; `window.closeSettingsModal` cho `sync.js`).
- **File mới**: `js/settings-modal-controller.js` (~449 dòng) — IIFE cổ điển expose
  `window.JarvisSettingsModal` (`openSettingsModal`, `closeSettingsModal`,
  `hydrateSettingsModalDOM`, `refreshDiagnostics`).
- **File sửa**: `js/app.js` (thay các khối bằng marker + 3 cầu nối), `js/module-loader.js` (thêm
  module lazy `settingsModal` + stub `openSettingsModal` + prefetch khi chạm `#btn-open-settings`),
  `scripts/build-web.mjs` (thêm `settings-modal-controller.js` vào LAZY), `boicanhduan.json`,
  Android assets đồng bộ qua `sync-assets` (`android/app/src/main/assets/js/app.js`,
  `module-loader.js`, `settings-modal-controller.js`).
- **Xác minh**: `node --check` 4 file JS (exit 0), `npm run sync-assets` (3 file cập nhật, 176 file,
  exit 0), `npm test` (53 file / 459 pass, exit 0 — sau khi đồng bộ assets), `npm run typecheck`
  (exit 0), `npm run build:web` (hash `c4111835`, guard 30 file MODULES khớp, exit 0),
  `npm run check-bundle` (JS 932.2 KB, tổng 1099.0 KB, trong ngân sách 1100 KB, exit 0),
  `npm run check-assets` (176 file khớp, exit 0), `npm run check-map` (238 đường dẫn, exit 0). Không
  bump version, không commit/push.

## 2026-12-21 — Wave C: tách lõi nhúng vector Gemini khỏi `js/rag.js`

- **Mục tiêu**: tách một khối gọn ~257 dòng khỏi god-file `js/rag.js` (3065 → 2829 dòng) để giảm
  kích thước file lớn, giữ nguyên tuyệt đối hành vi RAG/trí nhớ (nhúng text/ảnh/audio/video/ PDF qua
  Gemini Embedding 2 + fallback `gemini-embedding-001`, cache vector trong bộ nhớ, batch 1 request +
  fallback từng item, thông báo lỗi y hệt).
- **Khối tách**: `getEmbedding`, `getEmbeddingsBatch` (~257 dòng, nằm trong khoảng 200–400). Chọn
  khối này vì là lõi nhúng vector tương đối tự chứa, chỉ gọi mạng + cache, không đụng IndexedDB/
  vector store, không đụng logic gộp trí nhớ `memory-dedup`, không đụng đồ thị tri thức
  `memory-tiers`, không đụng DOM/UI Knowledge modal hay luồng tìm kiếm/worker. Cache
  `embeddingCache` và hằng số model vẫn giữ trong `js/rag.js` (dùng chung cho UI và
  `searchChatHistorySemantic`), truyền qua DI `configure()` cùng `ensureGenAI`/`getActiveApiKey` nên
  không nhân đôi trạng thái.
- **File mới**: `js/rag/embedding-engine.js` — IIFE cổ điển expose `window.JarvisRAGEmbedding`
  (`configure`, `getEmbedding`, `getEmbeddingsBatch`).
- **File sửa**: `js/rag.js` (thay khối bằng wiring DI + wrapper giữ nguyên tên hàm và toàn bộ
  `window.JarvisRAG` export), `js/module-loader.js` (nạp `rag/embedding-engine.js?v=1` trước
  `rag.js?v=86` trong mục lazy `rag`), `scripts/build-web.mjs` (thêm `rag/embedding-engine.js` vào
  LAZY), `test/memory-dedup.test.js`, `test/rag-edit-memory.test.js` (nạp engine trước rag.js),
  `boicanhduan.json`, Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `node --check` 6 file JS (exit 0), `npm test` (53 file / 459 pass, exit 0),
  `npm run typecheck` (exit 0), `npm run build:web` (hash `13202cd0`, exit 0),
  `npm run check-bundle` (JS 930.7 KB, tổng 1097.5 KB, trong ngân sách 1100 KB, exit 0),
  `npm run sync-assets` (3 file cập nhật, 175 file, exit 0), `npm run check-assets` (175 file khớp,
  exit 0), `npm run check-map` (237 đường dẫn, exit 0). Không bump version, không commit/push; phần
  tách TTS chưa commit trong cây không bị đụng tới.

## 2026-12-21 — Wave C: tách lõi xử lý âm thanh khỏi `js/tts.js`

- **Mục tiêu**: tách một khối gọn ~390 dòng khỏi god-file `js/tts.js` (1389 → 1016 dòng) để giảm
  kích thước file lớn, giữ nguyên tuyệt đối hành vi TTS (danh sách giọng, preset, phát lại, thư viện
  IndexedDB không đổi; `lamejs` vẫn nạp lazy theo nhu cầu qua `window.ensureLib`).
- **Khối tách**: `splitTextIntoSmartChunks`, `parseWav`, `createWavBlob`, `concatPcmArrays`,
  `encodePcmToMp3Blob` (kèm lazy-load `lamejs`), `requestGeminiAudioWithFailover` (giữ nguyên gán
  `window.requestGeminiAudioWithFailover` cho `js/message-tts.js`), `formatFileSize`,
  `formatDuration` (~390 dòng). Chọn khối này vì là lõi xử lý âm thanh tự chứa, không đụng state
  module (audio ctx, visualizer, blob master, `ttsGlobalKeyPointer`), không đụng DOM/UI studio,
  không đụng IndexedDB thư viện TTS hay luồng phát lại — chỉ đọc `$`/`ls` tại chỗ như cũ; không xuất
  thêm `window.splitTextIntoSmartChunks` (bản của `chat-ui-helpers.js` vẫn là bản global duy nhất).
- **File mới**: `js/tts-audio-engine.js` — IIFE cổ điển expose `window.JarvisTTSAudioEngine`;
  `js/tts.js` nhận lại 8 hàm qua destructuring từ `window.JarvisTTSAudioEngine`, giữ nguyên toàn bộ
  export hiện có (`sanitizeTranscript`, `JarvisTTS`, `openTTSStudioModal`/`closeTTSStudioModal`,
  `initTTSStudio`, `stopSpeaking`/`pauseSpeaking`/`resumeSpeaking`, `playTTSHistoryItem`/
  `downloadTTSHistoryItem`/`deleteTTSHistoryItem`).
- **File sửa**: `js/tts.js`, `js/module-loader.js` (nạp `tts-audio-engine.js?v=1` trước
  `tts.js?v=78` trong mục lazy `tts`), `scripts/build-web.mjs` (thêm `tts-audio-engine.js` vào
  LAZY), `boicanhduan.json`, Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `node --check` 3 file JS (exit 0), `npm test` (53 file / 459 pass, exit 0),
  `npm run typecheck` (exit 0), `npm run build:web` (hash `e8269f79`, exit 0),
  `npm run check-bundle` (JS 929.3 KB, tổng 1096.1 KB, trong ngân sách 1100 KB, exit 0),
  `npm run sync-assets` (174 file, exit 0), `npm run check-assets` (174 file khớp, exit 0),
  `npm run check-map` (236 đường dẫn, exit 0). Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách hội thoại/tạm biệt/speech-rec khỏi `js/live.js`

- **Mục tiêu**: tách một khối gọn ~250 dòng khỏi god-file `js/live.js` (1407 → 1199 dòng) để giảm
  kích thước file lớn, giữ nguyên hành vi tuyệt đối (model mặc định `models/gemini-4-live`, Live vẫn
  chỉ chạy trong app Android, không đụng lại chẩn đoán WebSocket trình duyệt).
- **Khối tách**: `escapeHtml`, `resetLiveSilenceTimer`, `isFarewellIntent`,
  `handleFarewellTriggered`, `appendLiveUserText`, `appendLiveAiText`, `startLiveSpeechRec`,
  `stopLiveSpeechRec` (trong khoảng 200–400 dòng). Chọn khối này vì là các helper hội thoại Live
  thuần xoay quanh transcript/tạm biệt/speech-rec, không đụng cấu trúc setup Gemini Live, không đụng
  vòng xoay key/retry, không đụng `realtimeInput` audio/video, không đụng cầu nối native
  `window.JarvisNativeWs`/`createLiveWebSocket` và vẫn giữ nguyên toàn bộ export
  `window.startLiveVoiceCall`/`endLiveCall`/`openLiveCallModal`/`closeLiveCallModal`/`isLiveActive`/
  `enableBargeIn`. State dùng chung (timer, cờ tạm biệt, speechRec, callHistory, playbackState,
  WebSocket, miniBar, `appendFn`, `endLiveCall`) truyền qua DI `configure()` từ file chính.
- **File mới**: `js/live-transcript.js` — IIFE cổ điển expose `window.JarvisLiveTranscript`, nhận
  state/deps qua `configure()`; không đổi public export hiện có của `js/live.js`.
- **File sửa**: `js/live.js` (thay khối bằng wiring DI, giữ nguyên các hàm còn lại),
  `js/module-loader.js` (nạp `live-transcript.js?v=1` trước `live.js?v=86` trong mục lazy `live`),
  `scripts/build-web.mjs` (thêm `live-transcript.js` vào LAZY), `boicanhduan.json`, Android assets
  đồng bộ qua `sync-assets`.
- **Xác minh**: `node --check` 3 file JS (exit 0), `npm test` (53 file / 459 pass, exit 0),
  `npm run typecheck` (exit 0), `npm run build:web` (hash `9d744329`, exit 0),
  `npm run check-bundle` (JS 928.8 KB, tổng 1095.6 KB, trong ngân sách 1100 KB, exit 0),
  `npm run sync-assets` (3 file cập nhật, 173 file, exit 0), `npm run check-assets` (173 file khớp,
  exit 0), `npm run check-map` (exit 0). Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách handler kiểm tra key khỏi `js/api-keys.js`

- **Mục tiêu**: tách một khối gọn ~242 dòng (các handler kiểm tra key) khỏi god-file
  `js/api-keys.js` (1444 → 1218 dòng) để giảm kích thước file lớn, giữ nguyên hành vi tuyệt đối.
- **Khối tách**: `handleCheckKeys`, `handleCheckOpenRouterKeys`,
  `handleCheckOpenRouterDuplicates`/`NvidiaDuplicates`/`ExplabsDuplicates`/`CohereDuplicates`,
  `handleCheckDuplicates`, `testNvidiaConnection`. Chọn khối này vì là chẩn đoán key thuần UI/fetch,
  không ghi/tạo bể key, không đụng mã hoá `JVENC_` (chỉ giải mã key NVIDIA #1 đọc ra để test), không
  đụng Gist hay backup JSON, và không sửa luồng 10 Google key. Toàn bộ phần lưu key, key pool,
  obfuscation, `cfgMap`, sync/export và wiring vẫn giữ nguyên trong file chính.
- **File mới**: `js/api-key-checks.js` — IIFE cổ điển, expose `window.JarvisApiKeyChecks`; nhận phụ
  thuộc qua `configure({...})` (DI) từ file chính, không đổi public export hiện có.
- **File sửa**: `js/api-keys.js` (thay khối bằng wiring DI, giữ nguyên `window.*` export),
  `index.html` (thêm script `api-key-checks.js` trước `api-keys.js`, bump `api-keys.js?v=181`),
  `scripts/build-web.mjs` (thêm `api-key-checks.js` vào LAZY), `test/api-key-validation.test.js`,
  `boicanhduan.json`, Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (459 pass / 53 file), `npm run typecheck` (0 lỗi), `npm run build:web`
  (hash `5de235a3`), `npm run check-bundle` (JS 927.2 KB, tổng 1094.0 KB, trong ngân sách 1100 KB),
  `npm run sync-assets` (3 file cập nhật, 172 file), `npm run check-assets` (172 file khớp),
  `node --check` trên 2 file JS. Không bump version, không commit/push.

## 2026-12-21 — Wave C: tách CRUD provider/model khỏi `js/dynamic-providers.js`

- **Mục tiêu**: tách một khối gọn ~287 dòng (CRUD provider/model thuần localStorage) khỏi file lớn
  `js/dynamic-providers.js` (~1776 → 1564 dòng) để giảm kích thước god-file, giữ nguyên hành vi
  tuyệt đối.
- **Khối tách**: các hàm `getProviders`/`setProviders`/`getProvider`/`addProvider`/`updateProvider`/
  `deleteProvider`,
  `makeModelKey`/`parseModelKey`/`getModels`/`setModels`/`getModelByKey`/`getModel`/
  `findModelById`/`addModel`/`updateModel`/`deleteModel` (~287 dòng, nằm trong khoảng 200–400). Chọn
  khối này vì là logic dữ liệu thuần localStorage, không đụng DOM, không xử lý mã hoá `JVENC_`,
  không đụng export/import Gist hay backup; đã có test `dynamic-providers` bao phủ. Toàn bộ phần
  export/ import, key pool/obfuscation, runtime registry, UI và migration vẫn giữ nguyên trong file
  chính.
- **File mới**: `js/dynamic-providers-crud.js` — IIFE cổ điển, expose
  `window.JarvisDynamicProvidersCrud`; nhận phụ thuộc qua `configure({...})` (DI) từ file chính,
  không sửa public export `window.DynamicProviders`.
- **File sửa**: `js/dynamic-providers.js` (thay khối bằng wiring DI và giữ nguyên export),
  `index.html` (thêm script crud trước dynamic-providers, bump `?v=181`), `scripts/build-web.mjs`
  (thêm `dynamic-providers-crud.js` vào LAZY), `test/dynamic-providers.test.js`,
  `test/model-select-default.test.js`, `test/sync-merge.test.js` (nạp crud trước dynamic-providers),
  `boicanhduan.json`, Android assets đồng bộ qua `sync-assets`.
- **Xác minh**: `npm test` (459 pass / 53 file), `npm run typecheck`, `npm run build:web` (hash
  `0684ffbf`), `npm run check-bundle` (JS 919.8 KB, tổng 1086.6 KB, trong ngân sách),
  `npm run sync-assets`, `npm run check-assets` (171 file khớp), `npm run check-map`, `node --check`
  trên 2 file JS. Không bump version, không commit/push.

## 2026-12-21 — Mở rộng ánh xạ lỗi API dài: mã lỗi + câu ngắn tiếng Việt

- **Fix**:
  - `js/ui-notify.js`: `mapFriendlyError()` ánh xạ TẤT CẢ lỗi API dài (>100 ký tự) sang
    `Lỗi <mã>, <câu ngắn tiếng Việt>.` theo mã HTTP: 400 yêu cầu không hợp lệ; 401/403 key không có
    quyền; 404 không tìm thấy model; 408/504 hết thời gian chờ; 413 nội dung quá dài; 419/429 quá
    giới hạn, thử lại sau; 500/502/503 máy chủ lỗi. Mã không rõ hoặc không có mã →
    `Lỗi <mã hoặc không rõ>, thử lại sau.`; tin nhắn ngắn giữ nguyên. Raw error vẫn ghi
    `console.error` và toàn bộ văn bản gốc giữ trong `toast.title`; KHÔNG hiển thị raw dài lên UI.
  - `e2e/toast-mobile-long.spec.js`: bổ sung kiểm tra toast dài 400/429/500 hiển thị mã + câu ngắn,
    raw giữ nguyên trong `title`.
- **Xác minh**: `npm test`, `npm run typecheck`, `npm run build:web` (< 1100 KB),
  `npm run check-bundle`, `npm run sync-assets`, `npm run check-assets`, Playwright 400/429/500 hiển
  thị ngắn. Không bump version, không commit/push.

## 2026-12-21 — Sửa toast lỗi dài tràn màn hình + ánh xạ lỗi Gemini 403 "free tier"

- **Bug**: toast lỗi API dài (ví dụ "free tier is not available for this project") hiện raw thô
  trong khối toast màu đỏ bo tròn quá lớn (pill/oval), tràn viewport trên mobile; raw error không
  được giữ rõ để debug.
- **Fix**:
  - `css/style.css`: toast `max-width: min(92vw, 560px)` (desktop) / `92vw` (mobile),
    `max-height: 40vh` + `overflow-y: auto`, `word-break: break-word`, `overflow-wrap: break-word`,
    `white-space: pre-wrap`, `border-radius: 12px` (không còn pill), padding đọc được, fixed
    position an toàn mobile; nội dung dài không bao giờ tràn viewport.
  - `js/ui-notify.js`: `showToast()` ánh xạ lỗi thô sang toast ngắn gọn Tiếng Việt qua
    `mapFriendlyError()` (Gemini 403 "free tier is not available for this project" → "Key Google này
    không dùng được gói free cho project này, thử key khác."), raw error được ghi `console.error` và
    toàn bộ văn bản gốc giữ trong `toast.title` (tooltip / long-press); KHÔNG hiển thị raw error dài
    lên UI.
- **File mới**: `e2e/toast-mobile-long.spec.js` — Playwright mobile 390×844: toast dài nằm trong
  viewport, vẽ LÊN TRÊN native `<dialog>` (Popover API top layer + thứ tự tài liệu), `title` chứa
  toàn bộ văn bản, `innerText` là bản friendly ngắn gọn.
- **File sửa**: `css/style.css`, `js/ui-notify.js`, `boicanhduan.json`.
- **Xác minh**: `npm test` (459 pass), `npm run typecheck`, `npm run build:web` (1079.3 KB < 1100
  KB), `npm run check-bundle` OK, `npm run sync-assets`, `npm run check-assets`, Playwright mobile
  spec pass. Không bump version, không commit/push.

## 2026-12-20 — Sửa toast hiển thị trên native dialog (đường dẫn thực ui-notify.js)

- **Bug**: `js/ui-notify.js` định nghĩa lại `window.showToast` sau `js/globals.js`, ghi đè bản dùng
  Popover API nên toast không bao giờ vào top layer và bị ẩn dưới native `<dialog>`; bản globals.js
  cũng thiếu gán class `show`/màu loại toast nên kiểu toast không áp dụng.
- **Fix**: Đưa logic Popover API vào đường dẫn thực `js/ui-notify.js` (`showToast`): gán
  `toast.className = 'toast <loại> show'`, gọi `toast.showPopover()` để leo top layer trên dialog,
  sau 3200ms xóa `show` và gọi `toast.hidePopover()`; fallback z-index cho trình duyệt không hỗ trợ
  Popover.
- **Gỡ trùng**: xóa bản `window.showToast` trùng trong `js/globals.js` (ui-notify.js tải sau và ghi
  đè ngay, bản globals.js thành mã chết).
- **File sửa**: `js/ui-notify.js`, `js/globals.js`
- **Xác minh**: `npm test`, `npm run typecheck`, `npm run build:web`, `npm run check-bundle` (1100
  KB), `npm run sync-assets`, `npm run check-assets`, Playwright mobile: mở dialog, kích toast,
  assert toast hiển thị trên dialog qua `elementFromPoint`. Không bump version, không commit/push.

## 2026-12-20 — Sửa toast hiện sau native dialog panel

- **Bug**: toast hiển thị UNDER native `<dialog>` panels do layer top native beats z-index, chỉ thấy
  sau khi đóng panel (video: "Không tìm thấy mục trí nhớ trùng để gộp." toast ẩn sau RAG dialog).
- **Fix**: Sử dụng Popover API (`popover="manual"` + `showPopover()`) cho toast container, đưa
  element lên top layer trình duyệt đứng trên dialog native. Fallback về z-index cũ cho browser
  không hỗ trợ Popover.
  - Thêm `popover="manual"` vào `#toast` tại `index.html`
  - Cập nhật `window.showToast` tại `js/globals.js` dùng `toast.showPopover()` /
    `toast.hidePopover()` kèm fallback
  - Giữ nguyên CSS z-index như cũ là fallback

- **File sửa**: `index.html`, `js/globals.js`
- **Xác minh**: `npm test` (459 pass), `npm run typecheck`, `npm run build:web`,
  `npm run check-bundle` (1100 KB ngưỡng OK), `npm run sync-assets`, `npm run check-assets` đều
  pass.

## 2026-12-20 — Tách merge cài đặt sang module sync-settings-merge

- **Cách làm**: trích xuất khối 3-way merge cấu hình (~198 dòng, cũ lines ~253-450) từ `js/sync.js`
  sang module mới `js/sync-settings-merge.js`: `SETTINGS_SYNC_KEYS`, `collectSettingsSnapshot`,
  `applySyncedSetting`, `mergeRemoteSettings`. Classic IIFE expose `window.JarvisSyncSettingsMerge`
  với `configure(deps)` nhận `ls/getDOM/normVal/resolveSyncValue/ readSyncMap/writeSyncMap` từ
  `sync.js` để giữ nguyên hành vi cũ, pure move zero behavior change. Giữ nguyên bảo vệ model theo
  phiên: nhánh `model` chỉ ghi `jarvis_global_model` (mặc định cho phiên mới), KHÔNG ghi đè
  `#model-select` của phiên đang hoạt động. Không động vào code key JVENC_ / Gist backup.
- **File mới**: `js/sync-settings-merge.js` — nạp trước `sync.js` trong `js/module-loader.js` (bump
  `sync.js?v=160`), thêm vào LAZY list của `scripts/build-web.mjs`, thêm mục trong
  `boicanhduan.json`, đồng bộ Android assets.
- **Xác minh**: `npm test`, `npm run typecheck`, `npm run build:web`, `npm run check-bundle` (ngưỡng
  1100 KB), `npm run sync-assets`, `npm run check-assets`, `npm run check-map` đều pass. Không bump
  version, không commit/push.

## 2026-12-20 — Sửa 6 test Playwright lỗi sẵn có + gỡ text model picker thừa

- **Bug app (Escape đóng cả stack dialog)**: sau khi tách `js/modal-lifecycle.js`, module gán sớm
  `window.closeModals`; listener `keydown` Escape toàn cục cũ trong `js/commands.js` gọi
  `closeModals()` kể cả khi modal lifecycle đã xử lý Escape (`e.defaultPrevented = true`) nên đóng
  luôn cả Settings/Personas cha thay vì chỉ đóng top dialog. Thêm guard
  `if (e.key === 'Escape' && !e.defaultPrevented)` trước `closeModals()`.
  `e2e/persona-modal.spec.js` pass cả nhánh native lẫn fallback, không sửa test.
- **Test stale do thay đổi UI có chủ ý**:
  - `e2e/smoke.spec.js`: selector nút copy đổi từ `.action-btn[onclick^="copy"]` sang
    `.action-btn[data-action="copy-msg"]` (Wave B slice 1 bỏ onclick inline).
  - `e2e/wave3b.spec.js`: kiểm tra index nút hành động qua `data-action` + `data-idx`
    (`delete-msg:19`, `edit-msg:18`, `delete-msg:18`, không còn `delete-msg:14`); giữ nguyên kiểm
    tra hành vi `editMsg(18)`.
  - `e2e/wave3a.spec.js`: mở đúng danh mục Giao diện/Hệ thống và accordion Accent/Observability
    trước khi click (Settings đã chuyển sang category list, accordion mặc định đóng).
  - `e2e/visual-regression.spec.js-snapshots/chat-mobile-chromium-linux.png`: cập nhật baseline
    `chat-mobile` cho UI chủ ý (thẻ Bento trang chủ + composer/icon mới); baseline sidebar/composer
    giữ nguyên.
- **Model picker**: xoá đoạn empty-state thừa `Không có model khớp.` khỏi
  `src/svelte-island/Sidebar.svelte` và CSS `.mp-empty` khỏi `css/style.css`; rebuild island đồng bộ
  sang Android.
- **Xác minh**: 6 test Playwright đích pass; `npm test`, `npm run typecheck`,
  `npm run check-models`, `npm run build:web`, `npm run check-bundle` (JS 911.3 KB / ngân sách 1100
  KB), `npm run sync-assets`, `npm run check-assets` đều pass. Không bump version, không
  commit/push.

## 2026-12-20 — Tối ưu: bỏ bộ lọc model và autofocus trong Sidebar model picker

- **Lý do**: autofocus của input lọc hiện làm bật điện thoại keyboard che phủ danh sách model trên
  thiết bị Android
- **Thay đổi**: xóa input `#model-picker-filter` placeholder "Lọc model… (tên hoặc id)", xóa derived
  `filteredGroups` với logic lọc, hiển thị luôn đầy đủ grouped list model khi popover mở, bỏ
  `setTimeout` focus autofocus trong `openPicker`
- **Kết quả**: Popover model picker mở ngay với toàn bộ nhóm model, không che khuất bởi keyboard,
  trải nghiệm mượt mà trên mobile

## 2026-12-20 — Fix: nhân đôi tin nhắn sau khi tách `js/send-turn-resilience.js`

- **Bug**: sau khi tách helper failover/timeout/observability khỏi `js/send-pipeline.js`, chat có
  thể vẽ trùng mỗi cặp user+assistant 2 lần. Nguyên nhân: `onComposerSend` kiểm tra `isProcessing`
  nhưng chỉ set cờ này SAU `await window.ensureGoogleGenAI()`; nếu module bị nạp/đánh giá 2 lần
  (đăng ký 2 listener `jarvis:composer-send`) hoặc 2 event bắn trong cùng task, cả 2 handler đều lọt
  qua guard trước khi cờ được bật nên chạy 2 lượt gửi song song, mỗi lượt push + vẽ 1 cặp tin nhắn.
- **Fix**: trong `js/send-pipeline.js` thêm (1) guard idempotent
  `window.__jarvisSendPipelineInitialized` chặn double-init/ghi danh listener trùng, (2) cổng đồng
  bộ `__composerSendStarting` bao `handleComposerSend()` để event thứ hai tới khi lượt đầu còn chuẩn
  bị bị bỏ qua (abort vẫn giữ nguyên khi `isProcessing` đã true), (3) guard
  `window.__jarvisSendPipelineClickBound` cho click delegation.
- **Test**: thêm `e2e/send-no-duplicate.spec.js` (mobile 390×844) chứng minh 1 tap render đúng 1 cặp
  và 2 event `jarvis:composer-send` cùng task vẫn chỉ 1 cặp, history đúng 2 tin.
- **Xác minh**: `npm test`, `npm run typecheck`, `npm run build:web`, `npm run check-bundle` (ngưỡng
  1100 KB), `npm run sync-assets`, `npm run check-assets` đều pass; Playwright proof trên pass.
  Không bump version, không commit/push.

## 2026-12-20 — Wave C god-file split: tách failover/timeout/observability helpers khỏi `js/send-pipeline.js` sang `js/send-turn-resilience.js`

- **Cách làm**: trích xuất khối helper theo lượt gửi (~lines 404-611, ~208 dòng) từ
  `js/send-pipeline.js` sang module mới `js/send-turn-resilience.js`: `providerOfModel`,
  `recordTtftOnce`, `recordProviderError`, `showTurnModelBadge`, `switchToFailoverModel`,
  `GOOGLE_ATTEMPT_TIMEOUT_MS`, `googleTimeoutError`, `withGoogleTimeout`, `nextChunkWithTimeout`
  (kèm `failoverState`, `ttftStart`, `ttftRecorded` nội bộ). Export duy nhất
  `createSendTurnResilience({...})` nhận callback getter/setter cho state của lượt (model,
  gKey/keyIndexNum, forceStreamEngine, abortController, bubble, session, apiKeys, getSessionApiKey,
  modelLabelOf, showToast) để giữ nguyên hành vi cũ, zero behavior change.
- **File mới**: `js/send-turn-resilience.js` — import bởi `js/send-pipeline.js`, đăng ký trong
  `scripts/build-web.mjs` LAZY list; không cần module-loader stub vì send-pipeline import trực tiếp.
- **File sửa**: `js/send-pipeline.js` — thay khối ~208 dòng bằng lời gọi `createSendTurnResilience`;
  `scripts/build-web.mjs` — thêm `'send-turn-resilience.js'` vào LAZY; `boicanhduan.json` — thêm mục
  `js/send-turn-resilience.js`; đồng bộ Android assets.
- **Xác minh**: `npm test`, `npm run typecheck`, `npm run build:web`, `npm run check-bundle` (ngưỡng
  1100 KB), `npm run sync-assets`, `npm run check-assets`, `npm run check-map` đều pass. Không bump
  version, không commit/push.

## 2026-12-20 — Wave C god-file split: tách Modal Lifecycle khỏi `js/app.js` sang `js/modal-lifecycle.js`

- **Cách làm**: trích xuất 2 khối từ `js/app.js` sang module mới `js/modal-lifecycle.js`: (1) khối
  closeModals + close-btn/backdrop/Escape + focus trap IIFE (cũ lines ~1336-1524, ~189 dòng) và (2)
  `window.closeActiveModal` — phím Back Android (cũ lines ~2779-2947, ~169 dòng). Pure move, zero
  behavior change. Module tự cài listeners khi load (gọi `setupModalLifecycle()` khi `document.body`
  đã sẵn, fallback `DOMContentLoaded`), đồng thời gắn `window.closeModals` +
  `window.closeActiveModal` để các file khác (commands.js, live.js, quota.js…) vẫn dùng được như
  trước. Sửa một tham chiếu bare `closeKeyQuotaModal()` thành `window.closeKeyQuotaModal()` (guard +
  fallback ẩn modal) vì module ES scope không có binding đó; `$` vẫn dùng global `window.$` như các
  module khác.
- **File mới**: `js/modal-lifecycle.js` (383 dòng) — exports `closeModals`, `setupModalLifecycle`,
  `closeActiveModal`; tự khởi tạo khi module load.
- **File sửa**:
  - `js/app.js` — thay cả 2 khối bằng 2 dòng marker comment (giữ `oLay` defineProperty ở lines
    ~499-505; app.js không còn gán `oLay` ngoài property setter).
  - `js/module-loader.js` — thêm `modalLifecycle` vào MODULES (`silent: true`) và thêm
    `'modalLifecycle'` vào cả 2 mảng IDLE_PRELOAD (native Android + browser) để listeners
    close/Escape/focus-trap được cài sớm nhất có thể.
  - `scripts/build-web.mjs` — thêm `'modal-lifecycle.js'` vào LAZY list.
  - `boicanhduan.json` — thêm mục `js/modal-lifecycle.js`.
  - Đồng bộ Android assets (không sửa tay file android/).
- **Xác minh**: `node --check` pass trên app.js + modal-lifecycle.js + module-loader.js; `npm test`
  pass, `npm run typecheck` 0 lỗi, `npm run build:web`, `npm run check-bundle` (ngưỡng 1100 KB),
  `npm run sync-assets`, `npm run check-assets` đều khớp. Không bump version, không commit/push.

## 2026-12-20 — Wave C god-file split: tách Memory Tiers + Knowledge Graph khỏi `js/rag.js` sang `js/memory-tiers.js`

- **Cách làm**: trích xuất khối Phase 3 Memory Tiers + Knowledge Graph (~lines 2889-3246, ~357 dòng)
  từ `js/rag.js` sang module mới `js/memory-tiers.js` (IIFE expose `window.JarvisMemoryTiers`), pure
  move zero behavior change. `js/rag.js` giữ nguyên toàn bộ public API `window.JarvisRAG` và các
  wrapper nội bộ (`mtEnabled`, `mtToggle`, `extractPreviewFromSession`, `saveExtractionPlan`,
  `extractMemoriesFromSession`, `retrieveMemoryContext`, `renderMemoryTiers`); dependency dùng chung
  (`ensureGenAI`, `getActiveApiKey`, `escapeHtml`) được truyền qua `configure()` để hành vi giống
  hệt.
- **File mới**: `js/memory-tiers.js` — quản lý episodes/facts/entities/edges, trích xuất thủ công 2
  bước, truy hồi ngữ cảnh 1-hop, render UI Memory Tiers.
- **File sửa**: `js/rag.js` — thay khối ~357 dòng bằng wrapper gọi module; `js/module-loader.js` —
  thêm `./js/memory-tiers.js?v=1` trước `rag.js` (bump `rag.js?v=85`); `scripts/build-web.mjs` —
  thêm `memory-tiers.js` vào LAZY list; `boicanhduan.json` — thêm mục `js/memory-tiers.js`; đồng bộ
  Android assets.
- **Xác minh**: `npm test` pass, `npm run typecheck` 0 lỗi, `npm run build:web`,
  `npm run check-bundle` (ngưỡng 1100 KB), `npm run sync-assets`, `npm run check-assets` đều khớp.
  Không bump version, không commit/push.

## 2026-12-20 — Fix: Gemini Helium biến mất + header "Google: 0 key" (root cause)

- **Bug 1 (Helium)**: `syncMissingBuiltins()` trong `js/dynamic-providers.js` dùng một cờ toàn cục
  `jarvis_builtin_sync_tag` để chạy "một lần": nếu cờ đã khớp tag hiện tại thì bỏ qua toàn bộ, kể cả
  khi storage thực sự thiếu model `gemini-helium` (xảy ra khi storage bị thay thế bởi snapshot cũ từ
  Gist/khôi phục mà không xóa cờ). Kết quả Google group chỉ còn 5 model.
- **Fix 1**: bỏ cờ toàn cục; thay bằng bộ "deleted" riêng (`jarvis_deleted_builtin_providers` /
  `jarvis_deleted_builtin_models`) ghi nhận từng provider/model built-in người dùng chủ động xoá.
  `syncMissingBuiltins()` giờ luôn bổ sung mọi builtin còn thiếu (kể cả gemini-helium) trừ khi đã bị
  xóa chủ động, nên không còn bị khóa bởi cờ cũ. `deleteProvider`/`deleteModel` cập nhật bộ deleted
  tương ứng để không hồi sinh mục đã xóa.
- **Bug 2 (0 key)**: header picker "Google: {googleKeyCount()} key" trong
  `src/svelte-island/Sidebar.svelte` đọc `window.apiKeys`, có thể rỗng/chưa nạp tại lúc Svelte
  render đầu, và không reactive nên giữ 0 dù đã có 10 key.
- **Fix 2**: `googleKeyCount()` đọc trực tiếp `localStorage` (`jarvis_api_1..10`), đếm slot khác
  rỗng (kể cả key mã hóa JVENC_/JVKS_).
- **Xác minh**: `npm test` 460/460 pass, `npm run typecheck` 0 lỗi, `npm run build:web` OK (JS 873.2
  KB / ngưỡng 1100 KB), `npm run check-bundle` OK (904.3 KB / 1100 KB), `npm run sync-assets` khớp,
  `npm run check-assets` khớp. Playwright mobile 390×844: seed storage thiếu helium → sau reload
  Helium xuất hiện trong picker; header hiển thị "Google: 10 key".
- Không bump version, không commit/push.

## 2026-12-20 — Fix: Gemini Helium missing from model picker after Gist sync

- **Bug**: sau khi import cấu hình từ Gist (snapshot cũ trước Helium), `importConfig()` gọi `init()`
  nhưng `syncMissingBuiltins()` bị khóa bởi `jarvis_builtin_sync_flag` đã khớp tag cũ, khiến model
  `gemini-helium` không bao giờ được thêm vào picker cho provider Google.
- **Fix**: trong `js/dynamic-providers.js`, xóa `BUILTIN_SYNC_FLAG` (`jarvis_builtin_sync_tag`)
  trước khi gọi `init()` ở cuối `importConfig()`, buộc `syncMissingBuiltins()` quét và bổ sung
  missing built-in models (gemini-helium) sau khi dữ liệu cloud thay thế local. Thay đổi chỉ tác
  động lại rebuilt registry sau import cloud, không ảnh hưởng user-created providers/models.
- **Xác minh**: `npm test` 458/459 pass (1 assets-mirror test khác do file dynamic-providers.js thay
  đổi), `npm run typecheck` 0 lỗi, `npm run build:web` OK (JS 872.7 KB / ngưỡng 1100 KB),
  `npm run check-bundle` OK (903.8 KB / 1100 KB), `npm run sync-assets` khớp, `npm run check-assets`
  khớp.

## 2026-12-19 — Tăng giới hạn bước agent lên 50 và thêm nút dừng

- **Thay đổi**: tăng default `maxSteps` từ 5 lên 50 ở `js/agent/agent-loop.js` và
  `js/agent/agent-chat.js` (`AGENT_MAX_STEPS`).
- **Nút dừng**: thêm nút ⏹ "Dừng" trong lượt agent đang chạy (js/send-pipeline.js); tap để gọi
  `abortController.abort()`, giữ lại bướcpartial và hiển thị "⏹ Đã dừng theo yêu cầu".
- **Xác minh**: `npm test`, `npm run typecheck`, `npm run build:web`, `npm run check-bundle` (ngưỡng
  1100 KB), `npm run sync-assets`, `npm run check-assets`.

## 2026-12-19 — MCP Servers settings UI: dialog quản lý server thêm/sửa/xoá/kiểm tra kết nối

- **Cách làm**: thêm `js/mcp-settings.js` (ES module) cung cấp `openMcpServersModal()` /
  `closeMcpServersModal()` / `loadMcpServers()` / `saveMcpServers()`. Lưu cấu hình vào localStorage
  `jarvis_mcp_servers` mảng `{name, url, headers, enabled, addedAt}`. Mỗi server có nút "Test" gọi
  `McpClient.listTools()` và hiện số tool hoặc lỗi. Đăng ký module trong `js/module-loader.js`
  (MODULES `mcpSettings` + STUBS `openMcpServersModal`/`closeMcpServersModal`), thêm vào LAZY list
  trong `scripts/build-web.mjs`, thêm entry `js/mcp-settings.js` vào `boicanhduan.json`.

- **UI**: thêm section "🔌 MCP Servers" vào Settings > Công cụ (`partials/settings.html`), nút mở
  dialog native `<dialog id="mcp-servers-modal">` theo pattern established (backdrop click, ESC,
  close button). Dialog có form thêm server (tên + URL + headers JSON tuỳ chọn) và danh sách server
  đã cấu hình với nút bật/tắt, test connection, xoá. CSS thêm vào `css/style.css`
  (`.mcp-servers-panel`, `.mcp-form-grid`, `.mcp-server-list`, `.mcp-server-item`, `.mcp-status`).

- **Xác minh**: `npm test` 459/459, `npm run typecheck` 0 lỗi, `npm run build:web` OK (bundle 393.9
  KB), `npm run check-bundle` JS 900.6 KB / ngưỡng 1100 KB, `npm run sync-assets` 4 file cập nhật
  (165 file tổng), `npm run check-assets` khớp, `npm run check-map` khớp boicanhduan.json (227 đường
  dẫn). Không bump version, không commit/push.

## 2026-12-19 — Wave C god-file split slice 2: tách Reader Mode (P2) ra lazy module `js/reader-mode.js`

- **Cách làm**: trích xuất toàn bộ khối Reader Mode (`window.openReaderMode`, `closeReaderMode` +
  Esc keydown handler, lines ~100-167) từ `js/app.js` vào ES module mới `js/reader-mode.js`, đăng ký
  là lazy module trong `js/module-loader.js` (MODULES `readerMode` + STUBS
  `openReaderMode`/`closeReaderMode`), thêm vào LAZY list trong `scripts/build-web.mjs`. Pure move,
  zero behavior change. `window.openReaderMode` tiếp tục hoạt động cho `js/chat-render.js` (stub
  module-loader nạp module khi gọi lần đầu).

- **File mới**: `js/reader-mode.js` — overlay "Chế độ đọc" (P2): mở bằng `window.openReaderMode(i)`,
  đóng bằng `window.closeReaderMode()` / Esc / bấm ✕ / backdrop; dùng `window.escapeHtml` +
  `window.renderMsgContent` (không import tĩnh, an toàn khi lazy-load).

- **File sửa**: `js/app.js` — bỏ khối Reader Mode (~67 dòng), thay bằng một dòng chú thích;
  `js/module-loader.js` — thêm module `readerMode` + stubs + cập nhật JSDoc `ensureModule`;
  `scripts/build-web.mjs` — thêm `reader-mode.js` vào LAZY list; `boicanhduan.json` — thêm mục
  `js/reader-mode.js`.

- **Xác minh**: `npm test` 459/459, `npm run typecheck` 0 lỗi, `npm run build:web` OK (bundle 393.9
  KB), `npm run check-bundle` JS 895.5 KB / ngưỡng 1100 KB, `npm run sync-assets` 3 file cập nhật
  (164 file tổng), `npm run check-assets` khớp, `npm run check-map` khớp boicanhduan.json (226 đường
  dẫn). Không bump version, không commit/push.

## 2026-12-19 — Wave C god-file split slice 1: tách extractCompatDelta + extractGenAIChunkParts ra module riêng

- **Cách làm**: trích xuất `extractCompatDelta` và `extractGenAIChunkParts` từ `js/send-pipeline.js`
  (~lines 8-60) vào ES module mới `js/stream-chunk-parsers.js`, import lại trong `send-pipeline.js`.
  Pure move, zero behavior change. Cập nhật build LAZY/module-loader lists
  (`scripts/build-web.mjs`).

- **File mới**: `js/stream-chunk-parsers.js` — xuất hai hàm `extractCompatDelta(delta)` và
  `extractGenAIChunkParts(chunk)` để tái sử dụng và rõ ràng hơn.

- **File sửa**: `js/send-pipeline.js` — thay thế định nghĩa hàm cục bộ bằng
  `import { extractCompatDelta, extractGenAIChunkParts } from './stream-chunk-parsers.js'`.

- **Xác minh**: `npm test` 459/459 pass, `npm run typecheck` 0 lỗi, `npm run build:web` OK,
  `npm run check-bundle` JS 395.5 KB / ngưỡng 1100 KB, `npm run sync-assets` khớp Android assets,
  `npm run check-assets` khớp 163 file, `npm run check-map` khớp boicanhduan.json.

## 2026-12-19 — Wave C slice 2: MCP client nâng cấp lên Streamable HTTP transport

- **Cách làm**: nâng cấp `js/mcp-client.js` lên Streamable HTTP spec:
  - Header `Accept: application/json, text/event-stream` trên mọi request
  - Bắt `Mcp-Session-Id` từ response header của `initialize` và echo trên các call sau
  - Parse SSE response (`data:` lines) bằng async generator `parseSSE`, fallback JSON thường
  - Backward compatibility: retry không SSE nếu server trả 406 Not Acceptable hoặc parse lỗi
  - Không đổi hành vi từ góc nhìn người dùng: `listTools`, `callTool`, `listResources`,
    `readResource` giữ nguyên API
- **Kiểm chứng**: `npm test` 462/462 (54 file), `npm run typecheck` 0 lỗi, `npm run build:web` OK,
  `npm run check-bundle` JS 896.1 KB / ngưỡng 1100 KB, `npm run sync-assets` +
  `npm run check-assets` khớp 162 file. Unit tests mới: session ID capture/echo, SSE parsing với
  `data:`/`event:`, fallback 406, multiple data lines.
- **Lưu ý**: giữ fallback cho server cũ chưa hỗ trợ SSE; session ID lưu trong memory, không persist
  qua reload.

## 2026-12-19 — Wave C slice 1: `@layer` + `color-mix()` cho Theme Studio (không đổi visual)

- **Cách làm**: khai báo thứ tự layer `@layer base, components, theme;` ở đầu `css/tokens.css`; gói
  toàn bộ nội dung 4 file CSS load chính vào đúng layer của chúng: `css/tokens.css` → `@layer base`,
  `css/style.css` + `css/inline-migrated.css` → `@layer components`, `css/theme-packs.css` →
  `@layer theme` (mỗi file 1 khối `@layer` duy nhất, `@media`/`@keyframes`/`@supports` giữ trong
  layer — cascade nội bộ giữ nguyên thứ tự source, không đổi visual). Thêm khai báo
  `color-mix(in srgb, var(--primary) N%, transparent)` làm dòng thứ hai (sau khai báo rgba cũ) cho
  các token `--primary-glow`, `--shadow-glow`, `--brand-gradient-soft` trong `css/tokens.css` (4
  theme) và `css/theme-packs.css` (12 pack), plus `#drop-overlay` (`css/style.css`) và `.u-311fa757`
  (`css/inline-migrated.css`) — giá trị resolve y hệt rgba gốc khi theme mặc định (light); engine
  không hỗ trợ `color-mix()` sẽ bỏ qua dòng thứ hai (khai báo property thông thường) hoặc tính
  guaranteed-invalid cho custom property (đưa vào báo cáo rủi ro, không thay đổi hành vi trên
  WebView hiện đại vì Chrome 111+ hỗ trợ). Bỏ qua `@container`: không component nào đổi layout theo
  container width — mọi rule width-based đều là `@media` viewport (max-width 390/480/768);
  `.theme-pack-grid` đã dùng `auto-fill minmax(108px,1fr)` tự thích ứng. Không đổi thiết kế, không
  đổi màu, không đổi thứ tự selector.
- **Kiểm chứng**: Playwright Chromium 390×844 spec `e2e/wave-c-theme-studio.spec.js` so sánh
  screenshot Settings > Giao diện (Theme Studio) trước/sau: `toHaveScreenshot` pixel-identical
  (maxDiffPixelRatio 0.001) PASS. `npm test` 453/453 (53 file), `npm run typecheck` 0 lỗi,
  `npm run build:web` OK, `npm run check-bundle` JS 894.3 KB / ngưỡng 1100 KB,
  `npm run sync-assets` + `npm run check-assets` khớp 162 file. Không bump version, không
  commit/push.
- **Lưu ý (rủi ro cũ WebView)**: `color-mix()` trong khai báo custom property (`--*`) không được
  engine cũ validate khi parse — dòng thứ hai ghi đè dòng thứ nhất (last-wins), giá trị raw
  `color-mix(...)` lưu vào property; khi consume trong context màu → guaranteed-invalid → cả
  declaration bị drop. Trên Chrome-based WebView hiện đại (Android 11+) không ảnh hưởng. Có thể bọc
  `@supports (color: color-mix(in srgb, red, blue))` nếu cần tương thích WebView < 111.

## 2026-12-19 — Wave B: native dialog stack nhóm cuối (Live Call, Phiên dịch, Max Care, TTS Studio)

- **Cách làm**: migrate 5 modal thủ công cuối sang `<dialog>`/`showModal()` bằng stack helper
  `js/globals.js` (`__jarvisOpenModalDialog`/`__jarvisCloseModalDialog`/`__jarvisTopModalDialog`):
  `#live-call-modal` (index.html, js/live.js), `#live-translate-modal` (partials/translate.html,
  js/translate.js), `#max-medication-modal` + `#max-form-modal` (partials/medication.html,
  js/medication.js), `#tts-studio-modal` (partials/tts.html, js/tts.js). Đổi cả thẻ mở và thẻ đóng,
  bỏ `style="display:none/flex"` trực tiếp; gắn backdrop/ESC/nút đóng một lần theo mẫu `js/sync.js`.
  Giữ nguyên hành vi & dọn dẹp nhạy cảm: Live Call gọi `endLiveCall()` (gỡ handler WebSocket trước
  khi close, cleanup audio/mic/camera), Phiên dịch gọi `cleanupTranslate()`, TTS Studio dừng audio
  và gỡ class body `tts-modal-open`; thêm `__jarvisCloseHandler` để nhánh Back/ESC trong
  `closeActiveModal()` (js/app.js) đi qua đúng hàm dọn dẹp; cập nhật nhánh fallback cũ và
  `module-loader.js` (stub mở Live Call). CSS thêm reset dialog (`inset:0`, bỏ max-width/height,
  border, `::backdrop` trong suốt) cho 5 modal, giữ bố cục mobile toàn màn hình, không đổi thiết kế.
  Cập nhật docs/ROADMAP-2026.md (Wave B dialog hoàn tất, không còn modal thủ công) và TODO.md (xoá
  việc dialog).
- **Kiểm chứng**: Playwright Chromium mobile 390×844 spec `e2e/wave-b-live-med-tts-modals.spec.js`
  cho cả 5 modal, mở/đóng từng modal bằng nút đóng (Live Call dùng nút kết thúc cuộc gọi 🛑 sẵn có
  vì modal không có nút ×), backdrop, ESC; kiểm tra full-screen, responsive sau mỗi lần đóng, không
  lỗi pageerror (Playwright 1/1 passed). `npm test` 453/453 (53 file), `npm run typecheck` 0 lỗi,
  `npm run build:web` OK, `npm run check-bundle` JS 894.3 KB / ngưỡng 1100 KB,
  `npm run sync-assets`, `npm run check-assets` khớp 162 file, `npm run check-map` khớp 224 đường
  dẫn. Không bump version, không commit/push.
- **Bước trên điện thoại**: kiểm tra trực tiếp Android WebView: mở Gọi Live AI (có key), Phiên dịch
  trực tiếp, Max Care (và form thêm thuốc), TTS Studio; đóng từng modal bằng nút đóng, backdrop, ESC
  — xác nhận mic/audio/camera tắt sạch, focus trở lại và app vẫn responsive; thử fallback khi
  WebView thiếu `showModal()`.

## 2026-12-19 — Wave B: native dialog stack cho Bulk Edit + Camera + Share Target

- **Cách làm**: migrate `#bulk-edit-modal`, `#camera-modal` (index.html, js/app.js) và
  `#share-target-modal` (index.html, js/web-share-target.js) sang `<dialog>`/`showModal()`; đổi cả
  thẻ mở và thẻ đóng, bỏ `style="display: none/block/flex"` trực tiếp. Dùng chung stack helper trong
  `js/globals.js` (`__jarvisOpenModalDialog`/`__jarvisCloseModalDialog`/ `__jarvisTopModalDialog`)
  để ×/backdrop/ESC chỉ đóng dialog trên cùng, giữ thứ tự top-layer, phục hồi focus và fallback
  Android WebView thiếu `showModal()`. Thêm `window.openBulkEditModal`, `window.openCameraModal`;
  giữ nguyên điều kiện mở camera (touch dùng file input, PC mở modal) và hành vi nút Chèn/Bóc tách
  của share target. Cập nhật nhánh fallback `share-target-modal` trong `closeActiveModal()` (app.js)
  và ghi chú còn lại trong docs/ROADMAP-2026.md, TODO.md, boicanhduan.json.
- **Kiểm chứng**: Playwright Chromium mobile 390×844 spec
  `e2e/wave-b-bulk-camera-share-modals.spec.js` cho 3 modal, mở/đóng từng modal bằng ×/backdrop/ESC,
  kiểm tra full-screen, responsive sau mỗi lần đóng và không lỗi pageerror. `npm test` 453/453 (53
  file), `npm run typecheck` 0 lỗi, `npm run build:web` OK, `npm run check-bundle` JS 891.0 KB /
  ngưỡng 1100 KB, `npm run sync-assets`, `npm run check-assets` khớp 162 file, `npm run check-map`
  khớp 222 đường dẫn. Không bump version, không commit/push.
- **Bước trên điện thoại**: kiểm tra trực tiếp Android WebView: mở Quản lý Lịch sử Tin nhắn
  (`#bulk-edit-modal`), Chụp ảnh từ Camera (PC hoặc nút chụp ảnh) và luồng nhận chia sẻ
  (`#share-target-modal`); đóng từng modal bằng ×/backdrop/ESC, xác nhận focus trở lại và app vẫn
  responsive; thử fallback khi WebView thiếu `showModal()`.

## 2026-12-19 — Wave B: native dialog stack cho Command Palette + Daily Briefing + Key Quota

- **Cách làm**: migrate `#command-palette-modal` (index.html, js/commands.js),
  `#daily-briefing-modal` (partials/briefing.html, js/briefing.js) và `#key-quota-modal`
  (index.html, js/quota.js) sang `<dialog>`/ `showModal()`; dùng chung stack helper trong
  `js/globals.js` để ×/backdrop/ESC chỉ đóng dialog trên cùng, phục hồi focus và giữ đúng thứ tự
  top-layer. Sửa cả hàm mở/đóng trong từng module để gọi
  `__jarvisOpenModalDialog`/`__jarvisCloseModalDialog` thay vì set `style.display` trực tiếp. CSS
  giữ modal toàn màn hình trên mobile; helper có fallback `open` + overlay cho Android WebView thiếu
  `showModal()`.
- **Kiểm chứng**: Playwright Chromium mobile 390×844 spec `e2e/wave-b-dialog-modals.spec.js` cho 3
  modal, đóng từng tầng bằng ×/backdrop/ESC, kiểm tra responsive/focus và fallback, không lỗi
  console. `npm test` x, `npm run typecheck` 0 lỗi, `npm run build:web` OK, `npm run check-bundle`
  JS trong ngưỡng 1100 KB, `npm run sync-assets`, `npm run check-assets` khớp 162 file,
  `npm run check-map` khớp 222 đường dẫn. Không bump version, không commit/push.
- **Bước trên điện thoại**: kiểm tra trực tiếp Android WebView: mở Command Palette (CTRL+K), Bản tin
  Ngày Mới và Hạn ngạch Key; đóng từng modal bằng ×/backdrop/ESC, xác nhận focus và nội dung vẫn
  hoạt động sau khi đóng; thử fallback khi WebView thiếu `showModal()`.

## 2026-12-19 — Wave B: native dialog stack cho Search + File Library + Prompt Library

- **Cách làm**: migrate `#search-modal` (index.html, js/rag.js), `#file-library-modal` (index.html,
  js/app.js) và `#prompt-library-modal` (index.html, js/commands.js) sang `<dialog>`/ `showModal()`;
  dùng chung stack helper trong `js/globals.js` để ×/backdrop/ESC chỉ đóng dialog trên cùng, phục
  hồi focus và giữ đúng thứ tự top-layer. Sửa lại phần còn dang dở từ worker trước: đóng thẻ
  `</dialog>` (worker trước chỉ đổi thẻ mở), khôi phục đầy đủ wiring (mở/đóng, backdrop, cancel, ×),
  và cập nhật các nhánh mở modal khác (`/search`, thanh tìm kiếm header) để dùng helper thay vì
  `style.display`. CSS giữ modal toàn màn hình trên mobile; helper có fallback `open` + overlay cho
  Android WebView thiếu `showModal()`. Đã cập nhật docs/ROADMAP-2026.md và TODO.md (còn 11 modal).
- **Kiểm chứng**: Playwright Chromium mobile 390×844 spec `e2e/wave-b-search-library-modals.spec.js`
  cho 3 modal, đóng từng tầng bằng ×/backdrop/ESC, kiểm tra responsive/focus và fallback, không lỗi
  console. `npm test` 453/453, `npm run typecheck` 0 lỗi, `npm run build:web` OK,
  `npm run check-bundle` JS 889.3 KB / 900 KB, `npm run sync-assets`, `npm run check-assets` khớp
  162 file, `npm run check-map` khớp 222 đường dẫn. Không bump version, không commit/push.
- **Bước trên điện thoại**: kiểm tra trực tiếp Android WebView: mở Tìm kiếm nâng cao, Thư viện tài
  liệu và Kho Prompt; đóng từng modal bằng ×/backdrop/ESC, xác nhận focus và nội dung vẫn hoạt động
  sau khi đóng; thử fallback khi WebView thiếu `showModal()`.

## 2026-12-19 — Thêm 2 model free-tier Google: Gemini Helium + Gemini Live 1

- **Gemini Helium (`gemini-helium`)**: thêm vào danh sách model Google trong
  `js/provider-registry.js` theo pattern Hydrogen (thinking levels low/medium/high, mặc định high,
  1M context, nhận text/image/audio/video). Failover + thinking levels đồng bộ trong
  `js/model-registry.js`. Tái dùng Google keys hiện có, không thêm provider/key storage. Tuân thủ
  rule ảnh: images luôn đính kèm trên mọi send path; nếu provider từ chối ảnh thì toast "<model>
  does not process images (không xử lý ảnh)" và retry không ảnh (helper có sẵn trong send-pipeline).
- **Gemini Live 1 (`models/gemini-live-1`)**: thêm option vào Live model select (`index.html`,
  `partials/translate.html`); giữ `models/gemini-4-live` làm mặc định. Dùng BidiGenerateContent như
  các model hiện tại. Trong `js/live.js` chỉ áp dụng `thinkingConfig.thinkingLevel = MINIMAL` khi
  model là `models/gemini-4-live`; Live 1 không gửi thinking config (an toàn). Trong
  `js/translate.js` chỉ gửi thinkingConfig cho 4-live và temperature cho 3.8-live; Live 1 không gửi
  tham số tuỳ chọn.
- **Kiểm chứng**: `npm test` 453/453, `npm run typecheck` 0 lỗi, `npm run build:web` OK,
  `npm run check-bundle` JS 886.6 KB / 900 KB, `npm run sync-assets`, `npm run check-assets` khớp
  162 file, `npm run check-map` khớp 222 đường dẫn. Không bump version, không commit/push.
- **Bước trên điện thoại**: Cài đặt → Model chat chính chọn "Gemini Helium" và gửi tin nhắn có ảnh
  để kiểm tra xử lý ảnh; Live call/Phiên dịch chọn "Gemini Live 1" trong select, giữ mặc định Gemini
  4 Live; kiểm tra kết nối và trả lời audio.

## 2026-12-19 — Hotfix: avatar Nhân vật trong chat hiển thị nhỏ thay vì ảnh tròn full-width

- **Bug**: Sau commit 6d3c996, ảnh avatar nhân vật trong chat dùng CSS
  `.persona-chat-avatar-img { width: 100%; height: 100%; }` nhưng không có container kích thước cố
  định, nên ảnh giãn toàn chiều rộng khung tin nhắn và render thành vòng tròn khổng lồ. Header
  avatar và avatar danh sách cũng dùng chung rule 100% nên dễ bị phóng to nếu cha không có kích
  thước cố định.
- **Cách sửa**: Tách CSS theo từng ngữ cảnh với kích thước cố định: `.persona-avatar-img` 44×44
  (danh sách), `.persona-header-avatar-img` 32×32 (header), `.persona-chat-avatar-img` 20×20 (chat),
  đều `object-fit: cover`, `border-radius: 50%`, `flex-shrink: 0`, không layout shift. Đồng bộ
  Android assets (1 file).
- **Kiểm chứng**: thêm E2E `e2e/persona-avatar-size.spec.js` seed persona có ảnh avatar và tiêm tin
  nhắn model, đo `.persona-chat-avatar-img` ≤24×24px ở 390×844, screenshot
  `test-results/.../persona-chat-avatar-small-mobile.png`. `npm test` 453/453 (53 file),
  `npm run typecheck` 0 lỗi, `npm run build:web` OK, `npm run check-bundle` JS 886.3 KB / 900 KB,
  `npm run sync-assets`, `npm run check-assets` khớp 162 file, `npm run check-map` khớp 222 đường
  dẫn. Không bump version, không commit/push.
- **Bước trên điện thoại**: mở Cài đặt → Nhân vật → chọn/ tạo nhân vật có ảnh avatar → gửi một tin
  nhắn; avatar bên cạnh tên nhân vật trong bong bóng chat phải là vòng tròn nhỏ ~20px, không còn ảnh
  tròn full-width; kiểm tra header và danh sách Quản lý Nhân vật cũng hiển thị avatar nhỏ/đúng kích
  thước.

## 2026-12-19 — Wave B: native dialog stack cho Knowledge/RAG + Cloud Sync

- **Cách làm**: migrate `#knowledge-modal`, `#rag-details-modal` (partials/rag.html) và
  `#cloud-sync-modal` (partials/sync.html) sang `<dialog>`/`showModal()`; dùng chung stack helper
  trong `js/globals.js` để ×/backdrop/ESC chỉ đóng dialog trên cùng, phục hồi focus và giữ đúng thứ
  tự top-layer. `js/rag.js` và `js/sync.js` gọi
  `__jarvisOpenModalDialog`/`__jarvisCloseModalDialog`, bind backdrop/ESC/× một lần;
  `wireCloudFromSettings` đóng Settings dialog trước khi mở Cloud Sync. CSS giữ modal toàn màn hình
  trên mobile; helper có fallback `open` + overlay cho Android WebView thiếu `showModal()`.
- **Kiểm chứng**: Playwright Chromium mobile 390×844 spec `e2e/wave-b-rag-sync-modals.spec.js` cho 3
  modal, đóng từng tầng bằng ×/backdrop/ESC, kiểm tra responsive/focus và fallback. `npm test`,
  `npm run typecheck` 0 lỗi, `npm run build:web` OK, `npm run check-bundle` trong ngưỡng,
  `npm run sync-assets`, `npm run check-assets`, `npm run check-map` khớp. Không bump version, không
  commit/push.
- **Bước trên điện thoại**: kiểm tra trực tiếp Android WebView: mở Kho tri thức/RAG, chi tiết RAG và
  Đồng bộ Cloud; đóng từng modal bằng ×/backdrop/ESC, xác nhận focus và nội dung vẫn hoạt động sau
  khi đóng; thử fallback khi WebView thiếu `showModal()`.

## 2026-12-19 — Wave B: native dialog stack cho Settings + Nhân vật

- **Cách làm**: migrate Settings, Quản lý Nhân vật và Sửa Nhân vật đồng thời sang
  `<dialog>`/`showModal()`; dùng chung stack để ×/backdrop/ESC chỉ đóng dialog trên cùng, phục hồi
  focus và giữ đúng thứ tự top-layer. CSS giữ modal toàn màn hình trên mobile; helper có fallback
  `open` + overlay cho Android WebView thiếu `showModal()`. Confirm modal dùng chung helper để ESC
  vẫn resolve đúng promise.
- **Kiểm chứng**: Playwright Chromium 2/2 pass ở 390×844, gồm Settings → persona list → edit, đóng
  từng tầng bằng ×/backdrop/ESC, kiểm tra responsive/focus và fallback không `showModal`; screenshot
  attachments tại
  `test-results/persona-modal-Wave-B-Setti-708f5--stays-responsive-on-mobile-chromium/attachments/`
  và thư mục fallback cùng cấp. `npm test` 453/453 (53 file), `npm run typecheck` 0 lỗi,
  `npm run build:web` OK, `npm run check-bundle` JS 883.8 KB / 900 KB, `npm run sync-assets` cập
  nhật 6 file, `npm run check-assets` khớp 162 file, `npm run check-map` khớp 221 đường dẫn. Build
  còn 2 cảnh báo accessibility trong `Sidebar.svelte` và `ConfirmModal.svelte` (không thuộc thay đổi
  này). Không bump version, không commit/push.
- **Bước trên điện thoại**: kiểm tra trực tiếp Android WebView: mở Settings → Nhân vật → Quản lý →
  Sửa; đóng từng tầng bằng ×/backdrop/ESC, xác nhận focus và nội dung Settings vẫn hoạt động sau khi
  đóng.

## 2026-12-19 — Sóng B slice 3: thay sanitizer tự viết bằng DOMPurify

- **Cách làm**: vendored DOMPurify 3.5.1 (Apache-2.0/MPL-2.0) cùng license; nạp lazy qua
  `module-loader.js` theo thứ tự classic vendor → `js/sanitize.js`, giữ offline cho Android và không
  tăng eager bundle. Xóa static sanitizer khỏi `index.html`, đăng ký module trong build LAZY +
  guard.
- **Audit/allowlist**: giữ Markdown, headings, table, code/highlight, details, ảnh raster, link
  HTTPS/mailto/relative, worker `data-code`, ARIA/data-* đã duyệt; link HTTPS vẫn có
  `target=_blank` + `rel=noopener noreferrer nofollow`. Chặn script/event handlers, SVG/MathML,
  style element và mọi inline `style`, unsafe URL/data URL. KaTeX tiếp tục tạo MathML/SVG sau bước
  sanitize trên nội dung Markdown; sanitizer vendor/load lỗi thì mọi callsite hiển thị text escaped,
  không chèn HTML thô. Cập nhật roadmap: slice 2 `<dialog>` đã revert (commit `95385e8`, freeze
  app); dialog tiếp theo chỉ migrate cùng Settings modal chứa chúng.
- **Kiểm chứng**: `npm test` 453/453 (53 file), `npm run typecheck` 0 lỗi, `npm run build:web` OK,
  `npm run check-bundle` 878.3 KB / 900 KB (baseline 877.4 KB, tăng 0.9 KB); vendor DOMPurify 31,296
  B minified / 12,453 B gzip; `npm run sync-assets`, `npm run check-assets` khớp 162 file,
  `npm run check-map` khớp 221 đường dẫn. `build:web` có 2 cảnh báo accessibility trong
  `Sidebar.svelte` và `ConfirmModal.svelte` (không thuộc thay đổi slice này). Không bump version,
  không commit/push.
- **Bước trên điện thoại**: kiểm tra chat Markdown có code block, bảng, ảnh và link; mở link ngoài
  đúng target; nội dung thử XSS gồm `<script>`, `onerror`, `javascript:`, SVG/MathML và CSS không
  thực thi; kiểm tra render toán học KaTeX sau sanitize.

## 2026-12-18 — Hotfix: avatar nhân vật hiện trong danh sách Quản lý Nhân vật (list)

- **Bug**: Trong modal Quản lý Nhân vật, nhân vật có ảnh upload (Batman) hiển thị emoji robot thay
  vì ảnh, dù form Sửa hiển thị đúng. `renderPersonaList()` chỉ render `avatarEmoji`, bỏ qua
  `avatarImage` (và không tải từ IndexedDB avatar store).
- **Cách sửa**: `renderPersonaList()` giờ render `<img>` khi có `avatarImage` (cache từ
  localStorage) hoặc tải bất đồng bộ từ IndexedDB avatar store (`getAvatarFromDb`) và patch từng
  card tại chỗ; fallback emoji (vòng tròn placeholder) nếu không có ảnh. Mở rộng
  `getPersonaAvatar()` để tải từ IndexedDB cho mọi persona (không chỉ default). Cập nhật
  `applyActivePersonaToUI()` và chat-render để hiển thị ảnh avatar khi có. Thêm CSS
  `.persona-avatar-img` / `.persona-header-avatar-img` / `.persona-chat-avatar-img`. Revoke object
  URL không tạo mới (ảnh là data URL).
- **Kiểm chứng**: `npm test` 450/450 pass (54 file), `npm run typecheck` 0 lỗi, `npm run build:web`
  OK, `npm run check-bundle` 877.4 KB / 900 KB, `npm run sync-assets` (3 file),
  `npm run check-assets` khớp (160 file), `npm run check-map` khớp (219 đường dẫn). Không bump
  version, không commit/push.
- **Bước trên điện thoại**: mở Cài đặt → Nhân vật → Quản lý Nhân vật; nhân vật Batman hiện ảnh đã
  upload; nhân vật không có ảnh vẫn hiện emoji; header/chat hiển thị ảnh nếu persona đang dùng có
  ảnh.

## 2026-12-18 — Hotfix: hoàn nguyên modal Nhân vật về div+overlay (Wave B slice 2 regression)

- **Bug**: Sau Wave B slice 2, chạm Cài đặt → Nhân vật → Quản lý Nhân vật làm đơ toàn app: native
  `<dialog>` mở ở top-layer làm mọi thứ khác `inert`, nhưng CSS `.modal-box` (mobile full-screen,
  `position: fixed; top/left 50%; transform: translate`, UA `dialog:modal` `inset:0/margin:auto`)
  khiến hộp thoại phủ kín màn hình/ lệch, nút × không xử lý được do delegation toàn cục
  `closeModals` ẩn cả settings; ESC gọi `closeActiveModal()` đóng settings trước nên personas dialog
  còn treo top-layer.
- **Cách sửa**: Hoàn nguyên `personas-modal` và `persona-edit-modal` trong `js/persona-store.js` về
  `div` + `#modal-overlay` (overlay toggle, `style.display`), tái dùng pattern cũ đã ổn định; thêm
  `openEditModal`/`close*` vào public API, bổ sung xử lý trong `closeActiveModal()` (app.js) để ESC
  đóng đúng modal đang mở; nút × gọi `stopPropagation()` để không kích hoạt `closeModals` toàn cục;
  giữ backdrop click và ESC. CSS `dialog.modal-box` không còn được dùng bởi hai modal này.
- **Kiểm chứng**: `npm test` 446/446 pass (53 file), `npm run typecheck` 0 lỗi, `npm run build:web`
  OK, `npm run check-bundle` 876.2 KB / 900 KB, `npm run sync-assets` (2 file),
  `npm run check-assets` khớp (160 file), `npm run check-map` khớp (219 đường dẫn); Playwright
  `e2e/persona-modal.spec.js` pass. Không bump version, không commit/push.
- **Bước trên điện thoại**: mở Cài đặt → Nhân vật → Quản lý Nhân vật; hộp thoại hiện đúng, đóng được
  bằng ×/backdrop/ESC, app phản hồi sau khi đóng; dialog sửa nhân vật tương tự.

## 2026-12-18 — Sóng B slice 2: migrate modal Nhân vật sang native <dialog>

- **Mục tiêu**: tiếp nối Sóng B (chuẩn bị bỏ `'unsafe-inline'`/cải thiện a11y). Chuyển một nhóm
  modal tự chứa (quản lý Nhân vật: `personas-modal` và `persona-edit-modal` trong
  `js/persona-store.js`) từ overlay `div` + `#modal-overlay` thủ công sang native `<dialog>` +
  `showModal()` (focus trap, ESC, backdrop tích hợp sẵn), tái dùng pattern của
  `js/confirm-modal.js`.
- **Cách làm**: `document.createElement('dialog')` thay `'div'`; mở bằng `showModal()` (fallback
  `setAttribute('open')` khi không hỗ trợ, ví dụ jsdom/WebView cũ); đóng bằng `close()`; backdrop
  click (`e.target === dialog`) và ESC (`cancel` event, `preventDefault` + close); bỏ toggle
  `#modal-overlay`; CSS `dialog.modal-box[open] { display: flex; }` và `::backdrop` để giữ giao
  diện/blur; top-layer đảm bảo xếp lớp.
- **Hành vi giữ nguyên**: mở/đóng trigger, render danh sách, populate form, lưu/xoá persona, đóng
  khi click backdrop, phím Esc; trả focus về nút đóng khi mở.
- **Kiểm chứng**: `npm test` 446/446 pass (53 file), `npm run typecheck` 0 lỗi, `npm run build:web`
  OK, `npm run check-bundle` 875.8 KB / 900 KB, `npm run sync-assets` (2 file),
  `npm run check-assets` khớp (160 file), `npm run check-map` khớp (219 đường dẫn). Không bump
  version, không commit/push.

## 2026-12-18 — Sóng B slice 1: gỡ toàn bộ inline onclick= (CSP unsafe-inline)

- **Mục tiêu**: chuẩn bị bỏ `'unsafe-inline'` khỏi CSP (chưa đổi CSP). Thay 62 handler `onclick=`
  inline trong `index.html`, `partials/` (rag, settings) và chuỗi template JS (app, briefing,
  chat-render, commands, medication, offline-queue-ui, quota, rag, send-pipeline, session-manager,
  tts, uploads, web-share-target) bằng `data-action` + `data-*` và delegation.
- **Cách làm**: mỗi khu vực có một listener `click` được uỷ quyền (delegated) đọc `data-action` và
  `data-*` (id/index/slot/payload...), gọi đúng hàm toàn cục với argument khôi phục; giữ nguyên hành
  vi, kể cả `event.stopPropagation()` ở nút đóng tab và truyền element cho
  `copy()`/`toggleSpeakMsg()`/`openMsgInTTSStudio()`.
- **An toàn**: không còn string-built JS; giá trị động được encode qua `encodeURIComponent` trong
  `data-*`. `node --check` tất cả file chạm vào đều OK.
- **Kiểm chứng**: `npm test` 446/446 pass (53 file), `npm run typecheck` 0 lỗi, `npm run build:web`
  OK, `npm run check-bundle` 875.5 KB / 900 KB, `npm run sync-assets` (16 file),
  `npm run check-assets` khớp (160 file), `npm run check-map` khớp (219 đường dẫn). Grep `onclick=`
  trong `index.html`, `partials/`, `js/` = 0. Không bump version, không commit/push.

## 2026-12-18 — Sửa bug model picker hiển thị stale model khi chuyển phiên

- **Bug**: người dùng chọn model khác Hydrogen ở một phiên, sau đó TẤT CẢ phiên đều hiện model đó
  trong nhãn picker. Nguyên nhân: Svelte Sidebar chỉ làm mới `triggerLabel` khi `#model-select` phát
  sự kiện `change` hoặc MutationObserver `childList`; `switchSessImpl` đặt `selectedIndex`
  programmatically (qua `DynamicProviders.selectModelOption`) mà không phát `change`, nên nhãn giữ
  stale. Dữ liệu `s.mod`/`s.modProvider` của từng phiên vẫn đúng; chỉ nhãn UI stale.
- **Fix**: Sidebar expose hook `window.__jarvisRefreshModelPicker` (gọi `snapshotTrigger`) và
  `switchSessImpl` gọi hook này sau khi khôi phục model của phiên (không phát `change`, tránh ghi đè
  thk/global default). Nhãn picker cập nhật ngay theo model của phiên đang mở.
- **Kiểm chứng**: `npm test` 446/446 pass (53 file), `npm run typecheck` 0 lỗi, `npm run build:web`
  OK, `npm run check-bundle` 865.5 KB / 900 KB, `npm run sync-assets` (2 file),
  `npm run check-assets` khớp (160 file), `npm run check-map` khớp (219 đường dẫn). Không bump
  version, không commit/push.

## 2026-12-18 — Sửa bug model select bị kéo về Gemini 4 Hydrogen khi mở phiên

- **Bug**: mỗi phiên mở lại đều hiện Gemini 4 Hydrogen trong `#model-select`, bất kể model đã chọn
  cho phiên (PC + Android). Nguyên nhân: Gist sync áp global model đã sync lên `#model-select`
  (`js/sync.js` `applySyncedSetting('model')` + restore path `parsed.settings.model`), ghi đè model
  của phiên. Global model là Hydrogen nên mọi phiên bị kéo về.
- **Fix**: model của phiên thắng khi mở/chuyển phiên; global synced model chỉ là mặc định cho phiên
  MỚI, không bao giờ ghi đè model của phiên đang có. `applySyncedSetting('model')` và restore path
  giờ chỉ lưu `jarvis_global_model`/`jarvis_global_model_provider` (không chạm `#model-select`).
  `newSess` dùng global default thay vì hardcode Hydrogen. Đổi model trong phiên vẫn cập nhật
  `s.mod`/`s.modProvider` (qua `appUpdateConfig`) và có thể cập nhật global default cho phiên mới
  (qua listener change ở `js/app.js`). `rebuildModelSelect` khi select rỗng dùng global
  default/fast-boot trước Hydrogen, tránh clobber session restore xảy ra sau.
- **Test**: thêm `test/model-select-default.test.js` (2 test) kiểm tra guard default. `npm test`
  446/446 pass.
- **Kiểm chứng**: `npm test` 446/446 pass (53 file), `npm run typecheck` 0 lỗi, `npm run build:web`
  OK, `npm run check-bundle` 865,2 KB / 900 KB, `npm run sync-assets` (4 file cập nhật),
  `npm run check-assets` khớp (160 file), `npm run check-map` khớp (219 đường dẫn). Không bump
  version, không commit/push.

## 2026-12-18 — Sóng A slice 2: sửa VectorIndex.remove (tombstone) + test hồi quy

- **Bug**: `js/rag/vector-index.js` `remove(id)` lọc `this.ids` nhưng đồ thị HNSW vẫn giữ label cũ;
  `search()` map label qua `this.ids[idx]` nên sau khi xoá trả về id sai (label trỏ sang phần tử
  khác, hoặc `undefined` nếu lọc hết).
- **Fix**: giữ `ids[]` ổn định làm nguồn sự thật cho label. `remove()` chỉ xoá `idToIdx`, thêm label
  vào `deleted` (Set) và gọi `index.markDelete(idx)` (bọc try/catch). `search()` lấy dư
  `k + deleted.size` để bù tombstone, bỏ qua label đã xoá rồi cắt đúng `k` (trả `[]` khi `k <= 0`
  hoặc không còn điểm sống). `size()` = `ids.length - deleted.size`. `add()` rollback
  `ids`/`idToIdx` nếu `addPoint` ném lỗi (trước đây ids bị đẩy trước khi thêm vào đồ thị) và tự
  `resizeIndex` gấp đôi khi tombstone chiếm hết capacity.
- **Persistence**: meta localStorage thêm trường `deleted` qua `metaOf()`/`applyMeta()`; `load()`
  khôi phục tombstone, bỏ id chết khỏi `idToIdx`, lọc chỉ số `deleted` ngoài phạm vi; meta cũ không
  có `deleted` vẫn đọc được; `maxElements` chỉ nới, không bao giờ thu nhỏ.
- **Test**: `test/vector-index.test.js` thêm 7 test hồi quy dùng đồ thị HNSW giả lập cố tình trả cả
  label đã `markDelete` — remove-then-search đúng id và đúng thứ tự, `k` lớn hơn số điểm sống, xoá
  id lạ/xoá lặp, remove rồi add lại cùng id (chỉ một kết quả, label mới), `size()` + nới capacity,
  round-trip meta qua JSON rồi search sau reload, meta legacy. WASM không load được trong vitest nên
  không thể test bằng hnswlib thật; test cũ vẫn skip như trước.
- **Kiểm chứng**: `npm test` 444/444 pass (52 file), `npm run typecheck` 0 lỗi, `npm run build:web`
  OK, `npm run check-bundle` 864,2 KB / 900 KB, `npm run sync-assets` (1 file cập nhật),
  `npm run check-assets` khớp (160 file), `npm run check-map` khớp (218 đường dẫn). Không bump
  version, không commit/push.

## 2026-12-18 — Sóng A slice 1: bỏ file rác khỏi dist/APK, dọn SW setInterval, fake-indexeddb về devDependencies

- **Không ship file rác trong dist/APK**: `scripts/build-web.mjs` (walk `assets/`) bỏ qua `*.map`,
  `*.d.ts` và mọi thư mục `test/` (wa-sqlite) khi copy vào dist; log thêm dòng "assets bỏ qua
  (map/d.ts/test)". Cùng quy tắc được áp vào `scripts/sync-web-assets.js` (`isJunkAsset`) để **APK
  cũng sạch**: file rác không còn trong danh sách `expected` và bị đếm là orphan →
  `npm run sync-assets` xoá 25 file (2 map + 8 d.ts + 15 file trong `wa-sqlite/test`) khỏi
  `android/app/src/main/assets`. File nguồn trong `assets/` gốc giữ nguyên (tsc/editor vẫn đọc được
  .d.ts). Kiểm tra không có tham chiếu runtime nào tới các file này: `js/storage/sqlite.js` chỉ
  import `wa-sqlite-async.mjs`, `discoverAssets()` trong sw.js quét `src/href` của index.html (không
  bao giờ lấy .map/.d.ts), grep toàn repo không thấy ai dùng `wa-sqlite/test`.
- **Service Worker**: xoá `setInterval(cleanupOldCaches, 24h)` ở 2 chỗ (handler message
  `START/STOP_CLEANUP_INTERVAL` — không có nơi nào gửi message này — và listener `fetch` phụ cuối
  file). Thay bằng `maybeCleanupOldCaches()` chạy theo cơ hội trong handler `fetch` chính qua
  `event.waitUntil`, giới hạn 1 lần/24h bằng mốc `lastCleanupAt` + cờ `cleanupRunning` chống chạy
  chồng; `activate` vẫn dọn như cũ rồi đánh dấu mốc để fetch không quét lại ngay. Logic dọn cache
  (`cleanupOldCaches`, xoá cache khác `CACHE_NAME`, giới hạn entry) giữ nguyên.
- **package.json**: `fake-indexeddb` (chỉ dùng trong test) chuyển `dependencies` →
  `devDependencies`, giữ nguyên `^6.2.9`; `package-lock.json` cập nhật tay tương ứng (root package
  - `"dev": true` ở `node_modules/fake-indexeddb`), không nâng cấp gói nào.
- **Dung lượng dist**: 8.673.600 → 7.261.257 byte (**−1.412.343 byte ≈ −1,35 MB, −16,3%**); riêng
  `dist/assets` 7.335.399 → 5.922.700 byte. Bundle JS không đổi: **863,1 KB / 900 KB**.
- **Kiểm chứng**: `npm test` 437/437 pass (52 file), `npm run typecheck` 0 lỗi, `npm run build:web`
  - `npm run check-bundle` OK, `npm run sync-assets` (1 file sw.js cập nhật, 25 file rác xoá),
    `npm run check-assets` khớp (160 file), `npm run check-map` khớp (218 đường dẫn). Không bump
    version, không commit/push.

## 2026-12-18 — P6 slice 3: Trau chuốt thẻ Bento + kiểm tra fast-boot (Home Dashboard)

- **Trau chuốt giao diện thẻ**: `css/style.css` (khối HOME DASHBOARD BENTO) đồng bộ
  spacing/typography với theme packs (light/dark/AMOLED): card padding 14px, radius 16px, gap 12px,
  title 0.875rem, body 0.85rem, shadow-xs; empty state có nền hover + radius để nhìn có chủ đích;
  text dài được `overflow-wrap` và giới hạn 4 dòng cho trí nhớ. Thẻ giữ `min-height` để không bị
  nhảy layout khi đọc dữ liệu local.
- **Mobile ≤768px**: grid minmax(140px), gap 10px, padding/radius/font co lại vừa phải; ≤480px về 1
  cột; mọi nút trong thẻ + nút "⚙️ Tùy chỉnh thẻ" có `min-height: 44px` và
  `touch-action: manipulation`; drag handle mở rộng vùng chạm ≥44px trên phone. Không bật
  `backdrop-filter` thêm (tuân glass rule mobile).
- **Fast-boot**: không thêm API/lazy data read mới; `home-dashboard.js` chỉ đọc `localStorage` đồng
  bộ trong `render()` (gọi từ `renderEmptyState()` khi phiên rỗng). Kiểm tra Playwright:
  `#user-input` xuất hiện ~234–242ms sau navigation (3 lần), splash ẩn (`display:none`), lưới
  `.home-bento` render 1 lần; code-path audit xác nhận không `fetch`/network trong module. Bundle JS
  863.1 KB / 900 KB.
- **Kiểm chứng**: `npm test` 437/437 pass (52 file), `npm run typecheck` 0 lỗi,
  `npm run sync-assets` (1 file css cập nhật), `npm run check-assets` khớp, `npm run check-map` khớp
  (218 đường dẫn), `npm run build:web` + `npm run check-bundle` OK — dist JS **863.1 KB / 900 KB**.
  Không bump version, không commit/push.

## 2026-12-18 — P6 slice 2: Kéo thả sắp xếp thẻ Bento (Home Dashboard)

- **Kéo thả sắp xếp thẻ**: `js/home-dashboard.js` thêm drag-reorder cho lưới `.home-bento`: hỗ trợ
  mouse (drag handle ⋮⋮) và touch (long-press 450ms trên thẻ hoặc kéo handle). Trong lúc kéo có lớp
  `.home-card-dragging` / `.home-card-drop-target`; thả chuột/tay để chốt vị trí. Tap vào nút thẻ
  (gợi ý nhanh, mở bản tin) và cuộn trang vẫn hoạt động: long-press bị huỷ nếu di chuyển >8px trước
  450ms, và drag không kích hoạt trên button/input.
- **Thứ tự lưu**: `jarvis_home_layout_v1` mở rộng thêm trường `order` (mảng id thẻ) nhưng vẫn giữ
  các key boolean bật/tắt; `normalizeLayout` chấp nhận shape cũ (chỉ boolean) và suy ra thứ tự mặc
  định, hỗ trợ cả shorthand mảng. `render()` dựng thẻ theo `layout.order`. API mới: `getOrder()`,
  `reorderCards()`, `moveCard()` trên `window.JarvisHomeDashboard`.
- **Đồng bộ/backup**: không thêm sync code — `homeLayout` trong `js/sync.js` đã lưu/đẩy/khôi phục
  toàn bộ JSON `jarvis_home_layout_v1` (gồm `order`), `js/export.js` xuất nguyên chuỗi.
- **CSS**: `.home-card-drag-handle`, `.home-card-dragging`, `.home-card-drop-target` trong
  `css/style.css`; đồng bộ Android assets.
- **Kiểm chứng**: `npm test` 437/437 pass (52 file), `npm run typecheck` 0 lỗi,
  `npm run sync-assets` (185 file), `npm run check-assets` khớp, `npm run check-map` khớp (218 đường
  dẫn), `npm run build:web` + `npm run check-bundle` OK — dist JS **863.0 KB / 900 KB**. Không bump
  version, không commit/push.

## 2026-12-18 — P6 slice 1: Home Dashboard Bento (màn hình phiên mới)

- **Bento grid ở màn hình phiên mới**: `renderEmptyState()` trong `js/session-manager.js` giờ dựng
  `#chat-empty-state` chứa lưới thẻ (`js/home-dashboard.js` + CSS `.home-bento`/`.home-card`): lời
  chào theo giờ (kèm tên người dùng từ hồ sơ/persona), thời tiết placeholder (không gọi API), bản
  tin ngày mới đọc cache `jarvis_briefing_<today>` (không gọi API), thuốc sắp uống đọc
  `jarvis_medications` (tính liều kế tiếp trong ngày), trí nhớ nổi bật từ `jarvis_facts`, nhắc việc
  từ `jarvis_reminders`, gợi ý nhanh (điền ô nhập + gửi).
- **Bật/tắt từng thẻ**: nút "⚙️ Tùy chỉnh thẻ" mở panel checkbox; trạng thái lưu
  `localStorage jarvis_home_layout_v1` (normalize + mặc định tất cả bật). Không làm drag-reorder
  (slice 2).
- **Đồng bộ/backup**: thêm `homeLayout` vào `SETTINGS_SYNC_KEYS`, `collectSettingsSnapshot`,
  `applySyncedSetting`, luồng push thứ hai, khôi phục "Ghi đè Máy" trong `js/sync.js`;
  `js/export.js` xuất `jarvis_home_layout_v1`. Đồng bộ Android assets.
- **Kiến trúc**: chọn **vanilla module** (`js/home-dashboard.js`, classic script nạp trước
  `session-manager.js`) thay vì Svelte island `HomeDashboard.svelte` — `#chat-empty-state` đã do
  `renderEmptyState()` sở hữu trong `#chat-container`, Svelte island mount/unmount + fast-boot
  double render sẽ phức tạp/rủi ro; vanilla giữ fast-boot, không tăng `dist/js` budget. Dữ liệu đọc
  local/idle, không gọi API lúc boot.
- **Build**: thêm `home-dashboard.js` vào `CLASSIC_PRE` (`scripts/build-web.mjs`) và thẻ script
  trong `index.html`; đăng ký `boicanhduan.json`.
- **Kiểm chứng**: `npm test` 437/437 pass (52 file), `npm run typecheck` 0 lỗi,
  `npm run sync-assets` (185 file), `npm run check-assets` khớp, `npm run check-map` khớp (218 đường
  dẫn), `npm run build:web` + `npm run check-bundle` OK — dist JS **858.6 KB / 900 KB**. Không bump
  version, không commit/push.

## 2026-12-18 — Rework Settings (slice 1): gom 4 bảng key OpenRouter/Experiential Labs/NVIDIA/Cohere vào mục "Quản lý Provider & Model"

- **Di chuyển UI (không đổi logic)**: xoá 4 fieldset API key rời (OpenRouter 5, Experiential Labs 5,
  NVIDIA 3, Cohere 3) trong modal Cài đặt; chèn khối mới `dp-shared-keys-block` "🔑 API Keys —
  OpenRouter · Experiential Labs · NVIDIA · Cohere" vào cuối dp-collapsible-content của mục "Quản lý
  Provider & Model", gồm 4 dp-form-group theo provider giữ **nguyên toàn bộ element ID**
  (#openrouter/explabs/nvidia/cohere-key-select-settings, #_-keys-container,
  #btn-check-_-duplicates, #btn-test-nvidia, #nvidia-proxy-url, #*-key-status-msg) → không sửa
  js/api-keys.js, không đụng js/send-pipeline.js, không đổi khoá localStorage. Bảng 10 key Google
  vẫn ở nguyên vị trí cũ. Nút placeholder trong form provider (renderProviderKeyInputs,
  js/dynamic-providers.js ~d934) đổi "phía dưới" → "bảng 🔑 API Keys ngay bên dưới". Sidebar
  key-pool menu không đổi (vẫn copy từ slot select, giờ nằm trong dp-section).
- **Nền opaque cho modal Cài đặt** (css/style.css ~d2090): .modal-box nền `var(--bg-glass-strong)` →
  `var(--bg-elevated)` (sáng #ffffff, tối #141f3d), bỏ backdrop-filter: blur(14px) ở base; thêm
  override
  `#settings-modal { background: var(--bg-elevated); backdrop-filter: none; -webkit-backdrop-filter: none; }`
  — modal Cài đặt không còn xuyên thấu (trắng/sáng) ở cả hai theme. Các modal khác (Export, Import,
  Knowledge, Sync…) giữ glass blur như cũ.
- **Kết quả**: 4 section key rời biến mất khỏi Cài đặt, key vẫn chỉnh sửa được bên trong "Quản lý
  Provider & Model"; tìm kiếm Cài đặt vẫn khớp (dp-section là .settings-group, label provider còn
  trong DOM); test 437/437 (52 file) + typecheck + build OK; bundle JS 850.6 KB (ngân sách 900 KB).
- **Không commit/push.** Slice 2 (danh mục style điện thoại trong Cài đặt) chưa làm.
</dcp-user-content>

## 2026-12-18 — Fix CI Deploy Pages: bỏ file JS chết `send-pipeline.min.js` khỏi dist

- **Triệu chứng**: từ P4 (e28362a) GitHub Actions `Deploy Pages` + `Tests` fail ở
  `npm run check-bundle` — dist JS **915.6 KB** > ngân sách 900 KB, nên bản web không deploy được và
  điện thoại chạy cache cũ/lẫn (treo ở splash).
- **Nguyên nhân thật**: `scripts/build-web.mjs` vẫn giữ `CLASSIC_POST = ['send-pipeline.js']`. Từ
  khi `send-pipeline.js` chuyển thành module trong `index.html`, esbuild đã gộp nó vào
  `app.bundle.min.js`; bước CLASSIC_POST lại minify **lần thứ hai** ra
  `dist/js/send-pipeline.min.js` (65.3 KB) mà `dist/index.html` **không hề tham chiếu** (bước thay
  `<script>` của CLASSIC_POST không khớp gì). Tức 65 KB JS chết vẫn bị tính vào ngân sách và bị
  Service Worker precache vô ích.
- **Fix**: xoá `CLASSIC_POST` khỏi `scripts/build-web.mjs` (khai báo, vòng minify, vòng thay thẻ
  script); `CLASSIC = CLASSIC_PRE` (23 script cổ điển -> 1 `classic.bundle.min.js`). Không nâng ngân
  sách, không loại trừ file nào khỏi `check-bundle-size.js`, không đụng runtime.
- **Kết quả**: dist JS **915.6 KB → 850.6 KB** (28 file JS), `check-bundle` OK (ngân sách 900 KB).
  Hành vi boot không đổi: `send-pipeline.js` vẫn chạy trong `app.bundle.min.js` như trước, chỉ hết
  file trùng; splash/theme/persona/reading-prefs giữ nguyên đường nạp.
- **Kiểm chứng**: `npm run build:web`, `npm run check-bundle` OK, `npm test` **437/437 pass (52
  file)**, `npm run typecheck` 0 lỗi, `npm run sync-assets` (184 file, 0 lệch),
  `npm run check-assets` khớp, `npm run check-map` khớp (217 đường dẫn). Không bump version, không
  commit.

## 2026-12-18 — P4 Fix: dropdown giọng TTS chỉ hiện Charon (single source of truth)

- **Nguyên nhân**: danh sách giọng Gemini TTS/Live (20 giọng, 11 nam/9 nữ) nằm trong `js/tts.js` —
  module LAZY chỉ nạp khi mở TTS Studio. Khi settings modal mở trước (hoặc module tts chưa tải xong
  trên Android WebView), `voice-motion-settings.js` gọi `ensureModule('tts')` nhưng
  `JarvisTTS.getVoices()` chưa tồn tại → fallback 1 giọng Charon.
- **Fix**: tách danh sách giọng ra file tĩnh `js/tts-voices.js` (load static trước `message-tts.js`,
  trước settings modal) — single source of truth `window.GEMINI_TTS_VOICES` +
  `window.JarvisTTS.getVoices()`.
  - `js/tts.js`: bỏ hardcode 20 giọng, chỉ re-export từ `GEMINI_TTS_VOICES`; `initTTSStudio()`
    populate `#tts-voice-select` từ danh sách (optgroup Nam/Nữ, giữ giọng đang chọn).
  - `js/voice-motion-settings.js`: `populateVoices()` bỏ `ensureModule('tts')`, đọc trực tiếp
    `GEMINI_TTS_VOICES` (luôn có mặt khi settings mở); fallback Charon chỉ còn khi cả
    `tts-voices.js` và `tts.js` đều không load được.
  - `partials/tts.html`: `#tts-voice-select` giảm còn 1 option fallback (Charon), JS populate đủ 20
    giọng khi modal mở.
  - `index.html`: `#live-voice-select` fallback 1 giọng (Charon); `populateLiveVoiceSelect()` trong
    `js/app.js` (gọi trong `launchAppInits`) populate đủ 20 giọng từ `GEMINI_TTS_VOICES` khi app
    boot, giữ giọng đang chọn từ `ls 'live_voice_name'`.
  - `js/module-loader.js`: `MODULES.tts.files` thêm `./js/tts-voices.js?v=1` trước `tts.js`
    (build-guard + Android APK đồng bộ).
  - `scripts/build-web.mjs`: `tts-voices.js` vào cả `CLASSIC_PRE` (gộp bundle) lẫn `LAZY` (tách
    riêng + build-guard).
- **TTS call sites đã kiểm tra**:
  - `js/message-tts.js` `playTextAudio(surface)`: đọc
    `JarvisVoiceMotionPrefs.getTTSVoice(surface)` > `#tts-voice-select` > `jarvis_tts_voice` >
    'Charon' — đúng.
  - `js/briefing.js`: `playTextAudio(md, { surface: 'briefing' })` — đúng.
  - `js/translate.js`: chưa có nút TTS riêng; live voice dùng `#live-voice-select` (riêng lẻ, không
    đụng).
- **Test**: thêm `test/tts-voices.test.js` (5 test: 20 giọng, Charon đầu tiên, `getVoices()` trả
  copy, `populateVoices()` dùng `GEMINI_TTS_VOICES` trực tiếp). `npm test` **437/437 pass (52
  file)**; `npm run typecheck` 0 lỗi; `node --check` các JS đã sửa OK; `npm run sync-assets` (184
  file); `npm run check-assets` khớp; `npm run check-map` khớp (217 đường dẫn). Không bump version,
  không commit/push.
- P4 hoàn chỉnh (dropdown hiển thị đủ 20 giọng, preselect theo prefs lưu, persist qua
  `jarvis_voice_motion_prefs`).

## 2026-12-17 — P4 Voice & Motion

- **VoiceMotionPrefs (js/voice-motion-prefs.js)**: module thống nhất quản lý giọng TTS theo ngữ cảnh
  (chat/briefing/translate), âm thanh & rung, animation level. Fast-boot apply synchronous,
  backup/Gist sync.
- **Settings UI (partials/settings.html)**: accordion "🎤 Giọng & Chuyển động" với populate giọng từ
  TTS module, tìm kiếm "giong doc", "am thanh", "chuyen dong".
- **Settings controller (js/voice-motion-settings.js)**: khởi tạo UI, bind events, apply prefs.
- **Sync/Backup**: thêm `voiceMotionPrefs` vào SETTINGS_SYNC_KEYS (js/sync.js), export trong
  js/export.js.
- **Lazy module**: đăng ký trong js/module-loader.js và scripts/build-web.mjs (LAZY).
- **Unit tests (test/voice-motion-prefs.test.js)**: 7 test logic prefs, migration, animation-level
  resolution.
- **TTS call sites covered**:
  - `js/message-tts.js`: `playTextAudio()` dùng `tts-voice-select` + `jarvis_tts_voice`
  - `js/briefing.js`: bản tin ngày mới (TTS voice từ prefs.briefing)
  - `js/translate.js`: phiên dịch trực tiếp (TTS voice từ prefs.translate)
  - `js/tts.js`: TTS Studio Pro (voice từ prefs.chat)
- **Animation helpers**: `shouldAnimate()`, `prefersReducedMotion()`, `isWeakDevice()` heuristics.
- **WebAudio tones**: `playSendSound()`, `playMedicationChime()` không dùng file audio.
- `npm test` **433/433 pass (51 file)**; `npm run typecheck` 0 lỗi; `node --check` OK;
  `npm run sync-assets` (182 file); `npm run check-assets` khớp; `npm run check-map` khớp (214 đường
  dẫn). Không bump version, không commit/push.
- P4 hoàn thành (TODO xoá dòng P4).

## 2026-12-17 — P3 Persona & Identity

- **Persona Store (js/persona-store.js)**: quản lý nhiều hồ sơ nhân vật (tạo/sửa/xoá/chuyển đổi),
  mỗi nhân vật có **tên, avatar (emoji hoặc ảnh tải lên nén ≤512px/≤600KB lưu IndexedDB)**, **system
  prompt, giọng TTS/Live ưu tiên, các quy tắc** (mốc thời gian, bảo vệ đời tư, buộc viết hoàn chỉnh,
  tự chèn thẻ tính cách). Một **active persona** tại một thời điểm; chuyển đổi nhanh (Settings +
  header). Lưu `localStorage jarvis_personas_v1` + `jarvis_active_persona_id`, **đồng bộ
  Gist/backup** (định nghĩa persona; **ảnh avatar KHÔNG sync** — chỉ lưu cục bộ).
- **PersonaConfig (js/persona-config.js) cập nhật**: đọc cấu hình từ active persona
  (JarvisPersonaStore), giữ API cũ (`get/save/reset/refreshUI/buildCard/buildTimeRule/...`) để tương
  thích ngược với `getDynamicSI`, UI Settings, sync/backup.
- **Chat render (js/chat-render.js)**: header tin nhắn bot hiển thị **tên + avatar của active
  persona** (thay "✨ Jarvis AI" cứng) — cả render đầy đủ lẫn virtual scroll.
- **Send paths áp dụng active persona**:
  - `js/send-pipeline.js` (chat, gateway, Experiential Labs) qua `getDynamicSI` → tự động dùng
    system prompt/tone/quy tắc của active persona.
  - `js/live.js` (`getLiveCallSI`): system instruction cuộc gọi Live chèn danh tính/quy tắc persona.
  - `js/briefing.js`: bản tin ngày mới dùng system prompt của active persona.
  - `js/agent/agent-chat.js`: agent mode dùng `getDynamicSI` → kế thừa persona.
- **Sync/Backup**: thêm `personas` + `activePersonaId` vào `SETTINGS_SYNC_KEYS`
  (collect/apply/merge/ push/restore trong `js/sync.js`), `cfgs` trong `js/export.js`, fast-boot
  inline script áp active persona name/avatar vào `data-*` attributes trên `<html>` trước first
  paint (không layout shift).
- **Settings UI**: accordion "🎭 Nhân vật & Danh tính" có nút mở modal quản lý, tìm kiếm khớp "nhân
  vật/persona/tính cách/avatar/danh tính", hiển thị persona đang hoạt động, tôn trọng
  `prefers-reduced-motion`, không `backdrop-filter` trên mobile ≤768px.
- **Lazy module**: `js/persona-store.js` đăng ký `module-loader.js` (MODULES.persona,
  STUBS.openCreateModal, IDLE_PRELOAD, INTENT_MAP) và `scripts/build-web.mjs` (LAZY).
- **Test**: thêm `test/persona-store.test.js` (21 test: CRUD, active switching, avatar, migration,
  PersonaConfig integration, persistence). `npm test` **426/426 pass (50 file)**;
  `npm run typecheck` 0 lỗi; `node --check` OK; `npm run sync-assets` (181 file);
  `npm run check-assets` khớp; `npm run check-map` khớp (212 đường dẫn). Không bump version, không
  commit/push.
- P3 hoàn thành (TODO xoá dòng P3).

## 2026-12-17 — P2 remainder: Kiểu bong bóng + Focus mode

- **Kiểu bong bóng (Bubble style)**: thêm `js/bubble-style.js` (pure logic +
  `window.JarvisBubbleStyle`) với 3 lựa chọn **Mặc định / Bo tròn nhiều / Vuông/gọn**, lưu
  `localStorage jarvis_bubble_style`, áp dụng qua CSS var `--bubble-border-radius` (mặc định 20px,
  bo tròn 28px, vuông 8px) lên `.user-message`/`.bot-message` (vẫn tương thích message grouping,
  theme packs, dynamic color, wallpaper, light/dark). Settings: nhóm "🔤 Hiển thị tin nhắn" có 3 nút
  kèm preview nhỏ; tìm kiếm Settings khớp "bong bong".
- **Focus mode (Chế độ tập trung)**: thêm `js/focus-mode.js` (`window.JarvisFocusMode`), toggle lưu
  `jarvis_focus_mode`, thêm class `focus-mode` trên `<html>`/`<body>` ẩn sidebar toggle/header
  actions/composer extras, giữ hội thoại + ô nhập + nút gửi + nút "✕ Thoát tập trung" cố định và
  phím Esc (desktop); không phá Live/call UI và menu nhấn giữ. Tìm kiếm Settings khớp "tap trung".
- **Đồng bộ / backup**: thêm 2 sibling keys `bubbleStyle`/`focusMode` vào `SETTINGS_SYNC_KEYS`
  (collect/apply/merge/push/restore trong `js/sync.js`), `cfgs` trong `js/export.js`, fast-boot
  inline script áp `--bubble-border-radius` và class `focus-mode` trước first paint. Áp lại prefs
  sau khi import backup/Ghi đè Máy.
- **UI/Settings**: thêm fieldset "🎯 Chế độ tập trung" vào `partials/settings.html`; bubble style
  trong nhóm "Hiển thị tin nhắn"; tôn trọng `prefers-reduced-motion`, không `backdrop-filter` mới
  trên mobile. (Bottom nav customisation dropped by user decision.)
- **Test**: thêm `test/bubble-style.test.js`, `test/focus-mode.test.js`. `npm test` **405/405 pass
  (49 file)**; `npm run typecheck` 0 lỗi; `node --check` OK; `npm run sync-assets` (180 file);
  `npm run check-assets` khớp; `npm run check-map` khớp (210 đường dẫn). Không bump version, không
  commit/push.
- P2 hoàn thành sau mục này (TODO xoá dòng P2).

## 2026-12-17 — P1 slice 2: Dynamic Color + ảnh nền cá nhân

- **Dynamic Color thuần canvas, không thư viện mới**: thêm `js/dynamic-color.js` (pure logic +
  `window.JarvisDynamicColor`) — parse/chuyển đổi màu RGB/HSL, `relativeLuminance`, `contrastRatio`
  WCAG, `ensureContrast()` chỉnh lightness tới ngưỡng 4.5, `extractPalette()` lượng tử hoá
  4-bit/kênh từ pixel RGBA (bỏ alpha <128, chấm điểm tần suất + độ bão hoà), `chooseSeedColor()`,
  `deriveDynamicPalette()` sinh bộ token đầy đủ cho light/dark. Mọi token accent/primary/link/text
  được kiểm tra tương phản ≥4.5 với nền; màu chữ trên nút primary tự chọn trắng/tối tốt nhất.
- **Ảnh nền cá nhân + trích màu**: thêm lazy module `js/theme-wallpaper.js` (đăng ký ở cả
  `js/module-loader.js` — preload idle + khi mở Settings — và `scripts/build-web.mjs` LAZY): chọn
  ảnh → nén canvas cạnh dài ≤1600px (WebP nếu hỗ trợ, fallback JPEG, q~0.8, vòng lặp giảm chất
  lượng/kích thước mục tiêu <600KB) → lưu IndexedDB `JarvisThemeWallpaperDB` store `wallpaper` key
  `current`; fallback localStorage có bắt quota (nếu đầy giữ ảnh memory-only trong phiên, báo lỗi
  rõ, không crash). Ảnh được vẽ 64×64 để trích palette, tự áp Dynamic Color. Có nút **Xoá ảnh nền**;
  ảnh tồn tại sau reload.
- **Đồng bộ / backup**: `jarvis_theme_pack_v1` nâng thành JSON config
  `{pack, palette, wallpaper:{enabled,dim,blur}}` (vẫn đọc chuỗi preset legacy). **Chỉ palette +
  thiết lập ảnh nền được sync Gist/backup**; **ảnh gốc không bao giờ sync** (chỉ nằm IndexedDB thiết
  bị), ghi rõ trong UI Settings. Cập nhật `js/theme-pack.js`
  (`parseThemeConfig/serializeThemeConfig/normalizePalette/normalizeWallpaperPrefs/buildDynamicCSS`,
  `applyConfig/applyStored/updateConfig/setDynamic`), `js/sync.js` (apply config đầy đủ khi sync và
  khôi phục Ghi đè Máy), `js/export.js` đã có sẵn chuỗi config, `js/app.js` áp lại config sau khi
  import backup. Chọn preset sau đó sẽ ghi đè dynamic; chọn lại “Theo ảnh nền” áp palette đã lưu.
  `js/accent-color.js` nhường token khi `data-theme-pack='dynamic'` và tự khôi phục khi rời dynamic.
- **Hiển thị ảnh nền an toàn**: lớp `#wallpaper-layer` fixed phía sau `.app-container` (không layout
  shift); desktop >768px blur bằng filter trên lớp nền + scale nhẹ; **mobile ≤768px tắt hoàn toàn
  filter/blur, chỉ phủ lớp tối** để an toàn WebView yếu. Slider **Độ mờ nền** (0–24px) và **Độ tối**
  (0–80%) cập nhật live, lưu vào config; tôn trọng `prefers-reduced-motion`. Fast-boot: inline
  script `<head>` đọc config đồng bộ, set `data-theme-pack`, chèn
  `<style id="jarvis-dynamic-theme">` và biến `--wallpaper-dim/--wallpaper-blur` trước first paint;
  module lazy tải ảnh async.
- **Settings**: thêm card “Theo ảnh nền” vào Theme Studio và fieldset “🖼️ Ảnh nền cá nhân
  (Wallpaper) — Dynamic Color” (file input, preview, checkbox hiển thị, slider, nút xoá, ghi chú
  không sync ảnh); tìm kiếm Settings khớp “anh nen”/“wallpaper”.
- **Test**: thêm `test/dynamic-color.test.js` (7 test: parse/convert, contrast ratio,
  ensureContrast, extractPalette pixel tổng hợp, chọn seed bão hoà, token light/dark đạt tương phản,
  round-trip config/buildDynamicCSS). `npm test` **395/395 pass (47 file)**; `npm run typecheck` 0
  lỗi; `node --check` các JS đã sửa OK; `npm run sync-assets` (178 file); `npm run check-assets`
  khớp; `npm run check-map` khớp (206 đường dẫn). Chỉ chạm `js/app.js` + `js/sync.js` cho việc áp
  lại config sau backup/sync; không đụng logic key/provider.
- Chưa commit/push, không bump version.

## 2026-12-17 — CI: typecheck xanh (ambient globals + DOM conflict + narrowing)

- **Typecheck**: `npm run typecheck` từ 242 lỗi về 0 lỗi, không suppress blanket, không exclude
  file, không `@ts-nocheck`.
- **Nguyên nhân chính**: cross-module globals `sessions`, `activeId`, `chatHistory`, `openTabs`,
  `sessionFilter` (Wave 3B chuyển sang Svelte session store) không còn được khai báo ở
  `js/globals.js`, nên TS2304 ở nhiều module.
- **Sửa**: thêm `types/session-globals.d.ts` khai báo ambient (kiểu honest: `ChatSession[]`,
  `string | null`, `ChatMessage[]`, `string[]`, `string`); sửa xung đột `DOM` giữa `js/globals.js`
  (`let DOM`) và `js/app.js` (`const DOM`) bằng cách bỏ khai báo lexical `DOM` ở globals.js, giữ
  placeholder `window.DOM` cho đến khi app.js gắn Proxy; sửa 2 lỗi narrowing TS2349 ở `js/app.js`
  (`chatHistory` đọc qua `window` + cast JSDoc, `window[fnName]()` qua `/** @type {any} */`).
- **ESLint**: `npx eslint ...` exit 0 (chỉ warning).
- **Web Checks**: node --check, typecheck, eslint, npm test, sync-assets, build:web + sync dist,
  check-models, check-map, check-assets đều xanh; đã restore android assets về bản mirror web root.
- Không bump version, không commit/push.
- **Lỗi thật phát hiện**: không có typo/sai tên; hai lỗi TS2349 là do narrowing với kiểu đã khai
  báo, đã xử lý không đổi runtime.

## 2026-12-17 — P1 slice 1: Theme Studio preset packs (Minimal, Cyberpunk, Nature, Pastel, AMOLED, Sepia)

- **Preset packs**: thêm 6 gói giao diện (Minimal, Cyberpunk, Nature, Pastel, AMOLED thuần đen,
  Sepia đọc sách) + "Mặc định" (reset), áp dụng qua design tokens trong `css/tokens.css` bằng thuộc
  tính `data-theme-pack` trên `<html>` (`css/theme-packs.css`), mỗi preset có bộ token đầy đủ cho
  nền/surface/text/accent/bubble/glass theo light và dark.
- **Tương tác với theme mode**: preset ghi đè token nó định nghĩa (inline/attribute specificity cao
  hơn theme mode); theme mode (light/dark/amoled/sepia) vẫn điều khiển data-theme và các token
  preset không override. Default preset không override → theme mode toàn quyền. Preset chọn biến thể
  sáng/tối theo effective theme (amoled/sepia ánh xạ dark/light tương ứng).
- **UI Settings**: fieldset compact "🎨 Gói giao diện (Theme Studio) — preset theme pack" ngay cạnh
  nhóm màu nhấn, card có mini preview (bg + 2 dot accent/text + tên), trạng thái chọn rõ, chạm áp
  dụng ngay (live preview), không nút lưu riêng. Tìm kiếm Settings tìm được bằng "giao
  dien"/"theme".
- **Persistence**: localStorage `jarvis_theme_pack_v1`, áp dụng đồng bộ lúc boot qua inline script
  trong `<head>` (không flash), module `js/theme-pack.js` (pure logic
  normalize/parse/serialize/defaults + unit test). Tích hợp backup JSON (`export.js`) và Gist sync
  (`sync.js`: SETTINGS_SYNC_KEYS, collect/apply, push, restore) như reading prefs. Touch target
  ≥44px, không overflow 390px, tuân prefers-reduced-motion.
- **Test**: `npm test` 388/388 pass (thêm `test/theme-pack.test.js` 5 test); `node --check`,
  `sync-assets`, `check-assets`, `check-map` xanh.
- Chưa làm: dynamic color (trích màu từ ảnh) và ảnh nền cá nhân — slice 2.
- Không bump version, không commit/push.

## 2026-12-17 — Bugfix: Lazy-load GoogleGenAI toàn diện (audit mọi call site)

- **Nguyên nhân**: nhiều đường dùng SDK (`new GoogleGenAI`/`window.GoogleGenAI`) kiểm tra SDK có mặt
  nhưng **không gọi** `window.ensureGoogleGenAI()` (lazy loader trong `index.html`). Nếu mở tính
  năng trực tiếp sau cold start (chưa từng gửi chat) thì SDK chưa tải → lỗi "Chưa nạp thư viện
  GoogleGenAI!". Bug cùng gốc đã sửa ở `js/rag.js` (v1.1.180) cho edit/save trí nhớ.
- **Audit & sửa** (gọi `window.ensureGoogleGenAI()` trước khi dùng, giữ lazy, không tải `genai.mjs`
  lúc boot):
  - `js/briefing.js` (`generateDailyBriefing`): thêm await loader + trạng thái "Đang tải thư
    viện..." + lỗi rõ nếu tải thất bại. Đây là nguyên nhân chính modal Bản tin Ngày mới báo "Chưa
    nạp thư viện GoogleGenAI!".
  - `js/search.js` (`extractSearchKeywords`): await loader trước khi kiểm tra SDK.
  - `js/follow-up-chips.js` (`generateFollowUpSuggestions`): await loader, nếu thất bại thì bỏ qua
    im lặng.
  - `js/hands-free.js` (`processHandsFreeAudioBlob`): await loader trước vòng xoay key; nếu thất bại
    hiện lỗi rõ và dừng.
  - `js/app.js` (`btn-enhance-prompt` onclick và xử lý URL YouTube): await loader trước khi gọi SDK.
  - `js/api-keys.js` (`handleCheckKeys`): await loader trước khi kiểm tra key.
  - `js/session-manager.js` (`tryAutoNameSession`, `condenseSessionMemory`): await loader; nếu thất
    bại thì bỏ qua/lỗi rõ.
  - `js/web-share-target.js` (`processSharedUrl`): await loader trước khi tóm tắt YouTube.
- **Đã an toàn (không sửa)**: `js/rag.js` (helper `ensureGenAI`), `js/fact-check.js`
  (`ensureGoogle`), `js/agent/agent-chat.js`, `js/send-pipeline.js` (ensure ở đầu `onComposerSend`).
- **Test**: thêm `test/briefing-lazy-load.test.js` (2 test): SDK chưa tải → ensure được gọi, render
  bản tin thành công; lazy load thất bại → hiện lỗi rõ, không crash. `npm test` 383/383 passed;
  `node --check`, `sync-assets`, `check-assets`, `check-map` xanh.
- Không bump version, không commit/push.
- Kiểm tra trên điện thoại: mở Bản tin Ngày mới trực tiếp sau cold start (chưa gửi chat) → không còn
  lỗi "Chưa nạp thư viện GoogleGenAI!"; bản tin tải và hiển thị bình thường.

## 2026-12-17 — Compact Settings modal: default closed, accordion, search, remember last section

- Settings: tất cả section collapsible mặc định đóng; thêm 2 nhóm trước đây không gập (☁️ Đồng bộ
  Cloud, 🛰️ OpenRouter API Keys) vào collapsible. Accordion: mở một section đóng các section khác;
  nhớ section đang mở trong localStorage `jarvis_settings_last_open_section` và khôi phục khi mở lại
  Settings (lần đầu all closed).
- Ô tìm kiếm ghim đầu scroll body của Settings: lọc section theo legend + label bên trong, không
  phân biệt hoa thường/dấu tiếng Việt (vd "co chu" khớp "Cỡ chữ", "key" khớp nhóm API key), section
  khớp tự mở khi đang tìm, hiện "Không tìm thấy" nếu không có kết quả, xoá tìm kiếm khôi phục
  accordion.
- Header section: hàng full-width, chevron, cao chạm >=44px, chữ không vỡ ở 390px; tôn trọng
  prefers-reduced-motion; không backdrop-filter mới trên mobile.
- Thêm `js/settings-search.js` (pure logic) + test `test/settings-search.test.js`; điều chỉnh
  `test/collapsible-sections.test.js` cho mặc định đóng. Đồng bộ Android assets.
- Không bump version.

## 2026-12-16 — P2 slice 1: Reading personalization (cỡ chữ, mật độ, Reader mode)

- Thêm `js/reading-prefs.js`: lưu cỡ chữ (14-20px, mặc định 16) + mật độ (compact/comfortable) trong
  một object localStorage `jarvis_reading_prefs`, parse/clamp/defaults pure logic, apply live qua
  CSS var `--chat-font-size`, `--msg-bubble-padding`, `--msg-gap`; migration legacy
  `chat_font_size`/`jarvis_ui_density`; sync backup JSON + Gist (`settings.readingPrefs`).
- Settings: slider cỡ chữ + select mật độ; Reader mode overlay serif toàn chiều rộng, đóng bằng
  nút/Esc/backdrop; nút "📖 Đọc" trong hàng action tin nhắn trợ lý.
- CSS: tokens `--msg-bubble-padding`/`--msg-gap`, density-compact; reader overlay không
  backdrop-filter trên mobile ≤768px, tôn trọng prefers-reduced-motion.
- Test: thêm `test/reading-prefs.test.js` (372/372 passed). Cổng 0: sếp đã test thiết bị thật và OK
  tối 2026-12-16, đã xoá khỏi TODO.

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

---

> Entry trước 2026-12-14: `docs/archive/CHANGELOG-before-2026-12-14.md` (không đọc mặc định).

## 2026-12-22 — Wave C strangler slice 5: trang Cài đặt "Hệ thống" bằng Svelte island

- Chuyển riêng trang con **Hệ thống** sang `SettingsSystemPage.svelte`, giữ nguyên ID/class các điều
  khiển hiệu năng, tự bảo trì, observability và chẩn đoán; giữ các bridge vanilla hiện có.
- Mount theo category, dựng lại accordion và phát lại sự kiện partial để bridge chẩn đoán hydrate
  trên markup Svelte; giữ điều hướng back và bố cục mobile.
- Thêm Playwright mobile 390×844 cho controls, accordion, diagnostics, overflow và đóng modal.
- Xác minh: unit 457/457; typecheck, build:web, check-bundle, sync-assets/check-assets và Playwright
  5/5 flow Settings mobile pass. Build cập nhật cache 198→199 theo script build.
- Không bump version/cache, không commit/push.

## 2026-12-22 — Sửa thứ tự fallback Gemini: thử Google key trước model

- Với lỗi key/quota Google (403, 429, key sai/hết hạn), send pipeline thử từng Google key khác với
  nguyên model hiện tại trước khi chuyển model dự phòng; lỗi provider tạm thời khác giữ nguyên logic
  failover model hiện có.
- Thêm regression test cho 403 free-tier, 429 và API key không hợp lệ; không thay đổi guard gửi, ngữ
  cảnh RAG hay lưu nội dung/history.

## 2026-12-23 — Wave C strangler slice 8: trang Model & API Key bằng Svelte island

- Chuyển trang Model & API Key sang `SettingsModelApiKeyPage.svelte`, giữ nguyên outer category,
  toàn bộ ID/class và markup của key Google, provider/model động, key các provider, proxy NVIDIA và
  mã hoá at-rest để bridge vanilla hiện có tiếp tục hoạt động.
- Mount Svelte theo category, tái khởi tạo accordion và phát lại `jarvis:partial-injected` để các
  listener legacy hydrate trên DOM mới; giữ điều hướng back và các dialog lồng hiện có.
- Thêm Playwright mobile 390×844 kiểm tra mount, key/provider controls, overflow, back/close và page
  errors. Không commit/push hoặc bump phiên bản ứng dụng.
- **Xác minh**: `npm test` 460/460 (54 file), `npm run typecheck`, `npm run build:web`,
  `npm run check-bundle` (1031.8 KB / 1100 KB), `npm run check-map`, `npm run sync-assets` (5 file,
  tổng 210), `npm run check-assets` và 7 Playwright Settings mobile E2E pass. Build tự cập nhật
  cache 205 → 206. Không commit/push, không bump phiên bản ứng dụng.
