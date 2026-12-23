<script lang="ts">
  // Cloud sync modal island (Wave C strangler): this component owns the markup
  // inside #cloud-sync-modal in partials/sync.html. js/sync-cloud-modal.js and
  // js/sync.js keep every selector, listener and dialog bridge, so the template
  // stays static and mirrors the legacy partial line for line (ids, classes and
  // field defaults included).
</script>

  <div class="modal-header">
    <h3 style="display: flex" class="u-5f9774bd">☁️ Đồng bộ Cloud qua GitHub Gist</h3>
    <button class="close-btn icon-btn" aria-label="Đóng">×</button>
  </div>
  <div class="modal-scroll-body">
    <div class="u-9e75a73f">
      Đồng bộ toàn bộ lịch sử trò chuyện, cài đặt API Keys và kho Prompt mẫu giữa Máy tính và Điện thoại hoàn toàn miễn
      phí qua <strong>Secret Gist</strong> cá nhân của bạn.
    </div>

    <div class="settings-group">
      <legend>🔑 Thông tin xác thực GitHub</legend>
      <label class="field-label" for="gist-pat-input">GitHub Personal Access Token (PAT):</label>
      <div style="display: flex" class="u-1c1a2431">
        <input
          type="password"
          id="gist-pat-input"
          placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
          class="modern-input u-40160d1b"
        />
        <button id="btn-toggle-pat-eye" class="btn" title="Hiện/Ẩn Token" aria-label="Hiện hoặc ẩn token">👁️</button>
      </div>
      <small style="display: block" class="u-a88c0e40">
        Token chỉ cần cấp quyền duy nhất: <code>gist</code>.
        <a
          href="https://github.com/settings/tokens/new?scopes=gist&amp;description=JarvisAI_Sync"
          target="_blank"
          rel="noopener"
          class="u-b6f5a40c"
          >Bấm vào đây để tạo nhanh trên GitHub ↗</a
        >
      </small>

      <label class="field-label u-77b5a338" for="gist-id-input">Gist ID (Để trống nếu lần đầu đẩy lên):</label>
      <div style="display: flex" class="u-1c1a2431">
        <input
          type="text"
          id="gist-id-input"
          placeholder="Tự sinh sau lần sao lưu đầu tiên..."
          class="modern-input u-40160d1b"
        />
        <button id="btn-copy-gist-id" class="btn" title="Sao chép Gist ID">📋 Chép</button>
      </div>
    </div>

    <div id="gist-status-card" style="display: flex" class="u-ca3cfd2a">
      <div>
        <div class="u-ca49777d">Trạng thái đồng bộ:</div>
        <strong id="gist-status-text" class="u-3b652a99">Chưa kết nối</strong>
      </div>
      <span id="gist-last-time" class="u-ca49777d">--:--</span>
    </div>

    <!-- AUTO SYNC TOGGLE -->
    <div style="display: flex" class="u-a52d6ddc">
      <div>
        <label for="gist-auto-sync-toggle" style="display: block" class="u-741a70f0"
          >⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</label
        >
        <span class="u-31fa05d2">Tự động gộp dữ liệu khi mở app và khi AI học trí nhớ mới trên mọi thiết bị</span>
      </div>
      <input type="checkbox" id="gist-auto-sync-toggle" class="u-02328882" />
    </div>

    <!-- PRIMARY BUTTON: 2-WAY SMART SYNC & MERGE -->
    <button id="btn-gist-sync" class="btn primary u-4d141ba6" style="display: flex">
      🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)
    </button>

    <!-- SECONDARY BUTTONS FOR MANUAL OVERWRITE -->
    <div style="display: grid" class="u-12fb0b60">
      <button
        id="btn-gist-push"
        class="btn u-f7c1a0fb"
        style="display: flex"
        title="Ghi đè Cloud bằng toàn bộ dữ liệu máy hiện tại"
      >
        ☁️ Ghi đè Cloud (Backup)
      </button>
      <button
        id="btn-gist-pull"
        class="btn u-f7c1a0fb"
        style="display: flex"
        title="Ghi đè máy hiện tại bằng toàn bộ dữ liệu Cloud"
      >
        📥 Ghi đè Máy (Restore)
      </button>
    </div>

    <details class="u-7cc1852c">
      <summary class="u-b342bb13">📖 Hướng dẫn sử dụng đa thiết bị (PC + Điện thoại)</summary>
      <ol class="u-bd0163d7">
        <li>
          <strong>Bước 1 (Lấy Token):</strong> Bấm link trên, tích chọn ô <code>gist</code>, bấm
          <strong>Generate token</strong> rồi dán vào ô PAT.
        </li>
        <li>
          <strong>Bước 2 (Kết nối 2 thiết bị):</strong> <br />• Trên máy thứ nhất (ví dụ PC): Nhập PAT, bấm
          <strong>"🔄 Đồng bộ 2 chiều (Smart Sync &amp; Merge)"</strong>. Hệ thống sẽ tự tạo Gist riêng tư và điền Gist
          ID. Bấm nút <strong>📋 Chép</strong> để sao chép Gist ID. <br />• Trên máy thứ hai (ví dụ Điện thoại): Dán
          cùng PAT và Gist ID đó vào, bấm <strong>"🔄 Đồng bộ 2 chiều"</strong>.
        </li>
        <li>
          <strong>Bước 3 (Thảnh thơi sử dụng):</strong> Hãy bật
          <strong>⚡ Tự động đồng bộ ngầm 2 chiều (Auto Sync)</strong>. Từ nay về sau, khi bạn nhắn tin ở điện thoại hay
          PC, hệ thống sẽ tự động gộp (merge) toàn bộ tin nhắn và Trí nhớ Vectơ ("ChatGPT Memory") lại với nhau mà không
          bao giờ lo mất hay đè dữ liệu của máy nào!
        </li>
      </ol>
    </details>
  </div>
