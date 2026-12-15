import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import mod from '../js/fact-check.js';

const { normalizeFactCheck, saveFactCheckResult } = mod;

const sampleRecord = {
  claims: ['Hà Nội là thủ đô Việt Nam'],
  verdicts: [
    {
      claim: 'Hà Nội là thủ đô Việt Nam',
      verdict: 'supported',
      sources: [{ title: 'Nguồn', url: 'https://example.com/hn' }],
    },
  ],
  checkedAt: 1700000000000,
};

function loadBrowserScript(relPath) {
  const code = fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');
  (0, eval)(code);
}

function deleteDb(name) {
  return new Promise(resolve => {
    try {
      const rq = indexedDB.deleteDatabase(name);
      rq.onsuccess = rq.onerror = rq.onblocked = () => resolve();
    } catch {
      resolve();
    }
  });
}

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
  delete window.sessions;
  delete window.activeId;
  delete window.saveToDB;
});

describe('fact-check persistence (Wave 2A)', () => {
  it('saveFactCheckResult gắn vào tin nhắn, phiên và gọi saveToDB', async () => {
    const session = { id: 's1', his: [{ role: 'model', text: 'Hà Nội là thủ đô Việt Nam' }] };
    window.sessions = [session];
    window.activeId = 's1';
    const saveToDB = vi.fn(async () => {});
    window.saveToDB = saveToDB;
    const msg = session.his[0];

    const ok = await saveFactCheckResult(0, msg, sampleRecord);
    expect(ok).toBe(true);
    expect(session.his[0].factCheck.verdicts[0].verdict).toBe('supported');
    expect(session.his[0].factCheck.agg).toMatchObject({
      supported: 1,
      total: 1,
      badge: 'ok',
    });
    expect(saveToDB).toHaveBeenCalledWith(session);
  });

  it('dữ liệu sai shape không ghi đè lên tin nhắn', async () => {
    const session = { id: 's1', his: [{ role: 'model', text: 'x' }] };
    window.sessions = [session];
    window.activeId = 's1';
    window.saveToDB = vi.fn(async () => {});
    const msg = session.his[0];

    expect(await saveFactCheckResult(0, msg, { verdicts: [] })).toBe(false);
    expect(await saveFactCheckResult(0, msg, null)).toBe(false);
    expect(msg).not.toHaveProperty('factCheck');
    expect(window.saveToDB).not.toHaveBeenCalled();
  });

  it('IndexedDB lưu/khôi phục kèm session (không đổi schema) và fast-boot snapshot', async () => {
    await deleteDb('JavissUltimateOS_DB');
    window.ls = localStorage;
    window.activeId = 's_fc';
    loadBrowserScript('js/database.js');
    await window.initDB();
    const session = {
      id: 's_fc',
      name: 'Phiên fact-check',
      his: [
        { role: 'user', text: 'Hà Nội là thủ đô nào?' },
        { role: 'model', text: 'Hà Nội là thủ đô Việt Nam', factCheck: sampleRecord },
        { role: 'model', text: 'Tin cũ không có factCheck' },
      ],
    };
    await window.saveToDB(session);
    const all = await window.getAllFromDB();
    const loaded = all.find(s => s.id === 's_fc');
    expect(loaded).toBeTruthy();
    expect(loaded.his[1].factCheck).toMatchObject({ checkedAt: 1700000000000 });
    expect(loaded.his[1].factCheck.verdicts[0].sources[0].url).toBe('https://example.com/hn');
    // Legacy message giữ nguyên không có trường factCheck
    expect(loaded.his[2]).not.toHaveProperty('factCheck');
    const fastBoot = JSON.parse(localStorage.getItem('jarvis_fast_boot_session') || '{}');
    expect(fastBoot.his[1].factCheck.verdicts[0].verdict).toBe('supported');
  });

  it('chat-render khôi phục badge từ msg.factCheck; tin cũ không có badge', async () => {
    loadBrowserScript('js/chat-render.js');
    document.body.innerHTML = '<div id="host"></div>';
    window.marked = { parse: s => String(s || '') };
    window.chatHistory = [
      { role: 'model', text: 'Hà Nội là thủ đô Việt Nam', factCheck: sampleRecord },
      { role: 'model', text: 'Tin nhắn cũ trước Wave 2A' },
      {
        role: 'model',
        text: 'Tin có factCheck hỏng',
        factCheck: { verdicts: [{ claim: 'x', verdict: 'weird', sources: [] }] },
      },
    ];
    const host = document.getElementById('host');
    await window.appendMsg('bot', window.chatHistory[0].text, 0, true, host);
    await window.appendMsg('bot', window.chatHistory[1].text, 1, true, host);
    await window.appendMsg('bot', window.chatHistory[2].text, 2, true, host);

    const boxes = host.querySelectorAll('.message-container');
    const restored = boxes[0].querySelector('.fact-check-panel');
    expect(restored).toBeTruthy();
    expect(restored.querySelector('.fact-check-toggle').textContent).toContain('1/1 hỗ trợ');
    expect(restored.querySelector('.fact-check-details').style.display).toBe('none');
    restored.querySelector('.fact-check-toggle').click();
    expect(restored.querySelector('.fact-check-details').style.display).toBe('block');

    expect(boxes[1].querySelector('.fact-check-panel')).toBeNull();

    // Fact-check cũ/hỏng vẫn chuẩn hoá an toàn: verdict lạ -> unverified
    const malformed = boxes[2].querySelector('.fact-check-panel');
    expect(malformed).toBeTruthy();
    expect(malformed.textContent).toContain('Chưa xác minh');
  });

  it('normalizeFactCheck loại nguồn không phải http(s) và trả null cho dữ liệu rỗng', () => {
    expect(normalizeFactCheck(null)).toBeNull();
    expect(normalizeFactCheck({ verdicts: [] })).toBeNull();
    const norm = normalizeFactCheck({
      verdicts: [
        {
          claim: 'A',
          verdict: 'supported',
          sources: [
            { title: 'bad', url: 'javascript:alert(1)' },
            { title: 'ok', url: 'https://x.test' },
          ],
        },
      ],
    });
    expect(norm.verdicts[0].sources).toHaveLength(1);
    expect(norm.verdicts[0].sources[0].url).toBe('https://x.test');
    expect(norm.agg.badge).toBe('ok');
  });
});
