/* ==========================================================================
   Jarvis AI - Gist Push & Sync Button Wiring
   Tách từ js/sync.js (Wave C, vòng 5): PAT eye toggle, copy Gist ID,
   nút chính đồng bộ 2 chiều (btn-gist-sync), và PUSH TO GIST (btn-gist-push).
   Pure move, zero behavior change. Deps inject qua configure().
   ========================================================================== */

(function () {
  'use strict';

  let _deps = null;

  function configure(opts) {
    _deps = opts;
  }

  /**
   * Wire the 4 button handlers: PAT eye, copy Gist ID, main 2-way sync,
   * and the manual PUSH TO GIST backup.
   */
  function wireGistPush() {
    const d = _deps;
    if (!d) throw new Error('JarvisSyncGistPush: configure() chưa được gọi');

    const {
      $,
      ls,
      showToast,
      getAllFromDB,
      sanitizeSessionForBackup,
      bumpSettingsTimestamps,
      bumpKeyTimestamps,
      readDeletedVectorIds,
      getGoogleKeysList,
      getOpenRouterKeysList,
      getExplabsKeysList,
      getNvidiaKeysList,
      getCohereKeysList,
      getSenseNovaKeysList,
      getGoogleKeyNamesList,
      getOpenRouterKeyNamesList,
      getExplabsKeyNamesList,
      getNvidiaKeyNamesList,
      getCohereKeyNamesList,
      getSenseNovaKeyNamesList,
      getExternalConfigsObj,
      getDOM,
      pushGistData,
      performSmartSync,
      gistPatInput,
      gistIdInput,
      gistStatusText,
      gistLastTime,
    } = d;

    // --- PAT eye toggle ---
    if ($('btn-toggle-pat-eye'))
      $('btn-toggle-pat-eye').onclick = () => {
        gistPatInput.type = gistPatInput.type === 'password' ? 'text' : 'password';
      };

    // --- Copy Gist ID ---
    if ($('btn-copy-gist-id'))
      $('btn-copy-gist-id').onclick = () => {
        const id = gistIdInput.value.trim();
        if (!id) return showToast('Chưa có Gist ID!', 'warning');
        navigator.clipboard.writeText(id);
        showToast('Đã sao chép Gist ID!');
      };

    // NÚT CHÍNH: ĐỒNG BỘ 2 CHIỀU (SMART SYNC & MERGE)
    if ($('btn-gist-sync')) {
      $('btn-gist-sync').onclick = async () => {
        await performSmartSync({ silent: false });
      };
    }

    // PUSH TO GIST (GHI ĐÈ CLOUD - BACKUP THỦ CÔNG)
    if ($('btn-gist-push'))
      $('btn-gist-push').onclick = async () => {
        const pat = gistPatInput.value.trim();
        if (!pat) return showToast('Vui lòng nhập GitHub Personal Access Token (PAT)!', 'warning');
        let gistId = gistIdInput.value.trim();

        const btn = $('btn-gist-push');
        btn.innerHTML = `<span>Đang đẩy lên...</span> ⏳`;
        btn.disabled = true;

        try {
          const allSessions = await getAllFromDB();
          const cleanSessions = allSessions.map(sanitizeSessionForBackup);

          let allKnowledge = [];
          if (window.JarvisRAG && typeof window.JarvisRAG.getAllKnowledge === 'function') {
            try {
              allKnowledge = await window.JarvisRAG.getAllKnowledge();
            } catch (kErr) {
              console.warn('Lỗi trích xuất Kho tri thức:', kErr);
            }
          }

          let allMemoryEpisodes = [];
          let allMemoryFacts = [];
          let allKgEntities = [];
          let allKgEdges = [];
          try {
            if (typeof window.getAllMemoryEpisodes === 'function')
              allMemoryEpisodes = await window.getAllMemoryEpisodes();
            if (typeof window.getAllMemoryFacts === 'function')
              allMemoryFacts = await window.getAllMemoryFacts();
            if (typeof window.getAllKgEntities === 'function')
              allKgEntities = await window.getAllKgEntities();
            if (typeof window.getAllKgEdges === 'function')
              allKgEdges = await window.getAllKgEdges();
          } catch (mErr) {
            console.warn('Lỗi trích xuất Memory/KG:', mErr);
          }

          const _settingsTs2 = bumpSettingsTimestamps();
          const _keyTs2 = bumpKeyTimestamps();
          const backupData = {
            version: 2,
            app: 'Jarvis AI',
            timestamp: new Date().toISOString(),
            timeReadable: new Date().toLocaleString('vi-VN'),
            device: 'ontouchstart' in window ? 'Mobile' : 'Desktop',
            sessions: cleanSessions,
            activeId: window.activeId,
            customPrompts: JSON.parse(ls.getItem('jarvis_custom_prompts') || '[]'),
            folders: JSON.parse(ls.getItem('jarvis_folders') || '["Mặc định"]'),
            knowledgeBase: allKnowledge,
            deletedVectorIds: Array.from(readDeletedVectorIds()),
            memoryEpisodes: allMemoryEpisodes,
            memoryFacts: allMemoryFacts,
            kgEntities: allKgEntities,
            kgEdges: allKgEdges,
            medications: JSON.parse(ls.getItem('jarvis_medications') || '[]'),
            medHistory: JSON.parse(ls.getItem('jarvis_med_history') || '[]'),
            keyUsageFlash:
              typeof window.loadKeyUsageData === 'function' ? window.loadKeyUsageData() : null,
            keyUsageOpenRouter:
              typeof window.loadOpenRouterUsageData === 'function'
                ? window.loadOpenRouterUsageData()
                : null,
            keyUsageExplabs:
              typeof window.loadExplabsUsageData === 'function'
                ? window.loadExplabsUsageData()
                : null,
            keyUsageNvidia:
              typeof window.loadNvidiaUsageData === 'function'
                ? window.loadNvidiaUsageData()
                : null,
            keyUsageCohere:
              typeof window.loadCohereUsageData === 'function'
                ? window.loadCohereUsageData()
                : null,
            keyUsageSensenova:
              typeof window.loadSenseNovaUsageData === 'function'
                ? window.loadSenseNovaUsageData()
                : null,
            settings: {
              keys: getGoogleKeysList(true),
              keyNames: getGoogleKeyNamesList(),
              openRouterKeys: getOpenRouterKeysList(true),
              openRouterKeyNames: getOpenRouterKeyNamesList(),
              explabsKeys: getExplabsKeysList(true),
              explabsKeyNames: getExplabsKeyNamesList(),
              nvidiaKeys: getNvidiaKeysList(true),
              nvidiaKeyNames: getNvidiaKeyNamesList(),
              cohereKeys: getCohereKeysList(true),
              cohereKeyNames: getCohereKeyNamesList(),
              sensenovaKeys: getSenseNovaKeysList(true),
              sensenovaKeyNames: getSenseNovaKeyNamesList(),
              externalConfigs: getExternalConfigsObj(true),
              dynamicProviders: window.DynamicProviders?.exportConfig(true),
              dynamicProvidersUpdatedAt:
                typeof window.DynamicProviders?.getUpdatedAt === 'function'
                  ? window.DynamicProviders.getUpdatedAt()
                  : parseInt(ls.getItem('jarvis_dynamic_providers_updated_at') || '0', 10) || 0,
              personaConfig: ls.getItem('jarvis_persona_config') || '',
              model: getDOM().model?.value || 'gemini-3.6-flash',
              // Provider đã chọn (model id có thể trùng giữa nhiều provider)
              modelProvider: window.DynamicProviders?.getSelectedModelProvider?.() || null,
              searchEngine: getDOM().searchEngineSel?.value || 'tavily',
              globalContext: getDOM().globContext?.value || '',
              systemInstruction: getDOM().sysInst?.value || '',
              theme: ls.getItem('jarvis_theme') || 'auto',
              autoLearnMemory: ls.getItem('jarvis_auto_learn_memory') || 'true',
              ragEnabled: ls.getItem('jarvis_rag_enabled') || 'true',
              autoSyncCloud: ls.getItem('jarvis_auto_sync_cloud') || 'true',
              settingsUpdatedAt: _settingsTs2,
              keyUpdatedAt: _keyTs2,
            },
          };

          gistId = await pushGistData(pat, gistId, backupData);
          gistIdInput.value = gistId;

          const timeStr = new Date().toLocaleString('vi-VN');
          ls.setItem('jarvis_gist_pat', pat);
          ls.setItem('jarvis_gist_id', gistId);
          ls.setItem('jarvis_gist_last_sync', timeStr);
          ls.setItem('jarvis_gist_last_sync_timestamp', String(Date.now()));

          const kCount = allKnowledge.length ? `, ${allKnowledge.length} tri thức` : '';
          gistStatusText.innerText = `Đã sao lưu (${allSessions.length} phiên${kCount})`;
          gistStatusText.style.color = '#10b981';
          gistLastTime.innerText = `Lần cuối: ${timeStr}`;

          showToast(`Đã ghi đè Cloud thành công! Gist ID: ${gistId}`, 'success');
        } catch (err) {
          let msg = err.message;
          if (
            err.name === 'TimeoutError' ||
            err.name === 'AbortError' ||
            msg?.includes('timeout') ||
            msg?.includes('aborted')
          ) {
            msg = 'Kết nối GitHub Gist bị timeout (15s). Kiểm tra mạng hoặc thử lại sau.';
          }
          showToast(`Lỗi đẩy lên Cloud: ${msg}`, 'danger');
        } finally {
          btn.innerHTML = `☁️ Ghi đè Cloud (Backup)`;
          btn.disabled = false;
        }
      };
  }

  window.JarvisSyncGistPush = { configure, wireGistPush };
})();
