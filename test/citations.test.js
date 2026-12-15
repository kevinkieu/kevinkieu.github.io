import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, vi } from 'vitest';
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

const sampleCitations = [
  {
    kind: 'rag',
    title: 'Tài liệu dự án',
    passage: 'Jarvis là trợ lý cá nhân.',
    source: 'Tài liệu RAG Studio',
  },
  {
    kind: 'web',
    title: 'Wikipedia',
    url: 'https://vi.wikipedia.org/wiki/Hà_Nội',
    passage: 'Hà Nội là thủ đô Việt Nam.',
    source: 'Web',
  },
];

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '<div id="side-panel-root"></div>';
  window.JarvisUI = undefined;
  loadBrowserScript('js/citations.js');
});

describe('JarvisCitations (Wave 2B)', () => {
  it('normalizeCitations lọc dữ liệu hỏng, bỏ URL không http(s), đánh số lại', () => {
    const C = window.JarvisCitations;
    expect(C.normalizeCitations(null)).toBeNull();
    expect(C.normalizeCitations([])).toBeNull();
    const norm = C.normalizeCitations([
      { kind: 'web', title: 'bad', url: 'javascript:alert(1)' },
      { kind: 'rag', title: 'Doc A', passage: 'nội dung A' },
      { kind: 'rag', title: 'Doc A', passage: 'nội dung A' },
      { kind: 'web', title: 'Good', url: 'https://example.com/a', passage: 'đoạn' },
    ]);
    expect(norm).toHaveLength(2);
    expect(norm[0]).toMatchObject({ index: 1, kind: 'rag', title: 'Doc A' });
    expect(norm[1]).toMatchObject({
      index: 2,
      kind: 'web',
      title: 'Good',
      url: 'https://example.com/a',
    });
  });

  it('parseWebSearchSources tách nguồn Tavily/Serper và bỏ link không hợp lệ', () => {
    const text =
      '💡 **Tóm tắt Tavily**: abc\n\n' +
      '- **Nguồn Một**\n  *Nội dung*: nội dung một\n  *Nguồn*: https://one.test/a\n\n' +
      '- **Bad**\n  *Nội dung*: x\n  *Nguồn*: javascript:alert(1)\n\n' +
      '- **Nguồn Hai**\n  *Nội dung*: nội dung hai\n  *Nguồn*: https://two.test/b';
    const out = window.JarvisCitations.parseWebSearchSources(text);
    expect(out).toHaveLength(2);
    expect(out[0]).toMatchObject({
      kind: 'web',
      title: 'Nguồn Một',
      url: 'https://one.test/a',
      passage: 'nội dung một',
    });
    expect(out[1].url).toBe('https://two.test/b');
  });

  it('citationsFromRagMatches giữ đoạn gốc và nhãn nguồn', () => {
    const out = window.JarvisCitations.citationsFromRagMatches([
      { item: { type: 'doc', title: 'PDF', text: 'đoạn PDF' }, similarity: 0.9 },
      { item: { type: 'memory', title: 'Sở thích', text: 'thích cà phê' }, similarity: 0.8 },
    ]);
    expect(out).toHaveLength(2);
    expect(out[0]).toMatchObject({ kind: 'rag', title: 'PDF', passage: 'đoạn PDF' });
    expect(out[1].source).toContain('Second Brain');
  });

  it('applyCitationChips đổi marker thành chip, bỏ qua code/pre và marker ngoài phạm vi', () => {
    const host = document.createElement('div');
    host.innerHTML =
      '<p>Hà Nội [1] và [2] nhưng [9] thì không. <code>[1]</code></p>' + '<pre>[2]</pre>';
    const norm = window.JarvisCitations.normalizeCitations(sampleCitations);
    const count = window.JarvisCitations.applyCitationChips(host, norm);
    expect(count).toBe(2);
    const chips = host.querySelectorAll('.citation-chip');
    expect(chips).toHaveLength(2);
    expect(chips[0].textContent).toBe('[1]');
    expect(chips[1].textContent).toBe('[2]');
    expect(host.querySelector('code').textContent).toBe('[1]');
    expect(host.querySelector('pre').textContent).toBe('[2]');
    expect(host.textContent).toContain('[9]');
  });

  it('click chip phát event jarvis:citation-open với nguồn đúng', () => {
    const host = document.createElement('div');
    host.innerHTML = '<p>Thủ đô [2]</p>';
    const listener = vi.fn();
    window.addEventListener('jarvis:citation-open', listener);
    window.JarvisCitations.applyCitationChips(
      host,
      window.JarvisCitations.normalizeCitations(sampleCitations)
    );
    host.querySelector('.citation-chip').click();
    expect(listener).toHaveBeenCalledTimes(1);
    const detail = listener.mock.calls[0][0].detail;
    expect(detail.index).toBe(2);
    expect(detail.title).toBe('Wikipedia');
    expect(detail.url).toBe('https://vi.wikipedia.org/wiki/Hà_Nội');
    window.removeEventListener('jarvis:citation-open', listener);
  });

  it('live message không có marker nhưng có nguồn → chèn dải Nguồn fallback', () => {
    const host = document.createElement('div');
    host.innerHTML = '<p>Câu trả lời không trích số.</p>';
    const norm = window.JarvisCitations.normalizeCitations(sampleCitations);
    const count = window.JarvisCitations.applyCitationChips(host, norm);
    expect(count).toBe(0);
    const footer = host.querySelector('.citation-sources');
    expect(footer).toBeTruthy();
    expect(footer.querySelectorAll('.citation-chip')).toHaveLength(2);
  });
});

