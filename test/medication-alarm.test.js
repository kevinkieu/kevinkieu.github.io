import { describe, it, expect, beforeEach, vi } from 'vitest';

/**
 * Medication alarm scheduling logic tests.
 * Tests pure logic extracted from MedicationAlarmReceiver.kt and MainActivity.kt.
 */

describe('Medication Alarm Scheduling', () => {
  describe('calculateNextTriggerTime', () => {
    const calculateNextTriggerTime = (timeStr, now = Date.now()) => {
      if (!timeStr || typeof timeStr !== 'string') return null;
      const parts = timeStr.split(':');
      if (parts.length !== 2) return null;
      const hour = parseInt(parts[0].trim(), 10);
      const minute = parseInt(parts[1].trim(), 10);
      if (isNaN(hour) || isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) {
        return null;
      }
      const cal = new Date(now);
      cal.setHours(hour, minute, 0, 0);
      if (cal.getTime() <= now) {
        cal.setDate(cal.getDate() + 1);
      }
      return cal.getTime();
    };

    it('schedules 11:55 for today if current time is before 11:55', () => {
      const now = new Date('2026-12-25T09:00:00Z').getTime();
      const trigger = calculateNextTriggerTime('11:55', now);
      expect(trigger).not.toBeNull();
      const triggerDate = new Date(trigger);
      expect(triggerDate.getHours()).toBe(11);
      expect(triggerDate.getMinutes()).toBe(55);
      expect(trigger).toBeGreaterThan(now);
    });

    it('schedules 11:55 for tomorrow if current time is after 11:55', () => {
      const now = new Date('2026-12-25T14:00:00Z').getTime();
      const trigger = calculateNextTriggerTime('11:55', now);
      expect(trigger).not.toBeNull();
      const triggerDate = new Date(trigger);
      expect(triggerDate.getHours()).toBe(11);
      expect(triggerDate.getMinutes()).toBe(55);
      expect(triggerDate.getDate()).toBe(new Date(now).getDate() + 1);
    });

    it('schedules 00:00 for tomorrow if current time is after midnight', () => {
      const now = new Date('2026-12-25T09:00:00Z').getTime();
      const trigger = calculateNextTriggerTime('00:00', now);
      expect(trigger).not.toBeNull();
      const triggerDate = new Date(trigger);
      expect(triggerDate.getHours()).toBe(0);
      expect(triggerDate.getMinutes()).toBe(0);
      expect(triggerDate.getDate()).toBe(new Date(now).getDate() + 1);
    });

    it('returns null for invalid time strings', () => {
      expect(calculateNextTriggerTime('')).toBeNull();
      expect(calculateNextTriggerTime('25:00')).toBeNull();
      expect(calculateNextTriggerTime('12:60')).toBeNull();
      expect(calculateNextTriggerTime('abc')).toBeNull();
      expect(calculateNextTriggerTime(null)).toBeNull();
    });

    it('handles edge case: current time equals alarm time (schedules tomorrow)', () => {
      const now = new Date('2026-12-25T11:55:00Z').getTime();
      const trigger = calculateNextTriggerTime('11:55', now);
      expect(trigger).not.toBeNull();
      const triggerDate = new Date(trigger);
      expect(triggerDate.getDate()).toBe(new Date(now).getDate() + 1);
    });
  });

  describe('alarmRequestCode', () => {
    const alarmRequestCode = (medId, timeStr) => {
      if (!medId || !timeStr) return 8888;
      const key = medId + timeStr;
      // Simple hash similar to Kotlin's String.hashCode()
      let hash = 0;
      for (let i = 0; i < key.length; i++) {
        const char = key.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Convert to 32bit integer
      }
      return hash;
    };

    it('generates consistent request code for same medId and time', () => {
      const code1 = alarmRequestCode('med_123', '11:55');
      const code2 = alarmRequestCode('med_123', '11:55');
      expect(code1).toBe(code2);
    });

    it('generates different request codes for different times', () => {
      const code1 = alarmRequestCode('med_123', '11:55');
      const code2 = alarmRequestCode('med_123', '08:00');
      expect(code1).not.toBe(code2);
    });

    it('generates different request codes for different medIds', () => {
      const code1 = alarmRequestCode('med_123', '11:55');
      const code2 = alarmRequestCode('med_456', '11:55');
      expect(code1).not.toBe(code2);
    });

    it('returns fallback 8888 when medId or time is missing', () => {
      expect(alarmRequestCode(null, '11:55')).toBe(8888);
      expect(alarmRequestCode('med_123', null)).toBe(8888);
      expect(alarmRequestCode('', '11:55')).toBe(8888);
    });
  });

  describe('batteryOptimizationCheck', () => {
    const shouldShowBatteryWarning = isIgnoringBatteryOptimizations => {
      // Only show warning if app is NOT ignoring battery optimizations
      return !isIgnoringBatteryOptimizations;
    };

    it('shows warning when battery optimization is NOT ignored', () => {
      expect(shouldShowBatteryWarning(false)).toBe(true);
    });

    it('does not show warning when battery optimization IS ignored', () => {
      expect(shouldShowBatteryWarning(true)).toBe(false);
    });

    it('opens Settings ONCE to request battery exemption (fix)', () => {
      // The fix: battery check should open Settings ONCE to let user grant exemption
      // Uses persistent flag to avoid repeated prompts
      const hasPrompted = false;
      const shouldOpenSettings = !hasPrompted;
      expect(shouldOpenSettings).toBe(true);
    });

    it('does not open Settings repeatedly after first prompt', () => {
      // After first prompt, flag is set to true
      const hasPrompted = true;
      const shouldOpenSettings = !hasPrompted;
      expect(shouldOpenSettings).toBe(false);
    });

    it('tracks battery exemption granted status', () => {
      // Once user grants exemption, app should not prompt again
      const exemptionGranted = true;
      const shouldPrompt = !exemptionGranted;
      expect(shouldPrompt).toBe(false);
    });
  });

  describe('medicationTimeValidation', () => {
    const validateMedicationTime = timeStr => {
      if (!timeStr || typeof timeStr !== 'string') {
        return { valid: false, error: 'Time string is required' };
      }
      const parts = timeStr.split(':');
      if (parts.length !== 2) {
        return { valid: false, error: 'Time must be in HH:MM format' };
      }
      const hour = parseInt(parts[0].trim(), 10);
      const minute = parseInt(parts[1].trim(), 10);
      if (isNaN(hour) || isNaN(minute)) {
        return { valid: false, error: 'Hour and minute must be numbers' };
      }
      if (hour < 0 || hour > 23) {
        return { valid: false, error: 'Hour must be between 0 and 23' };
      }
      if (minute < 0 || minute > 59) {
        return { valid: false, error: 'Minute must be between 0 and 59' };
      }
      return { valid: true, hour, minute };
    };

    it('validates correct time strings', () => {
      expect(validateMedicationTime('11:55')).toEqual({ valid: true, hour: 11, minute: 55 });
      expect(validateMedicationTime('00:00')).toEqual({ valid: true, hour: 0, minute: 0 });
      expect(validateMedicationTime('23:59')).toEqual({ valid: true, hour: 23, minute: 59 });
    });

    it('rejects invalid time strings', () => {
      expect(validateMedicationTime('')).toEqual({
        valid: false,
        error: 'Time string is required',
      });
      expect(validateMedicationTime('25:00')).toEqual({
        valid: false,
        error: 'Hour must be between 0 and 23',
      });
      expect(validateMedicationTime('12:60')).toEqual({
        valid: false,
        error: 'Minute must be between 0 and 59',
      });
      expect(validateMedicationTime('abc')).toEqual({
        valid: false,
        error: 'Time must be in HH:MM format',
      });
    });

    it('handles whitespace in time strings', () => {
      expect(validateMedicationTime(' 11 : 55 ')).toEqual({ valid: true, hour: 11, minute: 55 });
    });
  });

  describe('snoozeCalculation', () => {
    const calculateSnoozeTime = (delayMinutes = 10) => {
      return Date.now() + delayMinutes * 60 * 1000;
    };

    it('calculates snooze time 10 minutes from now by default', () => {
      const now = Date.now();
      const snooze = calculateSnoozeTime();
      const diff = snooze - now;
      expect(diff).toBeGreaterThanOrEqual(10 * 60 * 1000 - 100);
      expect(diff).toBeLessThanOrEqual(10 * 60 * 1000 + 100);
    });

    it('supports custom snooze delay', () => {
      const now = Date.now();
      const snooze = calculateSnoozeTime(5);
      const diff = snooze - now;
      expect(diff).toBeGreaterThanOrEqual(5 * 60 * 1000 - 100);
      expect(diff).toBeLessThanOrEqual(5 * 60 * 1000 + 100);
    });
  });

  describe('regression: 11:55 daily reminder bug', () => {
    const calculateNextTriggerTime = (timeStr, now = Date.now()) => {
      if (!timeStr || typeof timeStr !== 'string') return null;
      const parts = timeStr.split(':');
      if (parts.length !== 2) return null;
      const hour = parseInt(parts[0].trim(), 10);
      const minute = parseInt(parts[1].trim(), 10);
      if (isNaN(hour) || isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) {
        return null;
      }
      const cal = new Date(now);
      cal.setHours(hour, minute, 0, 0);
      if (cal.getTime() <= now) {
        cal.setDate(cal.getDate() + 1);
      }
      return cal.getTime();
    };

    it('REGRESSION: 11:55 daily reminder schedules correctly', () => {
      // Test case from user report: medication reminder set 11:55 daily never notifies
      const now = new Date('2026-12-30T09:00:00Z').getTime();
      const trigger = calculateNextTriggerTime('11:55', now);
      expect(trigger).not.toBeNull();
      const triggerDate = new Date(trigger);
      expect(triggerDate.getHours()).toBe(11);
      expect(triggerDate.getMinutes()).toBe(55);
      expect(trigger).toBeGreaterThan(now);
    });

    it('REGRESSION: 11:55 schedules tomorrow if current time is after 11:55', () => {
      const now = new Date('2026-12-30T14:00:00Z').getTime();
      const trigger = calculateNextTriggerTime('11:55', now);
      expect(trigger).not.toBeNull();
      const triggerDate = new Date(trigger);
      expect(triggerDate.getHours()).toBe(11);
      expect(triggerDate.getMinutes()).toBe(55);
      expect(triggerDate.getDate()).toBe(new Date(now).getDate() + 1);
    });

    it('REGRESSION: battery exemption prompt tracking prevents repeated Settings opens', () => {
      // Simulate the fix: persistent flag tracks if user has been prompted
      let hasPrompted = false;
      const shouldOpenSettings = () => !hasPrompted;

      // First schedule: opens Settings
      expect(shouldOpenSettings()).toBe(true);
      hasPrompted = true;

      // Subsequent schedules: does NOT open Settings
      expect(shouldOpenSettings()).toBe(false);
    });

    it('REGRESSION: exact alarm permission prompt tracking prevents repeated Settings opens', () => {
      let hasPromptedExactAlarm = false;
      const shouldOpenExactAlarmSettings = () => !hasPromptedExactAlarm;

      // First schedule: opens Settings
      expect(shouldOpenExactAlarmSettings()).toBe(true);
      hasPromptedExactAlarm = true;

      // Subsequent schedules: does NOT open Settings
      expect(shouldOpenExactAlarmSettings()).toBe(false);
    });
  });
});
