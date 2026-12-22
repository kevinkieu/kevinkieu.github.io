import { test, expect } from '@playwright/test';

// Wave C strangler slice 1: Svelte Settings category list + navigation on mobile.
test.use({ viewport: { width: 390, height: 844 } });

const CATEGORIES = [
  'giao-dien',
  'nhan-vat-giong',
  'model-api-key',
  'chat-live',
  'cong-cu',
  'bo-nho-du-lieu',
  'he-thong',
];

test('Svelte Settings category list opens, navigates and returns on mobile', async ({ page }) => {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openSettingsModal);
  await page.evaluate(() => window.openSettingsModal());
  await expect(page.locator('#settings-modal')).toBeVisible();

  // Svelte island owns the category list only; vanilla sub-pages stay intact.
  const list = page.locator('#settings-category-list');
  await expect(list).toHaveAttribute('data-svelte-settings-nav', '1');
  const items = list.locator('.settings-category-item');
  await expect(items).toHaveCount(CATEGORIES.length);
  expect(await items.evaluateAll(els => els.map(el => el.dataset.category))).toEqual(CATEGORIES);

  for (const id of ['giao-dien', 'nhan-vat-giong', 'he-thong']) {
    await list.locator(`.settings-category-item[data-category="${id}"]`).click();
    await expect(page.locator(`#settings-category-${id}`)).toBeVisible();
    await expect(list).toBeHidden();
    await page.locator('#settings-modal .settings-back-btn:visible').click();
    await expect(list).toBeVisible();
  }

  // Bridge event (window jarvis:settings-nav) navigates without a click.
  await page.evaluate(() => {
    window.dispatchEvent(
      new CustomEvent('jarvis:settings-nav', { detail: { action: 'open', category: 'cong-cu' } })
    );
  });
  await expect(page.locator('#settings-category-cong-cu')).toBeVisible();
  await page.evaluate(() => {
    window.dispatchEvent(new CustomEvent('jarvis:settings-nav', { detail: { action: 'list' } }));
  });
  await expect(list).toBeVisible();

  // Search jump still opens the matching category page.
  await page.locator('#settings-search-input').fill('Hiển thị tin nhắn');
  await expect(page.locator('#settings-category-giao-dien')).toBeVisible();
  await page.locator('#settings-search-input').fill('');
  await expect(list).toBeVisible();

  // Dialog still closes normally.
  await page.locator('#settings-modal .close-btn').click();
  await expect(page.locator('#settings-modal')).toBeHidden();
  expect(errors).toEqual([]);
});
