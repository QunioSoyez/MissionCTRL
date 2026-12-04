// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// Static site for Cloudflare Pages. Pages Functions live in /functions (outside Astro).
export default defineConfig({
  site: 'https://missionctrl.team',
  integrations: [sitemap()],
});