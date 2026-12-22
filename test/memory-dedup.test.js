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
  const engineCode = fs.readFileSync(
    path.resolve(process.cwd(), 'js/rag/embedding-engine.js'),
    'utf8'
  );
  new Function(engineCode)();
  const searchModalCode = fs.readFileSync(
    path.resolve(process.cwd(), 'js/rag/search-modal-controller.js'),
    'utf8'
  );
  new Function(searchModalCode)();
  const chatKnowledgeCode = fs.readFileSync(
    path.resolve(process.cwd(), 'js/rag/chat-knowledge.js'),
    'utf8'
  );
  new Function(chatKnowledgeCode)();
  const memoryStoreCode = fs.readFileSync(
    path.resolve(process.cwd(), 'js/rag/memory-store.js'),
    'utf8'
  );
  new Function(memoryStoreCode)();
  const knowledgeUiCode = fs.readFileSync(
    path.resolve(process.cwd(), 'js/rag/knowledge-ui.js'),
    'utf8'
  );
  new Function(knowledgeUiCode)();
  const vectorStoreCode = fs.readFileSync(
    path.resolve(process.cwd(), 'js/rag/vector-store.js'),
    'utf8'
  );
  new Function(vectorStoreCode)();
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

describe('Hồi quy dữ liệu thật: sở thích whisky ngắn tiếng Việt', () => {
  it('gộp 3 thẻ whisky gần trùng với ngày khác nhau, có embedding/vector shape lạ hoặc thiếu vector', async () => {
    await window.JarvisRAG.importKnowledge(
      [
        {
          id: 'mem_whiskey_1',
          type: 'memory',
          title: 'Sở thích uống Whiskey',
          text: 'Người dùng thích uống whiskey',
          category: 'personal',
          vector: [1, 0, 0],
          createdAt: 1700000000000,
        },
        {
          id: 'mem_whiskey_2',
          type: 'memory',
          title: 'Sở thích uống whisky',
          text: 'Người dùng thích uống rượu whisky',
          category: 'hobbies',
          embedding: { values: [0.85, Math.sqrt(1 - 0.85 * 0.85), 0] },
          createdAt: 1700000100000,
        },
        {
          id: 'mem_whiskey_3',
          type: 'memory',
          title: 'Thói quen uống whisky',
          text: 'Người dùng thích uống whisky vào buổi tối',
          category: 'personal',
          createdAt: 1700000200000,
        },
      ],
      true
    );
    embedCalls = [];

    const clusters = await window.JarvisRAG.findDuplicateMemories();
    expect(embedCalls).toHaveLength(0);
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual([
      'mem_whiskey_1',
      'mem_whiskey_2',
      'mem_whiskey_3',
    ]);

    const res = await window.JarvisRAG.mergeDuplicateMemories({
      skipRender: true,
      apiKey: 'test-key',
    });
    expect(res.groups).toBe(1);
    expect(res.removedCount).toBe(2);
    expect(res.remaining).toBe(1);

    const items = await window.JarvisRAG.getAllKnowledge('memory');
    expect(items).toHaveLength(1);
    expect(items[0].id).toBe('mem_whiskey_1');
    expect(items[0].text).toContain('whisky');
    expect(items[0].text).toContain('vào buổi tối');
    expect(Array.isArray(items[0].vector)).toBe(true);
    const tombstones = JSON.parse(localStorage.getItem('jarvis_deleted_vector_ids') || '[]');
    expect(tombstones).toEqual(expect.arrayContaining(['mem_whiskey_2', 'mem_whiskey_3']));
  });

  it('whisky vs cà phê/coffee không gộp dù vector gần như trùng nhau', () => {
    const whisky = {
      id: 'w',
      type: 'memory',
      title: 'Sở thích uống Whiskey',
      text: 'Người dùng thích uống whiskey',
      vector: [1, 0, 0],
      createdAt: 1,
    };
    const coffee = {
      id: 'c',
      type: 'memory',
      title: 'Sở thích uống cà phê',
      text: 'Người dùng thích uống cà phê đá ít đường',
      vector: [0.99, 0.14, 0],
      createdAt: 2,
    };
    const coffeeEn = {
      id: 'ce',
      type: 'memory',
      title: 'Thói quen uống coffee',
      text: 'User likes drinking coffee every morning',
      vector: [0.99, 0.14, 0],
      createdAt: 3,
    };
    expect(compareMemories(whisky, coffee).duplicate).toBe(false);
    expect(compareMemories(whisky, coffeeEn).duplicate).toBe(false);
    // whisky vẫn tách biệt; hai biến thể cà phê/coffee (cùng thực thể) được gộp.
    const clusters = findDuplicateClusters([whisky, coffee, coffeeEn]);
    expect(clusters).toHaveLength(1);
    const mergedIds = clusters[0].map(x => x.id).sort();
    expect(mergedIds).toEqual(['c', 'ce']);
    expect(mergedIds).not.toContain('w');
  });

  it('mâu thuẫn thích vs không thích/ghét vẫn bị chặn dù cùng từ khóa và vector giống hệt', () => {
    const like = {
      id: 'like',
      title: 'Sở thích uống Whiskey',
      text: 'Người dùng thích uống whiskey',
      vector: [1, 0, 0],
      createdAt: 1,
    };
    const dislike = {
      id: 'dislike',
      title: 'Sở thích uống whisky',
      text: 'Người dùng không thích uống whisky',
      vector: [1, 0, 0],
      createdAt: 2,
    };
    const hate = {
      id: 'hate',
      title: 'Sở thích uống whisky',
      text: 'Người dùng ghét uống whisky',
      vector: [1, 0, 0],
      createdAt: 3,
    };
    expect(compareMemories(like, dislike)).toMatchObject({
      duplicate: false,
      reason: 'conflict',
    });
    expect(compareMemories(like, hate)).toMatchObject({
      duplicate: false,
      reason: 'conflict',
    });
    const like2 = {
      id: 'like2',
      title: 'Thói quen uống whisky',
      text: 'Người dùng thích uống rượu whisky',
      vector: [0.85, Math.sqrt(1 - 0.85 * 0.85), 0],
      createdAt: 4,
    };
    const clusters = findDuplicateClusters([like, like2, dislike, hate]);
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual(['like', 'like2']);
  });

  it('chấp nhận trường nội dung cũ (content), vector dạng typed array/object khóa số và ghi đè đúng khi gộp', () => {
    const a = {
      id: 'legacy_1',
      type: 'memory',
      title: 'Sở thích uống Whiskey',
      content: 'Người dùng thích uống whiskey',
      vector: 'không-phải-vector',
      createdAt: 10,
    };
    const b = {
      id: 'legacy_2',
      type: 'memory',
      title: 'Sở thích uống whisky',
      content: 'Người dùng thích uống whisky',
      embedding: [1, 0, 0],
      createdAt: 20,
    };
    const clusters = findDuplicateClusters([a, b]);
    expect(clusters).toHaveLength(1);
    const merged = mergeMemoryRecords(clusters[0], { keeperId: 'legacy_1', now: 99 });
    expect(merged.item.text).toMatch(/^Người dùng thích uống (whiskey|whisky)$/);
    expect(merged.item.content).toBe(merged.item.text);
    expect(merged.item.title).toMatch(/^Sở thích uống (Whiskey|whisky)$/);

    const typedA = {
      id: 'typed_a',
      text: 'Người dùng thích uống whisky',
      vector: new Float32Array([1, 0, 0]),
    };
    const objB = {
      id: 'typed_b',
      text: 'Thích uống whisky cùng bạn bè',
      vector: { 0: 0.9, 1: Math.sqrt(1 - 0.9 * 0.9), 2: 0 },
    };
    const cmp = compareMemories(typedA, objB);
    expect(cmp.duplicate).toBe(true);
    expect(cmp.reason).toBe('lexical+semantic');
    expect(cmp.cosine).toBeCloseTo(0.9, 5);
  });
});

