# TODO — Jarvis AI (bản rút gọn, cập nhật 2026-12-16)

> Lịch sử mục đã xong: `docs/archive/TODO-2026-12-16.md` + `CHANGELOG.md`. Đừng ghi lại việc đã xong
> vào file này; xong việc thì ghi CHANGELOG và xoá dòng ở đây.

## Roadmap cá nhân hóa hiện đại (chi tiết: MODERNIZATION-PLAN.md mục 11)

- [ ] Cổng 0 — Retest thiết bị thật (dưới đây) trước khi viết code P1.
- [ ] P1 — Theme Studio + Dynamic Color (preset giao diện, trích màu từ ảnh nền, live preview).
- [ ] P2 — Bố cục & chế độ đọc (cỡ chữ, mật độ, kiểu bong bóng, Reader/Focus mode).
- [ ] P3 — Persona & Identity (tên/avatar trợ lý, persona preset, cách xưng hô).
- [ ] P4 — Voice & Motion (giọng TTS theo ngữ cảnh, sound pack, rung, animation level).
- [ ] P5 — Quick Actions & chế độ phiên (ghim lệnh, session mode chips).
- [ ] P6 — Trang chủ Bento (lưới thẻ widget ở màn hình phiên mới, nạp lười giữ fast-boot).
- [ ] P7 — AI tự học gu trả lời: GÁC LẠI, chỉ xét sau P1–P6 + trí nhớ test dữ liệu thật.

## Cổng 0 — Chờ sếp test trên điện thoại thật

- [ ] Gộp mục trùng trí nhớ với dữ liệu thật (v1.1.180) + sync Gist 2 thiết bị Android.
- [ ] Sidebar mobile hết giật sau v1.1.175; phiên dài + menu nhấn giữ tin nhắn.
- [ ] Trích xuất trí nhớ từ phiên thật + recall ở phiên mới; sửa thẻ trí nhớ.
- [ ] Live Artifacts, citation chips, KG suggestion duyệt trước lưu.
- [ ] Bấm giờ kết nối Live sau `f305d8e`; styling modal Max Care trên phone.

## Tuỳ chọn / không phải nợ (chỉ làm khi sếp chọn)

- [ ] At-rest encryption full; RAG nâng cao (chunk ngữ nghĩa, cross-encoder re-ranker, eval set).
- [ ] Persist HNSW index; vendor wa-sqlite + hnswlib-wasm; SQLite/OPFS cho sessions/messages;
      encrypted keystore wire vào api-keys.js.
- [ ] Tailwind v4 thật; svelte-check; Web Vitals vào IndexedDB; Storybook/ADRs; Lighthouse CI.

## Đã ngừng hẳn (không làm, không phải nợ)

Phase 4 Voice local, Phase 5 sync backend/Wave 4, Phase 6 Capacitor/Tauri, Smart Model Router
`/auto`, native tool calling/MCP Streamable HTTP, Pyodide. Gist sync là cơ chế đồng bộ.
