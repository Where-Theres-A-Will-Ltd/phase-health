// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site is served from the root of https://phasehealth.com.au.
// SITE and BASE can still be overridden (e.g. for a preview host) via env vars.
const site = process.env.SITE || 'https://phasehealth.com.au';
const base = process.env.BASE || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
