// Build-time prerender: static HTML per product with per-product OG/meta/JSON-LD.
// Runs AFTER `vite build` on Netlify. Reads public Supabase URL/key from
// src/integrations/supabase/client.ts (publishable key, already shipped to browsers).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://bsmarble.netlify.app";
export const slugify = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function productHtml(template, p) {
  const slug = slugify(p.name);
  const url = `${SITE}/product/${slug}`;
  const priced = Number(p.price_per_sqft) > 0;
  const desc = priced
    ? `${p.name} marble Rs ${p.price_per_sqft}/sqft. Delivered across Pakistan. Order on WhatsApp 0340 5169129.`
    : `${p.name} premium marble. Rate ke liye rabta karein. Delivered across Pakistan. WhatsApp 0340 5169129.`;
  const img = p.primary_image_url || `${SITE}/og-image.jpg`;
  const absImg = img.startsWith("http") ? img : `${SITE}/og-image.jpg`; // local asset names need bundler hash, fallback safe
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: desc, image: absImg, url,
    ...(priced ? { offers: { "@type": "Offer", priceCurrency: "PKR", price: Number(p.price_per_sqft), availability: "https://schema.org/InStock", url } } : {}) };
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(p.name)} | BS Marble Karachi</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(p.name)} | BS Marble Karachi$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${esc(absImg)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(p.name)} | BS Marble Karachi$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${esc(absImg)}$2`);
  html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(ld)}</script></head>`);
  html = html.replace('<div id="root"></div>',
    `<div id="root"></div><noscript><h1>${esc(p.name)}</h1><p>${esc(desc)}</p></noscript>`);
  return { slug, url, html };
}

export function sitemapXml(products) {
  const urls = ["/", "/products", "/categories", "/calculator",
    ...products.map((p) => `/product/${slugify(p.name)}`)];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n") + `\n</urlset>\n`;
}

async function main() {
  const client = readFileSync("src/integrations/supabase/client.ts", "utf8");
  const url = client.match(/SUPABASE_URL = "([^"]+)"/)?.[1];
  const key = client.match(/SUPABASE_PUBLISHABLE_KEY = "([^"]+)"/)?.[1];
  if (!url || !key) { console.warn("prerender: Supabase constants not found, skipping"); return; }
  const res = await fetch(`${url}/rest/v1/products?select=id,name,price_per_sqft,primary_image_url`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` } });
  if (!res.ok) { console.warn("prerender: fetch failed", res.status, "skipping (SPA still works)"); return; }
  const all = await res.json();
  // Same visibility guard as the SPA: the old hidden Ziarat White
  // Rs 250 row must never get a prerendered page or sitemap entry;
  // only the live Rs 850 product may own the ziarat-white slug.
  const products = all.filter(
    (p) => !(String(p.name).toLowerCase() === "ziarat white" && Number(p.price_per_sqft) === 250)
  );
  const template = readFileSync("dist/index.html", "utf8");
  const seen = new Set();
  const written = [];
  for (const p of products) {
    const { slug, html } = productHtml(template, p);
    if (seen.has(slug)) { console.warn("prerender: duplicate slug skipped", slug); continue; }
    seen.add(slug);
    written.push(p);
    const dir = join("dist", "product", slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
  }
  writeFileSync("dist/sitemap.xml", sitemapXml(written));
  console.log(`prerender: ${seen.size} product pages + sitemap written`);
}
if (import.meta.url === `file://${process.argv[1]}`) main();
