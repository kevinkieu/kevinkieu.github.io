# Jarvis AI — Tổng quan dự án & tính năng

> Tệp này tổng hợp toàn bộ dự án Jarvis AI (phiên bản **1.1.156**, cache PWA `jarvis-ai-pwa-v108`)
> để bạn nắm nhanh mục đích, kiến trúc, tính năng và cách vận hành. Viết bằng tiếng Việt, không chứa
> ký tự Trung Quốc.

---

## 1. Giới thiệu nhanh

**Jarvis AI** là trợ lý AI đa phương thức cá nhân, chạy như **PWA** (web + cài đặt như app) và
**Android APK** (WebView bọc asset web). Tech stack: **Vanilla JS (ES modules/IIFE), HTML/CSS**,
không framework, không bundler ở dev; build production dùng esbuild để gộp/minify.

Mục tiêu chính:

- Chat đa model: Google Gemini (4 Hydrogen, 3.8/3.7/3.6 Flash, 3.5/3.1 Flash-Lite) + gateway
  OpenAI-compatible (NVIDIA, OpenRouter, Cohere) + Experiential Labs.
- **Live Voice/Video Call** thời gian thực qua Gemini Bidi WebSocket.
- **Phiên dịch trực tiếp 2 màn hình** (face-to-face interpreter).
- **TTS Studio** (Gemini TTS, encode MP3).
- **Knowledge Base + RAG** (embedding, tìm kiếm ngữ nghĩa).
- Tìm kiếm web thời gian thực, trích xuất nội dung link/YouTube.
- Tủ thuốc & nhắc uống thuốc (Android native alarm).
- Daily Briefing (thời tiết, tin tức AI, nhắc từ Second Brain).
- Đồng bộ **GitHub Gist 2 chiều** (mã hoá key).
- Cá nhân hoá (persona, facts dài hạn, theme theo lịch, gesture).

---

## 2. Kiến trúc tổng thể

### 2.1. Entry & luồng nạp

- Web entry: `index.html` (~66KB, shell tối giản). Modal nặng (TTS, Phiên dịch, RAG, Sync, Settings,
  Medication, Briefing) tách sang `partials/*.html`, nạp theo nhu cầu qua `js/modal-loader.js`.
- PWA: `manifest.json` + `sw.js` (Service Worker, precache vỏ app + style.css + 2 CDN lib).
- Android: WebView chạy lại chính bộ asset web đã mirror từ web root/dist
  (`android/app/src/main/assets`).

Thứ tự nạp script bắt buộc (cuối `<body>`):

1. `js/globals.js` (classic) — `$`, `$$`, `ls`, `ss`, biến trạng thái dùng chung, publish qua
   `window` bằng `defineProperty`.
2. `js/lazy-libs.js` (classic) — loader CDN theo nhu cầu.
3. `js/modal-loader.js` (classic) — fetch partial modal.
4. `js/module-loader.js` (classic) — nạp module & CSS phụ theo nhu cầu.
5. Các module phụ khởi động (search, extract, blob, quota, storage-manager, color-tags,
   follow-up-chips, selection-toolbar, web-share-target, key-config-sync, commands, cipher,
   database, session-cleanup).
6. `js/provider-registry.js` → `js/model-registry.js` → `js/failover.js` → `js/offline-queue.js` →
   `js/perf-marks.js` → `js/dynamic-providers.js` → `js/chat-render.js` → `js/app.js` →
   `js/send-pipeline.js` → `js/api-keys.js` → `js/eventBus.js`.

Lý do: `app.js` giữ alias cho toàn bộ API mà các module khác xuất qua `window`; `rag.js` cần
`eventBus.js`.

### 2.2. State sharing

Trạng thái dùng chung (`chatHistory`, `sessions`, `activeId`, DOM, `cfgMap`, `SAFETY`, `apiKeys`,
...) do `globals.js` và `app.js` khai báo, publish qua `window` bằng getter/setter, nên module khác
đọc được giá trị mới nhất mà không cần import.

### 2.3. Lưu trữ

- **IndexedDB** (`JavissUltimateOS_DB`): `chat_sessions`, `file_library`, `tts_audio_library`,
  `session_backup` (mirror phục hồi).
- **localStorage**: cấu hình, API key, persona, facts, theme, gesture, offline queue, medication,
  v.v.
