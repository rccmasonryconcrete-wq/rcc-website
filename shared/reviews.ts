export interface ReviewItem {
  author: string;
  date: string;
  rating: number;
  body: string;
  service: string;
}

// Written reviews were taken down at the owner's request (Dec 2026). To bring
// them back, restore this list from git history. Pages and search markup hide
// their review sections while it is empty.
export const reviews: ReviewItem[] = [];

// Must match the live Google Business Profile (4.8 from 18 reviews as of
// Nov 2026). Update these numbers when the Google rating changes — markup that
// overstates reviews can get the site penalized.
export const AGGREGATE_RATING = {
  ratingValue: 4.8,
  bestRating: 5,
  worstRating: 1,
  ratingCount: 18,
  reviewCount: 18
};

export function getReviewsByService(service: string): ReviewItem[] {
  return reviews.filter(r => r.service === service);
}

export function getReviewSchema(review: ReviewItem) {
  return {
    "@type": "Review",
    "author": { "@type": "Person", "name": review.author },
    "datePublished": review.date,
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": review.rating,
      "bestRating": 5
    },
    "reviewBody": review.body
  };
}
