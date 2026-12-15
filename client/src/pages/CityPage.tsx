import { Phone, CheckCircle2, MapPin, ArrowRight, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { mcHenryCountyCities, lakeCountyCities, northShoreCities, cityToSlug } from "@shared/cities";
import CityLink from "@/components/CityLink";
export { mcHenryCountyCities, lakeCountyCities, northShoreCities, cityToSlug } from "@shared/cities";

const services = [
  {
    title: "Tuckpointing",
    link: "/tuckpointing",
    desc: "Mortar joints in {city} homes deteriorate from Illinois freeze-thaw cycles. Our tuckpointing restores structural integrity and waterproofs your brick walls.",
    short: "Mortar joint restoration & waterproofing",
  },
  {
    title: "Lintel Repair",
    link: "/lintel-repair",
    desc: "Corroded steel lintels above windows and doors cause dangerous cracking. We replace rusted lintels and rebuild surrounding masonry for {city} homeowners.",
    short: "Steel beam replacement above openings",
  },
  {
    title: "Chimney Repair",
    link: "/chimney-repair",
    desc: "From cracked crowns to leaning stacks, {city} chimneys take a beating. We handle full rebuilds, cap installation, flue repair, and flashing.",
    short: "Rebuilds, caps & leak prevention",
  },
  {
    title: "Foundation Repair",
    link: "/foundation-repair",
    desc: "Basement cracks, bowing walls, and water seepage threaten {city} homes. We offer epoxy injection, wall reinforcement, underpinning, and waterproofing.",
    short: "Crack repair, wall stabilization & waterproofing",
  },
  {
    title: "Stone Masonry",
    link: "/stone-masonry",
    desc: "Whether it's a limestone facade, natural stone retaining wall, or decorative accent, we deliver precision stone craftsmanship to {city} properties.",
    short: "Custom stone installation & repair",
  },
  {
    title: "Brick Veneer",
    link: "/brick-veneer",
    desc: "Upgrade your {city} home's exterior with brick veneer installation or repair cracked, spalling brick to restore curb appeal and structural protection.",
    short: "Exterior brick facing & wall repair",
  },
  {
    title: "Stair Repair",
    link: "/stair-repair",
    desc: "Crumbling concrete or brick steps are a liability. We rebuild and resurface stairs for {city} homes to eliminate tripping hazards permanently.",
    short: "Masonry & concrete stair rebuilds",
  },
  {
    title: "Masonry Cleaning & Waterproofing",
    link: "/masonry-cleaning",
    desc: "Protect your {city} investment with professional power washing, efflorescence removal, sealant application, and skim coating.",
    short: "Cleaning, sealing & moisture protection",
  },
  {
    title: "Concrete Flatwork",
    link: "/#concrete",
    desc: "We pour driveways, patios, sidewalks, stamped concrete, pool decks, and garage slabs built to withstand {city}'s harsh winters.",
    short: "Driveways, patios, stamped concrete & more",
  },
  {
    title: "Fireplace Construction",
    link: "/#services",
    desc: "Custom indoor and outdoor masonry fireplaces designed and built for {city} homeowners who want lasting beauty and warmth.",
    short: "Indoor & outdoor fireplace design",
  },
];

const nearbyCities: Record<string, string[]> = {
  "Algonquin": ["Cary", "Lake in the Hills", "Huntley", "Crystal Lake", "Island Lake", "Barrington"],
  "Bull Valley": ["Woodstock", "Crystal Lake", "McHenry", "Prairie Grove", "Lakewood", "Cary"],
  "Cary": ["Fox River Grove", "Algonquin", "Crystal Lake", "Trout Valley", "Oakwood Hills", "Island Lake"],
  "Crystal Lake": ["Lakewood", "Cary", "Lake in the Hills", "Woodstock", "Bull Valley", "McHenry"],
  "Fox River Grove": ["Cary", "Algonquin", "Island Lake", "Port Barrington", "Trout Valley", "Oakwood Hills"],
  "Harvard": ["Hebron", "Woodstock", "Marengo", "Richmond", "Union"],
  "Hebron": ["Harvard", "Richmond", "Woodstock", "Spring Grove"],
  "Huntley": ["Algonquin", "Lake in the Hills", "Crystal Lake", "Union", "Marengo", "Woodstock"],
  "Island Lake": ["Lakemoor", "Wauconda", "Fox River Grove", "Cary", "Algonquin", "Lake Barrington"],
  "Johnsburg": ["McHenry", "Ringwood", "Spring Grove", "Lakemoor", "Fox Lake", "Wonder Lake"],
  "Lake in the Hills": ["Algonquin", "Crystal Lake", "Huntley", "Lakewood", "Oakwood Hills", "Cary"],
  "Lakemoor": ["Johnsburg", "McHenry", "Island Lake", "Volo", "Wauconda", "Round Lake"],
  "Lakewood": ["Crystal Lake", "Lake in the Hills", "Bull Valley", "Oakwood Hills", "Woodstock", "Cary"],
  "Marengo": ["Union", "Huntley", "Harvard", "Woodstock", "Algonquin"],
  "McHenry": ["Johnsburg", "Lakemoor", "Bull Valley", "Crystal Lake", "Ringwood", "Spring Grove"],
  "Oakwood Hills": ["Cary", "Crystal Lake", "Lakewood", "Fox River Grove", "Lake in the Hills", "Island Lake"],
  "Prairie Grove": ["Bull Valley", "Crystal Lake", "Woodstock", "McHenry", "Lakewood"],
  "Richmond": ["Spring Grove", "Ringwood", "Hebron", "McHenry", "Johnsburg"],
  "Ringwood": ["McHenry", "Johnsburg", "Richmond", "Spring Grove", "Wonder Lake"],
  "Spring Grove": ["Richmond", "Johnsburg", "Fox Lake", "McHenry", "Ringwood", "Antioch"],
  "Trout Valley": ["Cary", "Fox River Grove", "Crystal Lake", "Algonquin", "Oakwood Hills"],
  "Union": ["Marengo", "Huntley", "Woodstock", "Harvard", "Crystal Lake"],
  "Wonder Lake": ["McHenry", "Ringwood", "Woodstock", "Johnsburg", "Bull Valley"],
  "Woodstock": ["Crystal Lake", "Bull Valley", "Lakewood", "Harvard", "Marengo", "Huntley"],
  "Antioch": ["Lake Villa", "Lindenhurst", "Fox Lake", "Winthrop Harbor", "Spring Grove", "Old Mill Creek"],
  "Bannockburn": ["Deerfield", "Highland Park", "Riverwoods", "Lincolnshire", "Highwood", "Lake Forest"],
  "Barrington": ["Deer Park", "Lake Barrington", "North Barrington", "Tower Lakes", "Algonquin", "Kildeer"],
  "Beach Park": ["Waukegan", "Zion", "Wadsworth", "Winthrop Harbor", "North Chicago", "Gurnee"],
  "Buffalo Grove": ["Vernon Hills", "Lincolnshire", "Long Grove", "Mundelein", "Deerfield", "Hawthorn Woods"],
  "Deer Park": ["Barrington", "Kildeer", "Lake Zurich", "Long Grove", "Hawthorn Woods", "North Barrington"],
  "Deerfield": ["Bannockburn", "Riverwoods", "Highland Park", "Lincolnshire", "Buffalo Grove", "Highwood"],
  "Fox Lake": ["Spring Grove", "Antioch", "Johnsburg", "Lake Villa", "Volo", "Round Lake"],
  "Grayslake": ["Round Lake", "Hainesville", "Libertyville", "Mundelein", "Third Lake", "Lindenhurst"],
  "Green Oaks": ["Libertyville", "Mundelein", "Vernon Hills", "Mettawa", "Lake Bluff", "Lake Forest"],
  "Gurnee": ["Waukegan", "Park City", "Wadsworth", "Beach Park", "North Chicago", "Libertyville"],
  "Hainesville": ["Grayslake", "Round Lake", "Round Lake Beach", "Round Lake Park", "Lindenhurst", "Lake Villa"],
  "Hawthorn Woods": ["Lake Zurich", "Kildeer", "Long Grove", "Mundelein", "Deer Park", "Vernon Hills"],
  "Highland Park": ["Highwood", "Bannockburn", "Deerfield", "Lake Forest", "Riverwoods", "North Chicago"],
  "Highwood": ["Highland Park", "Bannockburn", "Deerfield", "Lake Forest", "North Chicago"],
  "Indian Creek": ["Vernon Hills", "Long Grove", "Mundelein", "Hawthorn Woods", "Buffalo Grove", "Libertyville"],
  "Kildeer": ["Deer Park", "Long Grove", "Hawthorn Woods", "Lake Zurich", "Barrington", "Buffalo Grove"],
  "Lake Barrington": ["Barrington", "Port Barrington", "North Barrington", "Tower Lakes", "Wauconda", "Island Lake"],
  "Lake Bluff": ["Lake Forest", "North Chicago", "Green Oaks", "Libertyville", "Mettawa"],
  "Lake Forest": ["Lake Bluff", "Mettawa", "Green Oaks", "Highland Park", "Bannockburn", "Libertyville"],
  "Lake Villa": ["Lindenhurst", "Antioch", "Fox Lake", "Round Lake", "Grayslake", "Third Lake"],
  "Lake Zurich": ["Hawthorn Woods", "Kildeer", "Deer Park", "Wauconda", "Long Grove", "Barrington"],
  "Libertyville": ["Mundelein", "Vernon Hills", "Green Oaks", "Grayslake", "Mettawa", "Lake Forest"],
  "Lincolnshire": ["Riverwoods", "Buffalo Grove", "Vernon Hills", "Deerfield", "Bannockburn", "Long Grove"],
  "Lindenhurst": ["Lake Villa", "Antioch", "Round Lake", "Grayslake", "Hainesville", "Third Lake"],
  "Long Grove": ["Kildeer", "Hawthorn Woods", "Buffalo Grove", "Vernon Hills", "Deer Park", "Indian Creek"],
  "Mettawa": ["Green Oaks", "Libertyville", "Lake Forest", "Vernon Hills", "Lake Bluff", "Mundelein"],
  "Mundelein": ["Libertyville", "Vernon Hills", "Hawthorn Woods", "Grayslake", "Green Oaks", "Indian Creek"],
  "North Barrington": ["Barrington", "Lake Barrington", "Tower Lakes", "Deer Park", "Port Barrington", "Wauconda"],
  "North Chicago": ["Waukegan", "Lake Bluff", "Beach Park", "Gurnee", "Highland Park", "Park City"],
  "Old Mill Creek": ["Wadsworth", "Antioch", "Winthrop Harbor", "Gurnee", "Lake Villa"],
  "Park City": ["Waukegan", "Gurnee", "North Chicago", "Beach Park", "Wadsworth"],
  "Port Barrington": ["Lake Barrington", "Wauconda", "Island Lake", "Fox River Grove", "North Barrington", "Tower Lakes"],
  "Riverwoods": ["Lincolnshire", "Deerfield", "Buffalo Grove", "Bannockburn", "Long Grove"],
  "Round Lake": ["Hainesville", "Round Lake Beach", "Round Lake Heights", "Grayslake", "Lakemoor", "Volo"],
  "Round Lake Beach": ["Round Lake", "Round Lake Heights", "Round Lake Park", "Hainesville", "Lakemoor", "Grayslake"],
  "Round Lake Heights": ["Round Lake", "Round Lake Beach", "Round Lake Park", "Hainesville", "Lakemoor"],
  "Round Lake Park": ["Round Lake Beach", "Round Lake Heights", "Hainesville", "Grayslake", "Round Lake"],
  "Third Lake": ["Grayslake", "Lake Villa", "Lindenhurst", "Round Lake", "Hainesville"],
  "Tower Lakes": ["Barrington", "Lake Barrington", "North Barrington", "Port Barrington", "Wauconda"],
  "Vernon Hills": ["Mundelein", "Libertyville", "Buffalo Grove", "Lincolnshire", "Indian Creek", "Long Grove"],
  "Volo": ["Lakemoor", "Round Lake", "Fox Lake", "Wauconda", "Island Lake", "Lake Villa"],
  "Wadsworth": ["Gurnee", "Beach Park", "Old Mill Creek", "Waukegan", "Winthrop Harbor", "Park City"],
  "Wauconda": ["Volo", "Island Lake", "Lake Barrington", "Lake Zurich", "Port Barrington", "Lakemoor"],
  "Waukegan": ["North Chicago", "Park City", "Beach Park", "Gurnee", "Wadsworth", "Zion"],
  "Winthrop Harbor": ["Zion", "Beach Park", "Wadsworth", "Antioch", "Old Mill Creek"],
  "Zion": ["Winthrop Harbor", "Beach Park", "Waukegan", "Wadsworth"],
  "Des Plaines": ["Park Ridge", "Mount Prospect", "Niles", "Prospect Heights", "Morton Grove", "Glenview"],
  "Evanston": ["Wilmette", "Skokie", "Kenilworth", "Morton Grove", "Winnetka", "Niles"],
  "Glencoe": ["Winnetka", "Northfield", "Northbrook", "Highland Park", "Kenilworth", "Wilmette"],
  "Glenview": ["Northbrook", "Northfield", "Golf", "Morton Grove", "Wilmette", "Niles"],
  "Golf": ["Glenview", "Morton Grove", "Niles", "Skokie", "Wilmette", "Evanston"],
  "Kenilworth": ["Winnetka", "Wilmette", "Northfield", "Glencoe", "Evanston", "Glenview"],
  "Morton Grove": ["Niles", "Skokie", "Golf", "Glenview", "Evanston", "Park Ridge"],
  "Mount Prospect": ["Prospect Heights", "Des Plaines", "Wheeling", "Park Ridge", "Glenview", "Niles"],
  "Niles": ["Morton Grove", "Park Ridge", "Skokie", "Golf", "Des Plaines", "Glenview"],
  "Northbrook": ["Northfield", "Glenview", "Glencoe", "Deerfield", "Wheeling", "Prospect Heights"],
  "Northfield": ["Winnetka", "Northbrook", "Glenview", "Glencoe", "Wilmette", "Kenilworth"],
  "Park Ridge": ["Niles", "Des Plaines", "Morton Grove", "Mount Prospect", "Glenview", "Skokie"],
  "Prospect Heights": ["Mount Prospect", "Wheeling", "Des Plaines", "Northbrook", "Glenview", "Park Ridge"],
  "Skokie": ["Evanston", "Morton Grove", "Niles", "Wilmette", "Golf", "Glenview"],
  "Wheeling": ["Prospect Heights", "Buffalo Grove", "Northbrook", "Mount Prospect", "Deerfield", "Glenview"],
  "Wilmette": ["Kenilworth", "Evanston", "Winnetka", "Skokie", "Glenview", "Golf"],
  "Winnetka": ["Kenilworth", "Northfield", "Glencoe", "Wilmette", "Glenview", "Northbrook"],
};

export function getNearbyCities(city: string): string[] {
  return nearbyCities[city] || [];
}

const cityData: Record<string, { facts: string[]; testimonials: { name: string; quote: string; service: string }[] }> = {
  "Lakemoor": { facts: ["Home to RCC Masonry & Concrete's headquarters since 2020 — ZIP 60051", "Lakemoor sits between Lily Lake and Long Lake, creating high water table conditions that accelerate concrete spalling and foundation moisture intrusion", "Many homes along Darrell Road and Burnett Road were built in the 1960s–80s with original brick facades now needing tuckpointing and lintel replacement", "The village's proximity to Route 120 brings road salt splash and vibration that deteriorate driveways and stoops faster than in quieter communities"], testimonials: [{ name: "Sarah M.", quote: "RCC rebuilt my fireplace perfectly. They matched the original brick seamlessly and the work is pristine.", service: "Fireplace Reconstruction" }, { name: "Tom K.", quote: "After ice damage cracked my driveway, RCC replaced it with high-PSI concrete. Five years later, it still looks new.", service: "Driveway Replacement" }] },
  "Crystal Lake": { facts: ["Crystal Lake (ZIP 60012/60014) is one of McHenry County's largest cities at ~40,700 residents, centered around its namesake 230-acre glacial lake", "The Dole Mansion district and homes along Crystal Lake Avenue feature 1890s–1920s brick construction requiring historically accurate mortar matching for tuckpointing", "High groundwater near the lake and along Kishwaukee Creek causes persistent basement seepage — many homes along Walkup Avenue and Woodstock Street need foundation waterproofing", "The Three Oaks Recreation Area and neighborhoods off Pingree Road feature 1970s–80s brick ranch homes with aging lintels and deteriorating mortar joints"], testimonials: [{ name: "Jennifer P.", quote: "RCC's tuckpointing saved my 1960s brick home. They understood the original mortar and matched it perfectly.", service: "Tuckpointing & Restoration" }, { name: "Michael T.", quote: "My chimney was leaning. RCC stabilized it and installed a new cap. Professional from start to finish.", service: "Chimney Repair" }] },
  "Woodstock": { facts: ["Woodstock (ZIP 60098) is McHenry County's county seat, famous for its Victorian-era town square featured in the movie 'Groundhog Day'", "The Woodstock Historic District includes over 200 buildings from the 1850s–1920s — masonry restoration here requires period-appropriate lime mortar and hand-matched brick", "Clay-rich glacial till soil around Emricson Park and the South Street neighborhoods causes foundation heaving, making crack repair and wall stabilization common needs", "Newer subdivisions like Bull Valley Farms off Route 14 feature decorative stone-veneer homes where freeze-thaw cycles pop adhesive bonds and crack thin-set stone"], testimonials: [{ name: "Robert H.", quote: "RCC poured our patio with a beautiful stamped finish. It's the talk of the neighborhood.", service: "Stamped Concrete Patio" }, { name: "Linda S.", quote: "Foundation cracks were getting worse. RCC's epoxy injection stopped them completely.", service: "Foundation Repair" }] },
  "Fox Lake": { facts: ["Fox Lake (ZIP 60020) sits along the Chain O' Lakes waterway — Illinois' largest connected chain of natural lakes, creating extreme moisture exposure for foundations and masonry", "Homes along Nippersink Creek and Grand Avenue were largely built in the 1950s–70s; many have original brick chimneys with crumbling crowns and deteriorated flashing", "The village's low elevation and high water table mean most basements experience hydrostatic pressure — foundation waterproofing and crack injection are among the most requested services", "Lakefront properties on Mineola Road and Channel Beach face constant wind-driven rain that erodes mortar joints significantly faster than inland homes"], testimonials: [{ name: "David B.", quote: "RCC waterproofed my basement and sealed cracks. No more wet walls during spring thaw.", service: "Waterproofing & Crack Repair" }, { name: "Karen M.", quote: "They replaced our garage floor with reinforced concrete. Built to last.", service: "Garage Floor Installation" }] },
  "Wauconda": { facts: ["Wauconda (ZIP 60084) wraps around Bangs Lake, a 276-acre glacial lake that defines the village's geography and creates lakeside moisture challenges for nearby foundations", "The historic downtown along Main Street features early 1900s commercial brick buildings requiring specialized tuckpointing with compatible lime-based mortar", "Sandy glacial soil in the Lakewood Trails and Indian Trail subdivisions causes uneven concrete settling — driveway and sidewalk leveling are frequent service requests", "Phil's Beach area and homes along Bonner Road face seasonal flooding from Bangs Lake overflow, making foundation waterproofing critical for long-term structural protection"], testimonials: [{ name: "James L.", quote: "RCC repaired my stone retaining wall expertly. Still holding strong after two winters.", service: "Stone Masonry Repair" }, { name: "Patricia G.", quote: "New driveway handles our Illinois winters beautifully. Great investment.", service: "Concrete Driveway" }] },
  "McHenry": { facts: ["McHenry (ZIP 60050/60051) sits at the Fox River's entry into the Chain O' Lakes, making it one of Northern Illinois' most flood-prone communities with serious foundation moisture concerns", "Green Street's downtown brick storefronts date to the 1880s–1910s and require careful tuckpointing using soft lime mortar to avoid damaging the original soft-fired brick", "The Lakeland Park and Edgebrook subdivisions feature 1960s–70s split-levels and ranches with aging concrete stoops, heaving driveways, and corroded steel lintels", "Fox River flooding reaches properties along River Road and Riverside Drive regularly, causing foundation erosion that demands professional crack injection and stabilization"], testimonials: [{ name: "Richard C.", quote: "RCC's tuckpointing on my 1970s brick home looks better than the original. Highly recommend.", service: "Tuckpointing" }, { name: "Ann D.", quote: "Lintel replacement was done professionally. They explained everything clearly.", service: "Lintel Repair" }] },
  "Grayslake": { facts: ["Grayslake (ZIP 60030) is home to the Lake County Fairgrounds and the College of Lake County campus, creating both residential and commercial concrete/masonry demand", "The 1970s–90s brick subdivisions along Alleghany Road and Drury Lane feature homes where original mortar joints have reached their 30-year lifespan and need full repointing", "Heron Creek and tributary wetlands create high water table conditions in the neighborhoods east of Route 83, causing persistent basement moisture and foundation cracking", "The village's historic downtown along Center Street has early-1900s brick commercial buildings where freeze-thaw damage is accelerated by north-facing wall exposure"], testimonials: [{ name: "Mark S.", quote: "RCC redid our concrete steps and front walk. Looks brand new.", service: "Concrete Steps & Walkways" }, { name: "Elizabeth R.", quote: "Brick veneer installation by RCC transformed our home's appearance. Worth every penny.", service: "Brick Veneer Installation" }] },
  "Buffalo Grove": { facts: ["Buffalo Grove (ZIP 60089) straddles the Lake/Cook County line with ~41,500 residents and a dense mix of 1970s–90s brick-clad homes now reaching tuckpointing age", "The Arboretum of South Barrington border area and neighborhoods along Prairie Road feature clay-heavy soils that cause differential foundation settling and stair-step cracking in brick walls", "Commercial corridors along Dundee Road and Milwaukee Avenue have aging concrete parking lots and loading areas that need resurfacing, expansion joint repair, and ADA-compliant ramp work", "Subdivisions like Strathmore and Cambridge on the Green have brick-veneer facades where trapped moisture behind improperly flashed walls causes spalling that spreads if not addressed"], testimonials: [{ name: "Charles W.", quote: "RCC's concrete patio resurfacing looks amazing. Professional crew, great price.", service: "Concrete Resurfacing" }, { name: "Susan K.", quote: "They repaired our brick chimney and rebuilt the crown. No more leaks.", service: "Chimney Repair & Crown Rebuild" }] },
  "Libertyville": { facts: ["Libertyville (ZIP 60048) features a charming downtown along Milwaukee Avenue with historic brick storefronts dating to the 1890s requiring careful lime-mortar restoration", "The Des Plaines River runs directly through town, and homes in the Riverside and Greentree neighborhoods experience chronic basement moisture from high water table conditions", "Adler Park and Butler Lake area homes feature a mix of limestone, brick, and fieldstone masonry from the early 1900s that requires historically appropriate repair techniques", "Libertyville's strict Village Building Department enforces detailed permit requirements for concrete and masonry work, including specific sub-base depth and reinforcement standards"], testimonials: [{ name: "Gregory P.", quote: "RCC's stone masonry work on my new patio is absolutely stunning.", service: "Custom Stone Installation" }, { name: "Rebecca T.", quote: "Foundation repair by RCC was quick and thorough. Very impressed with their expertise.", service: "Foundation Stabilization" }] },
  "Algonquin": { facts: ["Algonquin (ZIP 60102) is built along the Fox River with ~30,800 residents — riverbank properties along Main Street and Riverfront Park are especially susceptible to foundation erosion", "The Towne Center commercial district and Randall Road corridor feature extensive concrete flatwork including parking lots, sidewalks, and loading zones that endure heavy traffic", "Subdivisions like Algonquin Lakes, Country Creek, and Forest Trails were built in the 1990s–2000s and are now seeing their first round of concrete driveway and patio replacements", "Algonquin's position in the Fox River Valley means silty alluvial soils that settle unevenly, causing driveway cracking, garage floor heaving, and stoop separation from foundations"], testimonials: [{ name: "David P.", quote: "RCC's stamped concrete driveway is a showpiece. Professional installation and beautiful finish.", service: "Stamped Concrete Driveway" }, { name: "Nancy H.", quote: "Chimney repair work was outstanding. They replaced the flashing and crowned it perfectly.", service: "Chimney Repair" }] },
  "Cary": { facts: ["Cary (ZIP 60013) sits along the Fox River between Algonquin and Fox River Grove, with many 1960s–80s brick homes in neighborhoods like Foxford Hills and Cary Woods now due for mortar restoration", "Cary-Grove High School's surrounding residential area features mature neighborhoods where original concrete driveways, stoops, and sidewalks are 30–40 years old and showing wear", "The Fox River floodplain affects properties along Three Oaks Road and in the low-lying areas near Cary Country Club, creating basement moisture and foundation concerns", "Village ordinances require proper stormwater grading on all new concrete flatwork — RCC ensures every driveway and patio slopes correctly to prevent water pooling against foundations"], testimonials: [{ name: "Thomas M.", quote: "RCC's brick veneer work elevated our home's curb appeal dramatically.", service: "Brick Veneer Installation" }, { name: "Angela D.", quote: "They handled our foundation cracks with epoxy injection. No more water seepage.", service: "Foundation Waterproofing" }] },
  "Huntley": { facts: ["Huntley (ZIP 60142) is one of McHenry County's fastest-growing towns (~37,900 residents), with massive subdivisions like Del Webb's Sun City that use decorative stone veneer susceptible to frost heave", "Route 47 and the Huntley Outlet Center corridor generate significant commercial concrete demand for parking lots, sidewalks, and loading dock areas", "The town's rapid expansion means many homes are 10–20 years old — the age when builder-grade concrete driveways, stamped patios, and thin-set stone facades first show cracking and spalling", "Huntley's glacial-deposit clay soils expand and contract dramatically with moisture changes, putting exceptional stress on foundations and making proper sub-base drainage critical for all concrete work"], testimonials: [{ name: "Kevin B.", quote: "RCC poured our concrete patio with perfect grading. Built to last.", service: "Concrete Patio Installation" }, { name: "Michelle L.", quote: "Lintel repair was done professionally with quality materials. Very satisfied.", service: "Lintel Repair" }] },
  "Marengo": { facts: ["Marengo (ZIP 60152) is McHenry County's western gateway with ~7,400 residents and a historic downtown on Route 20 featuring 1870s–1920s brick commercial buildings needing preservation-grade masonry repair", "The Marengo-Union Railroad depot area contains some of the county's oldest brick and limestone structures, requiring soft lime putty mortar and hand-tooled joint profiles for authentic restoration", "Agricultural properties along Route 23 and Pleasant Hill Road have fieldstone foundations and century-old outbuilding masonry that crack from ground frost penetrating deeply in this open-terrain area", "Marengo's position at a higher elevation than the Fox River Valley means less flooding but more wind exposure, which drives rain horizontally into mortar joints and accelerates deterioration on west-facing walls"], testimonials: [{ name: "Robert S.", quote: "RCC's tuckpointing preserved my historic home's original character. Excellent work.", service: "Historic Tuckpointing" }, { name: "Carol J.", quote: "New concrete walkway handles our weather beautifully. Great investment.", service: "Concrete Walkway" }] },
  "Lake in the Hills": { facts: ["Lake in the Hills (ZIP 60156) is a densely populated suburb of ~27,900 centered around a 240-acre recreational lake that creates localized moisture challenges for nearby foundations", "The 1980s–90s subdivisions along Algonquin Road and Miller Road feature brick-clad colonial and ranch homes where mortar joints, steel lintels, and chimney crowns are now 30+ years old", "The village's namesake lake and extensive detention basins create elevated groundwater throughout the community — basement wall cracking and efflorescence are common indicators of moisture intrusion", "Randall Road commercial properties demand ADA-compliant concrete sidewalks, parking lot patches, and storefront facade repairs to meet village building code requirements"], testimonials: [{ name: "Edward W.", quote: "Foundation crack repair by RCC saved us from major water damage. Very professional.", service: "Foundation Repair" }, { name: "Dorothy T.", quote: "They rebuilt my brick steps and front entrance. Looks brand new.", service: "Brick Steps Rebuilding" }] },
  "Harvard": { facts: ["Harvard (ZIP 60033) sits near the Wisconsin border with ~9,000 residents and a historic downtown on Ayer Street featuring late-1800s brick facades with decorative cornices needing careful restoration", "The city's Motorola manufacturing heritage left a legacy of mid-century worker housing with original concrete stoops, driveways, and block foundations now requiring rehabilitation", "Harvard's flat prairie terrain and heavy clay soils experience severe frost penetration — concrete must be poured with air-entrained mix and minimum 4-inch compacted gravel sub-base to prevent heaving", "The Milky Way Park area and Harmilda Avenue neighborhoods feature older homes where limestone sills, brick window arches, and chimney caps show decades of freeze-thaw deterioration"], testimonials: [{ name: "John C.", quote: "RCC's foundation stabilization work has held up perfectly through winters.", service: "Foundation Stabilization" }, { name: "Susan M.", quote: "Chimney rebuild was executed with great attention to detail.", service: "Chimney Rebuilding" }] },
  "Hebron": { facts: ["Hebron (ZIP 60034) is a tiny village of ~1,200 near the Wisconsin border with late-1800s brick and fieldstone homes along Main Street that represent some of McHenry County's oldest residential masonry", "The Alden-Hebron school district area features farmstead properties with original limestone foundations, hand-laid brick chimneys, and concrete barn floors needing stabilization", "Hebron's exposure to unobstructed north winds from the Wisconsin prairie accelerates mortar erosion — north-facing brick walls deteriorate up to twice as fast as sheltered southern exposures", "Deep frost penetration in this northernmost McHenry County community means concrete footings must reach minimum 42-inch depth to prevent uplift from ground freezing"], testimonials: [{ name: "Mark R.", quote: "RCC treated us like family. Excellent stone masonry work on our patio.", service: "Stone Masonry Work" }, { name: "Linda A.", quote: "They fixed our chimney and it's been leak-free for two winters now.", service: "Chimney Repair" }] },
  "Island Lake": { facts: ["Island Lake (ZIP 60042) is an 8,100-resident community built around a 110-acre man-made lake with an island park, creating year-round moisture challenges for surrounding homes' foundations", "Homes along Eastway Drive and Lakeview Drive sit within feet of the waterline — rising lake levels and seasonal runoff cause hydrostatic pressure against basement walls, requiring professional waterproofing", "The village's 1960s–70s ranch-style homes on Roberts Road and Hilltop Avenue feature original concrete driveways and brick facades that have weathered 50+ freeze-thaw cycles", "Island Lake's location in the Mutton Creek watershed means many properties have poorly draining clay soils that trap moisture against foundations, accelerating crack propagation and efflorescence"], testimonials: [{ name: "Paul K.", quote: "Waterproofed basement and sealed all cracks. No more leaks during wet seasons.", service: "Basement Waterproofing" }, { name: "Helen G.", quote: "Concrete driveway is holding up beautifully even through harsh winters.", service: "Concrete Driveway" }] },
  "Johnsburg": { facts: ["Johnsburg (ZIP 60051) borders the Chain O' Lakes State Park and the Fox River, exposing properties along Chapel Hill Road and Johnsburg Road to persistent moisture and seasonal flooding", "The community's rural character means larger lots with long concrete driveways, detached garage slabs, and barn foundations that endure heavy vehicle loads and agricultural equipment traffic", "St. John the Baptist Church and historic homes along Riverside Drive feature 1880s–1930s brick masonry with original lime mortar joints that require period-appropriate tuckpointing techniques", "Johnsburg's proximity to Pistakee Lake and Channel Lake creates high water table conditions where foundation waterproofing and proper drain tile installation are essential for every home"], testimonials: [{ name: "George L.", quote: "RCC's tuckpointing on my 50-year-old home looks perfect. Great workmanship.", service: "Tuckpointing Restoration" }, { name: "Patricia H.", quote: "They built our concrete pad level and strong. Professional crew.", service: "Concrete Pad Installation" }] },
  "Lakewood": { facts: ["Lakewood (ZIP 60014) is a small village of ~1,900 surrounded by Crystal Lake and Lake in the Hills, with homes along Hillside Road and Terra Cotta Avenue sitting on glacial moraine terrain prone to soil movement", "The village's namesake comes from its heavily wooded, rolling terrain — tree root systems frequently cause concrete walkway and driveway upheaval, requiring removal, re-grading, and fresh pours", "Many Lakewood homes were custom-built on larger lots in the 1970s–90s with brick and stone facades — these properties now need chimney crown rebuilds and mortar joint restoration", "The nearby former Terra Cotta tile factory site is a reminder of the area's clay-rich geology — these same clays cause expansive soil movement that stresses foundations and cracks basement walls"], testimonials: [{ name: "Walter B.", quote: "RCC's foundation repair kept my lakefront property solid through rough winters.", service: "Foundation Repair" }, { name: "Betty W.", quote: "New concrete seawall base is solid and professional.", service: "Concrete Installation" }] },
  "Oakwood Hills": { facts: ["Oakwood Hills (ZIP 60013) is a small village of ~2,100 nestled between Cary and Crystal Lake, with mature-growth oak canopy shading streets like Oakwood Drive and Hillside Lane", "The village's heavily wooded lots mean tree root intrusion is a leading cause of concrete driveway, sidewalk, and patio damage — proper root barrier installation during replacement extends service life", "Most Oakwood Hills homes were built in the 1960s–80s with brick facades and concrete stoops that have endured decades of oak leaf acid staining and moisture retention from dense shade", "The hilly terrain creates natural water runoff patterns that concentrate against downhill foundations — proper grading and concrete apron installation are essential to direct water away from homes"], testimonials: [{ name: "Steven D.", quote: "RCC's brick veneer addition looks like it was always part of our home.", service: "Brick Veneer Addition" }, { name: "Rachel E.", quote: "Concrete steps replacement was perfectly executed. Beautiful finish.", service: "Concrete Steps" }] },
  "Prairie Grove": { facts: ["Prairie Grove (ZIP 60012) is a quiet community of ~1,600 with rural-residential properties along Bull Valley Road and Charles Road featuring long driveways and detached structures", "Many Prairie Grove homes sit on 1–5 acre parcels with septic systems — concrete pad placement and grading must account for septic field locations and drainage patterns", "The village's open prairie exposure means homes face unobstructed winter winds that drive freeze-thaw moisture deep into masonry joints, especially on northwest-facing chimney faces", "Properties along the Nippersink Creek corridor experience seasonal flooding and saturated soils that create hydrostatic pressure against basement walls and deteriorate concrete footings"], testimonials: [{ name: "Charles P.", quote: "RCC restored my chimney with great skill and care. No leaks since.", service: "Chimney Restoration" }, { name: "Joyce K.", quote: "New driveway has perfect drainage and beautiful finish.", service: "Concrete Driveway" }] },
  "Richmond": { facts: ["Richmond (ZIP 60071) is a tiny village of ~1,100 near the Wisconsin border, with a historic downtown on Broadway Street featuring 1880s commercial brick buildings with original pressed-tin and masonry facades", "The Nippersink Creek flows through Richmond, and properties along Creek Road and Mill Street experience seasonal flooding that undermines concrete slabs and erodes masonry foundations", "Richmond's agricultural surroundings mean heavy equipment traffic on residential driveways — concrete must be poured at minimum 6-inch thickness with reinforcement to handle grain truck and tractor loads", "The village's northern location experiences some of McHenry County's deepest frost penetration — concrete footings must reach full 42-inch depth and driveways need aggressive control joint spacing"], testimonials: [{ name: "Henry V.", quote: "RCC's stone work on our fireplace is absolutely beautiful.", service: "Stone Fireplace" }, { name: "Margaret S.", quote: "They repaired foundation cracks professionally and affordably.", service: "Foundation Crack Repair" }] },
  "Ringwood": { facts: ["Ringwood (ZIP 60072) is a small community of ~1,000 between Richmond and McHenry with a distinctly rural character and farmstead properties featuring century-old masonry", "The Glacial Park Conservation Area borders Ringwood — the area's glacial geology (kames, eskers, and kettle holes) creates unpredictable subsurface drainage that affects concrete slab stability", "Many Ringwood properties have original fieldstone and hand-laid brick foundations from the late 1800s that require careful structural assessment before repair to avoid disturbing load-bearing elements", "The community's gravel-road access to many properties means driveways take exceptional punishment from winter plowing and loose aggregate impact on concrete edges"], testimonials: [{ name: "Arthur M.", quote: "RCC's patio construction is durable and beautifully finished.", service: "Concrete Patio" }, { name: "Ruth N.", quote: "Brick repair work looks like original construction. Very satisfied.", service: "Brick Repair" }] },
  "Spring Grove": { facts: ["Spring Grove (ZIP 60081) borders the Chain O' Lakes and the Fox River, with ~5,700 residents in a community where lakeside properties along Fox River Road face constant moisture exposure", "The village straddles the Nippersink Creek floodplain — homes in the low-lying areas near Spring Grove Road experience seasonal water table rises that push against basement walls and floor slabs", "Many Spring Grove homes were built in the 1970s–90s as vacation retreats later converted to year-round residences — original seasonal-grade concrete and masonry often needs upgrading to withstand full winter exposure", "The Chain O' Lakes State Park boundary means many properties back up to wetlands, creating persistently damp soil conditions that accelerate efflorescence and mortar deterioration on brick exteriors"], testimonials: [{ name: "Michael C.", quote: "Our stamped concrete patio is the neighborhood showpiece. Excellent work.", service: "Stamped Concrete" }, { name: "Carol R.", quote: "RCC's tuckpointing restored our home's original beauty.", service: "Tuckpointing" }] },
  "Trout Valley": { facts: ["Trout Valley (ZIP 60013) is a small, private residential community of ~2,300 along the Fox River with strict architectural standards that require high-quality masonry materials and craftsmanship", "The community's wooded, hilly terrain along the river bluff creates natural water runoff patterns — retaining walls, drainage solutions, and proper grading are essential for protecting hillside foundations", "Many Trout Valley homes feature fieldstone, limestone, and decorative brick elements that reflect the community's mid-century architectural character and require matching materials for repairs", "Fox River flooding periodically reaches lower-elevation properties in Trout Valley, making foundation waterproofing, crack injection, and concrete erosion repair recurring service needs"], testimonials: [{ name: "Donald F.", quote: "Foundation repair by RCC has held strong for several years now.", service: "Foundation Repair" }, { name: "Frances A.", quote: "Concrete work is solid, level, and perfectly finished.", service: "Concrete Installation" }] },
  "Union": { facts: ["Union (ZIP 60180) is a tiny crossroads village of ~600 residents, home to the Illinois Railway Museum — the nation's largest railroad museum with historic brick and stone structures in the surrounding area", "Union's agricultural landscape means properties have long gravel-to-concrete transition driveways, large equipment pads, and outbuilding foundations that endure heavy load cycles", "The village sits on heavy glacial clay that expands when wet and shrinks when dry, creating seasonal soil movement that cracks foundations and pushes concrete slabs out of alignment", "Century-old farmhouse chimneys and limestone foundations in the Union area often use original lime mortar that must be matched precisely — Portland cement substitutes cause cracking in these soft historic materials"], testimonials: [{ name: "Lawrence H.", quote: "RCC repaired our old chimney skillfully and it's held up well.", service: "Chimney Repair" }, { name: "Viola T.", quote: "Concrete walkway is durable and well-finished.", service: "Concrete Walkway" }] },
  "Wonder Lake": { facts: ["Wonder Lake (ZIP 60097) is centered around a 830-acre glacial lake — the largest body of water in McHenry County — with ~3,900 residents in homes originally built as summer cottages in the 1920s–50s", "Many lakeshore homes along East Wonder Lake Drive and West Wonder Lake Drive were converted from seasonal cabins, with undersized foundations and original concrete that was never engineered for year-round freeze-thaw exposure", "The lake's influence on local humidity and ground moisture creates persistent damp conditions that cause efflorescence bloom on brick, mold growth on mortar joints, and accelerated concrete surface scaling", "Wonder Lake's sandy glacial outwash soils drain quickly but provide poor bearing capacity — concrete slabs and foundation footings require compacted gravel sub-base engineering to prevent uneven settling"], testimonials: [{ name: "Frank L.", quote: "RCC's basement waterproofing has been effective for years.", service: "Basement Waterproofing" }, { name: "Diane P.", quote: "New concrete foundation base is solid and well-engineered.", service: "Foundation Installation" }] },
  "Bull Valley": { facts: ["Bull Valley (ZIP 60098) is an exclusive village of ~1,200 with minimum 5-acre lots, custom-built estate homes, and architectural review requirements for exterior masonry work", "Properties along Bull Valley Road and Country Club Road feature high-end limestone, natural stone, and custom brick facades that demand premium materials and expert craftsmanship for any repair or restoration", "The rolling terrain of the Bull Valley countryside creates natural drainage challenges — many estate driveways are 200+ feet long and require precise grading, control joints, and reinforcement for longevity", "Bull Valley's heavily wooded lots with mature hardwood canopy mean significant leaf litter accumulation that traps moisture against masonry surfaces, accelerating biological staining and mortar erosion"], testimonials: [{ name: "Richard K.", quote: "RCC's custom stone work on our fireplace is gorgeous.", service: "Custom Stone Fireplace" }, { name: "Susan D.", quote: "Stamped concrete driveway looks like a luxury showroom. Perfect.", service: "Stamped Concrete Driveway" }] },
  "Fox River Grove": { facts: ["Fox River Grove (ZIP 60021) occupies a scenic bluff above the Fox River with ~4,700 residents, where hillside homes along Algonquin Road face unique foundation challenges from slope movement and water runoff", "The village's river-bluff geography means many homes are built on varying elevations — retaining walls, stairway masonry, and sloped concrete flatwork require specialized engineering and forming", "Lincoln Avenue and Northwest Highway properties include 1920s–50s brick homes with limestone sills and window arches that show characteristic freeze-thaw spalling from decades of river-valley moisture exposure", "Fox River flooding has historically reached lower Fox River Grove properties, making foundation waterproofing and concrete erosion repair essential services for riverfront homeowners"], testimonials: [{ name: "Kenneth B.", quote: "RCC's foundation work is solid and professional. Very impressed.", service: "Foundation Repair" }, { name: "Eleanor M.", quote: "Chimney repair was done perfectly. No more leaks.", service: "Chimney Repair" }] },
  "Antioch": { facts: ["Antioch (ZIP 60002) sits on the Chain O' Lakes in northern Lake County with ~14,100 residents, where Sequoit Creek and Antioch Lake create persistent groundwater challenges for foundations", "The village's downtown along Main Street and Lake Street features early-1900s brick commercial buildings with decorative corbeling and arched window headers that require skilled restoration work", "Subdivisions like Clublands at Antioch and Neumann Homes developments from the 2000s are reaching their first major concrete replacement cycle — builder-grade driveways and patios showing cracks and scaling", "Antioch's proximity to the Wisconsin border means it shares the same deep frost line (42 inches) and severe wind exposure that demand robust concrete mix designs and proper curing protocols"], testimonials: [{ name: "Bruce E.", quote: "RCC's tuckpointing brought my brick home back to life.", service: "Tuckpointing & Restoration" }, { name: "Donna F.", quote: "New concrete driveway is level, strong, and beautiful.", service: "Concrete Driveway" }] },
  "Bannockburn": { facts: ["Bannockburn (ZIP 60015) is an affluent residential village of ~1,900 along the Skokie River, with estate homes on 1+ acre lots featuring custom brick, limestone, and natural stone facades", "The village's position along the Skokie River floodplain means many properties face periodic high water events that undermine concrete walkways and cause foundation settlement", "Bannockburn's strict architectural standards and mature landscaping create demand for premium masonry work — matching existing natural stone, custom brick patterns, and historically appropriate mortar colors", "Large estate driveways in Bannockburn often feature heated concrete, stamped patterns, or exposed aggregate finishes that require specialized forming, scoring, and finishing expertise"], testimonials: [{ name: "Russell A.", quote: "RCC's brick repair work matches the original perfectly.", service: "Brick Repair" }, { name: "Judith C.", quote: "Concrete steps replacement looks professionally done.", service: "Concrete Steps" }] },
  "Barrington": { facts: ["Barrington (ZIP 60010) is an affluent village of ~10,300 spanning Lake and Cook Counties, with estates along Cuba Road and Old Barrington Road featuring natural fieldstone, limestone, and custom brick masonry", "The historic downtown along Hough Street and Main Street includes 1890s–1920s commercial brick buildings where restoration requires matching original hand-molded brick and lime-putty mortar profiles", "Barrington's hilly terrain and Flint Creek watershed create challenging drainage patterns — retaining walls, terraced concrete, and hillside foundation stabilization are common project requirements", "The Barrington Hills border area features equestrian properties with large concrete barn pads, equipment aprons, and stone entryway pillars that require heavy-duty reinforcement and premium finishes"], testimonials: [{ name: "Jonathan M.", quote: "RCC's stone work on our estate is absolutely stunning.", service: "Custom Stone Masonry" }, { name: "Catherine P.", quote: "Stamped concrete patio looks like a luxury resort. Excellent.", service: "Luxury Stamped Concrete" }] },
  "Beach Park": { facts: ["Beach Park (ZIP 60099) is a Lake County community of ~12,700 between Waukegan and Zion, with proximity to Illinois Beach State Park bringing lake-effect moisture that aggressively attacks masonry and concrete", "The village's 1970s–80s residential core along Lewis Avenue and Wadsworth Road features brick ranch homes with original mortar joints that have endured 40+ years of lake-effect freeze-thaw cycling", "Sandy coastal soils near the Lake Michigan shoreline provide good drainage but poor bearing capacity — concrete slabs require thicker compacted sub-base to prevent differential settling", "Beach Park's location in the lake-effect snow belt means properties receive 10–15% more winter precipitation than inland communities, accelerating salt damage on concrete driveways and stoops"], testimonials: [{ name: "George W.", quote: "RCC's waterproofing work has kept my basement dry through wet seasons.", service: "Basement Waterproofing" }, { name: "Helen M.", quote: "New concrete pad is level and durable. Great work.", service: "Concrete Installation" }] },
  "Deer Park": { facts: ["Deer Park (ZIP 60010) is a small residential village of ~3,500 surrounded by Barrington and Kildeer, with custom homes on wooded lots featuring natural stone accent walls and brick entryways", "The village's heavily wooded character means properties contend with tree root systems that lift concrete walkways, driveways, and patios — root barrier installation during replacement extends pavement life", "Deer Park homes built in the 1980s–2000s feature decorative stone veneer, brick arches, and limestone window sills that require color-matched materials and skilled craftsmanship for seamless repairs", "The hilly, wooded terrain creates natural runoff channels that concentrate water against foundations — proper concrete aprons, grading, and downspout extensions are critical for protecting basement walls"], testimonials: [{ name: "William T.", quote: "RCC's chimney repair was professional and thorough.", service: "Chimney Repair" }, { name: "Margaret H.", quote: "Tuckpointing restored our home's beauty perfectly.", service: "Tuckpointing" }] },
  "Deerfield": { facts: ["Deerfield (ZIP 60015) is an established suburb of ~18,200 with a mix of 1950s–60s brick ranch homes along Deerfield Road and newer construction in the Briarwood area requiring different masonry approaches", "The village's mid-century homes feature classic Chicago-style common brick that has distinctive coloring — tuckpointing requires sourcing matching mortar color and achieving the proper joint profile", "Deerfield Road and Waukegan Road commercial corridors have concrete sidewalks, parking lots, and building facades that endure heavy foot and vehicle traffic requiring regular maintenance", "The North Shore Channel and tributary creeks create periodic drainage challenges in lower-elevation properties, making foundation crack injection and basement waterproofing common service needs"], testimonials: [{ name: "Victor L.", quote: "RCC's custom brick work elevated our home's elegance.", service: "Custom Brick Work" }, { name: "Alice N.", quote: "Foundation repair work is solid and professional.", service: "Foundation Repair" }] },
  "Gurnee": { facts: ["Gurnee (ZIP 60031) is a major Lake County hub of ~31,300 residents, home to Six Flags Great America and Gurnee Mills Mall, generating significant commercial concrete and masonry demand", "The village's extensive commercial corridors along Grand Avenue, Route 21, and Washington Street require ADA-compliant sidewalks, parking lot repairs, loading dock concrete, and storefront facade maintenance", "Residential neighborhoods like Kings Crossing, Victoria, and Hunt Club feature 1980s–2000s brick-clad homes where mortar joints, steel lintels, and chimney crowns are reaching their maintenance lifecycle", "The Des Plaines River runs through western Gurnee, and properties near the river corridor face elevated groundwater that causes basement moisture, foundation settlement, and concrete slab heaving"], testimonials: [{ name: "Edward H.", quote: "RCC's commercial concrete work is professional and durable.", service: "Commercial Concrete" }, { name: "Patricia J.", quote: "Home tuckpointing was restored beautifully.", service: "Tuckpointing" }] },
  "Hainesville": { facts: ["Hainesville (ZIP 60030) is a small Lake County village of ~3,600 between Round Lake and Grayslake, with residential properties largely built in the 1990s–2000s along Hainesville Road and Washington Street", "The village's newer housing stock means many homes are hitting their first major concrete and masonry maintenance cycle — driveway cracks, patio settling, and chimney crown deterioration appearing for the first time", "Hainesville's position in the Squaw Creek watershed creates clay-heavy soil conditions that retain moisture and shift seasonally, causing concrete slab movement and foundation wall pressure", "The village's building codes require specific concrete thickness and reinforcement standards that differ from neighboring Round Lake — RCC ensures compliance with Hainesville-specific permit requirements"], testimonials: [{ name: "Lawrence D.", quote: "RCC's foundation repair has held up strong.", service: "Foundation Repair" }, { name: "Ruth A.", quote: "Concrete driveway is solid and well-finished.", service: "Concrete Driveway" }] },
  "Hawthorn Woods": { facts: ["Hawthorn Woods (ZIP 60047) is a scenic residential village of ~8,200 with heavily wooded lots and rolling terrain along Midlothian Road and Old McHenry Road", "The village's strict architectural guidelines require that masonry repairs match existing materials precisely — brick color, mortar shade, stone type, and joint profile must all be harmonized", "Hawthorn Woods' glacial moraine topography creates dramatic elevation changes on many properties, requiring retaining walls, terraced concrete, and hillside foundation engineering", "The mature tree canopy throughout the village creates persistent shade and moisture retention on masonry surfaces — biological growth, moss colonization, and accelerated mortar erosion are common concerns"], testimonials: [{ name: "Paul R.", quote: "RCC's stone fireplace work is beautiful and precise.", service: "Stone Fireplace" }, { name: "Diane M.", quote: "Brick repair work is excellent quality.", service: "Brick Repair" }] },
  "Highland Park": { facts: ["Highland Park (ZIP 60035) is a prestigious North Shore community of ~29,400 along Lake Michigan, with ravine-laced terrain and historic homes requiring premium masonry preservation", "The Ravinia Festival grounds area and homes along Sheridan Road feature 1910s–1940s brick and limestone architecture — restoration work demands historically accurate materials and master-level craftsmanship", "Highland Park's Lake Michigan bluff positioning exposes masonry to intense wind-driven rain, lake-effect moisture, and salt spray that erodes mortar joints and spalls brick faces faster than inland properties", "The city's deep ravines create unique drainage challenges — properties along the ravine edges need specialized foundation stabilization, retaining wall construction, and erosion-control concrete work"], testimonials: [{ name: "Thomas W.", quote: "RCC's custom masonry work is exquisite. Highly recommend.", service: "Custom Masonry" }, { name: "Victoria S.", quote: "Stamped concrete project looks like luxury work.", service: "Stamped Concrete" }] },
  "Highwood": { facts: ["Highwood (ZIP 60040) is a compact, historic North Shore city of ~5,400 known for its Italian-American heritage and dense blocks of early-1900s brick worker housing along Green Bay Road", "The city's row-house style brick homes feature shared walls, common chimneys, and party-wall masonry that requires careful coordination when tuckpointing or making structural repairs", "Highwood's commercial district on Sheridan Road and Green Bay Road has historic brick storefronts with decorative terra cotta, limestone trim, and ornamental cornices needing specialized preservation", "The city's compact lots and proximity to the Metra UP-North line mean construction access is often tight — RCC's experienced crews navigate narrow driveways and limited staging areas efficiently"], testimonials: [{ name: "Anthony M.", quote: "RCC's restoration work honors our historic home's character.", service: "Historic Masonry Restoration" }, { name: "Rose L.", quote: "Chimney repair was done with great care and skill.", service: "Chimney Repair" }] },
  "Indian Creek": { facts: ["Indian Creek (ZIP 60061) is an exclusive residential enclave of ~2,300 near Vernon Hills, with large estate properties featuring custom stone entries, brick motor courts, and limestone architectural details", "The village's minimum lot size requirements mean most homes sit on 2+ acres with extensive hardscape — circular driveways, stone-walled garden terraces, and concrete pool surrounds are common project scopes", "Indian Creek's rolling topography and Squaw Creek tributaries create complex drainage patterns that require engineered retaining walls and precision-graded concrete flatwork to manage surface water", "Estate homes in Indian Creek often feature imported stone, hand-cut limestone, and custom brick sourced from specialty manufacturers — matching these materials for repairs requires experienced procurement"], testimonials: [{ name: "Gregory K.", quote: "RCC's custom stone work is absolutely masterful.", service: "Custom Stone Masonry" }, { name: "Jennifer H.", quote: "Premium concrete work looks impeccable.", service: "Premium Concrete" }] },
  "Kildeer": { facts: ["Kildeer (ZIP 60047) is an upscale residential village of ~3,700 near Deer Park and Long Grove, with custom homes featuring natural stone facades, brick pillared entries, and decorative masonry details", "The village borders the Kildeer Countryside neighborhood and Cuba Marsh Forest Preserve — wetland-adjacent properties face elevated groundwater that creates foundation moisture and concrete heaving challenges", "Kildeer's stringent building codes require architectural review for exterior changes, meaning masonry repairs must match existing materials exactly in color, texture, profile, and coursing pattern", "Many Kildeer homes built in the 1990s–2000s feature cultured stone veneer that bonds to foam sheathing — freeze-thaw moisture infiltration behind the veneer causes delamination that must be addressed at the substrate level"], testimonials: [{ name: "Robert D.", quote: "RCC's brick veneer work looks professionally installed.", service: "Brick Veneer" }, { name: "Nancy K.", quote: "Foundation repair was done correctly and professionally.", service: "Foundation Repair" }] },
  "Lake Barrington": { facts: ["Lake Barrington (ZIP 60010) is an upscale community of ~5,200 centered around Lake Barrington Shores, a private lake community where waterfront homes face constant moisture exposure on foundations and masonry", "The village's hilly terrain along Kelsey Road and Miller Road creates challenging grading requirements for concrete driveways and walkways — proper pitch and drainage design prevent water from flowing toward foundations", "Lake Barrington's custom-built homes feature a wide variety of masonry materials — fieldstone, limestone, manufactured stone, face brick, and thin-set veneer — each requiring different repair techniques and mortar compatibility", "The community's position in the Flint Creek watershed means clay-heavy subsoils that expand when saturated, creating lateral pressure on basement walls and causing horizontal foundation cracks"], testimonials: [{ name: "William F.", quote: "RCC's waterproofing solutions have been very effective.", service: "Waterproofing" }, { name: "Susan G.", quote: "Concrete work is level, strong, and beautiful.", service: "Concrete Installation" }] },
  "Lake Bluff": { facts: ["Lake Bluff (ZIP 60044) is a scenic North Shore village of ~4,800 perched on bluffs above Lake Michigan, where wind-driven lake moisture and bluff erosion create unique masonry preservation challenges", "The village's historic downtown along Scranton Avenue and Moffett Road features early-1900s brick and limestone buildings where preservation standards require historically compatible repair materials", "Lake Michigan's influence means Lake Bluff properties experience lake-effect precipitation, fog-driven moisture absorption, and winter ice spray that penetrate masonry surfaces deeper than in inland communities", "Bluff-edge properties face soil erosion and hillside movement that can undermine concrete walkways, retaining walls, and foundation footings — stabilization requires specialized engineering approaches"], testimonials: [{ name: "Edward K.", quote: "RCC's waterproofing has protected our home for years.", service: "Waterproofing & Protection" }, { name: "Margaret L.", quote: "Chimney repair work was professionally done.", service: "Chimney Repair" }] },
  "Lake Forest": { facts: ["Lake Forest (ZIP 60045) is one of Chicago's most prestigious North Shore communities (~19,400 residents), with landmark estates along Sheridan Road featuring museum-quality brick, limestone, and stone masonry", "The Market Square historic district (1916) is one of the nation's first planned shopping centers — its brick and limestone facades require preservation-grade tuckpointing using custom-matched lime mortar", "Lake Forest's deep ravines cutting to Lake Michigan create dramatic elevation changes — properties require engineered retaining walls, terraced concrete, and hillside foundation stabilization", "The city's architectural review board enforces strict standards for exterior masonry work — all repairs must match the existing building's historical period, material quality, and craftsmanship level"], testimonials: [{ name: "Jonathan H.", quote: "RCC's custom stone work exceeds our high expectations.", service: "Custom Stone Work" }, { name: "Elizabeth P.", quote: "Premium masonry restoration was expertly completed.", service: "Premium Restoration" }] },
  "Lake Villa": { facts: ["Lake Villa (ZIP 60046) is an ~8,700-resident community between Round Lake and Lindenhurst, centered around several natural lakes that create elevated groundwater throughout the township", "The village's 1990s–2000s subdivisions along Grand Avenue and Deep Lake Road feature homes now reaching their first major concrete and masonry maintenance cycle with aging driveways, patios, and chimney crowns", "Lake Villa's Chain O' Lakes proximity means many properties have sandy glacial soils that drain quickly but compact poorly, requiring thicker gravel sub-bases under all concrete flatwork", "Cedar Lake, Deep Lake, and Sun Lake create micro-climate moisture conditions that accelerate efflorescence on brick surfaces and cause premature mortar joint deterioration in nearby homes"], testimonials: [{ name: "Samuel B.", quote: "RCC's foundation repair work is solid and lasting.", service: "Foundation Repair" }, { name: "Deborah M.", quote: "Concrete driveway is well-constructed and attractive.", service: "Concrete Driveway" }] },
  "Lake Zurich": { facts: ["Lake Zurich (ZIP 60047) is a community of ~19,400 centered around its namesake 230-acre lake, with homes along Old Rand Road and Buesching Road experiencing lake-proximity moisture challenges", "The village's Metra station area and downtown along Main Street feature commercial brick buildings and residential properties from the 1940s–70s requiring tuckpointing and facade restoration", "Lake Zurich's glacial lake geology creates a mix of sandy shoreline soils and heavy clay upland — these contrasting conditions require different sub-base engineering approaches for concrete work in different parts of town", "Subdivisions like Breezewald, Sparrow Ridge, and The Sanctuary feature brick-clad homes from the 1980s–2000s where mortar joints, steel window lintels, and chimney crowns are reaching their maintenance lifecycle"], testimonials: [{ name: "Christopher D.", quote: "RCC's tuckpointing work restored our brick home beautifully.", service: "Tuckpointing & Restoration" }, { name: "Jennifer E.", quote: "Stamped concrete patio is the pride of our backyard.", service: "Stamped Concrete Patio" }] },
  "Lincolnshire": { facts: ["Lincolnshire (ZIP 60069) is a corporate and residential community of ~7,100 along the Des Plaines River, home to Marriott Theatre and major office campuses generating commercial concrete demand", "The village's riverfront location along Riverwoods Road creates flood-prone conditions — foundation waterproofing, sump system concrete work, and basement wall stabilization are frequent service needs", "Lincolnshire's 1960s–80s residential core along Half Day Road features brick colonial and ranch-style homes where original mortar joints, steel lintels, and concrete driveways have reached replacement age", "The corporate campus corridor along Milwaukee Avenue and Aptakisic Road requires commercial concrete maintenance including parking lot repairs, ADA ramp compliance, and loading dock resurfacing"], testimonials: [{ name: "Ronald C.", quote: "RCC's brick repair looks like original work. Excellent.", service: "Brick Repair" }, { name: "Carol T.", quote: "Foundation crack repair has solved our moisture problem.", service: "Foundation Waterproofing" }] },
  "Lindenhurst": { facts: ["Lindenhurst (ZIP 60046) is a growing Lake County community of ~14,300 between Lake Villa and Gurnee, with 1990s–2010s subdivisions along Sand Lake Road and Grand Avenue", "The village's newer housing stock features builder-grade concrete and masonry now reaching its first maintenance cycle — hairline driveway cracks, patio scaling, and mortar joint shrinkage appearing at the 15–20 year mark", "Lindenhurst's position in the Des Plaines River watershed creates clay-heavy soil conditions that retain water and shift seasonally, putting stress on concrete slabs and foundation walls throughout the village", "The Linden Crossing and Cambridge Place subdivisions feature decorative stone-veneer accents and brick facades that require color-matched materials for repair — slight shade mismatches are highly visible on these newer homes"], testimonials: [{ name: "Kevin M.", quote: "RCC's concrete patio installation is professional and durable.", service: "Concrete Patio Installation" }, { name: "Michelle A.", quote: "Brick work looks beautifully executed.", service: "Brick Installation" }] },
  "Long Grove": { facts: ["Long Grove (ZIP 60047) is a historic Lake County village of ~7,800 known for its covered bridge, chocolate shops, and strict architectural preservation standards on Robert Parker Coffin Road", "The village's historic downtown requires all masonry work to complement the community's 1840s–1920s architectural character — brick colors, mortar profiles, and stone types must harmonize with the historic streetscape", "Long Grove's heavily wooded, rolling terrain on large residential lots means homes often feature fieldstone retaining walls, brick garden walls, and extensive concrete hardscape that requires periodic repair", "Many Long Grove properties have private well and septic systems — concrete work must be planned around utility locations, and heavy equipment access is limited by narrow gravel roads and mature tree canopies"], testimonials: [{ name: "Donald L.", quote: "RCC's historic restoration work honors our home's character.", service: "Historic Restoration" }, { name: "Frances H.", quote: "Chimney rebuild was done with great skill.", service: "Chimney Rebuilding" }] },
  "Mettawa": { facts: ["Mettawa (ZIP 60048) is one of Illinois' smallest villages at ~600 residents, with expansive estate properties on 5+ acre lots featuring custom masonry entries, stone-walled paddocks, and concrete equestrian facilities", "The village's equestrian character means concrete work often includes barn pads, wash stalls, mounting blocks, and stone-clad stable facades — all requiring materials and finishes that withstand horse traffic and washdown", "Mettawa's rolling terrain along St. Mary's Road and Bradley Road creates complex drainage patterns requiring engineered retaining walls, terraced concrete, and precision grading on long estate driveways", "The Des Plaines River border and tributary wetlands create seasonal high water conditions that affect foundation stability on lower-elevation properties throughout the village"], testimonials: [{ name: "Henry F.", quote: "RCC's foundation work is professional and reliable.", service: "Foundation Repair" }, { name: "Violet B.", quote: "Concrete work is solid and well-finished.", service: "Concrete Installation" }] },
  "Mundelein": { facts: ["Mundelein (ZIP 60060) is a diverse Lake County community of ~31,400, home to the University of Saint Mary of the Lake seminary campus with its landmark brick and limestone chapel architecture", "The village's Diamond Lake Road and Route 45 commercial corridors generate steady demand for parking lot concrete, ADA-compliant sidewalks, and commercial storefront masonry maintenance", "Residential neighborhoods like Cambridge and Ridgewood feature 1970s–90s brick homes where original mortar joints are now showing their age — crumbling joints, corroded lintels, and spalling chimney brick are common", "Mundelein's location in the Indian Creek watershed means properties in lower-elevation neighborhoods near Diamond Lake experience periodic flooding that stresses foundations and deteriorates concrete surfaces"], testimonials: [{ name: "Mark P.", quote: "RCC's commercial concrete work is professional and durable.", service: "Commercial Concrete" }, { name: "Stephanie R.", quote: "Home brick repair work looks excellent.", service: "Brick Repair" }] },
  "North Barrington": { facts: ["North Barrington (ZIP 60010) is an exclusive residential village of ~2,900 with large estate properties on 5+ acre lots featuring custom natural stone, limestone columns, and premium brick throughout", "The village's Flint Creek corridor and Miller Road area sit on glacial moraine deposits with clay-heavy soils that create seasonal foundation movement and require specialized concrete sub-base engineering", "North Barrington's architectural standards require all exterior masonry to meet high aesthetic standards — repairs must match existing stone types, brick coursing patterns, and mortar colors precisely", "Estate driveways in North Barrington often exceed 300 feet in length — proper control joint spacing, reinforcement, and sub-base compaction are critical for preventing cracking on these large-scale concrete projects"], testimonials: [{ name: "Lawrence E.", quote: "RCC's custom stonework is absolutely beautiful.", service: "Custom Stone Masonry" }, { name: "Alice M.", quote: "Premium concrete work looks impeccable.", service: "Premium Concrete" }] },
  "North Chicago": { facts: ["North Chicago (ZIP 60064) is a diverse Lake County city of ~30,000 adjacent to Naval Station Great Lakes, with a mix of military housing, residential neighborhoods, and commercial properties", "The city's commercial corridors along Sheridan Road and Martin Luther King Jr. Drive feature aging concrete sidewalks, parking areas, and brick building facades that need rehabilitation to meet current ADA and building codes", "Military base–adjacent housing built in the 1950s–70s features utilitarian brick and concrete construction with original materials now 50–70 years old and past their expected service life", "North Chicago's Lake Michigan proximity brings lake-effect snow and freeze-thaw cycling that is particularly harsh on exposed concrete and masonry — salt damage on driveways and stoops is a major concern"], testimonials: [{ name: "Bernard T.", quote: "RCC's foundation work is solid and professional.", service: "Foundation Repair" }, { name: "Dorothy S.", quote: "Commercial concrete project was well-executed.", service: "Commercial Concrete" }] },
  "Old Mill Creek": { facts: ["Old Mill Creek (ZIP 60083) is a rural Lake County community near Wadsworth, with properties on larger lots featuring country-estate character and agricultural influences", "The community's rural roads and larger parcels mean properties have extended driveways, detached garage slabs, and outbuilding foundations that endure heavy vehicle loads and seasonal ground movement", "Old Mill Creek's position near the Des Plaines River headwaters creates clay-heavy soil conditions that shift seasonally — concrete slabs and foundations move with the soil unless properly engineered with compacted sub-bases", "Many homes feature country-style stone and brick details — fieldstone mailbox pillars, brick garden walls, and stone-faced detached garages that require weather-resistant mortar and proper drainage behind the veneer"], testimonials: [{ name: "George D.", quote: "RCC's tuckpointing work looks professionally done.", service: "Tuckpointing" }, { name: "Helen K.", quote: "Concrete driveway is solid and attractive.", service: "Concrete Driveway" }] },
  "Park City": { facts: ["Park City (ZIP 60085) is a residential community of ~7,800 along the Des Plaines River in eastern Lake County, where river-adjacent properties face periodic flooding and foundation moisture challenges", "The Belvidere Road and Washington Street corridors feature commercial properties with concrete parking lots, sidewalks, and brick-faced storefronts that need ongoing maintenance and repair", "Park City's 1960s–80s residential neighborhoods feature ranch and split-level homes with original brick facades, concrete driveways, and block foundations now showing age-related deterioration", "The Des Plaines River floodplain runs through the community's western edge — properties in this zone require elevated foundation approaches, waterproofing systems, and flood-resistant concrete detailing"], testimonials: [{ name: "William R.", quote: "RCC's brick work looks like original construction.", service: "Brick Installation" }, { name: "Ruth C.", quote: "Foundation repair was done professionally.", service: "Foundation Repair" }] },
  "Port Barrington": { facts: ["Port Barrington (ZIP 60010) is a small community of ~3,400 at the confluence of the Fox River and Flint Creek, where waterway-adjacent properties face exceptional moisture and flooding challenges", "The village's unique river-confluence geography creates some of Lake County's highest flood risk — foundation waterproofing, concrete erosion protection, and retaining wall engineering are essential services", "Many Port Barrington homes were originally built as recreational waterfront cottages in the 1940s–60s, with seasonal-grade foundations and concrete that were never designed for permanent, year-round habitation", "The Fox River's annual spring floods carry sediment and debris that erode concrete seawalls, boat launch pads, and riverside retaining walls — these structures require marine-grade concrete and reinforcement"], testimonials: [{ name: "Ronald K.", quote: "RCC's chimney repair work is excellent quality.", service: "Chimney Repair" }, { name: "Carol A.", quote: "Concrete work is solid and well-finished.", service: "Concrete Installation" }] },
  "Riverwoods": { facts: ["Riverwoods (ZIP 60015) is an upscale residential village of ~3,600 along the Des Plaines River and Skokie River, with heavily wooded estate lots featuring premium masonry throughout", "The village's dual-river geography creates complex drainage patterns and periodic flooding — foundation waterproofing, French drain installation, and concrete slab protection are critical for low-lying properties", "Riverwoods' architectural character emphasizes natural materials — many homes feature Pennsylvania fieldstone, Indiana limestone, and hand-selected face brick that require expert matching for any repair work", "The village's mature forest canopy creates persistent shade and moisture conditions that promote moss, lichen, and algae growth on masonry surfaces, requiring professional cleaning and sealant application"], testimonials: [{ name: "Jonathan B.", quote: "RCC's custom masonry work exceeds expectations.", service: "Custom Masonry" }, { name: "Victoria M.", quote: "Premium concrete work looks impeccable.", service: "Premium Concrete" }] },
  "Round Lake": { facts: ["Round Lake (ZIP 60073) is a growing community of ~18,500 centered around its namesake natural lake, where lakeshore properties face year-round moisture exposure affecting foundations and concrete surfaces", "The village's rapid residential growth in the 2000s produced large subdivisions with builder-grade concrete and masonry now reaching their first major repair cycle at 15–20 years old", "Round Lake's glacial-deposit soils vary dramatically within short distances — some properties sit on sandy outwash while neighbors have dense clay, requiring different concrete sub-base approaches for each", "The Fairfield Road and Cedar Lake Road corridors feature commercial properties with aging concrete parking lots and brick building facades that need rehabilitation to serve the growing community"], testimonials: [{ name: "Charles R.", quote: "RCC's waterproofing has kept our home protected.", service: "Waterproofing & Protection" }, { name: "Beatrice T.", quote: "Concrete foundation base is solid and professional.", service: "Foundation Installation" }] },
  "Round Lake Beach": { facts: ["Round Lake Beach (ZIP 60073) is one of Lake County's larger communities at ~27,900, with extensive 1980s–2000s subdivisions along Rollins Road and Hainesville Road", "The village's concentrated residential development means many homes share similar construction timelines — neighborhoods of 200+ homes simultaneously need driveway replacement, creating demand for efficient concrete crews", "Round Lake Beach's position in the Grant and Squaw Creek watersheds creates clay-heavy soil conditions that cause seasonal soil expansion, resulting in concrete slab movement and foundation wall pressure", "The busy Route 83 and Rollins Road commercial corridors require ADA-compliant sidewalk repairs, parking lot resurfacing, and commercial storefront masonry maintenance to serve the community's retail centers"], testimonials: [{ name: "Steven L.", quote: "RCC's foundation repair work is reliable and professional.", service: "Foundation Repair" }, { name: "Nancy D.", quote: "Concrete driveway looks beautiful and well-constructed.", service: "Concrete Driveway" }] },
  "Round Lake Heights": { facts: ["Round Lake Heights (ZIP 60073) is a compact residential village of ~3,100 surrounded by Round Lake Beach, with homes largely built in the 1970s–80s now requiring comprehensive masonry and concrete rehabilitation", "The village's mid-century homes feature original concrete driveways, stoops, and sidewalks that have endured 40+ years of Illinois freeze-thaw cycles — many show scaling, spalling, and structural cracking", "Round Lake Heights' dense residential layout means construction access is tighter than in rural communities — RCC's crews are experienced in working efficiently in close-quarter residential settings", "The village's clay subsoils and proximity to storm detention areas create moisture-rich conditions that cause efflorescence on brick facades and accelerate mortar joint deterioration"], testimonials: [{ name: "Michael J.", quote: "RCC's brick repair work looks professionally done.", service: "Brick Repair" }, { name: "Donna P.", quote: "Tuckpointing restored our home's beauty.", service: "Tuckpointing" }] },
  "Round Lake Park": { facts: ["Round Lake Park (ZIP 60073) is a residential village of ~6,400 along the Metra North Central Service line, with 1960s–90s homes along Fairfield Road and Lotus Drive", "The village's Metra commuter rail line creates vibration that over decades can crack mortar joints, loosen brick bonds, and stress concrete foundations in trackside properties", "Round Lake Park's Hook Lake and surrounding wetlands create elevated groundwater that causes hydrostatic pressure against basement walls, making foundation waterproofing a high-demand service", "The village's mix of frame and brick homes from different decades requires varied repair approaches — 1960s brick needs different mortar than 1990s brick veneer, and concrete mix designs have evolved significantly"], testimonials: [{ name: "Paul G.", quote: "RCC's concrete patio work is excellent quality.", service: "Concrete Patio" }, { name: "Helen L.", quote: "Brick work looks beautifully installed.", service: "Brick Installation" }] },
  "Third Lake": { facts: ["Third Lake (ZIP 60046) is a small residential community of ~1,200 between Grayslake and Round Lake, named for the glacial lake that defines its geography and creates lakeside moisture challenges", "The village's lakefront properties along Drury Lane and Lake Shore Drive face constant moisture exposure — foundation walls show efflorescence, mortar joints soften, and concrete surfaces scale from salt and humidity", "Third Lake's small-village character means most homes are on private wells and septic systems — concrete pad placement and utility protection require careful coordination during construction", "The glacial lake's influence on local humidity creates a micro-climate where masonry surfaces absorb more moisture than in drier inland locations, accelerating freeze-thaw damage during winter months"], testimonials: [{ name: "Edward P.", quote: "RCC's foundation work is solid and reliable.", service: "Foundation Repair" }, { name: "Ruth S.", quote: "Concrete work is well-finished.", service: "Concrete Installation" }] },
  "Tower Lakes": { facts: ["Tower Lakes (ZIP 60010) is an exclusive residential village near Barrington, centered around Tower Lake with estate homes featuring premium stone, brick, and architectural masonry", "The village's private lake community status means properties feature high-end materials — natural stone facades, custom brick patterns, and limestone details that demand expert repair craftsmanship", "Tower Lakes' rolling, wooded terrain creates challenging construction access — many properties require equipment staging and material delivery planning to navigate narrow private roads and steep grades", "The community's architectural review process requires all exterior masonry work to maintain the village's established aesthetic — material samples must be approved before repairs begin on visible facades"], testimonials: [{ name: "Gregory R.", quote: "RCC's custom stonework is absolutely stunning.", service: "Custom Stone Masonry" }, { name: "Jennifer L.", quote: "Premium concrete work looks impeccable.", service: "Premium Concrete" }] },
  "Vernon Hills": { facts: ["Vernon Hills (ZIP 60061) is a major Lake County suburb of ~25,500, home to Hawthorn Mall and the Westfield shopping center, generating significant commercial concrete and masonry demand", "The village's 1970s–90s residential core along Lakeview Parkway and Deerpath Drive features brick-clad colonials and ranch homes where mortar joints and steel lintels have reached their maintenance lifecycle", "Vernon Hills' commercial districts along Milwaukee Avenue and Route 60 require ongoing concrete sidewalk repairs, parking lot maintenance, and ADA accessibility improvements for retail and office properties", "The village's Indian Creek and Squaw Creek tributaries create localized drainage challenges — properties in lower-elevation neighborhoods experience foundation moisture that requires professional waterproofing solutions"], testimonials: [{ name: "Kevin P.", quote: "RCC's tuckpointing work restored our brick home perfectly.", service: "Tuckpointing & Restoration" }, { name: "Michelle G.", quote: "Concrete driveway is solid and well-finished.", service: "Concrete Driveway" }] },
  "Volo": { facts: ["Volo (ZIP 60073) is a Lake County community of ~4,300 near Volo Bog State Natural Area — Illinois' only quaking bog, whose unique wetland geology affects local soil conditions and drainage", "The Volo Auto Museum area and Route 12 corridor feature commercial properties with concrete parking lots and masonry buildings that endure high traffic volumes and seasonal weather extremes", "Volo's position between Round Lake and Fox Lake means properties sit on variable glacial deposits — some areas have sandy soils while others have dense clay, each requiring different concrete engineering approaches", "Many Volo homes were built in the 1990s–2000s boom with mixed quality materials — builder-grade thin-brick veneer, standard concrete mixes, and minimal reinforcement are now showing premature deterioration"], testimonials: [{ name: "Richard T.", quote: "RCC's brick repair work is professional quality.", service: "Brick Repair" }, { name: "Carol M.", quote: "Foundation repair solved our moisture issue.", service: "Foundation Waterproofing" }] },
  "Wadsworth": { facts: ["Wadsworth (ZIP 60083) is a Lake County community of ~3,300 near the Wisconsin border along Route 41, with a mix of rural properties and newer residential developments", "The village's proximity to the Des Plaines River wetlands creates clay-heavy, poorly draining soils that trap moisture against foundations and cause concrete slab heaving during seasonal freeze-thaw cycles", "Wadsworth's northern Lake County position means it experiences some of the area's deepest frost penetration — concrete footings must reach full 42-inch depth and driveways need properly spaced control joints", "Agricultural properties along Wadsworth Road and Delany Road have heavy-duty concrete needs including equipment pads, barn foundations, and access aprons designed for grain truck and tractor loads"], testimonials: [{ name: "Lawrence C.", quote: "RCC's chimney repair work is excellent.", service: "Chimney Repair" }, { name: "Dorothy A.", quote: "Concrete pad is solid and well-constructed.", service: "Concrete Installation" }] },
  "Waukegan": { facts: ["Waukegan (ZIP 60085/60087) is Lake County's largest city at ~88,800 residents, with a diverse mix of historic downtown brick buildings, industrial properties, and residential neighborhoods", "The Genesee Street historic district and downtown Waukegan feature 1890s–1930s commercial brick architecture with decorative terra cotta, limestone trim, and ornamental cornices requiring specialized preservation", "Waukegan's lakefront position along Lake Michigan brings intense lake-effect weather — higher snowfall, stronger winds, and elevated humidity that accelerate masonry deterioration and concrete surface scaling", "The city's mix of residential, commercial, and industrial properties creates diverse concrete demand — from residential driveways and patios to warehouse slabs, loading docks, and municipal sidewalk replacements"], testimonials: [{ name: "Bernard R.", quote: "RCC's commercial concrete work is professional and durable.", service: "Commercial Concrete" }, { name: "Alice B.", quote: "Home tuckpointing work was beautifully done.", service: "Tuckpointing" }] },
  "Winthrop Harbor": { facts: ["Winthrop Harbor (ZIP 60096) is Lake County's northernmost community (~6,700 residents) at the Wisconsin border, home to North Point Marina — Illinois' largest marina on Lake Michigan", "The village's Lake Michigan shoreline exposure creates the most aggressive masonry weathering conditions in the service area — wind-driven spray, fog, and salt air erode mortar joints and spall brick at accelerated rates", "Winthrop Harbor's lakefront properties along Sheridan Road and 7th Street face persistent moisture from lake-effect precipitation, requiring comprehensive waterproofing and sealed masonry surfaces", "The village's proximity to Illinois Beach State Park means sandy coastal soils that provide good drainage but poor load-bearing capacity — all concrete flatwork requires engineered sub-base preparation"], testimonials: [{ name: "George H.", quote: "RCC's waterproofing has protected our lakefront home.", service: "Waterproofing & Protection" }, { name: "Margaret F.", quote: "Concrete work is solid and durable.", service: "Concrete Installation" }] },
  "Zion": { facts: ["Zion (ZIP 60099) is a Lake County city of ~24,400 founded in 1901 by John Alexander Dowie with a distinctive city plan featuring streets named after biblical locations like Shiloh Boulevard and Galilee Avenue", "The city's original 1900s–1920s brick homes along Shiloh Boulevard and Elim Avenue feature distinctive Arts & Crafts and Prairie-style masonry requiring period-appropriate restoration techniques", "Zion's Lake Michigan proximity brings lake-effect weather that deposits extra moisture and snow on masonry and concrete surfaces — homes here experience 10–15% more freeze-thaw cycles than communities 10 miles inland", "The former Zion Nuclear Power Station site's remediation has spurred new commercial and residential development, creating fresh demand for modern concrete flatwork and contemporary masonry construction"], testimonials: [{ name: "Samuel M.", quote: "RCC's foundation repair work is reliable and professional.", service: "Foundation Repair" }, { name: "Deborah L.", quote: "Brick restoration work looks excellent quality.", service: "Brick Restoration" }] },
  "Green Oaks": { facts: ["Green Oaks (ZIP 60048) is a residential village of ~4,000 between Libertyville and North Chicago, with homes on larger wooded lots featuring mature oak and hickory canopy", "The village's tree-lined streets along Green Oaks Road and O'Plaine Road create persistent shade conditions that trap moisture against masonry surfaces, promoting biological growth and accelerating mortar erosion", "Green Oaks' position along the Des Plaines River tributary system creates clay-heavy soils that shift seasonally, causing concrete slab movement, foundation wall pressure, and stoop separation from main structures", "The community's emphasis on natural landscaping and tree preservation means concrete and masonry work must be planned around root zones — tree protection plans and root barriers are standard practice for RCC projects here"] , testimonials: [{ name: "Chester D.", quote: "RCC's concrete driveway is solid and well-finished.", service: "Concrete Driveway" }, { name: "Joyce B.", quote: "Brick repair work looks professionally done.", service: "Brick Repair" }] },
  "Northfield": { facts: ["Northfield (ZIP 60093) is home to RCC Masonry & Concrete's North Shore office at 2450 Waukegan Rd, serving communities within a 10-mile radius", "The village's 1920s–1950s brick homes along Happ Road and in the Middlefork neighborhood feature clay brick and original lime-based mortar that demand color-matched tuckpointing rather than modern cement patches", "Northfield sits along the Middle Fork of the North Branch of the Chicago River — the surrounding floodplain soils hold moisture against foundations, making waterproofing and crack injection common needs", "The Willow Road and Waukegan Road commercial corridors carry heavy daily traffic, creating steady demand for durable commercial flatwork, aprons, and bollard-protected storefronts"], testimonials: [{ name: "Daniel W.", quote: "Great to have RCC right here in Northfield. Their tuckpointing on our 1940s brick colonial was flawless.", service: "Tuckpointing" }, { name: "Karen L.", quote: "RCC replaced our settled front stoop and walkway. Beautiful, level work.", service: "Concrete Steps & Walkways" }] },
  "Northbrook": { facts: ["Northbrook (ZIP 60062) is a village of ~35,000 that grew from the brickmaking town of Shermerville — local clay yards supplied brick that rebuilt Chicago after the 1871 fire", "The village's 1950s–70s brick ranches and split-levels east of Waukegan Road have mortar joints at the end of their service life, making full repointing one of the most common projects RCC performs here", "The West Fork of the North Branch runs through Northbrook — homes near the Village Green and Meadowhill Park face high water tables that drive basement seepage and foundation efflorescence", "Northbrook Court and the Dundee/Skokie Boulevard commercial corridors create ongoing demand for commercial concrete, curb and sidewalk replacement, and loading dock work"], testimonials: [{ name: "Steven R.", quote: "RCC repointed the entire front of our Northbrook ranch. The mortar match is perfect — you can't tell where they worked.", service: "Tuckpointing & Restoration" }, { name: "Amy G.", quote: "Our new stamped patio has completely changed how we use the backyard.", service: "Stamped Concrete Patio" }] },
  "Glenview": { facts: ["Glenview (ZIP 60025/60026) is a village of ~48,000 whose redeveloped Glen Town Center sits on the former Naval Air Station Glenview, mixing new construction with 1940s–60s brick neighborhoods", "Homes in the Swainwood and Glenayre historic areas feature 1920s–30s face brick and limestone details that require preservation-grade repointing and lintel replacement", "Clay-heavy soils near the Chicago River's West Fork and Techny Basin drainage cause seasonal foundation movement — epoxy crack injection and wall stabilization are frequent requests", "Glenview's large downtown and Milwaukee Avenue commercial corridors need commercial-grade flatwork, dumpster pads, and ADA-compliant sidewalk and ramp work"], testimonials: [{ name: "Paul H.", quote: "RCC replaced rusted lintels above five windows and rebuilt the brick perfectly. No more step cracks.", service: "Lintel Repair" }, { name: "Susan D.", quote: "The crew poured our new driveway in one day and the finish is immaculate.", service: "Driveway Replacement" }] },
  "Winnetka": { facts: ["Winnetka (ZIP 60093) is one of the North Shore's most architecturally significant villages, with landmark 1890s–1930s homes by architects like David Adler and Howard Van Doren Shaw", "Winnetka's design review expectations mean masonry repairs on older homes must match original brick, stone, and mortar in color, texture, and joint profile — RCC hand-matches mortar on every historic job", "Lakefront and ravine-edge properties along Sheridan Road face intense freeze-thaw and moisture exposure that erode mortar joints, spall brick, and undermine bluff-side foundations", "The village's brick-paved streets and estate-scale hardscapes create demand for skilled brick paving repair, limestone restoration, and custom stone masonry"], testimonials: [{ name: "Elizabeth C.", quote: "RCC restored the limestone entry of our 1920s home with museum-quality care.", service: "Stone Masonry & Restoration" }, { name: "James F.", quote: "Our chimney was leaning after decades of weather. RCC rebuilt it to match the original brickwork exactly.", service: "Chimney Rebuild" }] },
  "Wilmette": { facts: ["Wilmette (ZIP 60091) is a lakefront village of ~28,000 known for the Baháʼí House of Worship — one of the great concrete structures of the 20th century", "The village's 1900s–1930s brick and stucco homes in the CTA-adjacent east side feature soft historic brick that demands lime-rich mortar for repointing — hard modern mortar would spall it within a few winters", "Lake Michigan exposure east of Green Bay Road accelerates masonry weathering — wind-driven rain and freeze-thaw cycles hit chimneys, parapets, and front stoops hardest", "Wilmette's mature tree canopy keeps many foundations shaded and damp, driving demand for waterproofing, efflorescence treatment, and drainage-conscious flatwork"], testimonials: [{ name: "Margaret O.", quote: "RCC repointed our 1915 brick foursquare with proper lime mortar. They clearly know historic masonry.", service: "Historic Tuckpointing" }, { name: "Brian T.", quote: "New garage slab and apron — poured level, cured right, zero cracks.", service: "Concrete Flatwork" }] },
  "Kenilworth": { facts: ["Kenilworth (ZIP 60043) is the North Shore's smallest and one of its most exclusive villages, planned in 1889 by Joseph Sears with landmark homes by George W. Maher and Daniel Burnham", "Nearly every Kenilworth home predates 1940 — masonry repair here is restoration work, requiring hand-matched brick, custom mortar blends, and period-correct joint tooling", "Lakefront exposure along Sheridan Road drives aggressive freeze-thaw weathering on chimneys, garden walls, and limestone entries", "The village's estate properties feature extensive brick garden walls, piers, and hardscapes that need periodic rebuilding after a century of frost heave"], testimonials: [{ name: "William S.", quote: "RCC rebuilt our century-old brick garden wall and reused the original brick. Exceptional craftsmanship.", service: "Brick Restoration" }, { name: "Catherine M.", quote: "They restored our limestone front steps beautifully and on schedule.", service: "Stair Restoration" }] },
  "Glencoe": { facts: ["Glencoe (ZIP 60022) is a lakefront village of ~8,800 home to the Chicago Botanic Garden and a nationally significant stock of Frank Lloyd Wright and Howard Van Doren Shaw homes", "Glencoe's ravine and bluff topography puts many foundations on sloped, erodible soils — retaining walls, underpinning, and drainage-integrated masonry are specialties RCC brings here", "The village's 1900s–1930s brick and stucco homes require preservation-minded repointing with mortar matched to the original in strength and color", "Lakefront weather exposure along Longwood Avenue and Sheridan Road accelerates chimney crown cracking and parapet deterioration"], testimonials: [{ name: "Richard B.", quote: "RCC engineered and built a stone retaining wall on our ravine lot that's both structural and beautiful.", service: "Retaining Walls" }, { name: "Nancy K.", quote: "Chimney crown and flashing repair stopped a leak two other companies couldn't find.", service: "Chimney Repair" }] },
  "Evanston": { facts: ["Evanston (ZIP 60201/60202) is the North Shore's largest city at ~78,000, home to Northwestern University and one of the region's richest stocks of 1880s–1920s brick and stone architecture", "Evanston's landmark districts hold hundreds of protected structures — masonry work must meet preservation standards, matching historic brick, limestone, and lime mortar", "The city's lakefront position accelerates weathering on brick three-flats, chimneys, and parapet walls, and Evanston's facade ordinance drives regular tuckpointing and lintel work on multifamily buildings", "Dense urban blocks mean concrete work — sidewalks, gangways, garage slabs, porch foundations — often requires careful staging and city right-of-way coordination that RCC handles routinely"], testimonials: [{ name: "David N.", quote: "RCC tuckpointed our brick three-flat and replaced six rusted lintels. Passed facade inspection with no issues.", service: "Tuckpointing & Lintel Repair" }, { name: "Rachel P.", quote: "Our 1910 limestone steps were crumbling. RCC rebuilt them true to the original.", service: "Stair Restoration" }] },
  "Skokie": { facts: ["Skokie (ZIP 60076/60077) is a village of ~67,000 with one of the North Shore's largest stocks of 1940s–60s brick homes — the classic Chicago-style brick bungalow and Georgian dominate its neighborhoods", "Post-war brick homes throughout Skokie are reaching the age where original mortar joints fail wholesale, making full-elevation repointing and lintel replacement the village's most common masonry needs", "Skokie's flat, clay-rich former marshland (the 'Big Marsh') drains slowly — foundation seepage, sunken sidewalks, and heaved garage slabs are frequent service calls", "The Village Crossing and Old Orchard commercial corridors generate steady commercial concrete demand — from loading areas to storefront bollard installation"], testimonials: [{ name: "Harold G.", quote: "RCC repointed our entire Georgian and matched the 1950s mortar color exactly.", service: "Tuckpointing" }, { name: "Miriam S.", quote: "They replaced our settled front walk and stoop — level, clean, and fast.", service: "Concrete Steps & Walkways" }] },
  "Morton Grove": { facts: ["Morton Grove (ZIP 60053) is a village of ~25,000 along the North Branch of the Chicago River, built out largely in the 1950s–60s brick construction boom", "The village's brick ranches and split-levels are now 60–70 years old — deteriorated mortar joints, rusted steel lintels, and spalled chimney brick are the most common repairs RCC performs here", "Homes near the North Branch and Miami Woods face river-bottom soils that hold moisture, driving basement seepage and foundation crack repair demand", "Morton Grove's industrial corridor along Austin and Lehigh Avenues requires heavy-duty commercial concrete — machine pads, dock aprons, and reinforced slabs"], testimonials: [{ name: "Frank J.", quote: "RCC rebuilt our chimney above the roofline and it looks original to the house.", service: "Chimney Rebuild" }, { name: "Diane W.", quote: "Foundation crack injection was quick, clean, and guaranteed. Dry basement since.", service: "Foundation Repair" }] },
  "Niles": { facts: ["Niles (ZIP 60714) is a village of ~30,000 known for its half-scale Leaning Tower of Pisa replica — fittingly, a masonry landmark", "The village's 1950s–60s brick housing stock shows classic post-war masonry aging: failed mortar joints, cracked window sills, and rusted lintels needing replacement", "Niles' commercial strips along Milwaukee Avenue, Golf Road, and Touhy Avenue create consistent demand for commercial flatwork, curb replacement, and storefront protection bollards", "Flat terrain and aging storm infrastructure mean many Niles driveways and garage slabs suffer from standing water — RCC regrades and repours with proper pitch and drainage"], testimonials: [{ name: "Anthony V.", quote: "New driveway with proper pitch — no more lake in front of the garage every spring.", service: "Driveway Replacement" }, { name: "Grace K.", quote: "Brick and lintel repair above our picture window was seamless.", service: "Lintel Repair" }] },
  "Park Ridge": { facts: ["Park Ridge (ZIP 60068) is a city of ~40,000 whose name comes from the brick-clay ridge it sits on — the Penny brickyard once made it a brick manufacturing center", "The city's Uptown historic core and 1920s–30s brick Tudors and Georgians along the Country Club district require color-matched tuckpointing and restoration-grade brick replacement", "Park Ridge's mature elm- and oak-lined parkways shade foundations and walks, holding moisture that accelerates mortar erosion and concrete surface scaling", "Proximity to O'Hare brings vibration and heavy arterial traffic on Touhy, Northwest Highway, and Devon — commercial aprons and driveways here need thicker, reinforced pours"], testimonials: [{ name: "Thomas B.", quote: "RCC tuckpointed our 1928 brick Tudor and replaced spalled brick with reclaimed matches. Outstanding.", service: "Tuckpointing & Restoration" }, { name: "Laura M.", quote: "Beautiful new front porch and steps — the crew was meticulous.", service: "Porch & Stair Rebuild" }] },
  "Des Plaines": { facts: ["Des Plaines (ZIP 60016/60018) is a city of ~60,000 on the Des Plaines River, with repeated flood history that makes foundation waterproofing and flood-resistant masonry a core need", "Riverside neighborhoods like Big Bend and homes near the Methodist Campground face saturated soils — crack injection, drain tile coordination, and wall reinforcement are common RCC projects", "The city's 1950s–60s brick housing stock needs the full post-war repair cycle: repointing, lintel replacement, and chimney rebuilds", "Des Plaines' O'Hare-adjacent industrial and hotel corridors generate heavy commercial concrete demand — truck aprons, dumpster pads, and high-traffic flatwork"], testimonials: [{ name: "Robert Z.", quote: "After years of seepage, RCC waterproofed our foundation properly. Dry through two spring floods.", service: "Foundation Waterproofing" }, { name: "Helen C.", quote: "Our new concrete patio and walkway are flawless.", service: "Concrete Patio" }] },
  "Mount Prospect": { facts: ["Mount Prospect (ZIP 60056) is a village of ~56,000 whose downtown around the Metra station mixes original 1920s brick storefronts with new mixed-use construction", "The village's post-war brick neighborhoods south of Central Road are in prime repointing years — failing mortar, cracked sills, and rusted lintels are everyday repairs here", "Clay soils and flat drainage cause driveway and sidewalk sections to settle unevenly — RCC removes and repours with compacted, engineered sub-base", "The Kensington Business Center and Rand Road corridors add steady commercial concrete and masonry maintenance demand"], testimonials: [{ name: "Kevin O.", quote: "RCC replaced our cracked, settled driveway — the new pour is dead level and beautifully finished.", service: "Driveway Replacement" }, { name: "Patricia H.", quote: "Tuckpointing on our Georgian was clean, matched, and done on schedule.", service: "Tuckpointing" }] },
  "Prospect Heights": { facts: ["Prospect Heights (ZIP 60070) is a city of ~16,000 known for large half-acre-plus lots and a semi-rural character with many homes on private wells and septic", "Many Prospect Heights homes were custom-built in the 1950s–70s with brick and stone facades now needing repointing, veneer repair, and chimney restoration", "The city's low-lying areas near McDonald and Palatine Creeks hold water — foundation waterproofing and yard-drainage-aware flatwork are frequent projects", "Long private driveways typical of Prospect Heights lots make proper base preparation, control jointing, and drainage pitch critical to a lasting pour"], testimonials: [{ name: "George A.", quote: "RCC repoured our 200-foot driveway with proper joints and pitch. Superb work.", service: "Concrete Driveway" }, { name: "Janet R.", quote: "Stone veneer repair on our ranch looks like it was never damaged.", service: "Stone Masonry" }] },
  "Wheeling": { facts: ["Wheeling (ZIP 60090) is a village of ~39,000 along the Des Plaines River, home to Restaurant Row on Milwaukee Avenue and a large light-industrial base", "The village's 1960s–70s brick townhome and condo communities need association-scale masonry programs — repointing, lintel replacement, and balcony/stair repairs RCC coordinates with property managers", "Des Plaines River proximity brings periodic flooding and saturated soils to eastern neighborhoods, driving foundation waterproofing and crack repair demand", "Wheeling's industrial corridor along Wolf and Hintz Roads requires heavy-duty concrete — reinforced slabs, truck aprons, and bollard installation for building protection"], testimonials: [{ name: "Dennis M.", quote: "RCC handled masonry repairs across our entire townhome association. Organized and professional.", service: "Association Masonry Program" }, { name: "Carol S.", quote: "Our new patio survived its first winter without a single crack.", service: "Concrete Patio" }] },
  "Golf": { facts: ["Golf (ZIP 60029) is one of Illinois' smallest villages at ~500 residents, a quiet enclave surrounded by Glenview and Morton Grove with its own Milwaukee District Metra stop", "Golf's 1920s–40s homes feature original brick and stone facades that call for restoration-quality repointing and careful material matching", "The village's mature canopy and small-lot drainage patterns keep foundations shaded and damp, making waterproofing and mortar erosion repair common needs", "With no commercial district of its own, Golf homeowners rely on nearby contractors — RCC's Northfield office is minutes away for estimates and service"], testimonials: [{ name: "Edward L.", quote: "RCC repointed our 1930s brick home with a perfect mortar match. True craftsmen.", service: "Tuckpointing & Restoration" }, { name: "Barbara N.", quote: "New front steps and walk — elegant, level, and built to last.", service: "Concrete Steps & Walkways" }] }
};

export function slugToCity(slug: string): string {
  const allCities = [...mcHenryCountyCities, ...lakeCountyCities, ...northShoreCities];
  return allCities.find(c => cityToSlug(c) === slug) || slug.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase());
}

