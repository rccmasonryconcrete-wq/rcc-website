import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Building2, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import BuildStandardSection from "@/components/BuildStandardSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { commercialConcreteFaqItems as faqItems } from "@/data/faqData";

export default function CommercialConcrete() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Commercial Concrete Contractor | McHenry & Lake County, IL"
        description="Commercial concrete contractor in McHenry & Lake County, IL. Parking lots, loading docks, ADA ramps & industrial slabs built to code. Licensed & insured. Call (224) 441-5284."
        canonical="/commercial-concrete"
        faqItems={faqItems}
        serviceSchema={{ name: "Commercial Concrete Services", description: "Large-scale commercial flatwork, parking lots, loading docks, ADA-compliant sidewalks, curbs, and industrial slabs in McHenry and Lake County, Illinois.", url: "/commercial-concrete" }}
        reviews={getReviewsByService("Commercial Concrete")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_large_driveway_pour.webp" alt="Commercial concrete flatwork and parking lot in Gurnee IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Built for Business
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Commercial <span>Concrete Contractor</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From parking lots and loading docks to warehouse floors and ADA-compliant ramps, RCC Masonry & Concrete delivers commercial-grade concrete solutions built to handle heavy traffic and meet strict code requirements.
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
                  Why Choose RCC for Commercial?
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
              <img src="/images/rcc_commercial_foundation_pier.webp" alt="Large-scale commercial concrete flatwork for business in Libertyville IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Commercial-grade concrete built to withstand heavy loads and constant use</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Commercial Concrete Demands a Professional
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Commercial concrete projects are fundamentally different from residential work. They require higher-strength mixes, precise grading for drainage, reinforcement engineering for heavy vehicle loads, and strict adherence to local building codes and ADA accessibility standards.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                A failed commercial pour doesn't just cost money to fix — it disrupts your business operations, creates liability concerns, and can lead to code violations. RCC brings the experience and equipment needed to get large-scale pours done right the first time.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Our Commercial Concrete Services:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Parking lots and drive lanes with proper grading and drainage",
                    "Loading docks and warehouse floors engineered for heavy equipment",
                    "Sidewalks, curbs, and gutters meeting municipal specifications",
                    "ADA-compliant ramps, landings, and accessible pathways",
                    "Large-scale slab pours for retail, industrial, and multi-unit properties"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Commercial Process</h2>
            <p className="text-xl text-slate-600">
              RCC coordinates every phase of your commercial concrete project — from initial site assessment and engineering to final finishing and curing — with minimal disruption to your business operations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Site Assessment & Planning",
                desc: "We evaluate your site conditions, review engineering specs, verify code requirements, and develop a detailed project timeline that works around your business hours and operations.",
                icon: Hammer
              },
              {
                title: "2. Preparation & Pour",
                desc: "Our crew handles excavation, grading, sub-base compaction, Grade 60 rebar placement on chairs, and form work. We pour air-entrained mixes from 4,000 PSI up — typically 4,500–5,000+ PSI for heavy traffic and load-bearing applications.",
                icon: ShieldAlert
              },
              {
                title: "3. Finishing & Compliance",
                desc: "We finish surfaces to specification — broom finish for slip resistance, smooth trowel for interiors, or exposed aggregate for aesthetics. All work meets local building codes and ADA accessibility standards.",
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

      <BuildStandardSection variant="commercial-concrete" />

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

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Commercial-grade materials engineered for heavy loads, high traffic, and long-term performance.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "High-PSI Concrete (5,000+)", desc: "Commercial-strength concrete mixes rated at 5,000-6,000+ PSI for parking lots, loading docks, and warehouse floors that handle heavy vehicle and equipment loads." },
              { name: "Heavy Rebar Reinforcement", desc: "#4 and #5 Grade 60 rebar grids on 12-inch centers, set on chairs in the lower third of the slab, provide the tensile strength needed to prevent cracking under constant heavy traffic and shifting soil conditions." },
              { name: "Dowel Bars", desc: "Smooth steel dowel bars installed at construction joints to transfer loads between adjacent slabs, preventing differential settling and joint failures." },
              { name: "Industrial Sealers", desc: "High-performance penetrating and film-forming sealers that protect commercial surfaces from oil stains, salt damage, and freeze-thaw deterioration." },
              { name: "Fiber Reinforcement", desc: "Synthetic fiber additives that control shrinkage cracking and improve impact resistance across large commercial pours — used as secondary reinforcement alongside chaired rebar, never as a substitute for it." },
              { name: "ADA-Compliant Materials", desc: "Detectable warning surfaces, non-slip textures, and color-contrasting materials that meet current ADA accessibility standards for commercial properties." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Commercial Projects</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">The commercial concrete projects we handle most frequently across Northern Illinois.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Parking Lots & Drive Lanes", detail: "New pours and replacements for retail, office, and multi-unit properties with proper grading, drainage, and striping layout." },
              { issue: "Loading Docks & Aprons", detail: "Heavy-duty concrete engineered for semi-truck traffic and forklift loads, with reinforced edges and proper slope for drainage." },
              { issue: "ADA Ramps & Accessible Pathways", detail: "Code-compliant ramps, landings, and walkways with proper slope ratios, detectable warning surfaces, and non-slip finishes." },
              { issue: "Warehouse & Industrial Floors", detail: "High-strength, level floor slabs designed for pallet jacks, forklifts, and heavy storage loads with minimal joints and cracking." },
              { issue: "Sidewalks, Curbs & Gutters", detail: "Municipal-spec sidewalks and curbing for commercial properties, meeting local building department requirements and drainage standards." },
              { issue: "Retail & Restaurant Patios", detail: "Decorative commercial flatwork for outdoor dining areas, storefronts, and customer-facing spaces with stamped or exposed aggregate finishes." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent commercial pricing for projects in McHenry and Lake County.</p>
          <div className="space-y-4">
            {[
              { service: "Parking Lot / Drive Lane", range: "$6 - $10/sqft", note: "Standard 6\" slab with rebar reinforcement, grading, and drainage." },
              { service: "Loading Dock / Apron", range: "$8 - $15/sqft", note: "Heavy-duty reinforced slab engineered for truck and equipment traffic." },
              { service: "ADA Ramp & Landing", range: "$10 - $15/sqft", note: "Code-compliant ramp with detectable warnings and non-slip finish." },
              { service: "Warehouse Floor Slab", range: "$6 - $12/sqft", note: "High-strength, level floor with minimal joints for industrial use." },
              { service: "Commercial Sidewalk & Curb", range: "$8 - $14/sqft", note: "Municipal-spec sidewalk and curbing meeting local building codes." },
              { service: "Decorative Commercial Flatwork", range: "$12 - $20/sqft", note: "Stamped, colored, or exposed aggregate for customer-facing areas." }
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
            <p className="text-lg text-slate-600">Everything you need to know about commercial concrete services.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about commercial concrete services.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284">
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
                <li><Link href="/commercial-concrete" className="text-slate-600 hover:text-primary transition-colors">Commercial Concrete Contractor</Link></li>
                <li><Link href="/parking-lot-concrete" className="text-slate-600 hover:text-primary transition-colors">Parking Lot Concrete</Link></li>
                <li><Link href="/commercial-bollard-installation" className="text-slate-600 hover:text-primary transition-colors">Bollard Installation & Repair</Link></li>
                <li><Link href="/warehouse-concrete-floors" className="text-slate-600 hover:text-primary transition-colors">Warehouse Concrete Floors</Link></li>
                <li><Link href="/loading-dock-concrete" className="text-slate-600 hover:text-primary transition-colors">Loading Dock Concrete Repair</Link></li>
                <li><Link href="/industrial-concrete-slabs" className="text-slate-600 hover:text-primary transition-colors">Industrial Concrete Slabs</Link></li>
                <li><Link href="/commercial-retaining-walls" className="text-slate-600 hover:text-primary transition-colors">Commercial Retaining Walls</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">All Concrete Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors">Commercial Concrete in Grayslake, IL</Link></li>
                <li><Link href="/service-area/libertyville" className="text-slate-600 hover:text-primary transition-colors">Commercial Concrete Contractor in Libertyville</Link></li>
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
      <RelatedReading slugs={["commercial-concrete-vs-residential-concrete", "cost-of-commercial-concrete-parking-lots", "concrete-slab-installation-cost"]} />

      <Footer />
    </div>
  );
}