import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { injectMeta } from "../server/meta";
import { buildSitemap } from "../server/sitemap";
import { SSR_FALLBACK_HTML } from "../server/ssr-fallback";
import { RETIRED_BLOG_REDIRECTS, RETIRED_PAGE_REDIRECTS } from "../shared/redirects";
import { allCities, cityToSlug, cityPageRedirect } from "../shared/cities";

const require = createRequire(import.meta.url);
const OUT = path.resolve("site");
const PUB = path.resolve("dist/public");
const SITE = "https://rccmasonryconcrete.com";

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(PUB, OUT, { recursive: true });
fs.rmSync(path.join(OUT, "index.html"));

const indexHtml = fs.readFileSync(path.join(PUB, "index.html"), "utf-8");
const { render } = require(path.resolve("dist/entry-server.cjs"));

function fileFor(p: string) {
  return p === "/" ? path.join(OUT, "index.html") : path.join(OUT, p.slice(1) + ".html");
}
function write(p: string, html: string) {
  const f = fileFor(p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}
async function page(url: string) {
  let html = injectMeta(indexHtml, url);
  let body = "";
  try { body = await render(url); } catch (e) { console.error("RENDER FAIL", url, (e as Error).message); }
  html = html.replace("<!--SSR_BODY-->", body || SSR_FALLBACK_HTML);
  // React puts the hero image preload inside <body>; repeat it in <head> so the browser starts on it at once.
  const hero = body.match(/<link rel="preload" as="image"[^>]*fetchPriority="high"[^>]*>/i)?.[0];
  if (hero && !html.slice(0, html.indexOf("</head>")).includes('as="image"')) html = html.replace('<link rel="preload" as="font"', hero + '\n    <link rel="preload" as="font"');
  const notFound = body.includes('data-testid="page-not-found"');
  if (notFound) html = html.replace("<!-- SSR_META -->", "").replace("</head>", '<meta name="robots" content="noindex" />\n</head>');
  return { html, notFound, empty: !body };
}
function redirectHtml(to: string) {
  const abs = SITE + to;
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title><link rel="canonical" href="${abs}"><meta http-equiv="refresh" content="0; url=${to}"><script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script></head><body><a href="${to}">Continue to ${abs}</a></body></html>`;
}

const sitemap = buildSitemap();
// Hand-made static page (client/public/subcontractors.html), not a React route
const STATIC_PAGES = ["/subcontractors.html"];
fs.writeFileSync(path.join(OUT, "sitemap.xml"), sitemap.replace("</urlset>", STATIC_PAGES.map(p => `  <url>\n    <loc>${SITE}${p}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`).join("") + "</urlset>"));
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(SITE, "") || "/");

let ok = 0; const problems: string[] = [];
for (const p of paths) {
  const r = await page(p);
  if (r.notFound || r.empty) problems.push(`${p} ${r.notFound ? "NOT_FOUND" : "EMPTY"}`);
  write(p, r.html); ok++;
}

// Redirects that the Express server used to handle
const redirects: Record<string, string> = {
  "/concrete": "/concrete-services",
  "/quality-masonry-in-downers-grove-il": "/service-area",
  "/quality-masonry-in-elmhurst-il": "/service-area",
  "/quality-masonry-in-naperville-il": "/service-area",
  "/quality-masonry-in-glenview": "/service-area",
};
Object.assign(redirects, RETIRED_PAGE_REDIRECTS);
for (const [slug, to] of Object.entries(RETIRED_BLOG_REDIRECTS)) redirects[`/blog/${slug}`] = to;
for (const prefix of ["/service-area", "/concrete-services", "/masonry-services", "/commercial-bollard-installation"]) {
  for (const c of allCities) {
    const p = `${prefix}/${cityToSlug(c)}`;
    const t = cityPageRedirect(p);
    if (t) redirects[p] = t;
  }
}
let rc = 0;
for (const [from, to] of Object.entries(redirects)) {
  if (fs.existsSync(fileFor(from))) { problems.push(`redirect skipped, page exists: ${from}`); continue; }
  write(from, redirectHtml(to)); rc++;
}

// 404 page: SPA shell so client-side routes (e.g. /review/:token) still load
const nf = await page("/this-page-does-not-exist-404");
fs.writeFileSync(path.join(OUT, "404.html"), nf.html);

fs.writeFileSync(path.join(OUT, "CNAME"), "rccmasonryconcrete.com\n");
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log(`pages: ${ok}, redirects: ${rc}`);
console.log(problems.length ? "PROBLEMS:\n" + problems.join("\n") : "no problems");
