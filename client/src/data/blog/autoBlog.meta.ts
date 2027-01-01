import type { BlogArticleMeta } from "@/data/blog/types";

// Posts added by the every-other-day blog task. Newest post goes FIRST in this
// list so it shows at the top of /blog. Each slug here also needs:
//   - a matching body in autoBlog.content.tsx
//   - a title in shared/pageTitles.ts (blogTitles) so the page is prerendered
//   - an entry in questionBlogMeta in server/meta.ts (title, description, date)
export const autoBlogMeta: BlogArticleMeta[] = [
  {
    slug: "radon-foundation-cracks-sealing",
    category: "masonry",
    title: "Quick Fact: Sealing Foundation Cracks Won't Fix Radon on Its Own",
    metaTitle: "Radon and Foundation Cracks: Is Sealing Enough? | RCC",
    metaDescription:
      "January is Radon Action Month. Radon gets in through foundation cracks, but the EPA says sealing them alone has not been shown to lower radon reliably.",
    excerpt:
      "January is Radon Action Month in Illinois. Radon gas gets into houses through foundation cracks and other openings, so it's natural to think patching them is the fix. The EPA says otherwise. Here's what sealing does and doesn't do, and where a test fits in.",
    date: "January 1, 2027",
    dateISO: "2027-01-01",
    readTime: "3 min read",
    heroImage: "/images/foundation_crack_repair.webp",
  },
  {
    slug: "fireplace-firebox-firebrick-refractory-mortar",
    category: "chimney",
    title: "Inside Your Fireplace: Why the Firebox Is Built Differently, and Signs It Needs Repair",
    metaTitle: "Fireplace Firebox, Firebrick and Mortar | RCC Masonry",
    metaDescription:
      "Why fireplace fireboxes use firebrick and refractory mortar, what heat does to ordinary masonry, and the warning signs that a firebox needs repair.",
    excerpt:
      "The brick box where the fire actually burns takes more punishment than any other masonry in your house. Here's how a firebox is supposed to be built, why firebrick and refractory mortar matter, and what to look for after a winter of fires.",
    date: "December 31, 2026",
    dateISO: "2026-12-31",
    readTime: "7 min read",
    heroImage: "/images/rcc_stone_fireplace.webp",
  },
  {
    slug: "rusty-steel-lintel-cracks-above-windows",
    category: "masonry",
    title: "Quick Fact: Rust Can Lift the Brick Above Your Windows",
    metaTitle: "Rusty Steel Lintels and Cracked Brick | RCC Masonry",
    metaDescription:
      "Rust takes up about three times the space of the steel it came from. Why a rusting lintel cracks the brick over windows and doors, and what to look for.",
    excerpt:
      "Over most windows and doors in a brick wall sits a steel angle called a lintel. When it rusts, the rust swells and pushes the brick around it. Here's why that happens, the signs to watch for, and why it's a repair to handle sooner rather than later.",
    date: "December 29, 2026",
    dateISO: "2026-12-29",
    readTime: "3 min read",
    heroImage: "/images/rcc_lintel_rust_jacking.webp",
  },
  {
    slug: "should-you-seal-brick-water-repellent",
    category: "masonry",
    title: "Should You Seal Your Brick? What Water Repellents Do, and When They Do Harm",
    metaTitle: "Should You Seal Brick? Water Repellents | RCC Masonry",
    metaDescription:
      "Clear brick sealers are sold as winter protection, but brick and preservation experts say most walls don't need one. When they help and when they hurt.",
    excerpt:
      "Clear sealers for brick are easy to buy and easy to spray on, and they sound like cheap insurance against an Illinois winter. The groups that study brick are more cautious. Here's what these coatings actually do, why the wrong one can make freeze-thaw damage worse, and what to fix before you ever think about one.",
    date: "December 27, 2026",
    dateISO: "2026-12-27",
    readTime: "7 min read",
    heroImage: "/images/tuckpointing_brick_3.webp",
  },
  {
    slug: "chimney-crown-cracks-winter",
    category: "chimney",
    title: "Quick Fact: The Concrete Top of Your Chimney Is Its Roof",
    metaTitle: "Chimney Crown Cracks: Why They Matter | RCC Masonry",
    metaDescription:
      "The concrete slab on top of a chimney is its crown. Why thin mortar crowns crack, what a good one looks like, and what to check this winter.",
    excerpt:
      "The flat-looking slab at the very top of a masonry chimney is called the crown, and it does the same job a roof does for your house. Here's why so many crowns crack, what a well-built one looks like, and what to look for while the fireplace is getting its holiday use.",
    date: "December 25, 2026",
    dateISO: "2026-12-25",
    readTime: "3 min read",
    heroImage: "/images/rcc_chimney_cap_roof.webp",
  },
  {
    slug: "mortar-joint-profiles-weather-resistance",
    category: "masonry",
    title: "Mortar Joint Profiles: Why the Shape of the Joint Decides How Long Your Brick Lasts",
    metaTitle: "Mortar Joint Profiles and Weather | RCC Masonry",
    metaDescription:
      "Concave, V, struck, raked, flush: the shape of a mortar joint changes how well a wall sheds water. Which profiles hold up to Illinois winters and why.",
    excerpt:
      "Look closely at the mortar between your bricks and you'll see it has a shape. That shape isn't only for looks. Some joint profiles shed rain and snowmelt; others give water a ledge to sit on. Here's how to tell them apart and why it matters in a freeze-thaw climate.",
    date: "December 23, 2026",
    dateISO: "2026-12-23",
    readTime: "7 min read",
    heroImage: "/images/rcc_historic_brick_restoration.webp",
  },
  {
    slug: "where-to-pile-snow-away-from-foundation",
    category: "how-to",
    title: "Quick Fact: Where You Pile Your Snow Matters to Your Foundation",
    metaTitle: "Where to Pile Snow Near Your Foundation | RCC Masonry",
    metaDescription:
      "Snow banked against your house melts right where your foundation is weakest. How far to move it, why it matters, and what to check this winter.",
    excerpt:
      "Every shovelful of snow you toss against the house is water you will have to deal with later. Here's why snow piles belong a few feet away from your foundation, brick and window wells, and the simple numbers extension engineers use.",
    date: "December 21, 2026",
    dateISO: "2026-12-21",
    readTime: "3 min read",
    heroImage: "/images/foundation_repair_2.webp",
  },
  {
    slug: "white-stains-on-brick-efflorescence",
    category: "masonry",
    title: "White Stains on Brick: What Efflorescence Is Telling You and How to Remove It",
    metaTitle: "White Stains on Brick: Efflorescence Guide | RCC Masonry",
    metaDescription:
      "White powder on brick is usually efflorescence: salt left behind by moving water. What causes it, why it shows up in winter, and how to remove it safely.",
    excerpt:
      "That chalky white film on your brick or block is salt, and it got there by riding on water. Here's how to read what it is telling you, how to clean it without making it worse, and when it points to a bigger problem.",
    date: "December 19, 2026",
    dateISO: "2026-12-19",
    readTime: "7 min read",
    heroImage: "/images/masonry_cleaning_1.webp",
  },
  {
    slug: "what-are-weep-holes-in-brick-walls",
    category: "masonry",
    title: "Quick Fact: Those Gaps at the Bottom of Your Brick Wall Are Supposed to Be There",
    metaTitle: "What Are Weep Holes in Brick? | RCC Masonry & Concrete",
    metaDescription:
      "Small gaps near the base of a brick wall are weep holes. They let water drain out from behind the brick. Why they matter and why you should never fill them.",
    excerpt:
      "Those little open joints along the bottom of your brick wall aren't missing mortar. They're weep holes, and they let water that gets behind the brick drain back out. Here's how they work and how to keep them clear this winter.",
    date: "December 17, 2026",
    dateISO: "2026-12-17",
    readTime: "4 min read",
    heroImage: "/images/rcc_tuckpointing_inspection.webp",
  },
];
