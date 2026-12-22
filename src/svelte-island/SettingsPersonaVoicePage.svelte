<!-- Wave C strangler slice 6: preserve legacy persona and voice/motion controls. -->
<div class="settings-category-page-header">
  <button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục">
    <span class="settings-back-arrow">‹</span>
    <span>Nhân vật &amp; Giọng</span>
  </button>
</div>
<div class="settings-category-page-content">
  <fieldset class="settings-group collapsible-section">
    <legend>🎭 Tính cách &amp; Quy tắc của Jarvis</legend>
    <div style="display: flex" class="u-19bf5e30">
      <div>
        <label class="field-label" for="persona-identity-input">Danh tính mặc định (dùng khi phiên không có System Instruction):</label>
        <textarea id="persona-identity-input" rows="2" class="modern-textarea" placeholder="Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện."></textarea>
      </div>
      <div>
        <label class="field-label" for="persona-tone-input">Phong cách &amp; cách xưng hô:</label>
        <textarea id="persona-tone-input" rows="2" class="modern-textarea" placeholder="Ví dụ: Xưng 'tôi' - gọi 'anh', trả lời ngắn gọn, đi thẳng vào ý chính, hạn chế lan man."></textarea>
      </div>
      <div style="display: flex" class="u-c0340b43">
        <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-time" checked /> ⏱️ Luôn nhắc mốc thời gian thực tế (tránh tính sai tuổi/năm)</label>
        <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-privacy" checked /> 🔒 Không tự nhắc chuyện gia đình / đời tư khi không được hỏi</label>
        <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-rule-thinking" checked /> 🧠 Buộc viết câu trả lời hoàn chỉnh sau khi suy luận</label>
        <label style="display: flex" class="u-c3ac8668"><input type="checkbox" id="persona-card-inject" checked /> 💉 Tự chèn thẻ tính cách ngắn vào đầu mỗi lượt chat (kể cả model local)</label>
      </div>
      <div class="u-9f2997a4">Cấu hình này lưu vào backup JSON và đồng bộ Gist, không còn viết cứng trong source code.</div>
      <button id="btn-persona-reset" class="btn u-ad5b1cfb">🔄 Khôi phục mặc định</button>
    </div>
  </fieldset>

  <fieldset class="settings-group collapsible-section">
    <legend>🎭 Nhân vật &amp; Danh tính (Persona &amp; Identity)</legend>
    <div style="margin-bottom: 12px">
      <button id="btn-open-personas" class="btn primary" style="width: 100%" aria-label="Mở quản lý nhân vật">🎭 Quản lý nhân vật (tạo/sửa/xoá/chuyển đổi)</button>
      <p class="settings-hint" style="margin-top: 8px; font-size: 0.85rem; color: var(--text-muted)">
        Mỗi nhân vật có tên, avatar (emoji/ảnh), system prompt, giọng nói ưu tiên và các quy tắc.
        <strong>Ảnh avatar được nén và lưu cục bộ (IndexedDB), không đồng bộ qua Gist/backup.</strong>
        Chỉ định danh, prompt, giọng nói và quy tắc được đồng bộ.
        <br />Tìm kiếm: "nhân vật", "persona", "tính cách", "avatar", "danh tính"
      </p>
      <div id="active-persona-display" style="margin-top: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; display: none">
        <strong>Đang hoạt động:</strong> <span id="active-persona-name"></span>
        <span id="active-persona-avatar" style="margin-left: 8px"></span>
      </div>
    </div>
  </fieldset>

  <fieldset class="settings-group collapsible-section">
    <legend>🎤 Giọng &amp; Chuyển động (Voice &amp; Motion)</legend>
    <div class="voice-motion-panel">
      <div class="vm-subsection">
        <h4 class="vm-subtitle">🗣️ Giọng đọc TTS theo ngữ cảnh</h4>
        <div class="vm-grid">
          <div class="vm-field"><label class="vm-label" for="tts-voice-chat">Chat:</label><select id="tts-voice-chat" class="modern-select"></select><label class="vm-label" for="tts-speed-chat">Tốc độ:</label><input type="number" id="tts-speed-chat" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0" /></div>
          <div class="vm-field"><label class="vm-label" for="tts-voice-briefing">Bản tin:</label><select id="tts-voice-briefing" class="modern-select"></select><label class="vm-label" for="tts-speed-briefing">Tốc độ:</label><input type="number" id="tts-speed-briefing" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0" /></div>
          <div class="vm-field"><label class="vm-label" for="tts-voice-translate">Phiên dịch:</label><select id="tts-voice-translate" class="modern-select"></select><label class="vm-label" for="tts-speed-translate">Tốc độ:</label><input type="number" id="tts-speed-translate" class="modern-input" min="0.5" max="2.0" step="0.1" value="1.0" /></div>
        </div>
        <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "giong doc", "toc do", "tts voice"</p>
      </div>
      <div class="vm-subsection">
        <h4 class="vm-subtitle">🔔 Âm thanh &amp; Rung</h4>
        <div class="vm-row"><label class="vm-checkbox-label"><input type="checkbox" id="send-sound-enabled" checked /> 🔊 Âm thanh gửi tin nhắn</label></div>
        <div class="vm-row"><label class="vm-label" for="sound-pack-select">Gói âm thanh:</label><select id="sound-pack-select" class="modern-select"><option value="light">Nhẹ</option><option value="minimal">Tối giản</option><option value="none">Tắt</option></select></div>
        <div class="vm-row"><label class="vm-label" for="med-chime-select">Chuông nhắc thuốc:</label><select id="med-chime-select" class="modern-select"><option value="gentle">Nhẹ nhàng</option><option value="bright">Tươi sáng</option><option value="silent">Im lặng</option></select></div>
        <div class="vm-row"><label class="vm-label" for="vibration-level-select">Mức rung:</label><select id="vibration-level-select" class="modern-select"><option value="off">Tắt</option><option value="light">Nhẹ</option><option value="strong">Mạnh</option></select></div>
        <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tìm: "am thanh", "rung", "vibration"</p>
      </div>
      <div class="vm-subsection">
        <h4 class="vm-subtitle">✨ Mức độ chuyển động</h4>
        <div class="vm-row"><label class="vm-label" for="animation-level-select">Animation:</label><select id="animation-level-select" class="modern-select"><option value="full">Đầy đủ</option><option value="subtle">Tinh tế</option><option value="off">Tắt</option></select></div>
        <p class="settings-hint" style="font-size: 0.8rem; margin-top: 8px">Tôn trọng prefers-reduced-motion. Tự giảm trên máy yếu.<br />Tìm: "chuyen dong", "animation"</p>
      </div>
    </div>
  </fieldset>
</div>
