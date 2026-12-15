import { blogTitles, projectTitles } from "@shared/pageTitles";
import { learnTools, learnTopics } from "@shared/learnTools";
import { reviews, AGGREGATE_RATING, getReviewSchema, type ReviewItem } from "@shared/reviews";

const SITE_URL = "https://rccmasonryconcrete.com";
const BUSINESS_NAME = "RCC Masonry & Concrete";
const DEFAULT_IMAGE = `${SITE_URL}/images/rcc_og_image.png`;
const PHONE = "(224) 441-5284";
const PHONE_E164 = "+1-224-441-5284";
interface RouteMeta {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  jsonLd?: object[];
}

const SERVICE_AREA_CITIES: { name: string; zip: string }[] = [
  { name: "Algonquin", zip: "60102" },
  { name: "Bull Valley", zip: "60050" },
  { name: "Cary", zip: "60013" },
  { name: "Crystal Lake", zip: "60014" },
  { name: "Fox River Grove", zip: "60021" },
  { name: "Harvard", zip: "60033" },
  { name: "Hebron", zip: "60034" },
  { name: "Huntley", zip: "60142" },
  { name: "Island Lake", zip: "60042" },
  { name: "Johnsburg", zip: "60051" },
  { name: "Lake in the Hills", zip: "60156" },
  { name: "Lakemoor", zip: "60051" },
  { name: "Lakewood", zip: "60014" },
  { name: "Marengo", zip: "60152" },
  { name: "McHenry", zip: "60050" },
  { name: "Oakwood Hills", zip: "60013" },
  { name: "Prairie Grove", zip: "60012" },
  { name: "Richmond", zip: "60071" },
  { name: "Ringwood", zip: "60072" },
  { name: "Spring Grove", zip: "60081" },
  { name: "Trout Valley", zip: "60013" },
  { name: "Union", zip: "60180" },
  { name: "Wonder Lake", zip: "60097" },
  { name: "Woodstock", zip: "60098" },
  { name: "Antioch", zip: "60002" },
  { name: "Bannockburn", zip: "60015" },
  { name: "Barrington", zip: "60010" },
  { name: "Beach Park", zip: "60099" },
  { name: "Buffalo Grove", zip: "60089" },
  { name: "Deer Park", zip: "60010" },
  { name: "Deerfield", zip: "60015" },
  { name: "Fox Lake", zip: "60020" },
  { name: "Grayslake", zip: "60030" },
  { name: "Green Oaks", zip: "60048" },
  { name: "Gurnee", zip: "60031" },
  { name: "Hainesville", zip: "60030" },
  { name: "Hawthorn Woods", zip: "60047" },
  { name: "Highland Park", zip: "60035" },
  { name: "Highwood", zip: "60040" },
  { name: "Indian Creek", zip: "60061" },
  { name: "Kildeer", zip: "60047" },
  { name: "Lake Barrington", zip: "60010" },
  { name: "Lake Bluff", zip: "60044" },
  { name: "Lake Forest", zip: "60045" },
  { name: "Lake Villa", zip: "60046" },
  { name: "Lake Zurich", zip: "60047" },
  { name: "Libertyville", zip: "60048" },
  { name: "Lincolnshire", zip: "60069" },
  { name: "Lindenhurst", zip: "60046" },
  { name: "Long Grove", zip: "60047" },
  { name: "Mettawa", zip: "60048" },
  { name: "Mundelein", zip: "60060" },
  { name: "North Barrington", zip: "60010" },
  { name: "North Chicago", zip: "60064" },
  { name: "Old Mill Creek", zip: "60083" },
  { name: "Park City", zip: "60085" },
  { name: "Port Barrington", zip: "60010" },
  { name: "Riverwoods", zip: "60015" },
  { name: "Round Lake", zip: "60073" },
  { name: "Round Lake Beach", zip: "60073" },
  { name: "Round Lake Heights", zip: "60073" },
  { name: "Round Lake Park", zip: "60073" },
  { name: "Third Lake", zip: "60046" },
  { name: "Tower Lakes", zip: "60010" },
  { name: "Vernon Hills", zip: "60061" },
  { name: "Volo", zip: "60073" },
  { name: "Wadsworth", zip: "60083" },
  { name: "Wauconda", zip: "60084" },
  { name: "Waukegan", zip: "60085" },
  { name: "Winthrop Harbor", zip: "60096" },
  { name: "Zion", zip: "60099" },
  { name: "Des Plaines", zip: "60016" },
  { name: "Evanston", zip: "60201" },
  { name: "Glencoe", zip: "60022" },
  { name: "Glenview", zip: "60025" },
  { name: "Golf", zip: "60029" },
  { name: "Kenilworth", zip: "60043" },
  { name: "Morton Grove", zip: "60053" },
  { name: "Mount Prospect", zip: "60056" },
  { name: "Niles", zip: "60714" },
  { name: "Northbrook", zip: "60062" },
  { name: "Northfield", zip: "60093" },
  { name: "Park Ridge", zip: "60068" },
  { name: "Prospect Heights", zip: "60070" },
  { name: "Skokie", zip: "60076" },
  { name: "Wheeling", zip: "60090" },
  { name: "Wilmette", zip: "60091" },
  { name: "Winnetka", zip: "60093" },
];

const SERVICE_AREA_ZIP_CODES = [...new Set(SERVICE_AREA_CITIES.map(c => c.zip))];

const fullAreaServed: object[] = [
  { "@type": "State", name: "Illinois", "sameAs": "https://en.wikipedia.org/wiki/Illinois" },
  { "@type": "AdministrativeArea", name: "McHenry County, IL" },
  { "@type": "AdministrativeArea", name: "Lake County, IL" },
  { "@type": "AdministrativeArea", name: "Cook County, IL (North Shore)" },
  ...SERVICE_AREA_CITIES.map(c => ({
    "@type": "City",
    name: `${c.name}, IL`,
    containedInPlace: { "@type": "State", name: "Illinois" },
  })),
  ...SERVICE_AREA_ZIP_CODES.map(zip => ({
    "@type": "PostalAddress",
    postalCode: zip,
    addressRegion: "IL",
    addressCountry: "US",
  })),
];

const serviceAreaGeo = [
  {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 42.328919,
      longitude: -88.197236,
    },
    geoRadius: "50000",
  },
  {
    // Northfield office — 10-mile radius covering the North Shore
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 42.099876,
      longitude: -87.768494,
    },
    geoRadius: "16093",
  },
];

const aggregateRatingSchema = {
  "@type": "AggregateRating",
  ratingValue: AGGREGATE_RATING.ratingValue,
  bestRating: AGGREGATE_RATING.bestRating,
  worstRating: AGGREGATE_RATING.worstRating,
  ratingCount: AGGREGATE_RATING.ratingCount,
  reviewCount: AGGREGATE_RATING.reviewCount,
};

function matchReviewsForService(serviceName: string): ReviewItem[] {
  const lower = serviceName.toLowerCase();
  return reviews.filter(r => {
    const rs = r.service.toLowerCase();
    return lower.includes(rs) || rs.includes(lower);
  });
}

function makeServiceSchema(name: string, description: string, urlPath: string): object {
  const matchedReviews = matchReviewsForService(name);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${urlPath}`,
    provider: {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"],
      "@id": `${SITE_URL}/#business`,
      name: BUSINESS_NAME,
      telephone: PHONE_E164,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lakemoor",
        addressRegion: "IL",
        postalCode: "60051",
        addressCountry: "US",
      },
    },
    areaServed: fullAreaServed,
    serviceArea: serviceAreaGeo,
    serviceType: name,
    aggregateRating: aggregateRatingSchema,
    ...(matchedReviews.length > 0 ? { review: matchedReviews.map(getReviewSchema) } : {}),
  };
}

function makeBreadcrumb(pageName: string, urlPath: string): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: pageName, item: `${SITE_URL}${urlPath}` },
    ],
  };
}