- **sessionStorage**: cache tìm kiếm (TTL 1 giờ).

### 2.4. External APIs

- Google Gemini: `generateContentStream`, Interactions API, BidiGenerateContent (live), TTS,
  Embedding 2 (+ fallback embedding-001).
- OpenRouter, NVIDIA (`integrate.api.nvidia.com`, cần proxy CORS), Experiential Labs, Cohere
  Compatibility API.
- Tavily / Serper / Jina Reader / Brave (tìm kiếm & trích xuất web).
- GitHub Gist (đồng bộ cloud mã hoá 2 chiều).

---

## 3. Chat & model

### 3.1. Engine chat

- **Stream Engine** (mặc định): `generateContentStream`, xoay 10 key Google, tự sửa/nối tiếp stream
  bị cắt.
- **Interactions Engine**: Interactions API (Google state, khóa key). Có fallback unary và tự nhảy
  sang Stream nếu lỗi.
- Cả hai đều hỗ trợ thinking config theo model, safety settings, maxOutputTokens (8192/32768/65000).

### 3.2. Thinking Depth

Mức suy luận hợp lệ theo model:

- **Gemini 4 Hydrogen**: low, medium, high (mặc định high) — không nhận `minimal`.
- **Gemini 3.8/3.7 Flash**: low, medium, high — không nhận `minimal`.
- **Gemini 3.6 Flash**: minimal, low, medium, high.
- **Gemini 3.5/3.1 Flash-Lite**: minimal, low, medium, high (mặc định minimal).

`resolveThinkingLevel()` tự hạ mức không hỗ trợ (vd `minimal` → `low`).

### 3.3. Độ trễ & phục hồi

- **Stall watchdog**: `jarvis_stall_timeout_sec` (10–180s, mặc định 45s). Không có chunk đầu → huỷ
  attempt, hạ thinkingLevel → `low` → bỏ thinkingConfig rồi thử lại.
- **Lite fallback**: `jarvis_lite_fallback_sec` (3–60s, mặc định 8s) + công tắc
  `jarvis_lite_fallback_enabled` (mặc định bật). Quá ngưỡng chưa có chunk đầu → huỷ và chạy lại bằng
  `gemini-3.5-flash-lite` (giữ mức Think Depth), toast + badge ⚡. Chỉ đổi 1 lần/lượt.
- **Model 404 fallback**: lỗi 404/not found → đổi `gemini-3.8-flash` ↔ `gemini-3.5-flash-lite`,
  toast + badge 🔁.
- **Key rotation**: 429/403/quota → xoay sang key Google kế tiếp trong bể 10 key, cập nhật badge
  key + bộ đếm quota.
- **Gateway retry**: nhánh OpenAI-compatible tự thử lại tối đa 4 lần với 429/502/503/504
  (600/1500/2500ms).

### 3.4. Failover

Mọi nhánh gửi (Gemini stream, gateway OpenAI-compatible, Experiential Labs) gọi
`switchToFailoverModel` khi lỗi tạm thời và chưa có chữ. Gateway/Explabs chuyển sang Gemini Flash
Lite rồi chạy ENGINE 2 (bỏ qua Interactions). Gemini stream chuyển theo `FAILOVER_CHAINS`. Không
failover khi người dùng bấm Dừng, khi đã có chữ (giữ nguyên hành vi “Viết tiếp”), hoặc khi hết ngân
sách 22s.

### 3.5. Ảnh & tệp đính kèm

- Mọi model (Google, Interactions, Experiential Labs, NVIDIA/OpenRouter/Cohere) đều được gửi kèm
  ảnh: Gemini dùng part `inlineData`, Interactions dùng part `type: 'image'`, gateway dùng
  `image_url`.
- `inputModalities` chỉ lọc video/audio, **không** dùng để bỏ ảnh trước khi gửi.
- Nếu provider từ chối ảnh: toast `⚠️ <tên model> does not process images (không xử lý ảnh)` rồi tự
  gửi lại lượt đó không kèm ảnh.
- Upload: giới hạn 20 tệp, audio ≤25MB, PDF/văn bản cắt 50k ký tự, ảnh nén nếu >1600px/>800KB → JPEG
  0.82.

### 3.6. Session & ngữ cảnh

