# TODO — Jarvis AI (cập nhật 2026-12-19)

> Chỉ ghi việc chưa xong. Lịch sử: CHANGELOG.md. Roadmap: docs/ROADMAP-2026.md,
> MODERNIZATION-PLAN.md mục 11. Xong việc thì ghi CHANGELOG và xoá dòng ở đây.

## Đang làm — Wave B dialog chuẩn

- [x] Chuyển 3 hộp thoại native dialog: command-palette, daily-briefing, key-quota kèm Playwright
      spec
- [ ] Chuyển 8 hộp thoại còn lại sang native dialog theo stack helper js/globals.js: bulk-edit,
      camera, live-call, live-translate, max-form, max-medication, share-target, tts-studio. Kèm
      Playwright khổ điện thoại từng nhóm.
- [ ] Nếu bật mã hóa at-rest: passphrase không lưu localStorage, nâng vòng lặp PBKDF2.

## Tuỳ chọn / không phải nợ (chỉ làm khi sếp chọn)

- [ ] At-rest encryption full; RAG nâng cao (chunk ngữ nghĩa, cross-encoder re-ranker, eval set).
- [ ] Persist HNSW index; vendor wa-sqlite + hnswlib-wasm; SQLite/OPFS cho sessions/messages;
      encrypted keystore wire vào api-keys.js.
- [ ] Tailwind v4 thật; svelte-check; Web Vitals vào IndexedDB; Storybook/ADRs; Lighthouse CI.
