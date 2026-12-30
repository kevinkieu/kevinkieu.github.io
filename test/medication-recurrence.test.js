import { describe, it, expect } from 'vitest';
import rec, {
  normalizeRecurrenceType,
  getRecurrenceType,
  isScheduledOnDate,
  calculateNextOccurrence,
  formatScheduleSummary,
  formatDateDisplayVi,
  normalizeWeekdays,
} from '../js/medication-recurrence.js';

const local = (y, m, d, h = 0, min = 0) => new Date(y, m - 1, d, h, min, 0, 0).getTime();

describe('medication-recurrence.js', () => {
  describe('legacy daily default', () => {
    it('old medication without recurrenceType is daily', () => {
      const oldMed = { id: 'med_old', name: 'A', times: ['08:00'] };
      expect(getRecurrenceType(oldMed)).toBe('daily');
      expect(normalizeRecurrenceType(undefined)).toBe('daily');
      expect(normalizeRecurrenceType('bogus')).toBe('daily');
      expect(isScheduledOnDate(oldMed, '2026-12-30')).toBe(true);
    });

    it('daily schedules today if time in future, otherwise tomorrow', () => {
      const med = { recurrenceType: 'daily' };
      expect(calculateNextOccurrence(med, '08:00', local(2026, 12, 30, 7, 0))).toBe(
        local(2026, 12, 30, 8, 0)
      );
      expect(calculateNextOccurrence(med, '08:00', local(2026, 12, 30, 9, 0))).toBe(
        local(2026, 12, 31, 8, 0)
      );
    });

    it('daily handles month and year boundaries', () => {
      const med = { recurrenceType: 'daily' };
      expect(calculateNextOccurrence(med, '08:00', local(2026, 12, 31, 9, 0))).toBe(
        local(2027, 1, 1, 8, 0)
      );
      expect(calculateNextOccurrence(med, '08:00', local(2026, 2, 28, 9, 0))).toBe(
        local(2026, 3, 1, 8, 0)
      );
    });
  });

  describe('once', () => {
    const med = { recurrenceType: 'once', onceDate: '2026-12-31' };

    it('schedules the exact date+time when in future', () => {
      expect(calculateNextOccurrence(med, '11:55', local(2026, 12, 30, 9, 0))).toBe(
        local(2026, 12, 31, 11, 55)
      );
    });

    it('returns null when once date+time already passed (auto-disable after firing)', () => {
      expect(calculateNextOccurrence(med, '11:55', local(2026, 12, 31, 11, 55))).toBeNull();
      expect(calculateNextOccurrence(med, '11:55', local(2027, 1, 1, 0, 0))).toBeNull();
    });

    it('does not fire on other dates', () => {
      expect(isScheduledOnDate(med, '2026-12-30')).toBe(false);
      expect(isScheduledOnDate(med, '2026-12-31')).toBe(true);
      expect(isScheduledOnDate(med, '2027-01-01')).toBe(false);
    });
  });

  describe('interval every N days', () => {
    const med = { recurrenceType: 'interval', intervalDays: 3, startDate: '2026-12-30' };

    it('schedules on start date and every 3 days after', () => {
      expect(calculateNextOccurrence(med, '08:00', local(2026, 12, 30, 7, 0))).toBe(
        local(2026, 12, 30, 8, 0)
      );
      expect(calculateNextOccurrence(med, '08:00', local(2026, 12, 30, 9, 0))).toBe(
        local(2027, 1, 2, 8, 0)
      );
      expect(calculateNextOccurrence(med, '08:00', local(2026, 12, 31, 9, 0))).toBe(
        local(2027, 1, 2, 8, 0)
      );
    });

    it('crosses month and year boundaries correctly', () => {
      const yMed = { recurrenceType: 'interval', intervalDays: 2, startDate: '2026-12-31' };
      expect(calculateNextOccurrence(yMed, '08:00', local(2026, 12, 31, 9, 0))).toBe(
        local(2027, 1, 2, 8, 0)
      );
      expect(calculateNextOccurrence(yMed, '08:00', local(2027, 1, 2, 9, 0))).toBe(
        local(2027, 1, 4, 8, 0)
      );
    });

    it('handles leap year February boundary', () => {
      const leapMed = { recurrenceType: 'interval', intervalDays: 1, startDate: '2028-02-28' };
      expect(calculateNextOccurrence(leapMed, '08:00', local(2028, 2, 28, 9, 0))).toBe(
        local(2028, 2, 29, 8, 0)
      );
      const nonLeap = { recurrenceType: 'interval', intervalDays: 1, startDate: '2026-02-28' };
      expect(calculateNextOccurrence(nonLeap, '08:00', local(2026, 2, 28, 9, 0))).toBe(
        local(2026, 3, 1, 8, 0)
      );
    });

    it('starts from future start date even if today earlier', () => {
      const future = { recurrenceType: 'interval', intervalDays: 5, startDate: '2027-01-10' };
      expect(calculateNextOccurrence(future, '08:00', local(2026, 12, 30, 9, 0))).toBe(
        local(2027, 1, 10, 8, 0)
      );
      expect(isScheduledOnDate(future, '2027-01-09')).toBe(false);
      expect(isScheduledOnDate(future, '2027-01-10')).toBe(true);
      expect(isScheduledOnDate(future, '2027-01-15')).toBe(true);
    });
  });

  describe('weekdays Mon-Sun', () => {
    // 2026-12-30 is Wednesday (ISO 3)
    const med = { recurrenceType: 'weekdays', weekdays: [1, 3, 5] }; // Mon, Wed, Fri

    it('schedules today if weekday selected and time still future', () => {
      expect(calculateNextOccurrence(med, '08:00', local(2026, 12, 30, 7, 0))).toBe(
        local(2026, 12, 30, 8, 0)
      );
    });

    it('skips to next selected weekday after time passed', () => {
      expect(calculateNextOccurrence(med, '08:00', local(2026, 12, 30, 9, 0))).toBe(
        local(2027, 1, 1, 8, 0) // Friday
      );
    });

    it('handles Sunday as ISO 7 and weekday-only schedules', () => {
      // 2026-12-30 Wed -> next Mon is 2027-01-04
      const monOnly = { recurrenceType: 'weekdays', weekdays: [1] };
      expect(calculateNextOccurrence(monOnly, '08:00', local(2026, 12, 30, 9, 0))).toBe(
        local(2027, 1, 4, 8, 0)
      );
      const sunday = { recurrenceType: 'weekdays', weekdays: [7] };
      expect(calculateNextOccurrence(sunday, '09:00', local(2026, 12, 30, 8, 0))).toBe(
        local(2027, 1, 3, 9, 0)
      );
      expect(isScheduledOnDate(sunday, '2027-01-03')).toBe(true);
      expect(isScheduledOnDate(sunday, '2027-01-04')).toBe(false);
    });

    it('normalizes weekdays input', () => {
      expect(normalizeWeekdays(['3', 1, 1, 8, 0, 7])).toEqual([1, 3, 7]);
    });
  });

  describe('Vietnamese schedule summary', () => {
    it('formats all recurrence types', () => {
      expect(formatScheduleSummary({ recurrenceType: 'daily' })).toBe('Hằng ngày');
      expect(formatScheduleSummary({})).toBe('Hằng ngày');
      expect(formatScheduleSummary({ recurrenceType: 'once', onceDate: '2026-12-31' })).toContain(
        '31/12/2026'
      );
      expect(
        formatScheduleSummary({
          recurrenceType: 'interval',
          intervalDays: 3,
          startDate: '2026-12-30',
        })
      ).toBe('Mỗi 3 ngày • từ 30/12/2026');
      expect(formatScheduleSummary({ recurrenceType: 'weekdays', weekdays: [1, 3, 7] })).toBe(
        'Thứ 2, Thứ 4, Chủ nhật'
      );
      expect(formatDateDisplayVi('2027-01-05')).toBe('05/01/2027');
    });

    it('falls back safely on malformed recurrence data', () => {
      expect(formatScheduleSummary({ recurrenceType: 'interval', intervalDays: 0 })).toBe(
        'Hằng ngày'
      );
      expect(formatScheduleSummary({ recurrenceType: 'weekdays', weekdays: [] })).toBe('Hằng ngày');
      expect(
        calculateNextOccurrence(
          { recurrenceType: 'weekdays', weekdays: [] },
          '08:00',
          local(2026, 12, 30, 7, 0)
        )
      ).toBe(local(2026, 12, 30, 8, 0));
    });

    it('exports API object on module default', () => {
      expect(rec.calculateNextOccurrence).toBe(calculateNextOccurrence);
      expect(rec.formatScheduleSummary).toBe(formatScheduleSummary);
    });
  });
});
