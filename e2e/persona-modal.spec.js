import { test, expect } from '@playwright/test';

const MOBILE = { width: 390, height: 844 };

async function attachScreenshot(page, testInfo, name) {
  const path = testInfo.outputPath(`${name}.png`);
  await page.screenshot({ path, fullPage: false });
  await testInfo.attach(name, { path, contentType: 'image/png' });
}

async function assertResponsive(
  page,
  topDialogId = null,
  nativeModalCount = { 'settings-modal': 1, 'personas-modal': 2, 'persona-edit-modal': 3 }[
    topDialogId
  ] ?? 0
) {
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

async function openSettings(page) {
  await page.evaluate(() => window.openSettingsModal());
  await expect(page.locator('#settings-modal')).toBeVisible();
}

async function openPersonaManager(page) {
  const category = page.locator('#settings-modal [data-category="nhan-vat-giong"]');
  if (!(await category.isVisible())) {
    await page.locator('#settings-modal .settings-back-btn:visible').click();
  }
  await category.click();
  const personaSection = page.locator('#settings-modal fieldset:has(#btn-open-personas) > legend');
  if ((await personaSection.getAttribute('aria-expanded')) !== 'true') {
    await personaSection.click();
    await expect(personaSection).toHaveAttribute('aria-expanded', 'true');
  }
  await page.locator('#settings-modal #btn-open-personas').click();
  await expect(page.locator('#personas-modal')).toBeVisible();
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

test('Wave B: Settings + Persona native dialog stack stays responsive on mobile', async ({
  page,
}, testInfo) => {
  const errors = [];
  page.setDefaultTimeout(10000);
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize(MOBILE);
  await page.goto('/');
  await page.waitForFunction(
    () => window.__jarvisIslandReady && window.openSettingsModal && window.JarvisPersonaStore
  );
  const personaId = await page.evaluate(
    () => window.JarvisPersonaStore.createPersona({ name: 'Wave B E2E persona' }).id
  );

  // Settings opens in the native top layer and keeps the existing phone full-screen layout.
  await openSettings(page);
  await assertNativeMobileDialog(page, '#settings-modal');
  await assertResponsive(page, 'settings-modal');
  await attachScreenshot(page, testInfo, 'mobile-settings-open');

  // Settings × is document-delegated and must close this dialog only.
  await page.locator('#settings-modal .close-btn').click();
  await expect(page.locator('#settings-modal')).toBeHidden();
  await assertResponsive(page);
  await attachScreenshot(page, testInfo, 'mobile-settings-closed-x');

  await openSettings(page);
  await openPersonaManager(page);
  await assertNativeMobileDialog(page, '#personas-modal');
  await assertResponsive(page, 'personas-modal');
  await page.evaluate(() => document.querySelector('#settings-modal .close-btn').click());
  await assertResponsive(page, 'personas-modal');
  await attachScreenshot(page, testInfo, 'mobile-personas-open');

  // Persona list × restores Settings instead of hiding the parent.
  await page.locator('#personas-modal .close-btn').click();
  await expect(page.locator('#personas-modal')).toBeHidden();
  await assertResponsive(page, 'settings-modal');
  await attachScreenshot(page, testInfo, 'mobile-personas-closed-x');

  await openPersonaManager(page);
  await closeByBackdrop(page, '#personas-modal');
  await assertResponsive(page, 'settings-modal');
  await attachScreenshot(page, testInfo, 'mobile-personas-closed-backdrop');

  await openPersonaManager(page);
  const editButton = page.locator(`#persona-list-container .persona-edit[data-id="${personaId}"]`);
  await editButton.click();
  await assertNativeMobileDialog(page, '#persona-edit-modal');
  await assertResponsive(page, 'persona-edit-modal');
  await page.evaluate(() => document.querySelector('#personas-modal .close-btn').click());
  await assertResponsive(page, 'persona-edit-modal');
  await page.evaluate(() => document.querySelector('#settings-modal .close-btn').click());
  await assertResponsive(page, 'persona-edit-modal');
  await attachScreenshot(page, testInfo, 'mobile-persona-edit-open');

  // Edit × closes just the top dialog and returns focus to the selected persona row.
  await page.locator('#persona-edit-modal .close-btn').click();
  await expect(page.locator('#persona-edit-modal')).toBeHidden();
  await assertResponsive(page, 'personas-modal');
  expect(
    await page.evaluate(
      id => document.activeElement?.matches(`.persona-edit[data-id="${id}"]`) || false,
      personaId
    )
  ).toBe(true);
  await attachScreenshot(page, testInfo, 'mobile-persona-edit-closed-x');

  await editButton.click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#persona-edit-modal')).toBeHidden();
  await assertResponsive(page, 'personas-modal');
  await attachScreenshot(page, testInfo, 'mobile-persona-edit-closed-escape');

  await editButton.click();
  await closeByBackdrop(page, '#persona-edit-modal');
  await assertResponsive(page, 'personas-modal');
  await attachScreenshot(page, testInfo, 'mobile-persona-edit-closed-backdrop');

  // ESC from the list resumes Settings; ESC from Settings returns to the app.
  await page.keyboard.press('Escape');
  await expect(page.locator('#personas-modal')).toBeHidden();
  await assertResponsive(page, 'settings-modal');
  await attachScreenshot(page, testInfo, 'mobile-personas-closed-escape');

  await page.keyboard.press('Escape');
  await expect(page.locator('#settings-modal')).toBeHidden();
  await assertResponsive(page);
  await attachScreenshot(page, testInfo, 'mobile-settings-closed-escape');

  // Settings backdrop also closes only Settings; reopen once and exercise its × again.
  await openSettings(page);
  await closeByBackdrop(page, '#settings-modal');
  await assertResponsive(page);
  await attachScreenshot(page, testInfo, 'mobile-settings-closed-backdrop');
  await openSettings(page);
  await page.locator('#settings-modal .close-btn').click();
  await assertResponsive(page);

  expect(errors).toEqual([]);
});

test('Wave B fallback: nested dialogs remain closable when showModal is unavailable', async ({
  page,
}, testInfo) => {
  await page.setViewportSize(MOBILE);
  await page.goto('/');
  await page.waitForFunction(
    () => window.__jarvisIslandReady && window.openSettingsModal && window.JarvisPersonaStore
  );
  const personaId = await page.evaluate(
    () => window.JarvisPersonaStore.createPersona({ name: 'Wave B fallback E2E persona' }).id
  );
  await page.evaluate(() => {
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
      configurable: true,
      value: undefined,
    });
  });

  await openSettings(page);
  expect(
    await page.locator('#settings-modal').evaluate(el => el.dataset.jarvisDialogFallback)
  ).toBe('true');
  await openPersonaManager(page);
  expect(
    await page.locator('#personas-modal').evaluate(el => el.dataset.jarvisDialogFallback)
  ).toBe('true');
  const editButton = page.locator(`#persona-list-container .persona-edit[data-id="${personaId}"]`);
  await editButton.click();
  expect(
    await page.locator('#persona-edit-modal').evaluate(el => el.dataset.jarvisDialogFallback)
  ).toBe('true');
  await page.evaluate(() => document.querySelector('#personas-modal .close-btn').click());
  await assertResponsive(page, 'persona-edit-modal', 0);
  await page.evaluate(() => document.querySelector('#settings-modal .close-btn').click());
  await assertResponsive(page, 'persona-edit-modal', 0);
  await page.keyboard.press('Escape');
  await expect(page.locator('#persona-edit-modal')).toBeHidden();
  await assertResponsive(page, 'personas-modal', 0);
  await attachScreenshot(page, testInfo, 'mobile-fallback-edit-closed-escape');

  await page.locator('#personas-modal .close-btn').click();
  await expect(page.locator('#personas-modal')).toBeHidden();
  await assertResponsive(page, 'settings-modal', 0);
  await page.locator('#settings-modal .close-btn').click();
  await expect(page.locator('#settings-modal')).toBeHidden();
  await assertResponsive(page, null, 0);
  await attachScreenshot(page, testInfo, 'mobile-fallback-stack-closed');
});
