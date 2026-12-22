# TODO — Jarvis AI (cập nhật 2026-12-23)

> Chỉ ghi việc chưa xong. Lịch sử: CHANGELOG.md. Roadmap: docs/ROADMAP-2026.md,
> MODERNIZATION-PLAN.md mục 11. Xong việc thì ghi CHANGELOG và xoá dòng ở đây.

## Còn lại

- [ ] Wave C Settings sau slices 1–7 (`SettingsNav`, Tools, ChatLive, MemoryData, System,
      PersonaVoice, Appearance): chuyển trang Model & API Key và thay shell search/dialog Settings
      cũ.
- [ ] Kiểm tra Live giọng miền Nam (`ad08adec`) trên APK; xác nhận accent thực tế.
- [ ] Nếu bật mã hóa at-rest: passphrase không lưu localStorage, nâng vòng lặp PBKDF2.

## Tuỳ chọn / không phải nợ (chỉ làm khi sếp chọn)

- [ ] At-rest encryption full; RAG nâng cao (chunk ngữ nghĩa, cross-encoder re-ranker, eval set).
- [ ] Persist HNSW index; vendor wa-sqlite + hnswlib-wasm; SQLite/OPFS cho sessions/messages;
      encrypted keystore wire vào api-keys.js.
- [ ] Tailwind v4 thật; svelte-check; Web Vitals vào IndexedDB; Storybook/ADRs; Lighthouse CI.
