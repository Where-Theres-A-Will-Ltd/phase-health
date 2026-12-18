// Prefix internal links with the configured base path, so the site works both
// at /phase-health/ on GitHub Pages and at the root of a custom domain.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  if (path.startsWith('#')) return `${base}/${path}`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
