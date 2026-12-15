export interface ServiceItem {
  title: string;
  link: string;
  desc: string;
}

export interface ServiceItemWithIcon {
  title: string;
  desc: string;
  iconName: string;
}

export interface ServiceItemWithIconAndLink {
  title: string;
  link: string;
  desc: string;
  iconName: string;
}

export const homeMasonryServices: ServiceItem[] = [
  { title: "Lintel Repair", link: "/lintel-repair", desc: "Steel beam replacement to prevent wall collapse." },
  { title: "Tuckpointing", link: "/tuckpointing", desc: "Tuckpointing repair and deteriorating mortar repair to waterproof your brickwork." },
  { title: "Stone Masonry", link: "/stone-masonry", desc: "Custom stone masonry installation and structural masonry repair." },
  { title: "Brick Veneer", link: "/brick-veneer", desc: "Brick wall construction, brickwork repairs, and exterior brick facing." },
  { title: "Chimney Repair", link: "/chimney-repair", desc: "Chimney repair, rebuilds, caps, and leak prevention for masonry structures." },
  { title: "Cleaning & Waterproofing", link: "/masonry-cleaning", desc: "Masonry cleaning to erase stains and stop freeze-thaw damage on masonry structures." },
  { title: "Stair Repair", link: "/stair-repair", desc: "Masonry repair to eliminate tripping hazards with permanent stair fixes." },
  { title: "Foundation Repair", link: "/foundation-repair", desc: "Structural masonry repair, crack injection, and wall stabilization." },
  { title: "Masonry Repair", link: "/masonry-repair", desc: "Expert brick repair, brick restoration, and masonry restoration services." },
  { title: "Contractor Near Me", link: "/masonry-contractor-near-me", desc: "Trusted local masonry contractor for brickwork repairs in your area." },
];

export const homeConcreteServices: ServiceItem[] = [
  { title: "Driveways & Patios", link: "/driveways-patios", desc: "Durable concrete driveways and patios engineered for Midwest freeze-thaw durability and vehicle load. Broom, stamped, and exposed aggregate finishes." },
  { title: "Stamped & Decorative Concrete", link: "/stamped-concrete", desc: "Custom stamped stone textures, colored concrete, and decorative finishes that transform plain gray into stunning architectural artwork." },
  { title: "Garage Floors & Slabs", link: "/garage-floors", desc: "Reinforced garage slabs, foundation slabs, and industrial flatwork with fiber + mesh reinforcement and high-strength mixes for crack resistance." },
  { title: "Pool Decks", link: "/pool-decks", desc: "Slip-resistant, cool-deck concrete pool surrounds built for safety, durability, and aesthetic appeal." },
  { title: "Concrete Repair", link: "/concrete-repair", desc: "Professional resurfacing, leveling, crack filling, and patching. Restore structural integrity at a fraction of replacement cost." },
  { title: "Commercial Concrete", link: "/commercial-concrete", desc: "Commercial-grade flatwork, parking lots, loading docks, ADA-compliant sidewalks, curbs, and industrial slabs built to handle heavy traffic." },
];

export const concreteServicesPageItems: ServiceItem[] = [
  { title: "Concrete Driveways", link: "/driveways-patios", desc: "Heavy-duty concrete driveways engineered for maximum durability and curb appeal. Built to withstand heavy vehicles and harsh Illinois winters." },
  { title: "Concrete Patios", link: "/driveways-patios", desc: "Custom outdoor living spaces designed for beauty and longevity. From simple pads to complex multi-level patio designs." },
  { title: "Concrete Sidewalks", link: "/concrete-sidewalks", desc: "Durable, trip-free walkways and city sidewalks. We ensure proper grading and ADA compliance for all residential and commercial paths." },
  { title: "Concrete Slabs", link: "/garage-floors", desc: "Structural foundation slabs, garage floors, and shed pads. Reinforced with rebar and fiber for ultimate load-bearing strength." },
  { title: "Concrete Steps", link: "/concrete-steps", desc: "Custom-poured stairs and entryways. Safe, slip-resistant, and built with precise rise and run measurements for perfect ergonomics." },
  { title: "Stamped Concrete", link: "/stamped-concrete", desc: "Beautiful decorative textures and colors mimicking stone, brick, or wood. High-end aesthetic with the durability of concrete." },
  { title: "Concrete Repair", link: "/concrete-repair", desc: "Professional resurfacing, crack filling, and leveling. We restore failing concrete surfaces to extend their life and improve safety." },
  { title: "Foundation Underpinning", link: "/underpinning", desc: "Structural underpinning for sinking foundations, basement projects, and added loads. Mass concrete, beam-and-base, and steel pier systems for homes and commercial buildings." },
  { title: "Commercial Concrete", link: "/commercial-concrete", desc: "Large-scale pours, parking lots, loading docks, and industrial flatwork for businesses across Northern Illinois." },
];

