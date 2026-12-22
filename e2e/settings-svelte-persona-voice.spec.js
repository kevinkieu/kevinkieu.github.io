import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('Svelte Settings Nhân vật và Giọng preserves persona and nested dialog wiring on mobile', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady && window.openSettingsModal);
  await page.evaluate(() => window.openSettingsModal());
  await page
    .locator('#settings-category-list .settings-category-item[data-category="nhan-vat-giong"]')
    .click();

  const personaPage = page.locator('#settings-category-nhan-vat-giong');
  await expect(personaPage).toBeVisible();
  await expect(personaPage).toHaveAttribute('data-svelte-settings-persona-voice', '1');
  await expect(personaPage.locator('#persona-identity-input')).toBeVisible();
  await expect(personaPage.locator('#btn-open-personas')).toBeVisible();
  await expect(personaPage.locator('#tts-voice-chat')).toBeVisible();

  const accordions = personaPage.locator('fieldset.collapsible-section > legend');
  await expect(accordions).toHaveCount(3);
  await accordions.nth(1).click();
  await expect(accordions.nth(1)).toHaveAttribute('aria-expanded', 'true');

  await personaPage.locator('#btn-open-personas').click();
  await expect(page.locator('#personas-modal')).toBeVisible();
  await page.locator('#personas-modal .close-btn').click();
  await expect(page.locator('#personas-modal')).toBeHidden();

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
