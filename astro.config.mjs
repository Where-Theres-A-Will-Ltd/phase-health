// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE and BASE are set by the deploy workflow.
// - Before the custom domain is connected, GitHub Pages serves the site at
//   https://where-theres-a-will-ltd.github.io/phase-health/ (BASE=/phase-health).
// - Once the domain points at Pages, set SITE to the domain and BASE to "/".
const site = process.env.SITE ?? 'https://where-theres-a-will-ltd.github.io';
const base = process.env.BASE ?? '/phase-health';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
