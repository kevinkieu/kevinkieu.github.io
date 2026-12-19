/* ==========================================================================
   Jarvis AI - Persona Store (js/persona-store.js)
   Quản lý nhiều hồ sơ nhân vật (persona): tạo/sửa/xoá/chuyển đổi, avatar,
   giọng nói ưu tiên, lưu localStorage + IndexedDB (ảnh), đồng bộ Gist/backup.
   ========================================================================== */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const ls = window.ls || localStorage;

  const STORAGE_KEY = 'jarvis_personas_v1';
  const ACTIVE_KEY = 'jarvis_active_persona_id';
  const AVATAR_DB_NAME = 'JarvisPersonaAvatarDB';
  const AVATAR_STORE = 'avatars';
  const MAX_AVATAR_SIZE = 600 * 1024; // 600KB
  const MAX_AVATAR_DIM = 512; // max 512px

  // Default persona (mirrors current behavior)
  const DEFAULT_PERSONA = {
    id: 'default',
    name: 'Jarvis AI',
    avatarEmoji: '✨',
    avatarImage: null, // base64 data URL stored in IndexedDB
    systemPrompt: 'Bạn là Jarvis AI - trợ lý thông minh, chuẩn xác và thân thiện.',
    tone: '',
    voice: '', // TTS/Live voice ID (optional)
    timeRule: true,
    privacyRule: true,
    thinkingRule: true,
    autoInject: true,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  // --- IndexedDB for avatar images ---
  let avatarDb = null;
  function openAvatarDb() {
    return new Promise((resolve, reject) => {
      if (avatarDb) return resolve(avatarDb);
      const req = indexedDB.open(AVATAR_DB_NAME, 1);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(AVATAR_STORE)) {
          db.createObjectStore(AVATAR_STORE);
        }
      };
      req.onsuccess = e => {
        avatarDb = e.target.result;
        resolve(avatarDb);
      };
      req.onerror = e => reject(e.target.error);
    });
  }

  async function saveAvatarToDb(personaId, dataUrl) {
    const db = await openAvatarDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(AVATAR_STORE, 'readwrite');
      tx.objectStore(AVATAR_STORE).put(dataUrl, personaId);
      tx.oncomplete = () => resolve();
      tx.onerror = e => reject(e.target.error);
    });
  }

  async function getAvatarFromDb(personaId) {
    const db = await openAvatarDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(AVATAR_STORE, 'readonly');
      const req = tx.objectStore(AVATAR_STORE).get(personaId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = e => reject(e.target.error);
    });
  }

  async function deleteAvatarFromDb(personaId) {
    const db = await openAvatarDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(AVATAR_STORE, 'readwrite');
      tx.objectStore(AVATAR_STORE).delete(personaId);
      tx.oncomplete = () => resolve();
      tx.onerror = e => reject(e.target.error);
    });
  }

  // --- Image compression (canvas downscale + WebP/JPEG) ---
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        let { width, height } = img;
        const maxDim = MAX_AVATAR_DIM;
        if (width > maxDim || height > maxDim) {
          const scale = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }
        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);
        // Try WebP first, fallback JPEG
        const tryMime = ['image/webp', 'image/jpeg'];
        let quality = 0.85;
        function attempt(mimeIdx) {
          if (mimeIdx >= tryMime.length) return reject(new Error('Compression failed'));
          const dataUrl = canvas.toDataURL(tryMime[mimeIdx], quality);
          const size = Math.round((dataUrl.length * 3) / 4); // rough base64 -> bytes
          if (size <= MAX_AVATAR_SIZE || mimeIdx === tryMime.length - 1) {
            resolve({ dataUrl, mime: tryMime[mimeIdx], size });
          } else {
            quality = Math.max(0.4, quality * 0.85);
            attempt(mimeIdx);
          }
        }
        attempt(0);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Invalid image'));
      };
      img.src = url;
    });
  }

  // --- Core store functions ---
  function readAll() {
    try {
      const raw = ls.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeAll(personas) {
    ls.setItem(STORAGE_KEY, JSON.stringify(personas));
  }

  function getAll() {
    const all = readAll();
    // Ensure default exists
    if (!all.default) {
      all.default = { ...DEFAULT_PERSONA };
      writeAll(all);
    }
    return all;
  }

  function getActiveId() {
    return ls.getItem(ACTIVE_KEY) || 'default';
  }

  function setActiveId(id) {
    const all = getAll();
    if (!all[id]) return false;
    ls.setItem(ACTIVE_KEY, id);
    return true;
  }

  function getActive() {
    return getAll()[getActiveId()] || DEFAULT_PERSONA;
  }

  function createPersona(data) {
    const all = getAll();
    const id = 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
    const now = Date.now();
    const persona = {
      id,
      name: data.name?.trim() || 'Nhân vật mới',
      avatarEmoji: data.avatarEmoji?.trim() || '🤖',
      avatarImage: null,
      systemPrompt: data.systemPrompt?.trim() || DEFAULT_PERSONA.systemPrompt,
      tone: data.tone?.trim() || '',
      voice: data.voice?.trim() || '',
      timeRule: data.timeRule !== false,
      privacyRule: data.privacyRule !== false,
      thinkingRule: data.thinkingRule !== false,
      autoInject: data.autoInject !== false,
      createdAt: now,
      updatedAt: now,
    };
    all[id] = persona;
    writeAll(all);
    return persona;
  }

  function updatePersona(id, data) {
    const all = getAll();
    if (!all[id]) return null;
    if (id === 'default') {
      // Default persona: only allow certain fields to change
      const allowed = [
        'name',
        'avatarEmoji',
        'systemPrompt',
        'tone',
        'voice',
        'timeRule',
        'privacyRule',
        'thinkingRule',
        'autoInject',
      ];
      allowed.forEach(k => {
        if (data[k] !== undefined) all[id][k] = data[k];
      });
    } else {
      Object.keys(data).forEach(k => {
        if (k !== 'id' && k !== 'createdAt') all[id][k] = data[k];
      });
    }
    all[id].updatedAt = Date.now();
    writeAll(all);
    return all[id];
  }

  function deletePersona(id) {
    if (id === 'default') return false;
    const all = getAll();
    if (!all[id]) return false;
    delete all[id];
    writeAll(all);
    // Clean up avatar
    deleteAvatarFromDb(id).catch(() => {});
    // If active, switch to default
    if (getActiveId() === id) setActiveId('default');
    return true;
  }

  function setPersonaAvatar(id, dataUrl) {
    const all = getAll();
    if (!all[id]) return false;
    all[id].avatarImage = dataUrl;
    all[id].updatedAt = Date.now();
    writeAll(all);
    saveAvatarToDb(id, dataUrl).catch(() => {});
    return true;
  }

  function removePersonaAvatar(id) {
    const all = getAll();
    if (!all[id]) return false;
    all[id].avatarImage = null;
    all[id].updatedAt = Date.now();
    writeAll(all);
    deleteAvatarFromDb(id).catch(() => {});
    return true;
  }

  // Get avatar for display (emoji or image data URL)
  // Loads from IndexedDB avatar store for ANY persona (not only default),
  // so an uploaded avatar survives a reload even when localStorage was stripped.
  async function getPersonaAvatar(persona) {
    if (!persona) return '✨';
    if (persona.avatarImage) return persona.avatarImage;
    try {
      const dbAvatar = await getAvatarFromDb(persona.id);
      if (dbAvatar) {
        persona.avatarImage = dbAvatar;
        return dbAvatar;
      }
    } catch (e) {
      // IndexedDB unavailable: fall back to emoji
    }
    return persona.avatarEmoji || '✨';
  }

  function isAvatarImage(src) {
    return (
      typeof src === 'string' &&
      (src.startsWith('data:') || src.startsWith('http') || src.startsWith('blob:'))
    );
  }

  // Build system prompt from persona (compatible with PersonaConfig.get())
  function buildSystemPromptFromPersona(persona) {
    const p = persona || getActive();
    return {
      identity: p.systemPrompt,
      tone: p.tone,
      timeRule: p.timeRule,
      privacyRule: p.privacyRule,
      thinkingRule: p.thinkingRule,
      autoInject: p.autoInject,
    };
  }

  // Migration from old single-persona config
  function migrateFromLegacy() {
    const legacyConfig = ls.getItem('jarvis_persona_config');
    const legacyProfile = ls.getItem('jarvis_persona_profile');
    if (!legacyConfig && !legacyProfile) return;

    const all = getAll();
    if (
      all.default &&
      (all.default.systemPrompt !== DEFAULT_PERSONA.systemPrompt || all.default.tone)
    ) {
      // Already migrated
      return;
    }

    try {
      const cfg = legacyConfig ? JSON.parse(legacyConfig) : {};
      const profile = legacyProfile ? JSON.parse(legacyProfile) : {};

      all.default = {
        ...DEFAULT_PERSONA,
        name: profile.name || 'Jarvis AI',
        avatarEmoji: '✨',
        systemPrompt: cfg.identity || DEFAULT_PERSONA.systemPrompt,
        tone: cfg.tone || '',
        timeRule: cfg.timeRule !== false,
        privacyRule: cfg.privacyRule !== false,
        thinkingRule: cfg.thinkingRule !== false,
        autoInject: cfg.autoInject !== false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      writeAll(all);
    } catch (e) {
      console.warn('[PersonaStore] Migration failed:', e);
    }
  }

  // Initialize on load
  migrateFromLegacy();

  // --- Settings UI ---
  let personasModal = null;
  let editModal = null;

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderPersonaList() {
    const container = $('persona-list-container');
    if (!container) return Promise.resolve();
    const all = getAll();
    const activeId = getActiveId();
    const personas = Object.values(all).sort(
      (a, b) => (a.id === 'default' ? -1 : 1) || a.name.localeCompare(b.name)
    );
    container.innerHTML = personas
      .map(p => {
        const isActive = p.id === activeId;
        const avatarInner = isAvatarImage(p.avatarImage)
          ? `<img src="${escapeHtml(p.avatarImage)}" alt="" class="persona-avatar-img" />`
          : escapeHtml(p.avatarEmoji || '🤖');
        return `
        <div class="persona-card${isActive ? ' active' : ''}" data-id="${escapeHtml(p.id)}">
          <div class="persona-avatar" data-persona-id="${escapeHtml(p.id)}" style="background:${isActive ? 'var(--primary)' : 'var(--bg-card)'}">
            ${avatarInner}
          </div>
          <div class="persona-info">
            <div class="persona-name-row">
              <strong>${escapeHtml(p.name)}</strong>
              ${p.id === 'default' ? '<span class="persona-badge default">Mặc định</span>' : ''}
              ${isActive ? '<span class="persona-badge active">Đang dùng</span>' : ''}
            </div>
            <div class="persona-preview">${escapeHtml(p.systemPrompt).slice(0, 80)}…</div>
          </div>
          <div class="persona-actions">
            ${
              p.id !== 'default'
                ? `
              <button class="btn persona-edit" data-id="${escapeHtml(p.id)}" aria-label="Sửa">✏️</button>
              <button class="btn persona-delete danger" data-id="${escapeHtml(p.id)}" aria-label="Xoá">🗑️</button>
            `
                : ''
            }
            ${
              !isActive
                ? `
              <button class="btn persona-activate primary" data-id="${escapeHtml(p.id)}" aria-label="Chọn làm hoạt động">✅ Chọn</button>
            `
                : ''
            }
          </div>
        </div>`;
      })
      .join('');

    // Event delegation
    container.onclick = e => {
      const editBtn = e.target.closest('.persona-edit');
      const delBtn = e.target.closest('.persona-delete');
      const actBtn = e.target.closest('.persona-activate');
      if (editBtn) openEditModal(editBtn.dataset.id);
      else if (delBtn) confirmDelete(delBtn.dataset.id);
      else if (actBtn) activatePersona(actBtn.dataset.id);
    };

    const loads = personas
      .filter(p => !isAvatarImage(p.avatarImage))
      .map(p =>
        getAvatarFromDb(p.id)
          .then(src => {
            if (!isAvatarImage(src)) return;
            p.avatarImage = src;
            const avatarEl = container.querySelector(`.persona-avatar[data-persona-id="${p.id}"]`);
            if (avatarEl) {
              avatarEl.innerHTML = `<img src="${escapeHtml(src)}" alt="" class="persona-avatar-img" />`;
            }
          })
          .catch(() => {})
      );
    return Promise.all(loads);
  }

  function openEditModal(id) {
    const all = getAll();
    const p = all[id];
    if (!p) return;

    if (!editModal) {
      editModal = document.createElement('dialog');
      editModal.id = 'persona-edit-modal';
      editModal.className = 'modal-box';
      editModal.setAttribute('role', 'dialog');
      editModal.setAttribute('aria-modal', 'true');
      editModal.setAttribute('aria-label', 'Sửa nhân vật');
      editModal.innerHTML = `
        <div class="modal-header">
          <h3 id="persona-edit-title">✏️ Sửa nhân vật</h3>
          <button class="close-btn icon-btn" aria-label="Đóng">×</button>
        </div>
        <div class="modal-scroll-body">
          <input type="hidden" id="persona-edit-id" />
          <div class="settings-group">
            <legend>🎭 Thông tin cơ bản</legend>
            <div class="pers-form">
              <div>
                <label class="field-label" for="persona-edit-name">Tên hiển thị</label>
                <input id="persona-edit-name" class="modern-input" placeholder="Ví dụ: Trợ lý công việc" />
              </div>
              <div>
                <label class="field-label" for="persona-edit-emoji">Avatar (emoji)</label>
                <input id="persona-edit-emoji" class="modern-input" maxlength="2" placeholder="✨" />
              </div>
              <div>
                <label class="field-label" for="persona-edit-avatar-file">Hoặc tải ảnh lên (tự nén ≤512px, ≤600KB)</label>
                <input type="file" id="persona-edit-avatar-file" accept="image/*" class="modern-input" />
                <div id="persona-edit-avatar-preview" class="avatar-preview" style="display:none;margin-top:8px"></div>
                <button type="button" id="persona-edit-avatar-remove" class="btn danger" style="display:none;margin-top:8px">Xoá ảnh</button>
              </div>
              <div>
                <label class="field-label" for="persona-edit-voice">Giọng TTS/Live ưu tiên (tùy chọn)</label>
                <select id="persona-edit-voice" class="modern-select">
                  <option value="">— Mặc định theo cài đặt chung —</option>
                </select>
              </div>
            </div>
          </div>
          <div class="settings-group">
            <legend>💬 System Prompt & Quy tắc</legend>
            <div class="pers-form">
              <div>
                <label class="field-label" for="persona-edit-prompt">System Prompt (danh tính/hành vi)</label>
                <textarea id="persona-edit-prompt" class="modern-textarea" rows="4" placeholder="Bạn là..."></textarea>
              </div>
              <div>
                <label class="field-label" for="persona-edit-tone">Phong cách & cách xưng hô</label>
                <textarea id="persona-edit-tone" class="modern-textarea" rows="2" placeholder="Ví dụ: Xưng 'tôi', gọi 'anh', ngắn gọn..."></textarea>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px">
                <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="persona-edit-time" checked /> ⏱️ Mốc thời gian thực</label>
                <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="persona-edit-privacy" checked /> 🔒 Không nhắc đời tư</label>
                <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="persona-edit-thinking" checked /> 🧠 Buộc trả lời hoàn chỉnh</label>
                <label style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="persona-edit-autoinject" checked /> 💉 Tự chèn thẻ tính cách</label>
              </div>
            </div>
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px">
            <button id="persona-edit-cancel" class="btn">Huỷ</button>
            <button id="persona-edit-save" class="btn primary">💾 Lưu</button>
          </div>
        </div>`;
      document.body.appendChild(editModal);
      editModal.querySelector('.close-btn').onclick = e => {
        e.stopPropagation();
        if (window.__jarvisTopModalDialog?.() === editModal) closeEditModal();
      };
      $('persona-edit-cancel').onclick = closeEditModal;
      $('persona-edit-save').onclick = saveEditModal;
      $('persona-edit-avatar-file').onchange = handleAvatarFileSelect;
      $('persona-edit-avatar-remove').onclick = removeEditAvatar;
      // Click backdrop / ESC: giữ cùng quy tắc với modal Settings.
      editModal.addEventListener('click', e => {
        if (e.target === editModal && window.__jarvisTopModalDialog?.() === editModal)
          closeEditModal();
      });
      editModal.addEventListener('cancel', e => {
        e.preventDefault();
        if (window.__jarvisTopModalDialog?.() === editModal) closeEditModal();
      });
    }

    // Populate form
    $('persona-edit-id').value = p.id;
    $('persona-edit-name').value = p.name;
    $('persona-edit-emoji').value = p.avatarEmoji || '';
    $('persona-edit-prompt').value = p.systemPrompt;
    $('persona-edit-tone').value = p.tone || '';
    $('persona-edit-time').checked = p.timeRule;
    $('persona-edit-privacy').checked = p.privacyRule;
    $('persona-edit-thinking').checked = p.thinkingRule;
    $('persona-edit-autoinject').checked = p.autoInject;

    // Voice options
    populateVoiceSelect(p.voice || '');

    // Avatar preview
    const preview = $('persona-edit-avatar-preview');
    const removeBtn = $('persona-edit-avatar-remove');
    if (p.avatarImage) {
      preview.innerHTML = `<img src="${escapeHtml(p.avatarImage)}" style="max-width:100px;max-height:100px;border-radius:12px" />`;
      preview.style.display = 'block';
      removeBtn.style.display = 'inline-flex';
      $('persona-edit-emoji').value = '';
    } else {
      preview.style.display = 'none';
      removeBtn.style.display = 'none';
    }

    // Title
    $('persona-edit-title').textContent =
      p.id === 'default' ? '✏️ Sửa nhân vật mặc định' : '✏️ Sửa nhân vật';

    // Disable name edit for default
    $('persona-edit-name').disabled = p.id === 'default';

    window.__jarvisOpenModalDialog?.(editModal);
  }

  function closeEditModal() {
    if (editModal && window.__jarvisTopModalDialog?.() !== editModal) return false;
    return editModal ? window.__jarvisCloseModalDialog?.(editModal) : false;
  }

  function populateVoiceSelect(selectedValue) {
    const select = $('persona-edit-voice');
    if (!select) return;
    // Get available voices from TTS/Live modules if loaded
    const voices = [];
    if (window.JarvisTTS && typeof window.JarvisTTS.getVoices === 'function') {
      voices.push(
        ...window.JarvisTTS.getVoices().map(v => ({ id: v.id || v.name, label: v.name }))
      );
    }
    if (window.LiveVoiceOptions && Array.isArray(window.LiveVoiceOptions)) {
      voices.push(...window.LiveVoiceOptions.map(v => ({ id: v, label: v })));
    }
    // Deduplicate
    const seen = new Set();
    select.innerHTML = '<option value="">— Mặc định theo cài đặt chung —</option>';
    voices.forEach(v => {
      if (!seen.has(v.id)) {
        seen.add(v.id);
        const opt = document.createElement('option');
        opt.value = v.id;
        opt.textContent = v.label;
        if (v.id === selectedValue) opt.selected = true;
        select.appendChild(opt);
      }
    });
  }

  async function handleAvatarFileSelect(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      window.showToast?.('Chỉ chấp nhận file ảnh', 'warning');
      return;
    }
    try {
      const { dataUrl } = await compressImageFile(file);
      const preview = $('persona-edit-avatar-preview');
      const removeBtn = $('persona-edit-avatar-remove');
      preview.innerHTML = `<img src="${escapeHtml(dataUrl)}" style="max-width:100px;max-height:100px;border-radius:12px" />`;
      preview.style.display = 'block';
      removeBtn.style.display = 'inline-flex';
      $('persona-edit-emoji').value = '';
      // Store temporarily on the input for save
      e.target.dataset.compressedDataUrl = dataUrl;
    } catch (err) {
      console.error('[PersonaStore] Avatar compression failed:', err);
      window.showToast?.('Nén ảnh thất bại', 'danger');
    }
  }

  function removeEditAvatar() {
    const preview = $('persona-edit-avatar-preview');
    const removeBtn = $('persona-edit-avatar-remove');
    const fileInput = $('persona-edit-avatar-file');
    preview.style.display = 'none';
    removeBtn.style.display = 'none';
    fileInput.value = '';
    delete fileInput.dataset.compressedDataUrl;
  }

  function saveEditModal() {
    const id = $('persona-edit-id').value;
    const all = getAll();
    const p = all[id];
    if (!p) return;

    const data = {
      name: $('persona-edit-name').value.trim() || p.name,
      avatarEmoji: $('persona-edit-emoji').value.trim() || '',
      systemPrompt: $('persona-edit-prompt').value.trim() || DEFAULT_PERSONA.systemPrompt,
      tone: $('persona-edit-tone').value.trim() || '',
      voice: $('persona-edit-voice').value || '',
      timeRule: $('persona-edit-time').checked,
      privacyRule: $('persona-edit-privacy').checked,
      thinkingRule: $('persona-edit-thinking').checked,
      autoInject: $('persona-edit-autoinject').checked,
    };

    // Handle avatar
    const fileInput = $('persona-edit-avatar-file');
    if (fileInput.dataset.compressedDataUrl) {
      data.avatarImage = fileInput.dataset.compressedDataUrl;
    } else if (!$('persona-edit-emoji').value.trim() && !fileInput.dataset.compressedDataUrl) {
      // User cleared emoji and didn't upload new image -> keep existing or clear
      data.avatarImage = p.avatarImage; // keep
    }

    updatePersona(id, data);
    closeEditModal();
    renderPersonaList();
    applyActivePersonaToUI();
    window.showToast?.('✅ Đã lưu nhân vật', 'success');
    scheduleSync();
  }

  function confirmDelete(id) {
    if (id === 'default') return;
    if (confirm('Xoá nhân vật này? Hành động không thể hoàn tác.')) {
      deletePersona(id);
      renderPersonaList();
      applyActivePersonaToUI();
      window.showToast?.('🗑️ Đã xoá nhân vật', 'info');
      scheduleSync();
    }
  }

  function activatePersona(id) {
    if (setActiveId(id)) {
      applyActivePersonaToUI();
      renderPersonaList();
      window.showToast?.('✅ Đã chuyển sang nhân vật: ' + getAll()[id].name, 'success');
      scheduleSync();
    }
  }

  function openCreateModal() {
    if (!personasModal) {
      personasModal = document.createElement('dialog');
      personasModal.id = 'personas-modal';
      personasModal.className = 'modal-box';
      personasModal.setAttribute('role', 'dialog');
      personasModal.setAttribute('aria-modal', 'true');
      personasModal.setAttribute('aria-label', 'Quản lý Nhân vật');
      personasModal.style.maxWidth = '520px';
      personasModal.innerHTML = `
        <div class="modal-header">
          <h3>🎭 Quản lý Nhân vật (Persona)</h3>
          <button class="close-btn icon-btn" aria-label="Đóng">×</button>
        </div>
        <div class="modal-scroll-body" style="max-height:70vh">
          <div style="display:flex;gap:8px;margin-bottom:12px">
            <button id="persona-add-new" class="btn primary">➕ Tạo nhân vật mới</button>
          </div>
          <div id="persona-list-container" class="persona-list"></div>
          <p class="settings-hint" style="margin-top:12px;font-size:0.85rem;color:var(--text-muted)">
            <strong>Lưu ý:</strong> Ảnh avatar được nén và lưu cục bộ (IndexedDB), <strong>không đồng bộ qua Gist/backup</strong>.
            Chỉ tên, system prompt, giọng nói và các quy tắc được đồng bộ.
          </p>
        </div>`;
      document.body.appendChild(personasModal);
      personasModal.querySelector('.close-btn').onclick = e => {
        e.stopPropagation();
        if (window.__jarvisTopModalDialog?.() === personasModal) closePersonasModal();
      };
      $('persona-add-new').onclick = openNewPersonaForm;
      // Click backdrop / ESC: giữ cùng quy tắc với modal Settings.
      personasModal.addEventListener('click', e => {
        if (e.target === personasModal && window.__jarvisTopModalDialog?.() === personasModal)
          closePersonasModal();
      });
      personasModal.addEventListener('cancel', e => {
        e.preventDefault();
        if (window.__jarvisTopModalDialog?.() === personasModal) closePersonasModal();
      });
    }
    renderPersonaList();
    window.__jarvisOpenModalDialog?.(personasModal);
  }

  function closePersonasModal() {
    if (personasModal && window.__jarvisTopModalDialog?.() !== personasModal) return false;
    return personasModal ? window.__jarvisCloseModalDialog?.(personasModal) : false;
  }

  function openNewPersonaForm() {
    const name = prompt('Tên nhân vật mới:', 'Nhân vật mới');
    if (!name?.trim()) return;
    const p = createPersona({ name: name.trim() });
    closePersonasModal();
    openEditModal(p.id);
  }

  // Apply active persona to UI (header, chat bubbles, etc.)
  function applyActivePersonaToUI() {
    const persona = getActive();
    // Update header avatar/name if elements exist
    const headerAvatar = $('header-assistant-avatar');
    const headerName = $('header-assistant-name');
    if (headerAvatar) {
      const src = persona.avatarImage;
      if (isAvatarImage(src)) {
        headerAvatar.innerHTML = `<img src="${escapeHtml(src)}" alt="" class="persona-header-avatar-img" />`;
      } else {
        headerAvatar.textContent = persona.avatarEmoji || '✨';
      }
      headerAvatar.style.background = 'transparent';
    }
    if (headerName) headerName.textContent = persona.name;

    // Ensure avatar is loaded from IndexedDB even if localStorage cache missed.
    getPersonaAvatar(persona)
      .then(src => {
        if (!isAvatarImage(src)) return;
        const ha = $('header-assistant-avatar');
        if (ha && ha.querySelector('img') === null) {
          ha.innerHTML = `<img src="${escapeHtml(src)}" alt="" class="persona-header-avatar-img" />`;
        }
      })
      .catch(() => {});

    // Update chat message headers will use getActive() at render time
    // Force re-render of visible messages if needed
    if (window.JarvisChatRender && typeof window.JarvisChatRender.refreshVisible === 'function') {
      window.JarvisChatRender.refreshVisible();
    }
  }

  // Sync scheduling
  function scheduleSync() {
    if (window.JarvisSync && typeof window.JarvisSync.scheduleAutoSync === 'function') {
      window.JarvisSync.scheduleAutoSync(3000);
    }
  }

  // Initialize UI when settings partial loads
  function initSettingsUI() {
    const btn = $('btn-open-personas');
    if (btn) btn.onclick = openCreateModal;
    // Also listen for partial injection
    document.addEventListener('jarvis:partial-injected', e => {
      if (e.detail?.name === 'settings') {
        const b = $('btn-open-personas');
        if (b) b.onclick = openCreateModal;
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSettingsUI);
  } else {
    initSettingsUI();
  }

  // Fast-boot: apply active persona synchronously on load
  applyActivePersonaToUI();

  // Public API
  window.JarvisPersonaStore = {
    STORAGE_KEY,
    ACTIVE_KEY,
    DEFAULT_PERSONA,
    getAll,
    getActive,
    getActiveId,
    setActiveId,
    createPersona,
    updatePersona,
    deletePersona,
    setPersonaAvatar,
    removePersonaAvatar,
    getPersonaAvatar,
    getAvatarFromDb,
    buildSystemPromptFromPersona,
    openCreateModal,
    openEditModal,
    closePersonasModal,
    closeEditModal,
    renderPersonaList,
    applyActivePersonaToUI,
    initSettingsUI,
  };
})();
