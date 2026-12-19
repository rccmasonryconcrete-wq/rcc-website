import { Phone, CheckCircle2, Home, Flame, Image as ImageIcon, MapPin, Hammer, Trees, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import heroImage from "@assets/Screenshot_2026-03-08_at_12.37.16_AM_1772951857519.webp";
import featureImage from "@assets/Screenshot_2026-03-08_at_12.36.50_AM_1772951859513.webp";
import culturedStoneImg from "@assets/Screenshot_2026-03-08_at_12.38.47_AM_1772951954204.webp";
import { stoneMasonryFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { stoneMasonryQuickAnswer } from "@/data/quickAnswerData";
import { stoneMasonryHowTo } from "@/data/howToData";

export default function StoneMasonry() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Stone Masonry in McHenry County, IL"
        description="Custom natural & cultured stone installation in McHenry & Lake County, IL. Fireplaces, veneers & outdoor features by expert masons. Free estimates — (224) 441-5284."
        canonical="/stone-masonry"
        faqItems={faqItems}
        serviceSchema={{ name: "Stone Masonry & Installation", description: "Custom natural and cultured stone installation including fireplaces, veneers, accent walls, and outdoor features in McHenry and Lake County, Illinois.", url: "/stone-masonry", estimatedCost: "15-45 per square foot", serviceOutput: "Custom stone installation — veneer, fireplace, retaining wall, or accent feature", howToSteps: stoneMasonryHowTo.howToSteps, howToName: stoneMasonryHowTo.howToName }}
        reviews={getReviewsByService("Stone Masonry")}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/60 z-10"></div>
          <img 
            src={heroImage} 
            alt="Natural stone veneer installation on home exterior in Lake Forest IL" 
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Home className="h-4 w-4" />
              Elevate Your Property's Value
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Custom <span>Stone Masonry</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Transform your home or business with the timeless beauty of natural and manufactured stone. From stunning exterior facades to custom interior fireplaces, we bring your vision to life with master craftsmanship.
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

      <QuickAnswerBlock {...stoneMasonryQuickAnswer} />


      {/* Comprehensive Services Section */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-foreground">Comprehensive Stone Solutions</h2>
            <p className="text-xl text-slate-600">
              Whether you are building new construction, remodeling, or creating an outdoor living space, our master masons have the expertise to handle any custom stone project.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Exterior Stone Veneer",
                desc: "Upgrade your home's curb appeal with natural or cultured stone facades, wainscoting, and accent walls that withstand harsh Illinois winters.",
                icon: Home
              },
              {
                title: "Custom Fireplaces",
                desc: "Create a stunning focal point in your living room or outdoor patio. We build and face custom fireplaces, hearths, and chimneys.",
                icon: Flame
              },
              {
                title: "Outdoor Kitchens",
                desc: "Elevate your backyard with custom stone BBQ islands, pizza ovens, and built-in seating walls for the ultimate entertainment space.",
                icon: Trees
              },
              {
                title: "Pillars & Columns",
                desc: "Add grand entrances and structural elegance to your property with solid stone or stone-veneered columns, pillars, and mailboxes.",
                icon: ImageIcon
              }
            ].map((step, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 p-8 rounded-2xl relative overflow-hidden group hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                <div className="bg-primary/10 text-primary w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Natural vs Manufactured Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 border-4 border-primary/30 z-10 rounded-xl pointer-events-none"></div>
              <img 
                src={culturedStoneImg} 
                alt="Cultured stone fireplace installation in Barrington IL home" 
                className="w-full h-auto aspect-[4/3] object-cover"
                loading="lazy"
                decoding="async"
                width="600"
                height="450"
              />
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Choosing the Right Stone for Your Project
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                RCC Masonry & Concrete works with both high-end natural stone and premium manufactured (cultured) stone. We can help you decide which material best fits your budget, structural requirements, and aesthetic goals.
              </p>
              
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-bold text-primary mb-2 flex items-center gap-2">
                    <Hammer className="h-5 w-5" /> Natural Stone
                  </h3>
                  <p className="text-slate-600">Quarried directly from the earth, natural stone offers unmatched durability and an entirely unique color profile. It is the premium choice for longevity and authentic texture, though it requires stronger structural support due to its weight.</p>
                </div>
                
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-bold text-primary mb-2 flex items-center gap-2">
                    <ImageIcon className="h-5 w-5" /> Cultured (Manufactured) Stone
                  </h3>
                  <p className="text-slate-600">Cast in molds taken from carefully selected natural stones, manufactured stone looks incredibly realistic but is significantly lighter and often more budget-friendly. It's an excellent choice for remodeling projects where adding heavy structural footings isn't feasible.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-6">
                Why Choose Stone for Your Property?
              </h2>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                Stone is the ultimate building material. Unlike wood or vinyl siding that fades, rots, or requires constant maintenance, high-quality stonework lasts for generations.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Incredible Return on Investment (ROI) for property value",
                  "Virtually zero maintenance required after installation",
                  "Exceptional durability against extreme weather conditions",
                  "Completely unique, natural aesthetic—no two stones are identical",
                  "Excellent natural insulation properties"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1 bg-primary p-1 rounded-full text-white shrink-0">
                      <CheckCircle2 className="h-4 w-4" />
                    </div>
                    <span className="font-medium text-slate-200">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 border-4 border-primary/30 z-10 rounded-xl pointer-events-none"></div>
              <img 
                src={featureImage} 
                alt="Custom natural stone fireplace surround in Libertyville IL" 
                className="w-full h-auto aspect-square object-cover"
                loading="lazy"
                decoding="async"
                width="600"
                height="600"
              />
            </div>
          </div>
        </div>
      </section>

      <ProudlyServingSection serviceName="Stone Masonry" />

      {/* Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Ready to Start Your Stone Project?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Contact us today to discuss your vision. We'll help you select the perfect stone profile, explain your options, and provide a detailed, no-obligation estimate.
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We source premium natural and manufactured stone products to deliver lasting beauty and structural integrity for every project.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Natural Limestone", desc: "A classic, warm-toned stone quarried regionally in the Midwest. Extremely durable and ideal for exterior facades, retaining walls, and fireplace surrounds." },
              { name: "Flagstone", desc: "Flat, naturally split stone perfect for patios, walkways, and stepping stones. Available in earth tones ranging from buff and gold to blue-gray." },
              { name: "Cultured (Manufactured) Stone", desc: "Lightweight, cast stone veneer molded from real stone profiles. About 50% lighter than natural stone, making it ideal for remodeling and interior applications." },
              { name: "Thin Stone Veneer", desc: "A slimmed-down natural or manufactured stone panel that adheres directly to walls without structural ledges. Perfect for accent walls and fireplaces." },
              { name: "Type S Mortar", desc: "A high-strength Portland-based mortar used for setting and bonding stone. Provides excellent adhesion and weather resistance for outdoor installations." },
              { name: "Stone Sealers", desc: "Breathable, penetrating sealers that protect porous stones like limestone and sandstone from moisture absorption, staining, and freeze-thaw damage." }
            ].map((mat, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-xl border border-slate-200" data-testid={`material-card-${i}`}>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{mat.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{mat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Stone Masonry Applications</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">From dramatic exterior transformations to cozy indoor features, here are the most popular stone projects we complete for homeowners in Northern Illinois.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Exterior Accent Walls", detail: "Adding natural or cultured stone to the front facade, entryway, or gable ends to dramatically boost curb appeal and property value." },
              { issue: "Custom Fireplaces", detail: "Building or refacing indoor and outdoor fireplaces with natural stone or stacked stone veneer for a stunning architectural focal point." },
              { issue: "Retaining Walls", detail: "Constructing functional and beautiful stone retaining walls to manage sloped terrain, prevent erosion, and create tiered landscaping." },
              { issue: "Outdoor Kitchens & BBQ Islands", detail: "Designing and building stone-clad outdoor cooking areas complete with countertops, built-in grills, and seating walls." },
              { issue: "Stone Pillars & Columns", detail: "Adding grand stone columns at driveways, entryways, and porches for a distinguished, high-end architectural element." },
              { issue: "Stone Mailboxes & Address Markers", detail: "Custom-built stone mailbox enclosures and address columns that add a polished finishing touch to your property's streetscape." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm" data-testid={`application-card-${i}`}>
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for stone masonry projects in the McHenry and Lake County area. Every project receives a free, detailed estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Natural Stone Veneer (Exterior)", range: "$25 - $45/sq ft", note: "Full-thickness natural stone installed on exterior walls with proper structural support." },
              { service: "Cultured Stone Veneer", range: "$15 - $30/sq ft", note: "Lightweight manufactured stone installed on interior or exterior surfaces." },
              { service: "Custom Stone Fireplace", range: "$3,000 - $10,000+", note: "Full stone fireplace surround including hearth and mantel — varies by size and stone type." },
              { service: "Stone Retaining Wall", range: "$30 - $55/sq ft", note: "Structural natural stone retaining walls including drainage and base preparation." },
              { service: "Outdoor Kitchen / BBQ Island", range: "$5,000 - $15,000+", note: "Custom stone-clad outdoor cooking areas with countertops and built-in features." },
              { service: "Stone Pillars & Columns", range: "$1,500 - $4,000 each", note: "Freestanding stone pillars for driveways, porches, and entryways." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200" data-testid={`cost-card-${i}`}>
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
            <p className="text-lg text-slate-600">Everything you need to know about stone masonry.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about stone masonry.</p>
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
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Custom Brick Veneer Installation</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Masonry Repair</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">All Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Stone Mason in Crystal Lake, IL</Link></li>
                <li><Link href="/service-area/libertyville" className="text-slate-600 hover:text-primary transition-colors">Stone Masonry Services in Libertyville, IL</Link></li>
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
      <RelatedReading slugs={["brick-vs-stone-veneer-illinois", "lime-mortar-vs-portland-cement-historic-brick", "how-to-prepare-masonry-for-winter-illinois"]} />

      <Footer />
    </div>
  );
}