describe('Citations trong chat-render + persistence (Wave 2B)', () => {
  beforeEach(() => {
    delete window.chatHistory;
    delete window.renderMsgContent;
    loadBrowserScript('js/chat-render.js');
    window.marked = { parse: s => String(s || '') };
  });

  it('appendMsg render chip từ msg.citations; tin không nguồn giữ nguyên', async () => {
    document.body.innerHTML = '<div id="side-panel-root"></div><div id="host"></div>';
    const host = document.getElementById('host');
    window.chatHistory = [
      {
        role: 'model',
        text: 'Hà Nội [2] là thủ đô.',
        citations: sampleCitations,
      },
      { role: 'model', text: 'Câu trả lời cũ không có nguồn [1].' },
    ];
    await window.appendMsg('model', window.chatHistory[0].text, 0, true, host);
    await window.appendMsg('model', window.chatHistory[1].text, 1, true, host);

    const boxes = host.querySelectorAll('.message-container');
    const chip = boxes[0].querySelector('.citation-chip');
    expect(chip).toBeTruthy();
    expect(chip.textContent).toBe('[2]');
    expect(boxes[0].querySelector('.thinking-block')).toBeNull();
    // Tin cũ không có citations: không có chip/nguồn
    expect(boxes[1].querySelector('.citation-chip')).toBeNull();
    expect(boxes[1].querySelector('.citation-sources')).toBeNull();
    expect(boxes[1].querySelector('.msg-content').textContent).toContain('[1]');
  });

  it('IndexedDB + fast-boot snapshot lưu citations, tin cũ load y nguyên', async () => {
    await deleteDb('JavissUltimateOS_DB');
    window.ls = localStorage;
    window.activeId = 's_cit';
    loadBrowserScript('js/database.js');
    await window.initDB();
    const session = {
      id: 's_cit',
      name: 'Phiên trích dẫn',
      his: [
        { role: 'user', text: 'Hà Nội là gì?' },
        {
          role: 'model',
          text: 'Hà Nội là thủ đô [2].',
          citations: sampleCitations,
          citationsAt: 1700000000000,
        },
        { role: 'model', text: 'Tin cũ không có citations' },
      ],
    };
    await window.saveToDB(session);
    const all = await window.getAllFromDB();
    const loaded = all.find(s => s.id === 's_cit');
    expect(loaded).toBeTruthy();
    expect(loaded.his[1].citations).toHaveLength(2);
    expect(loaded.his[1].citations[1].url).toBe('https://vi.wikipedia.org/wiki/Hà_Nội');
    expect(loaded.his[1].citationsAt).toBe(1700000000000);
    expect(loaded.his[2]).not.toHaveProperty('citations');
    const fastBoot = JSON.parse(localStorage.getItem('jarvis_fast_boot_session') || '{}');
    expect(fastBoot.his[1].citations[0].passage).toContain('Jarvis');
  });

  it('SyncMerge giữ/gộp citations giữa hai máy', () => {
    loadBrowserScript('js/sync-merge.js');
    const base = { id: 'm1', role: 'model', text: 'Trả lời [1]' };
    const withCit = { ...base, citations: sampleCitations, citationsAt: 200 };
    const newer = {
      ...base,
      citations: [{ index: 1, kind: 'rag', title: 'Mới', passage: 'x', url: '', source: '' }],
      citationsAt: 300,
    };

    const localOnly = window.SyncMerge.mergeMessages([withCit], [base]);
    expect(localOnly.his[0].citations).toHaveLength(2);
    expect(localOnly.localAhead).toBe(true);

    const remoteOnly = window.SyncMerge.mergeMessages([base], [withCit]);
    expect(remoteOnly.his[0].citations).toHaveLength(2);
    expect(remoteOnly.changed).toBe(true);

    const newerRemote = window.SyncMerge.mergeMessages([withCit], [newer]);
    expect(newerRemote.his[0].citations[0].title).toBe('Mới');
    expect(newerRemote.his[0].citationsAt).toBe(300);
  });
});