interface ServiceRouteConfig {
  title: string;
  description: string;
  serviceName: string;
  serviceDescription: string;
}

const serviceRouteConfigs: Record<string, ServiceRouteConfig> = {
  "/tuckpointing": {
    title: "Tuckpointing Repair in McHenry County, IL | RCC Masonry",
    description: `Expert tuckpointing in Crystal Lake, Woodstock, Barrington & across McHenry & Lake County, IL. Waterproof your brickwork. Free estimates — ${PHONE}.`,
    serviceName: "Tuckpointing",
    serviceDescription: "Mortar restoration to waterproof and strengthen brickwork.",
  },
  "/lintel-repair": {
    title: "Lintel Repair in McHenry County, IL | RCC Masonry",
    description: `Professional lintel repair in Crystal Lake, McHenry, Grayslake & across McHenry & Lake County, IL. Prevent wall collapse above windows and doors. Free estimates — ${PHONE}.`,
    serviceName: "Lintel Repair",
    serviceDescription: "Steel beam replacement to prevent wall collapse above windows and doors.",
  },
  "/stone-masonry": {
    title: "Stone Masonry in McHenry County, IL | RCC Masonry",
    description: `Custom stone masonry in Barrington, Libertyville, Lake Forest & across McHenry & Lake County, IL. Limestone, natural stone & expert craftsmanship. Free estimates — ${PHONE}.`,
    serviceName: "Stone Masonry",
    serviceDescription: "Custom stone installation, limestone accents, and structural repair.",
  },
  "/brick-veneer": {
    title: "Brick Veneer Contractor in McHenry & Lake County, IL",
    description: `Brick veneer siding, thin brick cladding & brick facade installation in Crystal Lake, Huntley, Grayslake & McHenry/Lake County, IL. Residential & commercial brick wall construction. Free estimates — ${PHONE}.`,
    serviceName: "Brick Veneer",
    serviceDescription: "Brick veneer siding installation, thin brick cladding, brick facade construction, and brick veneer repair for residential and commercial properties.",
  },
  "/chimney-repair": {
    title: "Chimney Repair in McHenry County, IL | RCC Masonry",
    description: `Chimney repair in Crystal Lake, Wauconda, Fox Lake & across McHenry & Lake County, IL. Rebuilds, crowns, caps, flashing. Free estimates — ${PHONE}.`,
    serviceName: "Chimney Repair & Rebuilding",
    serviceDescription: "Rebuilds, caps, flue repair, and leak prevention.",
  },
  "/masonry-cleaning": {
    title: "Masonry Cleaning & Waterproofing in McHenry County, IL",
    description: `Professional masonry cleaning in Woodstock, Cary, Mundelein & across McHenry & Lake County, IL. Sealants, waterproofing & efflorescence removal. Free estimates — ${PHONE}.`,
    serviceName: "Masonry Waterproofing",
    serviceDescription: "Masonry cleaning, sealants, expansion joints, and skim coating.",
  },
  "/stair-repair": {
    title: "Stair Repair in McHenry County, IL | RCC Masonry",
    description: `Expert stair repair in McHenry, Antioch, Round Lake & across McHenry & Lake County, IL. Brick & concrete stair rebuilds. Free estimates — ${PHONE}.`,
    serviceName: "Stair Repair",
    serviceDescription: "Masonry and concrete stair rebuilds and resurfacing.",
  },
  "/foundation-repair": {
    title: "Foundation Repair in McHenry County, IL | RCC Masonry",
    description: `Foundation repair in Crystal Lake, Fox Lake, Wauconda & across McHenry & Lake County, IL. Crack injection, wall stabilization & waterproofing. Free estimates — ${PHONE}.`,
    serviceName: "Foundation Repair",
    serviceDescription: "Structural crack injection, wall stabilization, and basement waterproofing.",
  },
  "/underpinning": {
    title: "Foundation Underpinning in McHenry County, IL | RCC Masonry",
    description: `Foundation underpinning in Crystal Lake, McHenry, Libertyville & across McHenry & Lake County, IL. Mass concrete, beam-and-base & steel pier systems to stop settlement and add load capacity. Free estimates — ${PHONE}.`,
    serviceName: "Foundation Underpinning",
    serviceDescription: "Residential and commercial foundation underpinning using mass concrete, beam-and-base, and driven steel/helical pier systems to correct settlement and deepen foundations.",
  },
  "/historic-masonry-restoration": {
    title: "Historic Masonry Restoration | McHenry & Lake County",
    description: `Historic masonry restoration in Woodstock, Long Grove, Lake Forest & across McHenry & Lake County, IL. Lime mortar repointing, rubble foundation stabilization & historic district permits. Free estimates — ${PHONE}.`,
    serviceName: "Historic Masonry Restoration & Structural Preservation",
    serviceDescription: "Lime-mortar tuckpointing for pre-1920s brick, limestone and rubble foundation stabilization, underpinning, and historic district permit coordination.",
  },
  "/masonry-repair": {
    title: "Masonry Repair in McHenry County, IL | RCC Masonry",
    description: `Expert masonry repair in Woodstock, Barrington, Libertyville & across McHenry & Lake County, IL. Brick replacement & restoration. Free estimates — ${PHONE}.`,
    serviceName: "Masonry Repair",
    serviceDescription: "Expert brick repair, masonry restoration, and brick restoration services.",
  },
  "/masonry-contractor-near-me": {
    title: "Masonry Contractor Near Me | McHenry & Lake County, IL",
    description: `Trusted masonry contractor serving Crystal Lake, Barrington, Grayslake & all of McHenry & Lake County, IL. Licensed, bonded & insured. Free estimates — ${PHONE}.`,
    serviceName: "Masonry Contractor",
    serviceDescription: "Trusted local masonry experts serving McHenry and Lake County, IL.",
  },
  "/driveways-patios": {
    title: "Concrete Driveways & Patios in McHenry County, IL",
    description: `Concrete driveways & patios in Crystal Lake, Huntley, Mundelein & across McHenry & Lake County, IL. Broom, stamped & exposed aggregate. Free estimates — ${PHONE}.`,
    serviceName: "Concrete Driveways & Patios",
    serviceDescription: "Durable concrete driveways, patios, and walkways with broom, stamped, and exposed aggregate finishes.",
  },
  "/stamped-concrete": {
    title: "Stamped & Decorative Concrete in McHenry County, IL",
    description: `Custom stamped concrete in Barrington, Libertyville, Lake Zurich & across McHenry & Lake County, IL. Decorative patterns for patios & walkways. Free estimates — ${PHONE}.`,
    serviceName: "Stamped & Decorative Concrete",
    serviceDescription: "Custom stamped stone textures, colored concrete, and decorative finishes.",
  },
  "/garage-floors": {
    title: "Garage Floors & Slabs in McHenry County, IL | RCC Masonry",
    description: `Reinforced garage slabs in Huntley, Island Lake, McHenry & across McHenry & Lake County, IL. Fiber + mesh reinforcement. Free estimates — ${PHONE}.`,
    serviceName: "Garage Floors & Slabs",
    serviceDescription: "Reinforced garage slabs, foundation slabs, and industrial flatwork.",
  },
  "/pool-decks": {
    title: "Pool Decks in McHenry County, IL | RCC Masonry",
    description: `Slip-resistant concrete pool decks in Libertyville, Lake Zurich, Barrington & across McHenry & Lake County, IL. Built for safety & aesthetics. Free estimates — ${PHONE}.`,
    serviceName: "Pool Decks",
    serviceDescription: "Slip-resistant, cool-deck concrete pool surrounds built for safety and aesthetics.",
  },
  "/concrete-repair": {
    title: "Concrete Repair & Resurfacing in McHenry County, IL",
    description: `Concrete repair in Crystal Lake, Grayslake, Round Lake & across McHenry & Lake County, IL. Resurfacing, leveling, crack filling & patching. Free estimates — ${PHONE}.`,
    serviceName: "Concrete Repair & Resurfacing",
    serviceDescription: "Crack repair, leveling, resurfacing, and patching of damaged concrete surfaces.",
  },
  "/commercial-concrete": {
    title: "Commercial Concrete in McHenry County, IL | RCC Masonry",
    description: `Commercial concrete in Crystal Lake, Barrington, Libertyville & across McHenry & Lake County, IL. Parking lots, loading docks, ADA sidewalks & industrial slabs. Free estimates — ${PHONE}.`,
    serviceName: "Commercial Concrete",
    serviceDescription: "Large-scale commercial flatwork, parking lots, loading docks, ADA-compliant sidewalks, and industrial slabs.",
  },
  "/concrete-steps": {
    title: "Concrete Steps in McHenry County, IL | RCC Masonry",
    description: `Concrete step installation & repair in Lakemoor, Crystal Lake, McHenry & across McHenry & Lake County, IL. Code-compliant stairs. Free estimates — ${PHONE}.`,
    serviceName: "Concrete Steps",
    serviceDescription: "Expert concrete step installation and repair for residential and commercial properties.",
  },
  "/concrete-sidewalks": {
    title: "Concrete Sidewalks in McHenry County, IL | RCC Masonry",
    description: `Concrete sidewalk installation & repair in Grayslake, Mundelein, Wauconda & across McHenry & Lake County, IL. ADA-compliant. Free estimates — ${PHONE}.`,
    serviceName: "Concrete Sidewalks",
    serviceDescription: "Code-compliant sidewalks, curbs, and gutters for residential and commercial properties.",
  },
  "/commercial-masonry-contractor": {
    title: "Commercial Masonry Contractor | McHenry & Lake County, IL",
    description: `Commercial masonry contractor serving Crystal Lake, Barrington, Grayslake & across McHenry & Lake County, IL. Building restoration, tuckpointing & brick repair. Free estimates — ${PHONE}.`,
    serviceName: "Commercial Masonry",
    serviceDescription: "Building restoration, tuckpointing, and brick repair for commercial properties.",
  },
  "/commercial-concrete-contractor": {
    title: "Commercial Concrete Contractor | McHenry & Lake County, IL",
    description: `Commercial concrete contractor in Huntley, Mundelein, Woodstock & across McHenry & Lake County, IL. Parking lots, loading docks & industrial slabs. Free estimates — ${PHONE}.`,
    serviceName: "Commercial Concrete Contractor",
    serviceDescription: "Parking lots, loading docks, ADA sidewalks, and industrial slabs.",
  },
  "/commercial-retaining-walls": {
    title: "Commercial Retaining Walls | McHenry & Lake County, IL",
    description: `Commercial retaining walls in Crystal Lake, Libertyville, McHenry & across McHenry & Lake County, IL. Concrete, block & stone walls for grade changes. Free estimates — ${PHONE}.`,
    serviceName: "Commercial Retaining Walls",
    serviceDescription: "Structural retaining walls using concrete, block, or stone for grade changes and erosion control.",
  },
  "/parking-lot-concrete": {
    title: "Parking Lot Concrete | McHenry & Lake County, IL",
    description: `Parking lot concrete in Barrington, Grayslake, Huntley & across McHenry & Lake County, IL. Durable, code-compliant commercial paving. Free estimates — ${PHONE}.`,
    serviceName: "Parking Lot Concrete",
    serviceDescription: "Commercial parking lot concrete installation and repair.",
  },
  "/commercial-bollard-installation": {
    title: "Commercial Bollard Installation | McHenry & Lake County, IL",
    description: `Flat-rate commercial bollard installation & repair in Crystal Lake, Huntley, Grayslake & across McHenry & Lake County, IL. Schedule 40/80 steel posts in code-compliant concrete footings. Free estimates — ${PHONE}.`,
    serviceName: "Commercial Bollard Installation & Repair",
    serviceDescription: "Flat-rate steel-and-concrete safety bollard installation and repair for storefronts, parking lots, loading docks, drive-thrus, and fuel stations.",
  },
  "/warehouse-concrete-floors": {
    title: "Warehouse Concrete Floors | McHenry & Lake County, IL",
    description: `Warehouse concrete floors in McHenry, Woodstock, Mundelein & across McHenry & Lake County, IL. Industrial-grade slabs & flatwork. Free estimates — ${PHONE}.`,
    serviceName: "Warehouse Concrete Floors",
    serviceDescription: "Heavy-duty warehouse concrete floor installation and industrial-grade flatwork.",
  },
  "/loading-dock-concrete": {
    title: "Loading Dock Concrete | McHenry & Lake County, IL",
    description: `Loading dock concrete in Crystal Lake, Libertyville, Huntley & across McHenry & Lake County, IL. Built for heavy traffic & durability. Free estimates — ${PHONE}.`,
    serviceName: "Loading Dock Concrete",
    serviceDescription: "Loading dock concrete construction and repair built for heavy traffic.",
  },
  "/industrial-concrete-slabs": {
    title: "Industrial Concrete Slabs | McHenry & Lake County, IL",
    description: `Industrial concrete slabs in McHenry, Woodstock, Grayslake & across McHenry & Lake County, IL. Reinforced, heavy-duty construction. Free estimates — ${PHONE}.`,
    serviceName: "Industrial Concrete Slabs",
    serviceDescription: "Industrial-grade concrete slab installation with reinforced, heavy-duty construction.",
  },
  "/assisted-living-masonry-contractor": {
    title: "Assisted Living Masonry Contractor | McHenry County, IL",
    description: `Masonry for assisted living facilities in Crystal Lake, Libertyville, Barrington & across McHenry & Lake County, IL. ADA-compliant construction. Free estimates — ${PHONE}.`,
    serviceName: "Assisted Living Masonry",
    serviceDescription: "Specialized masonry services for assisted living facilities with ADA-compliant construction.",
  },
  "/apartment-building-masonry-repair": {
    title: "Apartment Building Masonry Repair | McHenry County, IL",
    description: `Apartment building masonry repair in Woodstock, Grayslake, Round Lake & across McHenry & Lake County, IL. Tuckpointing & brick restoration. Free estimates — ${PHONE}.`,
    serviceName: "Apartment Building Masonry Repair",
    serviceDescription: "Professional apartment building masonry repair, tuckpointing, and restoration.",
  },
  "/brick-building-repair": {
    title: "Brick Building Repair | McHenry & Lake County, IL",
    description: `Brick building repair in Crystal Lake, Barrington, Mundelein & across McHenry & Lake County, IL. Licensed masonry professionals. Free estimates — ${PHONE}.`,
    serviceName: "Brick Building Repair",
    serviceDescription: "Expert brick building repair and restoration services.",
  },
  "/tuckpointing-contractor": {
    title: "Tuckpointing Contractor | McHenry & Lake County, IL",
    description: `Trusted tuckpointing contractor in Crystal Lake, Woodstock, Wauconda & across McHenry & Lake County, IL. Mortar restoration & waterproofing. Free estimates — ${PHONE}.`,
    serviceName: "Tuckpointing Contractor",
    serviceDescription: "Trusted tuckpointing contractor for mortar restoration, brick repair, and waterproofing.",
  },
  "/foundation-repair-contractor": {
    title: "Foundation Repair Contractor | McHenry & Lake County, IL",
    description: `Licensed foundation repair contractor in Crystal Lake, Fox Lake, McHenry & across McHenry & Lake County, IL. Crack injection & wall stabilization. Free estimates — ${PHONE}.`,
    serviceName: "Foundation Repair Contractor",
    serviceDescription: "Licensed foundation repair contractor for crack injection, wall stabilization, and waterproofing.",
  },
  "/commercial-services": {
    title: "Commercial Services | McHenry & Lake County, IL",
    description: `Commercial masonry & concrete services in Crystal Lake, Barrington, Libertyville & across McHenry & Lake County, IL. Building restoration, parking lots & more. Free estimates — ${PHONE}.`,
    serviceName: "Commercial Services",
    serviceDescription: "Complete commercial masonry and concrete services including building restoration, parking lots, and ADA sidewalks.",
  },
  "/commercial-building-restoration": {
    title: "Commercial Building Restoration | McHenry & Lake County, IL",
    description: `Commercial building restoration in Woodstock, Grayslake, Barrington & across McHenry & Lake County, IL. Masonry repair & structural work. Free estimates — ${PHONE}.`,
    serviceName: "Commercial Building Restoration",
    serviceDescription: "Professional commercial building restoration including masonry repair and structural work.",
  },
  "/commercial-sidewalks-curbs": {
    title: "Commercial Sidewalks & Curbs | McHenry & Lake County, IL",
    description: `ADA-compliant commercial sidewalks & curbs in Crystal Lake, Mundelein, Huntley & across McHenry & Lake County, IL. Code-compliant construction. Free estimates — ${PHONE}.`,
    serviceName: "Commercial Sidewalks & Curbs",
    serviceDescription: "ADA-compliant commercial sidewalks and curbs with durable, code-compliant construction.",
  },
  "/commercial-foundation-repair": {
    title: "Commercial Foundation Repair | McHenry & Lake County, IL",
    description: `Commercial foundation repair in Crystal Lake, Libertyville, McHenry & across McHenry & Lake County, IL. Structural stabilization & waterproofing. Free estimates — ${PHONE}.`,
    serviceName: "Commercial Foundation Repair",
    serviceDescription: "Commercial foundation repair including structural stabilization and waterproofing.",
  },
  "/products": {
    title: "Masonry & Stone Products | RCC Masonry",
    description: `Browse premium masonry products — bricks, manufactured stone veneer, and natural stone from top manufacturers. Supply & installation in McHenry & Lake County, IL. Free estimates — ${PHONE}.`,
    serviceName: "Masonry & Stone Products",
    serviceDescription: "Premium masonry and stone products including bricks, manufactured stone veneer, and natural stone from top manufacturers.",
  },
  "/stamped-concrete-patterns": {
    title: "Stamped Concrete Patterns | RCC Masonry",
    description: `Browse 31 stamped concrete patterns — ashlar slate, cobblestone, flagstone, wood plank & brick textures for patios, driveways & walkways in McHenry & Lake County, IL. Free estimates — ${PHONE}.`,
    serviceName: "Stamped Concrete Patterns",
    serviceDescription: "Professional stamped concrete pattern selection with 31 designs across slate, cobblestone, flagstone, wood plank, and brick textures.",
  },
  "/concrete-stains": {
    title: "Concrete Stains & Finishes | RCC Masonry",
    description: `Browse 24 concrete stain colors — warm tans, rich browns, modern grays, bold reds & earthy sage for patios, driveways & interior floors in McHenry & Lake County, IL. Free estimates — ${PHONE}.`,
    serviceName: "Concrete Stains & Finishes",
    serviceDescription: "Professional concrete staining with 24 color options across tan, brown, gray, red, and sage color families for interior and exterior concrete surfaces.",
  },
  "/masonry-supply": {
    title: "Masonry Supply | RCC Masonry",
    description: `Masonry supply & materials in Lakemoor, Crystal Lake, Woodstock & across McHenry & Lake County, IL. Brick, stone, mortar & more. Free estimates — ${PHONE}.`,
    serviceName: "Masonry Supply",
    serviceDescription: "Quality masonry supply and materials including brick, stone, and mortar.",
  },
  "/manufactured-stone": {
    title: "Manufactured Stone | McHenry & Lake County, IL | RCC Masonry",
    description: `Manufactured stone veneer installation in Barrington, Lake Zurich, Libertyville & across McHenry & Lake County, IL. Affordable, lightweight options. Free estimates — ${PHONE}.`,
    serviceName: "Manufactured Stone",
    serviceDescription: "Manufactured stone veneer installation with affordable, lightweight options.",
  },
  "/natural-stone": {
    title: "Natural Stone | McHenry & Lake County, IL | RCC Masonry",
    description: `Natural stone masonry in Barrington, Lake Forest, Libertyville & across McHenry & Lake County, IL. Limestone, fieldstone & custom stonework. Free estimates — ${PHONE}.`,
    serviceName: "Natural Stone",
    serviceDescription: "Natural stone masonry installation including limestone, fieldstone, and custom stonework.",
  },
  "/masonry-fireplaces": {
    title: "Masonry Fireplaces | McHenry & Lake County, IL | RCC Masonry",
    description: `Custom masonry fireplaces in Crystal Lake, Barrington, Libertyville & across McHenry & Lake County, IL. Indoor & outdoor fireplaces, fire pits & hearths. Free estimates — ${PHONE}.`,
    serviceName: "Masonry Fireplaces",
    serviceDescription: "Custom masonry fireplace construction, repair, and restoration for indoor and outdoor applications.",
  },
  "/new-construction": {
    title: "New Construction Masonry | McHenry & Lake County, IL",
    description: `New construction masonry in Huntley, Crystal Lake, Grayslake & across McHenry & Lake County, IL. Brick walls, block foundations & stone facades. Free estimates — ${PHONE}.`,
    serviceName: "New Construction Masonry",
    serviceDescription: "New build masonry including brick walls, block foundations, stone facades, and commercial building envelopes.",
  },
  "/masonry-renovations": {
    title: "Masonry Renovations | McHenry & Lake County, IL",
    description: `Masonry renovations in Woodstock, Barrington, Mundelein & across McHenry & Lake County, IL. Facade updates, brick-to-stone conversions & exterior makeovers. Free estimates — ${PHONE}.`,
    serviceName: "Masonry Renovations",
    serviceDescription: "Complete masonry renovations including facade updates, conversions, structural upgrades, and exterior makeovers.",
  },
  "/caulking-expansion-joints": {
    title: "Caulking & Expansion Joints | McHenry & Lake County, IL",
    description: `Caulking & expansion joint repair in Crystal Lake, Wauconda, Fox Lake & across McHenry & Lake County, IL. Stop water infiltration. Free estimates — ${PHONE}.`,
    serviceName: "Caulking & Expansion Joints",
    serviceDescription: "Caulking, expansion joint repair, and sealant replacement to prevent water infiltration in masonry buildings.",
  },
  "/skim-coating": {
    title: "Skim Coating | McHenry & Lake County, IL | RCC Masonry",
    description: `Masonry skim coating in Woodstock, McHenry, Round Lake & across McHenry & Lake County, IL. Block wall finishing & spall repair. Free estimates — ${PHONE}.`,
    serviceName: "Skim Coating",
    serviceDescription: "Cement skim coating for surface restoration, block wall finishing, and spall repair.",
  },
  "/limestone-installation": {
    title: "Limestone Installation | McHenry & Lake County, IL",
    description: `Custom limestone installation in Barrington, Libertyville, Lake Forest & across McHenry & Lake County, IL. Sills, caps, copings, steps & columns. Free estimates — ${PHONE}.`,
    serviceName: "Limestone Installation",
    serviceDescription: "Custom limestone installation including sills, caps, copings, steps, columns, and facade applications.",
  },
  "/window-door-leak-repair": {
    title: "Window & Door Leak Repair | McHenry & Lake County, IL",
    description: `Window & door leak repair in Crystal Lake, Grayslake, Cary & across McHenry & Lake County, IL. Flashing repair, weep holes & sealant replacement. Free estimates — ${PHONE}.`,
    serviceName: "Window & Door Leak Repair",
    serviceDescription: "Masonry flashing repair, weep hole installation, and sealant replacement to stop water leaks around windows and doors.",
  },
  "/masonry-design": {
    title: "Masonry Design Services | McHenry & Lake County, IL",
    description: `Masonry design consultation in Crystal Lake, Barrington, Libertyville & across McHenry & Lake County, IL. Material selection, patterns & color schemes. Free consultations — ${PHONE}.`,
    serviceName: "Masonry Design",
    serviceDescription: "Masonry design consultation including material selection, pattern layouts, and architectural coordination.",
  },
  "/retaining-walls": {
    title: "Retaining Walls | McHenry & Lake County, IL | RCC Masonry",
    description: `Retaining wall construction in Crystal Lake, Barrington, Libertyville & across McHenry & Lake County, IL. Block, stone, concrete & boulder walls. Free estimates — ${PHONE}.`,
    serviceName: "Retaining Walls",
    serviceDescription: "Retaining wall construction using block, stone, poured concrete, and boulder for residential and commercial properties.",
  },
  "/cracked-brick-repair": {
    title: "Cracked Brick Repair in McHenry & Lake County, IL",
    description: `Cracked or deteriorating bricks in Crystal Lake, Woodstock, or Grayslake? Expert brick repair across McHenry & Lake County, IL. Free estimates — ${PHONE}.`,
    serviceName: "Cracked Brick Repair",
    serviceDescription: "Professional cracked brick repair, brick replacement, and mortar restoration for deteriorating brickwork.",
  },
  "/leaning-chimney-repair": {
    title: "Leaning Chimney Repair in McHenry & Lake County, IL",
    description: `Chimney leaning or separating? Expert leaning chimney repair in Fox Lake, Wauconda, McHenry & across McHenry & Lake County, IL. Free estimates — ${PHONE}.`,
    serviceName: "Leaning Chimney Repair",
    serviceDescription: "Structural repair and rebuilding of leaning, tilting, and separating chimneys.",
  },
  "/spalling-brick-repair": {
    title: "Spalling Brick Repair in McHenry & Lake County, IL",
    description: `Flaking or crumbling brick? Expert spalling brick repair in Woodstock, Barrington, Mundelein & across McHenry & Lake County, IL. Free estimates — ${PHONE}.`,
    serviceName: "Spalling Brick Repair",
    serviceDescription: "Professional spalling brick repair, brick replacement, and waterproofing to stop freeze-thaw damage.",
  },
  "/sinking-concrete-driveway-repair": {
    title: "Sinking Concrete Driveway Repair | McHenry County, IL",
    description: `Sinking driveway in Crystal Lake, Round Lake, or Huntley? Expert slab lifting & driveway repair across McHenry & Lake County, IL. Free estimates — ${PHONE}.`,
    serviceName: "Sinking Concrete Driveway Repair",
    serviceDescription: "Professional repair of sunken, settling, and uneven concrete driveways using foam lifting and full replacement.",
  },
  "/uneven-sidewalk-repair": {
    title: "Uneven Sidewalk Repair in McHenry & Lake County, IL",
    description: `Tripping hazard from uneven sidewalks in Grayslake, Antioch, or Cary? Expert sidewalk leveling across McHenry & Lake County, IL. Free estimates — ${PHONE}.`,
    serviceName: "Uneven Sidewalk Repair",
    serviceDescription: "Professional repair of uneven, lifted, and settling sidewalks including foam leveling, panel replacement, and root barriers.",
  },
  "/foundation-wall-crack-repair": {
    title: "Foundation Wall Crack Repair in McHenry & Lake County, IL",
    description: `Basement wall cracks in Crystal Lake, Fox Lake, or Wauconda? Expert foundation crack repair across McHenry & Lake County, IL. Free estimates — ${PHONE}.`,
    serviceName: "Foundation Wall Crack Repair",
    serviceDescription: "Professional foundation wall crack repair including epoxy injection, carbon fiber reinforcement, and wall stabilization.",
  },
  "/tuckpointing-mchenry-county-il": {
    title: "Tuckpointing in McHenry County, IL | RCC Masonry",
    description: `Expert tuckpointing across McHenry County, IL — Crystal Lake, Woodstock, McHenry, Cary & more. Waterproof your brick. Free estimates — ${PHONE}.`,
    serviceName: "Tuckpointing in McHenry County, IL",
    serviceDescription: "Mortar restoration and tuckpointing across McHenry County, IL — built for freeze-thaw climate.",
  },
  "/chimney-repair-lake-county-il": {
    title: "Chimney Repair in Lake County, IL | RCC Masonry",
    description: `Chimney repair across Lake County, IL — Libertyville, Grayslake, Wauconda, Lake Zurich & more. Rebuilds, crowns, caps. Free estimates — ${PHONE}.`,
    serviceName: "Chimney Repair in Lake County, IL",
    serviceDescription: "Chimney rebuilds, crown and cap replacement, flashing, and leak repair across Lake County, IL.",
  },
  "/concrete-driveway-lakemoor-il": {
    title: "Concrete Driveway in Lakemoor, IL | RCC Masonry",
    description: `Concrete driveway installation and replacement in Lakemoor, IL and surrounding McHenry County. Reinforced slabs, broom & stamped finishes. Free estimates — ${PHONE}.`,
    serviceName: "Concrete Driveway in Lakemoor, IL",
    serviceDescription: "Concrete driveway installation, replacement, and repair in Lakemoor, IL — reinforced for Illinois winters.",
  },
  "/stamped-concrete-mchenry-il": {
    title: "Stamped Concrete in McHenry, IL | RCC Masonry",
    description: `Custom stamped concrete patios, walkways & driveways in McHenry, IL. Slate, cobblestone, wood plank & brick patterns. Free estimates — ${PHONE}.`,
    serviceName: "Stamped Concrete in McHenry, IL",
    serviceDescription: "Decorative stamped concrete patios, walkways, and driveways in McHenry, IL with sealed, color-hardened finishes.",
  },
  "/retaining-walls-northern-illinois": {
    title: "Retaining Walls in Northern Illinois | RCC Masonry",
    description: `Block, stone, and concrete retaining walls across Northern Illinois — McHenry & Lake County. Engineered for grade changes and erosion. Free estimates — ${PHONE}.`,
    serviceName: "Retaining Walls in Northern Illinois",
    serviceDescription: "Block, stone, boulder, and poured concrete retaining walls across Northern Illinois — engineered for clay soil and freeze-thaw.",
  },
};

