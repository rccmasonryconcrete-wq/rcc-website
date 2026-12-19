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
import { commercialMasonryContractorFaqItems as faqItems } from "@/data/faqData";

export default function CommercialMasonryContractor() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Commercial Masonry Contractor | McHenry & Lake County, IL"
        description="Licensed commercial masonry contractor in Northern Illinois. Tuckpointing, brick restoration, chimney repair & structural masonry for commercial buildings. 15+ years of field experience. Call (224) 441-5284."
        canonical="/commercial-masonry-contractor"
        faqItems={faqItems}
        serviceSchema={{ name: "Commercial Masonry Contractor Services", description: "Licensed commercial masonry contractor providing tuckpointing repair, brick restoration, chimney repair, structural masonry repair, and masonry installation for commercial properties in McHenry and Lake County, Illinois.", url: "/commercial-masonry-contractor" }}
        reviews={getReviewsByService("Commercial Masonry")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/tuckpointing_brick_1.webp" alt="Commercial masonry contractor providing tuckpointing in Waukegan IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Licensed Commercial Mason
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Commercial <span>Masonry Contractor</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From tuckpointing repair and brickwork repairs to masonry restoration, chimney repair, and brick wall construction, RCC Masonry & Concrete delivers expert commercial masonry services built to code for Northern Illinois businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-commercial" data-testid="btn-hero-learn">
                  Why Choose a Specialist?
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="why-commercial" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/tuckpointing_brick_2.webp" alt="Professional tuckpointing on commercial brick building in Lake Forest IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Commercial-grade masonry built to withstand heavy use and meet strict building codes</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Your Commercial Building Needs a Specialist
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Commercial masonry is fundamentally different from residential work. Commercial buildings must meet stricter building codes, fire ratings, and structural requirements. The materials, mortar types, and reinforcement methods used in commercial construction are engineered for higher loads and longer service life.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Scheduling is another challenge — commercial masonry work often needs to happen during off-hours or in phases to avoid disrupting your tenants and business operations. RCC understands these demands and coordinates every project to minimize downtime while maintaining the highest quality standards.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Commercial vs. Residential Masonry:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Stricter building codes and fire-rating requirements",
                    "Engineered mortar mixes for higher load capacities",
                    "Scheduling around business hours and tenant operations",
                    "Larger-scale projects requiring specialized equipment",
                    "Compliance with ADA, OSHA, and local commercial standards"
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

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Our Commercial Masonry Services</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Comprehensive masonry services for commercial properties across McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Tuckpointing Repair", detail: "Grinding out deteriorated mortar joints and repointing with fresh, color-matched mortar to restore structural integrity and weather resistance on commercial facades." },
              { issue: "Chimney Repair & Rebuild", detail: "Full-service commercial chimney repair including tuckpointing, crown replacement, flue liner installation, and complete chimney rebuilds for multi-unit and commercial buildings." },
              { issue: "Brick Wall Construction", detail: "New brick wall construction for commercial properties — from decorative facades and partition walls to structural load-bearing masonry meeting commercial building codes." },
              { issue: "Brick Veneer Installation", detail: "Lightweight brick veneer systems for commercial exteriors and interiors, providing the look of full brick at reduced weight and cost with proper moisture management." },
              { issue: "Masonry Restoration", detail: "Comprehensive restoration of aging commercial masonry including brick replacement, mortar repair, cleaning, and waterproofing to extend building life and maintain appearance." },
              { issue: "Lintel Repair & Replacement", detail: "Structural steel lintel repair and replacement above windows and doors to prevent brick displacement, cracking, and water infiltration in commercial buildings." },
              { issue: "Masonry Waterproofing", detail: "Breathable silane-siloxane waterproofing sealers applied to commercial masonry to prevent moisture penetration, efflorescence, and freeze-thaw damage without trapping interior moisture." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm" data-testid={`card-service-${i}`}>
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Commercial Process</h2>
            <p className="text-xl text-slate-600">
              RCC coordinates every phase of your commercial masonry project — from initial assessment and engineering to final documentation — with minimal disruption to your business operations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Assessment & Planning",
                desc: "We inspect your building's masonry condition, identify structural concerns, review code requirements, and develop a detailed scope of work and project timeline that works around your business schedule.",
                icon: Hammer
              },
              {
                title: "2. Execution & Craftsmanship",
                desc: "Our experienced crew performs all masonry work using commercial-grade materials and techniques. We coordinate phased work to keep your building operational and maintain safe access for tenants and customers.",
                icon: ShieldAlert
              },
              {
                title: "3. Documentation",
                desc: "Upon completion, we provide full documentation of all work performed, before-and-after photos, and material specifications. All work meets local building codes and inspection requirements.",
                icon: CheckCircle2
              }
            ].map((step, i) => (
              <div key={i} className="bg-primary text-primary-foreground border border-primary-foreground/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-primary/95 transition-colors shadow-lg" data-testid={`card-process-${i}`}>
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

      <ProudlyServingSection serviceName="Commercial Masonry" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Your Commercial Masonry Project Starts Here.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Whether it's tuckpointing, brick restoration, chimney repair, or a full commercial masonry build, RCC has the experience, crew, and equipment to deliver quality work on time and on budget.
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
            <p className="text-lg text-slate-600">Everything you need to know about commercial masonry contractor services.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow" data-testid={`faq-item-${i}`}>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about commercial masonry services.</p>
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
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-related-tuckpointing">Tuckpointing Repair</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-related-chimney">Chimney Repair</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-related-brick-veneer">Brick Veneer Installation</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-related-masonry-services">All Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-area-grayslake-footer">Commercial Masonry in Grayslake, IL</Link></li>
                <li><Link href="/service-area/libertyville" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-area-libertyville-footer">Commercial Masonry in Libertyville</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Get Started</h3>
              <ul className="space-y-2">
                <li><a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-contact">Get a Free Estimate</a></li>
                <li><Link href="/" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-home">RCC Masonry & Concrete Home</Link></li>
                <li><Link href="/testimonials" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-testimonials">Read Customer Reviews</Link></li>
                <li><Link href="/projects" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-projects">View Our Project Portfolio</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}