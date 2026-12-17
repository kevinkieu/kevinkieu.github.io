/* ==========================================================================
   Jarvis AI — Danh sách giọng Gemini TTS/Live (single source of truth)
   Nạp tĩnh (static, load trước) để mọi module settings / UI / test đều
   truy cập được mà không phải wait module tts (LAZY).
   Mỗi entry: { name, label, gender }
   ========================================================================== */
(function () {
  'use strict';

  window.GEMINI_TTS_VOICES = [
    { name: 'Charon', label: 'Charon - Nam trầm ấm, phát thanh viên', gender: 'male' },
    { name: 'Puck', label: 'Puck - Nam tươi vui, dí dỏm, tự nhiên', gender: 'male' },
    { name: 'Fenrir', label: 'Fenrir - Nam sôi nổi, mạnh mẽ, nhiệt huyết', gender: 'male' },
    { name: 'Enceladus', label: 'Enceladus - Nam trầm sâu, học thuật, uy tín', gender: 'male' },
    { name: 'Alnilam', label: 'Alnilam - Nam điềm đạm, tin cậy', gender: 'male' },
    { name: 'Rasalgethi', label: 'Rasalgethi - Nam tự tin, năng động', gender: 'male' },
    { name: 'Iapetus', label: 'Iapetus - Nam sâu sắc, ấm áp', gender: 'male' },
    { name: 'Algieba', label: 'Algieba - Nam lịch thiệp, đĩnh đạc', gender: 'male' },
    { name: 'Algenib', label: 'Algenib - Nam trẻ trung, hiện đại', gender: 'male' },
    { name: 'Orus', label: 'Orus - Nam truyền thông, dứt khoát', gender: 'male' },
    { name: 'Schedar', label: 'Schedar - Nam tự nhiên, gần gũi', gender: 'male' },
    { name: 'Aoede', label: 'Aoede - Nữ truyền cảm, cuốn hút, mượt mà', gender: 'female' },
    { name: 'Kore', label: 'Kore - Nữ dịu dàng, ấm áp, sâu lắng', gender: 'female' },
    { name: 'Leda', label: 'Leda - Nữ tươi sáng, thanh lịch, chuyên nghiệp', gender: 'female' },
    { name: 'Zephyr', label: 'Zephyr - Nữ nhẹ nhàng, êm dịu, thư giãn', gender: 'female' },
    { name: 'Autonoe', label: 'Autonoe - Nữ rạng rỡ, năng lượng, hoạt bát', gender: 'female' },
    { name: 'Callirrhoe', label: 'Callirrhoe - Nữ thư thái, mềm mại', gender: 'female' },
    { name: 'Despina', label: 'Despina - Nữ sắc sảo, tự tin', gender: 'female' },
    { name: 'Galatea', label: 'Galatea - Nữ tinh tế, sang trọng', gender: 'female' },
    { name: 'Thalassa', label: 'Thalassa - Nữ trong trẻo, ngọt ngào', gender: 'female' },
  ];

  // Re-export qua JarvisTTS.getVoices để module tts.js (LAZY) dùng được
  window.JarvisTTS = window.JarvisTTS || {};
  if (!window.JarvisTTS.getVoices) {
    window.JarvisTTS.getVoices = () => (window.GEMINI_TTS_VOICES || []).slice();
  }
})();