- Tạo/đổi tên/xoá/sắp xếp phiên, lọc tìm kiếm (sidebar), gán màu nhãn (color chip).
- Ngữ cảnh toàn cục, tìm kiếm web (Tavily/Serper), tự bóc tách link, bộ nhớ ngữ cảnh (N tin nhắn gần
  nhất), nén trí nhớ dài hạn (Auto-Summary).
- Fork hội thoại tại một tin nhắn (lưu `parentSessionId`/`forkAtIndex`).
- Auto-name phiên, auto-summary.
- Tự dọn phiên TRỐNG (0 tin nhắn) cũ hơn 1 giờ khi mở app (công tắc `jarvis_auto_cleanup`, mặc định
  bật).

### 3.7. Branch-fork & tombstone

- Tombstone tin đã xoá (`jarvis_deleted_msgs`, TTL 90 ngày, tối đa 800 dấu vết/phiên) chống Smart
  Sync hồi sinh.

---

## 4. Danh sách model & provider

### 4.1. Google Gemini (10 key, prefix `jarvis_api`)

| Model                 | Mức thinking            | Ghi chú                                 |
| --------------------- | ----------------------- | --------------------------------------- |
| Gemini 4 Hydrogen     | low/medium/high         | mặc định high, context 1M, output 65536 |
| Gemini 3.6 Flash      | minimal/low/medium/high |                                         |
| Gemini 3.8 Flash      | low/medium/high         | mặc định medium                         |
| Gemini 3.5 Flash Lite | minimal/low/medium/high | mặc định minimal (fallback chính)       |
| Gemini 3.1 Flash Lite | minimal/low/medium/high | mặc định minimal                        |

### 4.2. NVIDIA (3 key, `jarvis_nvidia_keys`)

- Nemotron 3.5 Lightning 30B A3B (text)
- Nemotron 3.5 Bolt E4B (text)
- Nemotron 3.5 Super VL 120B A12B (text/image/video, nvThinking effort)
- Nemotron 3 Ultra 550B A55B (text, nvThinking)
- Nemotron 3 Nano Omni 30B A3B (text/image/audio/video, nvThinking budget)

### 4.3. OpenRouter (5 key, `jarvis_openrouter_keys`)

- Nemotron 3.5 Lightning (Free)
- Nemotron 3.5 Super VL (Free)
- Nemotron 3 Nano Omni (Free)
- Particle-1 (Free)
- ERNIE-5.5-Flash (Free)

### 4.4. Cohere (3 key, `jarvis_cohere_keys`)

- Command A+
- Command A Reasoning

### 4.5. Experiential Labs (5 key, `jarvis_explabs_api`)

- GPT-6 Luna
- DeepSeek V4.1 Flash
- Qwen4 Max

### 4.6. Provider động

`js/dynamic-providers.js` cho phép thêm/sửa/xoá provider (tên, base URL, 1–20 API key) và model
(tên, provider, max input/output, tham số sinh) lúc runtime, lưu localStorage, đồng bộ Gist/backup.
Key obfuscate `JVENC_`. Auto-init vào `DOMContentLoaded`, ghi đè
`window.COMPAT_PROVIDERS / COMPAT_MODEL_OPTS / EXPLABS_MODELS` và gọi `rebuildModelSelect()`.

---

## 5. Live Voice/Video Call

`js/live.js` — Gemini bidirectional live WebSocket (`BidiGenerateContent`):

- PCM streaming: 16kHz vào, 24kHz phát.
- Stream camera, nhận dạng lời nói.
- Phát hiện tạm biệt/im lặng để cúp máy.
- Tool calls: `search_web`, `read_url`.
- Xoay key khi mất kết nối, ghi transcript về chat.
- Barge-in + Gesture action live-call.
- `js/audio-worklet-processor.js`: downsample PCM 16kHz + RMS trên audio thread riêng.
- `js/backoff.js`: exponential + jitter reconnect.

Live model select: `gemini-3.8-live` (mặc định), `gemini-3.8-live-extended-thinking`,
`gemini-2.0-flash-exp`, `gemini-2.0-flash-realtime-exp`.

---

## 6. Phiên dịch trực tiếp 2 màn hình

`js/translate.js`:

- Phiên dịch song ngữ qua model live translate/bidirectional.
- Toggle người nói, VU meter, transcript `SpeechRecognition` cục bộ.
- Fallback model/key, chọn ngôn ngữ khách, helper lật màn hình.
- UI chia đôi màn hình (`css/translate.css`).

