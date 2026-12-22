import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('Svelte Settings Hệ thống preserves diagnostics and maintenance wiring on mobile', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openSettingsModal);
  await page.evaluate(() => window.openSettingsModal());
  await page
    .locator('#settings-category-list .settings-category-item[data-category="he-thong"]')
    .click();

  const systemPage = page.locator('#settings-category-he-thong');
  await expect(systemPage).toBeVisible();
  await expect(systemPage).toHaveAttribute('data-svelte-settings-system', '1');
  await expect(systemPage.locator('#stall-timeout-input')).toBeVisible();
  await expect(systemPage.locator('#btn-restore-session-backup')).toBeVisible();
  await expect(systemPage.locator('#observability-dashboard')).toBeVisible();
  await expect(systemPage.locator('#diag-app-version')).toContainText('Phiên bản:');

  const accordionButtons = systemPage.locator('fieldset.collapsible-section > legend');
  await expect(accordionButtons).toHaveCount(3);
  await accordionButtons.nth(2).click();
  await expect(accordionButtons.nth(2)).toHaveAttribute('aria-expanded', 'true');
  await systemPage.locator('#btn-diag-refresh').click();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
  await page.locator('#settings-modal .settings-back-btn:visible').click();
  await expect(page.locator('#settings-category-list')).toBeVisible();
  await page.locator('#settings-modal .close-btn').click();
  await expect(page.locator('#settings-modal')).toBeHidden();
  expect(errors).toEqual([]);
});
