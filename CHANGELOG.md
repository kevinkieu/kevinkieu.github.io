## 2026-12-04 — Fix dynamic provider sync + NVIDIA vision + dedup config map

- **`js/key-config-sync.js`:** `getFullCfgMap()` nay merge keys/names/usage của dynamic providers
  (Kilo, user-added) để được obfuscate/sync qua đường `key-config-sync` (trước đây bỏ sót).
- **`js/key-config-sync.js` & `js/api-keys.js`:** dedup `SYSTEM_CFG_MAP` — khai báo một lần ở
  `key-config-sync.js`, expose `window.SYSTEM_CFG_MAP`, `api-keys.js` dùng lại.
- **`js/provider-registry.js`:** `nemotron-3.5-lightning-30b-a3b` và `nemotron-3.5-bolt-e4b` đổi
  `inputModalities` từ `['text']` → `['text','image']` (hỗ trợ vision).
- **`js/api-keys.js`:** gỡ fallback provider meta hardcode; chỉ dựa vào `provider-registry.js` (giữ
  fallback tối thiểu khi registry chưa nạp, e.g. test isolated).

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
