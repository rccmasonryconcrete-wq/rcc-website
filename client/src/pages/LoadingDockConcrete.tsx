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
import { loadingDockConcreteFaqItems as faqItems } from "@/data/faqData";

export default function LoadingDockConcrete() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Loading Dock Concrete | McHenry & Lake County, IL"
        description="Loading dock concrete repair and replacement in McHenry & Lake County, IL. Heavy-duty slabs engineered for truck traffic with proper drainage. Licensed contractor. (224) 441-5284."
        canonical="/loading-dock-concrete"
        faqItems={faqItems}
        serviceSchema={{ name: "Loading Dock Concrete Services", description: "Loading dock concrete repair and construction with heavy-duty reinforcement for truck traffic in McHenry and Lake County, Illinois.", url: "/loading-dock-concrete" }}
        reviews={getReviewsByService("Commercial Concrete")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_large_driveway_pour.webp" alt="Loading dock concrete repair for warehouse facility in Lake County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Heavy-Duty Concrete Solutions
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Loading Dock <span>Concrete</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Loading docks take more abuse than any other concrete surface on your property. RCC builds and repairs heavy-duty dock slabs engineered to withstand semi-truck traffic, forklift loads, and years of impact and abrasion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#toughest-job" data-testid="btn-hero-learn">
                  Why Docks Fail & How We Fix Them
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="toughest-job" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/rcc_concrete_slab_fresh.webp" alt="Reinforced loading dock concrete apron in Mundelein IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Heavy-duty loading dock concrete built to handle constant truck traffic</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                The Toughest Job for Concrete
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Loading docks endure punishment that no other concrete surface faces. Heavy trucks backing in and out, forklifts racing across the apron, pallet jacks grinding over joints, and constant impact from dock levelers and bumpers. Add freeze-thaw cycles, road salt exposure, and diesel fuel spills, and it's no wonder loading dock concrete fails faster than any other commercial surface.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                When dock concrete deteriorates, it creates safety hazards for workers, damages equipment, and slows down operations. RCC specializes in heavy-duty dock concrete that's engineered to handle these extreme conditions and keep your operations running smoothly.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Why Loading Docks Fail:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Repeated heavy impact from truck trailers and dock levelers",
                    "Concentrated forklift wheel loads on thin or undermined slabs",
                    "Freeze-thaw damage from constant water and salt exposure",
                    "Poor original construction — insufficient thickness or reinforcement",
                    "Sub-base erosion from drainage problems washing away support"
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Our Dock Specifications</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Heavy-duty specifications engineered for loading dock environments.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: "Slab Thickness", desc: "Minimum 8 inches for dock areas and approach aprons, with thickened edges at dock faces to resist impact damage from trailers and equipment." },
              { name: "Concrete Strength", desc: "5,000+ PSI air-entrained concrete with low water-to-cement ratio for maximum strength, durability, and freeze-thaw resistance in exposed dock environments." },
              { name: "Reinforcement", desc: "#5 Grade 60 rebar on 12-inch centers both ways, chaired in the lower third of the slab, with additional reinforcement at dock edges, equipment pads, and high-traffic transition zones." },
              { name: "Approach Aprons", desc: "Reinforced concrete approach aprons sloped for drainage, extending 50+ feet from the dock face to handle truck turning movements and trailer spotting." },
              { name: "Drainage Design", desc: "Engineered slope and trench drain systems that move water away from the dock face and prevent ponding in the approach area where trucks idle." },
              { name: "Edge Protection", desc: "Steel angle iron or heavy-duty concrete curbs at dock faces to protect slab edges from trailer impact and prevent corner spalling." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="w-2 bg-primary rounded-full shrink-0"></div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.name}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Repair vs. Replace</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Knowing when to repair and when to replace saves you money and downtime.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Hammer className="h-6 w-6 text-primary" />
                When to Repair
              </h3>
              <ul className="space-y-3">
                {[
                  "Surface spalling or scaling without structural damage",
                  "Isolated cracks that haven't undermined the sub-base",
                  "Joint deterioration that can be routed and resealed",
                  "Minor settling that can be corrected with slab jacking",
                  "Edge damage limited to the dock face area"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-green-800 font-bold">Typical Cost: $3,000 - $8,000</p>
                <p className="text-green-700 text-sm">Depending on repair scope and dock size</p>
              </div>
            </div>
            <div className="p-8 bg-slate-50 rounded-xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <ShieldAlert className="h-6 w-6 text-primary" />
                When to Replace
              </h3>
              <ul className="space-y-3">
                {[
                  "Widespread cracking with sub-base erosion underneath",
                  "Slab has settled or heaved more than 1 inch",
                  "Original concrete was under-designed (too thin, low PSI)",
                  "Multiple previous patch repairs that keep failing",
                  "Drainage problems requiring re-grading the entire area"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-amber-800 font-bold">Typical Cost: $10,000 - $30,000+</p>
                <p className="text-amber-700 text-sm">Full tear-out and replacement with proper engineering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BuildStandardSection variant="loading-dock-concrete" />

      <ProudlyServingSection serviceName="Loading Dock Concrete" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Loading Dock Concrete Done Right.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Whether your dock needs repair or full replacement, RCC builds heavy-duty loading dock concrete that handles the punishment and keeps your operations moving.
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
            <p className="text-lg text-slate-600">Everything you need to know about loading dock concrete.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to discuss your loading dock project.</p>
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
                <li><Link href="/industrial-concrete-slabs" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-industrial-slabs">Industrial Concrete Slabs</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-concrete-repair">Concrete Repair</Link></li>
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