export function getCounty(city: string): string {
  if (mcHenryCountyCities.includes(city)) return "McHenry County";
  if (lakeCountyCities.includes(city)) return "Lake County";
  if (northShoreCities.includes(city)) return "the North Shore";
  return "McHenry & Lake County";
}

export function isNorthShoreCity(city: string): boolean {
  return northShoreCities.includes(city);
}
export function getCityData(city: string) {
  return cityData[city] || { facts: [], testimonials: [] };
}

export type PriorityCityCTA = {
  headline: string;
  body: string;
  buttonLabel?: string;
};

export type PriorityCityContent = {
  intro: string[];
  cta: PriorityCityCTA;
};

export const priorityCityContent: Record<string, PriorityCityContent> = {
  "Crystal Lake": {
    intro: [
      "Crystal Lake (ZIPs 60012 and 60014) is McHenry County's largest community, built around a 230-acre glacial lake that defines both the landscape and the building challenges homeowners face. The historic core near the Dole Mansion and the homes lining Crystal Lake Avenue and Walkup Avenue date to the 1890s through the 1920s, with original lime-mortar brick that demands a careful color and chemistry match when we tuckpoint — modern Portland mortar would crack the soft, period brick within a few seasons.",
      "Move out toward Pingree Road, the Three Oaks Recreation Area, and the mature subdivisions off Country Club Road and Woodstock Street, and the story shifts to 1960s–80s brick ranches and split-levels where the original mortar joints, steel lintels, and chimney crowns are all hitting end-of-life at once. Add in Crystal Lake's high water table and the runoff from Kishwaukee Creek, and we routinely see foundation seepage, efflorescence, and stair-step cracking in basements throughout the city — exactly the kind of damage that compounds quickly through a Northern Illinois winter.",
      "For every Crystal Lake project we take on, we calibrate the mortar to the era of the home, engineer the sub-base to handle the local glacial-till soils, and use air-entrained concrete to survive freeze-thaw on every driveway, patio, and stoop we pour.",
    ],
    cta: {
      headline: "Protect Your Crystal Lake Home From a Glacial-Lake Climate",
      body: "From historic brick near the Dole Mansion to 1970s ranches off Pingree Road, Crystal Lake homes need masonry and concrete work calibrated to the local water table, glacial-till soils, and freeze-thaw cycles. Schedule a free on-site assessment and we'll walk the property with you.",
      buttonLabel: "Book a Free Crystal Lake Estimate",
    },
  },
  "McHenry": {
    intro: [
      "McHenry (ZIPs 60050 and 60051) sits where the Fox River opens into the Chain O' Lakes — the largest connected chain of natural lakes in Illinois — which makes it one of the most flood-prone communities we serve. Properties along River Road, Riverside Drive, and the Lakeland Park and Edgebrook neighborhoods regularly see seasonal high water, hydrostatic pressure against basement walls, and concrete stoops that pull away from foundations as the soil cycles wet and dry.",
      "Downtown along Green Street, the late-1800s and early-1900s brick storefronts are still using their original soft-fired brick and lime mortar. Repointing those facades with the wrong mix will crack the brick faces within a season, so we hand-match mortar color, sand grain, and lime ratio for every historic job. Out in the 1960s–70s subdivisions, we're more often replacing rusted steel lintels, rebuilding chimney crowns, and re-pouring heaved driveways with proper 4-inch compacted gravel sub-base and air-entrained mix.",
      "Whether you're on the Fox River corridor or up in the newer developments off Bull Valley Road, our McHenry work is engineered around the city's flood-prone geography and the freeze-thaw exposure that comes with it.",
    ],
    cta: {
      headline: "McHenry Built to Survive the Fox River and Chain O' Lakes",
      body: "Flood-prone properties along the Fox River corridor and aging brickwork on Green Street both demand specialized masonry and concrete work. Tell us what's happening at your McHenry home and we'll diagnose the cause — not just the symptom.",
      buttonLabel: "Schedule a Free McHenry Estimate",
    },
  },
  "Algonquin": {
    intro: [
      "Algonquin (ZIP 60102) hugs the Fox River in southern McHenry County, with about 30,800 residents spread across riverfront properties on Main Street, the Towne Center commercial district, and 1990s–2000s subdivisions like Algonquin Lakes, Country Creek, and Forest Trails. Living in the Fox River Valley means silty alluvial soils underneath your slabs, and that's the single biggest reason driveways crack, garage floors heave, and stoops separate from foundations across the village.",
      "The Randall Road corridor — one of the busiest commercial strips in the region — generates a constant stream of parking-lot, ADA sidewalk, and loading-zone work, while the residential subdivisions built 20–30 years ago are now seeing their first full round of driveway, patio, and stamped-concrete replacements. Riverfront homes near Riverfront Park face the additional challenge of bank erosion and elevated groundwater that quietly destabilizes foundations and basement walls.",
      "Every Algonquin pour we do gets a compacted, deep sub-base designed for alluvial soil, plus expansion joints and reinforcement matched to the slab's exposure — because cutting corners on prep in this valley shows up as a crack within two winters.",
    ],
    cta: {
      headline: "Engineered for the Fox River Valley Soils Under Your Slab",
      body: "Algonquin's silty alluvial ground is unforgiving on driveways, patios, and foundations. From Riverfront Park to the newer subdivisions off Randall Road, we design every project around the soil it's sitting on. Get a free, no-pressure assessment.",
      buttonLabel: "Request a Free Algonquin Estimate",
    },
  },
  "Waukegan": {
    intro: [
      "Waukegan (ZIPs 60085 and 60087) is Lake County's largest city — almost 88,800 residents — and the only one we serve directly on Lake Michigan. That lakefront position drives a unique climate: heavier snowfall, harder winds, higher humidity, and more freeze-thaw cycles than inland communities, all of which accelerate mortar erosion, concrete surface scaling, and chimney crown failure. Lake-effect weather is the single biggest factor we plan around on every Waukegan job.",
      "The Genesee Street historic district downtown is a showcase of 1890s–1930s commercial brickwork with terra cotta, limestone trim, and ornamental cornices that require preservation-grade tuckpointing using soft lime mortar and hand-tooled joint profiles. Residential neighborhoods spread out across older worker housing, mid-century ranches, and post-war subdivisions where original concrete stoops, brick chimneys, and block foundations are now well past their service life.",
      "From the lakefront to the industrial corridor and out to municipal sidewalk replacements, our Waukegan crews specify air-entrained, high-PSI mixes and protective sealants designed specifically for properties living with Lake Michigan weather year-round.",
    ],
    cta: {
      headline: "Built for Lake Michigan Weather, Not Generic Conditions",
      body: "Lake-effect snow, wind, and humidity put Waukegan masonry and concrete through more freeze-thaw cycles than anywhere else we serve. We spec materials and joint details for that reality. Call for an on-site Waukegan estimate.",
      buttonLabel: "Get a Free Waukegan Estimate",
    },
  },
  "Gurnee": {
    intro: [
      "Gurnee (ZIP 60031) is a major Lake County hub of roughly 31,300 residents, anchored by Six Flags Great America and the Gurnee Mills commercial corridor. The commercial side of our work here is constant: ADA-compliant sidewalks, parking-lot panel replacements, loading-dock concrete, and storefront facade maintenance along Grand Avenue, Route 21, and Washington Street, where heavy traffic and salt loading accelerate slab deterioration year after year.",
      "On the residential side, neighborhoods like Kings Crossing, Victoria, and Hunt Club were largely built in the 1980s–2000s, and those homes are now hitting the maintenance window where mortar joints, steel lintels, and chimney crowns need attention. Properties on the west side of the village near the Des Plaines River corridor face the extra challenge of elevated groundwater, which shows up as basement moisture, foundation settlement, and slab heaving long before homeowners realize what's happening underneath.",
      "Whether we're patching a parking lot at a Gurnee Mills tenant or tuckpointing a Hunt Club chimney, we engineer the repair to the actual load and exposure — commercial concrete to handle Six Flags-corridor traffic, residential masonry to ride out the river-valley moisture.",
    ],
    cta: {
      headline: "From Gurnee Mills to Hunt Club — Concrete and Masonry That Lasts",
      body: "Commercial pads on the Six Flags / Gurnee Mills corridor and residential repairs near the Des Plaines River both demand serious engineering. Tell us about your Gurnee property and we'll send a real estimator, not a salesperson.",
      buttonLabel: "Book a Free Gurnee Estimate",
    },
  },
  "Evanston": {
    intro: [
      "Evanston (ZIPs 60201 and 60202) is the North Shore's largest city — roughly 78,000 residents — and home to one of the deepest stocks of 1880s–1920s brick and stone architecture in the region. From the landmark districts around Ridge Avenue and the Lakeshore Historic District to the brick three-flats and courtyard buildings near Northwestern University, much of Evanston's masonry was laid with soft-fired brick and lime mortar. Repointing those walls with modern Portland cement mortar would spall the historic brick within a few winters, so we hand-match mortar chemistry, color, and joint profile on every Evanston restoration job.",
      "Evanston's lakefront position accelerates weathering on everything east of Chicago Avenue: wind-driven rain and repeated freeze-thaw cycles hit parapet walls, chimneys, and limestone sills hardest. The city's facade ordinance for multifamily buildings drives a steady cycle of tuckpointing, lintel replacement, and parapet rebuilds on the brick apartment blocks that line Main Street, Dempster, and Central — work we routinely coordinate with condo associations and property managers, including staging and city right-of-way permits on dense urban lots.",
      "On the concrete side, Evanston's tight gangways, shared driveways, and porch foundations call for careful demolition and precise pours, while the city's mature tree canopy means many walks and slabs are heaved by roots and shaded into a persistent damp that scales concrete surfaces. Every Evanston pour we do uses air-entrained mix and engineered sub-base to survive the lakefront freeze-thaw exposure.",
    ],
    cta: {
      headline: "Preservation-Grade Masonry for Evanston's Historic Housing Stock",
      body: "From landmark-district tuckpointing to facade-ordinance repairs on brick three-flats, Evanston masonry demands the right materials and the right paperwork. Tell us about your building and we'll walk it with you.",
      buttonLabel: "Book a Free Evanston Estimate",
    },
  },
  "Winnetka": {
    intro: [
      "Winnetka (ZIP 60093) holds one of the most architecturally significant housing stocks on the North Shore — landmark 1890s–1930s homes by David Adler, Howard Van Doren Shaw, and their contemporaries line the streets between Green Bay Road and the lake. Masonry work on these homes is restoration, not repair: brick, limestone, and mortar must match the original in color, texture, strength, and joint tooling, and Winnetka's design review expectations leave no room for visible patchwork. We hand-blend lime-rich mortars and source reclaimed brick to disappear into the original work.",
      "Winnetka's geography adds its own demands. Lakefront and ravine-edge properties along Sheridan Road face intense freeze-thaw and moisture exposure that erodes mortar joints, spalls brick faces, and undermines bluff-side foundations — retaining walls, drainage-integrated masonry, and foundation stabilization are regular projects here. The village's brick-paved streets and estate-scale hardscapes also create steady demand for skilled brick paving repair, limestone entry restoration, and custom stone masonry.",
      "Whether we're rebuilding a leaning chimney to match its 1920s original or pouring a new drive court with proper pitch and air-entrained mix, every Winnetka project is engineered for the lakefront climate and finished to the standard the village's architecture deserves.",
    ],
    cta: {
      headline: "Restoration Craftsmanship Worthy of Winnetka's Landmark Homes",
      body: "From Sheridan Road ravine lots to the village's landmark 1920s residences, Winnetka masonry demands museum-quality matching and lakefront-grade engineering. Schedule a free on-site assessment with a real craftsman.",
      buttonLabel: "Request a Free Winnetka Estimate",
    },
  },
  "Northbrook": {
    intro: [
      "Northbrook (ZIP 60062) has brick in its DNA — the village grew from the brickmaking town of Shermerville, whose clay yards supplied the brick that rebuilt Chicago after the 1871 fire. Today its roughly 35,000 residents live largely in 1950s–70s brick ranches and split-levels east of Waukegan Road, and those homes are hitting the point where original mortar joints, steel lintels, and chimney crowns all reach end-of-life together. Full-elevation repointing with a precise color match is the single most common project we perform in Northbrook.",
      "The West Fork of the North Branch of the Chicago River runs straight through the village, and homes near the Village Green, Meadowhill Park, and the lower-lying blocks nearby deal with high water tables that drive basement seepage, foundation efflorescence, and slab movement. We pair crack injection and waterproofing with drainage-conscious flatwork so the fix addresses the water, not just the symptom.",
      "On the commercial side, Northbrook Court and the Dundee Road and Skokie Boulevard corridors generate constant demand for curb and sidewalk replacement, dumpster pads, loading-dock concrete, and storefront bollards — all specified with high-PSI, air-entrained mixes built for salt loading and heavy traffic.",
    ],
    cta: {
      headline: "Brick-Town Expertise for Northbrook's Post-War Housing Stock",
      body: "Northbrook's 1950s–70s brick homes are due for repointing, lintel, and chimney work all at once — and homes near the West Fork need water managed, not ignored. Get a free on-site assessment and an honest scope.",
      buttonLabel: "Book a Free Northbrook Estimate",
    },
  },
  "Glenview": {
    intro: [
      "Glenview (ZIPs 60025 and 60026) is a village of about 48,000 that spans two very different building eras: the redeveloped Glen Town Center on the former Naval Air Station Glenview, with its newer construction, and the 1920s–60s brick neighborhoods that surround it. In the Swainwood and Glenayre historic areas, 1920s–30s face brick and limestone details call for preservation-grade repointing, lintel replacement, and mortar matched to the original lime chemistry — not modern cement patches that stand out and damage soft brick.",
      "Glenview's soils do real work against foundations. Clay-heavy ground near the West Fork of the Chicago River and the Techny Basin drainage system shifts seasonally, producing stair-step foundation cracks, settled stoops, and heaved garage slabs across the village. Epoxy crack injection, wall stabilization, and re-pours over properly compacted sub-base are among our most frequent Glenview requests, and we engineer each one to the soil it sits on.",
      "Commercially, downtown Glenview and the Milwaukee Avenue and Willow Road corridors keep our crews busy with ADA-compliant sidewalks and ramps, commercial flatwork, dumpster pads, and parking-panel replacement — concrete specified for heavy daily traffic and Northern Illinois salt exposure.",
    ],
    cta: {
      headline: "Engineered for Glenview's Clay Soils and Historic Brick Alike",
      body: "From Swainwood's 1920s face brick to foundation movement near the Techny Basin, Glenview projects need era-correct masonry and soil-aware concrete. Tell us what's happening at your property and we'll diagnose the cause.",
      buttonLabel: "Get a Free Glenview Estimate",
    },
  },
  "Wilmette": {
    intro: [
      "Wilmette (ZIP 60091) is a lakefront village of about 28,000, best known for the Baháʼí House of Worship — one of the great concrete structures of the 20th century and a fitting landmark for a town where masonry and concrete craftsmanship matter. The village's east side, in the walkable blocks near the CTA and Metra lines, is filled with 1900s–1930s brick and stucco homes built with soft historic brick. Repointing those walls with hard modern Portland mortar would spall the brick faces within a few winters, so we blend lime-rich mortars matched to the original chemistry on every east-Wilmette restoration.",
      "Everything east of Green Bay Road lives with direct Lake Michigan exposure — wind-driven rain and relentless freeze-thaw cycles hit chimneys, parapets, and front stoops hardest, eroding mortar joints and cracking crowns faster than inland homes ever see. West of the tracks, Wilmette's famously mature tree canopy keeps foundations shaded and damp for much of the year, which is why waterproofing, efflorescence treatment, and drainage-conscious flatwork are among our most requested Wilmette services.",
      "From repointing a 1915 foursquare with proper lime mortar to pouring a garage slab and apron pitched to move water away from the foundation, every Wilmette project we take on is detailed for the village's lakefront weather and finished to the standard its historic streets deserve.",
    ],
    cta: {
      headline: "Historic-Grade Masonry for Wilmette's Lakefront Homes",
      body: "Soft 1900s–1930s brick east of Green Bay Road, lake-driven freeze-thaw on chimneys and stoops, and damp shaded foundations under the tree canopy — Wilmette homes need era-correct materials and water-smart engineering. Schedule a free on-site assessment.",
      buttonLabel: "Book a Free Wilmette Estimate",
    },
  },
  "Skokie": {
    intro: [
      "Skokie (ZIPs 60076 and 60077) is a village of roughly 67,000 with one of the North Shore's largest stocks of 1940s–60s brick homes — block after block of classic Chicago-style brick bungalows and Georgians. Those post-war homes are now reaching the age where original mortar joints fail wholesale, which makes full-elevation repointing, rusted steel lintel replacement, and chimney crown rebuilds the most common masonry work we perform anywhere in the village. We match the mid-century mortar color and joint profile so the repair blends into the original elevation instead of striping it.",
      "Skokie's other defining challenge is under the ground: the village sits on the flat, clay-rich former marshland once called the 'Big Marsh,' and that soil drains slowly and moves seasonally. The result is a steady stream of foundation seepage calls, sunken sidewalks, settled front walks and stoops, and heaved garage slabs. We pair epoxy crack injection and waterproofing with re-pours over properly compacted sub-base, so the fix addresses the slow-draining soil instead of just the surface symptom.",
      "On the commercial side, the Village Crossing and Old Orchard corridors keep our crews busy with loading-area concrete, parking-panel replacement, ADA-compliant sidewalks, and storefront bollard installation — all specified with high-PSI, air-entrained mixes built for heavy traffic and winter salt loading.",
    ],
    cta: {
      headline: "Post-War Brick Expertise for Skokie's Bungalows and Georgians",
      body: "Whole elevations of 1940s–60s mortar reaching end-of-life, slow-draining Big Marsh clay under every slab, and busy commercial corridors — Skokie work demands the right diagnosis first. Tell us what's happening at your property and we'll walk it with you.",
      buttonLabel: "Get a Free Skokie Estimate",
    },
  },
};

