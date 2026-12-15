<script lang="ts">
  // ChatView island (Phase 2, strangler): giữ NGUYÊN markup/ID của bản vanilla
  // (index.html cũ) để toàn bộ module JS khác không phải đổi. Island chỉ sở hữu DOM.
  // Message list rendering (js/chat-render.js) vẫn vanilla, ghi vào #chat-container.
</script>

        <header class="main-header">
          <div class="header-left">
            <button id="toggle-sidebar-btn" class="icon-btn mobile-only" aria-label="Mở Sidebar" title="Mở Sidebar">
              <svg class="icon" viewBox="0 0 24 24">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div style="display: flex; align-items: center; gap: 6px; white-space: nowrap">
              <span style="font-size: 1.05rem; font-weight: 700; color: var(--primary); white-space: nowrap"
                >Jarvis AI</span
              >
              <span class="pulse-dot" title="Hệ thống trực tuyến"></span>
              <span
                class="mobile-hidden"
                style="
                  font-size: 0.68rem;
                  background: linear-gradient(135deg, #0284c7, #2563eb);
                  color: white;
                  padding: 2px 7px;
                  border-radius: 10px;
                  font-weight: 700;
                  letter-spacing: 0.02em;
                "
                >v3.3 Mobile</span
              >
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
              ☁️ <span id="header-sync-label">Đồng bộ</span>
              <span
                id="header-sync-time"
                style="font-size: 0.68rem; opacity: 0.88; font-weight: 400; margin-left: 2px"
              ></span>
            </button>

            <!-- LIVE CALL OPEN BUTTON (CIRCULAR COMPACT ON MOBILE) - KEEP PROMINENT -->
            <button
              id="btn-live-call-open"
              class="btn header-pill accent"
              onclick={() => window.startLiveVoiceCall?.()}
              title="Gọi Live AI"
              aria-label="Gọi Live AI"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                />
              </svg>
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
              🧠 <span class="mobile-hidden">Trí nhớ</span>
            </button>

            <!-- THEME BUTTON -->
            <button id="btn-theme" class="btn header-pill" title="Chuyển chế độ Sáng / Tối" aria-label="Đổi chế độ sáng/tối">
              🌙 <span class="mobile-hidden">Tự động</span>
            </button>

            <!-- QUICK COMMAND PALETTE BUTTON -->
            <button id="btn-trigger-cmd" class="btn header-pill" title="Mở bảng lệnh nhanh (Ctrl+K)" aria-label="Bảng lệnh nhanh">
              <svg class="icon icon-sm" viewBox="0 0 24 24">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              <span class="mobile-hidden">Lệnh</span>
              <kbd
                class="mobile-hidden"
                style="
                  font-family: monospace;
                  background: var(--input-bg);
                  padding: 1px 4px;
                  border-radius: 3px;
                  border: 1px solid var(--border);
                  font-size: 0.7rem;
                "
                >Ctrl+K</kbd
              >
            </button>

            <!-- MENU "..." CHỨA CÁC NÚT ÍT DÙNG (hiện ra khi bấm) -->
            <div class="header-more-wrap" style="position: relative; display: inline-flex; align-items: center">
              <button
                id="btn-header-more"
                class="btn header-pill"
                onclick={() => window.toggleHeaderMore?.()}
                title="Thêm nút khác"
                aria-label="Thêm thao tác"
                style="padding: 5px 8px"
              >
                <span style="font-size: 1.1rem; line-height: 1">…</span>
              </button>
              <div id="header-more-panel" class="header-more-panel" style="display: none">
                <!-- LIVE TRANSLATE DUAL SCREEN BUTTON -->
                <button
                  id="btn-open-live-translate"
                  class="btn header-pill"
                  onclick={() => window.openLiveTranslateModal?.()}
                  title="Thông dịch viên Đối thoại 2 chiều (Gemini 3.5 Live Translate)"
                  aria-label="Thông dịch Live 2 chiều"
                >
                  🌐 <span class="mobile-hidden">Dịch Live</span>
                </button>

                <!-- DAILY BRIEFING & MORNING ASSISTANT -->
                <button
                  id="btn-open-briefing"
                  class="btn header-pill"
                  onclick={() => window.openDailyBriefing?.()}
                  title="Bản tin Ngày mới · Jarvis Briefing (Thời tiết, Tin nóng AI/Tech, Kế hoạch)"
                  aria-label="Bản tin ngày mới"
                >
                  🌅 <span class="mobile-hidden">Bản tin</span>
                </button>

                <!-- TTS STUDIO BUTTON -->
                <button
                  id="btn-tts-studio-header"
                  class="btn header-pill"
                  onclick={() => window.openTTSStudioModal?.()}
                  title="Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"
                  aria-label="Studio TTS"
                >
                  🎙️ <span class="mobile-hidden">Studio TTS</span>
                </button>

                <!-- KEY QUOTA INDICATOR (DISTRIBUTED G-COUNTER) -->
                <button
                  id="btn-key-quota-header"
                  class="btn header-pill"
                  title="Hạn ngạch Google AI Studio (20 RPD cho 3.6/3.8 Flash) • Bấm hoặc gõ /quota để xem chi tiết 10 Key"
                  aria-label="Hạn ngạch Key Google AI Studio"
                >
                  <span
                    id="key-quota-dot"
                    style="width: 8px; height: 8px; border-radius: 50%; background: #10b981; display: inline-block"
                  ></span>
                  <span id="key-quota-label" style="color: var(--text-main)">🔑 Key 1: 0/20</span>
                </button>

                <!-- MULTI-PANE TOGGLE (DESKTOP) — panel ghi chú nhanh bên phải -->
                <button
                  id="btn-toggle-side-panel"
                  class="btn header-pill"
                  title="Mở/đóng panel Ghi chú nhanh (multi-pane)"
                  aria-label="Mở/đóng panel Ghi chú nhanh"
                >
                  📝 <span class="mobile-hidden">Panel</span>
                </button>

                <!-- GLOBAL SEARCH BUTTON -->
                <div class="header-search-bar header-more-search" style="margin-top: 6px">
                  <input type="text" id="search-chat-input" placeholder="Tìm kiếm phiên..." />
                  <button
                    id="btn-global-search"
                    class="icon-btn"
                    style="width: 32px; height: 32px"
                    aria-label="Tìm kiếm"
                    title="Tìm kiếm"
                  >
                    <svg class="icon icon-sm" viewBox="0 0 24 24">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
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
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px">
            <strong style="font-size: 0.82rem; color: var(--primary)">📎 Tài liệu đính kèm:</strong>
            <button id="clear-all-images" class="btn danger" style="padding: 3px 10px; font-size: 0.75rem">
              Xóa hết
            </button>
          </div>
          <div id="image-preview-grid"></div>
          <div id="text-files-list" style="font-size: 0.82rem; margin-top: 6px; color: var(--primary)"></div>
        </div>

        <!-- LATENCY & TOKEN COUNTER BAR WITH PROGRESS BAR -->
        <div class="token-counter-bar" style="display: none">
          <span>⏱️ Độ trễ: <strong id="latency-val">0</strong>ms</span>
          <span>
            ~ <strong id="token-count">0</strong> tokens
            <div class="token-bar-track"><div id="token-bar-fill" class="token-bar-fill"></div></div>
          </span>
        </div>

        <!-- BOTTOM INPUT PANEL -->
        <div class="bottom-input-panel">
          <!-- CẢNH BÁO NGẮN RAG (compact inline warning) — hiện khi nạp Trí nhớ RAG thất bại -->
          <div id="rag-error-warning" class="rag-error-warning" style="display: none">
            <div
              style="
                display: flex;
                align-items: center;
                gap: 8px;
                padding: 6px 10px;
                border-radius: var(--radius-full);
                background: rgba(234, 179, 8, 0.12);
                border: 1px solid rgba(234, 179, 8, 0.45);
                color: var(--text-main);
                font-size: 0.78rem;
                line-height: 1.35;
              "
            >
              <span style="font-size: 1rem">⚠️</span>
              <span id="rag-error-warning-text" style="flex: 1">Không nạp được Trí nhớ RAG</span>
              <button
                id="rag-error-warning-retry"
                type="button"
                style="
                  background: var(--primary);
                  color: #fff;
                  border: none;
                  border-radius: 6px;
                  padding: 2px 8px;
                  font-size: 0.72rem;
                  font-weight: 600;
                  cursor: pointer;
                  margin-left: 6px;
                "
                title="Thử lại"
              >
                Thử lại
              </button>
            </div>
            <div
              id="rag-error-warning-details"
              style="
                display: none;
                margin-top: 6px;
                padding: 6px 10px;
                border-radius: var(--radius-md);
                background: var(--bg-card);
                border: 1px solid var(--border);
                color: var(--text-secondary);
                font-size: 0.72rem;
                line-height: 1.4;
                max-width: 340px;
              "
            ></div>
          </div>
          <div class="input-tools-scroll">
            <label
              class="tool-chip"
              for="file-upload"
              style="cursor: pointer"
              title="Đính kèm ảnh, video, PDF, txt, code"
            >
              <svg class="icon icon-sm" viewBox="0 0 24 24">
                <path
                  d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"
                />
              </svg>
              Đính kèm (<span id="file-count">0</span>)
            </label>
            <input
              type="file"
              id="file-upload"
              accept="image/*,.txt,.md,.csv,.json,.pdf,video/mp4,audio/*"
              multiple
              style="display: none"
            />

            <button
              id="btn-toggle-session-memory"
              class="tool-chip"
              title="Bật/Tắt Bộ nhớ ngữ cảnh (lịch sử trò chuyện của phiên này)"
              style="border-color: #3b82f6; color: #3b82f6; font-weight: 600"
            >
              💬 Ngữ cảnh: <strong id="session-memory-state" style="color: var(--success)">BẬT</strong>
            </button>

            <button
              id="btn-toggle-rag-memory"
              class="tool-chip"
              title="Bật/Tắt Trí nhớ vĩnh cửu & RAG (Gemini Embedding 2) cho phiên này"
              style="border-color: #10b981; color: #10b981; font-weight: 600"
            >
              🧠 Trí nhớ RAG: <strong id="rag-memory-state" style="color: var(--success)">BẬT</strong>
            </button>

            <button
              id="btn-open-knowledge-chip"
              class="tool-chip"
              onclick={() => window.openKnowledgeModal?.()}
              title="Mở Kho Tri Thức Cá Nhân & RAG Studio"
            >
              📚 Kho tri thức
            </button>

            <button
              id="btn-open-tts-studio"
              class="tool-chip"
              onclick={() => window.openTTSStudioModal?.()}
              style="border-color: #8b5cf6; color: #8b5cf6; font-weight: 600"
              title="Mở Gemini TTS Studio Pro (Chuyển văn bản thành giọng nói, xuất MP3)"
            >
              🎙️ Studio TTS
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
                class="btn primary"
                type="button"
                style="
                  padding: 3px 9px;
                  font-size: 0.72rem;
                  border-radius: var(--radius-full);
                  display: none;
                  background: var(--primary);
                  color: #fff;
                "
                title="Gửi ngay câu vừa nói mà không cần chờ khoảng lặng"
              >
                Gửi ngay ⚡
              </button>
              <button
                id="btn-stop-hands-free"
                class="btn"
                type="button"
                style="
                  padding: 3px 9px;
                  font-size: 0.72rem;
                  background: rgba(239, 68, 68, 0.2);
                  color: #ef4444;
                  border: 1px solid rgba(239, 68, 68, 0.3);
                  border-radius: var(--radius-full);
                "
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
              🎙️
            </button>
            <!-- #send-button nay do Composer island render (Phase 2) -->
          </div>
        </div>

