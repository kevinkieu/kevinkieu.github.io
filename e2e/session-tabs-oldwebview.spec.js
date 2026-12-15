import { test, expect } from '@playwright/test';

test('tabs + sidebar load on old WebView with existing data', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));

  await page.addInitScript(() => {
    try {
      delete window.queueMicrotask;
    } catch (e) {
      window.queueMicrotask = undefined;
    }
    try {
      delete String.prototype.replaceAll;
    } catch (e) {
      String.prototype.replaceAll = undefined;
    }
    try {
      window.ResizeObserver = undefined;
    } catch (e) {}
    try {
      window.IntersectionObserver = undefined;
    } catch (e) {}
    try {
      window.AbortController = undefined;
    } catch (e) {}
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.waitForTimeout(1000);

  await page.evaluate(async () => {
    const sess = {
      id: 'seed1',
      name: 'Phiên Test',
      folder: 'Mặc định',
      his: [
        { role: 'user', text: 'Xin chào' },
        { role: 'model', text: 'Chào bạn' },
      ],
      sys: '',
      mod: 'gemini-4-hydrogen',
      engine: 'stream',
      lastInteractionId: null,
      assignedApiKey: null,
      keySel: 'auto',
      color: null,
      summaryMemory: '',
      lastCondensedLength: 0,
      thk: 'minimal',
      thkMap: {},
      sch: false,
      schEngine: 'tavily',
      mem: true,
      rag: true,
      useGlob: true,
      updatedAt: Date.now(),
      orderIndex: 0,
    };
    const db = await new Promise((res, rej) => {
      const r = indexedDB.open('JavissUltimateOS_DB', 10);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const tx = db.transaction('chat_sessions', 'readwrite');
    tx.objectStore('chat_sessions').put(sess);
    await new Promise((res, rej) => {
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
    localStorage.setItem('jarvis_tabs', JSON.stringify([sess.id]));
    localStorage.setItem('jarvis_active_id', sess.id);
    localStorage.removeItem('jarvis_fast_boot_session');
    localStorage.setItem('jarvis_theme', 'dark');
  });

  await page.reload();
  await page.waitForTimeout(5000);

  await expect(page.locator('#tabs-container')).toContainText('Phiên Test');
  const sessionCount = await page.locator('#session-select option').count();
  expect(sessionCount).toBeGreaterThan(0);
  await expect(page.locator('#chat-container')).toContainText('Xin chào');
  await expect(page.locator('#chat-container')).toContainText('Chào bạn');

  await page.click('#toggle-sidebar-btn');
  await page.waitForTimeout(300);
  const sidebarActive = await page.evaluate(() =>
    document.getElementById('sidebar')?.classList?.contains('active')
  );
  expect(sidebarActive).toBe(true);

  expect(pageErrors).toEqual([]);
});
