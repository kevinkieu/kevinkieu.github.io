/* ==========================================================================
   Jarvis AI - Memory Tiers + Knowledge Graph (Phase 3)
   Trích từ js/rag.js (lines ~2889-3246): quản lý episode/fact/entity/edge,
   trích xuất trí nhớ thủ công (xem trước → lưu), truy hồi ngữ cảnh 1-hop và
   render UI trong Knowledge modal. Nạp theo nhu cầu cùng module rag qua
   module-loader. Pure move, zero behavior change.
   ========================================================================== */

(function () {
  'use strict';

  // Dependencies injected by js/rag.js (ensureGenAI, getActiveApiKey, escapeHtml)
  // so shared helpers keep identical behavior instead of being duplicated.
  let deps = {
    ensureGenAI: async () => {
      if (window.JarvisRAG && typeof window.JarvisRAG.ensureGenAI === 'function') {
        return window.JarvisRAG.ensureGenAI();
      }
    },
    getActiveApiKey: () => {
      if (window.apiKeys && Array.isArray(window.apiKeys) && window.apiKeys.length) {
        for (const k of window.apiKeys) {
          if (typeof k === 'string' && k.trim()) return k.trim();
        }
      }
      const ls = window.ls || localStorage;
      for (let i = 1; i <= 10; i++) {
        let k = (
          ls.getItem(`jarvis_api_${i}`) ||
          ls.getItem(`huanmu_api_${i}`) ||
          ls.getItem(`javiss_api_${i}`) ||
          ''
        ).trim();
        if (k) {
          if (
            typeof window.deobfuscateKey === 'function' &&
            (k.startsWith('JVENC_') || k.startsWith('ENC_'))
          ) {
            k = window.deobfuscateKey(k);
          }
          return k;
        }
      }
      return '';
    },
    escapeHtml: str => {
      if (!str) return '';
      return str.replace(
        /[&<>'"]/g,
        tag =>
          ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;',
          })[tag] || tag
      );
    },
  };

  function configure(nextDeps) {
    if (!nextDeps) return;
    deps = Object.assign({}, deps, nextDeps);
  }

  // ===== PHASE 3: MEMORY TIERS + KNOWLEDGE GRAPH =====
  const MG = () => window.JarvisMemoryGraph || {};

  async function mtAllEpisodes() {
    return typeof window.getAllMemoryEpisodes === 'function'
      ? await window.getAllMemoryEpisodes()
      : [];
  }
  async function mtAllFacts() {
    return typeof window.getAllMemoryFacts === 'function' ? await window.getAllMemoryFacts() : [];
  }
  async function mtAllEntities() {
    return typeof window.getAllKgEntities === 'function' ? await window.getAllKgEntities() : [];
  }
  async function mtAllEdges() {
    return typeof window.getAllKgEdges === 'function' ? await window.getAllKgEdges() : [];
  }

  function mtEnabled() {
    const ls = window.ls || localStorage;
    const v = ls.getItem('jarvis_memory_tiers_enabled');
    if (v === 'false') return false;
    return true; // null/true: allow; empty stores handled by callers
  }

  function mtToggle(value) {
    const ls = window.ls || localStorage;
    ls.setItem('jarvis_memory_tiers_enabled', value ? 'true' : 'false');
  }

  async function mtUpsertEntity(name, sourceRef) {
    const entities = await mtAllEntities();
    const idx = MG().findEntityIndex ? MG().findEntityIndex(entities, name) : -1;
    if (idx >= 0) {
      const merged = MG().mergeEntity
        ? MG().mergeEntity(entities[idx], {
            name,
            aliases: [],
            sourceRefs: sourceRef ? [sourceRef] : [],
          })
        : entities[idx];
      // ensure sourceRef
      if (sourceRef && !merged.sourceRefs.includes(sourceRef))
        merged.sourceRefs = [...(merged.sourceRefs || []), sourceRef];
      await window.saveKgEntity(merged);
      return merged;
    }
    const now = Date.now();
    const ent = {
      id: 'ent_' + now + '_' + Math.random().toString(36).slice(2, 8),
      name: String(name || '').trim(),
      type: 'other',
      aliases: [],
      createdAt: now,
      updatedAt: now,
      sourceRefs: sourceRef ? [sourceRef] : [],
    };
    await window.saveKgEntity(ent);
    return ent;
  }

  // Wave 2B: tách pipeline trích xuất thành 2 bước — xem trước (không lưu) và lưu sau khi duyệt.
  async function extractPreviewFromSession(sessionId, opts = {}) {
    const silent = !!(opts && opts.silent);
    const fail = (msg, type) => {
      if (!silent && typeof window.showToast === 'function')
        window.showToast(msg, type || 'warning');
      return null;
    };
    if (!mtEnabled()) {
      return fail('Trí nhớ dài hạn đang tắt. Bật lại để trích xuất.', 'warning');
    }
    const sessions = window.sessions || [];
    const cs =
      sessions.find(s => s.id === sessionId) || sessions.find(s => s.id === window.activeId);
    const sid = sessionId || (cs && cs.id) || window.activeId;
    if (!sid) return fail('Không tìm thấy phiên để trích xuất.', 'warning');
    const session = sessions.find(s => s.id === sid) || cs;
    const history = session && Array.isArray(session.his) ? session.his : [];
    // last 40 messages, cap ~12k chars
    const recent = history.slice(-40);
    let text = '';
    for (const m of recent) {
      if (!m) continue;
      const role = m.role === 'user' ? 'Người dùng' : 'Jarvis';
      const t = (m.text || m.content || '').toString();
      text += role + ': ' + t + '\n';
      if (text.length > 12000) break;
    }
    text = text.slice(0, 12000);
    if (!text.trim()) return fail('Phiên chưa có nội dung để trích xuất.', 'warning');

    try {
      await deps.ensureGenAI();
    } catch (_) {}
    const GoogleGenAI = window.GoogleGenAI;
    if (!GoogleGenAI)
      return fail('Chưa tải được Google GenAI. Kiểm tra kết nối mạng và thử lại.', 'danger');
    const key = typeof deps.getActiveApiKey === 'function' ? deps.getActiveApiKey() : '';
    if (!key) return fail('Chưa có API key Gemini.', 'warning');

    const prompt =
      'Trích xuất trí nhớ từ hội thoại sau. Chỉ trả về JSON hợp lệ, không markdown, không giải thích.\n' +
      'Schema: {"summary":"tóm tắt ngắn bằng tiếng Việt","topics":["chủ đề 1"],"facts":[{"subject":"thực thể","relation":"quan hệ tiếng Việt","object":"thực thể","fact":"câu sự kiện","confidence":0.8}]}\n' +
      'Quy tắc: bỏ qua thông tin nhạy cảm (API key, mật khẩu, token, email đăng nhập). Nếu không có sự kiện durable, facts=[]. summary <= 400 ký tự. topics <= 6. confidence 0.5-1.\n' +
      'Hội thoại:\n' +
      text;

    let raw = '';
    const modelsToTry =
      window.AUX_FALLBACK_MODELS && window.AUX_FALLBACK_MODELS.length
        ? window.AUX_FALLBACK_MODELS.slice()
        : [window.FLASH_LITE_MODEL || 'gemini-3.5-flash-lite'];
    try {
      const ai = new GoogleGenAI({ apiKey: key });
      for (const m of modelsToTry) {
        try {
          const res = await ai.models.generateContent({
            model: m,
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            config: { maxOutputTokens: 2048, thinkingConfig: { thinkingLevel: 'minimal' } },
          });
          raw = res && res.text ? res.text : '';
          if (raw) break;
        } catch (e) {
          // try next model
        }
      }
    } catch (e) {
      return fail('Lỗi gọi Gemini: ' + (e && e.message ? e.message : e), 'danger');
    }

    const parsed = MG().parseExtractionJSON ? MG().parseExtractionJSON(raw) : null;
    if (!parsed) return fail('Không parse được kết quả trích xuất.', 'warning');

    const title =
      session && session.name ? String(session.name).trim() : 'Phiên ' + String(sid).slice(0, 8);
    return {
      sessionId: sid,
      title,
      summary: parsed.summary || '',
      topics: parsed.topics || [],
      facts: parsed.facts || [],
      extractedAt: Date.now(),
    };
  }

  async function saveExtractionPlan(plan, opts = {}) {
    const fail = (msg, type) => {
      if (typeof window.showToast === 'function') window.showToast(msg, type || 'warning');
      return { episodes: 0, facts: 0, entities: 0 };
    };
    if (!mtEnabled()) {
      return fail('Trí nhớ dài hạn đang tắt. Bật lại để trích xuất.', 'warning');
    }
    if (!plan || typeof plan !== 'object') {
      return fail('Không có dữ liệu trích xuất để lưu.', 'warning');
    }
    const approved = Array.isArray(opts && opts.selectedFactIndexes)
      ? new Set(opts.selectedFactIndexes.map(Number))
      : null;
    const rawFacts = Array.isArray(plan.facts) ? plan.facts : [];
    const factsToSave = rawFacts.filter((f, idx) => !approved || approved.has(idx));
    // Re-validate trước khi ghi để giữ nguyên lọc secret + ngưỡng confidence >= 0.5.
    const validated = MG().parseExtractionJSON
      ? MG().parseExtractionJSON(
          JSON.stringify({
            summary: plan.summary || '',
            topics: plan.topics || [],
            facts: factsToSave,
          })
        )
      : { summary: plan.summary || '', topics: plan.topics || [], facts: factsToSave };
    if (!validated) return fail('Không parse được kết quả trích xuất.', 'warning');

    const sid = plan.sessionId || window.activeId || '';
    const now = Date.now();
    const epId = 'ep_' + now + '_' + Math.random().toString(36).slice(2, 8);
    const title = plan.title || (sid ? 'Phiên ' + String(sid).slice(0, 8) : 'Phiên trích xuất');
    const episode = {
      id: epId,
      sessionId: sid,
      title,
      summary: validated.summary || '',
      topics: validated.topics || [],
      createdAt: now,
      updatedAt: now,
    };
    if (window.saveMemoryEpisode) await window.saveMemoryEpisode(episode);

    let factCount = 0;
    const entityNames = new Set();
    for (const f of validated.facts || []) {
      const subj = await mtUpsertEntity(f.subject, epId);
      const obj = await mtUpsertEntity(f.object, epId);
      entityNames.add(subj.id);
      entityNames.add(obj.id);
      // dedupe edge
      const edges = await mtAllEdges();
      const exists = edges.find(
        ed =>
          ed.from === subj.id &&
          ed.to === obj.id &&
          String(ed.relation || '').trim() === String(f.relation || '').trim() &&
          String(ed.fact || '').trim() === String(f.fact || '').trim()
      );
      if (!exists) {
        const edge = {
          id: 'edge_' + now + '_' + Math.random().toString(36).slice(2, 8),
          from: subj.id,
          to: obj.id,
          relation: f.relation,
          fact: f.fact,
          confidence: f.confidence,
          sourceRef: epId,
          createdAt: now,
        };
        if (window.saveKgEdge) await window.saveKgEdge(edge);
        factCount++;
      }
    }

    if (typeof window.showToast === 'function') {
      window.showToast(
        `Đã trích xuất: 1 tóm tắt, ${factCount} sự kiện, ${entityNames.size} thực thể.`,
        'success'
      );
    }
    await renderMemoryTiers();
    return { episodes: 1, facts: factCount, entities: entityNames.size, episodeId: epId };
  }

  async function extractMemoriesFromSession(sessionId) {
    const plan = await extractPreviewFromSession(sessionId);
    if (!plan) return { episodes: 0, facts: 0, entities: 0 };
    return await saveExtractionPlan(plan);
  }

  async function retrieveMemoryContext(userMsg) {
    try {
      if (!mtEnabled()) return '';
      const ls = window.ls || localStorage;
      const flag = ls.getItem('jarvis_memory_tiers_enabled');
      const [episodes, factsStore, entities, edges] = await Promise.all([
        mtAllEpisodes(),
        mtAllFacts(),
        mtAllEntities(),
        mtAllEdges(),
      ]);
      // default ON only if data exists
      if (flag === null && !episodes.length && !edges.length && !entities.length) return '';
      if (flag === 'false') return '';
      const data = { episodes, facts: edges, entities };
      const block = MG().buildMemoryContext
        ? MG().buildMemoryContext(data, userMsg || '', { maxChars: 1500 })
        : '';
      return block || '';
    } catch (e) {
      return '';
    }
  }

  async function renderMemoryTiers() {
    const container = document.getElementById('memory-tiers-container');
    const stats = document.getElementById('memory-tiers-stats');
    const toggle = document.getElementById('toggle-memory-tiers');
    if (toggle) {
      const ls = window.ls || localStorage;
      const v = ls.getItem('jarvis_memory_tiers_enabled');
      toggle.checked = v !== 'false';
    }
    let episodes = [],
      entities = [],
      edges = [];
    try {
      episodes = await mtAllEpisodes();
      entities = await mtAllEntities();
      edges = await mtAllEdges();
    } catch (_) {}
    if (stats) {
      stats.innerHTML = `Episodes: <b>${episodes.length}</b> · Facts: <b>${edges.length}</b> · Entities: <b>${entities.length}</b> · Edges: <b>${edges.length}</b>`;
    }
    if (!container) return;
    // group facts by entity (from)
    const entMap = new Map(entities.map(e => [e.id, e]));
    const groups = new Map();
    for (const ed of edges) {
      const key = ed.from || 'unknown';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(ed);
    }
    let html = '';
    if (!edges.length && !episodes.length) {
      html =
        '<div style="text-align:center;padding:16px;color:var(--text-muted);font-size:0.82rem;">Chưa có trí nhớ dài hạn. Bấm "Trích xuất trí nhớ từ phiên này" để bắt đầu.</div>';
    } else {
      // Facts grouped by entity
      if (edges.length) {
        html +=
          '<div style="font-weight:700;font-size:0.85rem;margin:8px 0 4px;">Facts theo thực thể</div>';
        for (const [eid, eds] of groups) {
          const ent = entMap.get(eid);
          const name = ent ? ent.name : eid;
          html += `<div style="margin-bottom:10px;padding:8px;border:1px solid var(--border);border-radius:8px;">`;
          html += `<div style="font-weight:600;font-size:0.82rem;margin-bottom:4px;">🧩 ${deps.escapeHtml(name)}</div>`;
          for (const ed of eds) {
            html += `<div style="display:flex;align-items:flex-start;gap:6px;margin:4px 0;font-size:0.8rem;">`;
            html += `<div style="flex:1;">${deps.escapeHtml(ed.fact)} <span style="color:var(--text-muted);font-size:0.72rem;">(${deps.escapeHtml(ed.relation)})</span></div>`;
            html += `<button class="icon-btn" data-del-fact="${ed.id}" title="Xóa fact" style="width:22px;height:22px;color:var(--danger);font-size:0.75rem;">🗑️</button>`;
            html += `</div>`;
          }
          html += `</div>`;
        }
      }
      // Episodes
      if (episodes.length) {
        html += '<div style="font-weight:700;font-size:0.85rem;margin:10px 0 4px;">Episodes</div>';
        for (const ep of episodes.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))) {
          html += `<div style="margin-bottom:8px;padding:8px;border:1px solid var(--border);border-radius:8px;font-size:0.8rem;">`;
          html += `<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">`;
          html += `<div style="font-weight:600;">${deps.escapeHtml(ep.title || '')}</div>`;
          html += `<button class="icon-btn" data-del-ep="${ep.id}" title="Xóa episode" style="width:22px;height:22px;color:var(--danger);font-size:0.75rem;">🗑️</button>`;
          html += `</div>`;
          html += `<div style="color:var(--text-muted);margin-top:2px;">${deps.escapeHtml(ep.summary || '')}</div>`;
          if (Array.isArray(ep.topics) && ep.topics.length) {
            html += `<div style="margin-top:4px;font-size:0.72rem;color:var(--text-muted);">Topics: ${ep.topics.map(t => deps.escapeHtml(t)).join(', ')}</div>`;
          }
          html += `</div>`;
        }
      }
    }
    container.innerHTML = html;
    // wire delete buttons
    container.querySelectorAll('[data-del-fact]').forEach(btn => {
      btn.onclick = async () => {
        const id = btn.getAttribute('data-del-fact');
        if (window.deleteKgEdge) await window.deleteKgEdge(id);
        await renderMemoryTiers();
        if (typeof window.showToast === 'function') window.showToast('Đã xóa fact.', 'info');
      };
    });
    container.querySelectorAll('[data-del-ep]').forEach(btn => {
      btn.onclick = async () => {
        const id = btn.getAttribute('data-del-ep');
        if (window.deleteMemoryEpisode) await window.deleteMemoryEpisode(id);
        // remove edges sourced from this episode
        const edges = await mtAllEdges();
        for (const ed of edges)
          if (ed.sourceRef === id) {
            if (window.deleteKgEdge) await window.deleteKgEdge(ed.id);
          }
        await renderMemoryTiers();
        if (typeof window.showToast === 'function') window.showToast('Đã xóa episode.', 'info');
      };
    });
  }

  // ===== END PHASE 3 =====

  window.JarvisMemoryTiers = {
    configure,
    retrieveMemoryContext,
    extractMemoriesFromSession,
    extractPreviewFromSession,
    saveExtractionPlan,
    renderMemoryTiers,
    memoryTiersEnabled: mtEnabled,
    toggleMemoryTiers: mtToggle,
  };
})();
