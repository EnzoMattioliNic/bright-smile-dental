// @ts-check
import { defineConfig, envField } from 'astro/config';

import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Final public address of the site (keep in sync with siteUrl in src/data/business.ts)
  site: 'https://bright-smile-dental-orpin.vercel.app',
  adapter: vercel(),
  integrations: [
    sitemap({
      // The thank-you page is only reached after sending a form.
      filter: (page) => !page.includes('/thanks'),
    }),
  ],
  env: {
    schema: {
      // Secrets for the forms. Set them in .env (local) and in Vercel → Settings → Environment Variables.
      // Read at request time on the server; never sent to the browser.
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      FORMS_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
