// Regression test: header buttons must open their lazy-loaded modals
// even with the service worker enabled (SW v111+ không được làm hỏng fetch).
import { test, expect } from '@playwright/test';

const cases = [
  ['btn-cloud-sync-header', '#cloud-sync-modal'],
  ['btn-open-live-translate', '#translate-modal, .translate-modal, [id*=translate]'],
  ['btn-live-call-open', '#live-call-modal, .live-modal, [id*=live-call], [id*=liveCall]'],
  ['btn-tts-studio-header', '#tts-studio-modal, [id*=tts]'],
  ['btn-open-briefing', '#daily-briefing-modal, [id*=briefing]'],
  ['btn-open-memory-header', '#knowledge-modal, [id*=rag]'],
];

for (const [btn, modalSel] of cases) {
  test(`SW enabled: ${btn} opens its modal`, async ({ browser }) => {
    test.setTimeout(60000);
    const context = await browser.newContext({ serviceWorkers: 'allow' });
    const page = await context.newPage();
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(6000);
    await page.click('#' + btn, { timeout: 5000 });
    await page.waitForTimeout(1500);
    await expect(page.locator(modalSel).first()).toBeVisible();
    await context.close();
  });
}
