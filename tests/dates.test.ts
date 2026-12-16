import { describe, expect, it } from 'vitest';
import { formatDate, readingMinutes } from '../src/lib/dates';

describe('formatDate', () => {
  it('writes dates the American way', () => {
    expect(formatDate(new Date('2026-03-04'))).toBe('March 4, 2026');
  });

  it('does not shift the day because of the timezone', () => {
    expect(formatDate(new Date('2026-11-01'))).toBe('November 1, 2026');
  });
});

describe('readingMinutes', () => {
  it('rounds to whole minutes at about 220 words per minute', () => {
    expect(readingMinutes(Array(660).fill('word').join(' '))).toBe(3);
  });

  it('never says 0 minutes', () => {
    expect(readingMinutes('short')).toBe(1);
  });
});
