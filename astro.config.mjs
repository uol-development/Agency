// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Where the site is hosted. The defaults suit a domain root (Netlify, Vercel, Cloudflare Pages, your own server).
// Override them per build with environment variables instead of editing this file:
//   SITE_URL   the full origin, e.g. https://www.youragency.com (used for canonical URLs / a sitemap, if you add one)
//   BASE_PATH  the sub-folder the site is served from, e.g. /Agency/ for https://uol-development.github.io/Agency/
const site = process.env.SITE_URL || undefined;
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  build: {
    // pages are emitted as index.html / 404.html, so dist/ also works when opened from disk hosting
    format: 'file',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
