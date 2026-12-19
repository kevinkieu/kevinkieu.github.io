import { test, expect } from '@playwright/test';

const MOBILE = { width: 390, height: 844 };

async function attachScreenshot(page, testInfo, name) {
  const path = testInfo.outputPath(`${name}.png`);
  await page.screenshot({ path, fullPage: false });
  await testInfo.attach(name, { path, contentType: 'image/png' });
}

async function assertResponsive(page, topDialogId = null, nativeModalCount = 0) {
  const state = await page.evaluate(() => ({
    width: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    topDialog: window.__jarvisTopModalDialog?.()?.id || null,
    modalCount: document.querySelectorAll('dialog:modal').length,
  }));
  expect(state.width).toBe(MOBILE.width);
  expect(state.documentWidth).toBeLessThanOrEqual(MOBILE.width);
  expect(state.topDialog).toBe(topDialogId);
  expect(state.modalCount).toBe(nativeModalCount);
  await expect(page.locator('#chat-view-root')).toBeVisible();
}

async function assertNativeDialogOpen(page, selector) {
  const dialog = page.locator(selector);
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveJSProperty('open', true);
  expect(await dialog.evaluate(el => el.tagName)).toBe('DIALOG');
  expect(await dialog.evaluate(el => el.matches(':modal'))).toBe(true);
  const box = await dialog.boundingBox();
  expect(box).not.toBeNull();
  expect(box.width).toBeGreaterThan(50);
  expect(box.height).toBeGreaterThan(50);
}

test('Wave B: Command Palette, Daily Briefing, Key Quota native dialog stack stays responsive on mobile', async ({
  page,
}, testInfo) => {
  const errors = [];
  page.setDefaultTimeout(10000);
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize(MOBILE);
  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.openCommandPalette &&
      window.openDailyBriefing &&
      window.openKeyQuotaModal
  );

  // 1. #command-palette-modal
  await page.evaluate(() => window.openCommandPalette());
  await assertNativeDialogOpen(page, '#command-palette-modal');
  await assertResponsive(page, 'command-palette-modal', 1);
  await attachScreenshot(page, testInfo, 'mobile-commandpalette-open');

  // Close via × button
  await page.locator('#command-palette-modal>.cmd-header .close-btn').click();
  await expect(page.locator('#command-palette-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-commandpalette-closed-x');

  // Close via ESC
  await page.evaluate(() => window.openCommandPalette());
  await page.keyboard.press('Escape');
  await expect(page.locator('#command-palette-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-commandpalette-closed-escape');

  // 2. #daily-briefing-modal
  await page.evaluate(() => window.openDailyBriefing());
  await assertNativeDialogOpen(page, '#daily-briefing-modal');
  await assertResponsive(page, 'daily-briefing-modal', 1);
  await attachScreenshot(page, testInfo, 'mobile-briefing-open');

  // Close via × button
  await page.locator('#daily-briefing-modal>.modal-header .close-btn').click();
  await expect(page.locator('#daily-briefing-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-briefing-closed-x');

  // Close via ESC
  await page.evaluate(() => window.openDailyBriefing());
  await page.keyboard.press('Escape');
  await expect(page.locator('#daily-briefing-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-briefing-closed-escape');

  // 3. #key-quota-modal
  await page.evaluate(() => window.openKeyQuotaModal());
  await assertNativeDialogOpen(page, '#key-quota-modal');
  await assertResponsive(page, 'key-quota-modal', 1);
  await attachScreenshot(page, testInfo, 'mobile-keyquota-open');

  // Close via × button
  await page.locator('#key-quota-modal>.modal-header .close-btn').click();
  await expect(page.locator('#key-quota-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-keyquota-closed-x');

  // Close via ESC
  await page.evaluate(() => window.openKeyQuotaModal());
  await page.keyboard.press('Escape');
  await expect(page.locator('#key-quota-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-keyquota-closed-escape');

  expect(errors).toEqual([]);
});
