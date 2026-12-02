import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.thera-engineering.com/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
