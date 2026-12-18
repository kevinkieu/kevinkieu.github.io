import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadPersonaStore() {
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/persona-store.js'), 'utf8');
  eval(code);
}

function loadPersonaConfig() {
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/persona-config.js'), 'utf8');
  eval(code);
}

const STORAGE_KEY = 'jarvis_personas_v1';
const ACTIVE_KEY = 'jarvis_active_persona_id';

describe('persona-store.js - Persona Store', () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset window.JarvisPersonaStore
    window.JarvisPersonaStore = undefined;
    loadPersonaStore();
    loadPersonaConfig();
  });

  describe('Default persona', () => {
    it('tạo default persona khi chưa có dữ liệu', () => {
      const all = window.JarvisPersonaStore.getAll();
      expect(all.default).toBeDefined();
      expect(all.default.id).toBe('default');
      expect(all.default.name).toBe('Jarvis AI');
      expect(all.default.avatarEmoji).toBe('✨');
      expect(all.default.systemPrompt).toContain('Jarvis AI');
    });

    it('getActive() trả về default persona', () => {
      const active = window.JarvisPersonaStore.getActive();
      expect(active.id).toBe('default');
      expect(active.name).toBe('Jarvis AI');
    });

    it('getActiveId() trả về "default"', () => {
      expect(window.JarvisPersonaStore.getActiveId()).toBe('default');
    });
  });

  describe('CRUD operations', () => {
    it('createPersona() tạo nhân vật mới với ID duy nhất', () => {
      const p1 = window.JarvisPersonaStore.createPersona({ name: 'Test 1' });
      const p2 = window.JarvisPersonaStore.createPersona({ name: 'Test 2' });
      expect(p1.id).not.toBe(p2.id);
      expect(p1.id.startsWith('p_')).toBe(true);
      expect(p1.name).toBe('Test 1');
      expect(p2.name).toBe('Test 2');
    });

    it('createPersona() áp dụng mặc định cho các field không truyền', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'Test' });
      expect(p.avatarEmoji).toBe('🤖');
      expect(p.systemPrompt).toContain('Jarvis AI');
      expect(p.timeRule).toBe(true);
      expect(p.privacyRule).toBe(true);
      expect(p.thinkingRule).toBe(true);
      expect(p.autoInject).toBe(true);
    });

    it('updatePersona() cập nhật các field cho phép', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'Original' });
      const updated = window.JarvisPersonaStore.updatePersona(p.id, {
        name: 'Updated',
        tone: 'ngắn gọn',
      });
      expect(updated.name).toBe('Updated');
      expect(updated.tone).toBe('ngắn gọn');
      expect(updated.updatedAt).toBeGreaterThanOrEqual(p.updatedAt);
    });

    it('updatePersona() không cho sửa ID và createdAt', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'Test' });
      const originalId = p.id;
      const originalCreated = p.createdAt;
      window.JarvisPersonaStore.updatePersona(p.id, { id: 'hacked', createdAt: 0, name: 'New' });
      const all = window.JarvisPersonaStore.getAll();
      expect(all[originalId].id).toBe(originalId);
      expect(all[originalId].createdAt).toBe(originalCreated);
      expect(all[originalId].name).toBe('New');
    });

    it('deletePersona() xoá nhân vật tùy chỉnh', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'To Delete' });
      const result = window.JarvisPersonaStore.deletePersona(p.id);
      expect(result).toBe(true);
      const all = window.JarvisPersonaStore.getAll();
      expect(all[p.id]).toBeUndefined();
    });

    it('deletePersona() không xoá được default persona', () => {
      const result = window.JarvisPersonaStore.deletePersona('default');
      expect(result).toBe(false);
      const all = window.JarvisPersonaStore.getAll();
      expect(all.default).toBeDefined();
    });

    it('deletePersona() chuyển active về default khi xoá persona đang active', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'Active' });
      window.JarvisPersonaStore.setActiveId(p.id);
      expect(window.JarvisPersonaStore.getActiveId()).toBe(p.id);
      window.JarvisPersonaStore.deletePersona(p.id);
      expect(window.JarvisPersonaStore.getActiveId()).toBe('default');
    });
  });

  describe('Active persona switching', () => {
    it('setActiveId() chuyển đổi active persona', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'Test Persona' });
      const result = window.JarvisPersonaStore.setActiveId(p.id);
      expect(result).toBe(true);
      expect(window.JarvisPersonaStore.getActiveId()).toBe(p.id);
      expect(window.JarvisPersonaStore.getActive().name).toBe('Test Persona');
    });

    it('setActiveId() trả về false cho ID không tồn tại', () => {
      const result = window.JarvisPersonaStore.setActiveId('non-existent');
      expect(result).toBe(false);
      expect(window.JarvisPersonaStore.getActiveId()).toBe('default');
    });
  });

  describe('Avatar handling', () => {
    it('setPersonaAvatar() lưu avatar data URL', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'Test' });
      const dataUrl = 'data:image/png;base64,test';
      const result = window.JarvisPersonaStore.setPersonaAvatar(p.id, dataUrl);
      expect(result).toBe(true);
      const all = window.JarvisPersonaStore.getAll();
      expect(all[p.id].avatarImage).toBe(dataUrl);
    });

    it('removePersonaAvatar() xoá avatar', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'Test' });
      window.JarvisPersonaStore.setPersonaAvatar(p.id, 'data:image/png;base64,test');
      window.JarvisPersonaStore.removePersonaAvatar(p.id);
      const all = window.JarvisPersonaStore.getAll();
      expect(all[p.id].avatarImage).toBeNull();
    });
  });

  describe('buildSystemPromptFromPersona', () => {
    it('trả về cấu hình từ active persona', () => {
      const p = window.JarvisPersonaStore.createPersona({
        name: 'Custom',
        systemPrompt: 'Bạn là test bot',
        tone: 'xưng "tôi"',
        timeRule: false,
        privacyRule: true,
        thinkingRule: true,
        autoInject: false,
      });
      window.JarvisPersonaStore.setActiveId(p.id);

      const cfg = window.JarvisPersonaStore.buildSystemPromptFromPersona();
      expect(cfg.identity).toBe('Bạn là test bot');
      expect(cfg.tone).toBe('xưng "tôi"');
      expect(cfg.timeRule).toBe(false);
      expect(cfg.privacyRule).toBe(true);
      expect(cfg.thinkingRule).toBe(true);
      expect(cfg.autoInject).toBe(false);
    });
  });

  describe('Migration from legacy', () => {
    it('di chuyển từ jarvis_persona_config cũ', () => {
      localStorage.setItem(
        'jarvis_persona_config',
        JSON.stringify({
          identity: 'Legacy Jarvis',
          tone: 'legacy tone',
          timeRule: false,
        })
      );
      localStorage.setItem('jarvis_persona_profile', JSON.stringify({ name: 'Legacy Name' }));

      // Reload to trigger migration
      window.JarvisPersonaStore = undefined;
      loadPersonaStore();

      const active = window.JarvisPersonaStore.getActive();
      expect(active.systemPrompt).toBe('Legacy Jarvis');
      expect(active.tone).toBe('legacy tone');
      expect(active.timeRule).toBe(false);
      expect(active.name).toBe('Legacy Name');
    });

    it('không ghi đè nếu đã có default persona tùy chỉnh', () => {
      localStorage.setItem(
        'jarvis_personas_v1',
        JSON.stringify({
          default: {
            id: 'default',
            name: 'Existing',
            avatarEmoji: '✨',
            systemPrompt: 'Existing prompt',
            tone: '',
            timeRule: true,
            privacyRule: true,
            thinkingRule: true,
            autoInject: true,
            createdAt: Date.now(),
            updatedAt: Date.now(),
          },
        })
      );
      localStorage.setItem(
        'jarvis_persona_config',
        JSON.stringify({
          identity: 'Should not apply',
        })
      );

      window.JarvisPersonaStore = undefined;
      loadPersonaStore();

      const active = window.JarvisPersonaStore.getActive();
      expect(active.systemPrompt).toBe('Existing prompt');
      expect(active.name).toBe('Existing');
    });
  });

  describe('PersonaConfig integration', () => {
    it('PersonaConfig.get() đọc từ active persona', () => {
      const p = window.JarvisPersonaStore.createPersona({
        name: 'Test',
        systemPrompt: 'Prompt from persona',
        tone: 'persona tone',
        timeRule: false,
      });
      window.JarvisPersonaStore.setActiveId(p.id);

      const cfg = window.PersonaConfig.get();
      expect(cfg.identity).toBe('Prompt from persona');
      expect(cfg.tone).toBe('persona tone');
      expect(cfg.timeRule).toBe(false);
    });

    it('PersonaConfig.save() cập nhật active persona', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'Test' });
      window.JarvisPersonaStore.setActiveId(p.id);

      window.PersonaConfig.save({ tone: 'new tone from config' });

      const active = window.JarvisPersonaStore.getActive();
      expect(active.tone).toBe('new tone from config');
      // Legacy key also updated for sync compatibility
      expect(localStorage.getItem('jarvis_persona_config')).toContain('new tone from config');
    });

    it('PersonaConfig.reset() reset active persona về mặc định', () => {
      const p = window.JarvisPersonaStore.createPersona({
        name: 'Test',
        systemPrompt: 'Custom prompt',
        tone: 'custom tone',
      });
      window.JarvisPersonaStore.setActiveId(p.id);

      window.PersonaConfig.reset();

      const active = window.JarvisPersonaStore.getActive();
      expect(active.systemPrompt).toBe(window.PersonaConfig.DEFAULTS.identity);
      expect(active.tone).toBe('');
      expect(active.timeRule).toBe(true);
    });
  });

  describe('Persistence', () => {
    it('dữ liệu lưu lại sau reload', () => {
      const p = window.JarvisPersonaStore.createPersona({ name: 'Persistent' });
      window.JarvisPersonaStore.setActiveId(p.id);

      // Simulate reload
      window.JarvisPersonaStore = undefined;
      loadPersonaStore();

      const all = window.JarvisPersonaStore.getAll();
      expect(all[p.id].name).toBe('Persistent');
      expect(window.JarvisPersonaStore.getActiveId()).toBe(p.id);
    });
  });
});

