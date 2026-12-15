import GeoServicePage from "./GeoServicePage";
import { tuckpointingFaqItems } from "@/data/faqData";

export default function TuckpointingMcHenryCounty() {
  return (
    <GeoServicePage
      title="Tuckpointing in McHenry County, IL"
      description="Local tuckpointing contractor serving McHenry County, IL. Color-matched mortar repair built for our freeze-thaw climate. Free estimates — (224) 441-5284."
      canonical="/tuckpointing-mchenry-county-il"
      serviceName="Tuckpointing"
      serviceDescription="Color-matched tuckpointing and mortar joint repair for residential and commercial brick buildings across McHenry County, Illinois."
      estimatedCost="8-15 per square foot"
      reviewServiceKey="Tuckpointing"
      areaServed={[
        { type: "AdministrativeArea", name: "McHenry County, IL" },
        { type: "City", name: "Crystal Lake, IL" },
        { type: "City", name: "Woodstock, IL" },
        { type: "City", name: "Algonquin, IL" },
        { type: "City", name: "Cary, IL" },
        { type: "City", name: "Huntley, IL" },
        { type: "City", name: "McHenry, IL" },
        { type: "City", name: "Lake in the Hills, IL" },
        { type: "City", name: "Lakemoor, IL" },
        { type: "City", name: "Marengo, IL" },
        { type: "City", name: "Harvard, IL" },
      ]}
      h1={"Tuckpointing in McHenry County, IL"}
      heroBadge="McHenry County, IL"
      heroImage="/images/rcc_tuckpointing_crew.webp"
      heroImageAlt="RCC tuckpointing crew grinding mortar joints on a brick home in McHenry County IL"
      heroIntro="Crumbling mortar is the #1 reason brick homes fail in our climate. RCC Masonry & Concrete delivers color-matched, freeze-thaw-resistant tuckpointing across every McHenry County community — from Crystal Lake and Woodstock to Algonquin, Cary, and Huntley."
      regionName="McHenry County"
      regionShort="McHenry County"
      quickAnswer={{
        serviceName: "Tuckpointing in McHenry County",
        definition: "Tuckpointing is the process of grinding out deteriorated mortar joints between bricks and replacing them with fresh, color- and strength-matched mortar. In McHenry County, IL, our 80+ annual freeze-thaw cycles destroy mortar faster than almost anywhere else in the Midwest — so this work has to be done right the first time.",
        facts: [
          "Color-matched mortar custom-mixed for your brick era (lime-based for pre-1920s, Type N for modern construction).",
          "Typical cost: $8–$15 per sq ft; chimney tuckpointing $800–$2,500.",
          "Well-executed tuckpointing lasts 25–30 years in McHenry County's freeze-thaw climate.",
          "Free on-site estimates on every job.",
          "Covering all of McHenry County: Crystal Lake, Woodstock, Algonquin, Cary, Huntley, McHenry, Lake in the Hills, Lakemoor, Marengo, Harvard, and surrounding communities.",
        ],
      }}
      whyHeading="Why McHenry County brick homes need specialized tuckpointing"
      whyParagraphs={[
        "McHenry County sits in one of the most aggressive freeze-thaw zones in the Midwest. Between November and March, temperatures cross the 32°F line roughly 80 times per winter. Every cycle pulls moisture into your mortar joints, freezes it, and expands it by nearly 9% — physically pulverizing the joint from the inside. By the time you can see crumbling mortar from the ground, the damage is typically several layers deep.",
        "What makes our region especially demanding is the mix of housing eras. A historic 1890s farmhouse in Woodstock has soft, lime-fired brick that requires a lime-rich Type O mortar — anything harder will spall the brick faces within a few winters. A 1990s ranch in Crystal Lake uses modern engineered brick that needs Type N mortar with 5–7% air entrainment. A contractor who pours the same Type S mix on every job (the cheap, hard, off-the-shelf option) will damage half the homes in this county.",
        "Lake-effect humidity off Wonder Lake, Pistakee Lake, and the Fox River system adds another factor: extended drying times. Mortar that's tooled too early in a humid spring will pull moisture out during the next freeze and crack. We schedule McHenry County tuckpointing for the 40°F+ window from April through October and verify joint moisture before tooling — details most franchise contractors skip.",
        "Finally, McHenry County's clay soil settles unevenly under older homes, which creates micro-movement in brick walls. We inspect for active cracking patterns before quoting tuckpointing, because pointing over a structural crack is a waste of money. If we see settlement, we flag it honestly and recommend foundation evaluation first.",
      ]}
      processSteps={[
        { title: "On-site evaluation", desc: "We inspect every wall, identify the brick era and mortar type, check for active structural cracks, and write a fixed-price quote." },
        { title: "Precise grinding", desc: "Diamond-blade grinders with dust extraction remove deteriorated mortar to a uniform depth — without damaging brick faces." },
        { title: "Custom mortar mix", desc: "We mix mortar to match your existing joints in color, strength, and aggregate — Type O, N, or S depending on your wall era." },
        { title: "Tool & cure", desc: "Mortar is packed in two lifts and tooled to your original joint profile (concave, V-joint, etc.), then protected until cured." },
      ]}
      trustHeading="The local McHenry County tuckpointing crew"
      trustParagraph="RCC Masonry & Concrete is based in Lakemoor, IL — right in the heart of McHenry County. We're not a franchise or a national lead-generator. We're a local crew with 15+ years of field experience working on McHenry County brickwork, and every quote we write is honored by the same crew who shows up to do the work."
      citiesServed={["Crystal Lake", "Woodstock", "Algonquin", "Cary", "Huntley", "McHenry", "Lake in the Hills", "Lakemoor", "Marengo", "Harvard", "Spring Grove", "Wonder Lake", "Johnsburg", "Island Lake", "Bull Valley", "Greenwood"]}
      faqItems={tuckpointingFaqItems.slice(0, 5)}
      ctaHeadline="Save your McHenry County brickwork."
      ctaSubhead="Waiting on crumbling mortar leads to spalling brick, water infiltration, and far more expensive structural masonry repair. Get a free on-site evaluation today."
      parentServiceHref="/tuckpointing"
      parentServiceLabel="Full Tuckpointing Service Overview"
    />
  );
}
