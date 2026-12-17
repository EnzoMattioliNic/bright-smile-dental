import { describe, expect, it } from 'vitest';
import business from '../src/data/business';
import { blogPostingSchema, breadcrumbSchema, canonicalUrl, dentistSchema, pageTitle, robotsTxt } from '../src/lib/seo';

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

describe('pageTitle', () => {
  it('is just the business name without a page title', () => {
    expect(pageTitle()).toBe('Bright Smile Family Dental');
  });

  it('puts the page title first', () => {
    expect(pageTitle('Teeth Whitening')).toBe('Teeth Whitening | Bright Smile Family Dental');
  });
});

describe('dentistSchema', () => {
  const s = dentistSchema(business) as Record<string, any>;

  it('describes a Dentist with contact details', () => {
    expect(s['@context']).toBe('https://schema.org');
    expect(s['@type']).toBe('Dentist');
    expect(s.name).toBe('Bright Smile Family Dental');
    expect(s.telephone).toBe('+15125550148');
    expect(s.url).toBe('https://bright-smile-dental-orpin.vercel.app/');
    expect(s.priceRange).toBe('$$');
    expect(s.availableLanguage).toEqual(['English', 'Spanish']);
  });

  it('has a postal address and coordinates', () => {
    expect(s.address['@type']).toBe('PostalAddress');
    expect(s.address.postalCode).toBe('78704');
    expect(s.address.addressRegion).toBe('TX');
    expect(s.geo).toEqual({ '@type': 'GeoCoordinates', latitude: 30.247, longitude: -97.769 });
  });

  it('lists opening hours with full day names', () => {
    expect(s.openingHoursSpecification[0]).toEqual({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '07:30',
      closes: '17:00',
    });
    expect(s.openingHoursSpecification[1].dayOfWeek).toEqual(['Friday']);
  });
});

describe('breadcrumbSchema', () => {
  it('numbers the items from 1', () => {
    const s = breadcrumbSchema([
      { name: 'Home', url: 'https://x.app/' },
      { name: 'Services', url: 'https://x.app/services/' },
      { name: 'Teeth Whitening', url: 'https://x.app/services/teeth-whitening/' },
    ]) as Record<string, any>;
    expect(s['@type']).toBe('BreadcrumbList');
    expect(s.itemListElement.map((i: any) => i.position)).toEqual([1, 2, 3]);
    expect(s.itemListElement[2]).toEqual({
      '@type': 'ListItem',
      position: 3,
      name: 'Teeth Whitening',
      item: 'https://x.app/services/teeth-whitening/',
    });
  });
});

describe('blogPostingSchema', () => {
  const s = blogPostingSchema({
    title: 'Is whitening safe?',
    description: 'What to know.',
    pubDate: new Date('2026-10-20T00:00:00Z'),
    author: 'Dr. Aisha Bennett, DMD',
    url: 'https://x.app/blog/whitening/',
    image: 'https://x.app/og.jpg',
  }) as Record<string, any>;

  it('uses ISO dates and falls back to the publish date for dateModified', () => {
    expect(s['@type']).toBe('BlogPosting');
    expect(s.datePublished).toBe('2026-10-20T00:00:00.000Z');
    expect(s.dateModified).toBe('2026-10-20T00:00:00.000Z');
  });

  it('names the author and the page', () => {
    expect(s.headline).toBe('Is whitening safe?');
    expect(s.author).toEqual({ '@type': 'Person', name: 'Dr. Aisha Bennett, DMD' });
    expect(s.mainEntityOfPage).toBe('https://x.app/blog/whitening/');
    expect(s.image).toBe('https://x.app/og.jpg');
  });
});

describe('canonicalUrl', () => {
  it('always ends page addresses with a slash, like the sitemap', () => {
    expect(canonicalUrl('https://x.app', '/book')).toBe('https://x.app/book/');
    expect(canonicalUrl('https://x.app/', '/about/')).toBe('https://x.app/about/');
    expect(canonicalUrl('https://x.app', '/')).toBe('https://x.app/');
  });
});

describe('site address', () => {
  it('astro.config.mjs takes the site address from business.ts (one place to change)', async () => {
    const { readFileSync } = await import('node:fs');
    const config = readFileSync('astro.config.mjs', 'utf8');
    expect(config).toContain('site: business.siteUrl');
  });
});
