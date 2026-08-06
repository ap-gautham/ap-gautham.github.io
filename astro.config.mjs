// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://ap-gautham.github.io',
  base: '/',
  // /papers was the old publications URL; keep it working for anyone who saved it.
  redirects: {
    '/papers': '/publications',
  },
  integrations: [mdx(), sitemap(), tailwind()]
});
