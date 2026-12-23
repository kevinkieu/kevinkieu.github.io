import { test, expect } from '@playwright/test';

const sizes = [
  { name: 'mobile', viewport: { width: 390, height: 844 } },
  { name: 'desktop', viewport: { width: 1440, height: 1000 } },
];

for (const { name, viewport } of sizes) {
  test(`Medication Svelte preserves dialog geometry and sibling form on ${name}`, async ({
    page,
  }) => {
    const errors = [];
    await page.setViewportSize(viewport);
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await page.waitForFunction(() => window.__jarvisIslandReady && window.ensureModule);
    await page.evaluate(() => window.ensureModule('medication'));
    await page.waitForFunction(() => window.mountJarvisMedicationModal);
    await page.evaluate(() => window.openMedicationModal());

    const modal = page.locator('#max-medication-modal');
    await expect(modal).toBeVisible();
    await expect(
      page.locator('#medication-svelte-root[data-svelte-medication-modal="1"]')
    ).toBeVisible();
    await expect(page.locator('#max-mascot-speech')).toBeVisible();
    const rootGeometry = await page.locator('.max-med-container').evaluate(root => {
      const box = root.getBoundingClientRect();
      return {
        height: box.height,
        clientHeight: root.clientHeight,
        scrollHeight: root.scrollHeight,
        contentBottom: root.querySelector('.max-tab-content.active').getBoundingClientRect().bottom,
      };
    });
    expect(rootGeometry.height).toBeGreaterThan(0);
    expect(rootGeometry.scrollHeight).toBeLessThanOrEqual(rootGeometry.clientHeight + 1);
    expect(rootGeometry.contentBottom).toBeLessThanOrEqual(viewport.height + 1);
    const containerGeometry = await page.locator('.max-med-container').evaluate(el => {
      const box = el.getBoundingClientRect();
      return {
        left: box.left,
        right: box.right,
        width: box.width,
        centerX: box.left + box.width / 2,
      };
    });
    expect(containerGeometry.width).toBeLessThanOrEqual(viewport.width);
    expect(containerGeometry.left).toBeGreaterThanOrEqual(0);
    expect(containerGeometry.right).toBeLessThanOrEqual(viewport.width + 1);
    expect(Math.abs(containerGeometry.centerX - viewport.width / 2)).toBeLessThanOrEqual(2);

    await page.evaluate(() => window.openMaxFormModal());
    await expect(page.locator('#max-form-modal')).toBeVisible();
    await expect(page.locator('#max-input-name')).toBeVisible();
    const formGeometry = await page.locator('#max-form-modal .max-form-box').evaluate(el => {
      const box = el.getBoundingClientRect();
      return {
        left: box.left,
        right: box.right,
        top: box.top,
        bottom: box.bottom,
        width: box.width,
        centerX: box.left + box.width / 2,
        bodyClientHeight: el.querySelector('.max-form-body').clientHeight,
        bodyScrollHeight: el.querySelector('.max-form-body').scrollHeight,
      };
    });
    expect(formGeometry.width).toBeLessThanOrEqual(viewport.width);
    expect(formGeometry.left).toBeGreaterThanOrEqual(0);
    expect(formGeometry.right).toBeLessThanOrEqual(viewport.width + 1);
    expect(formGeometry.top).toBeGreaterThanOrEqual(-1);
    expect(formGeometry.bottom).toBeLessThanOrEqual(viewport.height + 1);
    expect(Math.abs(formGeometry.centerX - viewport.width / 2)).toBeLessThanOrEqual(2);
    expect(formGeometry.bodyClientHeight).toBeGreaterThan(0);
    expect(formGeometry.bodyScrollHeight).toBeGreaterThanOrEqual(formGeometry.bodyClientHeight);
    await page.keyboard.press('Escape');
    await expect(page.locator('#max-form-modal')).toBeHidden();
    await expect(modal).toBeVisible();
    await page.locator('#btn-close-max-med').click();
    await expect(modal).toBeHidden();

    // The form dialog stays a sibling of the main dialog and opens standalone.
    await page.evaluate(() => window.openMaxFormModal());
    await expect(page.locator('#max-form-modal')).toBeVisible();
    await expect(page.locator('#max-input-name')).toBeVisible();
    await page.locator('#btn-close-max-form').click();
    await expect(page.locator('#max-form-modal')).toBeHidden();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}
