// Registry for the Learning Center's interactive tools. Shared by the client
// (cards, links) and the server (SSR titles/descriptions + sitemap).
export interface LearnTool {
  slug: string;            // URL: /learn/<slug>
  name: string;            // card + H1
  tagline: string;         // one-line card blurb
  metaTitle: string;       // <title> (≤ 60 chars)
  metaDescription: string; // ≤ 160 chars
  emoji: string;           // card icon
  minutes: string;         // "2 min"
  relatedService: { label: string; href: string };
}

export const learnTools: LearnTool[] = [
  {
    slug: "brick-doctor",
    name: "Brick Doctor",
    tagline: "Tap what you see on your wall — get the cause, how urgent it is, and the fix.",
    metaTitle: "Brick Doctor: Diagnose Brick & Mortar Damage",
    metaDescription: "Interactive brick wall: tap cracked mortar, spalling, white stains, stair-step cracks or a leaning chimney to learn the cause, urgency and fix.",
    emoji: "🩺",
    minutes: "2 min",
    relatedService: { label: "Masonry Repair", href: "/masonry-repair" },
  },
  {
    slug: "tuckpointing-quiz",
    name: "Does My House Need Tuckpointing?",
    tagline: "Five quick questions. Honest answer — including when you don't need us yet.",
    metaTitle: "Does My House Need Tuckpointing? 5-Question Quiz",
    metaDescription: "Answer 5 quick questions about your brick and mortar to find out if you need tuckpointing now, soon, or not at all. Free from RCC Masonry & Concrete.",
    emoji: "✅",
    minutes: "1 min",
    relatedService: { label: "Tuckpointing", href: "/tuckpointing" },
  },
  {
    slug: "cost-estimator",
    name: "Project Cost Estimator",
    tagline: "Ballpark ranges for driveways, patios, tuckpointing, walls and more.",
    metaTitle: "Masonry & Concrete Cost Estimator for Northern IL",
    metaDescription: "Get a ballpark price range for concrete driveways, stamped patios, sidewalks, tuckpointing, retaining walls and brick or stone work in Northern Illinois.",
    emoji: "🧮",
    minutes: "1 min",
    relatedService: { label: "Get an exact quote", href: "/contact-us" },
  },
  {
    slug: "driveway-anatomy",
    name: "Anatomy of a Driveway",
    tagline: "Peel back every layer of a driveway built to survive Illinois winters.",
    metaTitle: "Anatomy of a Concrete Driveway (Interactive)",
    metaDescription: "See every layer of a concrete driveway — subgrade, compacted base, reinforcement, concrete, joints and sealer — and what cheap contractors skip.",
    emoji: "🛣️",
    minutes: "3 min",
    relatedService: { label: "Driveways & Patios", href: "/driveways-patios" },
  },
  {
    slug: "freeze-thaw",
    name: "Why Illinois Brick Breaks",
    tagline: "Watch one drop of water crack a mortar joint — and how to stop it.",
    metaTitle: "Freeze-Thaw Damage Explained: Why Brick Cracks",
    metaDescription: "Animated guide: how water gets into mortar, freezes, expands about 9% and cracks brick in Northern Illinois winters — and how tuckpointing stops it.",
    emoji: "🧊",
    minutes: "2 min",
    relatedService: { label: "Tuckpointing", href: "/tuckpointing" },
  },
  {
    slug: "concrete-curing-timeline",
    name: "Concrete Curing Timeline",
    tagline: "Slide day by day: when to walk, drive, seal and salt new concrete.",
    metaTitle: "New Concrete Curing Timeline: Walk, Drive, Seal",
    metaDescription: "Interactive timeline for new concrete: when you can walk on it, drive on it, seal it and use de-icers — so your new driveway or patio lasts.",
    emoji: "⏱️",
    minutes: "2 min",
    relatedService: { label: "Concrete Services", href: "/concrete-services" },
  },
  {
    slug: "retaining-wall-anatomy",
    name: "How Retaining Walls Work",
    tagline: "See the hidden drainage and reinforcement — and why walls lean and fail.",
    metaTitle: "Retaining Wall Anatomy: Drainage & Failure",
    metaDescription: "Interactive retaining wall cross-section: base, drainage stone, drain pipe, fabric and geogrid — plus the warning signs of a failing wall.",
    emoji: "🧱",
    minutes: "3 min",
    relatedService: { label: "Retaining Walls", href: "/retaining-walls" },
  },
];