describe('Hồi quy dữ liệu thật v1.1.178: ba thẻ whisky exact', () => {
  const exact = [
    {
      id: 'mem_exact_1',
      title: 'Sở thích uống rượu Whisky',
      text: 'Người dùng có thói quen thường uống rượu Whisky lúc rảnh rỗi.',
      createdAt: 1,
    },
    {
      id: 'mem_exact_2',
      title: 'Sở thích uống rượu whisky',
      text: 'Người dùng có quan tâm và tìm kiếm review về rượu whisky Việt Nam Gold King.',
      createdAt: 2,
    },
    {
      id: 'mem_exact_3',
      title: 'Sở thích uống rượu whisky',
      text: "Người dùng quan tâm và có sở thích uống các loại rượu whisky như Ballantines, Red Label (Johnnie Walker) và Teacher's.",
      createdAt: 3,
    },
  ];

  it('gộp đúng 3 bản ghi exact (không vector)', () => {
    const clusters = findDuplicateClusters(exact.map(x => ({ ...x })));
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual([
      'mem_exact_1',
      'mem_exact_2',
      'mem_exact_3',
    ]);
    const merged = mergeMemoryRecords(clusters[0], { keeperId: 'mem_exact_1', now: 99 });
    for (const detail of [
      'lúc rảnh rỗi',
      'Việt Nam Gold King',
      'Ballantines',
      'Red Label',
      "Teacher's",
    ]) {
      expect(merged.item.text).toContain(detail);
    }
  });

  it('gộp đúng 3 bản ghi exact (có vector realistic)', () => {
    const withVec = exact.map((x, i) => ({
      ...x,
      vector: [0.9 - i * 0.05, 0.1 * i, 0.05],
    }));
    const clusters = findDuplicateClusters(withVec);
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual([
      'mem_exact_1',
      'mem_exact_2',
      'mem_exact_3',
    ]);
  });

  it('exact whisky không gộp với coffee', () => {
    const coffee = {
      id: 'mem_exact_coffee',
      title: 'Sở thích uống rượu cà phê',
      text: 'Người dùng thích uống cà phê đá ít đường.',
    };
    const clusters = findDuplicateClusters([...exact.map(x => ({ ...x })), coffee]);
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual([
      'mem_exact_1',
      'mem_exact_2',
      'mem_exact_3',
    ]);
  });

  it('exact whisky không gộp với không thích/ghét whisky', () => {
    const dislike = {
      id: 'mem_exact_dislike',
      title: 'Sở thích uống rượu whisky',
      text: 'Người dùng không thích uống whisky.',
    };
    const hate = {
      id: 'mem_exact_hate',
      title: 'Sở thích uống rượu whisky',
      text: 'Người dùng ghét uống whisky.',
    };
    const clusters = findDuplicateClusters([...exact.map(x => ({ ...x })), dislike, hate]);
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual([
      'mem_exact_1',
      'mem_exact_2',
      'mem_exact_3',
    ]);
  });
});

