<!-- Wave C strangler slice 7: preserve legacy Appearance controls and bridge IDs. -->
<div class="settings-category-page-header">
  <button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục">
    <span class="settings-back-arrow">‹</span>
    <span>Giao diện</span>
  </button>
</div>
<div class="settings-category-page-content">
        <!-- 🔤 Hiển thị tin nhắn -->
        <fieldset class="settings-group collapsible-section">
          <legend>🔤 Hiển thị tin nhắn</legend>
          <div style="display: flex; align-items: center; gap: 8px">
            <span style="flex: 0 0 auto; font-size: 0.9em">Cỡ chữ</span>
            <button
              id="btn-font-dec"
              class="btn"
              aria-label="Giảm cỡ chữ"
              style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px"
            >
              −
            </button>
            <input
              type="range"
              id="chat-font-size-slider"
              min="14"
              max="20"
              step="1"
              value="16"
              style="flex: 1 1 auto; min-width: 0"
            />
            <button
              id="btn-font-inc"
              class="btn"
              aria-label="Tăng cỡ chữ"
              style="flex: 0 0 auto; width: 38px; height: 38px; padding: 0; border-radius: 10px"
            >
              +
            </button>
            <span id="font-size-label" style="flex: 0 0 44px; text-align: center; font-weight: 600">16px</span>
          </div>
          <div style="display: flex; align-items: center; gap: 8px; margin-top: 12px">
            <span style="flex: 0 0 auto; font-size: 0.9em">Mật độ</span>
            <select id="reading-density" class="modern-select" style="flex: 1 1 auto; min-width: 0">
              <option value="comfortable">Thoải mái (mặc định)</option>
              <option value="compact">Gọn</option>
            </select>
            <button
              id="btn-font-reset"
              class="btn"
              style="flex: 0 0 auto; height: 38px; padding: 0 12px; border-radius: 10px; font-size: 0.85em"
            >
              Đặt lại
            </button>
          </div>

          <!-- Bubble styles (P2 remainder) -->
          <div style="margin-top: 14px">
            <span style="font-size: 0.9em; display: block; margin-bottom: 6px">Kiểu bong bóng</span>
            <div
              style="display: flex; gap: 8px; flex-wrap: wrap"
              id="bubble-style-group"
              role="group"
              aria-label="Kiểu bong bóng"
            >
              <button
                type="button"
                class="btn bubble-style-option"
                data-bubble-style-option="default"
                aria-pressed="true"
                style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"
              >
                <span
                  style="
                    display: inline-block;
                    width: 22px;
                    height: 14px;
                    border-radius: 8px;
                    background: var(--primary, #2563eb);
                    vertical-align: middle;
                    margin-right: 6px;
                  "
                ></span>
                Mặc định
              </button>
              <button
                type="button"
                class="btn bubble-style-option"
                data-bubble-style-option="round"
                aria-pressed="false"
                style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"
              >
                <span
                  style="
                    display: inline-block;
                    width: 22px;
                    height: 14px;
                    border-radius: 14px;
                    background: var(--primary, #2563eb);
                    vertical-align: middle;
                    margin-right: 6px;
                  "
                ></span>
                Bo tròn nhiều
              </button>
              <button
                type="button"
                class="btn bubble-style-option"
                data-bubble-style-option="sharp"
                aria-pressed="false"
                style="flex: 1 1 0; min-width: 96px; height: 44px; border-radius: 10px"
              >
                <span
                  style="
                    display: inline-block;
                    width: 22px;
                    height: 14px;
                    border-radius: 4px;
                    background: var(--primary, #2563eb);
                    vertical-align: middle;
                    margin-right: 6px;
                  "
                ></span>
                Vuông/gọn
              </button>
            </div>
          </div>
        </fieldset>

        <!-- 🎯 Chế độ tập trung -->
        <fieldset class="settings-group collapsible-section">
          <legend>🎯 Chế độ tập trung (Focus mode)</legend>
          <label style="display: flex; align-items: center; gap: 10px; min-height: 44px">
            <input type="checkbox" id="focus-mode-toggle" />
            <span
              >Ẩn thanh bên, nút header và công cụ soạn tin phụ; chỉ giữ hội thoại, ô nhập và nút gửi. Thoát bằng nút "✕
              Thoát tập trung" hoặc phím Esc.</span
            >
          </label>
        </fieldset>

        <!-- 🎨 Màu nhấn -->
        <fieldset class="settings-group collapsible-section" id="accent-settings">
          <legend>🎨 Màu nhấn giao diện (Accent Color)</legend>
          <div class="accent-picker" id="accent-picker" role="group" aria-label="Chọn màu nhấn">
            <button
              type="button"
              class="accent-swatch accent-swatch-default"
              data-accent-option="default"
              aria-pressed="true"
              title="Mặc định theo theme"
            >
              <span class="accent-dot"></span><span>Mặc định</span>
            </button>
            <button
              type="button"
              class="accent-swatch accent-swatch-cyan"
              data-accent-option="cyan"
              aria-pressed="false"
              title="Cyan"
            >
              <span class="accent-dot"></span><span>Cyan</span>
            </button>
            <button
              type="button"
              class="accent-swatch accent-swatch-violet"
              data-accent-option="violet"
              aria-pressed="false"
              title="Tím"
            >
              <span class="accent-dot"></span><span>Tím</span>
            </button>
            <button
              type="button"
              class="accent-swatch accent-swatch-emerald"
              data-accent-option="emerald"
              aria-pressed="false"
              title="Lục bảo"
            >
              <span class="accent-dot"></span><span>Lục bảo</span>
            </button>
            <button
              type="button"
              class="accent-swatch accent-swatch-rose"
              data-accent-option="rose"
              aria-pressed="false"
              title="Hồng"
            >
              <span class="accent-dot"></span><span>Hồng</span>
            </button>
            <button
              type="button"
              class="accent-swatch accent-swatch-amber"
              data-accent-option="amber"
              aria-pressed="false"
              title="Hổ phách"
            >
              <span class="accent-dot"></span><span>Hổ phách</span>
            </button>
            <button
              type="button"
              class="accent-swatch accent-swatch-indigo"
              data-accent-option="indigo"
              aria-pressed="false"
              title="Chàm"
            >
              <span class="accent-dot"></span><span>Chàm</span>
            </button>
          </div>
          <div class="accent-custom-row">
            <label for="accent-custom-color">Màu tùy chỉnh:</label>
            <input type="color" id="accent-custom-color" value="#2563eb" aria-label="Chọn màu nhấn tùy chỉnh" />
            <span class="accent-current">Đang dùng: <strong id="accent-current-label">Mặc định</strong></span>
          </div>
          <p class="accent-hint">
            Màu được lưu cục bộ trên thiết bị và áp dụng qua design tokens cho cả Light, Dark, AMOLED và Sepia.
          </p>
        </fieldset>

        <!-- 🎨 Gói giao diện -->
        <fieldset class="settings-group collapsible-section" id="theme-pack-settings">
          <legend>🎨 Gói giao diện (Theme Studio) — preset theme pack</legend>
          <div class="theme-pack-grid" role="group" aria-label="Chọn gói giao diện">
            <button type="button" class="theme-pack-card" data-theme-pack-option="default" aria-pressed="true">
              <span class="theme-pack-preview" style="background: #f5f8fd">
                <span class="theme-pack-dots">
                  <span class="theme-pack-dot" style="background: #2563eb"></span>
                  <span class="theme-pack-dot" style="background: #0f172a"></span>
                </span>
              </span>
              <span class="theme-pack-name">Mặc định</span>
            </button>
            <button type="button" class="theme-pack-card" data-theme-pack-option="minimal" aria-pressed="false">
              <span class="theme-pack-preview" style="background: #fafafa">
                <span class="theme-pack-dots">
                  <span class="theme-pack-dot" style="background: #18181b"></span>
                  <span class="theme-pack-dot" style="background: #71717a"></span>
                </span>
              </span>
              <span class="theme-pack-name">Minimal</span>
            </button>
            <button type="button" class="theme-pack-card" data-theme-pack-option="cyberpunk" aria-pressed="false">
              <span class="theme-pack-preview" style="background: #050816">
                <span class="theme-pack-dots">
                  <span class="theme-pack-dot" style="background: #00ffff"></span>
                  <span class="theme-pack-dot" style="background: #ff00ff"></span>
                </span>
              </span>
              <span class="theme-pack-name">Cyberpunk</span>
            </button>
            <button type="button" class="theme-pack-card" data-theme-pack-option="nature" aria-pressed="false">
              <span class="theme-pack-preview" style="background: #f0fdf4">
                <span class="theme-pack-dots">
                  <span class="theme-pack-dot" style="background: #16a34a"></span>
                  <span class="theme-pack-dot" style="background: #84cc16"></span>
                </span>
              </span>
              <span class="theme-pack-name">Nature</span>
            </button>
            <button type="button" class="theme-pack-card" data-theme-pack-option="pastel" aria-pressed="false">
              <span class="theme-pack-preview" style="background: #fdf2f8">
                <span class="theme-pack-dots">
                  <span class="theme-pack-dot" style="background: #ec4899"></span>
                  <span class="theme-pack-dot" style="background: #a78bfa"></span>
                </span>
              </span>
              <span class="theme-pack-name">Pastel</span>
            </button>
            <button type="button" class="theme-pack-card" data-theme-pack-option="amoled" aria-pressed="false">
              <span class="theme-pack-preview" style="background: #000000">
                <span class="theme-pack-dots">
                  <span class="theme-pack-dot" style="background: #4f8cff"></span>
                  <span class="theme-pack-dot" style="background: #f8fafc"></span>
                </span>
              </span>
              <span class="theme-pack-name">AMOLED</span>
            </button>
            <button type="button" class="theme-pack-card" data-theme-pack-option="sepia" aria-pressed="false">
              <span class="theme-pack-preview" style="background: #fdf6e3">
                <span class="theme-pack-dots">
                  <span class="theme-pack-dot" style="background: #b8860b"></span>
                  <span class="theme-pack-dot" style="background: #3d2b1f"></span>
                </span>
              </span>
              <span class="theme-pack-name">Sepia</span>
            </button>
            <button type="button" class="theme-pack-card" data-theme-pack-option="dynamic" aria-pressed="false">
              <span class="theme-pack-preview" id="dynamic-preview-bg" style="background: #f5f8fd">
                <span class="theme-pack-dots">
                  <span class="theme-pack-dot" data-dynamic-swatch style="background: #2563eb"></span>
                  <span class="theme-pack-dot" data-dynamic-swatch style="background: #06b6d4"></span>
                  <span class="theme-pack-dot" data-dynamic-swatch style="background: #0f172a"></span>
                </span>
              </span>
              <span class="theme-pack-name">Theo ảnh nền</span>
            </button>
          </div>
          <p class="theme-pack-hint">
            Chạm để áp dụng ngay (xem trước trực tiếp). Lưu cục bộ và đồng bộ qua Gist/backup.
            <strong id="theme-pack-current-label">Mặc định</strong>
          </p>
        </fieldset>

        <!-- 🖼️ Ảnh nền -->
        <fieldset class="settings-group collapsible-section" id="wallpaper-settings">
          <legend>🖼️ Ảnh nền cá nhân (Wallpaper) — Dynamic Color</legend>
          <div class="wallpaper-panel">
            <div class="wallpaper-preview-row">
              <div class="wallpaper-preview" id="wallpaper-preview" aria-label="Xem trước ảnh nền">
                <span>Chưa có ảnh</span>
              </div>
              <div class="wallpaper-controls">
                <div class="wallpaper-row">
                  <label class="wallpaper-file-label" for="wallpaper-file-input">
                    📁 Chọn ảnh nền
                    <input
                      type="file"
                      id="wallpaper-file-input"
                      class="wallpaper-file-input"
                      accept="image/*"
                      aria-label="Chọn ảnh nền cá nhân"
                    />
                  </label>
                  <button type="button" class="wallpaper-btn wallpaper-btn-danger" id="wallpaper-remove-btn">
                    Xoá ảnh nền
                  </button>
                </div>
                <label class="wallpaper-option">
                  <input type="checkbox" id="wallpaper-enabled" checked />
                  Hiển thị ảnh nền sau chat
                </label>
                <div class="wallpaper-slider-row">
                  <label for="wallpaper-blur-slider">Độ mờ nền</label>
                  <input type="range" id="wallpaper-blur-slider" min="0" max="24" step="1" value="8" />
                  <span class="wallpaper-slider-value" id="wallpaper-blur-value">8px</span>
                </div>
                <div class="wallpaper-slider-row">
                  <label for="wallpaper-dim-slider">Độ tối</label>
                  <input type="range" id="wallpaper-dim-slider" min="0" max="80" step="1" value="35" />
                  <span class="wallpaper-slider-value" id="wallpaper-dim-value">35%</span>
                </div>
              </div>
            </div>
            <div class="wallpaper-status" id="wallpaper-status" role="status" aria-live="polite">
              Ảnh chỉ lưu trên thiết bị này (IndexedDB), không tải lên máy chủ.
            </div>
            <p class="wallpaper-hint">
              Ảnh được nén cục bộ (tối đa ~1600px, &lt;600KB). <strong>Ảnh gốc không đồng bộ Gist/backup</strong>; chỉ
              bảng màu Dynamic Color và thiết lập độ mờ/độ tối được đồng bộ. Trên mobile ≤768px chỉ phủ lớp tối, không
              blur thật để tiết kiệm GPU. Chọn "Theo ảnh nền" ở Theme Studio để áp dụng màu từ ảnh.
            </p>
          </div>
        </fieldset>
      </div>