function buildStaticRoutes(): Record<string, RouteMeta> {
  const routes: Record<string, RouteMeta> = {};

  routes["/"] = {
    title: `McHenry County Masonry & Concrete Contractor | RCC Masonry`,
    description: `Masonry & concrete contractor in Lakemoor, IL serving McHenry & Lake County. Tuckpointing, chimney, foundation, driveways, patios. Call ${PHONE}.`,
    canonical: "/",
    ogTitle: `McHenry County Masonry & Concrete Contractor | RCC Masonry`,
    ogDescription: `Masonry & concrete contractor in Lakemoor, IL serving McHenry & Lake County. Tuckpointing, chimney, foundation, driveways, patios. Call ${PHONE}.`,
    jsonLd: [],
  };

  for (const [path, config] of Object.entries(serviceRouteConfigs)) {
    routes[path] = {
      title: config.title,
      description: config.description,
      canonical: path,
      jsonLd: [
        makeServiceSchema(config.serviceName, config.serviceDescription, path),
        makeBreadcrumb(config.serviceName, path),
      ],
    };
  }

  routes["/masonry-services"] = {
    title: "Masonry Services in McHenry & Lake County, IL | RCC Masonry",
    description: `Masonry contractor in McHenry & Lake County, IL — tuckpointing, chimney repair, brick veneer, stone masonry, foundation repair. Free estimates — ${PHONE}.`,
    canonical: "/masonry-services",
    jsonLd: [
      makeServiceSchema("Masonry Services", "Complete masonry services including tuckpointing, chimney repair, brick veneer, stone masonry, and foundation repair.", "/masonry-services"),
      makeBreadcrumb("Masonry Services", "/masonry-services"),
    ],
  };

  routes["/concrete-services"] = {
    title: "Concrete Services in McHenry & Lake County, IL | RCC Masonry",
    description: `Concrete contractor in McHenry & Lake County, IL — driveways, patios, stamped concrete, garage floors, pool decks. Free estimates — ${PHONE}.`,
    canonical: "/concrete-services",
    jsonLd: [
      makeServiceSchema("Concrete Services", "Full-service concrete contractor offering driveways, patios, stamped concrete, garage floors, pool decks, and commercial flatwork.", "/concrete-services"),
      makeBreadcrumb("Concrete Services", "/concrete-services"),
    ],
  };

  routes["/testimonials"] = {
    title: "Testimonials | RCC Masonry",
    description: `Read real customer reviews and testimonials for ${BUSINESS_NAME}. 5-star rated masonry and concrete contractor in McHenry & Lake County, IL.`,
    canonical: "/testimonials",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"],
        "@id": `${SITE_URL}/#business`,
        name: BUSINESS_NAME,
        url: SITE_URL,
        telephone: PHONE_E164,
        image: `${SITE_URL}/images/rcc_new_driveway_residential.webp`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lakemoor",
          addressRegion: "IL",
          postalCode: "60051",
          addressCountry: "US",
        },
        priceRange: "$$",
        aggregateRating: aggregateRatingSchema,
        review: reviews.map(getReviewSchema),
      },
      makeBreadcrumb("Testimonials", "/testimonials"),
    ],
  };

  routes["/service-area"] = {
    title: "Service Area | McHenry, Lake County & North Shore, IL",
    description: `${BUSINESS_NAME} serves McHenry County, Lake County, and Chicago's North Shore from offices in Lakemoor and Northfield, IL. Find masonry and concrete services in your city. Free estimates — ${PHONE}.`,
    canonical: "/service-area",
    jsonLd: [makeBreadcrumb("Service Area", "/service-area")],
  };

  routes["/contact-us"] = {
    title: "Contact Us | RCC Masonry",
    description: `Contact ${BUSINESS_NAME} for a free estimate on masonry and concrete services in McHenry & Lake County, IL. Call ${PHONE} or fill out our contact form.`,
    canonical: "/contact-us",
    jsonLd: [makeBreadcrumb("Contact Us", "/contact-us")],
  };

  routes["/projects"] = {
    title: "Projects & Portfolio | RCC Masonry",
    description: `View our portfolio of completed masonry and concrete projects in McHenry & Lake County, IL. Driveways, patios, tuckpointing, chimney repairs, and more.`,
    canonical: "/projects",
    jsonLd: [makeBreadcrumb("Projects", "/projects")],
  };

  routes["/blog"] = {
    title: "Masonry & Concrete Blog | McHenry & Lake County, IL",
    description: `Expert masonry & concrete tips, cost guides, and repair advice for McHenry & Lake County, IL — tuckpointing, chimney repair, concrete driveways, foundation repair & more from ${BUSINESS_NAME}.`,
    canonical: "/blog",
    jsonLd: [makeBreadcrumb("Blog", "/blog")],
  };

  routes["/about"] = {
    title: "About RCC Masonry & Concrete | Lakemoor, IL Contractor",
    description: `Family-owned masonry & concrete contractor in Lakemoor, IL since 2020. 15+ years experience and 500+ projects across McHenry & Lake County. Call ${PHONE}.`,
    canonical: "/about",
    jsonLd: [makeBreadcrumb("About", "/about")],
  };

  routes["/mortar-colors"] = {
    title: "Mortar Color Chart | RCC Masonry",
    description: `Browse 100+ mortar colors for tuckpointing & brick repair in McHenry & Lake County, IL. Color-matched to your existing mortar by ${BUSINESS_NAME}. Free estimates — ${PHONE}.`,
    canonical: "/mortar-colors",
    jsonLd: [makeBreadcrumb("Mortar Colors", "/mortar-colors")],
  };

  routes["/faq"] = {
    title: "62 Expert Answers: Masonry & Concrete FAQ | RCC Masonry",
    description: `62 expert answers about concrete driveways, tuckpointing, chimney repair, foundation repair & more in McHenry & Lake County, IL. Mortar types, cold-weather pouring, scaling prevention — from ${BUSINESS_NAME}.`,
    canonical: "/faq",
    jsonLd: [makeBreadcrumb("FAQ", "/faq")],
  };

  // ---- Learning Center (interactive tools + topic hubs) ----
  routes["/learn"] = {
    title: fitBrand("Learning Center: Brick & Concrete Guides and Tools"),
    description: `Free interactive tools and guides from ${BUSINESS_NAME}: diagnose brick damage, estimate project costs, and learn how driveways, walls and mortar really work.`,
    canonical: "/learn",
    jsonLd: [makeBreadcrumb("Learning Center", "/learn")],
  };
  for (const tool of learnTools) {
    const path = `/learn/${tool.slug}`;
    routes[path] = {
      title: fitBrand(tool.metaTitle),
      description: tool.metaDescription,
      canonical: path,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: tool.name,
          description: tool.metaDescription,
          url: `${SITE_URL}${path}`,
          learningResourceType: "Interactive tool",
          isAccessibleForFree: true,
          inLanguage: "en-US",
          provider: { "@id": `${SITE_URL}/#business` },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Learning Center", item: `${SITE_URL}/learn` },
            { "@type": "ListItem", position: 3, name: tool.name, item: `${SITE_URL}${path}` },
          ],
        },
      ],
    };
  }
  for (const topic of learnTopics) {
    const path = `/learn/topics/${topic.slug}`;
    routes[path] = {
      title: fitBrand(topic.metaTitle),
      description: topic.metaDescription,
      canonical: path,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Learning Center", item: `${SITE_URL}/learn` },
            { "@type": "ListItem", position: 3, name: topic.name, item: `${SITE_URL}${path}` },
          ],
        },
      ],
    };
  }

  return routes;
}

