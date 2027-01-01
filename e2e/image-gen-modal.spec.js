import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 } });

test('image-gen modal: 3 ratio chips + 2K toggle + caption fits 390px without overflow', async ({
  page,
}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.waitForFunction(() => window.__jarvisIslandReady);
  await page.evaluate(() => window.openImageGen());

  const modal = page.locator('#image-gen-modal');
  await expect(modal).toBeVisible();
  await expect(modal.locator('#image-gen-aspects [data-ratio]')).toHaveCount(3);
  await expect(modal.locator('#image-gen-2k')).toBeVisible();
  await expect(modal.locator('#image-gen-size-caption')).toHaveText('1024 × 1024 px');

  await modal.locator('#image-gen-aspects [data-ratio="9:16"]').click();
  await expect(modal.locator('#image-gen-size-caption')).toHaveText('576 × 1024 px');
  await modal.locator('#image-gen-2k').click();
  await expect(modal.locator('#image-gen-2k')).toHaveAttribute('aria-checked', 'true');
  await expect(modal.locator('#image-gen-size-caption')).toHaveText('1536 × 2720 px');

  const modalText = await modal.innerText();
  expect(modalText).not.toMatch(/\p{Extended_Pictographic}/u);

  const geo = await page.evaluate(() => {
    const overlay = document.getElementById('image-gen-modal');
    const dialog = overlay.querySelector('.image-gen-dialog');
    const body = overlay.querySelector('.image-gen-body');
    const rect = el => {
      const r = el.getBoundingClientRect();
      return {
        left: r.left,
        right: r.right,
        top: r.top,
        bottom: r.bottom,
        width: r.width,
        height: r.height,
      };
    };
    const chips = [...overlay.querySelectorAll('#image-gen-aspects [data-ratio]')].map(rect);
    const toggle = rect(document.getElementById('image-gen-2k'));
    const caption = document.getElementById('image-gen-size-caption');
    return {
      docOverflow: document.documentElement.scrollWidth - window.innerWidth,
      dialog: rect(dialog),
      dialogScroll: dialog.scrollWidth - dialog.clientWidth,
      bodyScroll: body.scrollWidth - body.clientWidth,
      chips,
      toggle,
      caption: rect(caption),
      captionScroll: caption.scrollWidth - caption.clientWidth,
    };
  });

  expect(geo.docOverflow).toBeLessThanOrEqual(1);
  expect(geo.dialog.left).toBeGreaterThanOrEqual(0);
  expect(geo.dialog.right).toBeLessThanOrEqual(390);
  expect(geo.dialog.top).toBeGreaterThanOrEqual(0);
  expect(geo.dialog.bottom).toBeLessThanOrEqual(844);
  expect(geo.dialogScroll).toBeLessThanOrEqual(1);
  expect(geo.bodyScroll).toBeLessThanOrEqual(1);
  expect(geo.captionScroll).toBeLessThanOrEqual(1);

  for (const chip of geo.chips) {
    expect(chip.left).toBeGreaterThanOrEqual(geo.dialog.left);
    expect(chip.right).toBeLessThanOrEqual(geo.toggle.left - 1);
    expect(chip.top).toBeGreaterThanOrEqual(geo.dialog.top);
  }
  for (let i = 1; i < geo.chips.length; i++) {
    expect(geo.chips[i].left).toBeGreaterThanOrEqual(geo.chips[i - 1].right);
  }
  expect(geo.toggle.right).toBeLessThanOrEqual(geo.dialog.right);
  expect(geo.caption.top).toBeGreaterThanOrEqual(geo.chips[0].bottom);

  await page.screenshot({ path: 'test-results/image-gen-modal-390.png' });
  expect(errors).toEqual([]);
});