describe('Hồi quy dữ liệu thật v1.1.179: ba thẻ bia exact (số khác thuộc tính)', () => {
  const beer = [
    {
      id: 'beer_1',
      title: 'Thói quen uống bia',
      text: 'Người dùng đang cố gắng uống ít rượu bia hơn so với trước đây. Có thói quen uống 2. 5 lít bia tươi mỗi ngày',
      createdAt: 1,
    },
    {
      id: 'beer_2',
      title: 'Thói quen uống bia',
      text: 'Người dùng đã có thói quen uống bia lâu năm trong khoảng 20 năm.',
      createdAt: 2,
    },
    {
      id: 'beer_3',
      title: 'Sở thích nhậu bia',
      text: 'Người dùng có thói quen uống bia với mức độ khoảng 2 thùng cho 5 người.',
      createdAt: 3,
    },
  ];

  it('gộp đúng 3 bản ghi bia exact (không vector)', () => {
    const clusters = findDuplicateClusters(beer.map(x => ({ ...x })));
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual(['beer_1', 'beer_2', 'beer_3']);
    const merged = mergeMemoryRecords(clusters[0], { keeperId: 'beer_1', now: 99 });
    for (const detail of ['cố gắng uống ít', '2. 5 lít bia tươi', '20 năm', '2 thùng', '5 người']) {
      expect(merged.item.text.toLowerCase()).toContain(detail.toLowerCase());
    }
  });

  it('beer không gộp với coffee', () => {
    const coffee = {
      id: 'beer_coffee',
      title: 'Sở thích uống cà phê',
      text: 'Người dùng thích uống cà phê đá ít đường.',
    };
    const clusters = findDuplicateClusters([...beer.map(x => ({ ...x })), coffee]);
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual(['beer_1', 'beer_2', 'beer_3']);
  });

  it('beer không gộp với không thích/ghét bia', () => {
    const dislike = {
      id: 'beer_dislike',
      title: 'Thói quen uống bia',
      text: 'Người dùng không thích uống bia.',
    };
    const hate = {
      id: 'beer_hate',
      title: 'Sở thích nhậu bia',
      text: 'Người dùng ghét uống bia.',
    };
    const clusters = findDuplicateClusters([...beer.map(x => ({ ...x })), dislike, hate]);
    expect(clusters).toHaveLength(1);
    expect(clusters[0].map(x => x.id).sort()).toEqual(['beer_1', 'beer_2', 'beer_3']);
  });

  it('số cùng đơn vị (lít) vẫn bị chặn là mâu thuẫn', () => {
    const a = { id: 'a', title: 'Thói quen uống bia', text: 'Người dùng uống 1 lít bia mỗi ngày' };
    const b = { id: 'b', title: 'Thói quen uống bia', text: 'Người dùng uống 2 lít bia mỗi ngày' };
    expect(compareMemories(a, b).duplicate).toBe(false);
    expect(compareMemories(a, b).reason).toBe('conflict');
  });

  it('số cùng đơn vị (năm) vẫn bị chặn là mâu thuẫn', () => {
    const a = { id: 'a', title: 'Thói quen uống bia', text: 'Người dùng uống bia 20 năm' };
    const b = { id: 'b', title: 'Thói quen uống bia', text: 'Người dùng uống bia 30 năm' };
    expect(compareMemories(a, b).duplicate).toBe(false);
    expect(compareMemories(a, b).reason).toBe('conflict');
  });
});
