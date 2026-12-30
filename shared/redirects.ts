// Retired "near me" blog posts → the page that now covers the same intent.
// These were near-duplicates competing with each other (and with service
// pages). Each old URL 301-redirects so any ranking value carries over.
export const RETIRED_BLOG_REDIRECTS: Record<string, string> = {
  // Hiring / choosing a contractor → one complete hiring guide
  "concrete-contractor-near-me": "/blog/hire-concrete-contractor-near-me",
  "best-concrete-contractor-near-me": "/blog/hire-concrete-contractor-near-me",
  "affordable-concrete-contractor-near-me": "/blog/hire-concrete-contractor-near-me",
  "top-rated-concrete-companies-near-me": "/blog/hire-concrete-contractor-near-me",
  "residential-concrete-contractor-near-me": "/blog/hire-concrete-contractor-near-me",
  // Quotes / estimates → one estimate guide
  "free-concrete-estimate-near-me": "/blog/get-concrete-quotes-near-me",
  "concrete-driveway-estimate": "/blog/get-concrete-quotes-near-me",
  // Duplicates of existing service pages → the service page
  "concrete-driveway-installation-near-me": "/driveways-patios",
  "concrete-patio-contractor-near-me": "/driveways-patios",
  "decorative-concrete-contractor-near-me": "/stamped-concrete",
  "stamped-concrete-contractor-near-me": "/stamped-concrete",
  "concrete-pool-deck-contractor-near-me": "/pool-decks",
  "concrete-curb-gutter-installation-near-me": "/commercial-sidewalks-curbs",
  "parking-lot-concrete-contractor-near-me": "/parking-lot-concrete",
  "commercial-concrete-contractor-near-me": "/commercial-concrete",
  "concrete-sidewalk-replacement-near-me": "/concrete-sidewalks",
  "concrete-foundation-repair-near-me": "/foundation-repair",
  "concrete-steps-repair-near-me": "/concrete-steps",
};

export function isRetiredBlogSlug(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(RETIRED_BLOG_REDIRECTS, slug);
}

// Service pages merged into the stronger page for the same search (Dec 2026).
// Each pair was competing for one search; the old address forwards.
export const RETIRED_PAGE_REDIRECTS: Record<string, string> = {
  "/projects/basement-floor-saw-cutting-mchenry-county": "/projects",
  "/projects/long-front-walkway-northern-illinois": "/projects/long-front-walkway-lake-zurich",
  "/projects/commercial-brick-facades-northern-illinois": "/projects/commercial-brick-facade-grayslake",
  "/tuckpointing-mchenry-county-il": "/tuckpointing",
  "/tuckpointing-contractor": "/tuckpointing",
  "/foundation-repair-contractor": "/foundation-repair",
  "/retaining-walls-northern-illinois": "/retaining-walls",
  "/commercial-concrete-contractor": "/commercial-concrete",
  "/masonry-contractor-near-me": "/masonry-services",
};
