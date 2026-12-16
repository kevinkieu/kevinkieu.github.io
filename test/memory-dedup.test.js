import 'fake-indexeddb/auto';
import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import dedup from '../js/rag/memory-dedup.js';

const {
  normalizeText,
  contentTokens,
  compareMemories,
  mergeMemoryTexts,
  mergeMemoryRecords,
  findDuplicateClusters,
  EMBEDDING_THRESHOLD,
  STRONG_EMBEDDING_THRESHOLD,
} = dedup;

let embedCalls = [];
let ragLoaded = false;

function vectorFor(text) {
  const s = String(text || '').toLowerCase();
  if (s.includes('ca phe')) return [0.99, 0.14, 0];
  if (s.includes('tra xanh')) return [0, 0, 1];
  return [1, 0, 0];
}

function installBrowserMocks() {
  const store = localStorage;
  store.setItem('jarvis_api_1', 'test-key');
  window.GoogleGenAI = class {
    constructor() {
      this.models = {
        embedContent: async ({ contents }) => {
          const text = Array.isArray(contents) ? contents.join(' ') : String(contents || '');
          embedCalls.push(text);
          return { embedding: { values: vectorFor(text) } };
        },
        generateContent: async () => ({
          text: JSON.stringify({
            learn: true,
            title: 'Sở thích whisky',
            text: 'Người dùng thích uống whisky',
            category: 'hobbies',
          }),
        }),
      };
    }
  };
  window.showToast = vi.fn();
}

function loadRag() {
  if (ragLoaded) return;
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/rag.js'), 'utf8');
  new Function(code)();
  ragLoaded = true;
}

beforeAll(() => {
  window.JarvisMemoryDedup = dedup;
  installBrowserMocks();
  loadRag();
});

beforeEach(async () => {
  embedCalls = [];
  localStorage.clear();
  localStorage.setItem('jarvis_api_1', 'test-key');
  if (window.JarvisRAG && typeof window.JarvisRAG.clearAll === 'function') {
    await window.JarvisRAG.clearAll();
  }
});

describe('memory-dedup.js', () => {
  it('normalize bỏ dấu tiếng Việt và đ/Đ', () => {
    expect(normalizeText('Người dùng thích uống Whisky!')).toBe('nguoi dung thich uong whisky');
    expect(normalizeText('Đà Nẵng')).toBe('da nang');
  });

  it('ngưỡng cosine thận trọng: 0.80 khi có token chung, 0.92 khi ngữ nghĩa rất mạnh', () => {
    expect(EMBEDDING_THRESHOLD).toBe(0.8);
    expect(STRONG_EMBEDDING_THRESHOLD).toBe(0.92);
    const a = { text: 'Người dùng thích uống whisky', vector: [1, 0, 0] };
    const b = {
      text: 'Lúc rảnh người dùng hay uống whisky vào buổi tối',
      vector: [0.85, Math.sqrt(1 - 0.85 * 0.85), 0],
    };
    const cmp = compareMemories(a, b);
    expect(cmp.duplicate).toBe(true);
    expect(cmp.reason).toBe('lexical+semantic');
  });

  it('near-duplicate whisky được gộp thành một mục', async () => {
    const first = await window.JarvisRAG.addMemory({
      title: 'Sở thích uống whisky',
      text: 'Người dùng thích uống whisky',
      category: 'hobbies',
    });
    const second = await window.JarvisRAG.addMemory({
      title: 'Thói quen buổi tối',
      text: 'Người dùng thích uống whisky vào buổi tối',
      category: 'hobbies',
    });

    expect(first.deduped).toBe(false);
    expect(second.deduped).toBe(true);
    expect(second.id).toBe(first.id);

    const items = await window.JarvisRAG.getAllKnowledge('memory');
    expect(items).toHaveLength(1);
    expect(items[0].text).toContain('vào buổi tối');
    expect(items[0].updatedAt).toBeGreaterThanOrEqual(first.createdAt);
  });

  it('hai trí nhớ khác nhau (whisky vs cà phê) không bị gộp dù vector rất giống', async () => {
    const whisky = await window.JarvisRAG.addMemory({
      title: 'Sở thích uống whisky',
      text: 'Người dùng thích uống whisky',
      category: 'hobbies',
    });
    const coffee = await window.JarvisRAG.addMemory({
      title: 'Sở thích uống cà phê',
      text: 'Người dùng thích uống cà phê đá ít đường',
      category: 'hobbies',
    });

    expect(whisky.deduped).toBe(false);
    expect(coffee.deduped).toBe(false);
    expect(coffee.id).not.toBe(whisky.id);
    const items = await window.JarvisRAG.getAllKnowledge('memory');
    expect(items).toHaveLength(2);
  });

  it('không gộp sở thích trái ngược hoặc khác năm sinh', () => {
    const like = { text: 'Người dùng thích uống whisky' };
    const dislike = { text: 'Người dùng không thích uống whisky' };
    expect(compareMemories(like, dislike).duplicate).toBe(false);
    expect(compareMemories(like, dislike).reason).toBe('conflict');

    const y1988 = { text: 'Người dùng sinh năm 1988' };
    const y1990 = { text: 'Người dùng sinh năm 1990' };
    expect(compareMemories(y1988, y1990).duplicate).toBe(false);
  });

  it('mergeMemoryTexts giữ đủ chi tiết khác biệt, không lặp câu', () => {
    const merged = mergeMemoryTexts([
      'Người dùng thích uống whisky vào buổi tối',
      'Người dùng thích uống whisky cùng bạn bè. Uống có trách nhiệm',
    ]);
    expect(merged.toLowerCase()).toContain('vào buổi tối');
    expect(merged).toContain('cùng bạn bè');
    expect(merged).toContain('Uống có trách nhiệm');
    expect(merged.toLowerCase().split('người dùng thích uống whisky').length - 1).toBe(1);
  });

  it('mergeMemoryRecords giữ bản cũ nhất, gộp nội dung, cập nhật updatedAt', () => {
    const records = [
      {
        id: 'mem_1',
        type: 'memory',
        title: 'Ghi nhớ cá nhân',
        text: 'Người dùng thích uống whisky',
        category: 'personal',
        createdAt: 100,
      },
      {
        id: 'mem_2',
        type: 'memory',
        title: 'Sở thích uống whisky',
        text: 'Người dùng thích uống whisky vào buổi tối',
        category: 'hobbies',
        createdAt: 200,
      },
    ];
    const r = mergeMemoryRecords(records, { keeperId: 'mem_1', now: 500 });
    expect(r.item.id).toBe('mem_1');
    expect(r.item.createdAt).toBe(100);
    expect(r.item.updatedAt).toBe(500);
    expect(r.item.title).toBe('Sở thích uống whisky');
    expect(r.item.category).toBe('hobbies');
    expect(r.item.text).toContain('vào buổi tối');
    expect(r.removedIds).toEqual(['mem_2']);
  });
});

