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
import { foundationRepairContractorFaqItems as faqItems } from "@/data/faqData";

export default function FoundationRepairContractor() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Foundation Repair Contractor | McHenry & Lake County, IL"
        description="Licensed foundation repair contractor in McHenry & Lake County, IL. Crack injection, wall reinforcement, waterproofing & structural repair for homes and businesses. (224) 441-5284."
        canonical="/foundation-repair-contractor"
        faqItems={faqItems}
        serviceSchema={{ name: "Foundation Repair Contractor Services", description: "Licensed foundation repair contractor providing crack injection, wall reinforcement, waterproofing, and structural foundation repair in McHenry and Lake County, Illinois.", url: "/foundation-repair-contractor" }}
        reviews={getReviewsByService("Foundation Repair")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_cracked_brick.webp" alt="Foundation repair contractor fixing structural cracks in McHenry IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Structural Foundation Experts
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Foundation Repair <span>Contractor</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Licensed foundation repair contractor serving McHenry and Lake County. Crack injection, carbon fiber reinforcement, wall anchoring, waterproofing, and structural foundation repair with honest assessments and lasting solutions.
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
                  Foundation Warning Signs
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
              <img src="/images/rcc_staircrack_brick.webp" alt="Horizontal foundation wall crack from water pressure in Johnsburg IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Professional foundation crack repair and structural reinforcement</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Warning Signs Your Foundation Needs Attention
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Northern Illinois's expansive clay soils, deep frost line (42 inches), and frequent freeze-thaw cycles create constant stress on foundations. Many foundation problems start small but worsen progressively — catching them early saves thousands in repair costs and prevents structural damage to the rest of your building.
              </p>
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs You Need Foundation Repair:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Horizontal or stair-step cracks in block or brick foundation walls",
                    "Vertical cracks wider than 1/4 inch in poured concrete",
                    "Bowing or leaning foundation walls",
                    "Water seeping through foundation cracks or joints",
                    "Doors and windows that stick or won't close properly",
                    "Gaps between walls and floors or ceilings",
                    "Uneven or sloping floors"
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Our Foundation Repair Services</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Complete foundation repair solutions for homes and commercial buildings.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { service: "Crack Injection", detail: "Epoxy injection for structural cracks and polyurethane injection for leaking cracks. We seal cracks from the inside out for a permanent, waterproof repair that restores structural integrity." },
              { service: "Carbon Fiber Reinforcement", detail: "High-strength carbon fiber straps bonded to bowing or cracked walls. This stabilizes the wall and prevents further movement without the cost and disruption of wall replacement." },
              { service: "Wall Anchoring & Bracing", detail: "Steel wall anchors and I-beam bracing systems that stabilize bowing foundation walls. Anchors can be progressively tightened over time to gradually straighten walls." },
              { service: "Foundation Wall Rebuild", detail: "When walls have failed beyond repair, we perform partial or full wall replacement. We excavate, remove the damaged section, pour new reinforced concrete, and waterproof." },
              { service: "Tuckpointing & Parging", detail: "Block and brick foundations need mortar joint maintenance. We tuckpoint deteriorated joints and apply parging (cement coating) to protect exposed block foundation walls." },
              { service: "Waterproofing & Drain Tile", detail: "Interior and exterior waterproofing systems including drain tile installation, sump pump systems, and membrane waterproofing to keep your basement dry permanently." }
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Foundation Repair Process</h2>
            <p className="text-xl text-slate-600">
              Every foundation repair starts with understanding the problem. We never recommend work you don't need.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Honest Assessment",
                desc: "We inspect your foundation thoroughly, identify all issues, and explain what's serious and what's cosmetic. We'll tell you if a crack just needs monitoring or if it requires immediate attention. No upselling — just honest advice.",
                icon: Hammer
              },
              {
                title: "2. Targeted Repair",
                desc: "We use the right repair method for each specific problem. Crack injection for leaking cracks, carbon fiber for bowing walls, tuckpointing for deteriorated mortar. We match the solution to the problem — not the other way around.",
                icon: ShieldAlert
              },
              {
                title: "3. Documentation",
                desc: "All repairs are documented with photos. We provide maintenance recommendations and let you know what to watch for going forward. For structural repairs, we coordinate with engineers when needed.",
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Foundation Repair Pricing</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Typical costs for foundation repairs in Northern Illinois.</p>
          <div className="space-y-4">
            {[
              { service: "Crack Injection (per crack)", range: "$300 - $800", note: "Epoxy or polyurethane injection for poured concrete foundation cracks." },
              { service: "Carbon Fiber Reinforcement", range: "$3,000 - $8,000/wall", note: "High-strength carbon fiber strap installation on bowing walls." },
              { service: "Wall Anchor System", range: "$3,500 - $10,000/wall", note: "Steel wall anchors with progressive tightening capability." },
              { service: "Tuckpointing (block foundation)", range: "$8 - $15/sqft", note: "Mortar joint repair on block and brick foundation walls." },
              { service: "Interior Drain Tile", range: "$4,000 - $12,000", note: "Interior perimeter drain tile system with sump pump." },
              { service: "Partial Wall Rebuild", range: "$5,000 - $15,000+", note: "Remove and replace failed sections of foundation wall." }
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
          <p className="text-center text-slate-500 text-sm mt-8">Prices vary based on damage severity, access, and repair method. Contact us for a free assessment.</p>
        </div>
      </section>

      <ProudlyServingSection serviceName="Foundation Repair" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Foundation Problems Don't Fix Themselves.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Every season you wait, foundation damage gets worse and repairs get more expensive. Call RCC for an honest, no-pressure assessment today.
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
            <p className="text-lg text-slate-600">Common questions about foundation repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we provide honest foundation assessments with no pressure.</p>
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
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair Services</Link></li>
                <li><Link href="/brick-building-repair" className="text-slate-600 hover:text-primary transition-colors">Brick Building Repair</Link></li>
                <li><Link href="/tuckpointing-contractor" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing Contractor</Link></li>
                <li><Link href="/commercial-masonry-contractor" className="text-slate-600 hover:text-primary transition-colors">Commercial Masonry Contractor</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">All Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair in Crystal Lake, IL</Link></li>
                <li><Link href="/service-area/woodstock" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair in Woodstock, IL</Link></li>
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair in Grayslake, IL</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Get Started</h3>
              <ul className="space-y-2">
                <li><a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary transition-colors">Get a Free Estimate</a></li>
                <li><Link href="/" className="text-slate-600 hover:text-primary transition-colors">RCC Masonry & Concrete Home</Link></li>
                <li><Link href="/testimonials" className="text-slate-600 hover:text-primary transition-colors">Read Customer Reviews</Link></li>
                <li><Link href="/blog" className="text-slate-600 hover:text-primary transition-colors">Read Our Blog</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
