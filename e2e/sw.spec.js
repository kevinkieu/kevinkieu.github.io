// Regression test: header buttons must open their lazy-loaded modals
// even with the service worker enabled (SW v111+ không được làm hỏng fetch).
//
// Một số nút ít dùng đã được gom vào menu "…" (#header-more-panel) từ bản
// v1.1.169. Test mở menu đó trước khi bấm, đúng như người dùng thật.
//
// Dùng selector modal CHÍNH XÁC (#id) thay vì [id*=…] để không "pass nhầm" khi
// selector khớp chính nút header.
import { test, expect } from '@playwright/test';

const cases = [
  ['btn-cloud-sync-header', { modal: '#cloud-sync-modal' }],
  ['btn-open-live-translate', { modal: '#live-translate-modal' }],
  // Trong trình duyệt chưa có Google key, Live cố ý KHÔNG mở modal mà báo rõ
  // "chỉ chạy trong app Android" / thiếu key → đây là hành vi đúng cần kiểm.
  ['btn-live-call-open', { toast: 'Cần ít nhất 1 Google API Key' }],
  ['btn-tts-studio-header', { modal: '#tts-studio-modal' }],
  ['btn-open-briefing', { modal: '#daily-briefing-modal' }],
  ['btn-open-memory-header', { modal: '#knowledge-modal' }],
];

// Mở menu "…" nếu nút nằm trong #header-more-panel (đang ẩn).
async function openHeaderButton(page, id) {
  const btn = page.locator('#' + id);
  if (!(await btn.isVisible())) {
    const more = page.locator('#btn-header-more');
    await expect(more).toBeVisible();
    await more.click();
    await expect(page.locator('#header-more-panel')).toBeVisible();
  }
  await btn.click({ timeout: 5000 });
}

for (const [btn, target] of cases) {
  test(`SW enabled: ${btn} chạy đúng hành động`, async ({ browser }) => {
    test.setTimeout(60000);
    const context = await browser.newContext({ serviceWorkers: 'allow' });
    const page = await context.newPage();
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(6000);
    await openHeaderButton(page, btn);
    if (target.modal) {
      await expect(page.locator(target.modal)).toBeVisible({ timeout: 10000 });
    } else {
      await expect(page.locator('.toast')).toContainText(target.toast, { timeout: 10000 });
    }
    await context.close();
  });
}
