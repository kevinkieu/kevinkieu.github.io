import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('Svelte Settings Bộ nhớ & Dữ liệu preserves storage, SQLite and export wiring', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openSettingsModal);
  await page.evaluate(() => window.openSettingsModal());
  await expect(page.locator('#settings-modal')).toBeVisible();

  await page
    .locator('#settings-category-list .settings-category-item[data-category="bo-nho-du-lieu"]')
    .click();
  const pageEl = page.locator('#settings-category-bo-nho-du-lieu');
  await expect(pageEl).toBeVisible();
  await expect(pageEl).toHaveAttribute('data-svelte-settings-memory-data', '1');
  await expect(pageEl.locator('.settings-category-page-header .settings-back-btn')).toBeVisible();
  await expect(pageEl.locator('#storage-used-txt')).toBeVisible();
  await expect(pageEl.locator('#btn-migrate-sqlite')).toBeVisible();
  await expect(pageEl.locator('#import-all-input')).toHaveAttribute('accept', '.json');

  const legends = pageEl.locator('fieldset.collapsible-section legend');
  await expect(legends).toHaveCount(3);
  await legends.nth(1).click();
  await expect(legends.nth(1)).toHaveAttribute('aria-expanded', 'true');
  await pageEl.locator('#toggle-use-sqlite').check();
  expect(await page.evaluate(() => localStorage.getItem('jarvis_use_sqlite'))).toBe('true');
  await pageEl.locator('#toggle-use-sqlite').uncheck();
  expect(await page.evaluate(() => localStorage.getItem('jarvis_use_sqlite'))).toBe('false');

  await page.locator('#settings-modal .settings-back-btn:visible').click();
  await expect(page.locator('#settings-category-list')).toBeVisible();
  await page.locator('#settings-search-input').fill('SQLite / OPFS');
  await expect(pageEl).toBeVisible();
  await page.locator('#settings-search-input').fill('');
  await expect(page.locator('#settings-category-list')).toBeVisible();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
  await page.locator('#settings-modal .close-btn').click();
  await expect(page.locator('#settings-modal')).toBeHidden();
  expect(errors).toEqual([]);
});
