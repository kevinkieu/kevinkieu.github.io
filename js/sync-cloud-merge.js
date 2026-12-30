/* ==========================================================================
   Jarvis AI - Smart Sync Cloud Data Merge
   Tách từ js/sync.js (Wave C, vòng 9): hợp nhất dữ liệu tải về từ Cloud Gist
   vào bản cục bộ (tombstone tin nhắn/phiên/vector, phiên chat theo từng tin,
   kho tri thức RAG, memory tiers + knowledge graph, thư mục/prompt, 3-way
   merge key/settings + globalContext fallback, dynamic providers, usage
   counter G-counter). Pure move, zero behavior change.
   Expose window.JarvisSyncCloudMerge = { configure, mergeCloudData }.
   ========================================================================== */

(function () {
  'use strict';

  let _cfg = null;
  function configure(opts) {
    _cfg = opts || {};
  }

  function mergeCloudData(inputs) {
    const c = _cfg || {};
    const ls = c.ls || window.ls || localStorage;
    const mergeRemoteKeySettings = c.mergeRemoteKeySettings;
    const mergeRemoteSettings = c.mergeRemoteSettings;
    const mergeDynamicProviders = c.mergeDynamicProviders;

    const { cloudData, localSessions, localKnowledge, deletedSessionIds, deletedVectorIds } =
      inputs;
    let {
      finalSessions,
      finalKnowledge,
      finalMemoryEpisodes,
      finalMemoryFacts,
      finalKgEntities,
      finalKgEdges,
      finalFolders,
      finalPrompts,
      prunedRemoteByTombstone,
      hasChanges,
      syncMergeLocalAhead,
      keysNeedPush,
      settingsNeedPush,
      memoryLocalAhead,
      memoryChanged,
      vectorTombstoneChanged,
    } = inputs;

    // A0. ĐỒNG BỘ TOMBSTONE (tin nhắn / phiên đã xóa) TỪ CLOUD TRƯỚC KHI MERGE
    // Nếu thiếu bước này, máy khác còn giữ tin đã xóa sẽ đấy nó trở lại Gist.
    if (
      cloudData.deletedMsgs &&
      window.jarvisMsgTombstones &&
      typeof window.jarvisMsgTombstones.mergeAll === 'function'
    ) {
      if (window.jarvisMsgTombstones.mergeAll(cloudData.deletedMsgs)) hasChanges = true;
    }
    if (Array.isArray(cloudData.deletedSessionIds) && cloudData.deletedSessionIds.length) {
      cloudData.deletedSessionIds.forEach(id => {
        if (id) deletedSessionIds.add(id);
      });
      try {
        const cur = new Set(JSON.parse(ls.getItem('jarvis_deleted_session_ids') || '[]'));
        cloudData.deletedSessionIds.forEach(id => {
          if (id) cur.add(id);
        });
        ls.setItem('jarvis_deleted_session_ids', JSON.stringify(Array.from(cur).slice(-500)));
      } catch (_) {}
    }
    // A0b. Tombstone tri thức từ Cloud
    if (Array.isArray(cloudData.deletedVectorIds) && cloudData.deletedVectorIds.length) {
      const beforeSize = deletedVectorIds.size;
      cloudData.deletedVectorIds.forEach(id => {
        if (id) deletedVectorIds.add(id);
      });
      if (deletedVectorIds.size !== beforeSize) {
        vectorTombstoneChanged = true;
        hasChanges = true;
        try {
          ls.setItem(
            'jarvis_deleted_vector_ids',
            JSON.stringify(Array.from(deletedVectorIds).slice(-500))
          );
        } catch (_) {}
      }
    }

    // Bỏ khỏi bản cục bộ những tin đã nằm trong tombstone (kể cả tombstone vừa nhận)
    let prunedLocal = false;
    if (window.jarvisMsgTombstones && typeof window.jarvisMsgTombstones.filter === 'function') {
      localSessions.forEach(lsess => {
        if (!lsess || !Array.isArray(lsess.his)) return;
        const pr = window.jarvisMsgTombstones.filter(lsess.id, lsess.his);
        if (pr.removed > 0) {
          lsess.his = pr.his;
          prunedLocal = true;
        }
      });
      if (prunedLocal) hasChanges = true;
    }

    // A. HỢP NHẤT LỊCH SỬ PHIÊN CHAT (SESSIONS)
    // Hợp nhất THEO TỪNG TIN NHẮN (id / chữ ký), không chọn cả phiên theo số lượng.
    // Nhờ vậy hai máy cùng chat vẫn giữ đủ tin của cả hai, và tombstone được áp
    // cho cả hai phía trước khi hợp nhất nên tin đã xóa không hồi sinh.
    if (Array.isArray(cloudData.sessions)) {
      const prune = (sid, his) => {
        if (window.jarvisMsgTombstones && typeof window.jarvisMsgTombstones.filter === 'function') {
          const pruned = window.jarvisMsgTombstones.filter(sid, his);
          if (pruned.removed > 0) prunedRemoteByTombstone = true;
          return pruned.his;
        }
        return his;
      };
      const mergedSessions =
        window.SyncMerge && typeof window.SyncMerge.mergeSessions === 'function'
          ? window.SyncMerge.mergeSessions(localSessions, cloudData.sessions, {
              deletedSessionIds,
              prune,
            })
          : { sessions: localSessions, changed: false, localAhead: false };
      finalSessions = mergedSessions.sessions;
      if (mergedSessions.changed) hasChanges = true;
      if (mergedSessions.localAhead) syncMergeLocalAhead = true;
      finalSessions.sort((a, b) => {
        if (a.pinned !== b.pinned) return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
        const tA = a.updatedAt || a.orderIndex || 0;
        const tB = b.updatedAt || b.orderIndex || 0;
        return tB - tA;
      });
      finalSessions.forEach((s, idx) => {
        s.orderIndex = idx;
      });
    }

    // B. HỢP NHẤT KHO TRI THỨC & TRÍ NHỚ VECTƠ (KNOWLEDGE BASE & RAG)
    if (Array.isArray(cloudData.knowledgeBase)) {
      let kResult;
      if (window.SyncMerge && typeof window.SyncMerge.mergeKnowledge === 'function') {
        kResult = window.SyncMerge.mergeKnowledge(localKnowledge, cloudData.knowledgeBase, {
          deletedVectorIds: Array.from(deletedVectorIds),
        });
      } else {
        const kMap = new Map();
        let changed = false;
        let localAhead = false;
        const timeOf = it => {
          const vals = [it && it.updatedAt, it && it.createdAt].map(v => Number(v));
          const finite = vals.filter(v => Number.isFinite(v));
          return finite.length ? Math.max.apply(null, finite) : 0;
        };
        for (const lk of localKnowledge) {
          if (lk && lk.id && !deletedVectorIds.has(lk.id)) kMap.set(lk.id, lk);
        }
        for (const ck of cloudData.knowledgeBase) {
          if (!ck || !ck.id || deletedVectorIds.has(ck.id)) continue;
          if (!kMap.has(ck.id)) {
            kMap.set(ck.id, ck);
            changed = true;
          } else {
            const ex = kMap.get(ck.id);
            if (timeOf(ck) > timeOf(ex)) {
              kMap.set(ck.id, ck);
              changed = true;
            } else if (timeOf(ex) > timeOf(ck)) {
              localAhead = true;
            }
          }
        }
        localKnowledge.forEach(lk => {
          if (lk && lk.id && !cloudData.knowledgeBase.some(ck => ck && ck.id === lk.id)) {
            localAhead = true;
          }
        });
        if (cloudData.knowledgeBase.some(ck => ck && deletedVectorIds.has(ck.id))) {
          localAhead = true;
        }
        kResult = { knowledge: Array.from(kMap.values()), changed, localAhead };
      }
      finalKnowledge = kResult.knowledge || kResult.items || [];
      if (kResult.changed) hasChanges = true;
      if (kResult.localAhead) syncMergeLocalAhead = true;
      if (finalKnowledge.length !== localKnowledge.length) {
        hasChanges = true;
      }
    }

    // B2. HỢP NHẤT MEMORY TIERS + KNOWLEDGE GRAPH (union theo id, bản mới hơn thắng)
    const mergeMemoryArr = (localArr, remoteArr) => {
      if (window.SyncMerge && typeof window.SyncMerge.mergeMemoryRecords === 'function') {
        return window.SyncMerge.mergeMemoryRecords(localArr, remoteArr);
      }
      if (
        window.JarvisMemoryGraph &&
        typeof window.JarvisMemoryGraph.mergeMemoryRecords === 'function'
      ) {
        return window.JarvisMemoryGraph.mergeMemoryRecords(localArr, remoteArr);
      }
      const map = new Map();
      (Array.isArray(localArr) ? localArr : []).forEach(r => {
        if (r && r.id != null) map.set(String(r.id), r);
      });
      let ch = false;
      let la = false;
      const remoteIds = new Set();
      (Array.isArray(remoteArr) ? remoteArr : []).forEach(r => {
        if (!r || r.id == null) return;
        remoteIds.add(String(r.id));
        const cur = map.get(String(r.id));
        const t = v => (v && (v.updatedAt || v.createdAt || v.timestamp || 0)) || 0;
        if (!cur) {
          map.set(String(r.id), r);
          ch = true;
        } else if (t(r) > t(cur)) {
          map.set(String(r.id), r);
          ch = true;
        } else if (t(cur) > t(r)) {
          la = true;
        }
      });
      (Array.isArray(localArr) ? localArr : []).forEach(r => {
        if (r && r.id != null && !remoteIds.has(String(r.id))) la = true;
      });
      return { records: Array.from(map.values()), changed: ch, localAhead: la };
    };
    if (Array.isArray(cloudData.memoryEpisodes)) {
      const r = mergeMemoryArr(finalMemoryEpisodes, cloudData.memoryEpisodes);
      finalMemoryEpisodes = r.records;
      if (r.changed) {
        memoryChanged = true;
        hasChanges = true;
      }
      if (r.localAhead) memoryLocalAhead = true;
    }
    if (Array.isArray(cloudData.memoryFacts)) {
      const r = mergeMemoryArr(finalMemoryFacts, cloudData.memoryFacts);
      finalMemoryFacts = r.records;
      if (r.changed) {
        memoryChanged = true;
        hasChanges = true;
      }
      if (r.localAhead) memoryLocalAhead = true;
    }
    if (Array.isArray(cloudData.kgEntities)) {
      const r = mergeMemoryArr(finalKgEntities, cloudData.kgEntities);
      finalKgEntities = r.records;
      if (r.changed) {
        memoryChanged = true;
        hasChanges = true;
      }
      if (r.localAhead) memoryLocalAhead = true;
    }
    if (Array.isArray(cloudData.kgEdges)) {
      const r = mergeMemoryArr(finalKgEdges, cloudData.kgEdges);
      finalKgEdges = r.records;
      if (r.changed) {
        memoryChanged = true;
        hasChanges = true;
      }
      if (r.localAhead) memoryLocalAhead = true;
    }

    // C. HỢP NHẤT THƯ MỤC & PROMPTS MẪU
    if (Array.isArray(cloudData.folders)) {
      const origFoldersLen = finalFolders.length;
      finalFolders = Array.from(new Set([...finalFolders, ...cloudData.folders]));
      if (finalFolders.length !== origFoldersLen) hasChanges = true;
    }

    if (Array.isArray(cloudData.customPrompts)) {
      const pMap = new Map();
      finalPrompts.forEach(p => {
        if (p && p.title) pMap.set(p.title, p);
      });
      cloudData.customPrompts.forEach(p => {
        if (p && p.title && !pMap.has(p.title)) {
          pMap.set(p.title, p);
          hasChanges = true;
        }
      });
      finalPrompts = Array.from(pMap.values());
    }

    // D. 3-WAY MERGE cho key + tên + externalConfigs (base snapshot + timestamp)
    const keyMerge = mergeRemoteKeySettings(
      cloudData.settings || {},
      cloudData.settings?.keyUpdatedAt || {}
    );
    if (keyMerge.changedLocal > 0) hasChanges = true;
    keysNeedPush = keyMerge.localAhead;

    // D2. 3-WAY MERGE cho settings (model/theme/persona/system instruction/...)
    const setMerge = mergeRemoteSettings(
      cloudData.settings || {},
      cloudData.settings?.settingsUpdatedAt || {}
    );
    if (setMerge.changedLocal > 0) hasChanges = true;
    settingsNeedPush = setMerge.localAhead;

    // Fallback: khôi phục Global Context từ top-level settings nếu externalConfigs thiếu
    if (
      cloudData.settings &&
      cloudData.settings.globalContext &&
      !(ls.getItem('jarvis_global_context') || '').trim()
    ) {
      const _gc = String(cloudData.settings.globalContext).trim();
      if (_gc) {
        ls.setItem('jarvis_global_context', _gc);
        ls.setItem('huanmu_global_context', _gc);
        if (typeof window.initExternalConfigs === 'function') window.initExternalConfigs();
        hasChanges = true;
      }
    }

    // D3. HỢP NHẤT PROVIDER & MODEL ĐỘNG (Kilo, ...): nhận từ Cloud những
    // provider/model máy này CHƯA có, VÀ restore keys cho provider đã có.
    const remoteDP = cloudData.settings?.dynamicProviders;
    if (
      remoteDP &&
      typeof remoteDP === 'object' &&
      typeof window.DynamicProviders?.importConfig === 'function'
    ) {
      const dpChanged = mergeDynamicProviders(remoteDP);
      if (dpChanged) {
        hasChanges = true;
        console.log('[SmartSync] Cập nhật provider/model động từ Cloud');
      }
    }
    // E. HỢP NHẤT BỘ ĐẾM HẠN NGẠCH KEY FLASH (DISTRIBUTED G-COUNTER)
    if (cloudData.keyUsageFlash && typeof window.mergeRemoteKeyUsage === 'function') {
      const usageChanged = window.mergeRemoteKeyUsage(cloudData.keyUsageFlash);
      if (usageChanged) hasChanges = true;
    }
    if (cloudData.keyUsageOpenRouter && typeof window.mergeRemoteOpenRouterUsage === 'function') {
      const usageChanged = window.mergeRemoteOpenRouterUsage(cloudData.keyUsageOpenRouter);
      if (usageChanged) hasChanges = true;
    }
    if (cloudData.keyUsageExplabs && typeof window.mergeRemoteExplabsUsage === 'function') {
      const usageChanged = window.mergeRemoteExplabsUsage(cloudData.keyUsageExplabs);
      if (usageChanged) hasChanges = true;
    }
    if (cloudData.keyUsageCohere && typeof window.mergeRemoteCohereUsage === 'function') {
      const usageChanged = window.mergeRemoteCohereUsage(cloudData.keyUsageCohere);
      if (usageChanged) hasChanges = true;
    }
    if (cloudData.keyUsageNvidia && typeof window.mergeRemoteNvidiaUsage === 'function') {
      const usageChanged = window.mergeRemoteNvidiaUsage(cloudData.keyUsageNvidia);
      if (usageChanged) hasChanges = true;
    }
    if (cloudData.keyUsageSensenova && typeof window.mergeRemoteSenseNovaUsage === 'function') {
      const usageChanged = window.mergeRemoteSenseNovaUsage(cloudData.keyUsageSensenova);
      if (usageChanged) hasChanges = true;
    }

    return {
      finalSessions,
      finalKnowledge,
      finalMemoryEpisodes,
      finalMemoryFacts,
      finalKgEntities,
      finalKgEdges,
      finalFolders,
      finalPrompts,
      prunedRemoteByTombstone,
      hasChanges,
      syncMergeLocalAhead,
      keysNeedPush,
      settingsNeedPush,
      memoryLocalAhead,
      memoryChanged,
      vectorTombstoneChanged,
    };
  }

  window.JarvisSyncCloudMerge = { configure, mergeCloudData };
})();
