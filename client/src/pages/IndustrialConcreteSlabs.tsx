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
import { industrialConcreteSlabsFaqItems as faqItems } from "@/data/faqData";

export default function IndustrialConcreteSlabs() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Industrial Concrete Slabs | McHenry & Lake County, IL"
        description="Heavy-duty industrial concrete slabs in McHenry & Lake County, IL. High-strength mixes, post-tension design & precision flatness for manufacturing facilities. Call (224) 441-5284."
        canonical="/industrial-concrete-slabs"
        faqItems={faqItems}
        serviceSchema={{ name: "Industrial Concrete Slab Construction", description: "Heavy-duty industrial concrete slab construction with high-strength mixes and precision engineering in McHenry and Lake County, Illinois.", url: "/industrial-concrete-slabs" }}
        reviews={getReviewsByService("Commercial Concrete")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_concrete_slab_aerial.webp" alt="Industrial concrete slab installation for commercial property in Antioch IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Heavy-Duty Industrial Solutions
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Industrial <span>Concrete Slabs</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Industrial facilities demand concrete that can handle extreme loads, chemical exposure, and heavy equipment. RCC builds high-strength industrial slabs with precision engineering for manufacturing plants, distribution centers, and heavy industrial applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#extreme-demands" data-testid="btn-hero-learn">
                  Built for Extreme Demands
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="extreme-demands" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/rcc_large_driveway_pour.webp" alt="Reinforced industrial concrete slab with rebar grid in Round Lake IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">High-strength industrial slabs engineered for extreme demands</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Built for Extreme Demands
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Industrial concrete slabs face challenges that go far beyond standard commercial work. Manufacturing equipment generating constant vibration, concentrated point loads from heavy machinery, chemical spills from industrial processes, and thermal cycling from production operations all demand concrete that's specifically engineered for these extreme conditions.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                RCC designs and pours industrial slabs using high-strength concrete mixes, advanced reinforcement systems, and specialized surface treatments that protect your investment and keep your facility operating at peak performance for decades.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Industrial Slab Challenges:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Extreme point loads from heavy machinery and equipment",
                    "Chemical exposure from oils, solvents, and industrial processes",
                    "Constant vibration from manufacturing equipment",
                    "Thermal cycling from production heat and cooling systems",
                    "Abrasion from steel-wheeled carts and heavy traffic patterns"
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Industrial Specifications</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Engineered specifications for industrial concrete slabs by application.</p>
          <div className="space-y-4">
            {[
              { spec: "Light Industrial / Assembly", psi: "4,500 - 5,000 PSI", thickness: "5-6 inches", reinforcement: "#4 Grade 60 rebar grid on chairs" },
              { spec: "Manufacturing / Production", psi: "5,000 - 6,000 PSI", thickness: "6-8 inches", reinforcement: "Heavy Grade 60 rebar grid with fiber reinforcement" },
              { spec: "Heavy Equipment Pads", psi: "6,000+ PSI", thickness: "8-12 inches", reinforcement: "Engineered Grade 60 rebar with thickened edges and footings" },
              { spec: "Post-Tension Slabs", psi: "5,000 - 6,000 PSI", thickness: "5-7 inches", reinforcement: "Post-tension cables with supplemental rebar" }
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
          <div className="mt-8 p-6 bg-white rounded-xl border border-slate-200">
            <h3 className="font-bold text-slate-900 mb-3">Post-Tension vs. Conventional Reinforcement</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-primary mb-2">Post-Tension</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Steel cables are tensioned after the concrete cures, putting the slab in compression. This allows thinner slabs with fewer joints, reducing cracking and curl. Ideal for large open floor areas where joint-free surfaces are critical for operations.</p>
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-2">Conventional</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Traditional rebar grids provide tensile strength to resist cracking. More cost-effective for smaller slabs and areas where joints are acceptable. Easier to cut and modify for future equipment changes or facility modifications.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Surface Treatment Options</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Specialized surface treatments to protect and enhance your industrial floor.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Metallic Hardeners", desc: "Iron aggregate hardeners broadcast into the fresh concrete surface, increasing abrasion resistance by 50-100% over untreated concrete. Ideal for heavy traffic areas with steel-wheeled carts and forklifts." },
              { name: "Epoxy & Urethane Coatings", desc: "Chemical-resistant coatings that protect the concrete from oils, solvents, acids, and other industrial chemicals. Available in multiple colors and textures for safety markings and zone identification." },
              { name: "Diamond Polishing", desc: "Multi-step diamond grinding process that creates a dense, reflective surface resistant to dusting, staining, and wear. Low-maintenance option that improves light reflectivity and reduces cleaning costs." }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{item.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BuildStandardSection variant="industrial-concrete-slabs" />

      <ProudlyServingSection serviceName="Industrial Concrete Slabs" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Industrial-Strength Concrete. Done Right.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            From manufacturing floors to equipment pads and distribution centers, RCC delivers industrial concrete slabs engineered for your specific operational demands.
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
            <p className="text-lg text-slate-600">Everything you need to know about industrial concrete slabs.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to discuss your industrial concrete project.</p>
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
                <li><Link href="/parking-lot-concrete" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-parking-lot">Parking Lot Concrete</Link></li>
                <li><Link href="/commercial-bollard-installation" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-bollard-installation">Bollard Installation & Repair</Link></li>
                <li><Link href="/warehouse-concrete-floors" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-warehouse-floors">Warehouse Concrete Floors</Link></li>
                <li><Link href="/loading-dock-concrete" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-loading-dock">Loading Dock Concrete</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/garage-floors" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-garage-floors">Garage Floor & Slab Pouring</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-concrete-services">All Concrete Services</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-foundation">Foundation Repair</Link></li>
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