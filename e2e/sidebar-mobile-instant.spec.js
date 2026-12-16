import { test, expect } from '@playwright/test';

// Regression: drawer Sidebar trên mobile mở/đóng tức thời, không chạy CSS transition
// transform/width và không tạo layout shift (nguyên nhân nhấp nháy/repaint trên WebView Android).

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2.75,
  isMobile: true,
  hasTouch: true,
  colorScheme: 'light',
});

test('sidebar mobile mở/đóng tức thời, không layout shift và giữ đủ id legacy', async ({
  page,
}) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));

  await page.addInitScript(() => {
    try {
      localStorage.setItem('theme', 'light');
    } catch {
      /* storage disabled */
    }
  });

  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.__jarvisSessionStore &&
      window.__jarvisBootRender === false &&
      !!document.getElementById('sidebar'),
    null,
    { timeout: 15000 }
  );
  // Tắt splash + đợi boot ổn định để không bắt nhầm layout shift lúc khởi động.
  await page.evaluate(() => {
    const sp = document.getElementById('jarvis-splash');
    if (sp) sp.style.display = 'none';
  });
  await page.waitForFunction(() => !document.getElementById('jarvis-chat-skeleton'), null, {
    timeout: 10000,
  });
  await page.waitForTimeout(300);

  const before = await page.evaluate(() => {
    window.__sidebarShifts = [];
    try {
      const po = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__sidebarShifts.push(entry.value);
        }
      });
      po.observe({ type: 'layout-shift', buffered: false });
    } catch {
      /* browser không hỗ trợ layout-shift */
    }
    const sb = document.getElementById('sidebar');
    const cs = getComputedStyle(sb);
    const main = document.querySelector('.main-content').getBoundingClientRect();
    const header = document.querySelector('.main-header').getBoundingClientRect();
    const chat = document.getElementById('chat-container').getBoundingClientRect();
    return {
      sbX: sb.getBoundingClientRect().x,
      sbW: sb.getBoundingClientRect().width,
      transitionDurations: cs.transitionDuration.split(',').map(v => parseFloat(v) || 0),
      main: { x: main.x, width: main.width },
      header: { x: header.x, width: header.width },
      chat: { x: chat.x, width: chat.width },
    };
  });

  // Mở drawer: cùng tick class phải active, sidebar phải ở x=0, không có animation CSS.
  const opened = await page.evaluate(async () => {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebar-overlay');
    const mutations = [];
    const mo = new MutationObserver(records => {
      for (const r of records) mutations.push(r.attributeName);
    });
    mo.observe(sb, { attributes: true, attributeFilter: ['class'] });
    document.getElementById('toggle-sidebar-btn').click();
    const rect = sb.getBoundingClientRect();
    const result = {
      active: sb.classList.contains('active'),
      overlayActive: ov.classList.contains('active'),
      x: rect.x,
      width: rect.width,
      animations: sb.getAnimations().length,
      legacyIds: [
        'close-sidebar-btn',
        'sidebar-search-input',
        'session-select',
        'session-msg-count',
        'model-select',
        'btn-new-session',
        'btn-rename-session',
        'btn-delete-session',
        'btn-open-settings',
        'btn-open-cloud-sync',
      ].every(id => !!document.getElementById(id)),
    };
    await Promise.resolve();
    mo.disconnect();
    result.classMutations = mutations.length;
    return result;
  });

  expect(opened.active).toBe(true);
  expect(opened.overlayActive).toBe(true);
  expect(opened.x).toBeCloseTo(0, 0);
  expect(opened.animations).toBe(0);
  expect(opened.classMutations).toBe(1);
  expect(opened.legacyIds).toBe(true);

  await page.waitForTimeout(350);
  const afterOpen = await page.evaluate(() => {
    const main = document.querySelector('.main-content').getBoundingClientRect();
    const header = document.querySelector('.main-header').getBoundingClientRect();
    const chat = document.getElementById('chat-container').getBoundingClientRect();
    return {
      shifts: window.__sidebarShifts,
      main: { x: main.x, width: main.width },
      header: { x: header.x, width: header.width },
      chat: { x: chat.x, width: chat.width },
      docScrollW: document.documentElement.scrollWidth,
      innerW: innerWidth,
    };
  });
  expect(afterOpen.shifts).toEqual([]);
  expect(afterOpen.main).toEqual(before.main);
  expect(afterOpen.header).toEqual(before.header);
  expect(afterOpen.chat).toEqual(before.chat);
  expect(afterOpen.docScrollW).toBe(afterOpen.innerW);

  // Đóng drawer: cùng tick phải bỏ active, sidebar ra ngoài màn hình ngay, không animation.
  const closed = await page.evaluate(() => {
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebar-overlay');
    document.getElementById('close-sidebar-btn').click();
    const rect = sb.getBoundingClientRect();
    return {
      active: sb.classList.contains('active'),
      overlayActive: ov.classList.contains('active'),
      x: rect.x,
      width: rect.width,
      animations: sb.getAnimations().length,
    };
  });
  expect(closed.active).toBe(false);
  expect(closed.overlayActive).toBe(false);
  expect(closed.x + closed.width).toBeLessThanOrEqual(0.5);
  expect(closed.animations).toBe(0);

  await page.waitForTimeout(250);
  const shiftsAfterClose = await page.evaluate(() => window.__sidebarShifts);
  expect(shiftsAfterClose).toEqual([]);

  // Chỉ transitionDuration 0s trên mobile; nếu còn transform transition sẽ fail.
  expect(Math.max(...before.transitionDurations)).toBe(0);
  expect(pageErrors).toEqual([]);
});
