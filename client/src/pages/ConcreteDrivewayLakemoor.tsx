import GeoServicePage from "./GeoServicePage";
import { drivewaysPatiosFaqItems } from "@/data/faqData";

export default function ConcreteDrivewayLakemoor() {
  return (
    <GeoServicePage
      title="Concrete Driveway in Lakemoor, IL"
      description="Local concrete driveway contractor in Lakemoor, IL. 4,000+ PSI air-entrained concrete, rebar reinforcement, and CA-6 sub-base built for Illinois winters. Free estimates — (224) 441-5284."
      canonical="/concrete-driveway-lakemoor-il"
      serviceName="Concrete Driveways"
      serviceDescription="New concrete driveway installation, replacement, and apron pours in Lakemoor, IL — engineered for clay-soil heave and freeze-thaw durability."
      estimatedCost="8-15 per square foot"
      reviewServiceKey="Concrete Driveways & Patios"
      areaServed={[
        { type: "City", name: "Lakemoor, IL" },
        { type: "City", name: "Volo, IL" },
        { type: "City", name: "McHenry, IL" },
        { type: "City", name: "Wonder Lake, IL" },
        { type: "City", name: "Johnsburg, IL" },
        { type: "City", name: "Island Lake, IL" },
        { type: "City", name: "Fox Lake, IL" },
      ]}
      h1={"Concrete Driveways in Lakemoor, IL"}
      heroBadge="Lakemoor, IL"
      heroImage="/images/rcc_concrete_driveway.webp"
      heroImageAlt="New concrete driveway installation by RCC Masonry & Concrete in Lakemoor IL"
      heroIntro="We're based right here in Lakemoor. RCC pours and finishes durable, code-compliant concrete driveways across town — built on compacted CA-6 limestone, reinforced with #4 rebar, and finished with air-entrained 4,000 PSI concrete that survives McHenry County winters for decades."
      regionName="Lakemoor"
      regionShort="Lakemoor"
      quickAnswer={{
        serviceName: "Concrete Driveways in Lakemoor",
        definition: "A concrete driveway in Lakemoor, IL is a poured, reinforced slab that handles vehicle weight, road-salt exposure, and our region's clay-soil heave. Done correctly — with the right sub-base, rebar grid, mix design, and joint spacing — it lasts 30–50 years. Done wrong, it cracks and sinks in two winters.",
        facts: [
          "4,000+ PSI air-entrained concrete with 5–7% air content (verified on-site before pour).",
          "5–6\" slab thickness for residential driveways, 6\" minimum for aprons and turn radii.",
          "Compacted 6\" CA-6 crushed limestone sub-base — prevents clay heave under Lakemoor's heavy soils.",
          "Typical cost: $8–$12/sq ft for broom finish, $14–$20/sq ft for stamped or decorative.",
          "Free on-site estimates. We're local to Lakemoor — same crew, same phone number, every time.",
        ],
      }}
      whyHeading="Why Lakemoor driveways need a specialized build"
      whyParagraphs={[
        "Lakemoor sits on heavy CL-CH classification clay soils typical of the Fox River corridor. This soil expands when wet and contracts when dry — and during spring thaw, it can heave upward with enough force to crack a 4-inch slab like a cracker. Driveways poured on minimal gravel or directly on native soil almost always fail within 5–8 winters. The fix is a properly engineered sub-base: at least 6 inches of CA-6 crushed limestone, compacted in lifts to 95% Modified Proctor density with a plate compactor. We won't pour without it.",
        "Concrete mix specification is the other half of the equation. Lakemoor driveways are exposed to lake-effect moisture from Lily Lake and Lakeland Park, plus heavy de-icing salt during winter. We specify 4,000 PSI minimum with 5–7% air entrainment — the microscopic air voids are engineered relief valves that give freezing water room to expand without fracturing the concrete. We verify air content with a pressure meter on-site before the pour begins, and we reject any load that arrives above 5\" slump (which means the driver added water to make it easier to pump — at the cost of your driveway's surface durability).",
        "Reinforcement matters too. Wire mesh shifts during the pour and ends up sitting at the bottom of the slab, where it provides almost no structural value. We install a full #4 rebar grid on 24\" centers, chaired up to the middle third of the slab depth, so it actually controls cracking. Polypropylene macro-fiber mixed at 3 lbs/cubic yard adds secondary reinforcement against plastic shrinkage and freeze-thaw scaling.",
        "Finally, joint placement and drainage. We saw-cut control joints within 6–12 hours of the pour, to ¼ slab depth, spaced no further than 10 feet in either direction. Every driveway is sloped at a minimum ⅛\" per foot away from the garage, eliminating the ponding water that destroys non-air-entrained concrete in two winters. These are the small specs that turn a 10-year driveway into a 40-year driveway.",
      ]}
      processSteps={[
        { title: "Site visit & quote", desc: "We measure, evaluate soil and drainage, ID utilities, and write a fixed-price quote — no high-pressure sales, no markup surprises." },
        { title: "Demo & sub-base", desc: "We remove the old slab, excavate to undisturbed soil, place and compact 6\" of CA-6 crushed limestone in lifts to 95% density." },
        { title: "Forms & rebar", desc: "Forms are set, grade is verified, and a full #4 rebar grid is chaired up to mid-slab depth. We slope the entire drive for proper runoff." },
        { title: "Pour, finish, cure", desc: "Air-entrained 4,000 PSI concrete is placed, broom-finished, control-joints cut within 12 hours, and protected with a high-solids cure compound." },
      ]}
      trustHeading="Your local Lakemoor concrete contractor"
      trustParagraph="RCC Masonry & Concrete is headquartered in Lakemoor, IL — we live and work here. We know which subdivisions sit on heavier clay (Lakeland Park, Highland Shores), which streets the village inspects most strictly, and how to schedule pours around the lake-effect storm patterns that catch out-of-area crews off guard."
      citiesServed={["Lakemoor", "Volo", "McHenry", "Wonder Lake", "Johnsburg", "Island Lake", "Fox Lake", "Pistakee Highlands", "Holiday Hills", "Burton's Bridge", "Spring Grove"]}
      faqItems={drivewaysPatiosFaqItems.slice(0, 5)}
      ctaHeadline="Pour your Lakemoor driveway the right way."
      ctaSubhead="Cheap concrete driveways in our climate fail in 5–8 winters. RCC builds driveways engineered for Lakemoor's clay soil, freeze-thaw cycles, and road-salt exposure."
      parentServiceHref="/driveways-patios"
      parentServiceLabel="Full Driveways & Patios Service Overview"
    />
  );
}
