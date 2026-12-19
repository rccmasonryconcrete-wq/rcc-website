import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Building2, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import BuildStandardSection from "@/components/BuildStandardSection";
import { getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { commercialConcreteContractorFaqItems as faqItems } from "@/data/faqData";

export default function CommercialConcreteContractor() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Commercial Concrete Contractor | McHenry & Lake County, IL"
        description="Licensed commercial concrete contractor serving McHenry & Lake County, IL. Parking lots, warehouse floors, loading docks, industrial slabs & ADA ramps. Bonded & insured. Call (224) 441-5284."
        canonical="/commercial-concrete-contractor"
        faqItems={faqItems}
        serviceSchema={{ name: "Commercial Concrete Contractor Services", description: "Licensed commercial concrete contractor providing parking lots, warehouse floors, loading docks, industrial slabs, and ADA-compliant flatwork in McHenry and Lake County, Illinois.", url: "/commercial-concrete-contractor" }}
        reviews={getReviewsByService("Commercial Concrete")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_large_driveway_pour.webp" alt="Commercial concrete contractor services for businesses in McHenry County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Licensed Commercial Contractor
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Commercial <span>Concrete Contractor</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              RCC Masonry & Concrete is your full-service commercial concrete contractor in McHenry and Lake County. From parking lots and warehouse floors to loading docks and ADA-compliant flatwork, we deliver projects on time and built to last.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#full-service" data-testid="btn-hero-learn">
                  Our Commercial Specialties
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="full-service" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/rcc_commercial_foundation_pier.webp" alt="Reinforced commercial concrete slab for retail building in Cary IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Full-service commercial concrete for Northern Illinois businesses</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Full-Service Commercial Concrete
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                As a licensed commercial concrete contractor, RCC handles every aspect of your project — from initial site evaluation and engineering coordination to excavation, forming, pouring, finishing, and curing. We bring the heavy equipment, experienced crews, and project management expertise that commercial work demands.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Whether you need a new parking lot for a retail center, a warehouse floor engineered for forklift traffic, or ADA-compliant ramps for your office building, our team delivers commercial-grade results that meet code requirements and stand up to decades of heavy use.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Why Choose a Specialized Contractor:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Commercial projects require higher-PSI mixes and engineered reinforcement",
                    "Code compliance and ADA standards demand specialized knowledge",
                    "Large-scale pours need proper equipment and experienced crews",
                    "Project scheduling must minimize disruption to business operations",
                    "Code-compliant work protects your long-term investment"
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Our Commercial Specialties</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Comprehensive commercial concrete services for businesses across McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Parking Lots & Drive Lanes", desc: "Engineered concrete parking lots with proper grading, drainage, steel reinforcement, and ADA-compliant accessible spaces for retail, office, and multi-unit properties." },
              { name: "Warehouse Floors", desc: "High-strength, precision-flat warehouse floor slabs designed for forklift traffic, pallet racking loads, and heavy equipment with minimal joints and controlled cracking." },
              { name: "Loading Docks & Aprons", desc: "Heavy-duty reinforced concrete loading docks and approach aprons engineered for semi-truck traffic with proper slope, drainage, and impact-resistant edges." },
              { name: "Industrial Slabs", desc: "High-PSI industrial concrete slabs for manufacturing facilities, distribution centers, and heavy equipment pads with post-tension or conventional reinforcement options." },
              { name: "ADA Ramps & Walkways", desc: "Code-compliant accessible ramps, landings, and pathways with proper slope ratios, detectable warning surfaces, and non-slip finishes meeting current ADA standards." },
              { name: "Retaining Walls", desc: "Structural concrete retaining walls for grade changes, loading areas, and property boundaries with engineered drainage and reinforcement for commercial applications." }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Why RCC for Commercial</h2>
            <p className="text-xl text-slate-600">
              Our proven three-phase approach ensures every commercial concrete project is completed on time, on budget, and built to exceed expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Consultation & Engineering",
                desc: "We start with a thorough site assessment, review your project specifications, coordinate with engineers and architects, and develop a detailed scope of work with transparent pricing and realistic timelines.",
                icon: Hammer
              },
              {
                title: "2. Site Prep & Execution",
                desc: "Our crews handle demolition, excavation, grading, sub-base compaction, reinforcement placement, and forming. We use commercial-grade high-PSI concrete mixes and coordinate pours to minimize disruption to your operations.",
                icon: ShieldAlert
              },
              {
                title: "3. Finishing & Inspection",
                desc: "We finish all surfaces to specification, install proper joint systems, apply sealers and curing compounds, and ensure every element meets local building codes, ADA accessibility standards, and your project requirements.",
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

      <BuildStandardSection variant="commercial-concrete-contractor" />

      <ProudlyServingSection serviceName="Commercial Concrete" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Your Commercial Project Starts Here.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Whether it's a new parking lot, warehouse floor, or ADA-compliant walkway, RCC has the equipment, crew, and expertise to deliver commercial concrete on time and on budget.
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
            <p className="text-lg text-slate-600">Everything you need to know about hiring a commercial concrete contractor.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to discuss your commercial concrete project.</p>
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
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Commercial Concrete</h3>
              <ul className="space-y-2">
                <li><Link href="/commercial-concrete" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-commercial-concrete">Commercial Concrete Services</Link></li>
                <li><Link href="/parking-lot-concrete" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-parking-lot">Parking Lot Concrete</Link></li>
                <li><Link href="/commercial-bollard-installation" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-bollard-installation">Bollard Installation & Repair</Link></li>
                <li><Link href="/warehouse-concrete-floors" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-warehouse-floors">Warehouse Concrete Floors</Link></li>
                <li><Link href="/loading-dock-concrete" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-loading-dock">Loading Dock Concrete</Link></li>
                <li><Link href="/industrial-concrete-slabs" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-industrial-slabs">Industrial Concrete Slabs</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-concrete-services">All Concrete Services</Link></li>
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-driveways">Driveways & Patios</Link></li>
                <li><Link href="/garage-floors" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-garage-floors">Garage Floors</Link></li>
                <li><Link href="/commercial-masonry-contractor" className="text-slate-600 hover:text-primary transition-colors">Commercial Masonry Contractor</Link></li>
                <li><Link href="/commercial-retaining-walls" className="text-slate-600 hover:text-primary transition-colors">Commercial Retaining Walls</Link></li>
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