import { average, calculateStreak, trend } from './mood.utils';

const d = (iso: string) => new Date(iso + 'T12:00:00Z');
const now = d('2026-12-03');

describe('calculateStreak', () => {
  it('is 0 with no entries', () => expect(calculateStreak([], now)).toBe(0));
  it('counts consecutive days ending today', () => {
    expect(calculateStreak([d('2026-12-03'), d('2026-12-02'), d('2026-12-01')], now)).toBe(3);
  });
  it('keeps the streak alive when today has no check-in yet', () => {
    expect(calculateStreak([d('2026-12-02'), d('2026-12-01')], now)).toBe(2);
  });
  it('breaks on a missed day', () => {
    expect(calculateStreak([d('2026-12-03'), d('2026-12-01')], now)).toBe(1);
  });
  it('counts several entries on one day once', () => {
    expect(calculateStreak([d('2026-12-03'), d('2026-12-03')], now)).toBe(1);
  });
  it('is 0 when the last check-in was two or more days ago', () => {
    expect(calculateStreak([d('2026-11-30')], now)).toBe(0);
  });
});

describe('average and trend', () => {
  it('rounds to one decimal and handles empty input', () => {
    expect(average([4, 3, 4])).toBe(3.7);
    expect(average([])).toBeNull();
  });
  it('classifies trends with a 0.3 threshold', () => {
    expect(trend(4, 3)).toBe('improving');
    expect(trend(2, 3)).toBe('declining');
    expect(trend(3.1, 3)).toBe('steady');
    expect(trend(null, 3)).toBe('not_enough_data');
  });
});
