import { cityToSlug, isPriorityCitySlug } from "@shared/cities";
import { Phone, MapPin, Calendar, Ruler, ArrowLeft, ChevronRight, Clock, Mail, Star, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "wouter";
import { useState } from "react";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";

import logoImage from "@assets/rcc-logo_1772650162043.webp";

export interface Project {
  slug: string;
  title: string;
  tags: string[];
  overview: string;
  location: string;
  scope: string;
  completion: string;
  serviceType: string;
  images: string[];
  videos?: { src: string; poster: string; caption: string }[];
  relatedService: { title: string; link: string };
}

export const projects: Project[] = [
  {
    slug: "white-brick-home-exterior-libertyville",
    title: "White Brick Home Exterior",
    tags: ["Brick Veneer", "Residential"],
    overview: "Our masons laid the white brick on this Libertyville home, from the foundation line up to the peak of the steep front gable. The front entry sits inside a rounded brick arch, laid over a temporary plywood form that stays in place until the mortar has set. Along the side of the house we built a long raised planter: concrete block with steel bars inside, white brick on the outside held to the block with metal ties, and a cap along the top. The photos and videos follow the job from house wrap and scaffolding to the finished brick face.",
    location: "Libertyville, IL",
    scope: "White brick on the front gable and side return, arched entry, raised block-and-brick planter",
    completion: "Photographed October to December 2026",
    serviceType: "Masonry",
    images: [
      "/images/rcc_libertyville_brick_home.webp",
      "/images/rcc_libertyville_brick_scaffold.webp",
      "/images/rcc_libertyville_brick_gable.webp",
      "/images/rcc_libertyville_brick_arch.webp",
      "/images/rcc_libertyville_block_backup.webp",
      "/images/rcc_libertyville_brick_dusk.webp",
    ],
    videos: [
      { src: "/videos/rcc_libertyville_brick_walkaround.mp4", poster: "/images/rcc_libertyville_brick_walkaround_poster.webp", caption: "Walk around the white brick front, arched entry and side planter" },
      { src: "/videos/rcc_libertyville_planter_wall.mp4", poster: "/images/rcc_libertyville_planter_wall_poster.webp", caption: "The raised brick planter with its cap in place" },
    ],
    relatedService: { title: "Brick Veneer Services", link: "/brick-veneer" },
  },
  {
    slug: "warehouse-trench-drain-floor-woodridge",
    title: "Warehouse Trench Drain & Floor Slab",
    tags: ["Commercial Concrete", "Commercial"],
    overview: "Inside this Woodridge warehouse, long strips of the existing floor were cut out and removed to make room for new trench drains and underground plumbing. Before the pour, a yellow vapor barrier went down over the stone base and a grid of steel rebar was tied on top, with bars set into the edges of the old slab so the new concrete is locked to it. Our crew then placed and hand-troweled the new concrete around the drain channels, access covers and columns, level with the surrounding floor. The last video shows the finished drains with their grates in.",
    location: "Woodridge, IL",
    scope: "Slab removal, vapor barrier, rebar, trench drain strips and floor infill",
    completion: "November to December 2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_woodridge_trench_drain_pour.webp",
      "/images/rcc_woodridge_slab_removal.webp",
      "/images/rcc_woodridge_slab_trench.webp",
      "/images/rcc_woodridge_rebar_grid.webp",
      "/images/rcc_woodridge_rebar_vapor_barrier.webp",
      "/images/rcc_woodridge_slab_daylight.webp",
      "/images/rcc_woodridge_slab_covers.webp",
      "/images/rcc_woodridge_slab_forms.webp",
      "/images/rcc_woodridge_trowel_strip.webp",
      "/images/rcc_woodridge_strip_aisle.webp",
      "/images/rcc_woodridge_strip_finish.webp",
      "/images/rcc_woodridge_trench_drain_long.webp",
    ],
    videos: [
      { src: "/videos/rcc_woodridge_slab_walk.mp4", poster: "/images/rcc_woodridge_slab_walk_poster.webp", caption: "Freshly finished floor slab" },
      { src: "/videos/rcc_woodridge_trench_drain_walk.mp4", poster: "/images/rcc_woodridge_trench_drain_walk_poster.webp", caption: "Both trench drain strips after the pour" },
      { src: "/videos/rcc_woodridge_trench_drain_done.mp4", poster: "/images/rcc_woodridge_trench_drain_done_poster.webp", caption: "Finished trench drains with grates installed" },
    ],
    relatedService: { title: "Warehouse Concrete Floors", link: "/warehouse-concrete-floors" },
  },
  {
    slug: "raised-concrete-patio-steps-mchenry-county",
    title: "Raised Concrete Patio with Steps",
    tags: ["Driveways & Patios", "Stair Repair", "Residential"],
    overview: "The yard drops away behind this McHenry County home, so the new patio had to be raised to meet the back door. We formed a concrete wall around the outside, tied steel rebar inside the forms and poured the patio on top. Five solid concrete steps lead down to a new walkway, finished with a broom texture for grip and a smooth border around each panel. The photos start with the broken-out concrete and wall forms and end with the finished patio.",
    location: "McHenry County, IL",
    scope: "Formed concrete perimeter wall, raised patio, steps and bordered walkway",
    completion: "October 2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_raised_patio_steps.webp",
      "/images/rcc_raised_patio_corner.webp",
      "/images/rcc_patio_walkway_steps.webp",
      "/images/rcc_patio_wall_forms.webp",
      "/images/rcc_patio_rebar_forms.webp",
    ],
    videos: [
      { src: "/videos/rcc_mchenry_county_patio.mp4", poster: "/images/rcc_mchenry_county_patio_poster.webp", caption: "The finished raised patio" },
    ],
    relatedService: { title: "Driveways & Patios", link: "/driveways-patios" },
  },
  {
    slug: "concrete-walkway-round-lake-beach",
    title: "Concrete Walkway & Front Landing",
    tags: ["Driveways & Patios", "Residential"],
    overview: "This Round Lake Beach home got a new concrete walkway along the driveway, turning at the house and widening into a landing at the front steps. The videos show the evening pour, with the concrete still wet inside its wood forms and work lights set up so the crew could finish the surface properly after sunset. The daytime photo shows the finished walk with its joints cut and fresh soil along the edge.",
    location: "Round Lake Beach, IL",
    scope: "New walkway along the driveway and landing at the front steps",
    completion: "November 2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_round_lake_beach_walkway.webp",
    ],
    videos: [
      { src: "/videos/rcc_round_lake_beach_walkway_pour.mp4", poster: "/images/rcc_round_lake_beach_walkway_pour_poster.webp", caption: "Fresh concrete in the forms at the front steps" },
      { src: "/videos/rcc_round_lake_beach_landing_pour.mp4", poster: "/images/rcc_round_lake_beach_landing_pour_poster.webp", caption: "Walkway and landing on the evening of the pour" },
    ],
    relatedService: { title: "Concrete Sidewalks", link: "/concrete-sidewalks" },
  },
  {
    slug: "long-front-walkway-northern-illinois",
    title: "Long Front Walkway",
    tags: ["Driveways & Patios", "Residential"],
    overview: "A straight new concrete walk now runs from the front gate to the door of this older home, with a small landing at the entry. The video was taken right after the pour, with the wood forms still in place and one of our crew finishing the far end. The photo shows the finished walk after the forms came off.",
    location: "Northern Illinois",
    scope: "New front walkway from gate to entry, with landing",
    completion: "December 2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_long_front_walkway.webp",
    ],
    videos: [
      { src: "/videos/rcc_long_front_walkway_pour.mp4", poster: "/images/rcc_long_front_walkway_pour_poster.webp", caption: "The walkway right after the pour, forms still in place" },
    ],
    relatedService: { title: "Concrete Sidewalks", link: "/concrete-sidewalks" },
  },
  {
    slug: "concrete-driveways-smooth-border",
    title: "Concrete Driveways with Smooth Borders",
    tags: ["Driveways & Patios", "Residential"],
    overview: "Two recent driveways, both finished with a light broom texture for grip and a smooth border around the panels. The border is a small detail that gives plain concrete a clean, framed look. The photos show a new single-car driveway still taped off while the concrete cures. The video shows a two-car driveway in McHenry County, including the flared section between the sidewalk and the street.",
    location: "Northern Illinois",
    scope: "New driveways with broom finish and smooth troweled borders",
    completion: "2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_bordered_driveway.webp",
      "/images/rcc_bordered_driveway_side.webp",
    ],
    videos: [
      { src: "/videos/rcc_mchenry_county_driveway.mp4", poster: "/images/rcc_mchenry_county_driveway_poster.webp", caption: "Two-car driveway in McHenry County" },
    ],
    relatedService: { title: "Driveways & Patios", link: "/driveways-patios" },
  },
  {
    slug: "commercial-knee-wall-rebuild-lake-county",
    title: "Commercial Knee Wall Rebuild",
    tags: ["Commercial Concrete", "Commercial"],
    overview: "The low concrete wall under this commercial entry in Lake County was broken out and rebuilt. The video shows our crew taking down the damaged section by hand while the opening above was framed and closed in. The photo shows the rebuilt wall with its new face and top finished.",
    location: "Lake County, IL",
    scope: "Demolition and rebuild of a low concrete wall",
    completion: "December 2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_commercial_knee_wall.webp",
    ],
    videos: [
      { src: "/videos/rcc_commercial_knee_wall_demo.mp4", poster: "/images/rcc_commercial_knee_wall_demo_poster.webp", caption: "Breaking out the old wall" },
    ],
    relatedService: { title: "Commercial Concrete Services", link: "/commercial-concrete" },
  },
  {
    slug: "commercial-brick-facades-northern-illinois",
    title: "Commercial Brick Facade Work",
    tags: ["Brick Veneer", "Commercial"],
    overview: "Brickwork on commercial buildings from this fall. In the first photo our crew is setting red and dark brick beside a storefront door, working from the bottom up with spacers holding every joint even. The second shows work on the brick above a wide overhead door, done from scaffolding.",
    location: "Northern Illinois",
    scope: "Storefront brick facing and brickwork above an overhead door",
    completion: "October to November 2026",
    serviceType: "Masonry",
    images: [
      "/images/rcc_thin_brick_storefront.webp",
      "/images/rcc_commercial_brick_scaffold.webp",
    ],
    relatedService: { title: "Commercial Masonry", link: "/commercial-masonry-contractor" },
  },
  {
    slug: "basement-floor-saw-cutting-mchenry-county",
    title: "Interior Concrete Floor Cutting",
    tags: ["Concrete Cutting", "Residential"],
    overview: "A section of concrete floor had to be opened up inside this finished McHenry County space. We marked the cut lines in orange, covered the surrounding floor, hung plastic sheeting to contain the mess and cut with a water-fed saw, which keeps the dust down. Cutting first gives a straight, clean edge, so the patch afterward sits tight against the old floor.",
    location: "McHenry County, IL",
    scope: "Layout, floor protection and wet saw cutting",
    completion: "November 2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_basement_saw_cutting.webp",
    ],
    videos: [
      { src: "/videos/rcc_basement_saw_cutting_clip.mp4", poster: "/images/rcc_basement_saw_cutting_clip_poster.webp", caption: "Wet cutting along the marked line" },
    ],
    relatedService: { title: "Concrete Repair", link: "/concrete-repair" },
  },
  {
    slug: "backyard-concrete-slab-barrington",
    title: "Backyard Concrete Slab Prep",
    tags: ["Driveways & Patios", "Residential"],
    overview: "What happens before the concrete arrives matters most. At this Barrington home we removed the sod, set level wood forms and spread a stone base, then packed it down by hand. A firm, even base helps keep a slab from settling and cracking later.",
    location: "Barrington, IL",
    scope: "Sod removal, forms and compacted stone base for a backyard slab",
    completion: "October 2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_barrington_slab_base.webp",
    ],
    videos: [
      { src: "/videos/rcc_barrington_slab_tamping.mp4", poster: "/images/rcc_barrington_slab_tamping_poster.webp", caption: "Packing the stone base by hand" },
    ],
    relatedService: { title: "Driveways & Patios", link: "/driveways-patios" },
  },
  {
    slug: "office-entry-concrete-steps",
    title: "Office Entry Concrete Steps",
    tags: ["Stair Repair", "Commercial"],
    overview: "Wide concrete entry steps at a brick office building, open on two sides with metal handrails. The photos were taken in the evening once the work was done, showing even step edges and a clean top landing at the door.",
    location: "Northern Illinois",
    scope: "Concrete entry steps and landing",
    completion: "October 2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_office_entry_steps.webp",
      "/images/rcc_office_entry_steps_side.webp",
    ],
    relatedService: { title: "Concrete Steps", link: "/concrete-steps" },
  },
  {
    slug: "commercial-sidewalk-panel-replacement",
    title: "Commercial Sidewalk Panel Replacement",
    tags: ["Commercial Concrete", "Commercial"],
    overview: "One bad section does not mean replacing the whole sidewalk. At this commercial building we replaced a single panel on the walk to the main entrance and patched the curb next to it. The new concrete was poured level with the panels on both sides and given a broom finish for grip.",
    location: "Northern Illinois",
    scope: "Single sidewalk panel replacement and curb patch",
    completion: "Fall season",
    serviceType: "Concrete",
    images: [
      "/images/rcc_commercial_sidewalk_panel.webp",
      "/images/rcc_sidewalk_curb_patch.webp",
    ],
    relatedService: { title: "Commercial Sidewalks & Curbs", link: "/commercial-sidewalks-curbs" },
  },
  {
    slug: "car-wash-concrete-pad",
    title: "Car Wash Concrete Pad",
    tags: ["Commercial Concrete", "Commercial"],
    overview: "New concrete at a car wash, poured around electrical conduit for new equipment. The photos show the pad formed with a stone base, the finished pad with its broom texture, and the cut-out sections at the pay lanes prepared for new concrete.",
    location: "Northern Illinois",
    scope: "Formed equipment pad and pay lane cut-outs",
    completion: "Summer season",
    serviceType: "Concrete",
    images: [
      "/images/rcc_car_wash_pad_finished.webp",
      "/images/rcc_car_wash_pad_formed.webp",
      "/images/rcc_car_wash_lane_cutout.webp",
    ],
    relatedService: { title: "Commercial Concrete Services", link: "/commercial-concrete" },
  },
  {
    slug: "concrete-patio-evening-pour",
    title: "Concrete Patio Evening Pour",
    tags: ["Driveways & Patios", "Residential"],
    overview: "Concrete sets on its own schedule, so sometimes the finishing runs past sunset. This backyard patio was poured beside the house and finished under work lights, with the walls covered to keep splashes off the brick.",
    location: "Northern Illinois",
    scope: "Formed and poured backyard patio slab",
    completion: "November 2026",
    serviceType: "Concrete",
    images: [
      "/images/rcc_patio_slab_night.webp",
    ],
    relatedService: { title: "Driveways & Patios", link: "/driveways-patios" },
  },
  {
    slug: "historic-restoration-nicodemus-kansas",
    title: "National Historic Site Restoration — Nicodemus, Kansas",
    tags: ["Tuckpointing", "Stone Masonry", "Government"],
    overview: "RCC Masonry was selected to restore a building on the Nicodemus National Historic Site in Nicodemus, Kansas — the oldest and only remaining western town established by African Americans during the Reconstruction era. Because the site is federally protected, every aspect of the work had to preserve the building's original character while bringing it back to sound, weather-tight condition. We tuckpointed the entire structure and chimney, carefully matching the original mortar in color, texture, and joint profile so that the repointing reads as historically correct. Throughout the walls we replaced individual stones that had cracked, spalled, or eroded beyond repair, sourcing replacements that matched the surrounding stonework in tone and finish so the wall continued to read as a single, original elevation. We repaired the historic windows in place rather than replacing them, and installed a new chimney cap to stop ongoing water entry at the crown without altering the silhouette of the chimney. The result is a restored, weather-tight building that still reads exactly as it did when it was first built — preserving the integrity of a National Historic Site for future generations.",
    location: "Nicodemus, Kansas",
    scope: "Full-building tuckpointing, chimney tuckpointing, stone replacement, window repair, chimney cap install — Nicodemus National Historic Site",
    completion: "2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_nicodemus_kansas_restoration.webp",
      "/images/rcc_tuckpointing_crew.webp",
    ],
    relatedService: { title: "Tuckpointing Services", link: "/tuckpointing" },
  },
  {
    slug: "commercial-mortar-repair-mchenry",
    title: "Commercial Building Mortar Repair",
    tags: ["Tuckpointing", "Commercial"],
    overview: "A two-story commercial building on Green Street in McHenry had severely eroded mortar joints on its north-facing wall, accelerated by years of windblown rain and freeze-thaw cycling. The building owner was facing code enforcement notices and needed a reliable contractor to address the issue quickly. RCC Masonry mobilized within five days, erected scaffolding across the full elevation, and completed a comprehensive repointing of all deteriorated joints. We used a commercial-grade polymer-modified mortar to ensure superior adhesion and longevity. The project was completed ahead of schedule, allowing the building to pass inspection on the first review. Our team also repaired three cracked bricks and replaced two severely spalled units to restore full structural integrity to the wall.",
    location: "McHenry, IL",
    scope: "North wall repointing — 2,400 sq ft",
    completion: "August 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_cracked_brick.webp",
      "/images/rcc_tuckpointing_crew.webp",
      "/images/brick_veneer_2.webp",
    ],
    relatedService: { title: "Tuckpointing Services", link: "/tuckpointing" },
  },
  {
    slug: "full-chimney-reconstruction-wauconda",
    title: "Full Chimney Reconstruction",
    tags: ["Chimney Repair", "Residential"],
    overview: "This Wauconda residence had a chimney that was leaning nearly two inches off plumb due to decades of settling and water damage at the crown. Multiple previous patch attempts had failed, and the homeowner was advised by their home inspector that a full rebuild was the only safe solution. RCC Masonry dismantled the chimney from the roofline up — approximately 14 courses of brick — and rebuilt it from scratch using new matching brick and a reinforced flue liner. We installed a custom stainless steel chimney cap and poured a new concrete crown with a proper drip edge to prevent future water penetration. The rebuilt chimney now stands perfectly plumb and is rated for safe fireplace use for decades to come.",
    location: "Wauconda, IL",
    scope: "Full chimney rebuild above roofline — 14 courses",
    completion: "November 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_chimney_cap.webp",
      "/images/rcc_stone_chimney_build.webp",
      "/images/rcc_chimney_cap_roof.webp",
    ],
    relatedService: { title: "Chimney Repair Services", link: "/chimney-repair" },
  },
  {
    slug: "basement-wall-crack-injection-fox-lake",
    title: "Basement Wall Crack Injection",
    tags: ["Foundation Repair", "Residential"],
    overview: "This Fox Lake home experienced recurring basement flooding through a diagonal crack in the poured concrete foundation wall. The crack extended from the window well corner to the footing — a common stress fracture pattern caused by soil settlement. RCC Masonry performed a professional epoxy crack injection, first cleaning and prepping the crack, then injecting structural epoxy under pressure from the interior to fully seal the fissure from wall face to soil side. We also installed an exterior drainage membrane along the affected section to redirect groundwater away from the repair. The homeowner has reported a completely dry basement through two full rainy seasons since our repair.",
    location: "Fox Lake, IL",
    scope: "Structural crack injection — 12 linear ft",
    completion: "June 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_crack_injection_repair.webp",
      "/images/rcc_staircrack_brick.webp",
      "/images/rcc_cracked_brick.webp",
    ],
    relatedService: { title: "Foundation Repair Services", link: "/foundation-repair" },
  },
  {
    slug: "structural-column-replacement-xpo-logistics-elwood",
    title: "Structural Column Replacement",
    tags: ["Foundation Repair", "Commercial"],
    overview: "XPO Logistics at their Elwood, IL distribution facility needed emergency structural column replacement after a forklift impact compromised a load-bearing concrete column in their active warehouse. RCC Masonry mobilized quickly to shore and temporarily support the affected roof section, then demolished the damaged column down to the footing. Our crew installed new reinforcing steel tied into the existing foundation, formed the replacement column to match the original dimensions, and poured high-strength concrete rated for the facility's heavy load requirements. We coordinated the work around XPO's 24/7 shipping schedule to minimize operational downtime. The new column was engineered to exceed original load capacity, and the surrounding floor slab was repaired with fresh concrete and sealed to restore the warehouse surface to full service condition.",
    location: "Elwood, IL",
    scope: "Structural column replacement — XPO Logistics, 4005 Cedar Creek Dr",
    completion: "July 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_commercial_foundation_pier.webp",
      "/images/rcc_commercial_concrete_repair.webp",
      "/images/rcc_concrete_slab_fresh.webp",
    ],
    relatedService: { title: "Foundation Repair Services", link: "/foundation-repair" },
  },
  {
    slug: "full-exterior-brick-facing-cary",
    title: "Full Exterior Brick Facing",
    tags: ["Brick Veneer", "Residential"],
    overview: "This new-construction home in Cary required a full brick veneer installation on the front elevation and both side returns — approximately 2,200 square feet of face brick. RCC Masonry worked closely with the general contractor and homeowner to select a warm-toned clay brick that complemented the stone accents at the entry. Our crew installed the veneer over a properly flashed and weather-resistant barrier, ensuring correct air gaps, weep holes, and wall ties at every course. We used a raked joint profile for a traditional appearance and installed soldier-course headers above all windows and the garage door. The result is a stunning, maintenance-free exterior that adds significant curb appeal and long-term value to the property.",
    location: "Cary, IL",
    scope: "Full brick veneer — 2,200 sq ft",
    completion: "May 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_tuckpointing_crew.webp",
      "/images/rcc_brick_backsplash_kitchen.webp",
      "/images/brick_veneer_1.webp",
    ],
    relatedService: { title: "Brick Veneer Services", link: "/brick-veneer" },
  },
  {
    slug: "stone-veneer-tuckpoint-highland-park",
    title: "Stone Veneer Tuckpoint",
    tags: ["Brick Veneer", "Residential"],
    overview: "A Highland Park homeowner needed tuckpointing on the stone veneer exterior of their home, where years of weathering and freeze-thaw cycles had deteriorated the mortar joints between the natural stone. RCC Masonry carefully ground out all failing mortar to a consistent depth without damaging the irregular stone faces, then repointed each joint with color-matched mortar to preserve the home's original character. Our crew worked section by section to ensure uniform joint profiles across the facade, paying special attention to the areas around windows and corners where water infiltration was most severe. We also sealed the restored joints with a breathable siloxane waterproofer to protect against future moisture damage. The homeowner was thrilled with the restored appearance and the confidence that their stone veneer is now fully protected for years to come.",
    location: "Highland Park, IL",
    scope: "Stone veneer tuckpointing — exterior facade",
    completion: "April 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_stone_veneer_exterior.webp",
      "/images/rcc_tuckpointing_inspection.webp",
      "/images/rcc_cracked_brick.webp",
    ],
    relatedService: { title: "Brick Veneer Services", link: "/brick-veneer" },
  },
  {
    slug: "custom-stone-fireplace-algonquin",
    title: "Custom Stone Fireplace",
    tags: ["Stone Masonry", "Residential"],
    overview: "An Algonquin homeowner wanted to transform their plain drywall fireplace surround into a stunning natural stone focal point for their open-concept living room. RCC Masonry designed and installed a floor-to-ceiling stone veneer surround using hand-selected Fond du Lac limestone in a ledgestone pattern. We built a custom timber mantel shelf and integrated recessed LED lighting above the firebox. The hearth was extended with matching stone to create a functional sitting ledge. Our crew worked meticulously to ensure tight, consistent joints and a natural-looking stone layout that flows seamlessly from floor to ceiling. The finished fireplace became the centerpiece of the home, earning praise from the homeowner's family, friends, and even their interior designer.",
    location: "Algonquin, IL",
    scope: "Floor-to-ceiling stone surround — 120 sq ft",
    completion: "December 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_stone_fireplace.webp",
      "/images/rcc_stone_veneer_exterior.webp",
      "/images/rcc_boulder_wall.webp",
    ],
    relatedService: { title: "Stone Masonry Services", link: "/stone-masonry" },
  },
  {
    slug: "natural-stone-retaining-wall-barrington",
    title: "Natural Stone Retaining Wall",
    tags: ["Stone Masonry", "Residential"],
    overview: "A sloped backyard in Barrington was eroding badly, threatening the home's rear patio and creating a muddy, unusable lower yard. RCC Masonry designed and built a 65-foot natural stone retaining wall using weathered limestone boulders, incorporating a tiered design that created two usable terraced levels. We installed proper drainage behind the wall with perforated pipe and clean gravel backfill to manage hydrostatic pressure and prevent future failures. Native plantings were added to the terraced beds for a natural, finished look. The wall not only solved the erosion problem but added a dramatic landscape feature that significantly increased the property's outdoor living space and overall value.",
    location: "Barrington, IL",
    scope: "Tiered retaining wall — 65 linear ft, 4 ft avg height",
    completion: "September 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_boulder_wall.webp",
      "/images/stone_masonry_1.webp",
      "/images/stone_masonry_2.webp",
    ],
    relatedService: { title: "Stone Masonry Services", link: "/stone-masonry" },
  },
  {
    slug: "front-entry-stair-rebuild-chicago",
    title: "Front Entry Stair Rebuild",
    tags: ["Stair Repair", "Residential"],
    overview: "The front entry stairs at this Chicago home had severely deteriorated over 30 years, with crumbling concrete treads, rusted rebar exposed on the edges, and a significant trip hazard at the landing. RCC Masonry demolished the entire existing staircase and poured a completely new reinforced concrete structure with fiber-mesh reinforcement and properly placed rebar. We formed the stairs with a consistent 7-inch rise and 11-inch run to meet building code, and finished the treads with a broom texture for slip resistance. A new brick-faced knee wall was added on each side to match the home's existing masonry, and we installed a powder-coated aluminum handrail for safety. The new stairs completely transformed the home's entrance and eliminated the liability concern.",
    location: "Chicago, IL",
    scope: "Full stair demo & rebuild — 6 treads + landing",
    completion: "August 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_concrete_steps.webp",
      "/images/rcc_porch_steps_pour.webp",
      "/images/rcc_concrete_porch_entry.webp",
    ],
    relatedService: { title: "Stair Repair Services", link: "/stair-repair" },
  },
  {
    slug: "commercial-concrete-staircase-libertyville",
    title: "Commercial Concrete Staircase",
    tags: ["Stair Repair", "Commercial"],
    overview: "A Libertyville office building required replacement of its exterior concrete staircase after years of salt damage had caused extensive spalling and exposed rebar throughout the structure. The stairs served as the primary entrance for employees and clients, so minimizing downtime was critical. RCC Masonry completed the full demolition and rebuild in just eight working days. We poured the new stairs with high-strength 5,000 PSI concrete mixed with air entrainment and fiber reinforcement for maximum freeze-thaw resistance. All treads received an abrasive non-slip finish, and we installed ADA-compliant handrails on both sides. The building manager was impressed by our crew's professionalism, clean job site, and the fact that we finished two days ahead of our projected timeline.",
    location: "Libertyville, IL",
    scope: "Commercial stair rebuild — 8 treads, dual handrails",
    completion: "October 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_commercial_concrete_staircase.webp",
      "/images/rcc_concrete_steps.webp",
      "/images/rcc_concrete_cutting.webp",
    ],
    relatedService: { title: "Stair Repair Services", link: "/stair-repair" },
  },
  {
    slug: "brick-pressure-washing-sealing-highland-park",
    title: "Brick Pressure Washing & Sealing",
    tags: ["Masonry Cleaning", "Residential"],
    overview: "This Highland Park estate featured beautiful clay brick exterior walls that had become heavily stained with decades of dirt, algae growth, and mineral deposits. The homeowner had tried consumer-grade cleaners without success. RCC Masonry performed a professional hot-water pressure washing using contractor-grade detergents specifically formulated for clay brick — strong enough to remove deep staining without damaging the brick face or mortar joints. We pre-wet all surfaces, applied the cleaning solution with low-pressure spray, allowed proper dwell time, and rinsed with controlled high-pressure water. After the brick dried for 48 hours, we applied two coats of penetrating siloxane sealer to protect against future moisture absorption and staining. The transformation was dramatic — the homeowner said their house looked brand new.",
    location: "Highland Park, IL",
    scope: "Full exterior wash & seal — 3,200 sq ft",
    completion: "July 2025",
    serviceType: "Masonry",
    images: [
      "/images/tuckpointing_brick_1.webp",
      "/images/tuckpointing_brick_2.webp",
      "/images/stone_masonry_1.webp",
    ],
    relatedService: { title: "Masonry Cleaning Services", link: "/masonry-cleaning" },
  },
  {
    slug: "steel-lintel-replacement-mchenry",
    title: "Steel Lintel Replacement",
    tags: ["Lintel Repair", "Residential"],
    overview: "A McHenry homeowner noticed a widening crack above their front window, with the brickwork visibly sagging and separating. Our inspection revealed a severely corroded steel lintel that had lost over 40% of its cross-section to rust — a dangerous condition that would eventually lead to a structural brick collapse. RCC Masonry carefully shored the brickwork above the window, removed the failed lintel, and installed a new hot-dipped galvanized steel angle iron rated for the load. We reset all displaced bricks with fresh mortar, tuckpointed the surrounding area, and sealed the new lintel ends with flexible caulk to prevent future water infiltration behind the brick. The repair restored full structural support and eliminated the crack pattern completely. We also inspected all other lintels on the home and provided the homeowner with a condition report.",
    location: "McHenry, IL",
    scope: "Lintel replacement — 6 ft span, brick reset",
    completion: "May 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_lintel_rust_jacking.webp",
      "/images/lintel_brick_repair.webp",
      "/images/rcc_cracked_brick.webp",
    ],
    relatedService: { title: "Masonry Services", link: "/masonry-services" },
  },
  {
    slug: "residential-concrete-driveway-lakemoor",
    title: "Residential Concrete Driveway",
    tags: ["Driveways & Patios", "Residential"],
    overview: "A Lakemoor family needed their badly cracked and settled asphalt driveway replaced with a permanent concrete solution. The old driveway had multiple potholes, large settlement cracks, and poor drainage that sent water toward the garage. RCC Masonry removed the existing asphalt, regraded the subbase with compacted CA-6 limestone for proper drainage slope, and poured a new 6-inch thick reinforced concrete driveway with fiber mesh and welded wire reinforcement throughout. We installed proper control joints at 10-foot intervals and applied a broom finish for excellent traction in all weather conditions. The new driveway features a gentle crown for positive drainage and flared aprons at the street for easy vehicle access. This driveway is built to last 30+ years with zero maintenance in the harsh Northern Illinois climate.",
    location: "Lakemoor, IL",
    scope: "Driveway replacement — 800 sq ft, 6\" thick",
    completion: "June 2025",
    serviceType: "Concrete",
    images: [
      "/images/rcc_concrete_driveway.webp",
      "/images/rcc_new_driveway_residential.webp",
      "/images/rcc_finished_driveway.webp",
    ],
    relatedService: { title: "Driveways & Patios", link: "/driveways-patios" },
  },
  {
    slug: "decorative-stamped-patio-johnsburg",
    title: "Decorative Stamped Patio",
    tags: ["Stamped Concrete", "Residential"],
    overview: "A Johnsburg couple dreamed of a backyard patio that looked like natural flagstone but with the durability and low maintenance of concrete. RCC Masonry designed and poured a 450-square-foot stamped concrete patio using an Ashlar Slate pattern with a Walnut base color and Dark Walnut release agent for realistic depth and variation. We formed the patio with a gentle 2% slope away from the house for proper drainage and included a 12-inch step-down bordered section for their fire pit area. After the concrete cured, we applied two coats of high-gloss acrylic sealer to bring out the color and protect the surface from UV fading and staining. The finished patio provides the elegant look of natural stone at a fraction of the cost, and the homeowners now host outdoor gatherings every weekend.",
    location: "Johnsburg, IL",
    scope: "Stamped patio with fire pit area — 450 sq ft",
    completion: "August 2025",
    serviceType: "Concrete",
    images: [
      "/images/rcc_stamped_patio_firepit.webp",
      "/images/rcc_stamped_patio_ashlar_finished.webp",
      "/images/rcc_stamped_patio_ashlar_sealed.webp",
    ],
    relatedService: { title: "Stamped Concrete Services", link: "/stamped-concrete" },
  },
  {
    slug: "flagstone-walkway-glenview",
    title: "Flagstone Walkway",
    tags: ["Stone Masonry", "Residential"],
    overview: "A Glenview homeowner wanted a natural flagstone walkway to replace their aging concrete path from the driveway to the front entrance. RCC Masonry hand-selected irregular-cut Pennsylvania bluestone flagstone pieces for their rich color variation and natural texture. Our crew excavated the existing path, installed a compacted gravel base with proper drainage pitch away from the home's foundation, and dry-laid each flagstone piece with tight-fitting joints filled with polymeric sand for a clean, weed-resistant finish. The walkway curves gently through the front landscape beds, creating an inviting approach to the home that blends seamlessly with the mature plantings. We also installed matching flagstone stepping stones branching off to the side yard gate. The finished walkway gives the property a timeless, high-end look that complements the home's traditional architecture.",
    location: "Glenview, IL",
    scope: "Flagstone walkway — natural bluestone, front entry path",
    completion: "September 2025",
    serviceType: "Masonry",
    images: [
      "/images/rcc_flagstone_walkway.webp",
      "/images/rcc_flagstone_path.webp",
      "/images/rcc_stone_walkway_gravel.webp",
    ],
    relatedService: { title: "Stone Masonry Services", link: "/stone-masonry" },
  },
  {
    slug: "concrete-driveway-marengo",
    title: "Concrete Driveway",
    tags: ["Driveways & Patios", "Residential"],
    overview: "A Marengo homeowner needed a full concrete driveway replacement after their existing driveway had cracked and settled beyond repair. RCC Masonry demolished and removed the old driveway, re-graded the subbase with compacted CA-6 gravel for proper drainage, and poured a new reinforced concrete driveway using 4,000 PSI air-entrained concrete with fiber mesh for crack resistance and long-term durability. We formed clean edges with thickened perimeter sections and applied a smooth broom finish for traction in all weather conditions. Control joints were precision-cut the following day to control cracking. The new driveway provides a clean, durable surface that dramatically improved the home's curb appeal and will stand up to Illinois winters for decades.",
    location: "Marengo, IL",
    scope: "Concrete driveway replacement — broom finish",
    completion: "May 2025",
    serviceType: "Concrete",
    images: [
      "/images/rcc_concrete_slab_fresh.webp",
      "/images/rcc_finished_driveway.webp",
      "/images/rcc_new_driveway_residential.webp",
    ],
    relatedService: { title: "Driveways & Patios", link: "/driveways-patios" },
  },
  {
    slug: "backyard-broom-finish-concrete-patio-lake-in-the-hills",
    title: "Backyard Broom Finish Concrete Patio",
    tags: ["Driveways & Patios", "Residential"],
    overview: "A Lake in the Hills family wanted a clean, low-maintenance backyard patio to replace their worn grass area behind the house. RCC Masonry poured a new concrete patio with a classic broom finish for a clean, slip-resistant surface perfect for outdoor furniture and entertaining. We excavated and graded the area with proper drainage slope away from the home's foundation, laid compacted CA-6 gravel base, and poured air-entrained 4,000 PSI concrete reinforced with fiber mesh for long-lasting durability. The broom finish was applied in a consistent pattern for an even, professional look that complements the home's exterior. Control joints were precision-cut to prevent random cracking. The result is a spacious, functional outdoor living space the family uses daily for grilling, relaxing, and kids' play — a major upgrade from the muddy yard they had before.",
    location: "Lake in the Hills, IL",
    scope: "Backyard concrete patio — broom finish",
    completion: "June 2025",
    serviceType: "Concrete",
    images: [
      "/images/rcc_concrete_slab_aerial.webp",
      "/images/rcc_concrete_patio_border.webp",
      "/images/rcc_concrete_slab_fresh.webp",
    ],
    relatedService: { title: "Driveways & Patios", link: "/driveways-patios" },
  },
  {
    slug: "brushed-concrete-sidewalk-chicago",
    title: "Brushed Concrete Sidewalk",
    tags: ["Driveways & Patios", "Residential"],
    overview: "A Chicago homeowner needed their aging, cracked sidewalk replaced with a fresh concrete walkway along the side of their home. RCC Masonry demolished and removed the old sidewalk, prepared a properly graded and compacted gravel subbase, and poured new reinforced concrete panels with a clean brushed finish for slip resistance. We formed straight, consistent edges tight against the home's brick foundation and ensured proper drainage slope away from the structure. Control joints were cut at regular intervals to prevent random cracking. The new brushed concrete sidewalk provides a clean, professional look that ties in perfectly with the home's brick exterior and will hold up for decades through Chicago's tough freeze-thaw winters.",
    location: "Chicago, IL",
    scope: "Sidewalk replacement — brushed concrete finish",
    completion: "August 2025",
    serviceType: "Concrete",
    images: [
      "/images/rcc_brushed_walkway_patio.webp",
      "/images/rcc_brushed_walkway_path.webp",
      "/images/rcc_concrete_sidewalk_alley.webp",
    ],
    relatedService: { title: "Driveways & Patios", link: "/driveways-patios" },
  },
];

