# Phase Health website

Marketing site for [Phase Health](https://where-theres-a-will-ltd.github.io/phase-health/): physio, performance, recovery and Pilates at GATHR, 309 George St, Sydney CBD.

Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages.

## Run it locally

Needs Node 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321/phase-health/
npm run build    # outputs to dist/
npm run check    # type and template checks
```

## Where things live

| What | Where |
| --- | --- |
| Colours, fonts, spacing (design tokens) | `src/styles/tokens.css` |
| Email, phone, Instagram, footer legal line | `src/data/site.ts` |
| Pillar copy (Physio, Performance, Recovery, Pilates) | `src/content/pillars/*.md` |
| Locations | `src/content/locations/*.md` |
| Team members | `src/content/team/*.md` |
| Page sections | `src/components/` |
| Pages | `src/pages/` (`index`, `contact`, `404`) |
| Images (originals; Astro resizes them) | `src/assets/images/` |

To add a team member, copy `src/content/team/brad-donnelly.md`, change the details and drop their photo into `src/assets/images/`.

## Deploying

Every push to `main` builds and deploys via `.github/workflows/deploy.yml`. Pull requests run the build and checks only.

One-time setup: in the repo's **Settings > Pages**, set **Source** to **GitHub Actions**.

### Custom domain

1. In **Settings > Pages**, add the custom domain and follow GitHub's DNS instructions.
2. In **Settings > Secrets and variables > Actions > Variables**, add `SITE_URL` (e.g. `https://phasehealth.com`) and `BASE_PATH` set to `/`.
3. Re-run the deploy workflow.

## Design workflow

Design changes are made in Claude Design and brought into this repo as pull requests on request. This repo is the source of truth: if code changes directly, re-sync the design project from the repo before the next design round.