---

## 7. TTS Studio

`js/tts.js`:

- Voice preset, thẻ biểu cảm, chia đoạn thông minh, dựng WAV, encode MP3 (lamejs), visualizer, phát
  lại.
- Thư viện TTS trong IndexedDB, lịch sử nghe/tải/xoá.
- Model mặc định `gemini-3.8-flash-lite-tts`.
- `js/message-tts.js`: TTS trên từng tin nhắn (stop/play/toggle).

---

## 8. Knowledge Base & RAG (Second Brain)

`js/rag.js`:

- Gemini Embedding 2 (+ fallback embedding-001).
- Vector store IndexedDB, chunking có overlap, index kèm tiến trình.
- Tìm kiếm hybrid vector + lexical, lọc ý định cho câu hỏi về bản thân.
- Lấy ngữ cảnh cho chat, auto-learn memory, tổng hợp persona.
- UI knowledge modal.
- Tìm kiếm ưu tiên worker: `searchSimilarVectors` qua `js/rag.worker.js`, fallback main; cả hai dùng
  `js/rag-core.js` để chấm điểm/tokenize thống nhất.
- `js/rag.worker.js`: Web Worker tính cosine + hybrid scoring, importScripts `rag-core.js`.

---

## 9. Tìm kiếm web & trích xuất nội dung

- `js/search.js`: cache tìm kiếm (sessionStorage, TTL 1 giờ), Tavily AI Search, Serper Google
  Search, điều phối `executeLiveSearch` (xoay tua engine), `extractQuotedKeywords`.
- `js/extract.js`: trích xuất YouTube (noembed + oEmbed fallback + Tavily/Serper assist) và trang
  web (Tavily Extract → Jina Reader → Proxy → Search Assist).
- Toggle tìm kiếm web trong sidebar, chọn engine (Tavily/Serper).
- Tự bóc tách nội dung link trong chat (toggle `toggle-url-scrape`).

---

## 10. Hands-free & Gesture

- `js/hands-free.js`: điều khiển voice rảnh tay (ghi âm + VAD, commit & send).
- `js/gesture-manager.js`: detect shake (mặc định), 3-finger-hold, 2-finger-double-tap; register
  gesture/action; persist config (localStorage + backup/sync); dispatch actions. Mặc định shake
  tránh conflict screenshot.
- `js/gesture-settings.js`: UI cài đặt gesture trong Settings (live preview, reset defaults, test
  shake).
- `js/debug-overlay.js`: Debug Console Overlay cho mobile (capture console, filter, copy, clear,
  drag, resize). Trigger qua GestureManager (shake mặc định).

---

## 11. Tủ thuốc & nhắc uống thuốc (Android)

`js/medication.js`:

- Tủ thuốc + lịch uống theo cữ, nhắc nhở và lịch sử.
- Chỉ bật UI trong app Android native hoặc khi bật thủ công.
- Native: `MedicationAlarmReceiver.kt` (alarm/receiver thông báo uống thuốc), `MainActivity.kt`
  (WebView + JS bridge).
- Tombstone `jarvis_deleted_med_ids`, lịch sử uống thuốc có tombstone riêng → xóa không hồi sinh từ
  Cloud.
- Thuốc có `updatedAt`.

---

## 12. Daily Briefing

`js/briefing.js`:

- Thời tiết, điểm tin AI, nhắc nhở từ Second Brain, đọc bản tin bằng TTS.
- Dùng `AUX_FALLBACK_MODELS` khi model chính lỗi.

---

## 13. Cá nhân hoá & Persona

- `js/persona-config.js`: cấu hình “con người” của Jarvis (danh tính mặc định, phong cách/xưng hô, 3
  khối quy tắc bật/tắt: mốc thời gian thực tế, bảo vệ đời tư, buộc viết câu trả lời sau suy luận; cờ
  autoInject). Lưu `localStorage jarvis_persona_config`, UI trong Settings, đi kèm backup JSON +
  Gist sync.
- `js/personalization.js`: hồ sơ người dùng (tên, vai trò, phong cách trả lời, sở thích, ghi chú)
  lưu `jarvis_persona_profile`, kho facts dài hạn `jarvis_facts` (tối đa 30 fact khi chèn prompt),
  mật độ giao diện `jarvis_ui_density` (comfortable/compact → class `body.compact-ui`), modal
  `/persona`, `buildPromptBlock()` sinh khối `[HỒ SƠ NGƯỜI DÙNG]` + `[SỰ KIỆN/FACTS DÀI HẠN]`.
