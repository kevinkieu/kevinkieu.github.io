<!-- Wave C slice 8: Model & API Key controls retain their legacy IDs and bridge markup. -->
<div class="settings-category-page-header">
  <button type="button" class="settings-back-btn" data-back-to="category-list" aria-label="Quay lại danh mục">
    <span class="settings-back-arrow">‹</span>
    <span>Model &amp; API Key</span>
  </button>
</div>
<div class="settings-category-page-content">
        <!-- 🔑 10 Google API Keys -->
        <fieldset class="settings-group collapsible-section">
          <legend>10 Google API Keys</legend>
          <div class="api-keys-grid u-31a7911a" id="api-keys-container"></div>
          <div style="display: flex" class="u-67306efe">
            <button id="btn-save-keys" class="btn primary">Lưu cấu hình</button>
            <button id="btn-check-keys" class="btn">Kiểm tra keys</button>
            <button id="btn-check-duplicates" class="btn">Kiểm tra trùng</button>
            <span id="key-status-msg" class="u-6ca1df54"></span>
            <span
              class="key-autosave-status"
              data-autosave-status="google"
              role="status"
              aria-live="polite"
            ></span>
          </div>
        </fieldset>

        <!-- ⚙️ Quản lý Provider & Model -->
        <div class="settings-group dp-section u-d1249007">
          <div class="dp-section-header u-2bf4e75a" style="display: flex" data-action="toggle-dp-section">
            <div>
              <div class="dp-section-title">Quản lý Provider &amp; Model động (không cần sửa code)</div>
              <div class="dp-section-desc">
                Thêm/sửa/xoá provider (NVIDIA, OpenRouter, Cohere, ...) và model tương ứng. Dữ liệu lưu localStorage,
                đồng bộ qua Gist/backup. Google và Experiential Labs là built-in, không được xoá.
              </div>
            </div>
            <span id="dp-toggle-icon" class="dp-toggle-icon u-75e42141">▼</span>
          </div>

          <div id="dp-collapsible-content" class="dp-collapsible-content u-9d4c7be6">
            <div id="dp-status-msg" class="dp-status" role="status" aria-live="polite"></div>

            <!-- ============ PROVIDER FORM ============ -->
            <div class="dp-block">
              <div class="dp-block-header">
                <span class="dp-block-title">Thêm / Sửa Provider</span>
              </div>
              <div class="dp-form-group">
                <label class="dp-label" for="dp-provider-id">ID provider <span class="dp-hint">(ví dụ: openrouter)</span></label>
                <input type="text" id="dp-provider-id" class="modern-input" placeholder="openrouter" />
              </div>
              <div class="dp-form-group">
                <label class="dp-label" for="dp-provider-label">Nhãn hiển thị</label>
                <input type="text" id="dp-provider-label" class="modern-input" placeholder="OpenRouter" />
              </div>
              <div class="dp-form-group">
                <label class="dp-label" for="dp-provider-baseurl">Base URL</label>
                <input
                  type="text"
                  id="dp-provider-baseurl"
                  class="modern-input"
                  placeholder="https://openrouter.ai/api/v1"
                />
              </div>
              <div class="dp-form-group dp-row-inline">
                <div class="dp-form-half">
                  <label class="dp-label" for="dp-provider-keycount">Số API Key (1-20)</label>
                  <input type="number" id="dp-provider-keycount" class="modern-input" value="5" min="1" max="20" />
                </div>
                <div class="dp-form-half">
                  <label class="dp-label" for="dp-provider-keyprefix">Key prefix</label>
                  <input
                    type="text"
                    id="dp-provider-keyprefix"
                    class="modern-input"
                    placeholder="jarvis_provider_openrouter_api"
                  />
                </div>
              </div>
              <div class="dp-form-group">
                <span class="dp-label" id="dp-provider-keys-label">Danh sách Key</span>
                <div
                  id="dp-provider-keys"
                  class="dp-key-inputs"
                  role="group"
                  aria-labelledby="dp-provider-keys-label"
                ></div>
                <div id="dp-provider-msg" class="dp-msg"></div>
              </div>
              <div class="dp-actions dp-actions-stack">
                <button id="dp-save-provider" class="btn dp-btn-primary">Lưu provider</button>
                <button id="dp-clear-provider" class="btn dp-btn-secondary">Nhập lại</button>
              </div>
            </div>

            <!-- ============ MODEL FORM ============ -->
            <div class="dp-block">
              <div class="dp-block-header">
                <span class="dp-block-title">Thêm / Sửa Model</span>
              </div>
              <div class="dp-form-group">
                <label class="dp-label" for="dp-model-id">ID model</label>
                <input type="text" id="dp-model-id" class="modern-input" placeholder="nvidia/nemotron-3.5-lightning" />
              </div>
              <div class="dp-form-group">
                <label class="dp-label" for="dp-model-label">Nhãn model</label>
                <input type="text" id="dp-model-label" class="modern-input" placeholder="Nemotron Lightning" />
              </div>
              <div class="dp-form-group">
                <label class="dp-label" for="dp-model-provider">Provider</label>
                <select id="dp-model-provider" class="modern-select"></select>
              </div>
              <div class="dp-form-group dp-row-inline">
                <div class="dp-form-half">
                  <label class="dp-label" for="dp-model-maxin">Max input (context)</label>
                  <input type="number" id="dp-model-maxin" class="modern-input" placeholder="ví dụ: 128000" />
                </div>
                <div class="dp-form-half">
                  <label class="dp-label" for="dp-model-maxout">Max output</label>
                  <input type="number" id="dp-model-maxout" class="modern-input" placeholder="ví dụ: 8192" />
                </div>
              </div>
              <div id="dp-model-msg" class="dp-msg"></div>
              <div class="dp-actions dp-actions-stack">
                <button id="dp-save-model" class="btn dp-btn-primary">Lưu model</button>
                <button id="dp-clear-model" class="btn dp-btn-secondary">Nhập lại</button>
              </div>
            </div>

            <!-- ============ PROVIDER LIST ============ -->
            <div class="dp-block dp-list-block">
              <div class="dp-block-header">
                <span class="dp-block-title">Danh sách provider</span>
              </div>
              <div class="dp-list-scroll" id="dp-provider-list-wrapper">
                <div id="dp-provider-list" class="dp-list"></div>
              </div>
            </div>

            <!-- ============ MODEL LIST ============ -->
            <div class="dp-block dp-list-block">
              <div class="dp-block-header">
                <span class="dp-block-title">Danh sách model</span>
              </div>
              <div class="dp-list-scroll" id="dp-model-list-wrapper">
                <div id="dp-model-list" class="dp-list"></div>
              </div>
              <div class="dp-list-footer">
                <button id="dp-rebuild-select" class="btn dp-btn-outline">Cập nhật dropdown model trong chat</button>
              </div>
            </div>

            <!-- ============ SHARED-KEY PROVIDER PANELS ============ -->
            <div class="dp-block dp-shared-keys-block">
              <div class="dp-block-header">
                <span class="dp-block-title">API Keys: OpenRouter, Experiential Labs, NVIDIA, Cohere, SenseNova</span>
              </div>

              <div class="dp-form-group">
                <div class="settings-inline-row">
                  <span class="field-label">OpenRouter API Key (xoay tua):</span>
                  <select id="openrouter-key-select-settings" class="modern-select">
                    <option value="auto">Tự động xoay tua</option>
                  </select>
                </div>
                <div class="api-keys-grid u-31a7911a" id="openrouter-keys-container"></div>
                <div style="display: flex" class="u-67306efe">
                  <button id="btn-check-openrouter-keys" class="btn">Kiểm tra OpenRouter</button>
                  <button id="btn-check-openrouter-duplicates" class="btn">Kiểm tra trùng</button>
                  <span id="openrouter-key-status-msg" class="u-6ca1df54"></span>
                  <span
                    class="key-autosave-status"
                    data-autosave-status="openrouter"
                    role="status"
                    aria-live="polite"
                  ></span>
                </div>
              </div>

              <div class="dp-form-group">
                <div class="settings-inline-row">
                  <span class="field-label">Experiential Labs Key (xoay tua):</span>
                  <select id="explabs-key-select-settings" class="modern-select">
                    <option value="auto">Tự động xoay tua</option>
                  </select>
                </div>
                <div class="api-keys-grid u-31a7911a" id="explabs-keys-container"></div>
                <div style="display: flex" class="u-67306efe">
                  <button id="btn-check-explabs-duplicates" class="btn">Kiểm tra trùng</button>
                  <span id="explabs-key-status-msg" class="u-6ca1df54"></span>
                  <span
                    class="key-autosave-status"
                    data-autosave-status="explabs"
                    role="status"
                    aria-live="polite"
                  ></span>
                </div>
                <div class="u-390a1d8a">
                  Dùng chung cho gpt-6-luna, gpt-6.2-astra:free, deepseek-v4.1-flash, qwen4-max:free và clef. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.
                </div>
              </div>

              <div class="dp-form-group">
                <div class="settings-inline-row">
                  <span class="field-label">NVIDIA API Key (xoay tua):</span>
                  <select id="nvidia-key-select-settings" class="modern-select">
                    <option value="auto">Tự động xoay tua</option>
                  </select>
                </div>
                <div class="api-keys-grid u-31a7911a" id="nvidia-keys-container"></div>
                <div class="u-3fe10881">
                  <span class="field-label">NVIDIA Proxy URL (bắt buộc khi chạy trên trình duyệt):</span>
                  <input
                    type="text"
                    id="nvidia-proxy-url"
                    class="modern-input"
                    placeholder="Để trống = dùng proxy mặc định"
                    title="Để trống sẽ dùng proxy mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1; nhập URL khác để ghi đè"
                  />
                </div>
                <div style="display: flex" class="u-67306efe">
                  <button id="btn-check-nvidia-duplicates" class="btn">Kiểm tra trùng</button>
                  <button id="btn-test-nvidia" class="btn">Kiểm tra kết nối</button>
                  <span id="nvidia-key-status-msg" class="u-6ca1df54"></span>
                  <span
                    class="key-autosave-status"
                    data-autosave-status="nvidia"
                    role="status"
                    aria-live="polite"
                  ></span>
                </div>
                <div class="u-390a1d8a">
                  Base URL: https://integrate.api.nvidia.com/v1, dùng cho nvidia/nemotron-3.5-lightning-30b-a3b,
                  nvidia/nemotron-3.5-bolt-e4b, nvidia/nemotron-3.5-super-vl-120b-a12b,
                  nvidia/nemotron-3-ultra-550b-a55b và nvidia/nemotron-3-nano-omni-30b-a3b-reasoning. NVIDIA không trả
                  header CORS cho trình duyệt nên app đi qua proxy chuyển tiếp; để trống ô Proxy URL sẽ tự dùng proxy
                  mặc định https://jarvis-nvidia-proxy-9klgal-preview.freebuff.site/v1, nhập URL khác để ghi đè. Mỗi
                  request tự chuyển sang key kế tiếp và ghi bộ đếm riêng cho từng ô.
                </div>
              </div>

              <div class="dp-form-group">
                <div class="settings-inline-row">
                  <span class="field-label">Cohere API Key (xoay tua):</span>
                  <select id="cohere-key-select-settings" class="modern-select">
                    <option value="auto">Tự động xoay tua</option>
                  </select>
                </div>
                <div class="api-keys-grid u-31a7911a" id="cohere-keys-container"></div>
                <div style="display: flex" class="u-67306efe">
                  <button id="btn-check-cohere-duplicates" class="btn">Kiểm tra trùng</button>
                  <span id="cohere-key-status-msg" class="u-6ca1df54"></span>
                  <span
                    class="key-autosave-status"
                    data-autosave-status="cohere"
                    role="status"
                    aria-live="polite"
                  ></span>
                </div>
                <div class="u-390a1d8a">
                  Base URL: https://api.cohere.ai/compatibility/v1, dùng cho command-a-plus-05-2026 và
                  command-a-reasoning-08-2025. Model Cohere native API. Mỗi request tự chuyển sang key kế tiếp và ghi bộ
                  đếm riêng cho từng ô.
                </div>
              </div>

              <div class="dp-form-group">
                <div class="settings-inline-row">
                  <span class="field-label">SenseNova API Key (Tạo ảnh):</span>
                  <select id="sensenova-key-select-settings" class="modern-select">
                    <option value="auto">Tự động xoay tua</option>
                  </select>
                </div>
                <div class="api-keys-grid u-31a7911a" id="sensenova-keys-container"></div>
                <div style="display: flex" class="u-67306efe">
                  <span id="sensenova-key-status-msg" class="u-6ca1df54"></span>
                  <span
                    class="key-autosave-status"
                    data-autosave-status="sensenova"
                    role="status"
                    aria-live="polite"
                  ></span>
                </div>
                <div class="u-390a1d8a">
                  Base URL: https://concac.cc.cd/sensenova/v1 (proxy Altare), model sensenova-u1.6-lite, dùng cho lệnh /image và nút Tạo ảnh trong chat.
                  Ảnh PNG được lưu vào lịch sử phiên. Key được mã hoá JVENC_ khi đồng bộ Gist và sao lưu.
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 🔐 Mã hoá Key At-Rest -->
        <fieldset class="settings-group collapsible-section">
          <legend>Mã hoá Key At-Rest (tuỳ chọn)</legend>
          <div style="display: flex" class="u-7ecd4568">
            <input
              type="password"
              id="keystore-passphrase-input"
              placeholder="Passphrase (để trống = không mã hoá)"
              class="modern-input u-9d7f4ef7"
            />
            <button id="btn-set-passphrase" class="btn primary">Đặt Passphrase</button>
            <button id="btn-migrate-encrypted" class="btn">Migrate Plain sang Encrypted</button>
            <button id="btn-clear-passphrase" class="btn danger">Tắt Mã Hoá</button>
            <span id="keystore-status-msg" class="u-6ca1df54"></span>
          </div>
          <p class="u-85baa836">
            Khi đặt passphrase, key sẽ được mã hoá AES-GCM (JVKS_) trong localStorage. Cần cùng passphrase trên mọi
            thiết bị để giải mã. Mất passphrase = mất key.
          </p>
        </fieldset>
</div>