export function getPriorityCityContent(city: string): PriorityCityContent | undefined {
  return priorityCityContent[city];
}

// City-specific blurbs for communities with significant pre-war housing stock,
// historic districts, or design review processes. Rendered as a callout that
// links to the Historic Masonry Restoration service page.
export const historicRestorationCityBlurbs: Record<string, string> = {
  "Woodstock": "The Woodstock Historic District around the Square includes over 200 contributing buildings from the 1850s–1920s. Exterior masonry work on these properties goes through the city's historic preservation review, and the soft, pre-1920s brick demands lime-mortar repointing — hard Portland cement mortar would spall the original brick within a few winters. We handle both the approval paperwork and the period-correct craftsmanship.",
  "Long Grove": "Long Grove's covered-bridge downtown enforces some of Lake County's strictest architectural standards, and masonry repairs must harmonize with the village's 1840s–1920s streetscape in brick color, mortar tone, and stone type. We're experienced navigating the village's review process and matching materials to its historic character.",
  "Libertyville": "The 1890s brick storefronts along Libertyville's Milwaukee Avenue corridor pair historic character with an exacting Village Building Department. We prepare the documentation both offices need — mortar specifications, material sourcing, and condition photos — so facade repointing and lintel work don't stall between historic review and permitting.",
  "Lake Forest": "Lake Forest's architectural review board requires exterior masonry repairs to match the building's historical period, material quality, and craftsmanship — from Market Square's 1916 brick and limestone facades to the Sheridan Road estates. We document existing conditions and specify preservation-grade lime mortars to those standards.",
  "Lake Bluff": "Lake Bluff's early-1900s downtown along Scranton Avenue and its bluff-top homes call for historically compatible repair materials that also stand up to Lake Michigan weather. We repoint with lime-rich mortars matched to the original work and stabilize older foundations without stripping the village's period character.",
  "Highland Park": "Highland Park's 1910s–1940s brick and limestone homes along Sheridan Road and near Ravinia demand historically accurate restoration — soft lime mortars, matched joint profiles, and gentle cleaning methods. We also stabilize the ravine-edge foundations these older properties often sit on.",
  "Barrington": "Barrington's 1890s–1920s downtown brick along Hough and Main Streets was laid with hand-molded brick and lime-putty mortar. Restoring it correctly means matching that original chemistry — not patching with modern cement mortar that destroys soft historic brick. We hand-match mortar color, sand grain, and joint profile on every historic job.",
  "Riverwoods": "Riverwoods homes showcase Pennsylvania fieldstone, Indiana limestone, and hand-selected face brick that require expert material matching for any repair. We restore this masonry with compatible mortars and sourcing that preserves the original craftsmanship rather than covering it up.",
  "Evanston": "Evanston's landmark districts hold hundreds of protected 1880s–1920s brick and stone structures, from Ridge Avenue mansions to lakefront courtyard buildings. Exterior masonry work on these properties must meet preservation standards — matching historic brick, limestone, and soft lime mortar — and the city's facade ordinance keeps multifamily buildings on a regular repair cycle. We deliver period-correct repointing and handle the documentation and staging dense Evanston lots require.",
  "Winnetka": "Winnetka's landmark 1890s–1930s homes by architects like David Adler and Howard Van Doren Shaw set a high bar: repairs must match original brick, stone, and mortar in color, texture, and joint profile, and the village's design review expects nothing less. We hand-match mortar on every historic Winnetka job and source reclaimed brick so the repair disappears into the original work.",
  "Wilmette": "Wilmette's 1900s–1930s brick and stucco homes east of Green Bay Road were built with soft historic brick that hard modern mortar would spall within a few winters. We repoint with lime-rich mortars matched to the original chemistry and detail chimneys, parapets, and stoops to stand up to the village's direct Lake Michigan exposure.",
  "Kenilworth": "Nearly every Kenilworth home predates 1940 — the village was planned in 1889 with landmark homes by George W. Maher and Daniel Burnham — so masonry repair here is restoration work by definition. We use hand-matched brick, custom lime-mortar blends, and period-correct joint tooling on the village's homes, garden walls, and limestone entries.",
  "Glencoe": "Glencoe's early-1900s housing stock includes nationally significant Frank Lloyd Wright and Howard Van Doren Shaw homes that demand preservation-minded repointing with mortar matched to the original in strength and color. We also stabilize the ravine-edge and bluff foundations many of these older Glencoe properties sit on.",
  "Mettawa": "Mettawa's estate properties feature custom stone entries, stone-walled paddocks, and older outbuildings whose masonry deserves preservation-grade care. We repoint and stabilize this stonework with compatible lime-based mortars and address the seasonal high-water conditions that undermine older foundations here.",
};

