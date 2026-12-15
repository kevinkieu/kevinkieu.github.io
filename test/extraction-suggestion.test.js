import { describe, it, expect, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadBrowserScript(relPath) {
  const code = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
  (0, eval)(code);
}

function makeHistory(turns) {
  const out = [];
  for (let i = 0; i < turns; i++) {
    out.push({ role: 'user', text: `Câu hỏi ${i}` });
    out.push({ role: 'model', text: `Trả lời ${i}` });
  }
  return out;
}

const samplePlan = {
  sessionId: 's1',
  title: 'Phiên dài',
  summary: 'Tóm tắt phiên dài',
  topics: ['dự án'],
  facts: [
    {
      subject: 'Huân',
      relation: 'đang xây dựng',
      object: 'Jarvis',
      fact: 'Huân đang xây dựng Jarvis',
      confidence: 0.9,
    },
    {
      subject: 'Jarvis',
      relation: 'dùng',
      object: 'IndexedDB',
      fact: 'Jarvis dùng IndexedDB',
      confidence: 0.7,
    },
  ],
  extractedAt: 1000,
};

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '<div id="chat-container"></div>';
  delete window.JarvisRAG;
  delete window.chatHistory;
  delete window.activeId;
  loadBrowserScript('js/rag/extraction-ui.js');
});

describe('JarvisExtractionSuggestion (Wave 2B)', () => {
  it('isLongSession chỉ đúng với phiên đủ dài và đủ câu trả lời', () => {
    const S = window.JarvisExtractionSuggestion;
    expect(S.isLongSession(makeHistory(3))).toBe(false);
    expect(S.isLongSession(makeHistory(6))).toBe(true);
    expect(S.isLongSession(makeHistory(4), { minMessages: 8, minModel: 4 })).toBe(true);
    expect(
      S.isLongSession([
        { role: 'user', text: 'a' },
        { role: 'user', text: 'b' },
      ])
    ).toBe(false);
  });

  it('respects jarvis_memory_tiers_enabled flag', () => {
    const S = window.JarvisExtractionSuggestion;
    const history = makeHistory(6);
    window.activeId = 's1';
    expect(S.shouldSuggestExtraction(history, { sessionId: 's1' })).toBe(true);
    localStorage.setItem('jarvis_memory_tiers_enabled', 'false');
    expect(S.shouldSuggestExtraction(history, { sessionId: 's1' })).toBe(false);
    expect(S.maybeSuggest({ sessionId: 's1', history, force: true })).toBeNull();
    expect(document.getElementById('kg-extract-suggestion')).toBeNull();
  });

  it('maybeSuggest tạo thẻ gợi ý ở cuối chat nhưng không gọi LLM/lưu', () => {
    const S = window.JarvisExtractionSuggestion;
    const preview = vi.fn();
    const save = vi.fn();
    window.JarvisRAG = { extractPreviewFromSession: preview, saveExtractionPlan: save };
    window.activeId = 's1';
    const history = makeHistory(6);
    window.chatHistory = history;
    const card = S.maybeSuggest({ sessionId: 's1', history, force: true });
    expect(card).toBeTruthy();
    expect(document.getElementById('kg-extract-suggestion')).toBeTruthy();
    expect(card.textContent).toContain('Trích xuất trí nhớ');
    expect(preview).not.toHaveBeenCalled();
    expect(save).not.toHaveBeenCalled();
  });

  it('preview → duyệt facts → lưu; chưa bấm lưu thì không ghi dữ liệu', async () => {
    const S = window.JarvisExtractionSuggestion;
    const preview = vi.fn(async () => samplePlan);
    const save = vi.fn(async () => ({ episodes: 1, facts: 1, entities: 2 }));
    window.JarvisRAG = { extractPreviewFromSession: preview, saveExtractionPlan: save };
    window.activeId = 's1';
    const history = makeHistory(6);
    window.chatHistory = history;
    const card = S.maybeSuggest({ sessionId: 's1', history, force: true });

    card.querySelector('.kg-suggestion-preview').click();
    await vi.waitFor(() => {
      expect(document.getElementById('kg-extract-preview-modal')).toBeTruthy();
    });
    expect(preview).toHaveBeenCalledWith('s1');
    expect(save).not.toHaveBeenCalled();

    const modal = document.getElementById('kg-extract-preview-modal');
    expect(modal.textContent).toContain('Huân đang xây dựng Jarvis');
    expect(modal.textContent).toContain('Tóm tắt phiên dài');
    expect(modal.querySelectorAll('.kg-preview-entity')).toHaveLength(3);
    expect(modal.querySelectorAll('.kg-fact-check')).toHaveLength(2);

    // Bỏ chọn fact thứ 2 rồi bấm Lưu
    const checks = modal.querySelectorAll('.kg-fact-check');
    checks[1].checked = false;
    checks[1].dispatchEvent(new Event('change', { bubbles: true }));
    modal.querySelector('.kg-preview-save').click();
    await vi.waitFor(() => {
      expect(save).toHaveBeenCalledTimes(1);
    });
    expect(save).toHaveBeenCalledWith(samplePlan, { selectedFactIndexes: [0] });
    await vi.waitFor(() => {
      expect(document.getElementById('kg-extract-preview-modal')).toBeNull();
    });
    expect(document.getElementById('kg-extract-suggestion')).toBeNull();
  });

  it('huỷ modal preview không lưu vào trí nhớ', async () => {
    const S = window.JarvisExtractionSuggestion;
    const preview = vi.fn(async () => samplePlan);
    const save = vi.fn(async () => ({ episodes: 1, facts: 2, entities: 3 }));
    window.JarvisRAG = { extractPreviewFromSession: preview, saveExtractionPlan: save };
    window.activeId = 's2';
    const history = makeHistory(6);
    window.chatHistory = history;
    const card = S.maybeSuggest({ sessionId: 's2', history, force: true });

    card.querySelector('.kg-suggestion-preview').click();
    await vi.waitFor(() => {
      expect(document.getElementById('kg-extract-preview-modal')).toBeTruthy();
    });
    const modal = document.getElementById('kg-extract-preview-modal');
    modal.querySelector('.kg-preview-cancel').click();
    expect(save).not.toHaveBeenCalled();
    expect(document.getElementById('kg-extract-preview-modal')).toBeNull();
    expect(document.getElementById('kg-extract-suggestion')).toBeNull();
  });

  it('entitiesFromPlan gộp trùng không phân biệt hoa thường', () => {
    const S = window.JarvisExtractionSuggestion;
    expect(
      S.entitiesFromPlan({
        facts: [
          { subject: 'Huân', object: 'Jarvis' },
          { subject: 'huân', object: 'Jarvis' },
        ],
      })
    ).toEqual(['Huân', 'Jarvis']);
  });
});
