import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('Svelte Settings Chat & Live keeps legacy controls and mobile navigation intact', async ({
  page,
}) => {
  const errors = [];
  test.setTimeout(90000);
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openSettingsModal);
  await page.evaluate(() => window.openSettingsModal());
  await expect(page.locator('#settings-modal')).toBeVisible();
  await page
    .locator('#settings-category-list .settings-category-item[data-category="chat-live"]')
    .click();

  const category = page.locator('#settings-category-chat-live');
  await expect(category).toBeVisible();
  await expect(category).toHaveAttribute('data-svelte-settings-chat-live', '1');
  await expect(category.locator('fieldset.collapsible-section')).toHaveCount(3);
  await expect(category.locator('#live-temperature')).toBeVisible();
  await expect(category.locator('#system-instruction-input')).toBeVisible();
  await expect(category.locator('#global-context-input')).toBeVisible();
  await expect(category.locator('#compact-message-threshold')).toHaveValue('16');

  await page.evaluate(() => {
    const set = (selector, value) => {
      const el = document.querySelector(selector);
      el.value = value;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    set('#live-temperature', '1.2');
    const search = document.querySelector('#live-toggle-search');
    search.checked = false;
    search.dispatchEvent(new Event('change', { bubbles: true }));
    set('#compact-message-threshold', '24');
  });
  await expect(category.locator('#live-temperature')).toHaveValue('1.2');
  await expect(category.locator('#live-toggle-search')).not.toBeChecked();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await page.evaluate(() =>
    document.querySelector('#settings-category-chat-live .settings-back-btn')?.click()
  );
  await expect(page.locator('#settings-category-list')).toBeVisible();
  await page.evaluate(() => document.querySelector('#settings-modal .close-btn')?.click());
  await expect(page.locator('#settings-modal')).toBeHidden();
  expect(errors).toEqual([]);
});
