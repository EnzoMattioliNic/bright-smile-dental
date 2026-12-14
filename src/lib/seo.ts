/** robots.txt contents: the demo blocks all crawlers; real client sites allow them. */
export function robotsTxt(isDemo: boolean, siteUrl: string): string {
  if (isDemo) return 'User-agent: *\nDisallow: /\n';
  const base = siteUrl.replace(/\/$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap-index.xml\n`;
}
