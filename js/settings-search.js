/* ==========================================================================
   Jarvis AI - Settings search/filter pure logic (P2 compact settings)
   Case/diacritic-insensitive Vietnamese matching for the Settings modal.
   No DOM dependency -> unit-testable.
   ========================================================================== */

export function normalizeSearchText(value) {
  let t = String(value == null ? '' : value);
  try {
    t = t.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  } catch (_) {}
  t = t.replace(/đ/g, 'd').replace(/Đ/g, 'D');
  return t.toLowerCase().replace(/\s+/g, ' ').trim();
}

// Aliases for callers/tests using different naming.
export const normalizeSettingsSearchText = normalizeSearchText;
export const normalizeVietnamese = normalizeSearchText;
export const normalizeVi = normalizeSearchText;
export const foldDiacritics = normalizeSearchText;
export const stripDiacritics = normalizeSearchText;
export const normalize = normalizeSearchText;

function collectSectionText(section) {
  if (section == null) return '';
  if (typeof section === 'string' || typeof section === 'number' || typeof section === 'boolean') {
    return String(section);
  }
  if (Array.isArray(section)) {
    return section.map(collectSectionText).join(' ');
  }
  if (typeof section === 'object') {
    const parts = [];
    const keys = [
      'title',
      'legend',
      'label',
      'name',
      'header',
      'text',
      'content',
      'description',
      'keywords',
      'value',
    ];
    for (const key of keys) {
      if (Object.prototype.hasOwnProperty.call(section, key) && section[key] != null) {
        parts.push(collectSectionText(section[key]));
      }
    }
    if (Array.isArray(section.labels)) {
      parts.push(section.labels.map(collectSectionText).join(' '));
    }
    if (Array.isArray(section.fields)) {
      parts.push(section.fields.map(collectSectionText).join(' '));
    }
    if (parts.length === 0) {
      parts.push(Object.values(section).map(collectSectionText).join(' '));
    }
    return parts.join(' ');
  }
  return '';
}

export function sectionMatches(section, query) {
  const q = normalizeSearchText(query);
  if (!q) return true;
  const text = normalizeSearchText(collectSectionText(section));
  if (!text) return false;
  if (text.includes(q)) return true;
  const tokens = q.split(' ').filter(Boolean);
  return tokens.length > 0 && tokens.every(tok => text.includes(tok));
}

export const sectionMatchesQuery = sectionMatches;
export const sectionMatchesSearch = sectionMatches;
export const matchesSection = sectionMatches;
export const settingsSectionMatches = sectionMatches;
export const isSectionMatching = sectionMatches;

export function filterSections(sections, query) {
  if (!Array.isArray(sections)) return [];
  const q = normalizeSearchText(query);
  if (!q) return sections.slice();
  return sections.filter(section => sectionMatches(section, q));
}

export const filterSettingsSections = filterSections;
export const filterMatchingSections = filterSections;

if (typeof window !== 'undefined') {
  window.normalizeSearchText = normalizeSearchText;
  window.normalizeSettingsSearchText = normalizeSearchText;
  window.foldDiacritics = normalizeSearchText;
  window.stripDiacritics = normalizeSearchText;
  window.sectionMatches = sectionMatches;
  window.sectionMatchesQuery = sectionMatches;
  window.sectionMatchesSearch = sectionMatches;
  window.matchesSection = sectionMatches;
  window.settingsSectionMatches = sectionMatches;
  window.filterSections = filterSections;
  window.filterSettingsSections = filterSections;
}

export default {
  normalizeSearchText,
  normalizeSettingsSearchText,
  normalizeVietnamese,
  normalizeVi,
  foldDiacritics,
  stripDiacritics,
  normalize,
  sectionMatches,
  sectionMatchesQuery,
  sectionMatchesSearch,
  matchesSection,
  settingsSectionMatches,
  isSectionMatching,
  filterSections,
  filterSettingsSections,
  filterMatchingSections,
};
