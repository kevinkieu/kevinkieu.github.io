<!-- Wave C strangler slice 5: keep the legacy system controls and bridge IDs. -->
<div class="settings-category-page-header">
  <button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục">
    <span class="settings-back-arrow">‹</span>
    <span>Hệ thống</span>
  </button>
</div>
<div class="settings-category-page-content">
  <fieldset class="settings-group collapsible-section u-ed0fa2d7">
    <legend class="u-ac6b6ac9">⚡ Hiệu năng &amp; Tự bảo trì</legend>
    <div style="display: flex" class="u-19bf5e30">
      <div>
        <label class="field-label" for="stall-timeout-input">⏱️ Watchdog chờ phản hồi đầu tiên (giây, 10–180):</label>
        <input type="number" id="stall-timeout-input" class="modern-input" min="10" max="180" step="5" value="45" />
        <div class="u-5430f8c7">Nếu Google không trả về chữ nào trong khoảng này, app tự hạ cấu hình suy luận rồi thử lại thay vì treo.</div>
      </div>
      <div>
        <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="lite-fallback-enabled" checked="" /> ⚡ Tự chuyển sang Gemini 3.5 Flash Lite khi chờ quá lâu</label>
        <label class="field-label u-b3351c73" for="lite-fallback-input" style="display: block">⏳ Ngưỡng chờ phản hồi đầu tiên trước khi đổi model (giây, 3–60):</label>
        <input type="number" id="lite-fallback-input" class="modern-input" min="3" max="60" step="1" value="8" />
        <div class="u-5430f8c7">Đo thực tế Gemini 3.6/3.8 có lúc giữ 23–33 giây mới nhả byte đầu. Quá ngưỡng này mà chưa có chữ, app huỷ lượt đang chờ, chạy lại bằng Flash Lite và báo trên bong bóng tin nhắn.</div>
      </div>
      <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup" checked="" /> 🧹 Tự dọn phiên trống (0 tin nhắn) khi mở app</label>
      <label style="display: flex" class="u-cee52dd6"><input type="checkbox" id="toggle-auto-cleanup-old" title="Chỉ xoá phiên có tin nhắn cũ hơn số ngày cấu hình, KHÔNG bao giờ xoá phiên đang mở" /> 🗑️ Dọn phiên có tin nhắn cũ hơn (ngày):</label>
      <input type="number" id="auto-cleanup-old-days" class="modern-input u-f5b798ed" min="1" max="365" step="1" value="30" style="display: none" placeholder="ngày" />
      <div style="display: flex" class="u-67306efe">
        <button id="btn-restore-session-backup" class="btn u-ed979277" title="Khôi phục hội thoại từ bản sao lưu IndexedDB">♻️ Phục hồi từ bản sao lưu</button>
        <span id="session-backup-status" role="status" aria-live="polite" class="u-99d030e8"></span>
      </div>
    </div>
  </fieldset>
  <fieldset class="settings-group collapsible-section" id="observability-settings">
    <legend>📊 Observability Dashboard (cục bộ)</legend>
    <div id="observability-dashboard" class="obs-dashboard"><div class="obs-hint">Đang tải số liệu cục bộ…</div></div>
  </fieldset>
  <fieldset class="settings-group collapsible-section u-160ac168">
    <legend class="u-b8f68fb8">📋 Phiên bản &amp; Chẩn đoán Trí nhớ</legend>
    <div style="display: flex" class="u-22f8e8c6"><span id="diag-app-version" class="u-5abe871b">Phiên bản: …</span><span id="diag-ci-build" class="u-5abe871b">CI: …</span></div>
    <div class="u-abce9a55">Trạng thái nạp Trí nhớ RAG, lỗi chi tiết (nếu có), sự tồn tại của window.JarvisRAG, phần tử #knowledge-modal trong DOM và tên cache Service Worker đang hoạt động.</div>
    <div style="display: grid" class="u-21f2dbc4">
      <div class="u-e1a3cdf5"><div class="u-46c49372">Trạng thái RAG</div><div id="diag-rag-state" class="u-1c3c9d1d">…</div></div>
      <div class="u-e1a3cdf5"><div class="u-46c49372">Lỗi tải file</div><div id="diag-rag-error" class="u-05f9ac94">—</div></div>
      <div class="u-e1a3cdf5"><div class="u-46c49372">window.JarvisRAG</div><div id="diag-jarvis-rag" class="u-1c3c9d1d">…</div></div>
      <div class="u-e1a3cdf5"><div class="u-46c49372">#knowledge-modal trong DOM</div><div id="diag-knowledge-modal" class="u-1c3c9d1d">…</div></div>
      <div class="u-e1a3cdf5"><div class="u-46c49372">Cache SW đang hoạt động</div><div id="diag-sw-cache" class="u-1c3c9d1d">…</div></div>
      <div class="u-45ee4595"><div class="u-46c49372">Nút kiểm tra</div><button id="btn-diag-refresh" class="btn u-9352b613">🔄 Làm mới chẩn đoán</button></div>
    </div>
  </fieldset>
</div>
