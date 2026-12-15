export interface ReviewItem {
  author: string;
  date: string;
  rating: number;
  body: string;
  service: string;
}

export const reviews: ReviewItem[] = [
  {
    author: "Mike D.",
    date: "2025-09-15",
    rating: 5,
    body: "RCC did an amazing job on our tuckpointing project. The mortar matches perfectly and the crew was professional from start to finish. Highly recommend for any masonry work in Lake County.",
    service: "Tuckpointing"
  },
  {
    author: "Sarah K.",
    date: "2025-07-22",
    rating: 5,
    body: "We had our concrete driveway replaced and a new patio poured. The stamped concrete looks incredible. Great value and quality workmanship. Will use RCC for all future concrete work.",
    service: "Concrete Driveways & Patios"
  },
  {
    author: "Tom R.",
    date: "2025-11-03",
    rating: 5,
    body: "Had foundation cracks repaired and waterproofed by RCC. They explained everything clearly, showed up on time, and the repair has held up perfectly through winter. Best masonry contractor in McHenry County.",
    service: "Foundation Repair"
  },
  {
    author: "Jennifer P.",
    date: "2025-06-10",
    rating: 5,
    body: "RCC rebuilt our chimney crown and relined the flue. Their crew was careful on our roof and cleaned up every day. The chimney looks brand new and no more leaks.",
    service: "Chimney Repair"
  },
  {
    author: "Robert H.",
    date: "2025-08-18",
    rating: 5,
    body: "Outstanding stamped concrete patio. RCC matched the color perfectly to our existing stone facade. The finish is smooth, the pattern is sharp, and the drainage is perfect.",
    service: "Stamped Concrete"
  },
  {
    author: "Lisa M.",
    date: "2025-04-05",
    rating: 5,
    body: "RCC replaced our failing lintels above three windows. The new steel is properly sized and the brick was put back seamlessly. You can't tell where the repair was made.",
    service: "Lintel Repair"
  },
  {
    author: "David B.",
    date: "2025-10-12",
    rating: 5,
    body: "They waterproofed our entire basement from the inside and sealed all the foundation cracks. We went through spring thaw with zero moisture for the first time in years.",
    service: "Foundation Repair"
  },
  {
    author: "Karen W.",
    date: "2025-05-20",
    rating: 5,
    body: "Our brick veneer was separating from the wall. RCC anchored it properly and replaced the damaged sections. The color match is perfect and it feels solid.",
    service: "Brick Veneer"
  },
  {
    author: "James L.",
    date: "2025-03-14",
    rating: 5,
    body: "RCC poured a new garage floor with fiber mesh reinforcement. Perfectly level, good drainage slope, and the finish is smooth. They also replaced the apron outside.",
    service: "Garage Floors"
  },
  {
    author: "Patricia G.",
    date: "2025-12-01",
    rating: 5,
    body: "Had our pool deck resurfaced with slip-resistant concrete. RCC added proper drainage channels and the new surface stays cool underfoot. Looks like a resort.",
    service: "Pool Decks"
  },
  {
    author: "Mark S.",
    date: "2025-09-28",
    rating: 5,
    body: "RCC repaired crumbling concrete steps at our front entrance and matched the new work to our existing sidewalk. Professional, on time, and reasonably priced.",
    service: "Concrete Steps"
  },
  {
    author: "Angela D.",
    date: "2025-08-05",
    rating: 5,
    body: "They cleaned and sealed our entire brick exterior. The difference is dramatic — the brick looks like the day it was laid. RCC also pointed out a lintel issue we didn't know about.",
    service: "Masonry Cleaning"
  },
  {
    author: "Richard C.",
    date: "2025-07-15",
    rating: 5,
    body: "RCC installed a natural stone accent wall and matching stone steps at our front entrance. The craftsmanship is exceptional — every stone fits perfectly.",
    service: "Stone Masonry"
  },
  {
    author: "Susan K.",
    date: "2025-11-20",
    rating: 5,
    body: "Commercial sidewalk replacement for our strip mall. RCC handled the permits, kept the businesses accessible during work, and finished ahead of schedule. ADA compliant and looks great.",
    service: "Commercial Concrete"
  },
  {
    author: "Charles W.",
    date: "2025-06-30",
    rating: 5,
    body: "RCC built a concrete retaining wall along our sloped backyard. Proper drainage, rebar reinforcement, and a clean finish. It's been through two heavy rain seasons with zero movement.",
    service: "Concrete Services"
  },
  {
    author: "Nancy H.",
    date: "2025-10-08",
    rating: 5,
    body: "We needed our brick staircase rebuilt — the mortar was crumbling and steps were uneven. RCC tore it down and rebuilt it stronger than the original. Beautiful brickwork.",
    service: "Stair Repair"
  },
  {
    author: "Thomas M.",
    date: "2025-05-10",
    rating: 5,
    body: "RCC resurfaced our entire concrete driveway and repaired two large cracks. The overlay bonds perfectly and the finish matches our walkway. Saved us thousands over a full replacement.",
    service: "Concrete Repair"
  },
  {
    author: "Elizabeth R.",
    date: "2025-04-22",
    rating: 5,
    body: "New concrete sidewalks around our entire property. RCC pulled the permit, formed everything perfectly, and the broom finish is consistent throughout. Excellent crew.",
    service: "Concrete Sidewalks"
  }
];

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
