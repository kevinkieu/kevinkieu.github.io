/* ==========================================================================
   Jarvis AI - Gist Cloud Restore ("Ghi đè Máy") Module
   Tách khỏi js/sync.js (Wave C god-file split): toàn bộ luồng tải Gist về và
   ghi đè máy (restore thủ công) — xác nhận, tải payload, khôi phục phiên /
   folders / prompt / thuốc / key provider / cấu hình / memory tiers / KG /
   knowledge base, cập nhật badge & toast. Dùng dependency injection qua
   configure() từ js/sync.js để giữ nguyên tuyệt đối hành vi cũ.

   BẤT BIẾN: model trong settings Cloud chỉ lưu làm mặc định cho phiên MỚI
   (jarvis_global_model + jarvis_global_model_provider); KHÔNG ghi đè #model-select
   của phiên đang hoạt động.
   ========================================================================== */

(function () {
  'use strict';

  let deps = null;

  function configure(next) {
    deps = next || null;
  }

  async function restoreFromCloud() {
    if (!deps) return;
    const {
      ls,
      showToast,
      fetchGistData,
      clearAllDB,
      saveToDB,
      getAllFromDB,
      saveToNativeBridge,
      renderFolders,
      renderSnippets,
      switchSess,
      setGoogleKeysList,
      setGoogleKeyNamesList,
      setOpenRouterKeysList,
      setOpenRouterKeyNamesList,
      setExplabsKeysList,
      setExplabsKeyNamesList,
      setNvidiaKeysList,
      setNvidiaKeyNamesList,
      setCohereKeysList,
      setSenseNovaKeysList,
      setCohereKeyNamesList,
      setSenseNovaKeyNamesList,
      setExternalConfigsObj,
      getDOM,
      writeSyncMap,
      collectSettingsSnapshot,
      collectKeySnapshot,
      setFolders,
      gistPatInput,
      gistIdInput,
      gistStatusText,
      gistLastTime,
      getPullBtn,
    } = deps;

    const pat = gistPatInput.value.trim();
    const gistId = gistIdInput.value.trim();
    if (!pat) return showToast('Vui lòng nhập GitHub PAT!', 'warning');
    if (!gistId) return showToast('Vui lòng nhập Gist ID cần tải về!', 'warning');

    if (
      !(await window.appConfirm(
        "Thao tác này sẽ GHI ĐÈ toàn bộ lịch sử và cài đặt máy này bằng dữ liệu trên Cloud. Bạn có muốn tiếp tục? (Để gộp cả hai bên mà không mất dữ liệu, hãy dùng nút 'Đồng bộ 2 chiều')"
      ))
    )
      return;

    const btn = getPullBtn();
    btn.innerHTML = `<span>Đang tải về...</span> ⏳`;
    btn.disabled = true;

    try {
      const parsed = await fetchGistData(pat, gistId);
      if (!parsed.sessions || !Array.isArray(parsed.sessions))
        throw new Error('Cấu trúc dữ liệu không hợp lệ!');

      if (parsed.sessions && parsed.sessions.length > 0) {
        await clearAllDB();
        for (const s of parsed.sessions) {
          await saveToDB(s);
        }
      }

      window.sessions = (await getAllFromDB()).sort(
        (a, b) => (a.orderIndex || 0) - (b.orderIndex || 0)
      );
      if (parsed.activeId && window.sessions.some(s => s.id === parsed.activeId)) {
        window.activeId = parsed.activeId;
      } else if (window.sessions.length > 0) {
        window.activeId = window.sessions[0]?.id || null;
      }
      ls.setItem('jarvis_active_id', window.activeId);

      if (parsed.folders && Array.isArray(parsed.folders)) {
        setFolders(parsed.folders);
        ls.setItem('jarvis_folders', JSON.stringify(parsed.folders));
      }

      if (parsed.customPrompts && Array.isArray(parsed.customPrompts)) {
        ls.setItem('jarvis_custom_prompts', JSON.stringify(parsed.customPrompts));
      }

      if (parsed.medications && Array.isArray(parsed.medications)) {
        ls.setItem('jarvis_medications', JSON.stringify(parsed.medications));
        if (window.saveToNativeBridge)
          window.saveToNativeBridge('jarvis_medications', JSON.stringify(parsed.medications));
      }
      if (parsed.medHistory && Array.isArray(parsed.medHistory)) {
        ls.setItem('jarvis_med_history', JSON.stringify(parsed.medHistory));
        if (window.saveToNativeBridge)
          window.saveToNativeBridge('jarvis_med_history', JSON.stringify(parsed.medHistory));
      }
      if (parsed.deletedVectorIds && Array.isArray(parsed.deletedVectorIds)) {
        const cur = new Set(JSON.parse(ls.getItem('jarvis_deleted_vector_ids') || '[]'));
        parsed.deletedVectorIds.forEach(id => {
          if (id) cur.add(id);
        });
        ls.setItem('jarvis_deleted_vector_ids', JSON.stringify(Array.from(cur).slice(-500)));
      }
      if (typeof window.reloadMaxMedicationsFromStorage === 'function') {
        window.reloadMaxMedicationsFromStorage();
      }

      if (parsed.settings) {
        if (parsed.settings.keys) setGoogleKeysList(parsed.settings.keys);
        if (parsed.settings.keyNames) setGoogleKeyNamesList(parsed.settings.keyNames);
        if (parsed.settings.openRouterKeys) setOpenRouterKeysList(parsed.settings.openRouterKeys);
        if (parsed.settings.openRouterKeyNames)
          setOpenRouterKeyNamesList(parsed.settings.openRouterKeyNames);
        if (parsed.settings.explabsKeys) setExplabsKeysList(parsed.settings.explabsKeys);
        if (parsed.settings.explabsKeyNames)
          setExplabsKeyNamesList(parsed.settings.explabsKeyNames);
        if (parsed.settings.nvidiaKeys) setNvidiaKeysList(parsed.settings.nvidiaKeys);
        if (parsed.settings.nvidiaKeyNames) setNvidiaKeyNamesList(parsed.settings.nvidiaKeyNames);
        if (parsed.settings.cohereKeys) setCohereKeysList(parsed.settings.cohereKeys);
        if (parsed.settings.cohereKeyNames) setCohereKeyNamesList(parsed.settings.cohereKeyNames);
        if (parsed.settings.sensenovaKeys) setSenseNovaKeysList(parsed.settings.sensenovaKeys);
        if (parsed.settings.sensenovaKeyNames)
          setSenseNovaKeyNamesList(parsed.settings.sensenovaKeyNames);
        if (parsed.settings.externalConfigs) setExternalConfigsObj(parsed.settings.externalConfigs);
        if (
          parsed.settings.dynamicProviders &&
          typeof window.DynamicProviders?.importConfig === 'function'
        ) {
          window.DynamicProviders.importConfig(parsed.settings.dynamicProviders, {
            merge: false,
          });
        }
        if (parsed.settings.personaConfig) {
          ls.setItem('jarvis_persona_config', parsed.settings.personaConfig);
          if (window.PersonaConfig && typeof window.PersonaConfig.refreshUI === 'function') {
            window.PersonaConfig.refreshUI();
          }
        }
        if (parsed.settings.personaProfile) {
          ls.setItem('jarvis_persona_profile', parsed.settings.personaProfile);
        }
        // P3: Persona & Identity
        if (parsed.settings.personas) {
          ls.setItem('jarvis_personas_v1', parsed.settings.personas);
        }
        if (parsed.settings.activePersonaId) {
          ls.setItem('jarvis_active_persona_id', parsed.settings.activePersonaId);
          if (
            window.JarvisPersonaStore &&
            typeof window.JarvisPersonaStore.applyActivePersonaToUI === 'function'
          ) {
            window.JarvisPersonaStore.applyActivePersonaToUI();
          }
        }
        if (parsed.settings.factsStore) {
          ls.setItem('jarvis_facts', parsed.settings.factsStore);
        }
        if (parsed.settings.uiDensity) {
          ls.setItem('jarvis_ui_density', parsed.settings.uiDensity);
          if (window.Personalization && typeof window.Personalization.setDensity === 'function')
            window.Personalization.setDensity(parsed.settings.uiDensity);
        }
        if (parsed.settings.readingPrefs) {
          ls.setItem('jarvis_reading_prefs', parsed.settings.readingPrefs);
          if (window.JarvisReadingPrefs && typeof window.JarvisReadingPrefs.applyAll === 'function')
            window.JarvisReadingPrefs.applyAll();
        }
        if (parsed.settings.bubbleStyle) {
          ls.setItem('jarvis_bubble_style', parsed.settings.bubbleStyle);
          if (window.JarvisBubbleStyle && typeof window.JarvisBubbleStyle.applyStyle === 'function')
            window.JarvisBubbleStyle.applyStyle(parsed.settings.bubbleStyle, false);
        }
        if (
          parsed.settings.focusMode !== undefined &&
          parsed.settings.focusMode !== null &&
          parsed.settings.focusMode !== ''
        ) {
          ls.setItem('jarvis_focus_mode', parsed.settings.focusMode);
          if (window.JarvisFocusMode && typeof window.JarvisFocusMode.applyMode === 'function')
            window.JarvisFocusMode.applyMode(
              parsed.settings.focusMode === true || parsed.settings.focusMode === 'true',
              false
            );
        }
        if (parsed.settings.themePack) {
          ls.setItem('jarvis_theme_pack_v1', parsed.settings.themePack);
          if (window.JarvisThemePack && typeof window.JarvisThemePack.applyConfig === 'function')
            window.JarvisThemePack.applyConfig(parsed.settings.themePack, false);
          else if (window.JarvisThemePack && typeof window.JarvisThemePack.applyPack === 'function')
            window.JarvisThemePack.applyPack(parsed.settings.themePack, false);
        }
        if (parsed.settings.homeLayout) {
          ls.setItem('jarvis_home_layout_v1', parsed.settings.homeLayout);
        }
        if (parsed.settings.model) {
          // Global synced model is only a default for NEW sessions; store it,
          // do not clobber the active session's model select.
          try {
            ls.setItem('jarvis_global_model', parsed.settings.model);
            if (parsed.settings.modelProvider)
              ls.setItem('jarvis_global_model_provider', parsed.settings.modelProvider);
            else ls.removeItem('jarvis_global_model_provider');
          } catch (_) {}
        }
        if (parsed.settings.searchEngine && getDOM().searchEngineSel)
          getDOM().searchEngineSel.value = parsed.settings.searchEngine;
        if (parsed.settings.globalContext && getDOM().globContext) {
          getDOM().globContext.value = parsed.settings.globalContext;
          ls.setItem('jarvis_global_context', parsed.settings.globalContext);
          ls.setItem('huanmu_global_context', parsed.settings.globalContext);
        }
        if (parsed.settings.systemInstruction && getDOM().sysInst)
          getDOM().sysInst.value = parsed.settings.systemInstruction;
        if (parsed.settings.theme) {
          ls.setItem('jarvis_theme', parsed.settings.theme);
          ls.setItem('theme', parsed.settings.theme);
          if (window.ThemeScheduler && typeof window.ThemeScheduler.setMode === 'function')
            window.ThemeScheduler.setMode(parsed.settings.theme);
        }
        if (parsed.settings.autoLearnMemory)
          ls.setItem('jarvis_auto_learn_memory', parsed.settings.autoLearnMemory);
        if (parsed.settings.ragEnabled)
          ls.setItem('jarvis_rag_enabled', parsed.settings.ragEnabled);
        if (
          parsed.settings.settingsUpdatedAt &&
          typeof parsed.settings.settingsUpdatedAt === 'object'
        )
          writeSyncMap('jarvis_settings_updated_at', parsed.settings.settingsUpdatedAt);
        if (parsed.settings.keyUpdatedAt && typeof parsed.settings.keyUpdatedAt === 'object')
          writeSyncMap('jarvis_key_updated_at', parsed.settings.keyUpdatedAt);
        // Làm mới snapshot để không bị coi là thay đổi local sau khi restore
        try {
          writeSyncMap('jarvis_settings_snapshot', collectSettingsSnapshot());
        } catch (_) {}
        try {
          writeSyncMap('jarvis_key_snapshot', collectKeySnapshot());
        } catch (_) {}
      }

      if (parsed.keyUsageFlash && typeof window.setKeyUsageData === 'function') {
        window.setKeyUsageData(parsed.keyUsageFlash);
      }
      if (parsed.keyUsageOpenRouter && typeof window.setOpenRouterUsageData === 'function') {
        window.setOpenRouterUsageData(parsed.keyUsageOpenRouter);
      }
      if (parsed.keyUsageExplabs && typeof window.setExplabsUsageData === 'function') {
        window.setExplabsUsageData(parsed.keyUsageExplabs);
      }
      if (parsed.keyUsageNvidia && typeof window.setNvidiaUsageData === 'function') {
        window.setNvidiaUsageData(parsed.keyUsageNvidia);
      }
      window.updateKeyQuotaUI?.();
      window.updateOpenRouterQuotaUI?.();
      window.updateExplabsQuotaUI?.();
      if (parsed.keyUsageCohere && typeof window.setCohereUsageData === 'function') {
        window.setCohereUsageData(parsed.keyUsageCohere);
      }
      window.updateNvidiaQuotaUI?.();
      window.updateCohereQuotaUI?.();
      if (parsed.keyUsageSensenova && typeof window.setSenseNovaUsageData === 'function') {
        window.setSenseNovaUsageData(parsed.keyUsageSensenova);
        window.updateSenseNovaQuotaUI?.();
      }
      window.updateSenseNovaQuotaUI?.();

      let importedKCount = 0;
      if (
        parsed.knowledgeBase &&
        Array.isArray(parsed.knowledgeBase) &&
        window.JarvisRAG &&
        typeof window.JarvisRAG.importKnowledge === 'function'
      ) {
        try {
          importedKCount = await window.JarvisRAG.importKnowledge(parsed.knowledgeBase, true);
        } catch (kErr) {
          console.warn('Lỗi khôi phục Kho Tri Thức từ Gist:', kErr);
        }
      }

      // Khôi phục Memory tiers + Knowledge graph (ghi đè máy)
      try {
        if (Array.isArray(parsed.memoryEpisodes)) {
          if (typeof window.clearMemoryEpisodes === 'function') await window.clearMemoryEpisodes();
          for (const it of parsed.memoryEpisodes)
            if (it && it.id && typeof window.saveMemoryEpisode === 'function')
              await window.saveMemoryEpisode(it);
        }
        if (Array.isArray(parsed.memoryFacts)) {
          if (typeof window.clearMemoryFacts === 'function') await window.clearMemoryFacts();
          for (const it of parsed.memoryFacts)
            if (it && it.id && typeof window.saveMemoryFact === 'function')
              await window.saveMemoryFact(it);
        }
        if (Array.isArray(parsed.kgEntities)) {
          if (typeof window.clearKgEntities === 'function') await window.clearKgEntities();
          for (const it of parsed.kgEntities)
            if (it && it.id && typeof window.saveKgEntity === 'function')
              await window.saveKgEntity(it);
        }
        if (Array.isArray(parsed.kgEdges)) {
          if (typeof window.clearKgEdges === 'function') await window.clearKgEdges();
          for (const it of parsed.kgEdges)
            if (it && it.id && typeof window.saveKgEdge === 'function') await window.saveKgEdge(it);
        }
      } catch (mErr) {
        console.warn('Lỗi khôi phục Memory/KG từ Gist:', mErr);
      }

      const timeStr = new Date().toLocaleString('vi-VN');
      ls.setItem('jarvis_gist_pat', pat);
      ls.setItem('jarvis_gist_id', gistId);
      ls.setItem('jarvis_gist_last_sync', timeStr);
      ls.setItem('jarvis_gist_last_sync_timestamp', String(Date.now()));

      if (window.JarvisNativeBridge) {
        saveToNativeBridge('jarvis_sessions_backup', JSON.stringify(window.sessions));
        if (typeof window.JarvisNativeBridge.commit === 'function') {
          window.JarvisNativeBridge.commit();
        }
      }

      const kPullStatus = importedKCount ? `, ${importedKCount} tri thức` : '';
      gistStatusText.innerText = `Đã ghi đè (${window.sessions.length} phiên${kPullStatus})`;
      gistStatusText.style.color = '#10b981';
      gistLastTime.innerText = `Lần cuối: ${timeStr}`;

      renderFolders();
      renderSnippets();
      await switchSess(window.activeId);

      showToast(
        `Đã khôi phục thành công ${window.sessions.length} phiên${importedKCount ? ' & ' + importedKCount + ' mẩu tri thức' : ''} từ Cloud!`,
        'success'
      );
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
      showToast(`Lỗi tải về từ Cloud: ${msg}`, 'danger');
    } finally {
      btn.innerHTML = `📥 Ghi đè Máy (Restore)`;
      btn.disabled = false;
    }
  }

  function wirePullButton(btn) {
    if (!btn) return;
    btn.onclick = restoreFromCloud;
  }

  window.JarvisSyncCloudRestore = { configure, restoreFromCloud, wirePullButton };
})();
