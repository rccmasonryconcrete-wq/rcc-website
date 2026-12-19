import type { BlogArticleMeta } from "@/data/blog/types";

// Posts added by the every-other-day blog task. Newest post goes FIRST in this
// list so it shows at the top of /blog. Each slug here also needs:
//   - a matching body in autoBlog.content.tsx
//   - a title in shared/pageTitles.ts (blogTitles) so the page is prerendered
//   - an entry in questionBlogMeta in server/meta.ts (title, description, date)
export const autoBlogMeta: BlogArticleMeta[] = [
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
