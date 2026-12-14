import { describe, expect, it } from 'vitest';
import { robotsTxt } from '../src/lib/seo';

describe('robotsTxt', () => {
  it('blocks every crawler on the demo site', () => {
    expect(robotsTxt(true, 'https://x.vercel.app')).toBe('User-agent: *\nDisallow: /\n');
  });

  it('allows crawling and points to the sitemap on a real client site', () => {
    const txt = robotsTxt(false, 'https://x.vercel.app');
    expect(txt).toContain('Allow: /');
    expect(txt).toContain('Sitemap: https://x.vercel.app/sitemap-index.xml');
  });
});
