// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';
import localPublishing from './src/lib/local-publishing.mjs';

export default defineConfig({
  site: 'https://simetribloksetpanel.com',
  redirects: { '/artikel/panel-blokset': '/apa-itu-panel-blokset', '/panel-standar-lokal': '/panel-lokal' },

  adapter: node({ mode: 'middleware' }),
  integrations: [react()],

  compressHTML: true,

  // Inline semua CSS ke dalam <style> tag — eliminasi render-blocking CSS files
  build: {
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [localPublishing(), tailwindcss()],
    cacheDir: '.vite-build',
  },
});