const staticRoutes = buildStaticRoutes();

const questionBlogMeta: Record<string, { title: string; description: string; datePublished: string }> = {
  "lime-mortar-vs-portland-cement-historic-brick": {
    title: "Lime Mortar vs Portland Cement for Historic Brick",
    description: "Portland cement mortar destroys pre-1920s brick. Learn why lime mortar matters for historic homes, how to spot cement damage, and how proper repointing saves old brick.",
    datePublished: "2026-07-22",
  },
  "interesting-facts-about-concrete": {
    title: "15 Fascinating Facts About Concrete",
    description: "From ancient Roman harbors to self-healing mixes, here are 15 surprising facts about concrete — the world's most-used building material. Explained by RCC Masonry & Concrete.",
    datePublished: "2026-06-12",
  },
  "concrete-vs-cement-facts": {
    title: "Concrete vs Cement: The Facts You Should Know",
    description: "Concrete and cement are not the same thing. Learn the real difference, what concrete is made of, how PSI works, and which facts matter for Illinois homes and businesses.",
    datePublished: "2026-06-12",
  },
  "concrete-driveway-vs-asphalt-illinois": {
    title: "Concrete Driveway vs Asphalt for Illinois Weather",
    description: "Concrete driveway vs asphalt in Illinois — compare cost, durability, maintenance, and freeze-thaw performance. Expert advice from RCC Masonry & Concrete.",
    datePublished: "2026-04-02",
  },
  "how-long-does-tuckpointing-last": {
    title: "How Long Does Tuckpointing Last? Lifespan Guide",
    description: "How long does tuckpointing last? 25–30 years with proper materials and technique. Learn what affects lifespan, maintenance tips, and when to re-tuckpoint.",
    datePublished: "2026-04-02",
  },
  "concrete-patio-cost-illinois": {
    title: "How Much Does a Concrete Patio Cost in Illinois?",
    description: "How much does a concrete patio cost in Illinois? $8–$20/sq ft depending on size and finish. Detailed cost breakdown by type — brushed, stamped, stained.",
    datePublished: "2026-04-02",
  },
  "permit-for-concrete-work-illinois": {
    title: "Do I Need a Permit for Concrete Work in Illinois?",
    description: "Do you need a permit for concrete work in Illinois? Learn when permits are required in McHenry & Lake County, what happens without one, and how the process works.",
    datePublished: "2026-04-02",
  },
  "what-causes-cracks-in-concrete": {
    title: "What Causes Cracks in Concrete and How to Prevent Them",
    description: "What causes cracks in concrete? Shrinkage, settlement, freeze-thaw, and overloading. Learn how to prevent concrete cracks with proper sub-base, joints, and curing.",
    datePublished: "2026-04-02",
  },
  "brick-vs-stone-veneer-illinois": {
    title: "Brick vs Stone Veneer for Illinois Homes",
    description: "Brick vs stone veneer for your Illinois home — compare real brick, natural stone, and manufactured stone on cost, durability, aesthetics, and maintenance.",
    datePublished: "2026-04-02",
  },
  "tuckpointing-vs-repointing-difference": {
    title: "What Is the Difference Between Tuckpointing and Repointing?",
    description: "Tuckpointing vs repointing — what's the difference? Learn the technical distinction, when each is needed, and cost differences. Expert masonry guide from RCC.",
    datePublished: "2026-04-02",
  },
  "chimney-inspection-repair-schedule": {
    title: "How Often Should a Chimney Be Inspected and Repaired?",
    description: "How often should a chimney be inspected? Annually, per NFPA. Learn recommended schedules, common problems in Illinois, and signs repair is overdue.",
    datePublished: "2026-04-02",
  },
  "pour-concrete-cold-weather-illinois": {
    title: "Can You Pour Concrete in Cold Weather in Illinois?",
    description: "Can you pour concrete in cold weather in Illinois? Yes, with precautions. Learn temperature requirements, risks, protective measures, and the best time of year to pour.",
    datePublished: "2026-04-02",
  },
  "foundation-repair-cost-illinois": {
    title: "How Much Does Foundation Repair Cost in Illinois?",
    description: "How much does foundation repair cost in Illinois? $500–$15,000+ depending on repair type. Cost ranges for crack injection, piering, wall stabilization, and more.",
    datePublished: "2026-04-02",
  },
};

