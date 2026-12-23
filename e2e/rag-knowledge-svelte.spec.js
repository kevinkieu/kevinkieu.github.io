import { test, expect } from '@playwright/test';

test('RAG Knowledge modal Svelte shell preserves tabs and mobile panes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openKnowledgeModal);

  await page.evaluate(() => window.openKnowledgeModal('docs'));
  await expect(page.locator('#knowledge-modal')).toBeVisible();
  await expect(
    page.locator('#knowledge-modal-svelte-root[data-svelte-rag-knowledge-modal="1"]')
  ).toBeVisible();
  await expect(page.locator('#rag-tab-docs')).toHaveClass(/active/);
  await expect(page.locator('#rag-pane-docs')).toBeVisible();
  await expect(page.locator('#rag-pane-memory')).toBeHidden();

  await page.locator('#rag-tab-tiers').click();
  await expect(page.locator('#rag-pane-tiers')).toBeVisible();
  await expect(page.locator('#rag-tab-tiers')).toHaveClass(/active/);

  const width = await page
    .locator('#knowledge-modal')
    .evaluate(el => el.getBoundingClientRect().width);
  expect(width).toBeLessThanOrEqual(390);
  expect(errors).toEqual([]);
});