export type CityFaq = { question: string; answer: string };

// Builds FAQ content that is unique per city by weaving in that city's own
// facts (ZIPs, neighborhoods, soil, water table, climate). This differentiates
// both the visible on-page FAQ and the FAQPage JSON-LD across all city pages
// instead of repeating an identical template on every URL.
export function buildCityFaqs(city: string, county: string, facts: string[]): CityFaq[] {
  const localConditions = facts.length >= 3
    ? `${facts[1]} ${facts[2]}`
    : facts.length >= 2
      ? facts[1]
      : `${city} sits in Northern Illinois, where heavy clay soils, a high water table, and repeated freeze-thaw cycles put real stress on masonry and concrete.`;

  const nearby = getNearbyCities(city);
  const nearbyText = nearby.length > 0
    ? ` We also serve nearby ${nearby.slice(0, 4).join(", ")}.`
    : "";

  const distinctive = facts.length > 0 ? facts[0] : "";

  return [
    {
      question: `What masonry and concrete services does RCC offer in ${city}, IL?`,
      answer: `In ${city}, RCC Masonry & Concrete provides tuckpointing, chimney repair, brick veneer, stone masonry, foundation repair and waterproofing, plus concrete driveways, patios, stamped concrete, sidewalks, garage floors, pool decks, and commercial flatwork.`,
    },
    {
      question: `What local conditions affect masonry and concrete in ${city}?`,
      answer: `${localConditions} That is why we engineer every ${city} project around the local soil, drainage, and freeze-thaw exposure rather than using a one-size-fits-all approach.`,
    },
    {
      question: `How much does masonry or concrete work cost in ${city}?`,
      answer: `Costs vary by project: tuckpointing typically runs $8–$15/sq ft, chimney repair $500–$10,000, concrete driveways $8–$15/sq ft, and stamped concrete patios $12–$22/sq ft. Call (224) 441-5284 for a free on-site estimate specific to your ${city} property.`,
    },
    {
      question: `Which areas does RCC serve around ${city}, IL?`,
      answer: isNorthShoreCity(city)
        ? `RCC Masonry & Concrete serves ${city} from our Northfield office at ${NORTHFIELD_OFFICE} — just minutes away — with headquarters in Lakemoor, IL covering McHenry and Lake County.${nearbyText} We provide free estimates for any masonry or concrete project in the area.`
        : `RCC Masonry & Concrete is based in Lakemoor, IL and serves ${city} and all of ${county}.${nearbyText} We provide free estimates for any masonry or concrete project in the area.`,
    },
    {
      question: `Why choose RCC for masonry and concrete in ${city}?`,
      answer: `${distinctive ? distinctive + " " : ""}RCC brings 15+ years of Northern Illinois experience, is fully licensed, bonded, and insured, with local knowledge of ${city}'s soil conditions, building codes, and freeze-thaw challenges.`,
    },
  ];
}