function slugToTitle(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function fitBrand(base: string, brand = " | RCC Masonry"): string {
  return base.length + brand.length <= 60 ? base + brand : base;
}

function getMetaForRoute(url: string): RouteMeta {
  const pathname = url.split("?")[0].split("#")[0].replace(/\/$/, "") || "/";

  if (staticRoutes[pathname]) {
    return staticRoutes[pathname];
  }

  const serviceAreaMatch = pathname.match(/^\/service-area\/([^/]+)$/);
  if (serviceAreaMatch) {
    const citySlug = serviceAreaMatch[1];
    const city = slugToTitle(citySlug);
    const cityZip = SERVICE_AREA_CITIES.find(c => c.name.toLowerCase() === city.toLowerCase())?.zip;
    return {
      title: fitBrand(`Masonry & Concrete Contractor in ${city}, IL`),
      description: `Masonry & concrete contractor in ${city}, IL — tuckpointing, chimney repair, driveways, patios, foundation. Free estimates — ${PHONE}.`,
      canonical: `/service-area/${citySlug}`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Masonry & Concrete Services in ${city}, IL`,
          description: `Professional masonry and concrete services serving ${city}, IL. Tuckpointing, chimney repair, driveways, patios, foundation repair, and more.`,
          url: `${SITE_URL}/service-area/${citySlug}`,
          provider: { "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"], "@id": `${SITE_URL}/#business`, name: BUSINESS_NAME },
          areaServed: [
            { "@type": "City", name: `${city}, IL`, containedInPlace: { "@type": "State", name: "Illinois" } },
            ...(cityZip ? [{ "@type": "PostalAddress", postalCode: cityZip, addressRegion: "IL", addressCountry: "US" }] : []),
            { "@type": "AdministrativeArea", name: "McHenry County, IL" },
            { "@type": "AdministrativeArea", name: "Lake County, IL" },
          ],
          serviceArea: serviceAreaGeo,
        },
        makeBreadcrumb(`${city}, IL`, `/service-area/${citySlug}`),
      ],
    };
  }

  const concreteServicesCityMatch = pathname.match(/^\/concrete-services\/([^/]+)$/);
  if (concreteServicesCityMatch) {
    const citySlug = concreteServicesCityMatch[1];
    const city = slugToTitle(citySlug);
    const cityZip = SERVICE_AREA_CITIES.find(c => c.name.toLowerCase() === city.toLowerCase())?.zip;
    return {
      title: fitBrand(`Concrete Contractor in ${city}, IL`),
      description: `Concrete contractor in ${city}, IL — driveways, patios, stamped concrete, garage floors, pool decks. Free estimates — ${PHONE}.`,
      canonical: `/concrete-services/${citySlug}`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Concrete Services in ${city}, IL`,
          description: `Professional concrete services in ${city}, IL — driveways, patios, stamped concrete, garage floors, pool decks, and commercial flatwork.`,
          url: `${SITE_URL}/concrete-services/${citySlug}`,
          provider: { "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"], "@id": `${SITE_URL}/#business`, name: BUSINESS_NAME },
          areaServed: [
            { "@type": "City", name: `${city}, IL`, containedInPlace: { "@type": "State", name: "Illinois" } },
            ...(cityZip ? [{ "@type": "PostalAddress", postalCode: cityZip, addressRegion: "IL", addressCountry: "US" }] : []),
            { "@type": "AdministrativeArea", name: "McHenry County, IL" },
            { "@type": "AdministrativeArea", name: "Lake County, IL" },
          ],
          serviceArea: serviceAreaGeo,
        },
        makeBreadcrumb(`Concrete Services in ${city}`, `/concrete-services/${citySlug}`),
      ],
    };
  }

  const bollardCityMatch = pathname.match(/^\/commercial-bollard-installation\/([^/]+)$/);
  if (bollardCityMatch) {
    const citySlug = bollardCityMatch[1];
    const city = slugToTitle(citySlug);
    const cityZip = SERVICE_AREA_CITIES.find(c => c.name.toLowerCase() === city.toLowerCase())?.zip;
    return {
      title: fitBrand(`Commercial Bollard Installation in ${city}, IL`),
      description: `Flat-rate commercial bollard installation & repair in ${city}, IL — Schedule 40/80 steel posts in code-compliant concrete footings for storefronts, parking lots & loading docks. Free estimates — ${PHONE}.`,
      canonical: `/commercial-bollard-installation/${citySlug}`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Commercial Bollard Installation in ${city}, IL`,
          description: `Flat-rate steel-and-concrete safety bollard installation and repair in ${city}, IL for storefronts, parking lots, loading docks, drive-thrus, and fuel stations.`,
          url: `${SITE_URL}/commercial-bollard-installation/${citySlug}`,
          provider: { "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"], "@id": `${SITE_URL}/#business`, name: BUSINESS_NAME },
          areaServed: [
            { "@type": "City", name: `${city}, IL`, containedInPlace: { "@type": "State", name: "Illinois" } },
            ...(cityZip ? [{ "@type": "PostalAddress", postalCode: cityZip, addressRegion: "IL", addressCountry: "US" }] : []),
            { "@type": "AdministrativeArea", name: "McHenry County, IL" },
            { "@type": "AdministrativeArea", name: "Lake County, IL" },
          ],
          serviceArea: serviceAreaGeo,
        },
        makeBreadcrumb(`Commercial Bollard Installation in ${city}`, `/commercial-bollard-installation/${citySlug}`),
      ],
    };
  }

  const masonryServicesCityMatch = pathname.match(/^\/masonry-services\/([^/]+)$/);
  if (masonryServicesCityMatch) {
    const citySlug = masonryServicesCityMatch[1];
    const city = slugToTitle(citySlug);
    const cityZip = SERVICE_AREA_CITIES.find(c => c.name.toLowerCase() === city.toLowerCase())?.zip;
    return {
      title: fitBrand(`Masonry Contractor in ${city}, IL`),
      description: `Masonry contractor in ${city}, IL — tuckpointing, chimney repair, brick veneer, stone masonry, foundation repair. Free estimates — ${PHONE}.`,
      canonical: `/masonry-services/${citySlug}`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Masonry Services in ${city}, IL`,
          description: `Expert masonry services in ${city}, IL — tuckpointing, chimney repair, brick veneer, stone masonry, and foundation repair.`,
          url: `${SITE_URL}/masonry-services/${citySlug}`,
          provider: { "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"], "@id": `${SITE_URL}/#business`, name: BUSINESS_NAME },
          areaServed: [
            { "@type": "City", name: `${city}, IL`, containedInPlace: { "@type": "State", name: "Illinois" } },
            ...(cityZip ? [{ "@type": "PostalAddress", postalCode: cityZip, addressRegion: "IL", addressCountry: "US" }] : []),
            { "@type": "AdministrativeArea", name: "McHenry County, IL" },
            { "@type": "AdministrativeArea", name: "Lake County, IL" },
          ],
          serviceArea: serviceAreaGeo,
        },
        makeBreadcrumb(`Masonry Services in ${city}`, `/masonry-services/${citySlug}`),
      ],
    };
  }

  const blogMatch = pathname.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const slug = blogMatch[1];
    const blogMeta = questionBlogMeta[slug];
    const title = blogTitles[slug] || blogMeta?.title || slugToTitle(slug);
    const description = blogMeta?.description || `Read about ${title.toLowerCase()} — expert insights and guidance from ${BUSINESS_NAME}, your trusted masonry and concrete contractor in McHenry & Lake County, IL.`;
    return {
      title: fitBrand(title, " | RCC Blog"),
      description,
      canonical: `/blog/${slug}`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: title,
          description,
          url: `${SITE_URL}/blog/${slug}`,
          author: { "@type": "Organization", name: BUSINESS_NAME, url: SITE_URL },
          publisher: { "@type": "Organization", name: BUSINESS_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.png` } },
          datePublished: blogMeta?.datePublished || undefined,
        },
        makeBreadcrumb(title, `/blog/${slug}`),
      ],
    };
  }

  // Project-specific meta overrides for high-priority projects.
  // Keep keys in sync with `projects` in client/src/pages/ProjectPage.tsx.
  // Falls back to slug-derived title for projects not listed here.
  const projectPageMeta: Record<string, { title: string; description: string }> = {
    "historic-restoration-nicodemus-kansas": {
      title: "National Historic Site Restoration — Nicodemus, Kansas",
      description: `RCC Masonry restored a building at the Nicodemus National Historic Site in Kansas — full-building tuckpointing, stone replacement, window repair, and a new chimney cap.`,
    },
  };

  const projectMatch = pathname.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) {
    const slug = projectMatch[1];
    const projectMeta = projectPageMeta[slug];
    const title = projectTitles[slug] || projectMeta?.title || slugToTitle(slug);
    const description = projectMeta?.description || `Case study: ${title}. View this completed masonry and concrete project by ${BUSINESS_NAME} in McHenry & Lake County, IL.`;
    return {
      title: fitBrand(title),
      description,
      canonical: `/projects/${slug}`,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description: `Case study: ${title}. Completed masonry and concrete project by ${BUSINESS_NAME}.`,
          url: `${SITE_URL}/projects/${slug}`,
          author: { "@type": "Organization", name: BUSINESS_NAME, url: SITE_URL },
          publisher: { "@type": "Organization", name: BUSINESS_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.png` } },
        },
        makeBreadcrumb(title, `/projects/${slug}`),
      ],
    };
  }

  return {
    title: "Page Not Found | RCC Masonry",
    description: `The page you're looking for doesn't exist. Visit ${BUSINESS_NAME} for masonry and concrete services in McHenry & Lake County, IL.`,
    canonical: pathname,
  };
}

