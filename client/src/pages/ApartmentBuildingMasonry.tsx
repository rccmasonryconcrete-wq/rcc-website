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
import { apartmentBuildingMasonryFaqItems as faqItems } from "@/data/faqData";

export default function ApartmentBuildingMasonry() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Apartment Building Masonry Repair | McHenry County, IL"
        description="Expert apartment building masonry repair in McHenry & Lake County, IL. Tuckpointing, brick restoration, lintel repair & structural masonry for multi-unit buildings. Call (224) 441-5284."
        canonical="/apartment-building-masonry-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Apartment Building Masonry Repair", description: "Expert apartment building masonry repair including tuckpointing, brick restoration, lintel repair, and structural masonry repair for multi-unit residential buildings in McHenry and Lake County, Illinois.", url: "/apartment-building-masonry-repair" }}
        reviews={getReviewsByService("Masonry Services")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/tuckpointing_brick_3.webp" alt="Apartment building masonry repair and tuckpointing in Waukegan IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Multi-Unit Specialists
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Apartment Building <span>Masonry Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Professional masonry repair for apartment buildings and multi-unit residential properties. Tuckpointing repair, brick restoration, lintel replacement, and structural masonry repair — all performed with minimal tenant disruption.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#common-issues" data-testid="btn-hero-learn">
                  Common Apartment Issues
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
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/tuckpointing_brick_2.webp" alt="Tuckpointing mortar joints on apartment building in Round Lake Beach IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Professional tuckpointing and brick restoration on multi-unit buildings</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Apartment Buildings Need Masonry Attention
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Multi-unit apartment buildings have more exterior wall surface, more mortar joints, and more exposure to Northern Illinois weather than single-family homes. That means more opportunities for water infiltration, freeze-thaw damage, and structural deterioration. Deferred masonry maintenance on apartment buildings compounds quickly — what starts as minor tuckpointing work becomes major brick replacement if left unaddressed.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                RCC works with property owners, property managers, and HOAs to develop cost-effective masonry maintenance and repair plans that protect building value and prevent costly emergency repairs.
              </p>
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Our Apartment Building Services:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Tuckpointing repair on all exterior walls and parapets",
                    "Brick replacement and brick restoration",
                    "Lintel repair and replacement above windows and doors",
                    "Chimney repair and rebuilding",
                    "Masonry waterproofing and sealant application",
                    "Foundation masonry repair (block and brick)",
                    "Entryway and common area brick restoration"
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

      <section id="common-issues" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Apartment Building Masonry Issues</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Problems we solve for apartment building owners and property managers.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Deteriorated Mortar Joints", detail: "The most common issue on apartment buildings. Crumbling mortar lets water behind the brick, causing interior damage, mold, and accelerated deterioration. Our tuckpointing repair restores the watertight seal." },
              { issue: "Spalling & Damaged Brick", detail: "Freeze-thaw cycles cause brick faces to crack and flake. We remove damaged units, source matching brick, and reinstall with proper mortar for a seamless repair." },
              { issue: "Failed Window & Door Lintels", detail: "Corroded steel lintels above openings cause step cracking and brick displacement. We replace lintels and rebuild the brickwork above — a common need on buildings 30+ years old." },
              { issue: "Parapet Wall Deterioration", detail: "Parapets at roof level take the worst weather exposure. We rebuild deteriorated caps, repair cracked brick, and apply waterproofing to extend parapet life." },
              { issue: "Water Infiltration & Staining", detail: "Efflorescence (white deposits) and interior water stains indicate moisture moving through masonry walls. We trace the source, repair joints and brick, and apply sealant to stop infiltration." },
              { issue: "Settlement & Structural Cracking", detail: "Foundation settlement causes diagonal cracks through masonry walls. We assess severity, repair visible damage, and recommend structural solutions when warranted." }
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

      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Multi-Unit Process</h2>
            <p className="text-xl text-slate-600">
              We coordinate every phase to minimize tenant disruption while delivering thorough, lasting masonry repairs.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Assessment & Bid",
                desc: "We inspect all exterior masonry, document deterioration with photos, and provide a detailed scope of work with itemized pricing. We format bids for easy review by owners, management companies, and HOA boards.",
                icon: Hammer
              },
              {
                title: "2. Phased Repairs",
                desc: "We work one section at a time, maintaining tenant access to entrances and parking. Scaffolding and lift placement is coordinated to minimize impact. We match existing brick and mortar precisely for invisible repairs.",
                icon: ShieldAlert
              },
              {
                title: "3. Documentation",
                desc: "Before/after photos of all repairs and maintenance recommendations for future planning. Everything your property management team needs for records and reporting.",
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Apartment Building Masonry Pricing</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Typical costs for apartment building masonry repairs in Northern Illinois.</p>
          <div className="space-y-4">
            {[
              { service: "Tuckpointing", range: "$8 - $18/sqft", note: "Mortar joint removal and replacement. Price varies by building height and condition." },
              { service: "Brick Replacement", range: "$15 - $35/sqft", note: "Damaged brick removal, matching, and reinstallation with new mortar." },
              { service: "Lintel Replacement", range: "$800 - $2,500/opening", note: "Steel lintel replacement with brickwork rebuild above windows/doors." },
              { service: "Parapet Repair", range: "$2,500 - $8,000", note: "Cap rebuild, tuckpointing, and waterproofing of roofline parapets." },
              { service: "Masonry Waterproofing", range: "$3 - $6/sqft", note: "Penetrating sealant application on exterior brick walls." },
              { service: "Full Building Assessment", range: "Free", note: "Comprehensive inspection with prioritized repair recommendations and estimate." }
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
          <p className="text-center text-slate-500 text-sm mt-8">Prices are estimates. Contact us for a free on-site assessment and detailed quote for your building.</p>
        </div>
      </section>

      <ProudlyServingSection serviceName="Apartment Building Masonry" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Protect Your Building Investment.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Deferred masonry maintenance costs more in the long run. Let RCC assess your apartment building and develop a repair plan that fits your budget and protects your property value.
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
            <p className="text-lg text-slate-600">Common questions about apartment building masonry repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we work with property owners and managers every day.</p>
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
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Commercial Masonry</h3>
              <ul className="space-y-2">
                <li><Link href="/commercial-masonry-contractor" className="text-slate-600 hover:text-primary transition-colors">Commercial Masonry Contractor</Link></li>
                <li><Link href="/assisted-living-masonry-contractor" className="text-slate-600 hover:text-primary transition-colors">Assisted Living Masonry</Link></li>
                <li><Link href="/brick-building-repair" className="text-slate-600 hover:text-primary transition-colors">Brick Building Repair</Link></li>
                <li><Link href="/tuckpointing-contractor" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing Contractor</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">All Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Masonry Repair in Crystal Lake, IL</Link></li>
                <li><Link href="/service-area/woodstock" className="text-slate-600 hover:text-primary transition-colors">Masonry Repair in Woodstock, IL</Link></li>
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
