import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

function loadGlobals() {
  const code = fs.readFileSync(path.resolve(process.cwd(), 'js/globals.js'), 'utf8');
  eval(code);
}

function makeModal() {
  document.body.innerHTML = `
    <div id="settings-modal" class="modal-box">
      <fieldset class="settings-group collapsible-section">
        <legend>🔤 Kích thước chữ tin nhắn</legend>
        <div><input type="range" id="x" /></div>
      </fieldset>
      <fieldset class="settings-group">
        <legend>Không gập (không có class collapsible-section)</legend>
        <p>nội dung</p>
      </fieldset>
    </div>`;
}

describe('globals.js — section thu gọn trong Cài đặt', () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.innerHTML = '';
    if (typeof window.matchMedia !== 'function') {
      window.matchMedia = () => ({
        matches: false,
        addEventListener() {},
        removeEventListener() {},
      });
    }
  });

  it('bọc nội dung fieldset vào .collapsible-content-wrapper và gắn handler cho legend', () => {
    makeModal();
    loadGlobals();
    window.initCollapsibleSections();

    const fieldset = document.querySelector('fieldset.collapsible-section');
    const legend = fieldset.querySelector('legend');
    const wrapper = fieldset.querySelector('.collapsible-content-wrapper');

    expect(wrapper).toBeTruthy();
    expect(fieldset.dataset.collapsibleInit).toBe('1');
    expect(legend.classList.contains('collapsible-header')).toBe(true);
    expect(typeof legend.onclick).toBe('function');
    expect(legend.querySelector('.section-toggle-icon')).toBeTruthy();
    // Chỉ fieldset opt-in mới bị bọc
    expect(document.querySelectorAll('.collapsible-content-wrapper').length).toBe(1);
  });

  it('mặc định đóng khi chưa có trạng thái lưu', () => {
    makeModal();
    loadGlobals();
    window.initCollapsibleSections();

    const fieldset = document.querySelector('fieldset.collapsible-section');
    const legend = fieldset.querySelector('legend');
    const wrapper = fieldset.querySelector('.collapsible-content-wrapper');

    expect(wrapper.classList.contains('collapsed')).toBe(true);
    expect(wrapper.style.maxHeight).toBe('0px');
    expect(legend.getAttribute('aria-expanded')).toBe('false');
    expect(legend.querySelector('.section-toggle-icon').style.transform).toBe('rotate(-90deg)');
  });

  it('click legend: mở (collapsed false) rồi gập lại được, trạng thái lưu localStorage', () => {
    makeModal();
    loadGlobals();
    window.initCollapsibleSections();

    const fieldset = document.querySelector('fieldset.collapsible-section');
    const legend = fieldset.querySelector('legend');
    const wrapper = fieldset.querySelector('.collapsible-content-wrapper');
    const sectionId = fieldset.id;

    // Mở
    legend.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    expect(wrapper.classList.contains('collapsed')).toBe(false);
    expect(wrapper.style.maxHeight).not.toBe('0px');
    expect(legend.getAttribute('aria-expanded')).toBe('true');
    expect(legend.querySelector('.section-toggle-icon').style.transform).toBe('rotate(0deg)');
    expect(localStorage.getItem('jarvis_section_collapsed_' + sectionId)).toBe('0');

    // Gập lại
    legend.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    expect(wrapper.classList.contains('collapsed')).toBe(true);
    expect(wrapper.style.maxHeight).toBe('0px');
    expect(legend.getAttribute('aria-expanded')).toBe('false');
    expect(legend.querySelector('.section-toggle-icon').style.transform).toBe('rotate(-90deg)');
    expect(localStorage.getItem('jarvis_section_collapsed_' + sectionId)).toBe('1');
  });

  it('click vào input bên trong legend không toggle panel', () => {
    makeModal();
    loadGlobals();
    window.initCollapsibleSections();

    const fieldset = document.querySelector('fieldset.collapsible-section');
    const legend = fieldset.querySelector('legend');
    const wrapper = fieldset.querySelector('.collapsible-content-wrapper');
    const input = document.createElement('input');
    legend.appendChild(input);

    input.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    // Click vào input không toggle; trạng thái ban đầu là đóng (mặc định)
    expect(wrapper.classList.contains('collapsed')).toBe(true);
  });

  it('khôi phục trạng thái đã lưu: section gập ngay khi init và vẫn mở lại được', () => {
    makeModal();
    loadGlobals();
    window.initCollapsibleSections();

    const fieldset = document.querySelector('fieldset.collapsible-section');
    const sectionId = fieldset.id;
    localStorage.setItem('jarvis_section_collapsed_' + sectionId, '1');
    // init lại trên DOM mới để mô phỏng mở lại app
    makeModal();
    window.initCollapsibleSections();

    const fs2 = document.querySelector('fieldset.collapsible-section');
    const legend2 = fs2.querySelector('legend');
    const wrapper2 = fs2.querySelector('.collapsible-content-wrapper');
    expect(wrapper2.classList.contains('collapsed')).toBe(true);
    expect(wrapper2.style.maxHeight).toBe('0px');

    legend2.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    expect(wrapper2.classList.contains('collapsed')).toBe(false);
  });

  it('accordion: mở section này đóng section khác và nhớ section đang mở', () => {
    document.body.innerHTML = `
      <div id="settings-modal" class="modal-box">
        <fieldset class="settings-group collapsible-section"><legend>A</legend><div><input id="a"/></div></fieldset>
        <fieldset class="settings-group collapsible-section"><legend>B</legend><div><input id="b"/></div></fieldset>
      </div>`;
    localStorage.clear();
    loadGlobals();
    window.initCollapsibleSections();

    const [fsA, fsB] = Array.from(document.querySelectorAll('fieldset.collapsible-section'));
    const legendA = fsA.querySelector('legend');
    const wrapperA = fsA.querySelector('.collapsible-content-wrapper');
    const legendB = fsB.querySelector('legend');
    const wrapperB = fsB.querySelector('.collapsible-content-wrapper');

    legendA.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    expect(wrapperA.classList.contains('collapsed')).toBe(false);
    expect(wrapperB.classList.contains('collapsed')).toBe(true);

    legendB.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    expect(wrapperB.classList.contains('collapsed')).toBe(false);
    expect(wrapperA.classList.contains('collapsed')).toBe(true);
    expect(localStorage.getItem('jarvis_settings_last_open_section')).toBe(fsB.id);
  });
});
