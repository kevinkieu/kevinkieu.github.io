import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadModule(relativePath) {
  const code = fs.readFileSync(path.resolve(process.cwd(), relativePath), 'utf8');
  eval(code);
}

describe('color-tags.js', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div id="session-color-picker">
        <span class="color-chip-btn" data-color="#2563eb"></span>
        <span class="color-chip-btn" data-color="#ef4444"></span>
        <span class="color-chip-btn" data-color="none"></span>
      </div>`;
    loadModule('js/color-tags.js');
  });

  it('đánh dấu active đúng màu của phiên đang mở', () => {
    window.sessions = [{ id: 's1', color: '#ef4444' }];
    window.activeId = 's1';
    window.updateColorPickerUI();
    const chips = [...document.querySelectorAll('#session-color-picker .color-chip-btn')];
    expect(chips.find(c => c.dataset.color === '#ef4444').classList.contains('active')).toBe(true);
    expect(chips.find(c => c.dataset.color === '#2563eb').classList.contains('active')).toBe(false);
  });

  it('phiên không có màu thì chip "none" được active', () => {
    window.sessions = [{ id: 's2' }];
    window.activeId = 's2';
    window.updateColorPickerUI();
    const noneChip = document.querySelector('.color-chip-btn[data-color="none"]');
    expect(noneChip.classList.contains('active')).toBe(true);
  });
});
