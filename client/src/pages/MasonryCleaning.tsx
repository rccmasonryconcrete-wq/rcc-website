import { useState } from "react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Phone, CheckCircle2, Droplets, Shield, Sparkles, MapPin, Search, Waves, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { masonryCleaningFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { masonryCleaningQuickAnswer } from "@/data/quickAnswerData";
import { masonryCleaningHowTo } from "@/data/howToData";

const heroImage = "/images/masonry_cleaning_1.webp";
const beadImage = "/images/masonry_cleaning_2.webp";

export default function MasonryCleaning() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Masonry Cleaning & Waterproofing in McHenry County, IL"
        description="Professional brick & stone cleaning in McHenry & Lake County, IL. Deep cleaning, efflorescence removal & breathable waterproofing. Free estimates — (224) 441-5284."
        canonical="/masonry-cleaning"
        faqItems={faqItems}
        serviceSchema={{ name: "Masonry Cleaning & Sealing", description: "Professional masonry cleaning, sealing, and waterproofing to restore and protect brick, stone, and concrete surfaces in McHenry and Lake County, Illinois.", url: "/masonry-cleaning", estimatedCost: "Contact for estimate", serviceOutput: "Cleaned and sealed masonry surfaces free of stains, algae, and efflorescence", howToSteps: masonryCleaningHowTo.howToSteps, howToName: masonryCleaningHowTo.howToName }}
        reviews={getReviewsByService("Masonry Cleaning")}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/70 z-10"></div>
          <img loading="eager" fetchPriority="high" 
            src={heroImage} 
            alt="Professional brick cleaning and power washing in Mundelein IL" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Droplets className="h-4 w-4" />
              Restore & Protect Your Masonry
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Masonry <span>Cleaning</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Erase years of dirt, algae, and pollution stains. Then, lock out moisture permanently with commercial-grade silane-siloxane waterproofing that extends the life of your brick and stone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 for a Quote
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...masonryCleaningQuickAnswer} />

      {/* The Two-Step Process Section */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-foreground">Our Two-Step Restoration Process</h2>
            <p className="text-xl text-slate-600">
              You can't waterproof a dirty wall, and cleaning a wall without waterproofing it leaves it vulnerable. We provide a complete restoration system.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Step 1: Cleaning */}
            <div className="bg-slate-50 border border-slate-200 p-10 rounded-3xl relative overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
              <div className="bg-primary/10 text-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-black mb-4 text-foreground">Step 1: Deep Masonry Cleaning</h3>
              <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                We safely remove decades of organic growth, atmospheric dirt, and mineral stains without damaging the underlying brick or mortar joints.
              </p>
              <ul className="space-y-3">
                {[
                  "Low-pressure chemical washing to protect mortar",
                  "Removal of white efflorescence (salt stains)",
                  "Eradication of green algae, moss, and mold",
                  "Rust and hard water stain removal",
                  "Safe for historic and delicate brickwork"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step 2: Waterproofing */}
            <div className="bg-primary text-white p-10 rounded-3xl relative overflow-hidden transition-all duration-300 shadow-xl hover:-translate-y-1">
              <div className="absolute top-0 right-0 p-6 opacity-10">
                <Shield className="w-40 h-40" />
              </div>
              <div className="bg-white/20 backdrop-blur-sm text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative z-10">
                <Waves className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-black mb-4 relative z-10">Step 2: Breathable Waterproofing</h3>
              <p className="text-white/90 leading-relaxed mb-6 text-lg relative z-10">
                Once the masonry is clean and dry, we apply a commercial-grade penetrating sealer. This is NOT a cheap surface paint—it chemically bonds with the brick.
              </p>
              <ul className="space-y-3 relative z-10">
                {[
                  "100% Breathable: Allows interior water vapor to escape",
                  "Invisible finish: Doesn't change the color or add a glossy shine",
                  "Stops 'spalling' (bricks popping faces during freezes)",
                  "Prevents future mold, mildew, and algae growth",
                  "Provides up to 10 years of professional protection"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-white shrink-0 mt-0.5" />
                    <span className="text-white font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Water is Destructive Section */}
      <section className="py-20 bg-slate-900 text-white border-y border-slate-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 border-4 border-primary/30 z-10 rounded-xl pointer-events-none"></div>
              <img loading="lazy" decoding="async" 
                src={beadImage} 
                alt="Waterproofed brick wall repelling water in Grayslake IL" 
                className="w-full h-auto aspect-[4/3] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 z-10">
                <p className="text-white font-medium text-lg">Proper waterproofing causes water to bead and roll off, never soaking in.</p>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-black mb-6">
                Why Illinois Masonry Needs Waterproofing
              </h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                Brick and mortar are naturally porous materials—they act like rigid sponges. During a heavy rainstorm, an unsealed brick wall can absorb gallons of water.
              </p>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                In Northern Illinois, this is a massive structural threat. When that trapped water freezes in the winter, it expands by 9%. This immense internal pressure causes the faces of your bricks to crack and pop off (spalling) and destroys your mortar joints.
              </p>
              
              <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-primary shadow-sm">
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" /> The "Paint" Mistake
                </h3>
                <p className="text-slate-400">
                  Never paint your brick with standard exterior paint. Paint traps interior moisture inside the wall, guaranteeing that your brick will rot and crumble from the inside out. Our silane-siloxane sealers are 100% breathable, allowing vapor to escape while blocking liquid water from entering.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProudlyServingSection serviceName="Masonry Cleaning" />

      {/* Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Protect Your Investment.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Stop freeze-thaw damage before it destroys your masonry. Contact us today for a free cleaning and waterproofing estimate.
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We use professional-grade, environmentally responsible products that clean effectively without damaging your masonry.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Biodegradable Cleaners", desc: "pH-balanced, environmentally safe cleaning solutions that dissolve dirt, algae, and stains without harming brick, mortar, or surrounding landscaping." },
              { name: "Low-Pressure Wash Systems", desc: "Controlled low-pressure application that delivers cleaning power without the destructive force of high-pressure washing that damages mortar joints." },
              { name: "Poultice Compounds", desc: "Specialty paste-based products applied to deep-set stains like rust, oil, and smoke — they draw contaminants out of porous masonry over time." },
              { name: "Breathable Sealers", desc: "Commercial-grade silane-siloxane penetrating sealers that block water absorption while allowing interior moisture vapor to escape freely." },
              { name: "Efflorescence Removers", desc: "Acidic cleaning solutions specifically formulated to dissolve mineral salt deposits without etching or discoloring the brick surface." },
              { name: "Paint Strippers for Masonry", desc: "Specially formulated chemical strippers that soften and remove old paint from brick without mechanical scraping that damages brick faces." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Issues We Treat</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Illinois weather and environmental conditions create unique masonry staining and deterioration problems. Here's what we treat most often.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Efflorescence (White Salt Stains)", detail: "Mineral deposits that migrate to the brick surface as water evaporates — a sign of moisture infiltration that needs both cleaning and waterproofing." },
              { issue: "Algae, Moss & Mold Growth", detail: "Green and black biological growth thrives on north-facing and shaded walls in Illinois' humid summers, trapping moisture against the masonry." },
              { issue: "Paint Overspray & Old Paint", detail: "Improper painting or decades-old paint coatings that trap moisture inside the brick, causing hidden deterioration and unsightly peeling." },
              { issue: "Atmospheric Pollution Staining", detail: "Dark soot and carbon deposits from vehicle exhaust and industrial emissions that build up on masonry surfaces over years." },
              { issue: "Rust & Hard Water Stains", detail: "Iron oxide stains from rusting metal fixtures, sprinkler systems, or iron-rich groundwater that leave deep orange-brown discoloration." },
              { issue: "Smoke & Fire Damage", detail: "Carbon and soot staining from chimney backflow, nearby fires, or grill exposure that penetrates deep into porous masonry surfaces." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for masonry cleaning and waterproofing in McHenry and Lake County. Free estimates on every project.</p>
          <div className="space-y-4">
            {[
              { service: "Basic Masonry Cleaning", range: "$3 - $5/sq ft", note: "Standard dirt, algae, and atmospheric stain removal" },
              { service: "Deep Chemical Cleaning", range: "$5 - $8/sq ft", note: "Heavy staining, efflorescence, or multi-layer buildup" },
              { service: "Paint Removal from Brick", range: "$6 - $10/sq ft", note: "Chemical stripping of old paint coatings — multiple passes may be needed" },
              { service: "Waterproofing (Sealer Application)", range: "$3 - $5/sq ft", note: "Breathable silane-siloxane penetrating sealer application" },
              { service: "Full Clean + Waterproof Package", range: "$5 - $10/sq ft", note: "Complete restoration: deep clean followed by professional waterproofing" },
              { service: "Spot Treatment (Rust, Smoke, Oil)", range: "$200 - $800", note: "Targeted treatment of specific stain types on small areas" }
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
            <p className="text-lg text-slate-600">Everything you need to know about masonry cleaning.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about masonry cleaning.</p>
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
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Repair & Restoration</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation & Repair</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">Complete Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/lakemoor" className="text-slate-600 hover:text-primary transition-colors">Masonry Cleaning in Lakemoor, IL</Link></li>
                <li><Link href="/service-area/lake-zurich" className="text-slate-600 hover:text-primary transition-colors">Brick Cleaning Services in Lake Zurich</Link></li>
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