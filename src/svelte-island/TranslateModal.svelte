<script lang="ts">
  // Live translate modal island (Wave C strangler): this component owns the
  // markup inside #live-translate-modal in partials/translate.html.
  // js/translate.js keeps every selector, listener, WebSocket and dialog
  // bridge, so the template stays static and mirrors the legacy partial line
  // for line (ids, classes, options and defaults included).
</script>

<!-- TOP HALF: FACES GUEST (ROTATED 180 DEG) -->
<div id="translate-guest-half" class="translate-half translate-guest-half">
  <div class="translate-bar">
    <div class="translate-lang-badge">
      <span class="u-607b5942">🗣️</span>
      <select id="translate-guest-lang-select" class="translate-lang-select">
        <option value="en" selected="">🇺🇸 English (US)</option>
      </select>
    </div>
    <button
      id="btn-toggle-flip-guest"
      class="translate-tool-btn"
      title="Xoay ngược / Thuận chiều hiển thị"
      aria-label="Xoay ngược hoặc thuận chiều hiển thị"
    >
      🔄
    </button>
  </div>

  <div class="translate-display">
    <div id="translate-guest-main-text" class="translate-text-main">Tap the button and start speaking...</div>
    <div id="translate-guest-trans-text" class="translate-text-sub"></div>
    <div id="translate-guest-status" class="translate-status-pill">🟢 Ready for conversation</div>
  </div>

  <div class="translate-mic-zone">
    <button
      id="btn-translate-guest-mic"
      class="translate-mic-btn"
      title="Guest: Tap to Speak / Dành cho Khách"
      aria-label="Micro dành cho khách"
    >
      🎙️
    </button>
    <div id="translate-guest-meter" class="translate-audio-meter"><div class="meter-bar"></div></div>
  </div>
</div>

<!-- CENTER DIVIDER BAR -->
<div class="translate-divider">
  <div style="display: flex" class="u-09fe1948">
    <select id="translate-model-select" class="translate-model-select" title="Chọn mô hình dịch">
      <option value="models/gemini-4-live" selected="">🚀 Gemini 4 Live (Khuyên dùng - Mới nhất)</option>
      <option value="models/gemini-3.8-live">⚡ Gemini 3.8 Live (Cực mượt)</option>
      <option value="models/gemini-live-1">🎧 Gemini Live 1</option>
      <option value="models/gemini-3.5-live-translate-preview">🧪 Gemini 3.5 Live (Bản thử nghiệm)</option>
    </select>
    <span id="translate-active-model-tag" class="translate-model-tag">⚡ Chuẩn bị...</span>
  </div>
  <button id="btn-close-live-translate" class="translate-close-btn">✕ Đóng</button>
</div>

<!-- BOTTOM HALF: FACES YOU (NORMAL ORIENTATION) -->
<div id="translate-user-half" class="translate-half translate-user-half">
  <div class="translate-bar">
    <div class="translate-lang-badge">
      <span class="u-607b5942">🇻🇳</span>
      <span class="u-f13ee910">Tiếng Việt</span>
    </div>
  </div>

  <div class="translate-display">
    <div id="translate-user-main-text" class="translate-text-main">Bấm nút micro để nói tiếng Việt...</div>
    <div id="translate-user-trans-text" class="translate-text-sub"></div>
    <div id="translate-user-status" class="translate-status-pill">🟢 Đang chờ bạn nói</div>
  </div>

  <div class="translate-mic-zone">
    <button
      id="btn-translate-user-mic"
      class="translate-mic-btn"
      title="Bấm để nói tiếng Việt"
      aria-label="Micro nói tiếng Việt"
    >
      🎙️
    </button>
    <div id="translate-user-meter" class="translate-audio-meter"><div class="meter-bar"></div></div>
  </div>
</div>
