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

test('Wave B: Knowledge/RAG + Cloud sync native dialog stack stays responsive on mobile', async ({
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
      window.openKnowledgeModal &&
      window.openCloudSyncModal &&
      window.showRetrievedRagDetails
  );

  // Knowledge modal
  await page.evaluate(() => window.openKnowledgeModal());
  await expect(page.locator('#knowledge-modal')).toBeVisible();
  await assertNativeMobileDialog(page, '#knowledge-modal');
  await assertResponsive(page, 'knowledge-modal', 1);
  await attachScreenshot(page, testInfo, 'mobile-knowledge-open');

  await page.locator('#knowledge-modal .close-btn').click();
  await expect(page.locator('#knowledge-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-knowledge-closed-x');

  await page.evaluate(() => window.openKnowledgeModal());
  await closeByBackdrop(page, '#knowledge-modal');
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-knowledge-closed-backdrop');

  await page.evaluate(() => window.openKnowledgeModal());
  await page.keyboard.press('Escape');
  await expect(page.locator('#knowledge-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-knowledge-closed-escape');

  // RAG details modal
  await page.evaluate(() =>
    window.showRetrievedRagDetails(
      encodeURIComponent(
        JSON.stringify([{ title: 'RAG item', text: 'hello', similarity: 0.88, type: 'memory' }])
      )
    )
  );
  await expect(page.locator('#rag-details-modal')).toBeVisible();
  await assertNativeMobileDialog(page, '#rag-details-modal');
  await assertResponsive(page, 'rag-details-modal', 1);
  await attachScreenshot(page, testInfo, 'mobile-rag-details-open');

  await page.locator('#rag-details-modal .close-btn').click();
  await expect(page.locator('#rag-details-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-rag-details-closed-x');

  await page.evaluate(() =>
    window.showRetrievedRagDetails(
      encodeURIComponent(
        JSON.stringify([{ title: 'RAG item', text: 'hello', similarity: 0.88, type: 'memory' }])
      )
    )
  );
  await closeByBackdrop(page, '#rag-details-modal');
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-rag-details-closed-backdrop');

  await page.evaluate(() =>
    window.showRetrievedRagDetails(
      encodeURIComponent(
        JSON.stringify([{ title: 'RAG item', text: 'hello', similarity: 0.88, type: 'memory' }])
      )
    )
  );
  await page.keyboard.press('Escape');
  await expect(page.locator('#rag-details-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-rag-details-closed-escape');

  // Cloud sync modal
  await page.evaluate(() => window.openCloudSyncModal());
  await expect(page.locator('#cloud-sync-modal')).toBeVisible();
  await assertNativeMobileDialog(page, '#cloud-sync-modal');
  await assertResponsive(page, 'cloud-sync-modal', 1);
  await attachScreenshot(page, testInfo, 'mobile-cloud-sync-open');

  await page.locator('#cloud-sync-modal .close-btn').click();
  await expect(page.locator('#cloud-sync-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-cloud-sync-closed-x');

  await page.evaluate(() => window.openCloudSyncModal());
  await closeByBackdrop(page, '#cloud-sync-modal');
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-cloud-sync-closed-backdrop');

  await page.evaluate(() => window.openCloudSyncModal());
  await page.keyboard.press('Escape');
  await expect(page.locator('#cloud-sync-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-cloud-sync-closed-escape');

  expect(errors).toEqual([]);
});
