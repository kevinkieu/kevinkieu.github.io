import 'fake-indexeddb/auto';
import { describe, it, expect, beforeAll, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

import dedup from '../js/rag/memory-dedup.js';

let loadCount = 0;
let ragLoaded = false;

function installGenAIMock() {
  window.GoogleGenAI = class {
    constructor() {
      this.models = {
        embedContent: async ({ contents }) => {
          const text = Array.isArray(contents) ? contents.join(' ') : String(contents || '');
          return { embedding: { values: [text.length % 7, 1, 2] } };
        },
      };
    }
  };
}

function installBrowserMocks() {
  window.localStorage.setItem('jarvis_api_1', 'test-key');
  window.ls = window.localStorage;
  window.showToast = vi.fn();
  window.appConfirm = vi.fn().mockResolvedValue(true);
  window.JarvisMemoryDedup = dedup;
  window.deobfuscateKey = k => k.replace(/^JVENC_|^ENC_/, 'DEOBF_');
  // Lazy loader starts "not ready": GoogleGenAI absent until ensure is called.
  delete window.GoogleGenAI;
  window.ensureGoogleGenAI = vi.fn(async () => {
    loadCount++;
    installGenAIMock();
    return window.GoogleGenAI;
  });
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
  installBrowserMocks();
  loadRag();
});

beforeEach(async () => {
  loadCount = 0;
  delete window.GoogleGenAI;
  window.ensureGoogleGenAI = vi.fn(async () => {
    loadCount++;
    installGenAIMock();
    return window.GoogleGenAI;
  });
  localStorage.clear();
  localStorage.setItem('jarvis_api_1', 'test-key');
  window.ls = localStorage;
  if (window.JarvisRAG && typeof window.JarvisRAG.clearAll === 'function') {
    await window.JarvisRAG.clearAll();
  }
  document.body.innerHTML = '';
  vi.clearAllMocks();
});

describe('RAG editMemory lazy-loads GoogleGenAI', () => {
  it('triggers ensureGoogleGenAI and saves update when SDK not loaded yet', async () => {
    // Add a memory first (ensure will load SDK).
    const first = await window.JarvisRAG.addMemory({
      title: 'Ghi nhớ',
      text: 'Nội dung cũ',
      category: 'personal',
    });
    expect(first).toBeTruthy();
    const id = first.id;

    // Simulate "modal opened before any chat": SDK not loaded.
    delete window.GoogleGenAI;
    loadCount = 0;

    // Prepare card DOM for editMemory.
    const card = document.createElement('div');
    card.id = `card-${id}`;
    document.body.appendChild(card);

    await window.JarvisRAG.editMemory(id);
    // editMemory rendered inputs; change text.
    const textInput = document.getElementById(`edit-text-${id}`);
    expect(textInput).toBeTruthy();
    textInput.value = 'Nội dung mới';

    const saveBtn = document.getElementById(`btn-save-edit-${id}`);
    expect(saveBtn).toBeTruthy();
    saveBtn.click();

    // Wait for async save handler.
    await new Promise(r => setTimeout(r, 100));

    expect(window.ensureGoogleGenAI).toHaveBeenCalled();
    expect(loadCount).toBeGreaterThan(0);
    // Success toast.
    expect(window.showToast).toHaveBeenCalled();

    const items = await window.JarvisRAG.getAllKnowledge('memory');
    const updated = items.find(x => x.id === id);
    expect(updated).toBeTruthy();
    expect(updated.text).toBe('Nội dung mới');
  });

  it('shows error and resets button when lazy load genuinely fails', async () => {
    const first = await window.JarvisRAG.addMemory({
      title: 'Ghi nhớ',
      text: 'Nội dung cũ',
      category: 'personal',
    });
    const id = first.id;

    delete window.GoogleGenAI;
    // Make lazy loader fail.
    window.ensureGoogleGenAI = vi.fn(async () => {
      loadCount++;
      throw new Error('network down');
    });

    const card = document.createElement('div');
    card.id = `card-${id}`;
    document.body.appendChild(card);

    await window.JarvisRAG.editMemory(id);
    const textInput = document.getElementById(`edit-text-${id}`);
    textInput.value = 'Nội dung mới';
    const saveBtn = document.getElementById(`btn-save-edit-${id}`);
    saveBtn.click();

    await new Promise(r => setTimeout(r, 100));

    expect(window.showToast).toHaveBeenCalled();
    // Button re-enabled with original label.
    expect(saveBtn.disabled).toBe(false);
    expect(saveBtn.innerText).toBe('💾 Lưu cập nhật');
  });
});
