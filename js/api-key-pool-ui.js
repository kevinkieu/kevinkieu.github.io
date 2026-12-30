/* ==========================================================================
   Jarvis AI - API Key Pool UI & Slot Selectors (js/api-key-pool-ui.js)
   Tách khỏi js/api-keys.js (Wave C god-file split vòng 2): render các bảng
   nhập key Google/OpenRouter/Experiential Labs/NVIDIA/Cohere, quản lý slot
   selects và menu chọn key dùng chung trên sidebar.
   Classic IIFE expose window.JarvisApiKeyPoolUI; nhận deps qua configure() từ
   js/api-keys.js để giữ nguyên hành vi cũ. Không đụng logic lưu key, JVENC_
   obfuscation, validation hay Gist/backup sync (vẫn ở js/api-keys.js).
   ========================================================================== */

(function () {
  'use strict';

  let deps = null;
  const SLOT_SELECT_GROUPS = [];

  function getDeps() {
    if (!deps) throw new Error('[ApiKeyPoolUI] chưa được configure từ js/api-keys.js');
    return deps;
  }

  function configure(next) {
    deps = next || null;
    SLOT_SELECT_GROUPS.length = 0;
    if (!deps) return;
    const {
      OR_META,
      EL_META,
      NV_META,
      CO_META,
      SN_META,
      readRawOrKey,
      readRawOrName,
      readRawElKey,
      readRawElName,
      readRawNvKey,
      readRawNvName,
      readRawCoKey,
      readRawCoName,
      readRawSnKey,
      readRawSnName,
    } = deps;
    SLOT_SELECT_GROUPS.push(
      {
        kind: 'openrouter',
        storage: 'jarvis_selected_openrouter_slot',
        count: OR_META.keyCount,
        readKey: readRawOrKey,
        readName: readRawOrName,
        ids: ['openrouter-key-select-settings'],
        icon: '🛰️',
        short: 'OR',
        usageFn: 'getOpenRouterUsageCount',
        indexVar: 'openRouterKeyIndex',
      },
      {
        kind: 'explabs',
        storage: 'jarvis_selected_explabs_slot',
        count: EL_META.keyCount,
        readKey: readRawElKey,
        readName: readRawElName,
        ids: ['explabs-key-select-settings'],
        icon: '⚡',
        short: 'EL',
        usageFn: 'getExplabsUsageCount',
        indexVar: 'explabsKeyIndex',
      },
      {
        kind: 'nvidia',
        storage: 'jarvis_selected_nvidia_slot',
        count: NV_META.keyCount,
        readKey: readRawNvKey,
        readName: readRawNvName,
        ids: ['nvidia-key-select-settings'],
        icon: '🟢',
        short: 'NV',
        usageFn: 'getNvidiaUsageCount',
        indexVar: 'nvidiaKeyIndex',
      },
      {
        kind: 'cohere',
        storage: 'jarvis_selected_cohere_slot',
        count: CO_META.keyCount,
        readKey: readRawCoKey,
        readName: readRawCoName,
        ids: ['cohere-key-select-settings'],
        icon: '🤝',
        short: 'CO',
        usageFn: 'getCohereUsageCount',
        indexVar: 'cohereKeyIndex',
      },
      {
        kind: 'sensenova',
        storage: 'jarvis_selected_sensenova_slot',
        count: SN_META.keyCount,
        readKey: readRawSnKey,
        readName: readRawSnName,
        ids: ['sensenova-key-select-settings'],
        icon: '🎨',
        short: 'SN',
        usageFn: 'getSenseNovaUsageCount',
        indexVar: 'sensenovaKeyIndex',
      }
    );
  }

  // --- RENDER CONTAINERS (dynamic based on keyCount) ---

  // Google: luôn 10 keys
  function renderGoogleKeysContainer() {
    const { $ } = getDeps();
    const container = $('api-keys-container');
    if (!container) return;
    container.innerHTML = Array.from(
      { length: 10 },
      (_, i) => `
      <div class="api-key-row" style="display:flex;gap:6px;align-items:center;">
        <span style="font-size:0.72rem;font-weight:700;color:var(--text-muted);min-width:30px;text-align:center;background:rgba(255,255,255,0.05);padding:6px 0;border-radius:var(--radius-sm);border:1px solid var(--border);">#${i + 1}</span>
        <input type="text" id="api-key-name-${i + 1}" placeholder="Tên gợi nhớ ${i + 1}" class="modern-input" style="width:115px;flex:0 0 115px;font-size:0.8rem;padding:7px 10px;" title="Tên gợi nhớ cho Key ${i + 1} (Ví dụ: Gmail A, Key chính, Dự phòng...)">
        <input type="password" id="api-key-${i + 1}" placeholder="Google API Key ${i + 1} (AIzaSy...)" class="modern-input" style="flex:1;min-width:110px;font-size:0.8rem;padding:7px 10px;" title="Dán Google AI Studio API Key vào đây">
        <span id="api-key-badge-${i + 1}" style="font-size:0.68rem;font-weight:700;padding:4px 6px;border-radius:var(--radius-sm);background:rgba(255,255,255,0.05);white-space:nowrap;border:1px solid var(--border);flex-shrink:0;" title="Hạn ngạch hôm nay (20 RPD mỗi model)"><span style="color:#a855f7;">H4: 0/20</span> | <span style="color:#10b981;">3.6: 0/20</span> | <span style="color:#3b82f6;">3.8: 0/20</span></span>
      </div>
    `
    ).join('');
  }

  function renderOpenRouterKeysContainer() {
    const { $, getKeyCount } = getDeps();
    const orContainer = $('openrouter-keys-container');
    if (!orContainer) return;
    const count = getKeyCount('openrouter');
    orContainer.innerHTML = Array.from(
      { length: count },
      (_, i) => `
      <div class="api-key-row" style="display:flex;gap:6px;align-items:center;">
        <span style="font-size:0.72rem;font-weight:700;color:var(--text-muted);min-width:30px;text-align:center;background:rgba(255,255,255,0.05);padding:6px 0;border-radius:var(--radius-sm);border:1px solid var(--border);">#${i + 1}</span>
        <input type="text" id="openrouter-key-name-${i + 1}" placeholder="Tên gợi nhớ ${i + 1}" class="modern-input" style="width:115px;flex:0 0 115px;font-size:0.8rem;padding:7px 10px;" title="Tên gợi nhớ cho OpenRouter Key ${i + 1}">
        <input type="password" id="openrouter-key-${i + 1}" placeholder="OpenRouter API Key ${i + 1} (sk-or-v1...)" class="modern-input" style="flex:1;min-width:110px;font-size:0.8rem;padding:7px 10px;" title="Dán OpenRouter API Key vào đây">
        <span id="openrouter-key-badge-${i + 1}" style="font-size:0.68rem;font-weight:700;padding:4px 6px;border-radius:var(--radius-sm);background:rgba(255,255,255,0.05);white-space:nowrap;border:1px solid var(--border);flex-shrink:0;">OR: 0 req</span>
      </div>
    `
    ).join('');
  }

  function renderExplabsKeysContainer() {
    const { $, getKeyCount } = getDeps();
    const elContainer = $('explabs-keys-container');
    if (!elContainer) return;
    const count = getKeyCount('explabs');
    elContainer.innerHTML = Array.from(
      { length: count },
      (_, i) => `
      <div class="api-key-row" style="display:flex;gap:6px;align-items:center;">
        <span style="font-size:0.72rem;font-weight:700;color:var(--text-muted);min-width:30px;text-align:center;background:rgba(255,255,255,0.05);padding:6px 0;border-radius:var(--radius-sm);border:1px solid var(--border);">#${i + 1}</span>
        <input type="text" id="explabs-key-name-${i + 1}" placeholder="Tên gợi nhớ ${i + 1}" class="modern-input" style="width:115px;flex:0 0 115px;font-size:0.8rem;padding:7px 10px;" title="Tên gợi nhớ cho Experiential Labs Key ${i + 1}">
        <input type="password" id="explabs-key-${i + 1}" placeholder="Experiential Labs API Key ${i + 1} (xpl_...)" class="modern-input" style="flex:1;min-width:110px;font-size:0.8rem;padding:7px 10px;" title="Dán Experiential Labs API Key vào đây">
        <span id="explabs-key-badge-${i + 1}" style="font-size:0.68rem;font-weight:700;padding:4px 6px;border-radius:var(--radius-sm);background:rgba(255,255,255,0.05);white-space:nowrap;border:1px solid var(--border);flex-shrink:0;">EL: 0 req</span>
      </div>
    `
    ).join('');
  }

  function renderNvidiaKeysContainer() {
    const { $, getKeyCount } = getDeps();
    const nvContainer = $('nvidia-keys-container');
    if (!nvContainer) return;
    const count = getKeyCount('nvidia');
    nvContainer.innerHTML = Array.from(
      { length: count },
      (_, i) => `
      <div class="api-key-row" style="display:flex;gap:6px;align-items:center;">
        <span style="font-size:0.72rem;font-weight:700;color:var(--text-muted);min-width:30px;text-align:center;background:rgba(255,255,255,0.05);padding:6px 0;border-radius:var(--radius-sm);border:1px solid var(--border);">#${i + 1}</span>
        <input type="text" id="nvidia-key-name-${i + 1}" placeholder="Tên gợi nhớ ${i + 1}" class="modern-input" style="width:115px;flex:0 0 115px;font-size:0.8rem;padding:7px 10px;" title="Tên gợi nhớ cho NVIDIA Key ${i + 1}">
        <input type="password" id="nvidia-key-${i + 1}" placeholder="NVIDIA API Key ${i + 1} (nvapi-...)" class="modern-input" style="flex:1;min-width:110px;font-size:0.8rem;padding:7px 10px;" title="Dán NVIDIA API Key vào đây">
        <span id="nvidia-key-badge-${i + 1}" style="font-size:0.68rem;font-weight:700;padding:4px 6px;border-radius:var(--radius-sm);background:rgba(255,255,255,0.05);white-space:nowrap;border:1px solid var(--border);flex-shrink:0;">NV: 0 req</span>
      </div>
    `
    ).join('');
  }

  function renderCohereKeysContainer() {
    const { $, getKeyCount } = getDeps();
    const coContainer = $('cohere-keys-container');
    if (!coContainer) return;
    const count = getKeyCount('cohere');
    coContainer.innerHTML = Array.from(
      { length: count },
      (_, i) => `
      <div class="api-key-row" style="display:flex;gap:6px;align-items:center;">
        <span style="font-size:0.72rem;font-weight:700;color:var(--text-muted);min-width:30px;text-align:center;background:rgba(255,255,255,0.05);padding:6px 0;border-radius:var(--radius-sm);border:1px solid var(--border);">#${i + 1}</span>
        <input type="text" id="cohere-key-name-${i + 1}" placeholder="Tên gợi nhớ ${i + 1}" class="modern-input" style="width:115px;flex:0 0 115px;font-size:0.8rem;padding:7px 10px;" title="Tên gợi nhớ cho Cohere Key ${i + 1}">
        <input type="password" id="cohere-key-${i + 1}" placeholder="Cohere API Key ${i + 1} (co-...)" class="modern-input" style="flex:1;min-width:110px;font-size:0.8rem;padding:7px 10px;" title="Dán Cohere API Key vào đây">
        <span id="cohere-key-badge-${i + 1}" style="font-size:0.68rem;font-weight:700;padding:4px 6px;border-radius:var(--radius-sm);background:rgba(255,255,255,0.05);white-space:nowrap;border:1px solid var(--border);flex-shrink:0;">CO: 0 req</span>
      </div>
    `
    ).join('');
  }

  function renderSenseNovaKeysContainer() {
    const { $, getKeyCount } = getDeps();
    const container = $('sensenova-keys-container');
    if (!container) return;
    const count = getKeyCount('sensenova') || 3;
    container.innerHTML = Array.from(
      { length: count },
      (_, i) => `
      <div class="api-key-row" style="display:flex;gap:6px;align-items:center;">
        <input type="text" id="sensenova-key-name-${i + 1}" placeholder="Tên gợi nhớ ${i + 1}" class="modern-input" style="width:115px;flex:0 0 115px;font-size:0.8rem;padding:7px 10px;" title="Tên gợi nhớ cho SenseNova Key ${i + 1}">
        <input type="password" id="sensenova-key-${i + 1}" placeholder="SenseNova API Key ${i + 1}" class="modern-input" style="flex:1;min-width:110px;font-size:0.8rem;padding:7px 10px;" title="Dán SenseNova API Key vào đây">
        <span id="sensenova-key-badge-${i + 1}" style="font-size:0.68rem;font-weight:700;padding:4px 6px;border-radius:var(--radius-sm);background:rgba(255,255,255,0.05);white-space:nowrap;border:1px solid var(--border);flex-shrink:0;">SN: 0 req</span>
      </div>
    `
    ).join('');
  }

  function renderAllKeyContainers() {
    renderGoogleKeysContainer();
    renderOpenRouterKeysContainer();
    renderExplabsKeysContainer();
    renderNvidiaKeysContainer();
    renderCohereKeysContainer();
    renderSenseNovaKeysContainer();
  }

  // --- SLOT SELECT GROUPS ---

  function getSlotUsage(group, slot) {
    const fn = /** @type {any} */ (window[group.usageFn]);
    return typeof fn === 'function' ? Number(fn(slot)) || 0 : 0;
  }

  function collectSlotKeys(group) {
    const { deobfuscateKey } = getDeps();
    const list = [];
    for (let i = 1; i <= group.count; i++) {
      let k = group.readKey(i);
      if (k.startsWith('JVENC_') || k.startsWith('ENC_')) k = deobfuscateKey(k);
      if (k) list.push({ slot: i, key: k, name: group.readName(i) });
    }
    return list;
  }

  // Vẽ lại dropdown: mỗi ô hiển thị tên gợi nhớ + số lượt đã gọi, kèm gợi ý key kế tiếp khi xoay tua.
  function renderSlotSelects(group) {
    const { $, ls } = getDeps();
    const keys = collectSlotKeys(group);
    const stored = ls.getItem(group.storage) || 'auto';
    const value =
      stored === 'auto' || keys.some(x => String(x.slot - 1) === stored) ? stored : 'auto';
    if (value !== stored) ls.setItem(group.storage, value);

    const options = keys
      .map(x => {
        const label = x.name
          ? `${x.name} (${x.key.substring(0, 5)}...)`
          : `${group.short} Key ${x.slot} (${x.key.substring(0, 5)}...)`;
        return `<option value="${x.slot - 1}">${group.icon} ${label} · ${getSlotUsage(group, x.slot)} req</option>`;
      })
      .join('');

    group.ids.forEach(id => {
      const sel = $(id);
      if (!sel) return;
      sel.innerHTML = '<option value="auto">🔄 Tự động xoay tua</option>' + options;
      sel.value = value;
      if (!sel.dataset.slotWired) {
        sel.dataset.slotWired = '1';
        sel.onchange = () => {
          ls.setItem(group.storage, sel.value);
          group.ids.forEach(otherId => {
            const other = $(otherId);
            if (other && other !== sel) other.value = sel.value;
          });
          renderSlotSelects(group);
        };
      }
    });
    renderKeyPoolMenu();
  }

  function refreshSlotKeySelects(kind) {
    SLOT_SELECT_GROUPS.forEach(g => {
      if (!kind || g.kind === kind) renderSlotSelects(g);
    });
  }

  // --- MENU KEY DÙNG CHUNG (sidebar) ---
  const KEY_POOL_MENUS = {
    google: { label: '🔑 Google API Key:', selectId: 'api-key-select', hintFn: googleKeyPoolHint },
    openrouter: {
      label: '🛰️ OpenRouter API Key:',
      selectId: 'openrouter-key-select-settings',
      hintFn: v => slotHint('openrouter', v),
    },
    explabs: {
      label: '⚡ Experiential Labs Key:',
      selectId: 'explabs-key-select-settings',
      hintFn: v => slotHint('explabs', v),
    },
    nvidia: {
      label: '🟢 NVIDIA API Key:',
      selectId: 'nvidia-key-select-settings',
      hintFn: v => slotHint('nvidia', v),
    },
    cohere: {
      label: '🤝 Cohere API Key:',
      selectId: 'cohere-key-select-settings',
      hintFn: v => slotHint('cohere', v),
    },
    sensenova: {
      label: '🎨 SenseNova API Key:',
      selectId: 'sensenova-key-select-settings',
      hintFn: v => slotHint('sensenova', v),
    },
  };

  function activeKeyPoolKind() {
    const { $ } = getDeps();
    const model = ($('model-select')?.value || '').trim();
    // 1. Ưu tiên provider từ optgroup của option đang chọn (data-provider)
    if (typeof window.DynamicProviders?.getSelectedModelProvider === 'function') {
      const providerFromSelect = window.DynamicProviders.getSelectedModelProvider();
      if (providerFromSelect) return providerFromSelect;
    }
    // 2. Fallback: resolveCompatProvider (dựa trên registry)
    const compat =
      typeof window.resolveCompatProvider === 'function'
        ? window.resolveCompatProvider(model)
        : null;
    if (compat && compat.provider) return compat.provider.id;
    // 3. Fallback: Explabs / Google
    const expModels = Array.isArray(window.EXPLABS_MODELS) ? window.EXPLABS_MODELS : [];
    return expModels.includes(model) ? 'explabs' : 'google';
  }

  function googleKeyPoolHint(value) {
    const { readRawKey, readRawName } = getDeps();
    const slots = [];
    for (let i = 1; i <= 10; i++) if (readRawKey(i)) slots.push(i);
    if (!slots.length) return 'Chưa có key nào';
    if (value === 'auto') return `🔄 Tự động xoay tua · ${slots.length} Google Key`;
    const slot = parseInt(value, 10) + 1;
    const name = readRawName(slot);
    return `📌 Đang khóa vào Key #${slot}${name ? ' · ' + name : ''}`;
  }

  function slotHint(kind, value) {
    const group = SLOT_SELECT_GROUPS.find(g => g.kind === kind);
    if (!group) return 'Chưa có key nào';
    const keys = collectSlotKeys(group);
    if (!keys.length) return 'Chưa có key nào';
    if (value === 'auto') {
      const idx = (Number(window[group.indexVar]) || 0) % keys.length;
      return `🔄 Kế tiếp: Key #${keys[idx].slot} · ${getSlotUsage(group, keys[idx].slot)} req (${keys.length} key xoay)`;
    }
    const slot = parseInt(value, 10) + 1;
    return `📌 Đang khóa vào Key #${slot} · ${getSlotUsage(group, slot)} req`;
  }

  function renderKeyPoolMenu() {
    const { $, ls } = getDeps();
    const sel = $('key-pool-select');
    if (!sel) return;
    const kind = activeKeyPoolKind();
    const pool = KEY_POOL_MENUS[kind] || KEY_POOL_MENUS.google;
    const label = $('key-pool-label');
    if (label) label.innerText = pool.label;
    if (!sel.dataset.wired) {
      sel.dataset.wired = '1';
      sel.onchange = () => {
        const target = $(KEY_POOL_MENUS[activeKeyPoolKind()]?.selectId);
        if (target) {
          target.value = sel.value;
          target.dispatchEvent(new Event('change'));
        } else if (kind === 'google') {
          // Google keys: store selection directly in localStorage
          ls.setItem('jarvis_selected_google_slot', sel.value);
        }
        renderKeyPoolMenu();
      };
    }

    if (kind === 'google') {
      // Google keys: build options from window.apiKeys
      const keys = Array.isArray(window.apiKeys) ? window.apiKeys : [];
      const stored = ls.getItem('jarvis_selected_google_slot') || 'auto';
      const value =
        stored === 'auto' || keys.some((_, i) => String(i) === stored) ? stored : 'auto';
      if (value !== stored) ls.setItem('jarvis_selected_google_slot', value);

      const options = keys
        .map((k, i) => {
          const n = ls.getItem(`jarvis_api_name_${i + 1}`) || '';
          const label = n
            ? `🔑 ${n} (${k.substring(0, 5)}...)`
            : `🔑 Key ${i + 1} (${k.substring(0, 5)}...)`;
          return `<option value="${i}">${label}</option>`;
        })
        .join('');

      if (sel.innerHTML !== '<option value="auto">🔄 Tự động xoay tua</option>' + options) {
        sel.innerHTML = '<option value="auto">🔄 Tự động xoay tua</option>' + options;
      }
      if ([...sel.options].some(o => o.value === value)) sel.value = value;

      const hint = $('key-pool-hint');
      if (hint) hint.innerText = googleKeyPoolHint(sel.value);
      return;
    }

    // Non-Google: copy from settings select
    const src = $(pool.selectId);
    if (!src) {
      sel.innerHTML = '';
      const hint = $('key-pool-hint');
      if (hint) hint.innerText = 'Chưa có key nào';
      return;
    }
    if (sel.innerHTML !== src.innerHTML) sel.innerHTML = src.innerHTML;
    if ([...sel.options].some(o => o.value === src.value)) sel.value = src.value;
    const hint = $('key-pool-hint');
    if (hint && pool.hintFn) hint.innerText = pool.hintFn(sel.value);
  }

  window.JarvisApiKeyPoolUI = {
    configure,
    renderAllKeyContainers,
    SLOT_SELECT_GROUPS,
    renderSlotSelects,
    refreshSlotKeySelects,
    renderKeyPoolMenu,
  };
})();
