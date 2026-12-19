// Shared product URL slug. Must stay identical to slugify() in
// scripts/prerender.mjs so prerendered pages and SPA links match.
export const productSlug = (name: string): string =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