- `js/theme-scheduler.js`: chuyển theme theo lịch (auto/light/dark/sepia), lịch giờ
  `jarvis_theme_schedule` (lightStart/sepiaStart/darkStart, mặc định 6/18/22), setInterval 60s, xử
  lý qua nửa đêm. Đặt `data-theme` trên `<html>`, cập nhật nút `#btn-theme`, phát event
  `theme-changed`.

---

## 14. Đồng bộ Cloud (GitHub Gist 2 chiều)

`js/sync.js`:

- Merge thông minh cho phiên, knowledge base, thư mục, prompt, API key/cấu hình ngoài (Google,
  OpenRouter, Experiential Labs, NVIDIA, Cohere), bộ đếm lượt dùng key, thuốc + lịch sử uống thuốc,
  tombstone.
- Phục hồi khi rate-limit, auto-sync nền, sync lúc khởi động, luồng pull/push restore, trạng thái
  sync trên header.
- Provider/model động: đẩy `settings.dynamicProviders` (định nghĩa + key đã obfuscate + tên + usage)
  lên Gist ở cả 2 luồng push, nhận về qua `importConfig`, coi là “máy mới hơn” khi bể key/tên/usage
  provider động khác Cloud.
- Lưu `settings.modelProvider` để khôi phục đúng option khi trùng model id.
- `js/sync-merge.js`: helper thuần (msgSig/msgKey, mergeMessages, mergeSessions, mergeMedications,
  mergeMedHistory). `js/sync-merge.worker.js`: offload merge medications/medHistory.
- Smart Sync hợp nhất **theo từng tin nhắn**, không chọn cả phiên theo số lượng.
- Ghi IndexedDB bằng một transaction `clear + put`.
- Key obfuscate `JVENC_` khi lên Gist/backup.

---

## 15. Offline & PWA

- `js/offline-queue.js`: hàng đợi tin nhắn ngoại tuyến (localStorage `jarvis_offline_queue`, tối đa
  20 tin, chỉ văn bản): enqueue/list/count/update/remove/clearSession, `isOnline()`,
  `isOfflineError(err)`; phát event `jarvis:queue-changed`. app.js vẽ bubble “🕓 Chờ gửi” + nút Gửi
  ngay/Xóa, tự flush khi có mạng, tối đa 3 lần thử rồi đánh dấu failed.
- `js/offline-queue-ui.js`: UI hàng đợi.
- `sw.js`: precache vỏ app + `css/style.css` + 2 CDN lib cần cho chat (marked, @google/genai);
  network-first cho HTML và `/partials/*.html`; stale-while-revalidate cho JS/CSS/CDN; bypass các
  endpoint API/search/Gist. CSS phụ và module lazy không precache.

---

## 16. Export / Backup

`js/export.js`:

- Xuất hội thoại PDF/Word/Markdown.
- Sao lưu toàn bộ cấu hình và phiên ra JSON (mã hoá key), lưu qua Android Native Download.
- Backup JSON gồm định nghĩa provider/model động và bể key + tên gợi nhớ + usage của từng provider
  tự thêm, key obfuscate `JVENC_`.

---

## 17. Bảo mật

- `js/sanitize.js`: lá chắn XSS duy nhất (allowlist thẻ/thuộc tính, bỏ `on*`, chặn
  `javascript:`/`vbscript:`/`data:` trừ ảnh base64, chặn `style` có `url()`/`expression()`). Dùng
  DOMParser, chạy offline trong APK.
- CSP trong `index.html`: `object-src 'none'`, `base-uri 'self'`, chặn script `data:`/`blob:`.
- WebView Android: bridge `JarvisNativeBridge` chỉ tồn tại cho
  `https://appassets.androidplatform.net`; điều hướng remote bị chặn và mở bằng trình duyệt ngoài;
  chỉ cấp Micro/Camera khi origin yêu cầu đúng origin nội bộ; `allowFileAccess=false`, cleartext
  tắt, `MedicationAlarmReceiver` đặt `exported=false`; `saveBase64File` lọc path traversal/MIME lạ.
- Whitelist import backup, RAG `editMemory` ghi đúng trường `vector`.

---

## 18. Local LLM (Offline)

