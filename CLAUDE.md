# Phase Health site: notes for Claude

- Astro static site, deployed to GitHub Pages. No server code: anything needing a backend (forms, CMS auth) must use a third-party service or wait for a host move.
- All internal links go through `url()` from `src/data/url.ts`, because the site is served under `/phase-health` until a custom domain is connected. Never hard-code `/` paths.
- Styling: plain CSS. Tokens in `src/styles/tokens.css`, shared utility classes in `src/styles/global.css`, component styles scoped in each `.astro` file. Use token variables, not raw hex values. No Tailwind.
- Content lives in content collections (`src/content/`, schemas in `src/content.config.ts`). Pillars are expected to become their own SEO pages (`/physio`, `/performance`, `/recovery`, `/pilates`) via a `src/pages/[pillar].astro` route.
- Business details (email, phone, legal line) live only in `src/data/site.ts`.
- All "Book" buttons link to `/contact` until a booking/contact form exists.
- Design changes come from a Claude Design project and land as PRs when the owner asks. Keep component and token names stable so the design project maps to them.
- Before opening a PR: `npm run check` and `npm run build` must pass.