function buildMetaTags(meta: RouteMeta): string {
  const canonical = `${SITE_URL}${meta.canonical}`;
  const ogTitle = meta.ogTitle || meta.title;
  const ogDesc = meta.ogDescription || meta.description;
  const ogImage = meta.ogImage || DEFAULT_IMAGE;

  const lines = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
    ``,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `<meta property="og:title" content="${escapeAttr(ogTitle)}" />`,
    `<meta property="og:description" content="${escapeAttr(ogDesc)}" />`,
    `<meta property="og:image" content="${escapeAttr(ogImage)}" />`,
    `<meta property="og:site_name" content="${BUSINESS_NAME}" />`,
    `<meta property="og:locale" content="en_US" />`,
    ``,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(ogDesc)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImage)}" />`,
  ];

  if (meta.jsonLd && meta.jsonLd.length > 0) {
    for (const schema of meta.jsonLd) {
      lines.push(
        ``,
        `<script type="application/ld+json">${JSON.stringify(schema)}</script>`,
      );
    }
  }

  return lines.join("\n    ");
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeAttr(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const HOME_HERO_PRELOAD = `<link
      rel="preload"
      as="image"
      type="image/webp"
      href="/images/home_hero-1024.webp"
      imagesrcset="/images/home_hero-640.webp 640w, /images/home_hero-1024.webp 1024w, /images/home_hero-1600.webp 1600w"
      imagesizes="(max-width: 640px) 640px, (max-width: 1024px) 1024px, 1600px"
      fetchpriority="high"
    />`;

const MASONRY_HERO_PRELOAD = `<link
      rel="preload"
      as="image"
      type="image/webp"
      href="/images/tuckpointing_brick_2-1024.webp"
      imagesrcset="/images/tuckpointing_brick_2-640.webp 640w, /images/tuckpointing_brick_2-1024.webp 1024w, /images/tuckpointing_brick_2.webp 1280w"
      imagesizes="(max-width: 640px) 640px, (max-width: 1024px) 1024px, 1280px"
      fetchpriority="high"
    />`;

const CONCRETE_HERO_PRELOAD = `<link
      rel="preload"
      as="image"
      type="image/webp"
      href="/images/concrete_hero-1024.webp"
      imagesrcset="/images/concrete_hero-640.webp 640w, /images/concrete_hero-1024.webp 1024w, /images/concrete_hero-1600.webp 1600w"
      imagesizes="(max-width: 640px) 640px, (max-width: 1024px) 1024px, 1600px"
      fetchpriority="high"
    />`;

function getHeroPreloadFor(url: string): string {
  const pathname = url.split("?")[0].split("#")[0].replace(/\/$/, "") || "/";
  if (pathname === "/") return HOME_HERO_PRELOAD;
  if (pathname === "/masonry-services") return MASONRY_HERO_PRELOAD;
  if (pathname === "/concrete-services") return CONCRETE_HERO_PRELOAD;
  return "";
}

export function getSitemapSources(): {
  staticPaths: string[];
  blogSlugs: string[];
  projectSlugs: string[];
} {
  return {
    staticPaths: Object.keys(staticRoutes),
    blogSlugs: [
      ...new Set([...Object.keys(blogTitles), ...Object.keys(questionBlogMeta)]),
    ],
    projectSlugs: Object.keys(projectTitles),
  };
}
// Google Analytics 4 — set GA4_MEASUREMENT_ID (e.g. "G-XXXXXXXXXX") in Replit
// Secrets to turn it on. Shares the existing gtag.js loader used by Google Ads.
function getGa4Snippet(): string {
  const id = (process.env.GA4_MEASUREMENT_ID || "").trim();
  if (!/^G-[A-Z0-9]+$/.test(id)) return "";
  return `<script>gtag('config','${id}');</script>`;
}

export function injectMeta(html: string, url: string): string {
  const meta = getMetaForRoute(url);
  const metaTags = buildMetaTags(meta);
  const heroPreload = getHeroPreloadFor(url);
  return html
    .replace("<!-- SSR_META -->", metaTags)
    .replace("<!-- SSR_HERO_PRELOAD -->", heroPreload)
    .replace("<!-- SSR_GA4 -->", getGa4Snippet());
}
