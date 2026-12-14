// @ts-check
import { defineConfig } from 'astro/config';

import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Final public address of the site (keep in sync with siteUrl in src/data/business.ts)
  site: 'https://bright-smile-dental-orpin.vercel.app',
  adapter: vercel(),
  integrations: [sitemap()],
});
