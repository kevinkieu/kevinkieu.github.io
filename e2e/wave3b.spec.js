import { test, expect } from '@playwright/test';

// Wave 3B: session/message state chuyển sang Svelte reactive store.
// Các test dưới đây khóa an toàn dữ liệu (không cắt lịch sử, index hành động đúng,
// phiên legacy giữ nguyên) và xác nhận danh sách phiên ở Sidebar cập nhật reactive.

const LONG_ID = 's_wave3b_long';
const LONG_NAME = 'Phiên dài Wave 3B';
const SESSION_A = 's_wave3b_a';
const SESSION_B = 's_wave3b_b';

function makeSession(id, name, his, extra = {}) {
  return {
    id,
    name,
    folder: 'Mặc định',
    his,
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
    ...extra,
  };
}

async function seedDatabase(page, sessions, { activeId, tabs, fastSnapshot = null }) {
  // Chờ boot khởi tạo xong (tránh newSess() của lần mở đầu ghi đè dữ liệu seed).
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.__jarvisSessionStore &&
      typeof window.__jarvisBootRender === 'boolean' &&
      window.__jarvisBootRender === false &&
      Array.isArray(window.sessions) &&
      window.sessions.length > 0 &&
      !!window.activeId,
    null,
    { timeout: 15000 }
  );
  await page.evaluate(
    async ({ sessions, activeId, tabs, fastSnapshot }) => {
      const db = await new Promise((res, rej) => {
        const r = indexedDB.open('JavissUltimateOS_DB', 10);
        r.onupgradeneeded = () => {
          const d = r.result;
          if (!d.objectStoreNames.contains('chat_sessions'))
            d.createObjectStore('chat_sessions', { keyPath: 'id' });
          if (!d.objectStoreNames.contains('session_backup'))
            d.createObjectStore('session_backup', { keyPath: 'id' });
          if (!d.objectStoreNames.contains('file_library'))
            d.createObjectStore('file_library', { keyPath: 'id' });
          if (!d.objectStoreNames.contains('tts_audio_library'))
            d.createObjectStore('tts_audio_library', { keyPath: 'id', autoIncrement: true });
          if (!d.objectStoreNames.contains('error_log'))
            d.createObjectStore('error_log', { keyPath: 'id', autoIncrement: true });
        };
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
      localStorage.setItem('jarvis_active_id', activeId);
      localStorage.setItem('jarvis_tabs', JSON.stringify(tabs));
      if (fastSnapshot)
        localStorage.setItem('jarvis_fast_boot_session', JSON.stringify(fastSnapshot));
      else localStorage.removeItem('jarvis_fast_boot_session');
    },
    { sessions, activeId, tabs, fastSnapshot }
  );
}

async function readStores(page) {
  return page.evaluate(async () => {
    const db = await new Promise((res, rej) => {
      const r = indexedDB.open('JavissUltimateOS_DB', 10);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const getAll = store =>
      new Promise((res, rej) => {
        const rq = db.transaction(store, 'readonly').objectStore(store).getAll();
        rq.onsuccess = () => res(rq.result || []);
        rq.onerror = () => rej(rq.error);
      });
    const main = await getAll('chat_sessions');
    const backup = await getAll('session_backup');
    db.close();
    return { main, backup };
  });
}

test('Wave 3B: phiên >15 tin tải đủ qua fast-boot, lưu không cắt lịch sử, index hành động đúng', async ({
  page,
}) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));

  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.__jarvisSessionStore &&
      typeof window.saveToDB === 'function'
  );

  const messages = Array.from({ length: 20 }, (_, i) => ({
    role: i % 2 === 0 ? 'user' : 'model',
    text: `Tin nhắn số ${i}`,
  }));
  const fullSession = makeSession(LONG_ID, LONG_NAME, messages);
  // Snapshot fast-boot chỉ chứa 15 tin cuối, đúng như database.js ghi.
  const fastSnapshot = { ...fullSession, his: messages.slice(-15) };

  await seedDatabase(page, [fullSession], {
    activeId: LONG_ID,
    tabs: [LONG_ID],
    fastSnapshot,
  });

  await page.reload();
  await page.waitForFunction(
    id =>
      window.__jarvisIslandReady &&
      Array.isArray(window.chatHistory) &&
      window.activeId === id &&
      window.chatHistory.length === 20 &&
      document.querySelectorAll('#chat-container .message-container').length === 20,
    LONG_ID,
    { timeout: 15000 }
  );

  const containers = page.locator('#chat-container .message-container');
  await expect(containers).toHaveCount(20);
  await expect(containers.first()).toContainText('Tin nhắn số 0');
  await expect(containers.last()).toContainText('Tin nhắn số 19');
  expect(await page.evaluate(() => window.chatHistory.map(m => m.text))).toEqual(
    messages.map(m => m.text)
  );

  // Lưu sau fast-boot (session là Svelte proxy) không được cắt lịch sử.
  const saveResult = await page.evaluate(async id => {
    const s = window.sessions.find(x => x.id === id);
    await window.saveToDB(s);
    const db = await new Promise((res, rej) => {
      const r = indexedDB.open('JavissUltimateOS_DB', 10);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    const getAll = store =>
      new Promise((res, rej) => {
        const rq = db.transaction(store, 'readonly').objectStore(store).getAll();
        rq.onsuccess = () => res(rq.result || []);
        rq.onerror = () => rej(rq.error);
      });
    const main = (await getAll('chat_sessions')).find(x => x.id === id);
    const backup = (await getAll('session_backup')).find(x => x.id === id);
    db.close();
    const fast = JSON.parse(localStorage.getItem('jarvis_fast_boot_session') || '{}');
    return {
      mainLen: main?.his?.length || 0,
      backupLen: backup?.his?.length || 0,
      mainFirst: main?.his?.[0]?.text || '',
      mainLast: main?.his?.[main.his.length - 1]?.text || '',
      chatLen: window.chatHistory.length,
      fastLen: fast?.his?.length || 0,
    };
  }, LONG_ID);

  expect(saveResult.mainLen).toBe(20);
  expect(saveResult.backupLen).toBe(20);
  expect(saveResult.chatLen).toBe(20);
  expect(saveResult.mainFirst).toBe('Tin nhắn số 0');
  expect(saveResult.mainLast).toBe('Tin nhắn số 19');
  expect(saveResult.fastLen).toBe(15);

  // Tải lại lần nữa vẫn đủ 20 tin (không bị snapshot 15 tin ghi đè).
  await page.reload();
  await page.waitForFunction(
    id =>
      window.__jarvisIslandReady &&
      Array.isArray(window.chatHistory) &&
      window.activeId === id &&
      window.chatHistory.length === 20 &&
      document.querySelectorAll('#chat-container .message-container').length === 20,
    LONG_ID,
    { timeout: 15000 }
  );
  await expect(page.locator('#chat-container .message-container')).toHaveCount(20);
  await expect(page.locator('#chat-container .message-container').last()).toContainText(
    'Tin nhắn số 19'
  );

  // Index trong nút hành động phải trỏ đúng chỉ số đầy đủ (19/18), không phải
  // chỉ số 0..14 của bản preview 15 tin.
  const lastActions = await page.evaluate(() =>
    Array.from(
      document.querySelectorAll(
        '#chat-container .message-container[data-index="19"] .msg-actions [data-action]'
      )
    ).map(el => `${el.getAttribute('data-action')}:${el.getAttribute('data-idx') ?? ''}`)
  );
  expect(lastActions).toContain('delete-msg:19');
  expect(lastActions.some(a => a.includes('delete-msg:14'))).toBe(false);

  const user18Actions = await page.evaluate(() =>
    Array.from(
      document.querySelectorAll(
        '#chat-container .message-container[data-index="18"] .msg-actions [data-action]'
      )
    ).map(el => `${el.getAttribute('data-action')}:${el.getAttribute('data-idx') ?? ''}`)
  );
  expect(user18Actions).toContain('edit-msg:18');
  expect(user18Actions).toContain('delete-msg:18');

  // editMsg(18) phải lấy đúng nội dung tin 18 và cắt từ đúng vị trí 18.
  await page.evaluate(() => window.editMsg(18));
  await expect(page.locator('#user-input')).toHaveValue('Tin nhắn số 18');
  await page.waitForFunction(
    () => Array.isArray(window.chatHistory) && window.chatHistory.length === 18
  );
  expect(await page.evaluate(() => window.chatHistory.map(m => m.text))).toEqual(
    messages.slice(0, 18).map(m => m.text)
  );

  expect(pageErrors).toEqual([]);
});

test('Wave 3B: phiên legacy tải nguyên vẹn, không đổi schema/dữ liệu cũ', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));

  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.__jarvisSessionStore &&
      typeof window.saveToDB === 'function'
  );

  const legacy = makeSession(
    'seed_legacy',
    'Phiên Legacy',
    [
      { role: 'user', text: 'Xin chào legacy' },
      { role: 'model', text: 'Chào bạn legacy' },
    ],
    { legacyField: 'giữ nguyên' }
  );

  await seedDatabase(page, [legacy], {
    activeId: legacy.id,
    tabs: [legacy.id],
    fastSnapshot: null,
  });

  await page.reload();
  await page.waitForFunction(
    id =>
      window.__jarvisIslandReady &&
      Array.isArray(window.chatHistory) &&
      window.activeId === id &&
      window.chatHistory.length === 2,
    legacy.id,
    { timeout: 15000 }
  );

  await expect(page.locator('#chat-container .message-container')).toHaveCount(2);
  await expect(page.locator('#chat-container')).toContainText('Xin chào legacy');
  await expect(page.locator('#chat-container')).toContainText('Chào bạn legacy');
  await expect(page.locator('#session-select')).toHaveValue(legacy.id);
  await expect(page.locator('#session-select')).toContainText('Phiên Legacy');
  await expect(page.locator('#session-msg-count')).toContainText('2 tin nhắn');

  const loaded = await page.evaluate(id => {
    const s = window.sessions.find(x => x.id === id);
    return {
      name: s?.name,
      legacyField: s?.legacyField,
      hisLen: s?.his?.length,
      his: (s?.his || []).map(m => ({ role: m.role, text: m.text })),
    };
  }, legacy.id);
  expect(loaded).toEqual({
    name: 'Phiên Legacy',
    legacyField: 'giữ nguyên',
    hisLen: 2,
    his: legacy.his,
  });

  expect(pageErrors).toEqual([]);
});

