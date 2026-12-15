export const mcHenryCountyCities = [
  "Algonquin", "Bull Valley", "Cary", "Crystal Lake", "Fox River Grove",
  "Harvard", "Hebron", "Huntley", "Island Lake", "Johnsburg",
  "Lake in the Hills", "Lakemoor", "Lakewood", "Marengo", "McHenry",
  "Oakwood Hills", "Prairie Grove", "Richmond", "Ringwood", "Spring Grove",
  "Trout Valley", "Union", "Wonder Lake", "Woodstock",
];

export const lakeCountyCities = [
  "Antioch", "Bannockburn", "Barrington", "Beach Park", "Buffalo Grove",
  "Deer Park", "Deerfield", "Fox Lake", "Grayslake", "Green Oaks",
  "Gurnee", "Hainesville", "Hawthorn Woods", "Highland Park", "Highwood",
  "Indian Creek", "Kildeer", "Lake Barrington", "Lake Bluff", "Lake Forest",
  "Lake Villa", "Lake Zurich", "Libertyville", "Lincolnshire", "Lindenhurst",
  "Long Grove", "Mettawa", "Mundelein", "North Barrington", "North Chicago",
  "Old Mill Creek", "Park City", "Port Barrington", "Riverwoods",
  "Round Lake", "Round Lake Beach", "Round Lake Heights", "Round Lake Park",
  "Third Lake", "Tower Lakes", "Vernon Hills", "Volo", "Wadsworth",
  "Wauconda", "Waukegan", "Winthrop Harbor", "Zion",
];

// North Shore / Cook County communities within ~10 miles of the Northfield office
// (2450 Waukegan Rd, Northfield, IL 60093)
export const northShoreCities = [
  "Des Plaines", "Evanston", "Glencoe", "Glenview", "Golf",
  "Kenilworth", "Morton Grove", "Mount Prospect", "Niles", "Northbrook",
  "Northfield", "Park Ridge", "Prospect Heights", "Skokie", "Wheeling",
  "Wilmette", "Winnetka",
];

export const allCities = [...mcHenryCountyCities, ...lakeCountyCities, ...northShoreCities];

export function cityToSlug(city: string): string {
  return city.toLowerCase().replace(/\s+/g, "-");
}

// ---------------------------------------------------------------------------
// Priority cities — the only towns that keep their own city landing pages.
// Every other town is still listed (and served) on /service-area, but its
// templated city pages 301-redirect to the matching hub page so Google sees a
// smaller set of genuinely useful local pages instead of ~350 near-duplicates.
// To promote a town, add it here (and ideally real local projects/photos).
// ---------------------------------------------------------------------------
export const priorityCities = [
  // McHenry County
  "Lakemoor", "McHenry", "Crystal Lake", "Woodstock", "Johnsburg", "Island Lake",
  "Wonder Lake", "Cary", "Algonquin", "Lake in the Hills", "Huntley",
  // Lake County
  "Wauconda", "Grayslake", "Fox Lake", "Round Lake", "Volo", "Libertyville",
  "Mundelein", "Gurnee", "Waukegan", "Lake Zurich", "Barrington", "Buffalo Grove",
  // North Shore
  "Northfield", "Northbrook", "Glenview", "Wilmette", "Winnetka", "Evanston",
  "Skokie", "Park Ridge",
];

const prioritySlugs = new Set(priorityCities.map(cityToSlug));
const allCitySlugs = new Set(allCities.map(cityToSlug));

export function isPriorityCitySlug(slug: string): boolean {
  return prioritySlugs.has(slug.toLowerCase());
}

export function isKnownCitySlug(slug: string): boolean {
  return allCitySlugs.has(slug.toLowerCase());
}

/** Hub page each city-page prefix falls back to when the town isn't a priority city. */
export const CITY_PREFIX_HUB: Record<string, string> = {
  "/service-area": "/service-area",
  "/concrete-services": "/concrete-services",
  "/masonry-services": "/masonry-services",
  "/commercial-bollard-installation": "/commercial-bollard-installation",
};

/** Where a city page request should permanently redirect, or null to serve it. */
export function cityPageRedirect(pathname: string): string | null {
  const m = pathname.match(/^(\/service-area|\/concrete-services|\/masonry-services|\/commercial-bollard-installation)\/([^/]+)$/);
  if (!m) return null;
  const [, prefix, slug] = m;
  // Per-city bollard pages are retired entirely — one strong bollard page.
  if (prefix === "/commercial-bollard-installation") return prefix;
  if (isPriorityCitySlug(slug)) return null;
  return CITY_PREFIX_HUB[prefix];
}
