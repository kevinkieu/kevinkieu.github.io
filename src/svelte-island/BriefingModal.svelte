<script lang="ts">
  // Daily briefing modal island (Wave C strangler): this component owns the
  // markup inside #daily-briefing-modal in partials/briefing.html.
  // js/briefing.js keeps every selector, listener, generation flow and dialog
  // bridge, so the template stays static and mirrors the legacy partial line
  // for line (ids, classes, inline display defaults and aria attributes included).
</script>

<div class="modal-header u-93ff08a3" style="display: flex">
  <div style="display: flex" class="u-39e4ebae">
    <span class="u-39ad7956">🌅</span>
    <div>
      <h3 class="u-1e69f978">Bản Tin Ngày Mới · Jarvis AI</h3>
      <div id="briefing-date-label" class="u-42442642">Đang tải...</div>
    </div>
  </div>
  <button id="btn-close-briefing" class="close-btn icon-btn u-22dae221" title="Đóng" aria-label="Đóng">×</button>
</div>

<div class="modal-scroll-body u-40d2ff18" style="display: flex">
  <!-- ACTION TOOLBAR -->
  <div style="display: flex" class="u-81bdf818">
    <div style="display: flex" class="u-ca43976a">
      <button id="btn-speak-briefing" class="btn primary u-af9e794a">
        <span>🔊 Nghe bản tin (Jarvis TTS)</span>
      </button>
      <button id="btn-refresh-briefing" class="btn u-5a768e8e" title="Cập nhật lại tin tức mới nhất hôm nay">
        <span>🔄 Làm mới</span>
      </button>
    </div>
    <div style="display: flex" class="u-1c1a2431">
      <button id="btn-copy-briefing" class="btn u-696eacb0" title="Sao chép toàn bộ bản tin">
        <span>📋 Copy</span>
      </button>
      <button id="btn-discuss-briefing" class="btn u-b723f370" title="Đưa vào ô chat để trao đổi sâu hơn">
        <span>💬 Thảo luận tiếp</span>
      </button>
    </div>
  </div>

  <!-- LOCATION & PREFERENCES BAR -->
  <div style="display: flex" class="u-2497737e">
    <div style="display: flex" class="u-5ef8c3f3">
      <span>📍</span>
      <span class="u-e8cecc4d">Vị trí dự báo:</span>
      <strong id="briefing-location-label" class="u-ed5e0dc2">Đang xác định...</strong>
    </div>
    <div style="display: flex" class="u-5ef8c3f3">
      <button type="button" id="btn-change-location" class="btn u-c165d0e2" title="Nhập thành phố của bạn">
        ✏️ Đổi thành phố
      </button>
      <button type="button" id="btn-gps-location" class="btn u-f97d794d" title="Tự động lấy toạ độ GPS chính xác">
        🎯 Định vị GPS
      </button>
    </div>
  </div>

  <!-- BRIEFING LOADING STATE -->
  <div id="briefing-loading-state" style="display: none" class="u-3005680c">
    <div class="pulse-dot u-86cbeaf9"></div>
    <div class="u-b5122d09">Jarvis đang tổng hợp dữ liệu ngày mới...</div>
    <div id="briefing-loading-status" class="u-9dde02f0">Đang đối chiếu thời tiết &amp; tin tức công nghệ...</div>
  </div>

  <!-- BRIEFING CONTENT CONTAINER -->
  <div id="briefing-content-body" class="briefing-content markdown-body u-a775ff8d">
    <!-- Rendered dynamically -->
  </div>
</div>
