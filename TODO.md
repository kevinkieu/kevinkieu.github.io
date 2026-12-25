# TODO — Jarvis AI (cập nhật 2026-12-25)

> Chỉ ghi việc chưa xong. Lịch sử: CHANGELOG.md. Roadmap: docs/ROADMAP-2026.md,
> MODERNIZATION-PLAN.md mục 11. Xong việc thì ghi CHANGELOG và xoá dòng ở đây.

> Wave C Settings Svelte slices 1–11, TTS Studio shell, MedicationModal slice 13, SyncModal slice
> 14, TranslateModal slice 15, BriefingModal slice 16 và svelte-check trong `npm run typecheck`/CI
> xong (0 lỗi, 0 cảnh báo a11y sau khi sửa 4 file Svelte); Medication reminder fix xong (battery
> exemption non-disruptive, 22 tests added); còn kiểm thử Live accent ad08adec trên APK ở dưới. Max
> Care vẫn cần retest visual trên phone.

## Còn lại

- [ ] Retest Android thật sau nâng toolchain: edge-to-edge insets, Back (đóng modal/2 lần thoát),
      file chooser và quyền micro/camera (OnBackPressedDispatcher + Activity Result API).
- [ ] Retest Live giọng miền Nam (`ad08adec`) trên APK; xác nhận accent thực tế.
- [ ] Kiểm tra Live giọng miền Nam (`ad08adec`) trên APK; xác nhận accent thực tế.
- [ ] Retest visual Max Care trên điện thoại Android thật sau Svelte slice 13.
- [ ] Chạy thử workflow `build-apk.yml` trên GitHub Actions để xác nhận `actions/cache@v4` (Gradle
      modules-2 + wrapper dists) và cache npm hoạt động, không còn 429 khi tải lạnh.
- [ ] Nếu bật mã hóa at-rest: passphrase không lưu localStorage, nâng vòng lặp PBKDF2.

## Tuỳ chọn / không phải nợ (chỉ làm khi sếp chọn)

- [ ] At-rest encryption full; RAG nâng cao (chunk ngữ nghĩa, cross-encoder re-ranker, eval set).
- [ ] Persist HNSW index; vendor wa-sqlite + hnswlib-wasm; SQLite/OPFS cho sessions/messages;
      encrypted keystore wire vào api-keys.js.
- [ ] Tailwind v4 thật; Web Vitals vào IndexedDB; Storybook/ADRs; Lighthouse CI.
