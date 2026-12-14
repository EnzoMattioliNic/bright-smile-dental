import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import business from '../src/data/business';

/**
 * vercel.json is static, so it can't read business.isDemo.
 * This test fails if the two disagree — e.g. when adapting the site for a
 * real client, it reminds you to remove the noindex header.
 */
describe('vercel.json noindex header matches business.isDemo', () => {
  it('has X-Robots-Tag: noindex on every route if and only if isDemo is true', () => {
    const config = JSON.parse(readFileSync('vercel.json', 'utf8'));
    const hasNoindex = (config.headers ?? []).some(
      (rule: { source: string; headers: { key: string; value: string }[] }) =>
        rule.source === '/(.*)' &&
        rule.headers.some((h) => h.key === 'X-Robots-Tag' && h.value.includes('noindex')),
    );
    expect(hasNoindex).toBe(business.isDemo);
  });
});
