<script lang="ts">
  // Medication island (Wave C strangler): this component owns the markup inside
  // both native dialogs of partials/medication.html. js/medication.js keeps every
  // selector, listener and dialog bridge, so both variants stay static and mirror
  // the legacy markup line for line (ids, classes, option values and defaults).
  let { part = "main" }: { part?: "main" | "form" } = $props();
</script>

{#if part === "form"}
<div class="max-form-box">
    <div class="max-form-header">
      <h3 id="max-form-title">➕ Thêm thuốc vào Tủ</h3>
      <button id="btn-close-max-form" class="max-med-close-btn" aria-label="Đóng">×</button>
    </div>

    <div class="max-form-body">
      <!-- TÊN THUỐC -->
      <div class="max-field">
        <label for="max-input-name">Tên thuốc / Thực phẩm chức năng <span class="u-9841d46c">*</span></label>
        <input
          type="text"
          id="max-input-name"
          class="modern-input"
          placeholder="Ví dụ: Panadol Extra, Vitamin C, Omega-3..."
        />
        <div class="max-quick-chips" id="max-name-chips">
          <span class="max-chip" data-name="Panadol Extra">Panadol</span>
          <span class="max-chip" data-name="Vitamin C 500mg">Vitamin C</span>
          <span class="max-chip" data-name="Omega 3 Dầu cá">Omega 3</span>
          <span class="max-chip" data-name="Canxi D3">Canxi</span>
          <span class="max-chip" data-name="Men vi sinh Bio">Men vi sinh</span>
          <span class="max-chip" data-name="Glucosamine">Khớp</span>
          <span class="max-chip" data-name="Thuốc huyết áp">Huyết áp</span>
        </div>
      </div>

      <!-- DẠNG THUỐC & BIỂU TƯỢNG -->
      <div class="max-field">
        <span class="max-field-label" id="max-type-label">Dạng thuốc</span>
        <div class="max-type-grid" id="max-type-selector" role="group" aria-labelledby="max-type-label">
          <div class="max-type-opt active" data-type="pill" data-icon="💊">
            <span class="type-icon">💊</span>
            <span class="type-name">Viên nén</span>
          </div>
          <div class="max-type-opt" data-type="capsule" data-icon="💊">
            <span class="type-icon">💊</span>
            <span class="type-name">Viên nang</span>
          </div>
          <div class="max-type-opt" data-type="liquid" data-icon="🧴">
            <span class="type-icon">🧴</span>
            <span class="type-name">Siro / Nước</span>
          </div>
          <div class="max-type-opt" data-type="injection" data-icon="💉">
            <span class="type-icon">💉</span>
            <span class="type-name">Tiêm</span>
          </div>
          <div class="max-type-opt" data-type="drop" data-icon="💧">
            <span class="type-icon">💧</span>
            <span class="type-name">Nhỏ mắt</span>
          </div>
          <div class="max-type-opt" data-type="powder" data-icon="🧂">
            <span class="type-icon">🧂</span>
            <span class="type-name">Gói bột</span>
          </div>
        </div>
      </div>

      <!-- LIỀU LƯỢNG -->
      <div class="max-field">
        <label for="max-input-dosage">Liều lượng mỗi lần</label>
        <input
          type="text"
          id="max-input-dosage"
          class="modern-input"
          placeholder="Ví dụ: 1 viên, 2 viên, 5ml, 1 gói..."
          value="1 viên"
        />
        <div class="max-quick-chips" id="max-dosage-chips">
          <span class="max-chip" data-dose="1 viên">1 viên</span>
          <span class="max-chip" data-dose="2 viên">2 viên</span>
          <span class="max-chip" data-dose="1/2 viên">1/2 viên</span>
          <span class="max-chip" data-dose="5ml">5ml</span>
          <span class="max-chip" data-dose="10ml">10ml</span>
          <span class="max-chip" data-dose="1 gói">1 gói</span>
        </div>
      </div>

      <!-- KHUNG GIỜ NHẮC TRONG NGÀY -->
      <div class="max-field">
        <span class="max-field-label" id="max-time-label">Giờ nhắc uống thuốc trong ngày (chọn 1 hoặc nhiều)</span>
        <div class="max-time-quick-grid" role="group" aria-labelledby="max-time-label">
          <button type="button" class="max-time-chip" data-time="08:00">🌅 Sáng (08:00)</button>
          <button type="button" class="max-time-chip" data-time="12:00">☀️ Trưa (12:00)</button>
          <button type="button" class="max-time-chip" data-time="17:30">🌇 Chiều (17:30)</button>
          <button type="button" class="max-time-chip" data-time="20:30">🌙 Tối (20:30)</button>
        </div>
        <div class="max-selected-times-wrap">
          <span class="u-99d030e8">Các giờ đã chọn:</span>
          <div id="max-selected-times-list" class="max-selected-times-list"></div>
        </div>
        <div style="display: flex" class="u-8c7572aa">
          <input type="time" id="max-custom-time-picker" class="modern-input u-40160d1b" />
          <button type="button" id="btn-add-custom-time" class="btn secondary u-1787c269">+ Thêm giờ</button>
        </div>
      </div>

      <!-- CHU KỲ NHẮC -->
      <div class="max-field">
        <label for="max-select-recurrence">Chu kỳ nhắc thuốc</label>
        <select id="max-select-recurrence" class="modern-select">
          <option value="daily" selected>Hằng ngày</option>
          <option value="interval">Mỗi N ngày</option>
          <option value="weekdays">Theo thứ trong tuần</option>
          <option value="once">Một lần duy nhất</option>
        </select>
        <div id="max-recurrence-once" class="max-recurrence-panel" style="display: none">
          <label for="max-input-once-date">Ngày uống (một lần)</label>
          <input type="date" id="max-input-once-date" class="modern-input" />
        </div>
        <div id="max-recurrence-interval" class="max-recurrence-panel" style="display: none">
          <div class="max-recurrence-row">
            <div>
              <label for="max-input-interval-days">Mỗi bao nhiêu ngày?</label>
              <input
                type="number"
                id="max-input-interval-days"
                class="modern-input"
                min="1"
                step="1"
                value="2"
              />
            </div>
            <div>
              <label for="max-input-interval-start">Bắt đầu từ ngày</label>
              <input type="date" id="max-input-interval-start" class="modern-input" />
            </div>
          </div>
        </div>
        <div id="max-recurrence-weekdays" class="max-recurrence-panel" style="display: none">
          <span class="max-field-label" id="max-weekdays-label">Chọn các thứ trong tuần</span>
          <div class="max-weekday-row" role="group" aria-labelledby="max-weekdays-label">
            <button type="button" class="max-weekday-chip" data-weekday="1">T2</button>
            <button type="button" class="max-weekday-chip" data-weekday="2">T3</button>
            <button type="button" class="max-weekday-chip" data-weekday="3">T4</button>
            <button type="button" class="max-weekday-chip" data-weekday="4">T5</button>
            <button type="button" class="max-weekday-chip" data-weekday="5">T6</button>
            <button type="button" class="max-weekday-chip" data-weekday="6">T7</button>
            <button type="button" class="max-weekday-chip" data-weekday="7">CN</button>
          </div>
        </div>
      </div>

      <!-- THỜI ĐIỂM UỐNG SO VỚI BỮA ĂN -->
      <div class="max-field">
        <label for="max-select-meal">Thời điểm uống</label>
        <select id="max-select-meal" class="modern-select">
          <option value="Sau bữa ăn (30 phút) 🍽️" selected>🍽️ Sau bữa ăn (30 phút)</option>
          <option value="Trước bữa ăn (30 phút) ⏰">⏰ Trước bữa ăn (30 phút)</option>
          <option value="Trong bữa ăn 🥗">🥗 Trong bữa ăn</option>
          <option value="Khi bụng đói ⚡">⚡ Khi bụng đói</option>
          <option value="Trước khi đi ngủ 🌙">🌙 Trước khi đi ngủ</option>
          <option value="Bất kỳ lúc nào ✨">✨ Bất kỳ lúc nào</option>
        </select>
      </div>

      <!-- GHI CHÚ -->
      <div class="max-field">
        <label for="max-input-notes">Ghi chú thêm</label>
        <input
          type="text"
          id="max-input-notes"
          class="modern-input"
          placeholder="Ví dụ: Uống với nhiều nước ấm, để ngăn mát..."
        />
      </div>
    </div>

    <div class="max-form-footer">
      <button type="button" id="btn-cancel-max-form" class="btn secondary">Hủy bỏ</button>
      <button type="button" id="btn-save-max-med" class="btn primary">💾 Lưu vào Tủ thuốc</button>
    </div>
</div>
{:else}
<div class="max-med-container">
    <!-- HEADER -->
    <div class="max-med-header">
      <div class="max-med-brand">
        <div class="max-mascot-avatar">🐶</div>
        <div>
          <div class="max-med-title">Max Care • Nhắc Uống Thuốc</div>
          <div class="max-med-subtitle" id="max-mascot-speech">Gâu Gâu! Max cùng bạn chăm sóc sức khỏe mỗi ngày!</div>
        </div>
      </div>
      <button id="btn-close-max-med" class="max-med-close-btn" title="Đóng" aria-label="Đóng">×</button>
    </div>

    <!-- TODAY SUMMARY BAR -->
    <div class="max-progress-card">
      <div class="max-progress-info">
        <span class="max-progress-text" id="max-progress-text">Hôm nay: Đã uống 0/0 liều</span>
        <span class="max-progress-percent" id="max-progress-percent">0%</span>
      </div>
      <div class="max-progress-bar-bg">
        <div class="max-progress-bar-fill u-1f162046" id="max-progress-bar-fill"></div>
      </div>
    </div>

    <!-- TABS SWITCHER -->
    <div class="max-nav-tabs">
      <button class="max-nav-tab active" data-tab="today">📅 Hôm nay</button>
      <button class="max-nav-tab" data-tab="cabinet">💊 Tủ thuốc</button>
      <button class="max-nav-tab" data-tab="history">📊 Lịch sử</button>
    </div>

    <!-- TAB 1: TODAY SCHEDULE -->
    <div id="max-tab-view-today" class="max-tab-content active">
      <div id="max-today-list" class="max-timeline-wrap">
        <!-- Dynamic generated daily cards -->
      </div>
    </div>

    <!-- TAB 2: MEDICINE CABINET -->
    <div id="max-tab-view-cabinet" class="max-tab-content">
      <div class="max-cabinet-actions">
        <button id="btn-add-new-med" class="max-btn-action primary">➕ Thêm thuốc mới</button>
        <button id="btn-test-notification" class="max-btn-action secondary" title="Kiểm tra âm báo và rung mẫu">
          🔔 Thử chuông Max (3s)
        </button>
      </div>
      <div id="max-cabinet-list" class="max-cabinet-grid">
        <!-- Dynamic generated cabinet cards -->
      </div>
    </div>

    <!-- TAB 3: HISTORY LOG -->
    <div id="max-tab-view-history" class="max-tab-content">
      <div class="max-history-header">
        <div class="max-history-stat-box">
          <div class="max-stat-val" id="max-history-total-taken">0</div>
          <div class="max-stat-lbl">Lần đã uống</div>
        </div>
        <div class="max-history-stat-box">
          <div class="max-stat-val" id="max-history-streak">0 ngày</div>
          <div class="max-stat-lbl">Chuỗi duy trì</div>
        </div>
        <button id="btn-clear-med-history" class="max-btn-clear" title="Xóa lịch sử">🗑️ Xóa lịch sử</button>
      </div>
      <div id="max-history-list" class="max-history-timeline">
        <!-- Dynamic generated history records -->
      </div>
    </div>
</div>
{/if}

<style>
  .max-field-label {
    font-size: 0.82rem;
    font-weight: 700;
    color: var(--text-main, #1e293b);
  }
</style>