test('Wave 3B: danh sách phiên + số tin nhắn ở Sidebar cập nhật reactive qua Svelte store', async ({
  page,
}) => {
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));

  await page.goto('/');
  await page.waitForFunction(
    () =>
      window.__jarvisIslandReady &&
      window.__jarvisSessionStore &&
      typeof window.switchSess === 'function'
  );

  const sessA = makeSession(SESSION_A, 'Phiên Alpha', [
    { role: 'user', text: 'A1' },
    { role: 'model', text: 'A2' },
  ]);
  const sessB = makeSession(
    SESSION_B,
    'Phiên Beta',
    [
      { role: 'user', text: 'B1' },
      { role: 'model', text: 'B2' },
      { role: 'user', text: 'B3' },
    ],
    { orderIndex: 1 }
  );

  await seedDatabase(page, [sessA, sessB], {
    activeId: SESSION_A,
    tabs: [SESSION_A, SESSION_B],
    fastSnapshot: null,
  });

  await page.reload();
  await page.waitForFunction(
    id =>
      window.__jarvisIslandReady &&
      Array.isArray(window.chatHistory) &&
      window.activeId === id &&
      window.chatHistory.length === 2,
    SESSION_A,
    { timeout: 15000 }
  );

  await expect(page.locator('#session-select option')).toHaveCount(2);
  await expect(page.locator('#session-select')).toHaveValue(SESSION_A);
  await expect(page.locator('#session-msg-count')).toContainText('2 tin nhắn');

  await page.evaluate(id => window.switchSess(id), SESSION_B);
  await page.waitForFunction(
    id => window.activeId === id && window.chatHistory?.length === 3,
    SESSION_B
  );
  await expect(page.locator('#session-select')).toHaveValue(SESSION_B);
  await expect(page.locator('#session-msg-count')).toContainText('3 tin nhắn');
  await expect(page.locator('#chat-container')).toContainText('B3');

  // Đổi thuộc tính phiên trong store (không gọi renderSel) → option cập nhật ngay.
  await page.evaluate(id => {
    const s = window.sessions.find(x => x.id === id);
    s.pinned = true;
  }, SESSION_B);
  await expect(page.locator(`#session-select option[value="${SESSION_B}"]`)).toContainText('📌');

  expect(pageErrors).toEqual([]);
});
