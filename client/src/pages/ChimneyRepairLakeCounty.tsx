import GeoServicePage from "./GeoServicePage";
import { chimneyRepairFaqItems } from "@/data/faqData";

export default function ChimneyRepairLakeCounty() {
  return (
    <GeoServicePage
      title="Chimney Repair in Lake County, IL"
      description="Licensed chimney repair contractor serving Lake County, IL. Crowns, caps, flue liners, tuckpointing, and full rebuilds. Free estimates — (224) 441-5284."
      canonical="/chimney-repair-lake-county-il"
      serviceName="Chimney Repair"
      serviceDescription="Chimney repair, rebuilds, crown restoration, flue relining, cap installation, and waterproofing across Lake County, Illinois."
      estimatedCost="200-10000+"
      reviewServiceKey="Chimney Repair"
      areaServed={[
        { type: "AdministrativeArea", name: "Lake County, IL" },
        { type: "City", name: "Gurnee, IL" },
        { type: "City", name: "Libertyville, IL" },
        { type: "City", name: "Mundelein, IL" },
        { type: "City", name: "Wauconda, IL" },
        { type: "City", name: "Grayslake, IL" },
        { type: "City", name: "Buffalo Grove, IL" },
        { type: "City", name: "Lake Zurich, IL" },
        { type: "City", name: "Barrington, IL" },
        { type: "City", name: "Round Lake, IL" },
        { type: "City", name: "Vernon Hills, IL" },
        { type: "City", name: "Lake Forest, IL" },
      ]}
      h1={"Chimney Repair in Lake County, IL"}
      heroBadge="Lake County, IL"
      heroImage="/images/rcc_chimney_cap_roof.webp"
      heroImageAlt="RCC chimney repair crew installing stainless steel chimney cap in Lake County IL"
      heroIntro="Your chimney is the most weather-exposed masonry on your property. RCC delivers crown rebuilds, tuckpointing, flue relining, and stainless steel caps engineered for Lake County's brutal lakeside winters — from Gurnee and Libertyville to Wauconda, Grayslake, and Lake Zurich."
      regionName="Lake County"
      regionShort="Lake County"
      quickAnswer={{
        serviceName: "Chimney Repair in Lake County",
        definition: "Chimney repair covers the restoration of damaged masonry, mortar joints, flue liners, crowns, and caps on residential chimneys. In Lake County, IL — exposed to Lake Michigan moisture and 80+ freeze-thaw cycles per winter — chimneys deteriorate twice as fast as the rest of your masonry and need specialized materials to last.",
        facts: [
          "Full service: inspections, tuckpointing, crown rebuilds, flue relining, stainless steel caps, and complete rebuilds.",
          "Typical cost: cap $200–$600, tuckpointing $1,000–$3,000, crown rebuild $500–$1,500, full rebuild $5,000–$10,000+.",
          "We use 304 stainless steel caps, polymer-modified crown mix, and Type N mortar with air entrainment — never the galvanized/Type S shortcuts.",
          "Annual inspections recommended before heating season (per NFPA guidelines).",
          "Serving all of Lake County: Gurnee, Libertyville, Mundelein, Wauconda, Grayslake, Buffalo Grove, Lake Zurich, Barrington, Round Lake, Vernon Hills, and surrounding towns.",
        ],
      }}
      whyHeading="Why Lake County chimneys fail faster than the rest of your home"
      whyParagraphs={[
        "Lake County sits between Lake Michigan and the Chain O' Lakes, which means your chimney is dealing with two forms of water stress most contractors don't even consider: lake-effect humidity and salt-air corrosion. A chimney that would last 40 years in central Illinois often shows serious mortar failure in 15–20 years here. The damage pattern is predictable — hairline cracks in the crown, then water infiltration, then mortar joint disintegration, then brick spalling — and it accelerates every winter you delay repair.",
        "Material choice is what separates a chimney repair that lasts 25+ years from one that fails in 5. We exclusively install 304 stainless steel chimney caps in Lake County because galvanized steel rusts through within 5–7 years in our salt-air winters. Crowns are poured with polymer-modified, fiber-reinforced concrete — never standard mortar, which is too brittle for the exposed horizontal top surface. For tuckpointing, we use Type N mortar with 6% air entrainment so the joints flex with thermal movement instead of cracking the brick.",
        "Flashing is the other Lake County failure point. Ice dams form at the chimney-roof junction in January and February, then force water upward underneath step flashing. Roofers typically smear roof cement over the seam as a shortcut — and it dries and cracks within 3 years. We install a proper two-piece flashing system: step flashing woven into the shingles, plus counter-flashing set into a reglet cut directly into the mortar joint. That detail alone is the difference between a chimney that leaks and one that doesn't.",
        "Lake County also has unique permitting and HOA requirements, especially in older Libertyville and Lake Forest neighborhoods, plus historic-district concerns in Highland Park. We've worked with every Lake County municipality and know which crown profiles, cap heights, and mortar tones get approved on the first submission. That saves homeowners weeks of back-and-forth with their village inspector.",
      ]}
      processSteps={[
        { title: "Level 1–2 inspection", desc: "We climb the roof, inspect crown, cap, flue tiles, and masonry, document deficiencies with photos, and write a fixed-price scope." },
        { title: "Top-down repair", desc: "We rebuild the crown first, install stainless cap, then tuckpoint joints — water damage always starts at the top, so we fix the top first." },
        { title: "Flashing & waterproofing", desc: "Counter-flashing is set into a fresh reglet cut, sealed with urethane, and topped with a breathable silane-siloxane water repellent." },
        { title: "Flue liner (if needed)", desc: "Where clay tiles are cracked, we install a 316 stainless steel liner sized to your appliance — restoring safe draft and stopping carbon monoxide risk." },
      ]}
      trustHeading="The Lake County chimney crew you can actually reach"
      trustParagraph="RCC Masonry & Concrete is based in Lakemoor, IL and works across Lake County year-round. We answer our own phone, write our own quotes, and run our own crew — no salespeople, no subcontractors, no franchise markup."
      citiesServed={["Gurnee", "Libertyville", "Mundelein", "Wauconda", "Grayslake", "Buffalo Grove", "Lake Zurich", "Barrington", "Round Lake", "Vernon Hills", "Lake Forest", "Highland Park", "Lake Villa", "Antioch", "Fox Lake", "Lindenhurst", "Hawthorn Woods"]}
      faqItems={chimneyRepairFaqItems.slice(0, 5)}
      ctaHeadline="Don't wait for winter to test your chimney."
      ctaSubhead="A small crown crack or missing cap today turns into a multi-thousand-dollar rebuild after one bad freeze-thaw season. Schedule your free Lake County chimney inspection now."
      parentServiceHref="/chimney-repair"
      parentServiceLabel="Full Chimney Repair Service Overview"
    />
  );
}
