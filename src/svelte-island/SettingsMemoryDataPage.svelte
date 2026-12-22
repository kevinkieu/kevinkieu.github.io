<!-- Wave C strangler slice 4: preserve the legacy memory/storage controls and IDs. -->
<div class="settings-category-page-header">
  <button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục">
    <span class="settings-back-arrow">‹</span>
    <span>Bộ nhớ &amp; Dữ liệu</span>
  </button>
</div>
<div class="settings-category-page-content">
  <fieldset class="settings-group collapsible-section u-368d59b9">
    <legend class="u-9355a46">💾 Bộ nhớ &amp; Trạng thái Lưu trữ (IndexedDB)</legend>
    <div class="u-f6672dbf">Toàn bộ lịch sử trò chuyện và tài liệu được lưu trong IndexedDB dung lượng lớn trên thiết bị của bạn.</div>
    <div class="u-524e4004">
      <div style="display: flex" class="u-995a7e52">
        <span>Dung lượng đã dùng: <strong id="storage-used-txt">Đang tính...</strong></span>
        <span id="storage-quota-txt">Khả dụng: ...</span>
      </div>
      <div class="u-484fd58e"><div id="storage-bar-progress" class="u-0f32d35c"></div></div>
    </div>
    <div style="display: flex" class="u-9b6e5a1c">
      <div><span class="u-1c3c9d1d">Bảo vệ vĩnh viễn (Persistent):</span> <span id="storage-persist-status" class="u-543246b8">Kiểm tra...</span></div>
      <button id="btn-request-persist" class="btn u-e20d058d">🛡️ Kích hoạt</button>
    </div>
    <div style="display: flex" class="u-b5852128">
      <button id="btn-refresh-storage" class="btn u-ed979277">🔄 Kiểm tra lại</button>
      <button id="btn-clear-temp-cache" class="btn u-ed979277" title="Xóa cache tìm kiếm web &amp; dữ liệu tạm, giữ nguyên lịch sử chat">🧹 Dọn Cache Tạm</button>
    </div>
  </fieldset>

  <fieldset class="settings-group collapsible-section">
    <legend>🗄️ SQLite / OPFS (thử nghiệm)</legend>
    <div style="display: flex" class="u-7ecd4568">
      <button id="btn-migrate-sqlite" class="btn primary">🗄️ Migrate IDB → SQLite</button>
      <button id="btn-sqlite-status" class="btn">📊 Trạng thái SQLite</button>
      <span id="sqlite-migration-status" role="status" aria-live="polite" class="u-6ca1df54"></span>
    </div>
    <p class="u-85baa836">One-shot, idempotent. Dữ liệu IndexedDB vẫn giữ nguyên (shim). OPFS chỉ khả dụng trên trình duyệt hỗ trợ.</p>
    <label style="display: flex" class="u-4c9d9324">
      <input type="checkbox" id="toggle-use-sqlite" />
      <span class="u-e32c846f">Bật đọc/ghi phiên từ SQLite (cần đã migrate)</span>
    </label>
    <p id="sqlite-flag-status" role="status" aria-live="polite" class="u-e028e81d">SQLite: đang tắt — phiên chat đọc/ghi bằng IndexedDB (feature flag <code>jarvis_use_sqlite</code>).</p>
  </fieldset>

  <fieldset class="settings-group collapsible-section">
    <legend>💾 Dữ liệu &amp; Xuất tệp</legend>
    <div style="display: flex" class="u-684c1cbe">
      <button class="btn" data-action="export-clean-article">📝 Bài sạch (MD)</button>
      <button class="btn" data-action="export-chat-pdf">📄 Xuất PDF</button>
      <button class="btn" data-action="export-chat-doc">📄 Xuất Word</button>
      <button class="btn primary" data-action="export-all-sessions">📥 Sao lưu JSON</button>
      <button class="btn warning" data-action="trigger-import-all">📤 Khôi phục JSON</button>
      <button class="btn danger" data-action="clear-active-session">🗑️ Xóa phiên này</button>
      <input type="file" id="import-all-input" accept=".json" style="display: none" />
    </div>
  </fieldset>
</div>
