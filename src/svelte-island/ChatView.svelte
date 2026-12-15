<script lang="ts">
  // ChatView island (Phase 2, strangler): giữ NGUYÊN markup/ID của bản vanilla
  // (index.html cũ) để toàn bộ module JS khác không phải đổi. Island chỉ sở hữu DOM.
  // Message list rendering (js/chat-render.js) vẫn vanilla, ghi vào #chat-container.
  //
  // Wave 1 (Phase 7 slice 2): bỏ inline `style="…"`, dùng class CSS + token; icon SVG
  // (sprite Lucide-style) thay emoji; nhãn phiên bản đọc động từ meta thật.

  let appVersion = $state('…');

  $effect(() => {
    const meta = document.querySelector('meta[name="jarvis-app-version"]');
    if (meta) appVersion = meta.getAttribute('content') || '…';
  });
</script>

        <header class="main-header">
          <div class="header-left">
            <button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar">
              <svg class="icon" viewBox="0 0 24 24"><use href="#i-menu" /></svg>
            </button>
            <div class="header-brand">
              <span class="header-brand-name">Jarvis AI</span>
              <span class="pulse-dot" title="Hệ thống trực tuyến"></span>
              <span class="version-badge mobile-hidden" title="Phiên bản ứng dụng">v{appVersion}</span>
            </div>
          </div>

          <div class="header-right">
            <!-- Nút dùng nhiều nhất trên mobile giữ nguyên vị trí (không bao giờ bị đưa vào menu "...") -->
            <!-- CLOUD SYNC HEADER BUTTON (DESKTOP ONLY - ON MOBILE IT IS ON THE INPUT TOOLBAR) -->
            <button
              id="btn-cloud-sync-header"
              class="btn header-pill mobile-hidden"
              onclick={() => window.openCloudSyncModal?.()}
              title="Đồng bộ Cloud Đa thiết bị (Gist)"
              aria-label="Đồng bộ Cloud (Gist)"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud" /></svg>
              <span id="header-sync-label">Đồng bộ</span>
              <span id="header-sync-time" class="header-sync-time"></span>
            </button>

            <!-- LIVE CALL OPEN BUTTON (CIRCULAR COMPACT ON MOBILE) - KEEP PROMINENT -->
            <button
              id="btn-live-call-open"
              class="btn header-pill accent"
              onclick={() => window.startLiveVoiceCall?.()}
              title="Gọi Live AI"
              aria-label="Gọi Live AI"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-phone" /></svg>
              <span class="mobile-hidden">Gọi Live AI</span>
            </button>

            <!-- MEMORY / SECOND BRAIN BUTTON -->
            <button
              id="btn-open-memory-header"
              class="btn header-pill"
              onclick={() => window.openKnowledgeModal?.()}
              title="Bộ Não Jarvis & Bản Đồ Tri Thức (Second Brain)"
              aria-label="Trí nhớ & Bản đồ tri thức"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain" /></svg>
              <span class="mobile-hidden">Trí nhớ</span>
            </button>

            <!-- THEME BUTTON -->
            <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối">
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-moon" /></svg>
              <span class="mobile-hidden">Tự động</span>
            </button>

            <!-- QUICK COMMAND PALETTE BUTTON -->
            <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh">
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-zap" /></svg>
              <span class="mobile-hidden">Lệnh</span>
              <kbd class="kbd-hint mobile-hidden">Ctrl+K</kbd>
            </button>

            <!-- MENU "..." CHỨA CÁC NÚT ÍT DÙNG (hiện ra khi bấm) -->
            <div class="header-more-wrap">
              <button
                id="btn-header-more"
                class="btn header-pill"
                onclick={() => window.toggleHeaderMore?.()}
                title="Thêm nút khác"
                aria-label="Thêm thao tác"
                aria-expanded="false"
                aria-controls="header-more-panel"
              >
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-more" /></svg>
              </button>
              <div id="header-more-panel" class="header-more-panel">
                <!-- LIVE TRANSLATE DUAL SCREEN BUTTON -->
                <button
                  id="btn-open-live-translate"
                  class="btn header-pill"
                  onclick={() => window.openLiveTranslateModal?.()}
                  title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)"
                  aria-label="Thông dịch Live 2 chiều"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe" /></svg>
                  <span class="mobile-hidden">Dịch Live</span>
                </button>

                <!-- DAILY BRIEFING & MORNING ASSISTANT -->
                <button
                  id="btn-open-briefing"
                  class="btn header-pill"
                  onclick={() => window.openDailyBriefing?.()}
                  title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)"
                  aria-label="Bản tin ngày mới"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise" /></svg>
                  <span class="mobile-hidden">Bản tin</span>
                </button>

                <!-- TTS STUDIO BUTTON -->
                <button
                  id="btn-tts-studio-header"
                  class="btn header-pill"
                  onclick={() => window.openTTSStudioModal?.()}
                  title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"
                  aria-label="Studio TTS"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic" /></svg>
                  <span class="mobile-hidden">Studio TTS</span>
                </button>

                <!-- KEY QUOTA INDICATOR (DISTRIBUTED G-COUNTER) -->
                <button
                  id="btn-key-quota-header"
                  class="btn header-pill"
                  title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key"
                  aria-label="Hạn ngạch Key Google AI Studio"
                >
                  <span id="key-quota-dot" class="quota-dot"></span>
                  <span id="key-quota-label" class="quota-label">Key 1: 0/20</span>
                </button>

                <!-- MULTI-PANE TOGGLE (DESKTOP) — panel ghi chú nhanh bên phải -->
                <button
                  id="btn-toggle-side-panel"
                  class="btn header-pill"
                  title="Mở/đóng panel Ghi chú nhanh (multi-pane)"
                  aria-label="Mở/đóng panel Ghi chú nhanh"
                >
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-note" /></svg>
                  <span class="mobile-hidden">Panel</span>
                </button>

                <!-- GLOBAL SEARCH BUTTON -->
                <div class="header-search-bar header-more-search">
                  <input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..." />
                  <button
                    id="btn-global-search"
                    class="icon-btn icon-btn-sm"
                    aria-label="Tìm kiếm"
                    title="Tìm kiếm"
                  >
                    <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-search" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        <!-- MULTI TABS CONTAINER -->
        <div id="tabs-container"></div>

        <!-- CHAT MESSAGE LIST -->
        <div id="chat-container"></div>

        <!-- ATTACHMENT PREVIEW DRAWER -->
        <div id="image-preview-container">
          <div class="preview-head">
            <strong class="preview-title">
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip" /></svg>
              Tài liệu đính kèm:
            </strong>
            <button id="clear-all-images" class="btn danger btn-xs">Xóa hết</button>
          </div>
          <div id="image-preview-grid"></div>
          <div id="text-files-list" class="text-files-list"></div>
        </div>

        <!-- LATENCY & TOKEN COUNTER BAR WITH PROGRESS BAR -->
        <div class="token-counter-bar" style="display: none">
          <span>
            <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-clock" /></svg>
            Độ trễ: <strong id="latency-val">0</strong>ms
          </span>
          <span>
            ~ <strong id="token-count">0</strong> tokens
            <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div>
          </span>
        </div>

        <!-- BOTTOM INPUT PANEL -->
        <div class="bottom-input-panel">
          <!-- CẢNH BÁO NGẮN RAG (compact inline warning) — hiện khi nạp Trí nhớ RAG thất bại -->
          <div id="rag-error-warning" class="rag-error-warning" style="display: none">
            <div class="rag-error-warning-row">
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-alert" /></svg>
              <span id="rag-error-warning-text" class="rag-error-warning-text">Không nạp được Trí nhớ RAG</span>
              <button id="rag-error-warning-retry" type="button" class="btn-xs btn-primary-solid" title="Thử lại">
                Thử lại
              </button>
            </div>
            <div id="rag-error-warning-details" class="rag-error-warning-details" style="display: none"></div>
          </div>
          <div class="input-tools-scroll">
            <label
              class="tool-chip tool-chip-attach"
              for="file-upload"
              title="Đính kèm ảnh, video, PDF, txt, code"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-paperclip" /></svg>
              Đính kèm (<span id="file-count">0</span>)
            </label>
            <input
              type="file"
              id="file-upload"
              class="file-upload-input"
              accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*"
              multiple
            />

            <button
              id="btn-toggle-web-chip"
              class="tool-chip tool-chip-web mobile-only-chip"
              title="Bật/Tắt Tìm kiếm Web cho lượt gửi tiếp theo"
              aria-pressed="false"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe" /></svg>
              Web: <strong id="web-search-state">TẮT</strong>
            </button>

            <button
              id="btn-toggle-session-memory"
              class="tool-chip tool-chip-context"
              title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-message" /></svg>
              Ngữ cảnh: <strong id="session-memory-state" class="state-on">BẬT</strong>
            </button>

            <button
              id="btn-toggle-rag-memory"
              class="tool-chip tool-chip-rag"
              title="Bật/Tắt Trí nhớ vĩnh cửu & RAG (Gemini Embedding 2) cho phiên này"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-brain" /></svg>
              Trí nhớ RAG: <strong id="rag-memory-state" class="state-on">BẬT</strong>
            </button>

            <button
              id="btn-open-knowledge-chip"
              class="tool-chip chip-secondary"
              onclick={() => window.openKnowledgeModal?.()}
              title="Mở Kho Tri Thức Cá Nhân & RAG Studio"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book" /></svg>
              Kho tri thức
            </button>

            <button
              id="btn-open-tts-studio"
              class="tool-chip chip-secondary tool-chip-tts"
              onclick={() => window.openTTSStudioModal?.()}
              title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic" /></svg>
              Studio TTS
            </button>

            <button
              id="btn-composer-more"
              class="tool-chip composer-more-btn"
              onclick={() => window.toggleComposerMore?.()}
              title="Thêm công cụ"
              aria-label="Thêm công cụ soạn tin"
              aria-expanded="false"
              aria-controls="composer-more-sheet"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-plus" /></svg>
              <span class="composer-more-label">Thêm</span>
            </button>
          </div>

          <!-- ACTION SHEET mobile: các chip phụ (chỉ hiện trên điện thoại) -->
          <div id="composer-more-sheet" class="composer-more-sheet" role="menu" aria-label="Công cụ soạn tin khác">
            <button id="btn-more-knowledge" class="tool-chip" role="menuitem" onclick={() => window.openKnowledgeModal?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-book" /></svg> Kho tri thức
            </button>
            <button id="btn-more-tts" class="tool-chip" role="menuitem" onclick={() => window.openTTSStudioModal?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic" /></svg> Studio TTS
            </button>
            <button id="btn-more-briefing" class="tool-chip" role="menuitem" onclick={() => window.openDailyBriefing?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-sunrise" /></svg> Bản tin
            </button>
            <button id="btn-more-translate" class="tool-chip" role="menuitem" onclick={() => window.openLiveTranslateModal?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-globe" /></svg> Dịch Live
            </button>
            <button id="btn-more-sync" class="tool-chip" role="menuitem" onclick={() => window.openCloudSyncModal?.()}>
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-cloud" /></svg> Đồng bộ
            </button>
          </div>

          <!-- HANDS-FREE VOICE STATUS BANNER -->
          <div id="hands-free-banner" class="hands-free-banner" style="display: none">
            <div class="hf-status-left">
              <span class="hf-pulse-dot"></span>
              <span id="hf-status-text">Đang lắng nghe...</span>
            </div>
            <div class="hf-status-right">
              <span id="hf-transcript-preview" class="hf-transcript"></span>
              <button
                id="btn-send-hands-free"
                class="btn primary btn-xs-hf"
                type="button"
                style="display: none"
                title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng"
              >
                Gửi ngay
                <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-send" /></svg>
              </button>
              <button
                id="btn-stop-hands-free"
                class="btn btn-xs-hf btn-hf-stop"
                type="button"
                title="Tắt chế độ rảnh tay"
              >
                Dừng
              </button>
            </div>
          </div>

          <div
            id="offline-queue-badge"
            class="offline-queue-badge"
            style="display: none"
            title="Tin nhắn đang chờ gửi khi có mạng"
          ></div>
          <div class="input-container-box">
            <!-- Phase 2: textarea #user-input + nút #send-button do Composer island render -->
            <div id="composer-root"></div>
            <button
              id="btn-hands-free-voice"
              class="icon-btn hands-free-mic-btn"
              type="button"
              aria-label="Trò chuyện rảnh tay"
              title="Trò chuyện rảnh tay 2 chiều liên tục (Hands-Free Voice Flow)"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#i-mic" /></svg>
            </button>
            <!-- #send-button nay do Composer island render (Phase 2) -->
          </div>
        </div>