describe('persona-store.js - persona list avatar rendering', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '';
    window.JarvisPersonaStore = undefined;
    loadPersonaStore();
    loadPersonaConfig();
  });

  it('renders uploaded avatar image in list when present', async () => {
    const container = document.createElement('div');
    container.id = 'persona-list-container';
    document.body.appendChild(container);

    const p = window.JarvisPersonaStore.createPersona({ name: 'Batman' });
    window.JarvisPersonaStore.setPersonaAvatar(p.id, 'data:image/png;base64,BATMAN');

    await window.JarvisPersonaStore.renderPersonaList();

    expect(container.innerHTML).toContain('<img');
    expect(container.innerHTML).toContain('data:image/png;base64,BATMAN');
    expect(container.querySelector('.persona-avatar img')).not.toBeNull();
  });

  it('falls back to emoji when no avatar image', async () => {
    const container = document.createElement('div');
    container.id = 'persona-list-container';
    document.body.appendChild(container);

    window.JarvisPersonaStore.createPersona({ name: 'NoImg', avatarEmoji: '🤖' });

    await window.JarvisPersonaStore.renderPersonaList();

    const img = container.querySelector('.persona-avatar img');
    expect(img).toBeNull();
    expect(container.textContent).toContain('🤖');
  });

  it('loads avatar from IndexedDB when not cached in localStorage', async () => {
    const p = window.JarvisPersonaStore.createPersona({ name: 'DbAvatar' });
    // Simulate local-only: store in IndexedDB but clear localStorage avatarImage
    window.JarvisPersonaStore.setPersonaAvatar(p.id, 'data:image/png;base64,DBIMG');
    await new Promise(r => setTimeout(r, 50));
    const all = window.JarvisPersonaStore.getAll();
    all[p.id].avatarImage = null;
    localStorage.setItem('jarvis_personas_v1', JSON.stringify(all));

    // reload store (IndexedDB persists)
    window.JarvisPersonaStore = undefined;
    loadPersonaStore();
    loadPersonaConfig();

    const container2 = document.createElement('div');
    container2.id = 'persona-list-container';
    document.body.appendChild(container2);

    await window.JarvisPersonaStore.renderPersonaList();
    expect(container2.innerHTML).toContain('data:image/png;base64,DBIMG');
  });
});
