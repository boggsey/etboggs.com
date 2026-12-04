// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://etboggs.com',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'monokai' },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
