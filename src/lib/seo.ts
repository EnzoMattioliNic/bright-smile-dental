/**
 * Search-engine helpers: robots.txt, page titles and structured data (JSON-LD).
 * Structured data tells Google, in a fixed vocabulary (schema.org), what the page is about.
 */
import business, { type Business, type Day } from '../data/business';

/** robots.txt contents: the demo blocks all crawlers; real client sites allow them. */
export function robotsTxt(isDemo: boolean, siteUrl: string): string {
  if (isDemo) return 'User-agent: *\nDisallow: /\n';
  const base = siteUrl.replace(/\/$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap-index.xml\n`;
}

/** 'Teeth Whitening' → 'Teeth Whitening | Bright Smile Family Dental'; no title → the business name. */
/** Full page address, always ending in "/" so it matches the sitemap (Astro's default trailing slash). */
export function canonicalUrl(site: string, pathname: string): string {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return new URL(path, site.replace(/\/?$/, '/')).href;
}

export function pageTitle(title?: string): string {
  return title ? `${title} | ${business.name}` : business.name;
}

const FULL_DAY: Record<Day, string> = {
  Mo: 'Monday',
  Tu: 'Tuesday',
  We: 'Wednesday',
  Th: 'Thursday',
  Fr: 'Friday',
  Sa: 'Saturday',
  Su: 'Sunday',
};

/** The practice itself: shown on every page. */
export function dentistSchema(b: Business, image?: string): object {
  const url = b.siteUrl.replace(/\/?$/, '/');
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    '@id': `${url}#practice`,
    name: b.name,
    url,
    telephone: b.phoneE164,
    email: b.email,
    ...(image ? { image } : {}),
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.address.street,
      addressLocality: b.address.city,
      addressRegion: b.address.region,
      postalCode: b.address.postalCode,
      addressCountry: b.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: b.geo.lat, longitude: b.geo.lng },
    openingHoursSpecification: b.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => FULL_DAY[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    availableLanguage: b.languages,
    foundingDate: String(b.foundingYear),
  };
}

/** "Home › Services › Teeth Whitening", as Google shows it under the result. */
export function breadcrumbSchema(items: { name: string; url: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function blogPostingSchema(post: {
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  author: string;
  url: string;
  image: string;
}): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.pubDate.toISOString(),
    dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
    author: { '@type': 'Person', name: post.author },
    publisher: { '@id': `${business.siteUrl.replace(/\/?$/, '/')}#practice` },
    mainEntityOfPage: post.url,
    image: post.image,
  };
}
