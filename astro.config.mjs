import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ribasgiovanna.github.io',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  // the previous portfolio is kept as-is under /apple and should not be listed
  integrations: [sitemap({ filter: (page) => !page.includes('/apple/') })],
});