export default function CityPage() {
  const params = useParams<{ city: string }>();
  const city = slugToCity(params.city || "");
  const county = getCounty(city);
  const data = getCityData(city);
  const priority = getPriorityCityContent(city);
  const faqs = buildCityFaqs(city, county, data.facts);

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title={`Masonry & Concrete Contractor in ${city}, IL`}
        description={`Masonry & concrete contractor in ${city}, IL. Tuckpointing, driveways, chimney repair & foundation repair. Call (224) 441-5284 for a free estimate.`}
        canonical={`/service-area/${params.city}`}
        localBusiness={{ cityName: city, countyName: county }}
        faqItems={faqs}
      />

      <section className="relative py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Crect x='0' y='0' width='30' height='30'/%3E%3Crect x='30' y='30' width='30' height='30'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 uppercase tracking-wide">
            <MapPin className="h-4 w-4" /> {county}, Illinois
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 font-heading leading-tight">
            Top-Rated Masonry & Concrete Contractor in {city}, IL
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Licensed masonry & concrete contractor serving {city}, {county}{isNorthShoreCity(city) ? " — just minutes from our Northfield office at 2450 Waukegan Rd" : ""}. Expert tuckpointing, chimney repair, foundation stabilization, brick veneer, stone masonry, driveways, patios, stamped concrete, and commercial flatwork.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-8 h-16 shadow-[0_0_40px_-10px_rgba(158,27,34,0.7)]" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-hero-quote">
                Request a Free Quote
                <ArrowRight className="ml-3 h-6 w-6" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-16" asChild>
              <a href="tel:224-441-5284">
                <Phone className="mr-3 h-6 w-6" />
                Call for Free Estimate
              </a>
            </Button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            <div className="flex">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
            </div>
            <p className="text-white font-medium">5-Star Rated by {city} Homeowners</p>
          </div>
        </div>
      </section>

      {priority ? (
        <section className="py-16 bg-slate-100 border-b" data-testid="section-city-intro">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 font-heading text-center" data-testid="text-city-intro-heading">
              About {city}, IL
            </h2>
            <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
              {priority.intro.map((paragraph, i) => (
                <p key={i} data-testid={`text-city-intro-paragraph-${i}`}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      ) : data.facts.length > 0 && (
        <section className="py-16 bg-slate-100 border-b">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 font-heading text-center">
              About {city}, IL
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {data.facts.map((fact, i) => (
                <div key={i} className="flex gap-4 items-start bg-white p-6 rounded-lg border border-slate-200">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-slate-700 leading-relaxed">{fact}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {historicRestorationCityBlurbs[city] && (
        <section className="py-16 bg-white border-b" data-testid="section-historic-restoration">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 font-heading" data-testid="text-historic-restoration-heading">
                Historic Masonry Restoration in {city}
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6" data-testid="text-historic-restoration-blurb">
                {historicRestorationCityBlurbs[city]}
              </p>
              <Link href="/historic-masonry-restoration" className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors" data-testid="link-historic-restoration">
                Learn about our historic masonry restoration & structural preservation services
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-slate-50 border-b">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 font-heading text-center">
            Why {city} Homeowners Choose RCC
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Local to {county}</h3>
              <p className="text-slate-600 text-sm">{isNorthShoreCity(city) ? `Our Northfield office at 2450 Waukegan Rd is minutes from ${city} — we understand the soil conditions, building codes, and weather challenges specific to your neighborhood.` : `Based in Lakemoor, we understand the soil conditions, building codes, and weather challenges specific to ${city}.`}</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Expert Craftsmanship</h3>
              <p className="text-slate-600 text-sm">Thousands of completed masonry and concrete projects across Northern Illinois since 2020.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">
              Our Services in {city}, IL
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Complete masonry and concrete solutions tailored for {city} residential and commercial properties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                  <Link href={service.link}>
                    <span className="text-primary hover:text-primary/80 font-bold text-sm flex items-center gap-1 cursor-pointer shrink-0">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {service.desc.replace(/\{city\}/g, city)}
                </p>
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  {service.short}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <CityLink prefix="/concrete-services" city={city}>
              <div className="group bg-slate-900 text-white rounded-2xl p-8 hover:bg-primary transition-colors cursor-pointer text-center" data-testid="link-city-concrete-services">
                <h3 className="text-2xl font-black mb-3 font-heading">Concrete Services in {city}</h3>
                <p className="text-slate-300 group-hover:text-white/90 mb-4">Driveways, patios, stamped concrete, sidewalks, garage floors & more</p>
                <span className="inline-flex items-center gap-2 text-primary group-hover:text-white font-bold">
                  View All Concrete Services <ArrowRight className="w-5 h-5" />
                </span>
              </div>
            </CityLink>
            <CityLink prefix="/masonry-services" city={city}>
              <div className="group bg-slate-900 text-white rounded-2xl p-8 hover:bg-primary transition-colors cursor-pointer text-center" data-testid="link-city-masonry-services">
                <h3 className="text-2xl font-black mb-3 font-heading">Masonry Services in {city}</h3>
                <p className="text-slate-300 group-hover:text-white/90 mb-4">Tuckpointing, chimney repair, brick veneer, foundation repair & more</p>
                <span className="inline-flex items-center gap-2 text-primary group-hover:text-white font-bold">
                  View All Masonry Services <ArrowRight className="w-5 h-5" />
                </span>
              </div>
            </CityLink>
          </div>
        </div>
      </section>

      {data.testimonials.length > 0 && (
        <section className="py-20 bg-white border-b">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">
              What {city} Homeowners Say
            </h2>
            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
              Real reviews from satisfied customers in {city} who trust RCC Masonry & Concrete.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {data.testimonials.map((testimonial, i) => (
                <div key={i} className="p-8 bg-slate-50 rounded-2xl border border-slate-200 hover:border-primary/30 transition-colors">
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map(j => <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-slate-700 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                  <div className="border-t pt-4">
                    <p className="font-bold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-primary font-medium">{testimonial.service}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-primary text-white" data-testid="section-city-cta">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6 font-heading" data-testid="text-city-cta-headline">
            {priority ? priority.cta.headline : `Ready to Start Your ${city} Project?`}
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto" data-testid="text-city-cta-body">
            {priority ? priority.cta.body : `Get a free, no-obligation estimate for any masonry or concrete work at your ${city} property. We'll inspect the issue and provide an honest assessment.`}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-lg px-8 h-16 shadow-xl" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-city-cta-quote">
                Request a Free Quote
                <ArrowRight className="ml-3 h-6 w-6" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-16" asChild>
              <a href="tel:224-441-5284" data-testid="btn-city-cta-call">
                <Phone className="mr-3 h-6 w-6" />
                {priority?.cta.buttonLabel ?? "(224) 441-5284"}
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b" data-testid="section-city-faq">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">
            Masonry & Concrete FAQs for {city}, IL
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            Common questions about masonry and concrete work for {city} homeowners and businesses.
          </p>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8" data-testid={`faq-city-${i}`}>
                <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-3 font-heading" data-testid={`faq-city-question-${i}`}>
                  {faq.question}
                </h3>
                <p className="text-slate-700 leading-relaxed" data-testid={`faq-city-answer-${i}`}>
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {getNearbyCities(city).length > 0 && (
        <section className="py-16 bg-slate-50 border-b">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-8 font-heading text-center" data-testid="text-nearby-cities">
              Nearby Cities We Serve
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {getNearbyCities(city).map(nearbyCity => (
                <CityLink key={nearbyCity} prefix="/service-area" city={nearbyCity}>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-primary/40 hover:shadow-md transition-all cursor-pointer text-center" data-testid={`link-nearby-${cityToSlug(nearbyCity)}`}>
                    <MapPin className="w-4 h-4 text-primary mx-auto mb-2" />
                    <span className="font-bold text-slate-900 text-sm">{nearbyCity}, IL</span>
                    <span className="block text-xs text-slate-500 mt-1">Masonry & Concrete</span>
                  </div>
                </CityLink>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl font-black text-slate-900 mb-4 font-heading text-center">
            Serving All of {county}
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            We provide masonry and concrete services to every community in McHenry and Lake County.
          </p>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 border-b pb-3 font-heading">McHenry County</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {mcHenryCountyCities.map(c => (
                  <CityLink key={c} prefix="/service-area" city={c}>
                    <span className={`block text-sm py-2 px-3 rounded-lg transition-colors cursor-pointer ${c === city ? "bg-primary text-white font-bold" : "text-slate-700 hover:bg-primary/10 hover:text-primary"}`}>
                      {c}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 border-b pb-3 font-heading">Lake County</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {lakeCountyCities.map(c => (
                  <CityLink key={c} prefix="/service-area" city={c}>
                    <span className={`block text-sm py-2 px-3 rounded-lg transition-colors cursor-pointer ${c === city ? "bg-primary text-white font-bold" : "text-slate-700 hover:bg-primary/10 hover:text-primary"}`}>
                      {c}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 border-b pb-3 font-heading">North Shore</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {northShoreCities.map(c => (
                  <CityLink key={c} prefix="/service-area" city={c}>
                    <span className={`block text-sm py-2 px-3 rounded-lg transition-colors cursor-pointer ${c === city ? "bg-primary text-white font-bold" : "text-slate-700 hover:bg-primary/10 hover:text-primary"}`}>
                      {c}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export const NORTHFIELD_OFFICE = "2450 Waukegan Rd, Northfield, IL 60093";
