import { Phone, CheckCircle2, MapPin, Clock, Star, ShieldCheck, HardHat, Hammer, ArrowRight, Wrench, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { masonryRepairFaqItems as faqItems } from "@/data/faqData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function MasonryRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Masonry Repair in McHenry County, IL"
        description="Expert masonry repair in McHenry & Lake County, IL. Brick repair, tuckpointing & structural restoration. Free estimates — (224) 441-5284."
        canonical="/masonry-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Masonry Repair & Restoration", description: "Comprehensive masonry repair and restoration including brick replacement, mortar repair, and structural masonry work in McHenry and Lake County, Illinois.", url: "/masonry-repair" }}
        reviews={getReviewsByService("Tuckpointing")}
      />



      <main>
        {/* Hero Section */}
        <section className="relative py-20 bg-slate-900 text-white">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h1 className="text-4xl md:text-6xl font-black mb-6 font-heading">
              <span className="text-primary">Masonry Repair</span> Services
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed">
              From minor brick cracks to major structural restoration, we provide permanent solutions for your masonry needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-8 h-16 shadow-xl" asChild>
                <a href="tel:224-441-5284">
                  <Phone className="mr-3 h-6 w-6" />
                  Request Repair Quote
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Q&A Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="mb-16">
              <h2 className="text-3xl font-black text-slate-900 mb-6 font-heading border-l-8 border-primary pl-6">
                What does masonry repair involve?
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed mb-6">
                Masonry repair is the process of restoring the structural integrity and aesthetic appearance of brick, stone, or block structures. It involves identifying failing components—like crumbling mortar or rusted steel lintels—and replacing them with high-quality, weather-resistant materials that match your existing masonry.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-10">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
                    <Wrench className="text-primary w-5 h-5" /> Structural Integrity
                  </h3>
                  <p className="text-slate-600">We fix the underlying issues that cause masonry to fail, ensuring your walls, chimneys, and foundations are safe.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-xl mb-3 flex items-center gap-2">
                    <Star className="text-primary w-5 h-5" /> Aesthetic Matching
                  </h3>
                  <p className="text-slate-600">Our experts use color-matching techniques to ensure repairs blend seamlessly with your original brick and stone.</p>
                </div>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-black text-slate-900 mb-6 font-heading border-l-8 border-primary pl-6">
                Our Proven Repair Steps
              </h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-white font-black rounded-full flex items-center justify-center text-xl shadow-lg">1</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">Diagnosis & Scope of Work</h3>
                    <p className="text-slate-600 leading-relaxed">We perform a thorough assessment to determine if the issue is cosmetic or structural. We then provide a detailed plan to fix the problem permanently.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-white font-black rounded-full flex items-center justify-center text-xl shadow-lg">2</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">Material Selection & Matching</h3>
                    <p className="text-slate-600 leading-relaxed">We source bricks and stones that match your existing structure and select mortar types (Type N, S, or O) appropriate for the age and material of your building.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-white font-black rounded-full flex items-center justify-center text-xl shadow-lg">3</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">Execution of Repair</h3>
                    <p className="text-slate-600 leading-relaxed">Our team carefully removes damaged units or mortar, cleans the cavity, and installs new materials with precision. We use industrial-grade sealants where necessary.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-white font-black rounded-full flex items-center justify-center text-xl shadow-lg">4</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">Curing & Quality Control</h3>
                    <p className="text-slate-600 leading-relaxed">We ensure the new work is protected during the critical curing phase and perform a final cleanup of the site.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl p-10 text-white text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Clock className="w-32 h-32" />
              </div>
              <h2 className="text-3xl font-black mb-4 font-heading">How quickly can I get a quote?</h2>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Repairs are urgent. We aim to have an expert at your property or a detailed quote in your inbox within <span className="text-white font-bold underline decoration-primary">24-48 hours</span>.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-xl px-10 h-16" asChild>
                <a href="tel:224-441-5284">Call (224) 441-5284</a>
              </Button>
            </div>
          </div>
        </section>
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We select materials that match your existing masonry and provide lasting structural integrity.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "Matching Mortar", desc: "Custom-blended mortar matched to the color, texture, and composition of your existing joints for seamless repairs." },
                { name: "Replacement Brick", desc: "Salvaged or new brick carefully selected to match the size, color, and texture of your original masonry units." },
                { name: "Structural Epoxy", desc: "High-strength epoxy adhesives used to bond cracked masonry and reinforce structural connections." },
                { name: "Helical Ties", desc: "Stainless steel helical wall ties that reconnect separated masonry layers and stabilize bowing walls." },
                { name: "Type N & Type S Mortar", desc: "Professional-grade mortar types selected based on the age and load requirements of your specific structure." },
                { name: "Breathable Sealers", desc: "Silane/siloxane-based sealers that repel water while allowing trapped moisture to escape from the masonry." }
              ].map((mat, i) => (
                <div key={i} className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{mat.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{mat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Masonry Repairs We Handle</h2>
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">These are the most frequent masonry problems we solve for homeowners across McHenry and Lake County.</p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { issue: "Cracked Walls", detail: "Stair-step cracks along mortar joints or vertical cracks through brick indicate structural movement that needs immediate professional repair." },
                { issue: "Loose & Displaced Bricks", detail: "Bricks that are shifting, protruding, or falling out of the wall due to deteriorated mortar or failed ties behind the veneer." },
                { issue: "Bowing & Leaning Walls", detail: "Walls that bow inward from soil pressure or lean outward from failed connections — a serious structural hazard requiring stabilization." },
                { issue: "Step Cracking", detail: "Diagonal cracks that follow the mortar joints in a staircase pattern, typically caused by foundation settlement or differential movement." },
                { issue: "Mortar Joint Deterioration", detail: "Eroded, crumbling, or missing mortar joints that allow water infiltration and weaken the overall wall structure." },
                { issue: "Spalling Brick Faces", detail: "Brick faces flaking and popping off due to moisture trapped inside expanding during Illinois freeze-thaw cycles." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                  <div className="w-2 bg-primary rounded-full shrink-0"></div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-1">{item.issue}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white border-t border-slate-100">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Cost Expectations</h2>
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing so you know what to expect for masonry repair in McHenry and Lake County.</p>
            <div className="space-y-4">
              {[
                { service: "Minor Tuckpointing & Mortar Repair", range: "$500 - $1,500", note: "Small sections of deteriorated mortar joints repointed and sealed" },
                { service: "Brick Replacement (Partial)", range: "$800 - $2,500", note: "Removing and replacing damaged bricks with color-matched units" },
                { service: "Wall Stabilization", range: "$2,000 - $5,000", note: "Helical ties, structural epoxy, or reinforcement for bowing or cracked walls" },
                { service: "Structural Crack Repair", range: "$500 - $2,000", note: "Epoxy injection and reinforcement of significant wall cracks" },
                { service: "Large-Scale Restoration", range: "$3,000 - $5,000+", note: "Extensive repairs involving multiple walls, lintels, or chimney work" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200">
                  <div>
                    <h3 className="font-bold text-slate-900">{item.service}</h3>
                    <p className="text-slate-500 text-sm">{item.note}</p>
                  </div>
                  <div className="mt-2 sm:mt-0 text-primary font-black text-xl">{item.range}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-500 text-sm mt-8">Prices are estimates and vary based on project scope, materials, and site conditions. Contact us for a free, no-obligation quote.</p>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Frequently Asked Questions</h2>
              <p className="text-lg text-slate-600">Everything you need to know about masonry repair.</p>
            </div>
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
                  >
                    <h3 className="font-bold text-slate-900 text-lg">{item.question}</h3>
                    <ChevronDown className={`h-6 w-6 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {expandedFaq === i && (
                    <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                      <p className="text-slate-700 leading-relaxed">{item.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-12 p-8 bg-primary/10 border border-primary/20 rounded-xl text-center">
              <h3 className="text-xl font-bold text-foreground mb-3">Still Have Questions?</h3>
              <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about masonry repair.</p>
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
                <a href="tel:224-441-5284">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Explore Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair & Stabilization</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">Complete Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/fox-lake" className="text-slate-600 hover:text-primary transition-colors">Masonry Repair in Fox Lake, IL</Link></li>
                <li><Link href="/service-area/libertyville" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Libertyville</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Get Started</h3>
              <ul className="space-y-2">
                <li><a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary transition-colors">Get a Free Estimate</a></li>
                <li><Link href="/" className="text-slate-600 hover:text-primary transition-colors">RCC Masonry & Concrete Home</Link></li>
                <li><Link href="/testimonials" className="text-slate-600 hover:text-primary transition-colors">Read Customer Reviews</Link></li>
                <li><Link href="/projects" className="text-slate-600 hover:text-primary transition-colors">View Our Project Portfolio</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Expert Insight: How the Midwest Climate Attacks Masonry — And How We Fight Back
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              Masonry in McHenry and Lake County faces a triple threat that doesn't exist in most other regions: aggressive freeze-thaw cycling (80+ cycles per winter), expansive clay soils that shift foundations seasonally, and road salt spray that chemically attacks mortar bonds. Each of these forces attacks a different part of your masonry system, and effective repair requires understanding which mechanism is causing the damage before selecting a solution.
            </p>
            <p>
              Freeze-thaw damage primarily attacks mortar joints and the faces of softer brick. When water penetrates a mortar joint and freezes, it expands approximately 9%, generating pressures up to 30,000 PSI — far exceeding the compressive strength of the mortar (typically 750-2,500 PSI depending on type). This is why mortar is designed to be the "sacrificial" element in a wall: it fails before the brick does, protecting the more expensive and harder-to-replace units. However, when deteriorated mortar is left unrepaired, water reaches the brick faces, and freeze-thaw cycles begin "spalling" — popping off the fired face of the brick and exposing the softer, more porous core to accelerated damage.
            </p>
            <p>
              Soil-related movement manifests as stair-step cracks following the mortar joints diagonally across a wall. In Lake County's clay-rich soils, this type of cracking is incredibly common and often appears at the weakest point in the wall — typically at window and door openings where the wall has the least structural resistance. The repair approach depends on whether the movement is ongoing or has stabilized. We install crack monitors during our initial inspection to determine if the foundation is still settling. If movement is active, we address the structural cause (drainage correction, helical piers, or underpinning) before performing the masonry repair.
            </p>
            <p>
              Brick matching is the detail that separates professional masonry repair from amateur patchwork. When we replace damaged bricks, we source replacement units that match not just the color and size, but the fired hardness and absorption rate of the original brick. Installing a modern, ultra-hard brick next to 80-year-old soft clay brick creates a "hard point" that concentrates stress and causes the adjacent old bricks to crack. We maintain a salvage inventory of antique Chicago common brick specifically for repairs on older homes throughout Crystal Lake, Woodstock, and Barrington.
            </p>
          </div>
        </div>
      </section>

      <ProudlyServingSection serviceName="Masonry Repair" />

      <RelatedReading slugs={["how-to-identify-types-of-brick-damage", "signs-brick-building-needs-tuckpointing", "how-to-find-brick-repair-contractors", "how-to-spot-winter-damage-on-illinois-brickwork"]} />

      <LearnCallout slugs={["brick-doctor", "freeze-thaw", "cost-estimator"]} />
      <Footer />
    </div>
  );
}