export const concreteQualitySteps: ServiceItemWithIcon[] = [
  {
    title: "Sub-Base Engineering",
    desc: "We excavate 4-8 inches and install compacted CA-6 crushed stone. This creates a solid, draining foundation that prevents 'frost heave' and settling during Illinois' brutal winters.",
    iconName: "Construction"
  },
  {
    title: "Structural Reinforcement",
    desc: "We use a combination of #3 or #4 rebar on chairs and integral fiber reinforcement. This ensures the steel stays in the center of the slab for maximum structural integrity.",
    iconName: "ShieldAlert"
  },
  {
    title: "Precision Pour & Finish",
    desc: "We use high-PSI, air-entrained mixes designed for freeze-thaw resistance. Our team meticulously levels and finishes the surface, ensuring perfect pitch for water drainage.",
    iconName: "CheckCircle2"
  }
];

export const concreteSafetyStandards: ServiceItemWithIcon[] = [
  {
    title: "OSHA Compliant Worksite",
    desc: "Our crew strictly adheres to all OSHA safety regulations, including proper PPE, tool safety, and silica dust control to protect both our workers and your property.",
    iconName: "HardHat"
  },
  {
    title: "Non-Disruptive Planning",
    desc: "We coordinate delivery and pouring times to minimize traffic disruption. Our worksites are kept organized, and we perform thorough daily clean-ups to respect your neighbors and space.",
    iconName: "Info"
  },
  {
    title: "Site Protection",
    desc: "We use caution tape, plywood protection for turf, and silt fencing where necessary to ensure the surrounding landscape and structures remain untouched by the construction process.",
    iconName: "ShieldCheck"
  }
];

export const masonryServicesPageItems: ServiceItem[] = [
  { title: "Tuckpointing", link: "/tuckpointing", desc: "Professional tuckpointing repair to restore deteriorating mortar joints and strengthen your brickwork against freeze-thaw damage." },
  { title: "Lintel Repair", link: "/lintel-repair", desc: "Replace rusted or failing steel lintels above windows and doors to prevent structural masonry collapse." },
  { title: "Stone Masonry", link: "/stone-masonry", desc: "Custom natural stone masonry installation, veneer, and structural repair for walls, patios, and facades." },
  { title: "Brick Veneer", link: "/brick-veneer", desc: "Brick wall construction, brickwork repairs, and exterior brick facing installation for homes and accent walls." },
  { title: "Chimney Repair", link: "/chimney-repair", desc: "Full chimney repair including rebuilds, crown repair, cap installation, and waterproofing to stop leaks." },
  { title: "Cleaning & Waterproofing", link: "/masonry-cleaning", desc: "Professional masonry cleaning, stain removal, and sealant application to protect masonry structures." },
  { title: "Stair Repair", link: "/stair-repair", desc: "Rebuild crumbling brick or concrete steps — expert masonry repair to eliminate tripping hazards and restore curb appeal." },
  { title: "Foundation Repair", link: "/foundation-repair", desc: "Structural masonry repair including crack injection, wall stabilization, and waterproofing for your foundation." },
  { title: "Masonry Repair", link: "/masonry-repair", desc: "Expert brick repair, brick restoration, and masonry restoration of masonry structures to original strength and beauty." },
  { title: "Local Masonry Contractor", link: "/masonry-contractor-near-me", desc: "Your trusted local partner for all masonry services — brickwork repairs and masonry installation in Northern IL." },
];

