import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.anuragtewari.com',
  integrations: [sitemap()],
});
