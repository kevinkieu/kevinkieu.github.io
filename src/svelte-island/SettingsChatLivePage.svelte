<!-- Wave C strangler slice 3: preserve all legacy controls for vanilla hydration. -->
<div class="settings-category-page-header">
  <button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục">
    <span class="settings-back-arrow">‹</span>
    <span>Chat &amp; Live</span>
  </button>
</div>
<div class="settings-category-page-content">
  <fieldset class="settings-group collapsible-section">
    <legend>📞 Cấu hình Cuộc gọi Live AI</legend>
    <div class="u-d0e1026d">
      💡 <b>Live 3.8 + Tavily:</b> Tự động gọi Tavily Search để tra cứu thông tin Internet ngay trong khi nói chuyện.
    </div>
    <div class="slider-row">
      <label for="live-temperature">Sáng tạo thoại (Temp: <strong id="live-temp-val">0.7</strong>):</label>
      <input type="range" id="live-temperature" min="0" max="2" step="0.1" value="0.7" />
    </div>
    <div style="display: flex" class="u-e90bb98e">
      <label style="display: flex" class="u-c3ac8668">
        <input type="checkbox" id="live-toggle-search" checked="" /> 🌐 Tự động tra cứu Tavily &amp; Đọc Link trong cuộc gọi
      </label>
      <label style="display: flex" class="u-c3ac8668">
        <input type="checkbox" id="live-toggle-context" checked="" /> 🧠 Kế thừa 10 tin nhắn gần nhất
      </label>
    </div>
  </fieldset>

  <fieldset class="settings-group collapsible-section">
    <legend>⚙️ Ngữ cảnh Phiên Chat &amp; Live (System Prompt)</legend>
    <div style="display: flex" class="u-19bf5e30">
      <div>
        <label class="field-label" for="system-instruction-input">System Instruction riêng phiên:</label>
        <textarea id="system-instruction-input" rows="2" class="modern-textarea" placeholder="Nhập chỉ thị riêng cho phiên hiện tại..."></textarea>
      </div>
      <div>
        <label class="field-label" for="global-context-input">🌍 Ngữ cảnh Toàn cục (Tự động lưu vĩnh viễn):</label>
        <textarea id="global-context-input" rows="2" class="modern-textarea" placeholder="Nhập ngữ cảnh dùng chung cho tất cả các phiên..."></textarea>
      </div>
    </div>
  </fieldset>

  <fieldset class="settings-group collapsible-section u-ed0fa2d7">
    <legend class="u-ac6b6ac9">🗜️ Nén ngữ cảnh dài hạn (Compact)</legend>
    <div style="display: flex" class="u-19bf5e30">
      <div>
        <label class="field-label" for="compact-message-threshold">🧬 Số tin nhắn trong phiên để tự động nén:</label>
        <input type="number" id="compact-message-threshold" class="modern-input" min="6" max="200" step="1" value="16" />
        <div class="u-5430f8c7">
          Khi phiên vượt quá số tin nhắn này (và đang bật "Nén trí nhớ dài hạn"), app tự cô đọng các tin cũ thành bộ nhớ tóm tắt. Tối thiểu 6, tối đa 200.
        </div>
      </div>
      <button id="btn-manual-compact" class="btn u-6236447a">🗜️ Nén ngữ cảnh ngay (Manual Compact)</button>
      <div>
        <div class="u-4ee12c1b">🧠 Bộ nhớ tóm tắt hiện tại của phiên:</div>
        <div id="compact-summary-preview" class="u-d870ab4b">Chưa có bộ nhớ tóm tắt cho phiên này.</div>
        <div style="display: flex" class="u-da39f193">
          <button id="btn-resummarize-compact" class="btn u-758b6663">🔄 Tóm tắt lại</button>
          <button id="btn-clear-compact" class="btn danger u-758b6663">🗑️ Xoá bộ nhớ tóm tắt</button>
        </div>
      </div>
      <div id="compact-status-msg" role="status" aria-live="polite" class="u-ca49777d"></div>
    </div>
  </fieldset>
</div>
