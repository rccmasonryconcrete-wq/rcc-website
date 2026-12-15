// Single source of truth for the site menu (desktop + mobile).
export interface NavItem { label: string; href: string; }

export const masonryNav: NavItem[] = [
  { label: "All Masonry Services", href: "/masonry-services" },
  { label: "Tuckpointing", href: "/tuckpointing" },
  { label: "Chimney Repair", href: "/chimney-repair" },
  { label: "Brick Repair", href: "/masonry-repair" },
  { label: "Foundation Repair", href: "/foundation-repair" },
  { label: "Stone Masonry", href: "/stone-masonry" },
  { label: "Brick Veneer", href: "/brick-veneer" },
  { label: "Lintel Repair", href: "/lintel-repair" },
  { label: "Stair Repair", href: "/stair-repair" },
  { label: "Masonry Cleaning", href: "/masonry-cleaning" },
  { label: "Historic Restoration", href: "/historic-masonry-restoration" },
];

export const concreteNav: NavItem[] = [
  { label: "All Concrete Services", href: "/concrete-services" },
  { label: "Driveways & Patios", href: "/driveways-patios" },
  { label: "Stamped Concrete", href: "/stamped-concrete" },
  { label: "Concrete Repair", href: "/concrete-repair" },
  { label: "Retaining Walls", href: "/retaining-walls" },
  { label: "Garage Floors", href: "/garage-floors" },
  { label: "Concrete Steps", href: "/concrete-steps" },
  { label: "Sidewalks", href: "/concrete-sidewalks" },
  { label: "Pool Decks", href: "/pool-decks" },
];

export const commercialNav: NavItem[] = [
  { label: "All Commercial Services", href: "/commercial-services" },
  { label: "Commercial Masonry", href: "/commercial-masonry-contractor" },
  { label: "Commercial Concrete", href: "/commercial-concrete-contractor" },
  { label: "Parking Lots", href: "/parking-lot-concrete" },
  { label: "Warehouse & Industrial Slabs", href: "/warehouse-concrete-floors" },
  { label: "Loading Docks", href: "/loading-dock-concrete" },
  { label: "Sidewalks & Curbs", href: "/commercial-sidewalks-curbs" },
  { label: "Building Restoration", href: "/commercial-building-restoration" },
  { label: "Safety Bollards", href: "/commercial-bollard-installation" },
  { label: "Apartment & Assisted Living", href: "/apartment-building-masonry-repair" },
];

export const learnNav: NavItem[] = [
  { label: "Learning Center Home", href: "/learn" },
  { label: "Brick Doctor (diagnose your wall)", href: "/learn/brick-doctor" },
  { label: "Does My House Need Tuckpointing? (quiz)", href: "/learn/tuckpointing-quiz" },
  { label: "Project Cost Estimator", href: "/learn/cost-estimator" },
  { label: "Anatomy of a Driveway", href: "/learn/driveway-anatomy" },
  { label: "Why Illinois Brick Breaks", href: "/learn/freeze-thaw" },
  { label: "Concrete Curing Timeline", href: "/learn/concrete-curing-timeline" },
  { label: "How Retaining Walls Work", href: "/learn/retaining-wall-anatomy" },
  { label: "All Guides & Articles", href: "/blog" },
  { label: "FAQ", href: "/faq" },
];

export const productsNav: NavItem[] = [
  { label: "All Products", href: "/products" },
  { label: "Brick & Masonry Supply", href: "/masonry-supply" },
  { label: "Manufactured Stone", href: "/manufactured-stone" },
  { label: "Natural Stone", href: "/natural-stone" },
  { label: "Stamped Concrete Patterns", href: "/stamped-concrete-patterns" },
  { label: "Concrete Stains & Finishes", href: "/concrete-stains" },
  { label: "Mortar Colors", href: "/mortar-colors" },
];

export const primaryLinks: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Reviews", href: "/testimonials" },
  { label: "Areas", href: "/service-area" },
  { label: "Contact", href: "/contact-us" },
];
