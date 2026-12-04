export const dayKey = (d: Date) => d.toISOString().slice(0, 10);

/** Consecutive days (UTC) with at least one check-in. A streak stays alive if today has no entry yet. */
export function calculateStreak(dates: Date[], now: Date = new Date()): number {
  const keys = new Set(dates.map(dayKey));
  const cursor = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  if (!keys.has(dayKey(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let streak = 0;
  while (keys.has(dayKey(cursor))) {
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export function average(nums: number[]): number | null {
  if (nums.length === 0) return null;
  return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 10) / 10;
}

export type Trend = 'improving' | 'steady' | 'declining' | 'not_enough_data';

export function trend(current: number | null, previous: number | null): Trend {
  if (current === null || previous === null) return 'not_enough_data';
  const diff = current - previous;
  if (diff >= 0.3) return 'improving';
  if (diff <= -0.3) return 'declining';
  return 'steady';
}
