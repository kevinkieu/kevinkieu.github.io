import { describe, it, expect } from 'vitest';
import {
  normalizeSearchText,
  normalizeSettingsSearchText,
  sectionMatches,
  settingsSectionMatches,
  filterSections,
  filterSettingsSections,
} from '../js/settings-search.js';

describe('settings-search pure logic', () => {
  it('normalizeSearchText strips diacritics and case', () => {
    expect(normalizeSearchText('Cỡ chữ')).toBe('co chu');
    expect(normalizeSearchText('  API Key  ')).toBe('api key');
    expect(normalizeSearchText('Đường')).toBe('duong');
    expect(normalizeSettingsSearchText('Cỡ chữ')).toBe('co chu');
  });

  it('sectionMatches: "co chu" matches "Cỡ chữ"', () => {
    expect(sectionMatches({ title: '🔤 Hiển thị tin nhắn', labels: ['Cỡ chữ'] }, 'co chu')).toBe(
      true
    );
  });

  it('sectionMatches: "key" matches API key groups', () => {
    expect(sectionMatches({ title: '🔑 10 Google API Keys', labels: ['API Key'] }, 'key')).toBe(
      true
    );
    expect(sectionMatches({ title: '🎨 Màu nhấn', labels: ['Màu tùy chỉnh'] }, 'key')).toBe(false);
  });

  it('sectionMatches: empty query matches all', () => {
    expect(sectionMatches({ title: 'Anything' }, '')).toBe(true);
    expect(sectionMatches({ title: 'Anything' }, '   ')).toBe(true);
  });

  it('sectionMatches: token order flexible', () => {
    expect(sectionMatches({ title: 'Hiển thị tin nhắn', labels: ['Cỡ chữ'] }, 'chu co')).toBe(true);
  });

  it('filterSections returns only matching', () => {
    const sections = [
      { title: 'Hiển thị tin nhắn', labels: ['Cỡ chữ'] },
      { title: 'Màu nhấn giao diện' },
    ];
    expect(filterSections(sections, 'co chu')).toHaveLength(1);
    expect(filterSettingsSections(sections, 'zzz')).toHaveLength(0);
  });

  it('settingsSectionMatches alias works', () => {
    expect(settingsSectionMatches('Cỡ chữ', 'co chu')).toBe(true);
  });
});
