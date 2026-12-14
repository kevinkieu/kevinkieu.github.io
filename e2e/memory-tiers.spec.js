import { test } from '@playwright/test';

test('memory tiers ui 390x844', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/index.html');
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(3000);
  await page.evaluate(async () => {
    if (typeof window.openKnowledgeModal === 'function') window.openKnowledgeModal('tiers');
    else if (window.JarvisRAG) window.JarvisRAG.openModal('tiers');
  });
  await page.waitForTimeout(4000);
  await page.evaluate(async () => {
    const now = Date.now();
    if (window.saveMemoryEpisode)
      await window.saveMemoryEpisode({
        id: 'ep_test',
        sessionId: 's1',
        title: 'Phiên test',
        summary: 'Tóm tắt test',
        topics: ['dự án'],
        createdAt: now,
        updatedAt: now,
      });
    if (window.saveKgEntity)
      await window.saveKgEntity({
        id: 'e1',
        name: 'Huân',
        type: 'person',
        aliases: ['Anh Huân'],
        createdAt: now,
        updatedAt: now,
        sourceRefs: ['ep_test'],
      });
    if (window.saveKgEntity)
      await window.saveKgEntity({
        id: 'e2',
        name: 'Jarvis',
        type: 'project',
        aliases: [],
        createdAt: now,
        updatedAt: now,
        sourceRefs: ['ep_test'],
      });
    if (window.saveKgEdge)
      await window.saveKgEdge({
        id: 'ed1',
        from: 'e1',
        to: 'e2',
        relation: 'đang xây dựng',
        fact: 'Huân đang xây dựng Jarvis',
        confidence: 0.9,
        sourceRef: 'ep_test',
        createdAt: now,
      });
    if (window.JarvisRAG && typeof window.JarvisRAG.renderMemoryTiers === 'function')
      await window.JarvisRAG.renderMemoryTiers();
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'screenshots/memory-tiers-390.png', fullPage: false });
});
