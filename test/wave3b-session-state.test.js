import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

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
});

describe('Wave 3B — session/message state safety', () => {
  it('globals.js không còn shim sessions/activeId/chatHistory/openTabs; session-manager không tự định nghĩa sessionFilter', () => {
    const root = process.cwd();
    const globals = fs.readFileSync(path.join(root, 'js/globals.js'), 'utf8');
    expect(globals).not.toMatch(/\blet\s+sessions\b/);
    expect(globals).not.toMatch(/\blet\s+activeId\b/);
    expect(globals).not.toMatch(/\blet\s+chatHistory\b/);
    expect(globals).not.toMatch(/\blet\s+openTabs\b/);
    expect(globals).not.toMatch(
      /Object\.defineProperty\(\s*window,\s*['"](?:sessions|activeId|chatHistory|openTabs)['"]/
    );
    const sessionManager = fs.readFileSync(path.join(root, 'js/session-manager.js'), 'utf8');
    expect(sessionManager).not.toMatch(
      /Object\.defineProperty\(\s*window,\s*['"]sessionFilter['"]/
    );
    expect(sessionManager).toContain('window.__jarvisSessionStore');
    const storeSource = fs.readFileSync(
      path.join(root, 'src/svelte-island/session-store.svelte.ts'),
      'utf8'
    );
    expect(storeSource).toContain('$state(');
    expect(storeSource).toContain('installSessionBridge');
    expect(storeSource).toContain('__jarvisSessionStore');
  });

  it('saveToDB lưu bản sao plain cho IndexedDB: phiên >15 tin không bị cắt, proxy Svelte không làm hỏng put', async () => {
    await deleteDb('JavissUltimateOS_DB');
    window.ls = localStorage;
    window.activeId = 's_long';
    let snapshotCalls = 0;
    window.__jarvisSessionStore = {
      snapshot(value) {
        snapshotCalls++;
        return JSON.parse(JSON.stringify(value));
      },
    };
    loadBrowserScript('js/database.js');
    await window.initDB();

    const messages = Array.from({ length: 22 }, (_, i) => ({
      role: i % 2 === 0 ? 'user' : 'model',
      text: `Tin ${i}`,
    }));
    const rawSession = {
      id: 's_long',
      name: 'Phiên dài',
      his: messages,
      orderIndex: 0,
      sys: '',
    };
    // Giả lập Svelte 5 $state proxy (structured clone thật của IndexedDB từ chối Proxy).
    const proxiedSession = new Proxy(rawSession, {});

    await expect(window.saveToDB(proxiedSession)).resolves.toBeUndefined();
    expect(snapshotCalls).toBeGreaterThan(0);

    const all = await window.getAllFromDB();
    const stored = all.find(s => s.id === 's_long');
    expect(stored).toBeTruthy();
    expect(stored.his).toHaveLength(22);
    expect(stored.his[0].text).toBe('Tin 0');
    expect(stored.his[21].text).toBe('Tin 21');

    const fastBoot = JSON.parse(localStorage.getItem('jarvis_fast_boot_session') || '{}');
    expect(fastBoot.his).toHaveLength(15);
    expect(fastBoot.his[0].text).toBe('Tin 7');
    expect(fastBoot.his[14].text).toBe('Tin 21');
  });
});
