/* ==========================================================================
   Jarvis AI - Medication recurrence pure logic (js/medication-recurrence.js)
   Hỗ trợ: once | daily | interval (mỗi N ngày) | weekdays (Mon-Sun).
   Không phụ thuộc DOM → unit-testable và dùng chung với js/medication.js.
   Dữ liệu cũ không có recurrenceType được coi là daily (hành vi giữ nguyên).
   ========================================================================== */

export const RECURRENCE_TYPES = ['daily', 'once', 'interval', 'weekdays'];

export const WEEKDAY_LABELS_VI = {
  1: 'Thứ 2',
  2: 'Thứ 3',
  3: 'Thứ 4',
  4: 'Thứ 5',
  5: 'Thứ 6',
  6: 'Thứ 7',
  7: 'Chủ nhật',
};

export function normalizeRecurrenceType(value) {
  return RECURRENCE_TYPES.includes(value) ? value : 'daily';
}

export function getRecurrenceType(med) {
  return normalizeRecurrenceType(med && med.recurrenceType);
}

export function parseTime(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return null;
  const parts = timeStr.split(':');
  if (parts.length !== 2) return null;
  const hour = parseInt(parts[0].trim(), 10);
  const minute = parseInt(parts[1].trim(), 10);
  if (
    Number.isNaN(hour) ||
    Number.isNaN(minute) ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  ) {
    return null;
  }
  return { hour, minute };
}

export function parseDateStr(dateStr) {
  if (typeof dateStr !== 'string') return null;
  const m = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const year = parseInt(m[1], 10);
  const month = parseInt(m[2], 10);
  const day = parseInt(m[3], 10);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const check = new Date(year, month - 1, day);
  if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) {
    return null;
  }
  return { year, month, day };
}

