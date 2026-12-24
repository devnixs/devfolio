import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.thera-engineering.com/',
  trailingSlash: 'ignore',
  // /openclaw/* (OAuth consent screen pages) is deliberately unlisted
  integrations: [sitemap({ filter: (page) => !page.includes('/openclaw/') })],
});
