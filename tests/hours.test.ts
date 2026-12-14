import { describe, expect, it } from 'vitest';
import { formatHours, yearsInPractice } from '../src/lib/hours';

describe('formatHours', () => {
  it('groups consecutive days into a range and uses 12-hour times', () => {
    expect(
      formatHours([
        { days: ['Mo', 'Tu', 'We', 'Th'], opens: '07:30', closes: '17:00' },
        { days: ['Fr'], opens: '07:30', closes: '14:00' },
      ]),
    ).toEqual([
      { label: 'Monday – Thursday', time: '7:30 AM – 5:00 PM' },
      { label: 'Friday', time: '7:30 AM – 2:00 PM' },
    ]);
  });

  it('lists non-consecutive days and handles noon and midnight', () => {
    expect(formatHours([{ days: ['Mo', 'We'], opens: '12:00', closes: '00:30' }])).toEqual([
      { label: 'Monday, Wednesday', time: '12:00 PM – 12:30 AM' },
    ]);
  });
});

describe('yearsInPractice', () => {
  it('counts full calendar years since founding', () => {
    expect(yearsInPractice(2011, new Date('2026-12-13'))).toBe(15);
  });
});