export function getLearnTool(slug: string): LearnTool | undefined {
  return learnTools.find((t) => t.slug === slug);
}

// Topic hubs that group the existing articles (/learn/topics/<slug>).
export interface LearnTopic {
  slug: string;
  name: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  toolSlugs: string[];
}

export const learnTopics: LearnTopic[] = [
  {
    slug: "brick-and-chimneys",
    name: "Brick, Mortar & Chimneys",
    intro: "How brick walls and chimneys age in our climate, what the warning signs mean, and what repairs actually cost.",
    metaTitle: "Brick, Mortar & Chimney Guides",
    metaDescription: "Guides on tuckpointing, brick damage, chimney repair and historic masonry for Northern Illinois homes and buildings.",
    toolSlugs: ["brick-doctor", "tuckpointing-quiz", "freeze-thaw"],
  },
  {
    slug: "concrete",
    name: "Concrete Driveways, Patios & Flatwork",
    intro: "Choosing finishes, understanding prices, and keeping new concrete looking good through salt and frost.",
    metaTitle: "Concrete Driveway & Patio Guides",
    metaDescription: "Concrete guides for Northern Illinois: driveways, stamped patios, cracks, settling, heaving, curing, sealing and costs.",
    toolSlugs: ["driveway-anatomy", "concrete-curing-timeline", "cost-estimator"],
  },
  {
    slug: "foundations-and-walls",
    name: "Foundations & Retaining Walls",
    intro: "Which cracks are normal, which are structural, and how water pressure moves walls.",
    metaTitle: "Foundation & Retaining Wall Guides",
    metaDescription: "Foundation crack, underpinning and retaining wall guides for Northern Illinois property owners — causes, warning signs and fixes.",
    toolSlugs: ["retaining-wall-anatomy"],
  },
  {
    slug: "costs-and-hiring",
    name: "Costs & Hiring a Contractor",
    intro: "Real price ranges, how to compare quotes, and the questions to ask before you sign.",
    metaTitle: "Masonry & Concrete Costs and Hiring Guides",
    metaDescription: "Price guides and hiring checklists for masonry and concrete work in McHenry County, Lake County and the North Shore.",
    toolSlugs: ["cost-estimator"],
  },
  {
    slug: "seasonal-care",
    name: "Seasonal Care & Maintenance",
    intro: "Simple yearly habits that keep brick and concrete from turning into big repair bills.",
    metaTitle: "Brick & Concrete Seasonal Care Guides",
    metaDescription: "Winter prep, salt protection and spring inspection guides for brick and concrete in Northern Illinois.",
    toolSlugs: ["freeze-thaw", "concrete-curing-timeline"],
  },
  {
    slug: "case-studies",
    name: "Real RCC Projects",
    intro: "Step-by-step stories from real jobs: what we found, what we did, and how it turned out.",
    metaTitle: "Masonry & Concrete Case Studies",
    metaDescription: "Real RCC project case studies from McHenry County and Lake County: chimneys, historic brick, driveways, foundations and commercial work.",
    toolSlugs: [],
  },
];

/** Sort an article into a topic from its slug/category (no data-file edits needed). */
export function topicForArticle(slug: string, category: string): string {
  const s = slug.toLowerCase();
  if (category === "case-studies" || s.startsWith("case-study")) return "case-studies";
  if (/(winter|salt|season|prepare|maintain|extend-life|de-ic|freeze)/.test(s)) return "seasonal-care";
  if (/(foundation|underpin|basement|retaining|heav|settl|slab-leak)/.test(s)) return "foundations-and-walls";
  if (/(cost|price|quote|estimate|hire|contractor|permit|vs-)/.test(s) || category === "cost-guides") return "costs-and-hiring";
  if (/(brick|mortar|tuckpoint|chimney|masonry|limestone|lintel|efflorescence|spall|stone)/.test(s) ||
      ["tuckpointing", "chimney", "masonry"].includes(category)) return "brick-and-chimneys";
  return "concrete";
}