export interface ServiceCatalogItem {
  name: string;
  url: string;
}

export const serviceCatalog: ServiceCatalogItem[] = [
  { name: "Tuckpointing", url: "/tuckpointing" },
  { name: "Stone Masonry", url: "/stone-masonry" },
  { name: "Brick Veneer", url: "/brick-veneer" },
  { name: "Chimney Repair", url: "/chimney-repair" },
  { name: "Masonry Cleaning & Waterproofing", url: "/masonry-cleaning" },
  { name: "Stair Repair", url: "/stair-repair" },
  { name: "Foundation Repair", url: "/foundation-repair" },
  { name: "Masonry Fireplaces", url: "/masonry-fireplaces" },
  { name: "New Masonry Construction", url: "/new-construction" },
  { name: "Masonry Renovations", url: "/masonry-renovations" },
  { name: "Caulking & Expansion Joints", url: "/caulking-expansion-joints" },
  { name: "Skim Coating", url: "/skim-coating" },
  { name: "Limestone Installation", url: "/limestone-installation" },
  { name: "Window & Door Leak Repair", url: "/window-door-leak-repair" },
  { name: "Masonry Design", url: "/masonry-design" },
  { name: "Retaining Walls", url: "/retaining-walls" },
  { name: "Concrete Driveways & Patios", url: "/driveways-patios" },
  { name: "Stamped Concrete", url: "/stamped-concrete" },
  { name: "Garage Floors", url: "/garage-floors" },
  { name: "Pool Decks", url: "/pool-decks" },
  { name: "Concrete Repair", url: "/concrete-repair" },
  { name: "Commercial Concrete", url: "/commercial-concrete" },
  { name: "Commercial Masonry Contractor", url: "/commercial-masonry-contractor" },
  { name: "Commercial Concrete Contractor", url: "/commercial-concrete-contractor" },
  { name: "Parking Lot Concrete", url: "/parking-lot-concrete" },
  { name: "Commercial Bollard Installation & Repair", url: "/commercial-bollard-installation" },
  { name: "Warehouse Concrete Floors", url: "/warehouse-concrete-floors" },
  { name: "Loading Dock Concrete", url: "/loading-dock-concrete" },
  { name: "Industrial Concrete Slabs", url: "/industrial-concrete-slabs" },
  { name: "Commercial Retaining Walls", url: "/commercial-retaining-walls" },
  { name: "Assisted Living Masonry Contractor", url: "/assisted-living-masonry-contractor" },
  { name: "Apartment Building Masonry Repair", url: "/apartment-building-masonry-repair" },
  { name: "Brick Building Repair", url: "/brick-building-repair" },
  { name: "Tuckpointing Contractor", url: "/tuckpointing-contractor" },
  { name: "Foundation Repair Contractor", url: "/foundation-repair-contractor" },
  { name: "Commercial Building Restoration", url: "/commercial-building-restoration" },
  { name: "Commercial Sidewalks & Curbs", url: "/commercial-sidewalks-curbs" },
  { name: "Commercial Foundation Repair", url: "/commercial-foundation-repair" },
];

export const masonrySpecialtyServices: ServiceItemWithIcon[] = [
  { title: "Historic Masonry Restoration", desc: "Expert masonry restoration of aging and historic masonry structures to their original glory, preserving architectural character.", iconName: "Castle" },
  { title: "Brick Wall Construction", desc: "Full-scale residential and commercial brick wall construction and masonry installation from the ground up with premium materials.", iconName: "Building2" },
  { title: "Masonry Fireplaces", desc: "Custom indoor and outdoor fireplace design, construction, and repair for year-round enjoyment.", iconName: "Flame" },
  { title: "Limestone Installs", desc: "Precision installation of elegant limestone details, sills, caps, and decorative facades.", iconName: "Landmark" },
];
