import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Construction, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { skimCoatingFaqItems as faqItems } from "@/data/faqData";

export default function SkimCoating() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Skim Coating | McHenry & Lake County, IL"
        description="Professional skim coating, surface restoration, and block wall finishing for residential and commercial buildings in McHenry & Lake County, IL. Spall repair & cement finishing. Free estimates — (224) 441-5284."
        canonical="/skim-coating"
        faqItems={faqItems}
        serviceSchema={{ name: "Skim Coating & Surface Restoration", description: "Professional cement skim coating, surface restoration, block wall finishing, and spall repair for residential and commercial buildings across McHenry and Lake County, Illinois.", url: "/skim-coating" }}
        reviews={getReviewsByService("Skim Coating")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/skim_coating_1.webp" alt="Professional skim coating and surface restoration on block wall in McHenry County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Construction className="h-4 w-4" />
              Surface Restoration & Finishing
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Skim Coating</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Spalling, pitting, and deteriorating concrete and block surfaces look terrible and continue to worsen. Our cement skim coating services restore and protect residential and commercial surfaces across McHenry and Lake County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <img src="/images/skim_coating_1.webp" alt="Deteriorated concrete block wall before skim coating in Lake County IL" className="w-full aspect-4/3 object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Spalling and pitted surfaces restored with professional cement skim coating</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                What is Skim Coating and When Do You Need It?
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Skim coating is the application of a thin layer of cement-based material over existing concrete, block, or masonry surfaces to create a smooth, uniform, and protected finish. It's the most cost-effective way to restore surfaces that have become rough, pitted, spalled, or aesthetically deteriorated without full replacement.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                For both residential homes and commercial buildings, skim coating restores curb appeal, seals out moisture, and extends the lifespan of existing structures. It's commonly used on foundation walls, block walls, concrete columns, retaining walls, and building facades throughout McHenry and Lake County.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs Your Surfaces Need Skim Coating:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Spalling or flaking concrete surfaces exposing aggregate underneath",
                    "Pitting and rough texture on block walls or foundation surfaces",
                    "Visible deterioration from freeze-thaw cycles or salt damage",
                    "Unsightly patched areas that don't match the surrounding surface",
                    "Block walls with deteriorating mortar joints and crumbling face shells"
                  ].map((sign, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0">
                        <Zap className="h-3 w-3" />
                      </div>
                      <span className="font-medium text-slate-700">{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Repair Process</h2>
            <p className="text-xl text-slate-600">
              Proper surface preparation is the key to a long-lasting skim coat. We follow a meticulous process on every residential and commercial project.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Surface Preparation",
                desc: "All loose material, paint, efflorescence, and deteriorated concrete is removed by mechanical grinding, pressure washing, or chemical cleaning. The surface must be clean, sound, and properly profiled for bonding.",
                icon: Hammer
              },
              {
                title: "2. Application & Leveling",
                desc: "A bonding agent is applied, followed by one or more layers of polymer-modified cement skim coat. Each layer is expertly troweled to create a smooth, uniform surface that fills all voids and imperfections.",
                icon: ShieldAlert
              },
              {
                title: "3. Curing & Sealing",
                desc: "The skim coat is properly cured to develop full strength and prevent shrinkage cracking. A penetrating sealer is applied to protect the new surface from moisture, salt damage, and UV degradation.",
                icon: CheckCircle2
              }
            ].map((step, i) => (
              <div key={i} className="bg-primary text-primary-foreground border border-primary-foreground/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-primary/95 transition-colors shadow-lg">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <step.icon className="w-32 h-32" />
                </div>
                <div className="bg-white text-primary w-12 h-12 rounded-full flex items-center justify-center mb-6 relative z-10 font-black text-xl shadow-sm">
                  {i + 1}
                </div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">{step.title}</h3>
                <p className="text-primary-foreground/90 leading-relaxed relative z-10">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Restore Your Surfaces to Like-New Condition.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Deteriorating surfaces only get worse with each freeze-thaw cycle. Get a professional assessment and protect your investment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call">
                <Phone className="mr-3 h-6 w-6" />
                Call (224) 441-5284
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials & Techniques We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Every skim coating project uses professional-grade materials engineered for durability and long-term performance in Illinois weather.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Polymer-Modified Cement", desc: "Fortified cement mix with polymer additives for superior adhesion, flexibility, and crack resistance compared to standard Portland cement mixes." },
              { name: "Acrylic Bonding Agent", desc: "Applied to prepared surfaces before skim coating to ensure a permanent mechanical and chemical bond between the existing substrate and new coating." },
              { name: "Fiber-Reinforced Overlay", desc: "Skim coat material reinforced with synthetic fibers to resist shrinkage cracking and provide additional tensile strength in thin applications." },
              { name: "Penetrating Concrete Sealer", desc: "Silane/siloxane-based sealer that penetrates the skim coat surface to repel water and resist salt damage without changing the appearance." },
              { name: "Elastomeric Waterproof Coating", desc: "Flexible, breathable coating applied over skim coats on below-grade walls to prevent moisture infiltration while allowing vapor transmission." },
              { name: "Color-Matched Finish Coat", desc: "Pigmented finish layer that can be tinted to match existing surfaces or provide a uniform color across the entire repaired area." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Surface Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Surface deterioration is one of the most common problems on concrete and masonry buildings across McHenry and Lake County. Here's what we see most often.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Concrete Spalling & Flaking", detail: "Freeze-thaw cycles and salt exposure cause the surface layer of concrete to pop off in flakes and chips, exposing the aggregate and accelerating further damage." },
              { issue: "Block Wall Deterioration", detail: "CMU (concrete masonry unit) block walls develop rough, pitted surfaces as the face shells erode from weather exposure, creating an unsightly and weakened surface." },
              { issue: "Foundation Wall Surface Damage", detail: "Exposed foundation walls above grade suffer from spalling, efflorescence, and surface erosion that allows water penetration into the basement or crawl space." },
              { issue: "Pitted & Rough Concrete Surfaces", detail: "Poor original finishing, deicing salt damage, or age-related wear creates rough, pitted surfaces on walls, columns, and other vertical concrete elements." },
              { issue: "Failed Previous Coatings & Patches", detail: "Improperly applied paint, stucco, or previous patches that are peeling, cracking, or delaminating from the underlying surface need complete removal and re-coating." },
              { issue: "Commercial Building Facade Restoration", detail: "Commercial buildings with deteriorating concrete or block facades benefit from skim coating to restore a professional appearance and protect the structure." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Honest, upfront pricing for skim coating and surface restoration in McHenry and Lake County. Every project includes a free on-site estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Foundation Wall Skim Coating", range: "$8 - $15 per sq ft", note: "Above-grade foundation walls with standard preparation" },
              { service: "Block Wall Resurfacing", range: "$10 - $18 per sq ft", note: "CMU block walls with full surface preparation and finish coat" },
              { service: "Concrete Column Restoration", range: "$500 - $1,500 each", note: "Per column depending on size and extent of damage" },
              { service: "Retaining Wall Skim Coating", range: "$12 - $20 per sq ft", note: "Includes surface prep, coating, and waterproof sealer" },
              { service: "Commercial Facade Restoration", range: "$5,000 - $25,000", note: "Full building facade depending on size and access requirements" },
              { service: "Spall Repair & Patching", range: "$300 - $1,000 per area", note: "Localized spall repair with color-matched skim coat finish" }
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
            <p className="text-lg text-slate-600">Everything you need to know about skim coating and surface restoration.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
                  data-testid={`btn-faq-toggle-${i}`}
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about skim coating.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284" data-testid="btn-faq-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Explore Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Concrete Repair Services</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Repair & Restoration</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair Services</Link></li>
                <li><Link href="/masonry-cleaning" className="text-slate-600 hover:text-primary transition-colors">Masonry Cleaning & Sealing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Cary, IL</Link></li>
                <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Skim Coating Services in Round Lake</Link></li>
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
      <ProudlyServingSection serviceName="Skim Coating" />

      <Footer />
    </div>
  );
}