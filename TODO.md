# TODO — Jarvis AI (bản rút gọn, cập nhật 2026-12-16)

> Lịch sử mục đã xong: `docs/archive/TODO-2026-12-16.md` + `CHANGELOG.md`. Đừng ghi lại việc đã xong
> vào file này; xong việc thì ghi CHANGELOG và xoá dòng ở đây.

## Roadmap cá nhân hóa hiện đại (chi tiết: MODERNIZATION-PLAN.md mục 11)

- [x] P3 — Persona & Identity (tên/avatar trợ lý, persona preset, cách xưng hô).
- [x] P4 — Voice & Motion (giọng TTS theo ngữ cảnh, sound pack, rung, animation level).
- [ ] P5 — Quick Actions & chế độ phiên (ghim lệnh, session mode chips). GÁC, làm sau P6.
- [ ] P6 — Trang chủ Bento: slice 1 xong (lưới thẻ + bật/tắt), còn slice 2 kéo thả + slice 3 trau
      chuốt.
- [ ] P7 — AI tự học gu trả lời: GÁC LẠI, chỉ xét sau P1–P6 + trí nhớ test dữ liệu thật.

## Tuỳ chọn / không phải nợ (chỉ làm khi sếp chọn)

- [ ] At-rest encryption full; RAG nâng cao (chunk ngữ nghĩa, cross-encoder re-ranker, eval set).
- [ ] Persist HNSW index; vendor wa-sqlite + hnswlib-wasm; SQLite/OPFS cho sessions/messages;
      encrypted keystore wire vào api-keys.js.
- [ ] Tailwind v4 thật; svelte-check; Web Vitals vào IndexedDB; Storybook/ADRs; Lighthouse CI.

## Đã ngừng hẳn (không làm, không phải nợ)

Phase 4 Voice local, Phase 5 sync backend/Wave 4, Phase 6 Capacitor/Tauri, Smart Model Router
`/auto`, native tool calling/MCP Streamable HTTP, Pyodide. Gist sync là cơ chế đồng bộ.
