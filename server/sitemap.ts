import { getSitemapSources } from "./meta";
import { priorityCities, singlePageCities, cityToSlug } from "@shared/cities";
import { isRetiredBlogSlug } from "@shared/redirects";

const SITE_URL = "https://rccmasonryconcrete.com";

// Service prefixes that have a per-city detail page (/:prefix/:city).
// Only priority cities get their own pages (others 301 to the hub).
export const CITY_SERVICE_PREFIXES = [
  "/concrete-services",
  "/masonry-services",
];

interface SitemapEntry {
  path: string;
  changefreq: "weekly" | "monthly";
  priority: string;
}

function staticPathEntry(path: string): SitemapEntry {
  if (path === "/") return { path, changefreq: "weekly", priority: "1.0" };
  if (path === "/projects" || path === "/blog") {
    return { path, changefreq: "weekly", priority: "0.9" };
  }
  if (path === "/masonry-services" || path === "/concrete-services") {
    return { path, changefreq: "monthly", priority: "0.9" };
  }
  return { path, changefreq: "monthly", priority: "0.8" };
}

function collectEntries(): SitemapEntry[] {
  const { staticPaths, blogSlugs, projectSlugs } = getSitemapSources();
  const entries: SitemapEntry[] = [];
  const seen = new Set<string>();

  const add = (entry: SitemapEntry) => {
    if (seen.has(entry.path)) return;
    seen.add(entry.path);
    entries.push(entry);
  };

  // Core + service detail pages (from server route meta registry)
  for (const path of staticPaths) add(staticPathEntry(path));

  // Project case studies
  for (const slug of projectSlugs) {
    add({ path: `/projects/${slug}`, changefreq: "monthly", priority: "0.7" });
  }

  // Blog articles
  for (const slug of blogSlugs.filter((s) => !isRetiredBlogSlug(s))) {
    add({ path: `/blog/${slug}`, changefreq: "monthly", priority: "0.7" });
  }

  // Per-city service pages
  for (const prefix of CITY_SERVICE_PREFIXES) {
    for (const city of priorityCities.filter((c) => !singlePageCities.includes(c))) {
      add({
        path: `${prefix}/${cityToSlug(city)}`,
        changefreq: "monthly",
        priority: "0.7",
      });
    }
  }

  // Per-city service-area pages
  for (const city of priorityCities) {
    add({
      path: `/service-area/${cityToSlug(city)}`,
      changefreq: "monthly",
      priority: "0.6",
    });
  }

  return entries;
}

let cached: { xml: string; date: string } | null = null;

export function buildSitemap(): string {
  const today = new Date().toISOString().slice(0, 10);
  if (cached && cached.date === today) return cached.xml;

  // NOTE: <lastmod> is intentionally omitted. Stamping every URL with the
  // current date on every build tells Google all 500+ pages change daily,
  // which erodes sitemap trust and hurts indexing. Omitting lastmod is valid;
  // reintroduce it only with truthful per-page dates.
  const urls = collectEntries()
    .map(
      (e) =>
        `  <url>\n    <loc>${SITE_URL}${e.path === "/" ? "/" : e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  cached = { xml, date: today };
  return xml;
}
