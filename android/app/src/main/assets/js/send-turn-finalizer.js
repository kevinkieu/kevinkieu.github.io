// Turn completion helpers for the send pipeline.
// Extracted from js/send-pipeline.js (lines 229-494). Behavior-preserving.
// build-web: LAZY. Android mirror: identical exports.

import { runTurn as runAgentTurn, formatStepsHtml } from './agent/agent-chat.js';

/**
 * Tạo `saveTurn` (lưu lượt trả lời vào chatHistory + phiên, render badge/action,
 * auto-name, auto-summary, auto-learn, gợi ý trích xuất, auto-sync) từ state
 * getter của lượt gửi hiện tại. Giữ nguyên hành vi bản gốc trong send-pipeline.js.
 */
export function createSaveTurn(state) {
  return async (suffix = '') => {
    if (!state.finalResp.trim()) return state.bD?.remove();
    const modelMsg = {
      role: 'model',
      text: state.finalResp,
      time: state.botTime,
      interactionId: state.recordedIxId,
      keyIndex: state.keyIndexNum,
      model: state.effectiveModel,
      pinnedKey: state.keyIndexNum,
    };
    if (state.turnCitations && state.turnCitations.length) {
      modelMsg.citations = state.turnCitations;
      modelMsg.citationsAt = Date.now();
    }
    chatHistory.push({ role: 'user', text: state.fP }, modelMsg);

    if (state.cs) {
      state.cs.his = chatHistory;
      state.cs.updatedAt = Date.now();
      if (state.recordedIxId) state.cs.lastInteractionId = state.recordedIxId;
      await saveToDB(state.cs);
      renderSel();
    }

    if (state.bD?.querySelector('.bot-message')) {
      state.bD.querySelector('.bot-message').setAttribute('data-raw', state.finalResp);
      if (
        state.turnCitations &&
        state.turnCitations.length &&
        window.JarvisCitations &&
        typeof window.JarvisCitations.applyCitationChips === 'function'
      ) {
        const liveContent = state.bD.querySelector('.msg-content');
        if (liveContent)
          window.JarvisCitations.applyCitationChips(liveContent, state.turnCitations);
      }
      const ixBadge = state.recordedIxId
        ? `<span class="interaction-id-badge" title="ID: ${state.recordedIxId}">⚡ ID: ${state.recordedIxId.slice(0, 8)}... [🔒 Key ${state.keyIndexNum}]</span>`
        : '';
      let ragBadge = '';
      if (state.ragMatches && state.ragMatches.length > 0) {
        const topMatch = state.ragMatches[0];
        const topPct = Math.round(topMatch.similarity * 100);
        const topTitle = topMatch.item?.title || topMatch.item?.docName || 'Tri thức';
        const payload = encodeURIComponent(
          JSON.stringify(
            state.ragMatches.map(m => ({
              title: m.item?.title || m.item?.docName || 'Tri thức',
              type: m.item?.type || 'memory',
              similarity: m.similarity,
              text: m.item?.text || '',
            }))
          )
        );
        ragBadge = `<span class="rag-status-badge" data-payload="${payload}" data-action="rag-show-retrieved-details" title="Trích xuất từ: ${escapeHtml(topTitle)} (${topPct}% khớp). Bấm để xem chi tiết!">🧠 Trí nhớ RAG (${state.ragMatches.length} mục · ${topPct}%)</span>`;
      }
      const keyBadge = getKeyBadgeHtml(state.keyIndexNum, state.am);
      state.bD.querySelector('.message-header').innerHTML =
        `<span>✨ Jarvis AI</span><span style="font-size:0.72rem;color:var(--text-muted);margin-left:4px;">🕒 ${state.botTime}${suffix}</span>${keyBadge}${ixBadge}${ragBadge}`;
      const currentBotIdx = chatHistory.length - 1,
        aDiv = document.createElement('div');
      aDiv.className = 'msg-actions';
      const continueBtn =
        state.streamFinishReason === 'MAX_TOKENS' || (state.lastErr && state.pS)
          ? `<button class="action-btn" style="color:var(--primary);font-weight:600;" data-action="continue-msg" title="Yêu cầu AI viết tiếp phần còn lại">▶️ Viết tiếp</button>`
          : '';
      aDiv.innerHTML = `
            ${continueBtn}
            <button class="action-btn" data-action="copy-msg">📋 Copy</button>
            <button class="action-btn" data-idx="${currentBotIdx}" data-action="toggle-pin-msg" title="Ghim tin nhắn">📌 Ghim</button>
            <button class="action-btn" data-idx="${currentBotIdx}" data-action="fork-session">🌿 Rẽ nhánh</button>
            <button class="action-btn tts-btn" data-idx="${currentBotIdx}" data-action="toggle-speak-msg" title="Đọc to bằng giọng nói">🔊 Nghe</button>
            <button class="action-btn" data-idx="${currentBotIdx}" data-action="open-msg-tts-studio" title="Chuyển nội dung vào Gemini TTS Studio">🎙️ Studio</button>
            <button class="action-btn" data-idx="${currentBotIdx}" data-action="retry-msg">🔄 Thử lại</button>
            <button class="action-btn" style="color:var(--danger);" data-idx="${currentBotIdx}" data-action="delete-msg">🗑️ Xóa</button>
          `;
      state.bD.appendChild(aDiv);
    }

    // AUTO-NAME SESSION NẾU PHIÊN CHƯA ĐẶT TÊN
    if (state.cs && chatHistory.length >= 2) {
      const normName = (state.cs.name || '').normalize('NFC').trim();
      const isDefaultSessName =
        !normName || /^(hội thoại|phiên|cuộc trò chuyện|new session)/i.test(normName);
      if (isDefaultSessName && !state.cs.isCustomNamed) {
        typeof requestIdleCallback === 'function'
          ? requestIdleCallback(
              () => tryAutoNameSession(state.cs, state.fP, state.finalResp, state.auxGoogleKey),
              {
                timeout: 2000,
              }
            )
          : setTimeout(
              () => tryAutoNameSession(state.cs, state.fP, state.finalResp, state.auxGoogleKey),
              200
            );
      }
    }

    // AUTO-SUMMARY BỘ NHỚ DÀI HẠN
    if (chatHistory.length > autoSummaryThreshold && state.cs) {
      if (typeof requestIdleCallback === 'function') {
        requestIdleCallback(
          () => {
            condenseSessionMemory(state.cs);
          },
          { timeout: 3000 }
        );
      } else {
        setTimeout(() => condenseSessionMemory(state.cs), 0);
      }
    }

    // CHATGPT-STYLE AUTO-LEARN MEMORY (Chỉ kích hoạt khi phiên này đang BẬT Trí nhớ RAG)
    const isRagSessionForLearn = state.cs
      ? state.cs.rag !== false
      : DOM.toggleRagEmbedding
        ? DOM.toggleRagEmbedding.checked
        : true;
    if (
      isRagSessionForLearn &&
      state.fP &&
      state.fP.length >= 8 &&
      window.JarvisRAG &&
      typeof window.JarvisRAG.extractAndLearnMemory === 'function'
    ) {
      typeof requestIdleCallback === 'function'
        ? requestIdleCallback(
            () => window.JarvisRAG.extractAndLearnMemory(state.fP, state.auxGoogleKey),
            {
              timeout: 3000,
            }
          )
        : setTimeout(
            () => window.JarvisRAG.extractAndLearnMemory(state.fP, state.auxGoogleKey),
            400
          );
    }

    // Wave 2B: gợi ý trích xuất trí nhớ/KG khi phiên đã dài — CHỈ hiện gợi ý,
    // KHÔNG tự gọi LLM/ghi dữ liệu; người dùng phải bấm Xem trước rồi Duyệt lưu.
    try {
      if (state.cs && ls.getItem('jarvis_memory_tiers_enabled') !== 'false') {
        const sid = state.cs.id;
        const triggerSuggestion = async () => {
          try {
            if (typeof window.ensureModule === 'function' && !window.JarvisExtractionSuggestion) {
              await window.ensureModule('rag');
            }
            window.JarvisExtractionSuggestion?.maybeSuggest?.({
              sessionId: sid,
              history: chatHistory,
            });
          } catch (_) {}
        };
        if (typeof requestIdleCallback === 'function') {
          requestIdleCallback(
            () => {
              triggerSuggestion();
            },
            { timeout: 2500 }
          );
        } else {
          setTimeout(triggerSuggestion, 600);
        }
      }
    } catch (_) {}

    // TỰ ĐỘNG ĐỒNG BỘ NGẦM LÊN CLOUD SAU KHI CHAT XONG (DEBOUNCE 10 GIÂY)
    if (typeof scheduleAutoSync === 'function') {
      scheduleAutoSync(10000);
    }
  };
}

