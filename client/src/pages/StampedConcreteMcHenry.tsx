import GeoServicePage from "./GeoServicePage";
import { stampedConcreteFaqItems } from "@/data/faqData";

export default function StampedConcreteMcHenry() {
  return (
    <GeoServicePage
      title="Stamped Concrete in McHenry, IL"
      description="Decorative stamped concrete patios, walkways, and pool decks in McHenry, IL. Shake-on color hardener, solvent-based sealer, freeze-thaw durable. Free estimates — (224) 441-5284."
      canonical="/stamped-concrete-mchenry-il"
      serviceName="Stamped Concrete"
      serviceDescription="Custom stamped concrete patios, walkways, driveways, and pool decks in McHenry, IL — engineered with shake-on color hardener, dual release agents, and solvent-based sealers for Illinois freeze-thaw durability."
      estimatedCost="14-20 per square foot"
      reviewServiceKey="Stamped Concrete"
      areaServed={[
        { type: "City", name: "McHenry, IL" },
        { type: "City", name: "Lakemoor, IL" },
        { type: "City", name: "Johnsburg, IL" },
        { type: "City", name: "Wonder Lake, IL" },
        { type: "City", name: "Crystal Lake, IL" },
        { type: "City", name: "Woodstock, IL" },
        { type: "City", name: "Spring Grove, IL" },
        { type: "City", name: "Volo, IL" },
        { type: "City", name: "Island Lake, IL" },
        { type: "AdministrativeArea", name: "McHenry County, IL" },
      ]}
      h1={"Stamped Concrete in McHenry, IL"}
      heroBadge="McHenry, IL"
      heroImage="/images/rcc_stamped_patio_sealed.webp"
      heroImageAlt="Stamped concrete patio with sealed finish installed by RCC in McHenry IL"
      heroIntro="Transform your McHenry, IL backyard with stamped concrete that actually survives Illinois winters. We use shake-on color hardeners, dual release agents, and solvent-based sealers that resist the salt scaling, surface delamination, and color fading that destroy cheap stamped jobs in two seasons."
      regionName="McHenry"
      regionShort="McHenry, IL"
      quickAnswer={{
        serviceName: "Stamped Concrete in McHenry",
        definition: "Stamped concrete is a decorative finishing technique where patterns — ashlar slate, cobblestone, flagstone, wood plank, herringbone brick — are pressed into freshly poured concrete. In McHenry, IL it has to be built for our freeze-thaw climate, which means a stronger mix, surface hardener, and a solvent-based sealer most contractors skip.",
        facts: [
          "4,500 PSI mix (not the cheaper 3,500 PSI most contractors use) for stamp definition that lasts decades.",
          "Shake-on color hardener creates an 8,000 PSI surface — resists salt scaling 3–5× better than integral color alone.",
          "Solvent-based acrylic sealer (25–30% solids) with reseal every 2–3 years — water-based sealers peel after one Illinois winter.",
          "Typical cost: $14–$20 per square foot installed, complete with color, stamp, and sealer.",
          "Serving McHenry, IL and the entire McHenry County area — Crystal Lake, Woodstock, Wonder Lake, Johnsburg, Lakemoor, and surrounding communities.",
        ],
      }}
      whyHeading="Why most stamped concrete in McHenry, IL fails within 2 winters"
      whyParagraphs={[
        "Stamped concrete is one of the most misunderstood finishes in our region. When it's done right, a stamped patio in McHenry should look great for 25+ years with light maintenance. When it's done wrong — which is most of the time — homeowners see white sealer flakes, color fading, and surface delamination by the second spring. The difference comes down to three technical decisions almost every contractor gets wrong in our climate.",
        "First, the concrete mix. Stamped surfaces are stamped before the concrete fully sets, so the top ⅛\" of paste has to be strong enough to hold a crisp stamp impression for decades. We spec a 4,500 PSI mix (not 3,500), with 5–6% air entrainment for freeze-thaw resistance, and a water-cement ratio capped at 0.45. Too much water — which most ready-mix drivers add for easier placement — destroys the surface cream and guarantees premature scaling.",
        "Second, surface hardener. We broadcast shake-on color hardener in two coats and float it into the surface, creating an armor layer rated at roughly 8,000 PSI — almost double the strength of the base slab. This is what resists snow-shovel scraping, ice chipping, and de-icing salt. Integral color alone (the cheap method) gives you nothing for surface wear. Pair that with a dual release system — powder release plus a tinted liquid release — and you get clean stamp release, rich antiquing depth, and no stamp tear-out.",
        "Third — and where almost every failure happens — is the sealer. McHenry stamped concrete must be sealed within 28 days of pour with a high-solids solvent-based acrylic sealer (25–30% solids), then resealed every 2–3 years. We never use the cheap water-based sealers most contractors apply, because they break down after one winter and peel off in white sheets. We also apply sealer in two thin coats, not one thick coat, and verify surface moisture is under 5% before application. That single discipline keeps the wet-look sheen intact for 2–3 full Illinois winters between reseal visits.",
      ]}
      processSteps={[
        { title: "Design & sample", desc: "We bring physical stamp samples to your McHenry property, recommend patterns and colors that fit the home, and write a fixed-price quote." },
        { title: "Sub-base & pour", desc: "Compacted CA-6 limestone base, #4 rebar grid, 4,500 PSI air-entrained mix verified on-site for slump and air content." },
        { title: "Color, stamp & detail", desc: "Two coats of shake-on color hardener, dual release application, professional stamping, and hand-detailing of every grout line and seam." },
        { title: "Seal & maintenance plan", desc: "After 28-day cure, two thin coats of solvent-based acrylic sealer. We set you up with a 2–3 year reseal reminder so the surface stays protected." },
      ]}
      trustHeading="The McHenry, IL stamped concrete crew that does it right"
      trustParagraph="RCC Masonry & Concrete is based in nearby Lakemoor and works McHenry every week. We've poured stamped patios, walkways, and pool decks across the Fox Lake corridor and we know exactly which mixes, hardeners, and sealers stand up to our lake-effect winters. Every stamped install includes a 2–3 year reseal reminder service."
      citiesServed={["McHenry", "Lakemoor", "Johnsburg", "Wonder Lake", "Crystal Lake", "Woodstock", "Pistakee Highlands", "Spring Grove", "Volo", "Island Lake", "Holiday Hills", "Bull Valley"]}
      faqItems={stampedConcreteFaqItems.slice(0, 5)}
      ctaHeadline="Upgrade your McHenry patio the right way."
      ctaSubhead="A cheap stamped job will look great for one summer and fail by spring. RCC builds stamped concrete designed to look beautiful for decades — even through Illinois' worst winters."
      parentServiceHref="/stamped-concrete"
      parentServiceLabel="Full Stamped Concrete Service Overview"
    />
  );
}