export function formatYmd(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateDisplayVi(dateStr) {
  const p = parseDateStr(dateStr);
  if (!p) return dateStr || '';
  return `${String(p.day).padStart(2, '0')}/${String(p.month).padStart(2, '0')}/${p.year}`;
}

export function toEpochDay(year, month, day) {
  return Math.floor(Date.UTC(year, month - 1, day) / 86400000);
}

export function dateToEpochDay(date) {
  return toEpochDay(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

export function isoWeekdayOfDate(date) {
  const jsDay = date.getDay(); // 0 = Chủ nhật, 1 = Thứ 2 ... 6 = Thứ 7
  return jsDay === 0 ? 7 : jsDay;
}

export function normalizeWeekdays(list) {
  if (!Array.isArray(list)) return [];
  const set = new Set();
  list.forEach(v => {
    const n = Number(v);
    if (Number.isInteger(n) && n >= 1 && n <= 7) set.add(n);
  });
  return Array.from(set).sort((a, b) => a - b);
}

function resolveIntervalConfig(med) {
  const n = parseInt(med && med.intervalDays, 10);
  const start = parseDateStr(med && med.startDate);
  if (!Number.isInteger(n) || n < 1 || !start) return null;
  return { intervalDays: n, start };
}

function resolveWeekdays(med) {
  const wds = normalizeWeekdays(med && med.weekdays);
  return wds.length ? wds : null;
}

function dateAtLocal(y, m, d, hour, minute) {
  return new Date(y, m - 1, d, hour, minute, 0, 0);
}

/**
 * Kiểm tra thuốc có lịch uống vào ngày cụ thể hay không.
 * @param {object} med
 * @param {string|Date} dateInput 'YYYY-MM-DD' hoặc Date local
 */
export function isScheduledOnDate(med, dateInput) {
  const type = getRecurrenceType(med);
  let y;
  let m;
  let d;
  if (dateInput instanceof Date) {
    y = dateInput.getFullYear();
    m = dateInput.getMonth() + 1;
    d = dateInput.getDate();
  } else {
    const p = parseDateStr(dateInput);
    if (!p) return false;
    y = p.year;
    m = p.month;
    d = p.day;
  }

  if (type === 'once') {
    const p = parseDateStr(med && med.onceDate);
    if (!p) return true; // dữ liệu lỗi → an toàn như daily
    return p.year === y && p.month === m && p.day === d;
  }

  if (type === 'interval') {
    const cfg = resolveIntervalConfig(med);
    if (!cfg) return true;
    const diff = toEpochDay(y, m, d) - toEpochDay(cfg.start.year, cfg.start.month, cfg.start.day);
    return diff >= 0 && diff % cfg.intervalDays === 0;
  }

  if (type === 'weekdays') {
    const wds = resolveWeekdays(med);
    if (!wds) return true;
    const jsDay = new Date(y, m - 1, d).getDay();
    const iso = jsDay === 0 ? 7 : jsDay;
    return wds.includes(iso);
  }

  return true; // daily
}

/**
 * Tính lần nhắc kế tiếp (epoch millis) cho 1 (med, timeStr) sau mốc now.
 * Trả về null nếu không còn lần nào (once đã qua / dữ liệu không hợp lệ).
 */
export function calculateNextOccurrence(med, timeStr, nowMs = Date.now()) {
  const t = parseTime(timeStr);
  if (!t) return null;
  const now = new Date(nowMs);
  const type = getRecurrenceType(med);

  if (type === 'once') {
    const p = parseDateStr(med && med.onceDate);
    if (!p) return null;
    const cand = dateAtLocal(p.year, p.month, p.day, t.hour, t.minute).getTime();
    return cand > nowMs ? cand : null;
  }

  if (type === 'interval') {
    const cfg = resolveIntervalConfig(med);
    if (!cfg) return calculateNextOccurrence({ recurrenceType: 'daily' }, timeStr, nowMs);
    const startDay = toEpochDay(cfg.start.year, cfg.start.month, cfg.start.day);
    const todayDay = dateToEpochDay(now);
    let cand;
    if (todayDay <= startDay) {
      cand = dateAtLocal(cfg.start.year, cfg.start.month, cfg.start.day, t.hour, t.minute);
      if (cand.getTime() <= nowMs) {
        // start là hôm nay nhưng giờ đã qua → cộng thêm N ngày
        const next = dateAtLocal(
          now.getFullYear(),
          now.getMonth() + 1,
          now.getDate() + cfg.intervalDays,
          t.hour,
          t.minute
        );
        cand = next;
      }
      return cand.getTime();
    }
    const offset = (todayDay - startDay) % cfg.intervalDays;
    let addDays = offset === 0 ? 0 : cfg.intervalDays - offset;
    cand = dateAtLocal(
      now.getFullYear(),
      now.getMonth() + 1,
      now.getDate() + addDays,
      t.hour,
      t.minute
    );
    if (cand.getTime() <= nowMs) {
      addDays += cfg.intervalDays;
      cand = dateAtLocal(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate() + addDays,
        t.hour,
        t.minute
      );
    }
    return cand.getTime();
  }

  if (type === 'weekdays') {
    const wds = resolveWeekdays(med);
    if (!wds) return calculateNextOccurrence({ recurrenceType: 'daily' }, timeStr, nowMs);
    const set = new Set(wds);
    for (let i = 0; i <= 7; i++) {
      const cand = dateAtLocal(
        now.getFullYear(),
        now.getMonth() + 1,
        now.getDate() + i,
        t.hour,
        t.minute
      );
      if (cand.getTime() <= nowMs) continue;
      if (set.has(isoWeekdayOfDate(cand))) return cand.getTime();
    }
    return null;
  }

  // daily (mặc định, kể cả dữ liệu cũ không có recurrenceType)
  let cand = dateAtLocal(now.getFullYear(), now.getMonth() + 1, now.getDate(), t.hour, t.minute);
  if (cand.getTime() <= nowMs) {
    cand = dateAtLocal(now.getFullYear(), now.getMonth() + 1, now.getDate() + 1, t.hour, t.minute);
  }
  return cand.getTime();
}

/**
 * Tóm tắt lịch uống bằng tiếng Việt để hiển thị trong danh sách Tủ thuốc.
 */
export function formatScheduleSummary(med) {
  const type = getRecurrenceType(med);
  if (type === 'once') {
    const p = parseDateStr(med && med.onceDate);
    if (!p) return 'Một lần';
    return `Một lần • ${formatDateDisplayVi(med.onceDate)}`;
  }
  if (type === 'interval') {
    const cfg = resolveIntervalConfig(med);
    if (!cfg) return 'Hằng ngày';
    return `Mỗi ${cfg.intervalDays} ngày • từ ${formatDateDisplayVi(med.startDate)}`;
  }
  if (type === 'weekdays') {
    const wds = resolveWeekdays(med);
    if (!wds) return 'Hằng ngày';
    return wds.map(d => WEEKDAY_LABELS_VI[d]).join(', ');
  }
  return 'Hằng ngày';
}

const api = {
  RECURRENCE_TYPES,
  WEEKDAY_LABELS_VI,
  normalizeRecurrenceType,
  getRecurrenceType,
  parseTime,
  parseDateStr,
  formatYmd,
  formatDateDisplayVi,
  toEpochDay,
  dateToEpochDay,
  isoWeekdayOfDate,
  normalizeWeekdays,
  isScheduledOnDate,
  calculateNextOccurrence,
  formatScheduleSummary,
};

if (typeof window !== 'undefined') {
  window.JarvisMedicationRecurrence = api;
}

export default api;