describe('Hành động gộp mục trùng hiện có', () => {
  it('nút "Gộp mục trùng" có trong partial RAG', () => {
    const html = fs.readFileSync(path.resolve(process.cwd(), 'partials/rag.html'), 'utf8');
    expect(html).toContain('id="btn-merge-duplicate-memories"');
    expect(html).toContain('Gộp mục trùng');
  });

  it('gộp 3 mục trùng hiện có còn 1, giữ mục khác, ghi tombstone mục bị gộp', async () => {
    await window.JarvisRAG.importKnowledge(
      [
        {
          id: 'mem_a',
          type: 'memory',
          title: 'Sở thích whisky',
          text: 'Người dùng thích uống whisky',
          category: 'hobbies',
          vector: [1, 0, 0],
          createdAt: 100,
        },
        {
          id: 'mem_b',
          type: 'memory',
          title: 'Thói quen tối',
          text: 'Người dùng thích uống whisky vào buổi tối',
          category: 'hobbies',
          vector: [0.85, Math.sqrt(1 - 0.85 * 0.85), 0],
          createdAt: 200,
        },
        {
          id: 'mem_c',
          type: 'memory',
          title: 'Sở thích cà phê',
          text: 'Người dùng thích uống cà phê đá ít đường',
          category: 'hobbies',
          vector: [0.99, 0.14, 0],
          createdAt: 300,
        },
      ],
      true
    );

    const clusters = await window.JarvisRAG.findDuplicateMemories();
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual(['mem_a', 'mem_b']);

    const res = await window.JarvisRAG.mergeDuplicateMemories({
      skipRender: true,
      apiKey: 'test-key',
    });
    expect(res.groups).toBe(1);
    expect(res.removedCount).toBe(1);
    expect(res.remaining).toBe(2);

    const items = await window.JarvisRAG.getAllKnowledge('memory');
    expect(items.map(x => x.id).sort()).toEqual(['mem_a', 'mem_c']);
    const keeper = items.find(x => x.id === 'mem_a');
    expect(keeper.text).toContain('vào buổi tối');
    expect(keeper.createdAt).toBe(100);
    expect(keeper.updatedAt).toBeGreaterThan(300);

    const tombstones = JSON.parse(localStorage.getItem('jarvis_deleted_vector_ids') || '[]');
    expect(tombstones).toContain('mem_b');
    expect(tombstones).not.toContain('mem_a');
  });

  it('existing-duplicate merge uses no embedding calls to compare, re-embeds merged text once', async () => {
    await window.JarvisRAG.importKnowledge(
      [
        {
          id: 'mem_a',
          type: 'memory',
          title: 'Trà xanh pha ấm',
          text: 'Người dùng thích uống trà xanh pha ấm',
          vector: [0, 0, 1],
          createdAt: 100,
        },
        {
          id: 'mem_b',
          type: 'memory',
          title: 'Trà xanh uống lạnh',
          text: 'Người dùng thích uống trà xanh uống lạnh',
          vector: [0, 0, 1],
          createdAt: 200,
        },
      ],
      true
    );
    embedCalls = [];
    await window.JarvisRAG.findDuplicateMemories();
    expect(embedCalls).toHaveLength(0);
    const res = await window.JarvisRAG.mergeDuplicateMemories({
      skipRender: true,
      apiKey: 'test-key',
    });
    expect(res.groups).toBe(1);
    expect(embedCalls).toHaveLength(1);
  });
});

