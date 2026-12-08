<script lang="ts">
  // Trạng thái SQLite ON/OFF trước đây là thanh nổi cố định (position: fixed, bottom 12px/left 12px,
  // z-index 9999) đè lên Bottom Navigation/input panel trên mobile. Đã bỏ thanh nổi; trạng thái
  // feature flag `jarvis_use_sqlite` nay hiển thị bằng câu thông báo trong Cài đặt
  // (partials/settings.html → #sqlite-flag-status, cập nhật bởi wireSqliteMigrationUI).
  // Component được giữ lại (rỗng) để Island.svelte không phải đổi import.
</script>
