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

async function assertNativeMobileDialog(page, selector) {
  const dialog = page.locator(selector);
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveJSProperty('open', true);
  expect(await dialog.evaluate(el => el.tagName)).toBe('DIALOG');
  expect(await dialog.evaluate(el => el.matches(':modal'))).toBe(true);
  await expect
    .poll(async () => {
      const box = await dialog.boundingBox();
      return box && Math.abs(box.y) <= 1 && Math.abs(box.height - MOBILE.height) <= 2;
    })
    .toBe(true);
  const box = await dialog.boundingBox();
  expect(box).not.toBeNull();
  expect(Math.abs(box.x)).toBeLessThanOrEqual(1);
  expect(Math.abs(box.y)).toBeLessThanOrEqual(1);
  expect(Math.abs(box.width - MOBILE.width)).toBeLessThanOrEqual(1);
  expect(Math.abs(box.height - MOBILE.height)).toBeLessThanOrEqual(2);
}

async function closeByBackdrop(page, selector) {
  const dialog = page.locator(selector);
  const originalStyle = await dialog.getAttribute('style');
  await dialog.evaluate(el => {
    el.style.setProperty('inset', '0', 'important');
    el.style.setProperty('width', '300px', 'important');
    el.style.setProperty('height', '500px', 'important');
    el.style.setProperty('max-width', 'none', 'important');
    el.style.setProperty('max-height', 'none', 'important');
    el.style.setProperty('margin', 'auto', 'important');
  });
  const box = await dialog.boundingBox();
  expect(box).not.toBeNull();
  expect(box.width).toBeLessThan(MOBILE.width);
  expect(box.height).toBeLessThan(MOBILE.height);
  await dialog.evaluate(el => {
    el.dataset.e2eBackdropReceived = 'false';
    el.addEventListener(
      'click',
      event => {
        if (event.target === el) el.dataset.e2eBackdropReceived = 'true';
      },
      { once: true }
    );
  });
  await page.mouse.click(4, 4);
  await expect(dialog).toBeHidden();
  expect(await dialog.getAttribute('data-e2e-backdrop-received')).toBe('true');
  await dialog.evaluate((el, style) => {
    if (style === null) el.removeAttribute('style');
    else el.setAttribute('style', style);
    delete el.dataset.e2eBackdropReceived;
  }, originalStyle);
}

test('Wave B: Search, File Library, Prompt Library native dialog stack stays responsive on mobile', async ({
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
      window.openSearchModalWithQuery &&
      window.openFileLibraryModal &&
      window.openPromptLibraryModal
  );

  // 1. #search-modal
  await page.evaluate(() => window.openSearchModalWithQuery(''));
  await expect(page.locator('#search-modal')).toBeVisible();
  await assertNativeMobileDialog(page, '#search-modal');
  await assertResponsive(page, 'search-modal', 1);
  await attachScreenshot(page, testInfo, 'mobile-search-open');

  await page.locator('#search-modal').locator('>.modal-header .close-btn').click();
  await expect(page.locator('#search-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-search-closed-x');

  await page.evaluate(() => window.openSearchModalWithQuery(''));
  await closeByBackdrop(page, '#search-modal');
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-search-closed-backdrop');

  await page.evaluate(() => window.openSearchModalWithQuery(''));
  await page.keyboard.press('Escape');
  await expect(page.locator('#search-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-search-closed-escape');

  // 2. #file-library-modal
  await page.evaluate(() => window.openFileLibraryModal());
  await expect(page.locator('#file-library-modal')).toBeVisible();
  await assertNativeMobileDialog(page, '#file-library-modal');
  await assertResponsive(page, 'file-library-modal', 1);
  await attachScreenshot(page, testInfo, 'mobile-filelib-open');

  await page.locator('#file-library-modal').locator('>.modal-header .close-btn').click();
  await expect(page.locator('#file-library-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-filelib-closed-x');

  await page.evaluate(() => window.openFileLibraryModal());
  await closeByBackdrop(page, '#file-library-modal');
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-filelib-closed-backdrop');

  await page.evaluate(() => window.openFileLibraryModal());
  await page.keyboard.press('Escape');
  await expect(page.locator('#file-library-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-filelib-closed-escape');

  // 3. #prompt-library-modal
  await page.evaluate(() => window.openPromptLibraryModal());
  await expect(page.locator('#prompt-library-modal')).toBeVisible();
  await assertNativeMobileDialog(page, '#prompt-library-modal');
  await assertResponsive(page, 'prompt-library-modal', 1);
  await attachScreenshot(page, testInfo, 'mobile-promptlib-open');

  await page.locator('#prompt-library-modal').locator('>.modal-header .close-btn').click();
  await expect(page.locator('#prompt-library-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-promptlib-closed-x');

  await page.evaluate(() => window.openPromptLibraryModal());
  await closeByBackdrop(page, '#prompt-library-modal');
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-promptlib-closed-backdrop');

  await page.evaluate(() => window.openPromptLibraryModal());
  await page.keyboard.press('Escape');
  await expect(page.locator('#prompt-library-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-promptlib-closed-escape');

  expect(errors).toEqual([]);
});
