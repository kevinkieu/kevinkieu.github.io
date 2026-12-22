<script lang="ts">
  // Wave C strangler slice 2: nội dung trang danh mục "Công cụ".
  // Chỉ sở hữu markup header + 2 fieldset; giữ nguyên id/class/label/placeholder
  // của bản vanilla để api-keys.js, key-config-sync.js, mcp-settings.js và
  // tìm kiếm Cài đặt hoạt động như cũ. Nút MCP gọi lại bridge window có sẵn.

  function openMcpServers() {
    const w = window as unknown as { openMcpServersModal?: () => void };
    w.openMcpServersModal?.();
  }
</script>

<div class="settings-category-page-header">
  <button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục">
    <span class="settings-back-arrow">‹</span>
    <span>Công cụ</span>
  </button>
</div>
<div class="settings-category-page-content">
  <fieldset class="settings-group collapsible-section">
    <legend>🌐 Công cụ Tìm kiếm &amp; Đọc Link Web</legend>
    <div style="display: flex" class="u-19bf5e30">
      <div>
        <label class="field-label" for="auto-search-engine-input">Công cụ mặc định cho Tự Động (Auto-Search):</label>
        <select id="auto-search-engine-input" class="modern-select">
          <option value="tavily" selected>⚡ Tavily AI Search (Tối ưu cho LLM)</option>
          <option value="serper">🔎 Serper.dev Google (Chuẩn Google)</option>
        </select>
      </div>
      <div>
        <label class="field-label" for="tavily-key-input">Tavily API Key (Dùng cho Web Search &amp; Trích xuất):</label>
        <input type="password" id="tavily-key-input" placeholder="tvly-..." class="modern-input" />
      </div>
      <div>
        <label class="field-label" for="serper-key-input">Serper API Key (Dùng cho Google Search):</label>
        <input type="password" id="serper-key-input" placeholder="Nhập Serper key..." class="modern-input" />
      </div>
      <div class="u-812f45fb">
        <label style="display: flex" class="u-0e901d4b">
          <input type="checkbox" id="hide-deepseek-thinking-checkbox" /> 🙈 Ẩn hoàn toàn khối suy luận (DeepSeek
          &amp; Gemini - chỉ hiện kết quả)
        </label>
        <div class="u-dc708f9d">
          Mặc định: Phần suy luận được thu gọn thành thanh bấm mở rộng (có đếm từ &amp; ký tự). Đánh dấu nếu muốn
          ẩn vĩnh viễn khỏi màn hình.
        </div>
      </div>
      <div class="u-b3d3cd3d">
        <label style="display: flex" class="u-4802071e">
          <input type="checkbox" id="hide-thinking-checkbox" /> 🙈 Ẩn khối suy luận cho TẤT CẢ model (Gemini,
          NVIDIA, OpenRouter, dynamic...)
        </label>
        <div class="u-dc708f9d">
          Khi bật: chỉ hiện kết quả cuối cùng, không hiện thanh suy luận (có bộ đếm token) hay khối thinking.
        </div>
      </div>
    </div>
  </fieldset>

  <fieldset class="settings-group collapsible-section">
    <legend>🔌 MCP Servers (Model Context Protocol)</legend>
    <div style="margin-bottom: 12px">
      <button
        id="btn-open-mcp-servers"
        class="btn primary"
        style="width: 100%"
        aria-label="Mở quản lý MCP Servers"
        onclick={openMcpServers}
      >
        🔌 Quản lý MCP Servers
      </button>
      <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">
        Cấu hình các MCP server để Jarvis AI gọi tool từ xa. Dữ liệu lưu localStorage, không đồng bộ Gist/backup.
        <br />Tìm kiếm: "mcp", "server", "tool", "context protocol"
      </p>
      <div
        id="mcp-server-count-display"
        style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none"
      >
        <strong>Đã cấu hình:</strong> <span id="mcp-server-count">0</span> server
      </div>
    </div>
  </fieldset>
</div>
