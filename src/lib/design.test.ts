import { describe, it, expect } from 'vitest';
import { formatDate, formatScore, cn, convertMinutesToHours } from './utils/design';

describe('Design Utilities Intelligence', () => {
  it('formats dates into tactical timestamps', () => {
    const date = '2026-05-15T15:00:00Z';
    expect(formatDate(date)).toContain('MAY 2026');
  });

  it('formats scores with zero-padding', () => {
    expect(formatScore(5)).toBe('05');
    expect(formatScore(12)).toBe('12');
  });

  it('merges tailwind classes correctly', () => {
    expect(cn('bg-red', 'text-white')).toContain('bg-red text-white');
  });

  it('converts minutes to tactical time blocks', () => {
    expect(convertMinutesToHours(45)).toBe('45m');
    expect(convertMinutesToHours(120)).toBe('2h');
    expect(convertMinutesToHours(150)).toBe('2h 30m');
  });
});
