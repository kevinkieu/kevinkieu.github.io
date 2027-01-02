import { test, expect } from '@playwright/test';

// Regression: hàng phiên trong Sidebar KHÔNG bị bóp chiều cao khi danh sách tràn.
// #session-list là cột flex có overflow-y nên mặc định flex-shrink:1 bóp mọi hàng
// (45px → 24px) và overflow:hidden cắt mất phần trên/dưới của chữ.

test.use({ viewport: { width: 390, height: 844 }, colorScheme: 'light' });

const ACTIVE_ID = 's_rows_1';

function makeSession(i) {
  return {
    id: i === 1 ? ACTIVE_ID : `s_rows_${i}`,
    name: `Hội thoại ${i}`,
    folder: 'Mặc định',
    his: [
      { role: 'user', text: `Tin ${i}` },
      { role: 'model', text: `Trả lời ${i}` },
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
    orderIndex: i,
  };
}

test('sidebar: hàng phiên không bị bóp/cắt chữ khi danh sách tràn', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));

  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.__jarvisSessionStore &&
      window.__jarvisBootRender === false &&
      Array.isArray(window.sessions) &&
      window.sessions.length > 0 &&
      !!window.activeId,
    null,
    { timeout: 15000 }
  );

  // Seed 14 phiên để danh sách vượt chiều cao màn hình (gây shrink nếu thiếu flex:0 0 auto).
  const sessions = Array.from({ length: 14 }, (_, k) => makeSession(k + 1));
  await page.evaluate(async sessions => {
    const db = await new Promise((res, rej) => {
      const r = indexedDB.open('JavissUltimateOS_DB', 10);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const tx = db.transaction(['chat_sessions', 'session_backup'], 'readwrite');
    tx.objectStore('chat_sessions').clear();
    tx.objectStore('session_backup').clear();
    for (const s of sessions) {
      tx.objectStore('chat_sessions').put(s);
      tx.objectStore('session_backup').put(s);
    }
    await new Promise((res, rej) => {
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
      tx.onabort = () => rej(tx.error);
    });
    db.close();
    localStorage.setItem('jarvis_active_id', sessions[0].id);
    localStorage.setItem('jarvis_tabs', JSON.stringify([sessions[0].id]));
    localStorage.removeItem('jarvis_fast_boot_session');
  }, sessions);

  await page.reload();
  await page.waitForFunction(
    id =>
      window.__jarvisIslandReady &&
      window.activeId === id &&
      document.querySelectorAll('#session-list .session-list-item').length >= 14,
    ACTIVE_ID,
    { timeout: 15000 }
  );
  await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    if (sp) sp.style.display = 'none';
  });
  await page.click('#toggle-sidebar-btn');
  await page.waitForTimeout(300);

  const rows = await page.evaluate(() => {
    const list = document.getElementById('session-list');
    const items = Array.from(list.querySelectorAll('.session-list-item'));
    return {
      count: items.length,
      overflowed: list.scrollHeight > list.clientHeight,
      rows: items.map(el => {
        const cs = getComputedStyle(el);
        return {
          h: Math.round(el.getBoundingClientRect().height),
          scrollH: el.scrollHeight,
          clientH: el.clientHeight,
          lineHeight: parseFloat(cs.lineHeight),
          fontSize: parseFloat(cs.fontSize),
        };
      }),
    };
  });

  expect(rows.count).toBeGreaterThanOrEqual(14);
  // Danh sách phải tràn để test có ý nghĩa.
  expect(rows.overflowed).toBe(true);

  const first = rows.rows[0];
  // line-height 1.4 × 15px = 21px; padding 12px trên + 12px dưới ⇒ 45px
  expect(first.fontSize).toBe(15);
  expect(first.lineHeight).toBeGreaterThanOrEqual(20);
  expect(first.h).toBeGreaterThanOrEqual(44);
  // Không hàng nào bị bóp so với hàng đầu, và không hàng nào cắt chữ.
  for (const r of rows.rows) {
    expect(r.h).toBe(first.h);
    expect(r.scrollH).toBeLessThanOrEqual(r.clientH);
  }

  expect(pageErrors).toEqual([]);
});
