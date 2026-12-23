<script lang="ts">
  // TTS Studio island (Wave C strangler): this component owns the markup of
  // partials/tts.html. js/tts.js keeps every selector, listener and dialog
  // bridge, so the template is intentionally static and mirrors the legacy
  // partial line for line (ids, classes, option values and defaults included).
</script>

<!-- HEADER -->
  <div class="tts-header-bar">
    <div class="tts-header-title">
      <div class="tts-header-icon">🎙️</div>
      <div>
        <div style="display: flex" class="u-32004eee">
          <span>Gemini TTS Studio Pro</span>
          <div class="tts-header-badges">
            <span class="tts-badge tts-badge-mp3">⚡ Xuất MP3 &amp; WAV</span>
            <span class="tts-badge tts-badge-voices">20+ Giọng đọc</span>
          </div>
        </div>
        <div class="u-2ab2e94b">Phòng thu AI cao cấp: Đơn thoại &amp; Podcast Đối thoại A/B • Cảm xúc • Phương ngữ</div>
      </div>
    </div>
    <button id="btn-close-tts-studio" class="close-btn icon-btn" title="Đóng Studio" aria-label="Đóng Studio">×</button>
  </div>

  <!-- MOBILE SEGMENTED TABS -->
  <div class="tts-mobile-nav" id="tts-mobile-tabs">
    <button type="button" class="tts-mobile-nav-btn active" data-tab="editor" id="tts-tab-btn-editor">
      ✍️ Soạn thảo
    </button>
    <button type="button" class="tts-mobile-nav-btn" data-tab="settings" id="tts-tab-btn-settings">
      ⚙️ Cấu hình &amp; Giọng
    </button>
    <button type="button" class="tts-mobile-nav-btn" data-tab="history" id="tts-tab-btn-history">
      📜 Lịch sử (<span id="tts-mobile-hist-count">0</span>)
    </button>
  </div>

  <!-- MAIN LAYOUT BODY (GRID) -->
  <div class="tts-layout-body">
    <!-- LEFT COLUMN: SETTINGS & VOICES -->
    <div id="tts-col-settings" style="display: flex" class="u-d3ce733c">
      <!-- CARD: CHẾ ĐỘ & MODEL -->
      <div class="tts-card">
        <div class="tts-card-title">
          <span>🎭 Chế độ phòng thu</span>
        </div>
        <div class="tts-mode-pill-group">
          <button type="button" id="tts-mode-single-btn" class="tts-mode-pill active">👤 Đơn thoại</button>
          <button type="button" id="tts-mode-dialogue-btn" class="tts-mode-pill">👥 Hội thoại A/B</button>
        </div>

        <div class="tts-field-group">
          <label class="tts-field-label" for="tts-model-select">Mô hình AI:</label>
          <select id="tts-model-select" class="tts-select">
            <option value="gemini-3.8-flash-lite-tts" selected="">
              gemini-3.8-flash-lite-tts (Khuyên dùng - Nhanh &amp; Ổn định)
            </option>
            <option value="gemini-3.8-flash-tts">gemini-3.8-flash-tts (Chuẩn Studio)</option>
          </select>
        </div>

        <div class="tts-field-group">
          <label class="tts-field-label" for="tts-key-strategy-select">Chiến lược API Keys:</label>
          <select id="tts-key-strategy-select" class="tts-select">
            <option value="auto" selected="">🔄 Tự động xoay 10 Keys Jarvis AI (Failover)</option>
            <option value="1">Key 1</option>
            <option value="2">Key 2</option>
            <option value="3">Key 3</option>
            <option value="4">Key 4</option>
            <option value="5">Key 5</option>
            <option value="6">Key 6</option>
            <option value="7">Key 7</option>
            <option value="8">Key 8</option>
            <option value="9">Key 9</option>
            <option value="10">Key 10</option>
          </select>
          <span id="tts-key-count-info" class="u-3e8cd11f"></span>
        </div>
      </div>

      <!-- CARD: GIỌNG ĐỌC & PHONG CÁCH -->
      <div class="tts-card">
        <div class="tts-card-title">
          <span>🎙️ Giọng đọc &amp; Phong cách</span>
        </div>

        <div class="tts-field-group">
          <label class="tts-field-label" for="tts-lang-select">Ngôn ngữ:</label>
          <select id="tts-lang-select" class="tts-select">
            <option value="vi" selected="">🇻🇳 Tiếng Việt</option>
            <option value="en-US">🇺🇸 English (US)</option>
            <option value="en-GB">🇬🇧 English (UK)</option>
            <option value="en-AU">🇦🇺 English (Australia)</option>
            <option value="ja-JP">🇯🇵 Japanese</option>
            <option value="ko-KR">🇰🇷 Korean</option>
            <option value="fr-FR">🇫🇷 French</option>
            <option value="de-DE">🇩🇪 German</option>
            <option value="zh-CN">🇨🇳 Chinese</option>
          </select>
        </div>

        <div class="tts-field-group" id="tts-dialect-group">
          <label class="tts-field-label" for="tts-dialect-select">Phương ngữ / Vùng miền:</label>
          <select id="tts-dialect-select" class="tts-select">
            <option value="Nam chuẩn Sài Gòn" selected="">Giọng Miền Nam (Sài Gòn truyền cảm)</option>
            <option value="Bắc chuẩn Hà Nội">Giọng Miền Bắc (Hà Nội chuẩn)</option>
            <option value="Trung Huế - Đà Nẵng">Giọng Miền Trung (Huế / Đà Nẵng)</option>
            <option value="Phát thanh toàn quốc">Giọng Phát thanh toàn quốc chuẩn</option>
          </select>
        </div>

        <!-- SINGLE VOICE PANEL -->
        <div id="tts-single-voice-panel" class="tts-field-group">
          <label class="tts-field-label" for="tts-voice-select">Giọng đọc đơn thoại:</label>
          <!--
            Danh sách giọng đọc được populate bởi JS từ window.GEMINI_TTS_VOICES
            (js/tts-voices.js, single source of truth). Nếu không có JS, fallback
            hiển thị 1 giọng Charon để không trống select.
          -->
          <select id="tts-voice-select" class="tts-select">
            <option value="Charon" selected="">Charon - Nam trầm ấm, phát thanh viên</option>
          </select>
        </div>

        <!-- DIALOGUE VOICE PANEL (A/B) -->
        <div id="tts-dialogue-voice-panel" style="display: none" class="u-19bf5e30">
          <div class="tts-field-group">
            <label class="tts-field-label" for="tts-voice-a"
              >Người nói A (<code>A:</code> hoặc <code>[A]:</code>):</label
            >
            <select id="tts-voice-a" class="tts-select">
              <option value="Charon" selected="">Charon (Nam trầm ấm, Host podcast)</option>
              <option value="Puck">Puck (Nam tươi vui)</option>
              <option value="Fenrir">Fenrir (Nam sôi nổi)</option>
              <option value="Enceladus">Enceladus (Nam học thuật)</option>
              <option value="Aoede">Aoede (Nữ truyền cảm)</option>
              <option value="Kore">Kore (Nữ dịu dàng)</option>
              <option value="Leda">Leda (Nữ tươi sáng)</option>
            </select>
          </div>
          <div class="tts-field-group">
            <label class="tts-field-label" for="tts-voice-b"
              >Người nói B (<code>B:</code> hoặc <code>[B]:</code>):</label
            >
            <select id="tts-voice-b" class="tts-select">
              <option value="Aoede" selected="">Aoede (Nữ truyền cảm, Khách mời)</option>
              <option value="Kore">Kore (Nữ dịu dàng)</option>
              <option value="Leda">Leda (Nữ tươi sáng)</option>
              <option value="Zephyr">Zephyr (Nữ nhẹ nhàng)</option>
              <option value="Charon">Charon (Nam trầm ấm)</option>
              <option value="Puck">Puck (Nam dí dỏm)</option>
            </select>
          </div>
        </div>

        <div class="tts-field-group">
          <label class="tts-field-label" for="tts-style-select">Sắc thái biểu cảm:</label>
          <select id="tts-style-select" class="tts-select">
            <option value="Tự nhiên, gần gũi" selected="">Tự nhiên, trò chuyện gần gũi</option>
            <option value="Truyền hình, thời sự chuyên nghiệp">Bản tin truyền hình / Thời sự</option>
            <option value="Kể chuyện, audiobook truyền cảm">Kể chuyện / Sách nói cảm xúc</option>
            <option value="Podcast chill, tâm sự đêm muộn">Podcast tâm sự / Thư giãn</option>
            <option value="Hào hứng, quảng cáo cuốn hút">Hào hứng / Giới thiệu sản phẩm</option>
            <option value="Thì thầm thư giãn, ASMR">Thì thầm thư giãn (Whisper)</option>
            <option value="Nghiêm túc, trang trọng, học thuật">Nghiêm túc / Thuyết trình học thuật</option>
          </select>
        </div>

        <div class="tts-field-group">
          <label class="tts-field-label" for="tts-speed-select">Tốc độ đọc:</label>
          <select id="tts-speed-select" class="tts-select">
            <option value="chậm rãi, khoan thai">0.85x - Chậm rãi, khoan thai</option>
            <option value="vừa phải, tự nhiên" selected="">1.0x - Vừa phải, tự nhiên chuẩn</option>
            <option value="nhanh nhẹn, linh hoạt">1.15x - Nhanh nhẹn, linh hoạt</option>
            <option value="nhanh, dứt khoát">1.3x - Nhanh, dứt khoát</option>
            <option value="rất nhanh, tổng kết ngắn">1.5x - Rất nhanh</option>
          </select>
        </div>
      </div>
    </div>

    <!-- RIGHT COLUMN: EDITOR, CONTROLS, PLAYER DECK, HISTORY -->
    <div id="tts-col-editor" style="display: flex" class="u-d3ce733c">
      <!-- CARD: SOẠN THẢO VĂN BẢN -->
      <div class="tts-card">
        <div class="tts-card-title">
          <span>✍️ Kịch bản âm thanh</span>
          <div class="tts-chip-group">
            <button type="button" class="tts-chip-btn" id="tts-preset-news">📰 Bản tin</button>
            <button type="button" class="tts-chip-btn" id="tts-preset-story">📖 Kể chuyện</button>
            <button type="button" class="tts-chip-btn" id="tts-preset-ads">📢 Quảng cáo</button>
            <button type="button" class="tts-chip-btn" id="tts-preset-podcast">🎙️ Podcast A/B</button>
            <button type="button" class="tts-chip-btn u-efb496cd" id="tts-clear-btn">🧹 Xóa</button>
          </div>
        </div>

        <!-- EXPRESSION TAGS TOOLBAR -->
        <div>
          <div class="u-5bcdec02">💡 Chèn thẻ cảm xúc &amp; nhịp điệu (Đặt con trỏ và bấm để chèn):</div>
          <div class="tts-expr-toolbar">
            <button type="button" class="tts-expr-btn" data-tag="&lt;whisper&gt;">🤫 &lt;whisper&gt;</button>
            <button type="button" class="tts-expr-btn" data-tag="&lt;chuckle&gt;">😄 &lt;chuckle&gt;</button>
            <button type="button" class="tts-expr-btn" data-tag="&lt;sigh&gt;">😮‍💨 &lt;sigh&gt;</button>
            <button type="button" class="tts-expr-btn" data-tag="&lt;gasp&gt;">😲 &lt;gasp&gt;</button>
            <button type="button" class="tts-expr-btn" data-tag="&lt;shout&gt;">🗣️ &lt;shout&gt;</button>
            <button type="button" class="tts-expr-btn" data-tag="&lt;pause duration='1s'/&gt;">⏸️ &lt;pause&gt;</button>
            <button type="button" class="tts-expr-btn" data-tag="&lt;emphasis&gt;">✨ &lt;emphasis&gt;</button>
            <button type="button" class="tts-expr-btn" data-tag="&lt;cheerful&gt;">😊 &lt;cheerful&gt;</button>
            <button type="button" class="tts-expr-btn" data-tag="&lt;sad&gt;">😔 &lt;sad&gt;</button>
          </div>
        </div>

        <!-- TEXTAREA -->
        <textarea
          id="tts-editor-input"
          class="tts-editor-textarea"
          placeholder="Nhập hoặc dán văn bản cần đọc vào đây... (Hoặc bấm '🎙️ Studio' trên tin nhắn của Jarvis để đưa nội dung vào ngay!)"
        ></textarea>

        <!-- STATS -->
        <div class="tts-stats-bar">
          <div style="display: flex" class="u-c132a7ca">
            <span>Ký tự: <strong id="tts-stat-chars">0</strong></span>
            <span>Từ: <strong id="tts-stat-words">0</strong></span>
            <span>Ước lượng: <strong id="tts-stat-est-time">0:00</strong></span>
          </div>
          <span id="tts-stat-mode-badge" class="u-0bdd5a39">👤 Chế độ: Đơn thoại</span>
        </div>

        <!-- PROGRESS BOX -->
        <div id="tts-progress-box" class="tts-progress-box">
          <div style="display: flex" class="u-934612bd">
            <span id="tts-progress-status" class="u-ed5e0dc2">Đang khởi tạo...</span>
            <span id="tts-progress-percent">0%</span>
          </div>
          <div class="tts-progress-track">
            <div id="tts-progress-fill" class="tts-progress-fill"></div>
          </div>
        </div>

        <!-- GENERATE BUTTON -->
        <button id="btn-generate-audio" class="btn primary u-311fa757" style="display: flex">
          ⚡ Tạo Âm Thanh Gemini
        </button>
      </div>

      <!-- MASTER PLAYER DECK -->
      <div id="tts-player-deck" class="tts-player-deck">
        <div class="tts-card-title">
          <div style="display: flex" class="u-5f9774bd">
            <span>🎵 Bàn phát &amp; Xuất âm thanh</span>
            <span id="tts-audio-specs-badge" class="u-c117ecdf">MP3 96kbps • 24kHz</span>
          </div>
        </div>

        <!-- CANVAS VISUALIZER -->
        <canvas id="tts-visualizer-canvas" class="tts-visualizer"></canvas>

        <!-- CONTROLS -->
        <div class="tts-audio-controls">
          <audio id="tts-audio-element" controls="" class="u-9d7f4ef7"></audio>
          <select id="tts-playback-speed-select" class="tts-select u-d260ae2c" title="Tốc độ phát">
            <option value="0.75">0.75x</option>
            <option value="1" selected="">1.0x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
            <option value="2">2.0x</option>
          </select>
        </div>

        <!-- DOWNLOAD ACTIONS (MP3 & WAV) -->
        <div class="tts-dl-group">
          <button
            id="btn-download-mp3"
            class="tts-btn-mp3"
            title="Tải tệp âm thanh định dạng MP3 nhỏ gọn, tiết kiệm dung lượng"
          >
            📥 Tải .MP3 (Nhẹ &amp; Tối ưu)
            <span id="tts-mp3-size-tag" class="u-9be878f4"></span>
          </button>
          <button id="btn-download-wav" class="tts-btn-wav" title="Tải tệp định dạng WAV gốc không nén">
            📥 Tải .WAV (Gốc) <span id="tts-wav-size-tag" class="u-cb137363"></span>
          </button>
        </div>
      </div>
    </div>

    <!-- CARD: LỊCH SỬ ÂM THANH (PERSISTENT LIBRARY) -->
    <div id="tts-col-history" class="tts-card">
      <div class="tts-card-title">
        <span>📜 Thư viện âm thanh đã tạo (<span id="tts-history-count">0</span>)</span>
        <button id="btn-clear-tts-history" class="btn u-9de990b8" title="Xóa toàn bộ lịch sử">🗑️ Xóa hết</button>
      </div>
      <div id="tts-history-container" class="tts-history-list">
        <i id="tts-history-empty" class="u-dd1f434d">Chưa có bản ghi âm thanh nào được lưu.</i>
      </div>
    </div>
  </div>