describe('Auto-learn và hiệu năng đường chat', () => {
  it('extractAndLearnMemory chỉ gọi embedding 1 lần (không pre-check trùng riêng)', async () => {
    localStorage.setItem('jarvis_auto_learn_memory', 'true');
    window.GoogleGenAI = class {
      constructor() {
        this.models = {
          embedContent: async ({ contents }) => {
            const text = Array.isArray(contents) ? contents.join(' ') : String(contents || '');
            embedCalls.push(text);
            return { embedding: { values: [0, 0, 1] } };
          },
          generateContent: async () => ({
            text: JSON.stringify({
              learn: true,
              title: 'Sở thích trà xanh',
              text: 'Người dùng thích uống trà xanh chiều mát',
              category: 'hobbies',
            }),
          }),
        };
      }
    };
    embedCalls = [];
    const saved = await window.JarvisRAG.extractAndLearnMemory(
      'tôi thích uống trà xanh chiều mát',
      'test-key'
    );
    expect(saved).toBeTruthy();
    expect(saved.deduped).toBe(false);
    expect(embedCalls).toHaveLength(1);
  });
});

describe('Sync safety: mục đã gộp/xóa không hồi sinh', () => {
  beforeAll(() => {
    const code = fs.readFileSync(path.resolve(process.cwd(), 'js/sync-merge.js'), 'utf8');
    new Function(code)();
  });

  it('mergeKnowledge loại tombstone ở cả local và Cloud, báo prunedRemote + localAhead', () => {
    const localKeeper = {
      id: 'mem_a',
      type: 'memory',
      title: 'Sở thích whisky',
      text: 'Người dùng thích uống whisky vào buổi tối',
      category: 'hobbies',
      updatedAt: 500,
      createdAt: 100,
    };
    const cloudOldKeeper = {
      id: 'mem_a',
      type: 'memory',
      title: 'Sở thích whisky',
      text: 'Người dùng thích uống whisky',
      category: 'hobbies',
      updatedAt: 100,
      createdAt: 100,
    };
    const cloudDuplicate = {
      id: 'mem_b',
      type: 'memory',
      title: 'Thói quen tối',
      text: 'Người dùng thích uống whisky vào buổi tối',
      category: 'hobbies',
      updatedAt: 200,
      createdAt: 200,
    };
    const r = window.SyncMerge.mergeKnowledge([localKeeper], [cloudOldKeeper, cloudDuplicate], {
      deletedVectorIds: ['mem_b'],
    });
    expect(r.knowledge.map(k => k.id)).toEqual(['mem_a']);
    expect(r.knowledge[0].text).toContain('vào buổi tối');
    expect(r.prunedRemote).toBe(true);
    expect(r.localAhead).toBe(true);
    expect(r.changed).toBe(false);
  });

  it('tombstone local bị lọc khỏi local; Cloud newer thắng theo updatedAt', () => {
    const local = [
      { id: 'gone', type: 'memory', text: 'x', updatedAt: 900 },
      { id: 'a', type: 'memory', text: 'local cũ', updatedAt: 100 },
    ];
    const remote = [
      { id: 'gone', type: 'memory', text: 'x', updatedAt: 900 },
      { id: 'a', type: 'memory', text: 'cloud mới', updatedAt: 200 },
    ];
    const r = window.SyncMerge.mergeKnowledge(local, remote, {
      deletedVectorIds: ['gone'],
    });
    expect(r.knowledge.map(k => k.id)).toEqual(['a']);
    expect(r.knowledge[0].text).toBe('cloud mới');
    expect(r.changed).toBe(true);
    expect(r.prunedLocal).toBe(true);
    expect(r.prunedRemote).toBe(true);
  });

  it('cùng timestamp khác nội dung giữ bản local đã gộp và đẩy lên Cloud', () => {
    const local = [{ id: 'mem_a', type: 'memory', text: 'đã gộp chi tiết', updatedAt: 100 }];
    const remote = [{ id: 'mem_a', type: 'memory', text: 'bản cũ', updatedAt: 100 }];
    const r = window.SyncMerge.mergeKnowledge(local, remote);
    expect(r.knowledge[0].text).toBe('đã gộp chi tiết');
    expect(r.localAhead).toBe(true);
  });

  it('mục chỉ có ở Cloud được thêm vào; mục chỉ có ở local báo localAhead', () => {
    const local = [{ id: 'local', type: 'memory', text: 'local', updatedAt: 1 }];
    const remote = [{ id: 'cloud', type: 'memory', text: 'cloud', updatedAt: 1 }];
    const r = window.SyncMerge.mergeKnowledge(local, remote);
    expect(r.knowledge.map(k => k.id).sort()).toEqual(['cloud', 'local']);
    expect(r.changed).toBe(true);
    expect(r.localAhead).toBe(true);
  });
});