export default function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white" data-testid="page-not-found">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold" data-testid="btn-back-projects">
              <ArrowLeft className="mr-2 h-4 w-4" /> View All Projects
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const cityName = project.location.split(",")[0];
  const cityPath = isPriorityCitySlug(cityToSlug(cityName)) ? `/service-area/${cityToSlug(cityName)}` : null;

  const relatedProjects = projects
    .filter((p) => p.slug !== project.slug && p.tags.some((t) => project.tags.includes(t)))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title={project.title.includes(project.location.split(",")[0]) ? project.title : `${project.title} - ${project.location}`}
        description={`Case study: ${project.title} in ${project.location}. ${project.overview.slice(0, 150)}...`}
        canonical={`/projects/${project.slug}`}
      />


      <div className="bg-slate-100 border-b">
        <div className="container mx-auto px-4 md:px-6 py-4 max-w-7xl">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-primary transition-colors" data-testid="breadcrumb-home">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/projects" className="hover:text-primary transition-colors" data-testid="breadcrumb-projects">Projects</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-slate-800 font-medium">{project.title}</span>
          </div>
        </div>
      </div>

      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/70 to-slate-800/50 z-10"></div>
          <img loading="eager" fetchPriority="high" 
            src={project.images[0]} 
            alt={`${project.title} by RCC Masonry & Concrete in ${project.location}`}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20 max-w-7xl">
          <Link href="/projects" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors text-sm font-medium" data-testid="link-back-projects">
            <ArrowLeft className="w-4 h-4" /> Back to All Projects
          </Link>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, i) => (
              <span key={i} className="px-3 py-1 rounded-full bg-primary/90 text-white text-xs font-bold uppercase tracking-wider" data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, "-")}`}>
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight drop-shadow-lg font-heading" data-testid="text-project-title">
            {project.title}
          </h1>
          <p className="text-lg text-slate-300 mt-4 font-medium">
            <MapPin className="w-4 h-4 inline mr-1" /> {project.location}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 font-heading">Project Overview</h2>
              <p className="text-lg text-slate-600 leading-relaxed" data-testid="text-project-overview">
                {project.overview}
              </p>

              <div className="mt-12">
                <h3 className="text-xl font-bold text-slate-900 mb-6 font-heading">Project Photos</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.images.map((img, i) => (
                    <div key={i} className={`rounded-lg overflow-hidden shadow-md ${i === 0 ? "md:col-span-2" : ""}`}>
                      <img loading="lazy" decoding="async" 
                        src={img} 
                        alt={`${project.title} in ${project.location}, photo ${i + 1}`}
                        className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                        data-testid={`img-project-${i}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {project.videos && (
                <div className="mt-12" data-testid="section-project-videos">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 font-heading">{project.videos.length > 1 ? "Project Videos" : "Project Video"}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {project.videos.map((v) => (
                      <figure key={v.src}>
                        <video controls muted playsInline preload="none" poster={v.poster} width={720} height={1280} aria-label={v.caption} className="w-full h-auto aspect-[9/16] object-cover rounded-lg shadow-md bg-slate-900">
                          <source src={v.src} type="video/mp4" />
                        </video>
                        <figcaption className="mt-2 text-sm text-slate-600">{v.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-6">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 font-heading">Project Details</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">Location</div>
                        <div className="text-slate-800 font-semibold" data-testid="text-project-location">{project.location}</div>
                        {cityPath && <Link href={cityPath} className="text-sm text-primary font-semibold hover:underline">More about our work in {cityName}</Link>}
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Ruler className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">Scope</div>
                        <div className="text-slate-800 font-semibold" data-testid="text-project-scope">{project.scope}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">Completion</div>
                        <div className="text-slate-800 font-semibold" data-testid="text-project-completion">{project.completion}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-xl p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-3 font-heading">Need Similar Work?</h3>
                  <p className="text-sm text-slate-600 mb-4">Get a free estimate for your project. We serve all of McHenry and Lake County.</p>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold shadow-md mb-3" asChild>
                    <a href="tel:224-441-5284" data-testid="btn-project-call">
                      <Phone className="mr-2 h-4 w-4" />
                      Call (224) 441-5284
                    </a>
                  </Button>
                  <Link href={project.relatedService.link}>
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10 font-bold" data-testid="btn-related-service">
                      View {project.relatedService.title}
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="py-16 bg-slate-50 border-t">
          <div className="container mx-auto px-4 md:px-6 max-w-7xl">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 font-heading">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rp) => (
                <Link key={rp.slug} href={`/projects/${rp.slug}`}>
                  <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer group" data-testid={`card-related-${rp.slug}`}>
                    <div className="aspect-[4/3] overflow-hidden">
                      <img loading="lazy" decoding="async" src={rp.images[0]} alt={`${rp.title} in ${rp.location}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <div className="flex flex-wrap gap-1 mb-2">
                        {rp.tags.map((t, i) => (
                          <span key={i} className="text-[10px] uppercase tracking-wider font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{t}</span>
                        ))}
                      </div>
                      <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{rp.title}</h3>
                      <p className="text-sm text-slate-500 mt-1"><MapPin className="w-3 h-3 inline mr-1" />{rp.location}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 font-heading">Ready to Start Your Project?</h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Whether you need masonry restoration, a new concrete driveway, or commercial flatwork — RCC Masonry & Concrete delivers quality craftsmanship across McHenry and Lake County.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
            <Link href="/contact-us">
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" data-testid="btn-cta-contact">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}