`js/local-llm.js`: wrapper @mlc-ai/web-llm (WebGPU), tải model theo nhu cầu, streaming generate, xoá
cache. UI cài đặt + toggle bật/tắt. Chỉ chạy khi model đã tải.

---

## 19. Cấu trúc thư mục chính

```
Jarvis AI/
├── index.html                 # Shell UI
├── manifest.json              # PWA manifest
├── sw.js                      # Service Worker
├── css/                       # style.css (lõi), live.css, tts.css, translate.css, rag.css, debug-overlay.css
├── js/                        # ~80 module JS (xem boicanhduan.json)
├── partials/                  # 7 modal HTML nặng
├── scripts/                   # build-web.mjs, sync-web-assets.js, check-*.js
├── test/                      # Vitest (14 file test)
├── scratch/                   # công cụ dev, proxy, check_model_registry
├── android/                   # WebView wrapper + Gradle
├── worker/                    # Cloudflare Workers proxy
├── vercel-proxy/              # Vercel Edge relay dự phòng
├── dist/                      # build output (build:web)
├── boicanhduan.json           # bản đồ dự án
├── CHANGELOG.md               # lịch sử thay đổi
├── TODO.md                    # việc còn lại
└── README.md                  # hướng dẫn tổng quan
```

---

## 20. Build, test & CI

Lệnh npm chính:

- `npm test` — Vitest (13 file / 124 test).
- `npm run typecheck` — `tsc --noEmit` (checkJs, 0 lỗi).
- `npm run lint` / `lint:fix` — ESLint.
- `npm run build:web` — esbuild gộp 32 module thành `dist/js/app.bundle.min.js`, 16 script cổ điển
  thành `classic.bundle.min.js` + minify `send-pipeline.min.js`, minify CSS, chép module
  lazy/worker/partials/icon; tự sinh `dist/index.html` kèm preload/modulepreload và cache name.
- `npm run sync-assets` — mirror web root → `android/app/src/main/assets`.
- `npm run check-assets` — báo lệch, exit 1.
- `npm run check-models` — đối chiếu optgroup model trong `index.html` ↔ `COMPAT_PROVIDERS` ↔
  `COMPAT_MODEL_OPTS`.
- `npm run check-map` — đối chiếu `boicanhduan.json` với cây file thật.
- `npm run check-bundle` — ngân sách kích thước bundle (mặc định 600KB JS).
- `npm run smoke:openrouter` — gọi thật OpenRouter khi có `OPENROUTER_API_KEY`.

CI: `.github/workflows/build-apk.yml` build APK tự động khi push main/master; tải `JarvisAI.apk` từ
GitHub Releases. Release APK luôn được ký.

---

## 21. Ghi chú vận hành quan trọng

- **Thêm model mới**: `index.html` optgroup/option → `js/model-registry.js` (`COMPAT_PROVIDERS`,
  `COMPAT_MODEL_OPTS`, `EXPLABS_MODELS`) → `npm run check-models`. Model mới phải nhận ảnh (không
  dùng static flag để bỏ ảnh).
- **Thêm provider mới**: phải mã hoá key (`JVENC_`) và đồng bộ Gist/backup; chạm `js/api-keys.js`,
  `js/app.js`, `js/quota.js`, `js/sync.js`, `js/export.js`, `js/key-config-sync.js`,
  `js/model-registry.js` (xem AGENTS.md).
- **Asset sync**: sau khi sửa web, chạy `npm run sync-assets` (dev) hoặc build APK từ `dist/` qua
  CI.
- **Cache buster**: `?v=` trong `index.html` và cache name trong `sw.js` tăng qua `bump-version.js`.

---

## 22. Nguồn tài liệu đi kèm

- `README.md` — hướng dẫn tổng quan (tiếng Việt/Anh).
- `boicanhduan.json` — bản đồ dự án (kiến trúc, tính năng, file).
- `CHANGELOG.md` — lịch sử thay đổi chi tiết.
- `TODO.md` — việc còn lại/đã xong.
- `AGENTS.md` — quy tắc làm việc cho agent/người sửa code + quy tắc bắt buộc khi thêm
  model/provider.

---

_File này (`temphuan.md`) được tạo để bạn nắm nhanh toàn bộ dự án. Nếu cần chi tiết từng module, xem
`boicanhduan.json` (mục `features`) và README._
