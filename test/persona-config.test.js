import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadPersonaConfig() {
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/persona-config.js'), 'utf8');
  eval(code);
}

const STORAGE_KEY = 'jarvis_persona_config';

describe('persona-config.js - cấu hình tính cách', () => {
  beforeEach(() => {
    loadPersonaConfig();
  });

  it('get() trả mặc định khi chưa có cấu hình', () => {
    const cfg = window.PersonaConfig.get();
    expect(cfg.identity).toBe(window.PersonaConfig.DEFAULTS.identity);
    expect(cfg.tone).toBe('');
    expect(cfg.timeRule).toBe(true);
    expect(cfg.privacyRule).toBe(true);
    expect(cfg.thinkingRule).toBe(true);
    expect(cfg.autoInject).toBe(true);
  });

  it('save() gộp một phần và lưu xuống localStorage', () => {
    const next = window.PersonaConfig.save({ tone: 'Gọi người dùng là anh' });
    expect(next.tone).toBe('Gọi người dùng là anh');
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)).tone).toBe('Gọi người dùng là anh');
    // Các field không truyền vẫn giữ nguyên
    expect(next.identity).toBe(window.PersonaConfig.DEFAULTS.identity);
  });

  it('giữ nguyên giá trị false của các quy tắc (không bị mặc định ghi đè)', () => {
    window.PersonaConfig.save({ privacyRule: false, autoInject: false });
    const cfg = window.PersonaConfig.get();
    expect(cfg.privacyRule).toBe(false);
    expect(cfg.autoInject).toBe(false);
    expect(cfg.timeRule).toBe(true);
  });

  it('JSON hỏng trong storage thì quay về mặc định, không ném lỗi', () => {
    localStorage.setItem(STORAGE_KEY, '{khong-phai-json');
    expect(window.PersonaConfig.get().identity).toBe(window.PersonaConfig.DEFAULTS.identity);
  });

  it('reset() xoá cấu hình đã lưu', () => {
    window.PersonaConfig.save({ tone: 'thân mật' });
    const cfg = window.PersonaConfig.reset();
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
    expect(cfg.tone).toBe('');
  });

  it('buildTimeRule dùng đúng mốc thời gian được truyền vào', () => {
    const rule = window.PersonaConfig.buildTimeRule(new Date(2025, 0, 15, 9, 5, 6));
    expect(rule).toContain('09:05:06');
    expect(rule).toContain('ngày 15/1/2025');
    expect(rule).toContain('Thứ Tư');
    expect(rule).toContain('NĂM 2025');
    // Ví dụ tính tuổi phải bám mốc hiện tại, không phải năm huấn luyện
    expect(rule).toContain('1 năm 0 tháng');
    expect(rule).toContain('12 tháng');
  });

  it('buildToneRule rỗng khi không có phong cách', () => {
    expect(window.PersonaConfig.buildToneRule('')).toBe('');
    expect(window.PersonaConfig.buildToneRule('   ')).toBe('');
    const rule = window.PersonaConfig.buildToneRule('xưng "mình", gọi "bạn"');
    expect(rule).toContain('[PHONG CÁCH');
    expect(rule).toContain('xưng "mình", gọi "bạn"');
  });

  it('buildPrivacyRule và buildThinkingRule luôn có nội dung', () => {
    expect(window.PersonaConfig.buildPrivacyRule()).toContain('đời tư');
    expect(window.PersonaConfig.buildThinkingRule()).toContain('THINKING');
  });

  it('buildCard chèn danh tính + quy tắc khi bật autoInject', () => {
    const card = window.PersonaConfig.buildCard({
      identity: 'Jarvis thử nghiệm',
      tone: 'ngắn gọn',
      autoInject: true,
    });
    expect(card).toContain('[THẺ TÍNH CÁCH');
    expect(card).toContain('Danh tính: Jarvis thử nghiệm');
    expect(card).toContain('Xưng hô & phong cách: ngắn gọn');
    expect(card).toContain('Quy tắc bắt buộc');
  });

  it('buildCard trả rỗng khi tắt autoInject', () => {
    expect(window.PersonaConfig.buildCard({ autoInject: false })).toBe('');
  });

  it('buildCard không tự nhận danh tính khi phiên đã có System Instruction riêng', () => {
    const card = window.PersonaConfig.buildCard(
      { identity: 'X', autoInject: true },
      { hasCustomSI: true }
    );
    expect(card).not.toContain('Danh tính:');
    expect(card).toContain('Quy tắc bắt buộc');
  });

  it('buildCard cắt bớt danh tính (600) và phong cách (400)', () => {
    const card = window.PersonaConfig.buildCard({
      identity: 'A'.repeat(700),
      tone: 'B'.repeat(500),
      autoInject: true,
    });
    expect(card).toContain('A'.repeat(600));
    expect(card).not.toContain('A'.repeat(601));
    expect(card).toContain('B'.repeat(400));
    expect(card).not.toContain('B'.repeat(401));
  });

  it('buildCard bỏ dòng quy tắc khi tắt cả ba quy tắc', () => {
    const card = window.PersonaConfig.buildCard({
      identity: 'Jarvis',
      autoInject: true,
      timeRule: false,
      privacyRule: false,
      thinkingRule: false,
    });
    expect(card).not.toContain('Quy tắc bắt buộc');
    expect(card).toContain('Danh tính: Jarvis');
  });
});