// --- Agent turn (Phase 3): chạy agent loop rồi render trace + kết luận ---
// Tách khỏi nhánh stream thường để giữ nguyên hành vi cũ khi Agent mode tắt.
export async function runAgentChatTurn({ goal, userText, model, session }) {
  isProcessing = true;
  abortController = new AbortController();
  const signal = abortController.signal;
  window.jarvisComposerSetSending?.(true);
  const idxUser = chatHistory.length;
  const idxModel = idxUser + 1;
  const botTime = typeof getNowTime24h === 'function' ? getNowTime24h() : '';
  try {
    await appendMsg('user', userText, idxUser, false);
    DOM.input.value = '';
    DOM.input.style.height = '38px';
    ls.removeItem('jarvis_draft');
    updateTokenCount();

    await appendMsg('model', '', idxModel, false);
    const host = document.querySelector(
      `.message-container[data-index="${idxModel}"] .msg-content`
    );
    const steps = [];
    const setProgress = () => {
      if (!host) return;
      host.innerHTML =
        formatStepsHtml(steps, { running: true, model }) +
        '<div class="agent-progress">⏳ Đang xử lý…</div>' +
        '<button class="agent-stop-btn" title="Dừng agent">⏹ Dừng</button>';
    };
    setProgress();
    // Add stop button handler
    host?.querySelector?.('.agent-stop-btn')?.addEventListener('click', () => {
      abortController.abort();
    });

    const history = chatHistory
      .slice(-10)
      .filter(m => m && m.text && !m.error)
      .map(m => `${m.role === 'user' ? 'Người dùng' : 'Jarvis'}: ${String(m.text).slice(0, 800)}`);

    let res = null;
    let failure = null;
    try {
      res = await runAgentTurn({
        goal,
        model,
        session,
        history,
        signal,
        onStep: entry => {
          steps.push(entry);
          setProgress();
          window.JarvisUI?.pushAgentTrace?.({
            step: entry.tool ? `tool:${entry.tool}` : `step:${entry.step}`,
            tool: entry.tool,
            args: entry.args,
            result: String(entry.result ?? '').slice(0, 300),
            ok: entry.ok,
          });
        },
      });
    } catch (err) {
      failure = err;
    }

    const aborted = signal.aborted || failure?.name === 'AbortError';
    let answer = res?.answer || '';
    if (aborted) answer = '⏹ Đã dừng theo yêu cầu';
    else if (!res && failure) answer = '⚠️ Agent lỗi: ' + (failure.message || failure);
    else if (!answer) answer = '(Agent không trả về kết luận)';

    if (host) {
      host.innerHTML = formatStepsHtml(steps, { model: res?.model, done: res?.done });
      const answerEl = document.createElement('div');
      answerEl.className = 'agent-answer';
      host.appendChild(answerEl);
      if (typeof window.renderMsgContent === 'function') {
        await window.renderMsgContent(answerEl, answer);
      } else {
        answerEl.textContent = answer;
      }
    }

    // Lưu vào lịch sử như một lượt chat thường (để retry/đồng bộ/đổi phiên đều đúng).
    chatHistory.push(
      { role: 'user', text: userText },
      { role: 'model', text: answer, time: botTime, model: res?.model || model }
    );
    if (session) {
      session.his = chatHistory;
      session.updatedAt = Date.now();
      if (typeof saveToDB === 'function') await saveToDB(session);
      if (typeof renderSel === 'function') renderSel();
    }
    if (typeof scheduleAutoSync === 'function') scheduleAutoSync(10000);
    if (!aborted) showToast('🤖 Agent đã hoàn tất lượt.');
  } finally {
    isProcessing = false;
    abortController = null;
    window.jarvisComposerSetSending?.(false);
  }
}
