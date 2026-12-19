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
import { parkingLotConcreteFaqItems as faqItems } from "@/data/faqData";

export default function ParkingLotConcrete() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Parking Lot Concrete | McHenry & Lake County, IL"
        description="Commercial concrete parking lots in Northern Illinois. Engineered for heavy traffic with proper drainage, ADA compliance & steel reinforcement. Free estimates — (224) 441-5284."
        canonical="/parking-lot-concrete"
        faqItems={faqItems}
        serviceSchema={{ name: "Concrete Parking Lot Construction", description: "Commercial concrete parking lot construction with engineered drainage, ADA compliance, and steel reinforcement in McHenry and Lake County, Illinois.", url: "/parking-lot-concrete" }}
        reviews={getReviewsByService("Commercial Concrete")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_commercial_concrete_repair.webp" alt="Commercial parking lot concrete installation in Crystal Lake IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Engineered for Heavy Traffic
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Parking Lot <span>Concrete</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Concrete parking lots outlast asphalt by decades. RCC builds commercial parking surfaces engineered for heavy traffic, proper drainage, and full ADA compliance across McHenry and Lake County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-concrete" data-testid="btn-hero-learn">
                  Why Concrete Over Asphalt?
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="why-concrete" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/rcc_large_driveway_pour.webp" alt="Concrete parking lot with drainage grading in Woodstock IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Concrete parking lots deliver 30+ years of maintenance-free performance</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Concrete for Your Parking Lot
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                While asphalt parking lots typically last 15-20 years and require regular seal coating and patching, a properly engineered concrete parking lot delivers 30+ years of service with minimal maintenance. Concrete doesn't soften in summer heat, won't develop ruts from heavy vehicles, and maintains a clean, professional appearance year after year.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Over the life of the surface, concrete's lower maintenance costs and longer lifespan make it the more economical choice for most commercial properties — especially in Northern Illinois where freeze-thaw cycles punish asphalt surfaces.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                  Concrete vs. Asphalt Advantages:
                </h3>
                <ul className="space-y-3">
                  {[
                    "30+ year lifespan vs. 15-20 years for asphalt",
                    "No softening or rutting in summer heat",
                    "Better light reflectivity reduces lighting costs",
                    "Lower lifetime maintenance costs",
                    "Superior freeze-thaw resistance with air entrainment"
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Our Parking Lot Specifications</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Engineered specifications for commercial parking lot concrete in Northern Illinois.</p>
          <div className="space-y-4">
            {[
              { spec: "Standard Parking Area", thickness: "6 inches", psi: "4,500 PSI", reinforcement: "#4 Grade 60 rebar on 18\" centers" },
              { spec: "Drive Lanes & Entrances", thickness: "7 inches", psi: "5,000 PSI", reinforcement: "#4 Grade 60 rebar on 12\" centers" },
              { spec: "Heavy Vehicle Areas", thickness: "8 inches", psi: "5,000+ PSI", reinforcement: "#5 Grade 60 rebar on 12\" centers" },
              { spec: "Dumpster Pads", thickness: "8 inches", psi: "5,000 PSI", reinforcement: "#5 Grade 60 rebar on 12\" centers, thickened edges" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900">{item.spec}</h3>
                  <p className="text-slate-500 text-sm">{item.reinforcement}</p>
                </div>
                <div className="flex gap-6 mt-2 sm:mt-0">
                  <div className="text-center">
                    <div className="text-primary font-black text-lg">{item.thickness}</div>
                    <div className="text-slate-500 text-xs">Thickness</div>
                  </div>
                  <div className="text-center">
                    <div className="text-primary font-black text-lg">{item.psi}</div>
                    <div className="text-slate-500 text-xs">Mix Strength</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">ADA Compliance</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Every parking lot we build meets current ADA accessibility standards.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Accessible Parking Spaces", desc: "Properly sized and located accessible spaces with correct signage, van-accessible aisles, and proximity to building entrances per ADA requirements." },
              { name: "Curb Ramps & Transitions", desc: "ADA-compliant curb ramps with detectable warning surfaces, proper slope ratios (1:12 max running slope), and level landings at top and bottom." },
              { name: "Signage & Striping", desc: "International Symbol of Accessibility signage, proper pavement markings, access aisle striping, and 'Van Accessible' designations where required." }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Cost by Lot Size</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Approximate concrete parking lot costs per square foot based on lot size.</p>
          <div className="space-y-4">
            {[
              { size: "Small Lot (20-30 spaces)", range: "$7 - $10/sqft", note: "Retail storefronts, small offices, medical clinics" },
              { size: "Medium Lot (30-75 spaces)", range: "$6 - $9/sqft", note: "Mid-size retail, restaurants, professional buildings" },
              { size: "Large Lot (75-200 spaces)", range: "$5.50 - $8/sqft", note: "Shopping centers, churches, large office complexes" },
              { size: "Extra Large (200+ spaces)", range: "$5 - $7.50/sqft", note: "Big box retail, industrial parks, multi-tenant properties" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <h3 className="font-bold text-slate-900">{item.size}</h3>
                  <p className="text-slate-500 text-sm">{item.note}</p>
                </div>
                <div className="mt-2 sm:mt-0 text-primary font-black text-xl">{item.range}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm mt-8">Prices are estimates and vary based on site conditions, sub-base requirements, and drainage complexity. Contact us for a free, no-obligation quote.</p>
        </div>
      </section>

      <BuildStandardSection variant="parking-lot-concrete" />

      <ProudlyServingSection serviceName="Parking Lot Concrete" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Ready for a Concrete Parking Lot?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Get a free estimate for your commercial parking lot project. We'll assess your site, review specifications, and provide transparent pricing.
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
            <p className="text-lg text-slate-600">Everything you need to know about concrete parking lots.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to discuss your parking lot project.</p>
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
                <li><Link href="/commercial-concrete-contractor" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-commercial-contractor">Commercial Concrete Contractor</Link></li>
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
                <li><Link href="/concrete-sidewalks" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-sidewalks">Concrete Sidewalks</Link></li>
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