import { test, expect } from '@playwright/test';

// Wave 2B: citation chips [1][2] mở nguồn trong SidePanel + gợi ý trích xuất KG cuối phiên dài.

test('citation chips render, click mở nguồn trong SidePanel; câu không nguồn giữ nguyên', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('#user-input')).toBeVisible();
  await expect(page.locator('#chat-empty-state')).toBeVisible({ timeout: 5000 });
  await page.waitForFunction(() => window.JarvisCitations && window.__jarvisIslandReady);

  const citations = [
    {
      kind: 'rag',
      title: 'Tài liệu nội bộ',
      passage: 'Đoạn gốc từ tài liệu RAG Studio.',
      source: 'Tài liệu RAG Studio',
    },
    {
      kind: 'web',
      title: 'Wikipedia Hà Nội',
      url: 'https://vi.wikipedia.org/wiki/Hà_Nội',
      passage: 'Hà Nội là thủ đô của Việt Nam.',
      source: 'Web',
    },
  ];
  const text = 'Hà Nội là thủ đô của Việt Nam [2]. Tài liệu nội bộ nói thêm [1].';
  await page.evaluate(
    async ({ citations, text }) => {
      window.chatHistory = [
        { role: 'model', text, citations, citationsAt: 1700000000000 },
        { role: 'model', text: 'Câu trả lời cũ không có nguồn [1].' },
      ];
      await window.appendMsg('model', text, 0, true);
      await window.appendMsg('model', window.chatHistory[1].text, 1, true);
    },
    { citations, text }
  );

  const first = page.locator('.message-container').nth(-2);
  const second = page.locator('.message-container').last();
  await first.scrollIntoViewIfNeeded();
  await expect(first.locator('.citation-chip')).toHaveCount(2);
  await expect(first.locator('.citation-chip').first()).toHaveText('[2]');
  await expect(second.locator('.citation-chip')).toHaveCount(0);
  await expect(second.locator('.msg-content')).toContainText('[1]');

  await first.locator('.citation-chip').first().click();
  await expect(page.locator('#side-panel-root')).toHaveClass(/panel-open/);
  await expect(page.locator('.panel-tab:has-text("Xem trước")')).toHaveClass(/active/);
  await expect(page.locator('.citation-source-title')).toHaveText('Wikipedia Hà Nội');
  await expect(page.locator('.citation-source-passage')).toContainText(
    'Hà Nội là thủ đô của Việt Nam.'
  );
  await expect(page.locator('.citation-source-url')).toHaveAttribute(
    'href',
    'https://vi.wikipedia.org/wiki/Hà_Nội'
  );
  await expect(page.locator('.citation-source-body a.btn')).toHaveAttribute(
    'href',
    'https://vi.wikipedia.org/wiki/Hà_Nội'
  );

  // Chip còn lại mở nguồn RAG (đoạn gốc)
  await first.locator('.citation-chip').nth(1).click();
  await expect(page.locator('.citation-source-title')).toHaveText('Tài liệu nội bộ');
  await expect(page.locator('.citation-source-passage')).toContainText(
    'Đoạn gốc từ tài liệu RAG Studio.'
  );
});

test('gợi ý trích xuất KG cuối phiên dài: không tự chạy, preview rồi mới lưu khi duyệt', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('#user-input')).toBeVisible();
  await expect(page.locator('#chat-empty-state')).toBeVisible({ timeout: 5000 });
  await page.evaluate(async () => {
    await window.ensureModule('rag');
  });
  await page.waitForFunction(() => window.JarvisRAG && window.JarvisExtractionSuggestion);

  const result = await page.evaluate(async () => {
    const active = window.activeId;
    await window.clearMemoryEpisodes();
    await window.clearKgEntities();
    await window.clearKgEdges();
    const history = [];
    for (let i = 0; i < 6; i++) {
      history.push({ role: 'user', text: 'Câu hỏi ' + i });
      history.push({ role: 'model', text: 'Trả lời ' + i });
    }
    window.chatHistory = history;
    window.__e2ePreviewCalls = 0;
    const plan = {
      sessionId: active,
      title: 'Phiên dài E2E',
      summary: 'Tóm tắt E2E',
      topics: ['dự án'],
      facts: [
        {
          subject: 'Huân',
          relation: 'đang xây dựng',
          object: 'Jarvis',
          fact: 'Huân đang xây dựng Jarvis',
          confidence: 0.9,
        },
      ],
      extractedAt: Date.now(),
    };
    window.JarvisRAG.extractPreviewFromSession = async () => {
      window.__e2ePreviewCalls++;
      return plan;
    };
    const card = window.JarvisExtractionSuggestion.maybeSuggest({
      sessionId: active,
      history,
      force: true,
    });
    return { active, hasCard: !!card, previewCalls: window.__e2ePreviewCalls };
  });
  expect(result.hasCard).toBe(true);
  expect(result.previewCalls).toBe(0);

  const card = page.locator('#kg-extract-suggestion');
  await expect(card).toBeVisible();
  await expect(card).toContainText('Trích xuất trí nhớ');

  await card.locator('.kg-suggestion-preview').click();
  const modal = page.locator('#kg-extract-preview-modal');
  await expect(modal).toBeVisible();
  await expect(modal).toContainText('Huân đang xây dựng Jarvis');
  await expect(modal.locator('.kg-preview-entity')).toHaveCount(2);
  expect(await page.evaluate(() => window.__e2ePreviewCalls)).toBe(1);

  // Chưa bấm Lưu → chưa ghi store
  expect(await page.evaluate(() => window.getAllMemoryEpisodes())).toHaveLength(0);
  expect(await page.evaluate(() => window.getAllKgEdges())).toHaveLength(0);

  await modal.locator('.kg-preview-save').click();
  await expect(modal).toBeHidden();
  await expect(card).toBeHidden();

  const saved = await page.evaluate(async () => ({
    episodes: await window.getAllMemoryEpisodes(),
    edges: await window.getAllKgEdges(),
    entities: await window.getAllKgEntities(),
  }));
  expect(saved.episodes).toHaveLength(1);
  expect(saved.episodes[0].summary).toBe('Tóm tắt E2E');
  expect(saved.edges).toHaveLength(1);
  expect(saved.edges[0].fact).toBe('Huân đang xây dựng Jarvis');
  expect(saved.entities.length).toBeGreaterThanOrEqual(2);
});

test('tắt jarvis_memory_tiers_enabled thì không hiện gợi ý trích xuất', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#user-input')).toBeVisible();
  await expect(page.locator('#chat-empty-state')).toBeVisible({ timeout: 5000 });
  await page.evaluate(async () => {
    await window.ensureModule('rag');
  });
  await page.waitForFunction(() => window.JarvisExtractionSuggestion);
  const out = await page.evaluate(() => {
    localStorage.setItem('jarvis_memory_tiers_enabled', 'false');
    const history = [];
    for (let i = 0; i < 6; i++) {
      history.push({ role: 'user', text: 'Hỏi ' + i });
      history.push({ role: 'model', text: 'Đáp ' + i });
    }
    const card = window.JarvisExtractionSuggestion.maybeSuggest({
      sessionId: window.activeId,
      history,
      force: true,
    });
    return { card: !!card, dom: !!document.getElementById('kg-extract-suggestion') };
  });
  expect(out).toEqual({ card: false, dom: false });
});
