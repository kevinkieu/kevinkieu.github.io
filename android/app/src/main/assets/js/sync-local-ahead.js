/* ==========================================================================
   Jarvis AI - Smart Sync Local-Ahead Detection
   Tách từ js/sync.js (Wave C, vòng 8): khối so sánh máy này có dữ liệu mới hơn
   Cloud hay không (phiên, tri thức, memory tiers/KG, thuốc, tombstone, usage
   counter, key/settings 3-way, provider/model động). Pure move, zero behavior
   change. Expose window.JarvisSyncLocalAhead = { configure, detectLocalAhead }.
   ========================================================================== */

(function () {
  'use strict';

  let _cfg = null;
  function configure(opts) {
    _cfg = opts || {};
  }

  function detectLocalAhead(inputs) {
    const c = _cfg || {};
    const ls = c.ls || window.ls || localStorage;
    const deobfuscateKey = c.deobfuscateKey || (k => k);
    const {
      hasRemoteData,
      syncMergeLocalAhead,
      cloudData,
      localSessions,
      localKnowledge,
      localMemoryEpisodes,
      localMemoryFacts,
      localKgEntities,
      localKgEdges,
      prunedRemoteByTombstone,
      deletedSessionIds,
      deletedVectorIds,
      keysNeedPush,
      settingsNeedPush,
      memoryLocalAhead,
    } = inputs || {};
    let isLocalAhead = !hasRemoteData || syncMergeLocalAhead;
    if (!isLocalAhead && cloudData) {
      const remoteSessions = Array.isArray(cloudData.sessions) ? cloudData.sessions : [];
      const remoteKnowledge = Array.isArray(cloudData.knowledgeBase) ? cloudData.knowledgeBase : [];

      // 1. So sánh số lượng phiên và số lượng tri thức
      if (
        localSessions.length > remoteSessions.length ||
        localKnowledge.length > remoteKnowledge.length
      ) {
        isLocalAhead = true;
      }

      const remoteMeds = Array.isArray(cloudData.medications) ? cloudData.medications : [];
      const remoteHist = Array.isArray(cloudData.medHistory) ? cloudData.medHistory : [];
      const curMeds = JSON.parse(ls.getItem('jarvis_medications') || '[]');
      const curHist = JSON.parse(ls.getItem('jarvis_med_history') || '[]');
      if (curMeds.length > remoteMeds.length || curHist.length > remoteHist.length) {
        isLocalAhead = true;
      }

      // Memory tiers + KG: so sánh số lượng bản ghi
      if (!isLocalAhead) {
        const remoteMemEp = Array.isArray(cloudData.memoryEpisodes) ? cloudData.memoryEpisodes : [];
        const remoteMemFacts = Array.isArray(cloudData.memoryFacts) ? cloudData.memoryFacts : [];
        const remoteKgEnt = Array.isArray(cloudData.kgEntities) ? cloudData.kgEntities : [];
        const remoteKgEdg = Array.isArray(cloudData.kgEdges) ? cloudData.kgEdges : [];
        if (
          localMemoryEpisodes.length > remoteMemEp.length ||
          localMemoryFacts.length > remoteMemFacts.length ||
          localKgEntities.length > remoteKgEnt.length ||
          localKgEdges.length > remoteKgEdg.length
        ) {
          isLocalAhead = true;
        }
      }

      // 2. So sánh chi tiết từng phiên: tin nhắn mới, thời gian cập nhật, tên phiên, pinned
      if (!isLocalAhead) {
        const remoteMap = new Map();
        remoteSessions.forEach(cs => {
          if (cs && cs.id) remoteMap.set(cs.id, cs);
        });

        for (const lsess of localSessions) {
          if (!lsess || !lsess.id) continue;
          const csess = remoteMap.get(lsess.id);
          if (!csess) {
            isLocalAhead = true; // Phiên mới tạo ở máy này
            break;
          }
          const lCount = (lsess.his || []).length;
          const cCount = (csess.his || []).length;
          const lTime = lsess.updatedAt || lsess.orderIndex || 0;
          const cTime = csess.updatedAt || csess.orderIndex || 0;

          if (
            lCount > cCount ||
            lTime > cTime ||
            lsess.name !== csess.name ||
            lsess.pinned !== csess.pinned ||
            lsess.folder !== csess.folder
          ) {
            isLocalAhead = true; // Có tin nhắn mới, đổi tên hoặc vừa ghim phiên
            break;
          }
        }
      }

      // 3. Kiểm tra xem có phiên hoặc vector nào đã xóa ở máy này mà Cloud vẫn còn lưu không
      if (!isLocalAhead && prunedRemoteByTombstone) {
        // Đã bỏ tin nhắn đã xóa khỏi bản Cloud -> phải đẩy bản đã lọc lên Gist
        isLocalAhead = true;
      }
      if (!isLocalAhead) {
        if (deletedSessionIds.size > 0 && remoteSessions.some(cs => deletedSessionIds.has(cs.id))) {
          isLocalAhead = true;
        } else if (
          deletedVectorIds.size > 0 &&
          remoteKnowledge.some(ck => deletedVectorIds.has(ck.id))
        ) {
          isLocalAhead = true;
        }
      }

      // 4. Kiểm tra xem bộ đếm Key Flash của máy này có lượt gọi mới hơn Cloud không
      if (
        !isLocalAhead &&
        cloudData &&
        cloudData.keyUsageFlash &&
        typeof window.isLocalKeyUsageAhead === 'function'
      ) {
        if (window.isLocalKeyUsageAhead(cloudData.keyUsageFlash)) {
          isLocalAhead = true;
        }
      }
      if (
        !isLocalAhead &&
        cloudData?.keyUsageOpenRouter &&
        typeof window.isLocalOpenRouterUsageAhead === 'function'
      ) {
        if (window.isLocalOpenRouterUsageAhead(cloudData.keyUsageOpenRouter)) isLocalAhead = true;
      }
      if (
        !isLocalAhead &&
        cloudData?.keyUsageExplabs &&
        typeof window.isLocalExplabsUsageAhead === 'function'
      ) {
        if (window.isLocalExplabsUsageAhead(cloudData.keyUsageExplabs)) isLocalAhead = true;
      }
      if (
        !isLocalAhead &&
        cloudData?.keyUsageCohere &&
        typeof window.isLocalCohereUsageAhead === 'function'
      ) {
        if (window.isLocalCohereUsageAhead(cloudData.keyUsageCohere)) isLocalAhead = true;
      }
      if (
        !isLocalAhead &&
        cloudData?.keyUsageSensenova &&
        typeof window.isLocalSenseNovaUsageAhead === 'function'
      ) {
        if (window.isLocalSenseNovaUsageAhead(cloudData.keyUsageSensenova)) isLocalAhead = true;
      }
      if (
        !isLocalAhead &&
        cloudData?.keyUsageNvidia &&
        typeof window.isLocalNvidiaUsageAhead === 'function'
      ) {
        if (window.isLocalNvidiaUsageAhead(cloudData.keyUsageNvidia)) isLocalAhead = true;
      }

      // 5. Key/config vừa nhập/đổi ở máy này (3-way) phải được đẩy lên Cloud
      if (!isLocalAhead && (keysNeedPush || settingsNeedPush)) {
        isLocalAhead = true;
      }
      // 5b. Memory tiers + KG mới hơn ở máy này
      if (!isLocalAhead && memoryLocalAhead) {
        isLocalAhead = true;
      }
      // 7. Provider/model động (Kilo, ...) vừa thêm HOẶC vừa sửa ở máy này
      if (!isLocalAhead && typeof window.DynamicProviders?.exportConfig === 'function') {
        // So sánh phần định nghĩa (bỏ keys/keyNames/usage vì Cloud lưu đã obfuscate)
        const fingerprint = dp => {
          const out = { providers: {}, models: {} };
          const provs = dp.providers || {};
          const models = dp.models || {};
          Object.keys(provs)
            .sort()
            .forEach(id => {
              const pr = provs[id] || {};
              out.providers[id] = [
                pr.label,
                pr.type,
                pr.baseUrl,
                pr.keyCount,
                JSON.stringify(pr.unsupportedParams || []),
              ].join('|');
            });
          Object.keys(models)
            .sort()
            .forEach(id => {
              const m = models[id] || {};
              out.models[id] = [m.label, m.provider, m.contextWindow, m.maxTokens].join('|');
            });
          return JSON.stringify(out);
        };
        const localTs =
          typeof window.DynamicProviders?.getUpdatedAt === 'function'
            ? window.DynamicProviders.getUpdatedAt()
            : parseInt(ls.getItem('jarvis_dynamic_providers_updated_at') || '0', 10) || 0;
        const cloudTs = parseInt(cloudData.settings?.dynamicProviders?.updatedAt || '0', 10) || 0;
        // Dùng timestamp để xác định hướng; fallback fingerprint cho dữ liệu cũ.
        if (localTs > 0 || cloudTs > 0) {
          if (localTs > cloudTs) isLocalAhead = true;
        } else {
          const localFP = fingerprint(window.DynamicProviders.exportConfig(false) || {});
          const cloudFP = fingerprint(cloudData.settings?.dynamicProviders || {});
          if (localFP !== cloudFP) isLocalAhead = true;
        }

        // So sánh cả BỂ KEY + TÊN + USAGE của provider động (giải mã Cloud trước khi so).
        // Nhờ vậy chỉ cần nhập/đổi key provider tự thêm là máy này được coi là "mới hơn"
        // và đẩy lên Gist ngay, không phải chờ chat.
        if (!isLocalAhead) {
          const normalizeSlotKeys = dp => {
            const out = {};
            Object.keys(dp?.providers || {})
              .sort()
              .forEach(id => {
                const pr = dp.providers[id] || {};
                const dec = arr =>
                  (Array.isArray(arr) ? arr : []).map(v => {
                    let s = String(v || '').trim();
                    if (s.startsWith('JVENC_') || s.startsWith('ENC_'))
                      s = String(deobfuscateKey(s) || '').trim();
                    return s;
                  });
                out[id] = JSON.stringify({
                  keys: dec(pr.keys),
                  keyNames: (Array.isArray(pr.keyNames) ? pr.keyNames : []).map(n =>
                    String(n || '')
                  ),
                  usage: pr.usage || {},
                });
              });
            return JSON.stringify(out);
          };
          const localSlots = normalizeSlotKeys(window.DynamicProviders.exportConfig(false) || {});
          const cloudSlots = normalizeSlotKeys(cloudData.settings?.dynamicProviders || {});
          if (localSlots !== cloudSlots) isLocalAhead = true;
        }
      }
    }

    return isLocalAhead;
  }

  window.JarvisSyncLocalAhead = { configure, detectLocalAhead };
})();
