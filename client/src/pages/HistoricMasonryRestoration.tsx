import { useState } from "react";
import { Phone, Landmark, ShieldCheck, AlertTriangle, ScrollText, Layers, Building2, Hammer, ChevronDown, CheckCircle2, ArrowRight, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { historicMasonryRestorationFaqItems as faqItems } from "@/data/faqData";
import { historicMasonryRestorationQuickAnswer } from "@/data/quickAnswerData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";

const heroImage = "/images/rcc_historic_brick_restoration.webp";
const restorationImage = "/images/rcc_nicodemus_kansas_restoration.webp";
const tuckpointingImage = "/images/tuckpointing_brick_1.webp";

const processSteps = [
  { name: "Documentation & Condition Assessment", text: "We photograph and document the existing masonry, identify the original mortar type and brick era, map deteriorated joints and shifted stones, and diagnose the moisture or settlement causes behind the damage." },
  { name: "Historic Review & Permit Coordination", text: "For properties in a historic district or under design review, we prepare the material specifications, mortar samples, and scope documentation the commission needs, and coordinate the building permit alongside the historic approval." },
  { name: "Mortar Matching & Material Sourcing", text: "We blend a lime-rich mortar matched to the original in strength, color, sand texture, and joint profile, and source period-compatible or reclaimed brick and stone for any replacements." },
  { name: "Careful Removal & Restoration", text: "Deteriorated joints are raked out by hand or with small grinders sized to the joint — never wide blades that scar historic brick. Stones are reset, brick is replaced sparingly, and joints are repointed and hand-tooled to match the surviving original work." },
  { name: "Structural Stabilization Where Needed", text: "Where a limestone or rubble foundation is settling, we install engineered underpinning in controlled sections to carry the load down to stable soil — preserving the historic wall above instead of replacing it." },
  { name: "Drainage Correction & Protection", text: "We correct the grading, gutter, and drainage problems that caused the deterioration, and apply breathable treatments only where appropriate — historic masonry must be allowed to dry through its joints." },
];

const reviewBoards = [
  {
    icon: Landmark,
    area: "Woodstock Historic District",
    detail: "Over 200 contributing buildings from the 1850s–1920s surround the Woodstock Square. Exterior masonry work on contributing structures goes through the city's historic preservation review — mortar composition, joint profile, and brick replacement sourcing are all part of the approval.",
  },
  {
    icon: Building2,
    area: "Long Grove Historic Downtown",
    detail: "Long Grove's covered-bridge downtown holds some of Lake County's strictest architectural standards. Masonry repairs on Robert Parker Coffin Road and the surrounding historic core must harmonize with the village's 1840s–1920s streetscape in brick color, mortar tone, and stone type.",
  },
  {
    icon: ScrollText,
    area: "Libertyville — Milwaukee Avenue Corridor",
    detail: "The 1890s brick storefronts lining downtown Libertyville combine historic character with an exacting Village Building Department. We prepare the documentation both offices need so facade repointing and lintel work don't stall between historic review and permitting.",
  },
  {
    icon: ShieldCheck,
    area: "Lake Forest & Highland Park Review",
    detail: "Lake Forest's architectural review standards require exterior masonry repairs to match the building's historical period, material quality, and craftsmanship — and Highland Park applies similar scrutiny to its Sheridan Road-era homes. We document existing conditions and specify materials to those standards.",
  },
];

export default function HistoricMasonryRestoration() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Historic Masonry Restoration | McHenry & Lake County"
        description="Historic masonry restoration & structural preservation in Woodstock, Long Grove, Lake Forest & across McHenry & Lake County, IL. Lime mortar repointing, rubble foundation stabilization, historic district permits. Free estimates — (224) 441-5284."
        canonical="/historic-masonry-restoration"
        faqItems={faqItems}
        serviceSchema={{
          name: "Historic Masonry Restoration & Structural Preservation",
          description: "Restoration and structural preservation of pre-war brick and stone buildings: lime-mortar tuckpointing matched to pre-1920s brick, limestone and rubble foundation stabilization, underpinning, and coordination of historic district design review and building permits in McHenry and Lake County, Illinois.",
          url: "/historic-masonry-restoration",
          estimatedCost: "3000-50000+",
          serviceOutput: "Historic brick and stone masonry structurally stabilized and repointed with period-compatible lime mortar; original walls and foundations preserved",
          howToSteps: processSteps,
          howToName: "How Historic Masonry Restoration Works",
          areaServed: [
            { type: "City", name: "Woodstock, IL" },
            { type: "City", name: "Long Grove, IL" },
            { type: "City", name: "Libertyville, IL" },
            { type: "City", name: "Lake Forest, IL" },
            { type: "City", name: "Lake Bluff, IL" },
            { type: "City", name: "Highland Park, IL" },
            { type: "City", name: "Barrington, IL" },
            { type: "City", name: "Riverwoods, IL" },
            { type: "City", name: "Mettawa, IL" },
            { type: "City", name: "Crystal Lake, IL" },
            { type: "AdministrativeArea", name: "McHenry County, IL" },
            { type: "AdministrativeArea", name: "Lake County, IL" },
          ],
        }}
        reviews={getReviewsByService("Tuckpointing")}
      />


      {/* Hero */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10"></div>
          <img loading="eager" fetchPriority="high" src={heroImage} alt="Historic brick building restoration with lime mortar tuckpointing in McHenry County IL" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Landmark className="h-4 w-4" />
              Pre-War & Historic Buildings
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Historic Masonry <span>Restoration</span> & Structural Preservation
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Pre-1920s brick and stone buildings weren't built with modern materials — and they can't be repaired with them. We restore historic masonry with period-compatible lime mortar, stabilize limestone and rubble foundations, and handle the historic district reviews and permits that come with older properties across McHenry and Lake County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 for an Assessment
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...historicMasonryRestorationQuickAnswer} />

      {/* Why old masonry is different */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">Why Pre-1920s Masonry Demands Different Materials</h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              The single most common — and most destructive — mistake made on historic buildings is repointing soft, old brick with hard, modern Portland cement mortar. It looks fine for a season. Then the brick starts destroying itself.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <img loading="lazy" decoding="async" src={tuckpointingImage} alt="Lime mortar tuckpointing on soft pre-1920s brick wall in Northern Illinois" className="w-full h-full object-cover rounded-2xl aspect-[4/3]" />
            <div className="space-y-5 text-slate-700 text-lg leading-relaxed">
              <p>
                Brick fired before roughly 1920 came out of lower-temperature kilns — softer, more porous, and more absorbent than the hard-fired brick made today. Those walls were laid with <strong>lime mortar</strong>: a soft, breathable binder that flexes with seasonal movement and lets moisture inside the wall evaporate out through the joints.
              </p>
              <p>
                Modern Portland cement mortar reverses that relationship. It's harder than the old brick and nearly waterproof. When it's packed into the joints of a pre-war wall, moisture that enters the brick can no longer escape through the mortar — so it exits through the brick face instead. Every Northern Illinois freeze-thaw cycle turns that trapped moisture into ice, and the brick face pops off in flakes and sheets — a failure called <strong>spalling</strong>. The joints survive; the wall dies.
              </p>
              <p>
                That's why the rule of historic masonry is simple: <strong>the mortar must always be softer than the brick.</strong> We repoint pre-1920s masonry with lime-rich Type O, Type K, or true lime putty mortars, matched to the original in strength, color, sand texture, and joint profile.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="bg-primary/10 text-primary w-11 h-11 rounded-lg flex items-center justify-center mb-3"><AlertTriangle className="h-5 w-5" /></div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Hard mortar traps moisture</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Portland cement joints are less permeable than soft historic brick, so water escapes through the brick face instead of the joint — and freeze-thaw destroys the brick.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="bg-primary/10 text-primary w-11 h-11 rounded-lg flex items-center justify-center mb-3"><Layers className="h-5 w-5" /></div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Lime mortar sacrifices itself</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Soft lime joints are designed to weather first and be renewed every few generations — protecting the irreplaceable brick. Repointing is maintenance; spalled brick is permanent loss.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="bg-primary/10 text-primary w-11 h-11 rounded-lg flex items-center justify-center mb-3"><Hammer className="h-5 w-5" /></div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Gentle methods only</h3>
              <p className="text-slate-600 text-sm leading-relaxed">No sandblasting, no high-pressure washing, no oversized grinder blades. Joints are raked by hand or with blades sized to the joint so a century-old wall isn't scarred by its own repair.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Historic district review boards */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">Navigating Historic Districts, Permits & Design Review</h2>
            <p className="text-xl text-slate-600">
              In several communities we serve, exterior masonry work on older buildings requires more than a standard building permit — it goes before a historic preservation commission or architectural review board first. We're experienced navigating these approvals so your project doesn't stall.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {reviewBoards.map((b, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl p-8 transition-all duration-300 hover:border-primary/50 hover:shadow-xl" data-testid={`card-review-board-${i}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-primary/10 text-primary w-11 h-11 rounded-xl flex items-center justify-center shrink-0"><b.icon className="h-5 w-5" /></div>
                  <h3 className="text-lg font-bold text-gray-900">{b.area}</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">{b.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-slate-900 rounded-2xl p-8 md:p-10">
            <div className="flex items-start gap-4">
              <div className="bg-primary text-white w-12 h-12 rounded-xl flex items-center justify-center shrink-0"><ClipboardCheck className="h-6 w-6" /></div>
              <div>
                <h3 className="text-2xl font-black text-white mb-3">What We Handle for You</h3>
                <p className="text-slate-300 leading-relaxed mb-3">
                  Historic approvals typically want to see the same things: documentation of the existing conditions, a mortar specification (composition, color, joint profile), the source and match of any replacement brick or stone, and a scope that repairs rather than replaces original fabric. We prepare that package, present the material samples, and coordinate the building permit in parallel so the historic review and the permit office aren't waiting on each other.
                </p>
                <p className="text-slate-300 leading-relaxed mb-3">
                  On estate and wooded properties, <strong className="text-white">tree preservation ordinances</strong> add another layer: communities like Lake Forest, Highland Park, Long Grove, and Riverwoods regulate work within the drip line of protected heritage trees, which affects where excavation for foundation stabilization can happen, where equipment can stage, and whether root-protection fencing is required before a permit is issued. We plan access routes, hand-dig within critical root zones where required, and include the tree-protection plan in the permit package so an underpinning or foundation project doesn't get stopped by the village forester.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  We're not preservation architects — we're masons experienced in doing the work these boards approve, the way they expect it done.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structural preservation: rubble foundations & underpinning */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">Stabilizing Pre-War Limestone & Rubble Foundations</h2>
            <p className="text-xl text-slate-600">
              Most homes built before the 1940s in Northern Illinois sit on limestone block or rubble stone foundations laid with lime mortar. A century of groundwater, salt, and freeze-thaw slowly washes the mortar out — but the wall itself can almost always be saved.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div className="space-y-5 text-slate-700 text-lg leading-relaxed">
              <p>
                A rubble foundation doesn't fail all at once. First the lime mortar erodes at the base of the wall where moisture is highest. Then individual stones loosen and shift. Left alone, sections bulge inward, the sill above loses bearing, and the floors overhead start to slope. Homeowners are often told the only fix is to jack the house and pour a new foundation — a six-figure disruption that also strips the home of its original fabric.
              </p>
              <p>
                Our approach is preservation first: rake out the deteriorated joints, <strong>repoint with a compatible lime-based mortar</strong>, reset shifted stones, rebuild washed-out sections stone by stone, and fix the drainage that caused the problem. Where the footing itself is undersized or settlement is still active, we add <Link href="/underpinning" className="text-primary font-semibold underline hover:text-primary/80" data-testid="link-underpinning-inline">engineered underpinning</Link> — extending support down to stable soil in controlled sections while the original stone wall stays in place above.
              </p>
            </div>
            <img loading="lazy" decoding="async" src={restorationImage} alt="Structural preservation and stone masonry restoration of a historic limestone building" className="w-full h-full object-cover rounded-2xl aspect-[4/3]" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Lime-mortar repointing of limestone, fieldstone, and rubble foundation walls",
              "Resetting and rebuilding loose or washed-out stone sections",
              "Engineered underpinning beneath settling pre-war footings",
              "Parging removal and breathable re-parging where appropriate — never cement coatings that trap moisture",
              "Drainage, grading, and downspout correction to stop the washout at its source",
              "Structural crack monitoring and honest assessment of what needs repair now vs. later",
            ].map((t, i) => (
              <div key={i} className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-5">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-12 text-center">Our Historic Restoration Process</h2>
          <div className="space-y-6">
            {processSteps.map((s, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="bg-primary text-white font-black text-lg w-12 h-12 rounded-xl flex items-center justify-center shrink-0">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-1">{s.name}</h3>
                  <p className="text-slate-600 leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-10 text-center">Historic Masonry Restoration FAQs</h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  data-testid={`button-faq-${i}`}
                  aria-expanded={expandedFaq === i}
                >
                  <span className="font-bold text-gray-900">{item.question}</span>
                  <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                </button>
                {expandedFaq === i && (
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed" data-testid={`text-faq-answer-${i}`}>
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related blog articles */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-10 text-center">Related Historic Masonry Guides</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { slug: "case-study-historic-brick-restoration-woodstock-il", title: "Case Study: Historic Brick Building Restoration in Woodstock, IL", desc: "How we restored a 100-year-old brick commercial building in downtown Woodstock using traditional lime mortar and careful brick matching." },
              { slug: "how-to-identify-types-of-brick-damage", title: "How to Identify Different Types of Brick Damage: Visual Guide", desc: "Learn to tell spalling from efflorescence, what causes each of the 7 most common types of brick damage, and when to call a mason." },
              { slug: "signs-brick-building-needs-tuckpointing", title: "Signs Your Brick Building Needs Tuckpointing", desc: "The warning signs that mortar joints are failing — and why catching them early protects irreplaceable historic brick." },
              { slug: "foundation-crack-repair-guide", title: "Foundation Crack Repair: Types, Causes, Costs & When to Worry", desc: "Which foundation cracks are cosmetic, which are structural, and what repair actually costs in Northern Illinois." },
            ].map((a, i) => (
              <Link key={i} href={`/blog/${a.slug}`} className="block bg-white border border-slate-200 rounded-2xl p-7 transition-all duration-300 hover:border-primary/50 hover:shadow-xl" data-testid={`card-related-article-${i}`}>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{a.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{a.desc}</p>
                <span className="inline-flex items-center gap-2 text-primary font-bold text-sm">
                  Read the guide
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Own a Pre-War Brick or Stone Building?</h2>
          <p className="text-lg text-white/90 mb-8">Get a free on-site assessment. We'll identify the original materials, explain what your building actually needs — and what it doesn't — and give you a clear written estimate, including any historic review steps your municipality requires.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-bold text-lg px-8 h-14 shadow-xl" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-bold text-lg px-8 h-14" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-cta-quote">
                Request a Free Estimate
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm">
            <Link href="/tuckpointing" className="text-white/80 hover:text-white underline font-medium" data-testid="link-tuckpointing">Tuckpointing Services</Link>
            <Link href="/foundation-repair" className="text-white/80 hover:text-white underline font-medium" data-testid="link-foundation-repair">Foundation Repair</Link>
            <Link href="/underpinning" className="text-white/80 hover:text-white underline font-medium" data-testid="link-underpinning">Foundation Underpinning</Link>
            <Link href="/masonry-cleaning" className="text-white/80 hover:text-white underline font-medium" data-testid="link-masonry-cleaning">Masonry Cleaning</Link>
            <Link href="/stone-masonry" className="text-white/80 hover:text-white underline font-medium" data-testid="link-stone-masonry">Stone Masonry</Link>
            <Link href="/limestone-installation" className="text-white/80 hover:text-white underline font-medium" data-testid="link-limestone-installation">Limestone Installation & Repair</Link>
            <Link href="/masonry-renovations" className="text-white/80 hover:text-white underline font-medium" data-testid="link-masonry-renovations">Masonry Renovations</Link>
          </div>
        </div>
      </section>

      <ProudlyServingSection />
      <RelatedReading slugs={["lime-mortar-vs-portland-cement-historic-brick", "case-study-historic-brick-restoration-woodstock-il", "how-to-find-brick-repair-contractors"]} />

      <Footer />
    </div>
  );
}
