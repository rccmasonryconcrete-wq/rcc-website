import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Building2, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { brickBuildingRepairFaqItems as faqItems } from "@/data/faqData";

export default function BrickBuildingRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Brick Building Repair | McHenry & Lake County, IL"
        description="Professional brick building repair in Northern Illinois. Tuckpointing, brick restoration, lintel repair & structural masonry for residential and commercial buildings. Call (224) 441-5284."
        canonical="/brick-building-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Brick Building Repair Services", description: "Professional brick building repair including tuckpointing, brick restoration, lintel repair, and structural masonry repair for residential and commercial buildings in McHenry and Lake County, Illinois.", url: "/brick-building-repair" }}
        reviews={getReviewsByService("Tuckpointing")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/tuckpointing_brick_1.webp" alt="Brick building repair and restoration in Crystal Lake IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Brick Repair Experts
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Brick Building <span>Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Complete brick building repair services — from tuckpointing repair and brick replacement to lintel repair and full masonry restoration. We restore brick buildings to their original strength and appearance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#warning-signs" data-testid="btn-hero-learn">
                  Warning Signs to Watch For
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="warning-signs" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/tuckpointing_brick_2.webp" alt="Deteriorated mortar joints on brick building in Woodstock IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Professional brick restoration preserving your building's structural integrity</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Warning Signs Your Brick Building Needs Repair
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Brick is one of the most durable building materials available, but it's not maintenance-free. Northern Illinois's harsh climate — with over 80 freeze-thaw cycles per year, heavy road salt use, and expansive clay soils — takes a toll on even the best-built masonry structures. Recognizing problems early saves thousands in repair costs.
              </p>
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs You Need Brick Repair:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Crumbling, recessed, or missing mortar joints",
                    "Cracked or flaking (spalling) brick faces",
                    "Step-crack patterns above windows or doors",
                    "White powdery deposits (efflorescence) on brick",
                    "Interior water stains near exterior brick walls",
                    "Bowing or bulging sections of wall",
                    "Loose or displaced brick units"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0">
                        <Zap className="h-3 w-3" />
                      </div>
                      <span className="font-medium text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Our Brick Repair Services</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Complete brick building repair from minor tuckpointing to full masonry restoration.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { service: "Tuckpointing Repair", detail: "We remove deteriorated mortar to a proper depth and repack with fresh mortar matched to your existing color and joint profile. This seals your brick wall against water infiltration and restores structural integrity." },
              { service: "Brick Replacement", detail: "We carefully remove damaged brick, source matching replacements from regional suppliers and salvage yards, and reinstall with proper mortar. Our brick matching expertise ensures repairs blend seamlessly." },
              { service: "Lintel Repair & Replacement", detail: "Corroded steel lintels above windows and doors cause step cracking and brick displacement. We install new lintels and rebuild the brickwork above for a permanent repair." },
              { service: "Crack Repair", detail: "We assess every crack to determine if it's cosmetic or structural. Cosmetic cracks get proper mortar repair. Structural cracks require investigation of the root cause before we repair." },
              { service: "Masonry Waterproofing", detail: "After repairs are complete, we apply penetrating silane/siloxane sealant that blocks water absorption while allowing the brick to breathe. This dramatically extends the life of your repair work." },
              { service: "Full Brick Restoration", detail: "For buildings with widespread deterioration, we develop comprehensive restoration plans that address every issue systematically, often in phases to spread costs over multiple budget cycles." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="w-2 bg-primary rounded-full shrink-0"></div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.service}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Repair Process</h2>
            <p className="text-xl text-slate-600">
              Every brick building repair starts with understanding the root cause — not just covering up symptoms.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Thorough Inspection",
                desc: "We inspect every inch of your brick building — not just the obvious damage. We identify deteriorated mortar, damaged brick, failed lintels, drainage issues, and any underlying causes driving the deterioration. You get a complete picture before any work begins.",
                icon: Hammer
              },
              {
                title: "2. Expert Repair",
                desc: "Our experienced masons perform each repair correctly — proper mortar removal depth, correct mortar mix, matching joint profiles, and precision brick fitting. We don't take shortcuts that compromise the repair's longevity.",
                icon: ShieldAlert
              },
              {
                title: "3. Lasting Protection",
                desc: "After repairs, we apply waterproofing sealant and address any drainage issues contributing to the damage. We provide maintenance recommendations so you know what to watch for and when to schedule the next inspection.",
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
                <p className="text-primary-foreground/90 leading-relaxed relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Brick Repair Pricing</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for brick building repairs in Northern Illinois.</p>
          <div className="space-y-4">
            {[
              { service: "Tuckpointing", range: "$8 - $15/sqft", note: "Standard mortar joint removal and replacement on residential and commercial brick." },
              { service: "Brick Replacement", range: "$15 - $30/sqft", note: "Individual brick removal, matching, and reinstallation." },
              { service: "Lintel Replacement", range: "$800 - $2,500/opening", note: "Steel lintel replacement with brickwork rebuild." },
              { service: "Chimney Repair", range: "$800 - $8,000+", note: "From minor tuckpointing to crown rebuild or partial reconstruction." },
              { service: "Waterproofing", range: "$3 - $6/sqft", note: "Penetrating sealant application on brick walls." },
              { service: "Full Restoration", range: "Custom Quote", note: "Comprehensive brick repair and restoration projects." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <h3 className="font-bold text-slate-900">{item.service}</h3>
                  <p className="text-slate-500 text-sm">{item.note}</p>
                </div>
                <div className="mt-2 sm:mt-0 text-primary font-black text-xl whitespace-nowrap">{item.range}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm mt-8">Prices vary based on building height, access, and extent of damage. Contact us for a free estimate.</p>
        </div>
      </section>

      <ProudlyServingSection serviceName="Brick Building Repair" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Don't Wait Until Small Problems Become Big Ones.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Every season of neglect makes brick damage worse and repairs more expensive. Call RCC for a free assessment and honest recommendation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call">
                <Phone className="mr-3 h-6 w-6" />
                Call (224) 441-5284
              </a>
            </Button>
            <span className="text-white/80 font-bold uppercase tracking-widest text-sm">OR</span>
            <div className="text-white text-lg font-medium text-left">
              Based in <strong className="font-black">Lakemoor, IL</strong><br />
              RCC Masonry & Concrete
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Everything you need to know about brick building repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to assess your brick building.</p>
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
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Masonry Services</h3>
              <ul className="space-y-2">
                <li><Link href="/tuckpointing-contractor" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing Contractor</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing Services</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair</Link></li>
                <li><Link href="/commercial-masonry-contractor" className="text-slate-600 hover:text-primary transition-colors">Commercial Masonry Contractor</Link></li>
                <li><Link href="/apartment-building-masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Apartment Building Masonry</Link></li>
                <li><Link href="/foundation-repair-contractor" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair Contractor</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Brick Repair in Crystal Lake, IL</Link></li>
                <li><Link href="/service-area/woodstock" className="text-slate-600 hover:text-primary transition-colors">Brick Repair in Woodstock, IL</Link></li>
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
      <Footer />
    </div>
  );
}
