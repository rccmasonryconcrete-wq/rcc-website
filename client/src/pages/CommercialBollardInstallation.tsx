import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Building2, ChevronDown, ShieldCheck } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { commercialBollardFaqItems as faqItems } from "@/data/faqData";

export default function CommercialBollardInstallation() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Commercial Bollard Installation | McHenry & Lake County, IL"
        description="Flat-rate commercial bollard installation & repair in McHenry & Lake County, IL. Schedule 40/80 steel posts set in code-compliant concrete footings for storefronts, parking lots, loading docks & fuel stations. Call (224) 441-5284."
        canonical="/commercial-bollard-installation"
        faqItems={faqItems}
        serviceSchema={{ name: "Commercial Bollard Installation & Repair", description: "Flat-rate commercial bollard installation and repair using Schedule 40/80 steel pipe set in code-compliant concrete footings for storefronts, parking lots, loading docks, drive-thrus, and fuel stations in McHenry and Lake County, Illinois.", url: "/commercial-bollard-installation" }}
        reviews={getReviewsByService("Commercial Concrete")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_commercial_concrete_repair.webp" alt="Commercial steel bollard installation protecting a storefront in McHenry County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <ShieldCheck className="h-4 w-4" />
              Flat-Rate Bollard Installation
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Commercial <span>Bollard Install & Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Protect your storefront, parking lot, loading dock, and fuel pumps with steel-and-concrete safety bollards. RCC installs new bollards and repairs bent or damaged ones at a transparent flat rate across McHenry and Lake County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#flat-rate" data-testid="btn-hero-learn">
                  See Flat-Rate Pricing
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/rcc_commercial_foundation_pier.webp" alt="Concrete-filled steel pipe bollard set in a deep footing at a commercial property in Crystal Lake IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Steel pipe bollards set in reinforced concrete footings</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Bollards That Stop Vehicle Damage Before It Starts
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                A single vehicle strike can shatter a storefront, take out a gas pump, or shut down a loading dock for days. Properly installed safety bollards — steel pipe set in deep concrete footings — absorb impact and keep cars, trucks, and forklifts away from the assets that matter. RCC installs bollards that look clean and do their job for decades.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Whether you need a row of bollards in front of a new retail build-out or you're replacing a bent post that took a hit, we bring the concrete and steel expertise to do it right — and we price it as a simple flat rate so there are no surprises.
              </p>

              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Where Bollards Protect You:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Storefront glass, entrances, and ATM/kiosk areas",
                    "Parking lots, drive aisles, and pedestrian walkways",
                    "Loading docks, dock doors, and warehouse corners",
                    "Drive-thru lanes, menu boards, and pickup windows",
                    "Fuel station pumps, propane cages, and utility meters"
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

      <section id="flat-rate" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Simple Flat-Rate Installation</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Per-bollard pricing so facility owners and property managers can budget with confidence. Multi-bollard projects qualify for volume pricing.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Standard Bollard", price: "$450", per: "per bollard installed", desc: "4\" or 6\" Schedule 40 steel pipe, concrete-filled, set in a code-depth footing with a primed safety-yellow finish. Ideal for storefronts and walkways." },
              { name: "Heavy-Duty Bollard", price: "$650", per: "per bollard installed", desc: "6\" or 8\" Schedule 80 steel pipe with deeper embedment and a larger footing for high-impact areas like loading docks and drive aisles." },
              { name: "Repair / Replacement", price: "From $375", per: "per bollard", desc: "Remove and reset bent or struck bollards, re-pour failed footings, straighten or swap damaged posts, and refresh sleeves or paint." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col p-8 bg-white rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 text-xl mb-2">{item.name}</h3>
                <div className="text-primary font-black text-3xl">{item.price}</div>
                <div className="text-slate-500 text-sm mb-4">{item.per}</div>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-white border border-slate-200 rounded-xl p-8">
            <h3 className="font-bold text-slate-900 text-lg mb-4 flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-primary" /> Every Flat-Rate Install Includes</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Core drilling or excavation of the footing",
                "Steel pipe, concrete fill, and footing concrete",
                "Setting posts plumb to a consistent height",
                "Concrete crown to shed water from the footing",
                "Primer and safety-yellow finish coat",
                "Full site cleanup and debris haul-away"
              ].map((inc, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm font-medium">{inc}</span>
                </div>
              ))}
            </div>
            <p className="text-slate-500 text-sm mt-6">Pricing shown is typical for standard installs; final flat rate depends on site access, surface type (asphalt, concrete, or soil), bollard count, and any decorative sleeve or removable-post options. Call for an exact quote.</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Concrete & Steel Specifications</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We build bollards to meet common commercial code expectations for steel schedule, footing depth, and concrete strength.</p>
          <div className="space-y-4">
            {[
              { spec: "Steel Pipe — Standard", detail: "Schedule 40 steel pipe, 4\"–6\" outside diameter", value: "Sch. 40", label: "Pipe Schedule" },
              { spec: "Steel Pipe — Heavy-Duty", detail: "Schedule 80 steel pipe, 6\"–8\" diameter for high-impact zones", value: "Sch. 80", label: "Pipe Schedule" },
              { spec: "Footing Depth", detail: "Concrete footing typically 36\"+ deep, sized below the local frost line", value: "36\"+", label: "Footing Depth" },
              { spec: "Embedment", detail: "Post embedded a minimum of one-third of its exposed height into the footing", value: "≥ 1/3", label: "Embedded" },
              { spec: "Footing Diameter", detail: "12\"–24\" diameter footing depending on bollard size and impact rating", value: "12–24\"", label: "Footing Dia." },
              { spec: "Concrete Strength", detail: "Footing and concrete fill poured at 4,000–5,000 PSI, air-entrained for freeze-thaw durability", value: "4–5k PSI", label: "Mix Strength" },
              { spec: "Concrete Fill", detail: "Steel pipe filled solid with concrete and capped with a domed crown to shed water", value: "Solid", label: "Pipe Fill" },
              { spec: "Reinforcement", detail: "Rebar dowels added in the footing for heavy-duty and high-traffic installations", value: "Rebar", label: "Where Needed" },
              { spec: "Finish & Sleeve", detail: "Primer plus safety-yellow paint, or impact-resistant plastic sleeve covers in custom colors", value: "Options", label: "Protection" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900">{item.spec}</h3>
                  <p className="text-slate-500 text-sm">{item.detail}</p>
                </div>
                <div className="text-center mt-2 sm:mt-0 sm:ml-6">
                  <div className="text-primary font-black text-lg">{item.value}</div>
                  <div className="text-slate-500 text-xs">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm mt-8">Specifications reflect common commercial standards. Exact dimensions and reinforcement are confirmed against your local building department and insurance or franchise requirements before installation.</p>
        </div>
      </section>

      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Bollard Process</h2>
            <p className="text-xl text-slate-600">
              A clean, predictable three-step process that gets your bollards in the ground and your property protected fast.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Site Review & Flat-Rate Quote",
                desc: "We confirm bollard locations, check for underground utilities, evaluate the surface type, and lock in a per-bollard flat rate. You know the count, the spec, and the price before we start.",
                icon: Hammer
              },
              {
                title: "2. Footings & Steel Set",
                desc: "We core-drill or excavate each footing below the frost line, set the steel pipe plumb to a consistent height, add rebar where needed, and pour the footing and concrete fill in one trip.",
                icon: ShieldAlert
              },
              {
                title: "3. Finish & Cleanup",
                desc: "We crown each footing to shed water, prime and paint to safety-yellow (or fit protective sleeves), and haul away all debris so your lot is open and clean.",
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

      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-3 font-heading text-center">Bollard Installation by City</h2>
          <p className="text-center text-slate-600 mb-8 max-w-2xl mx-auto">We install and repair commercial safety bollards for businesses across McHenry &amp; Lake County. Cities we serve include:</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[
              "Crystal Lake", "McHenry", "Algonquin", "Lake in the Hills", "Huntley", "Woodstock",
              "Gurnee", "Waukegan", "Grayslake", "Libertyville", "Mundelein", "Round Lake"
            ].map((c) => {
              const slug = c.toLowerCase().replace(/\s+/g, "-");
              return (
                <div key={c} className="p-3 bg-white rounded-xl border border-slate-200 text-center" data-testid={`text-bollard-city-${slug}`}>
                  <span className="font-bold text-slate-900 text-sm">{c}, IL</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ProudlyServingSection serviceName="Commercial Bollard Installation" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Protect Your Property With Bollards.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            New installs or repairs to damaged posts — get a transparent flat-rate quote for safety bollards at your storefront, lot, dock, or fuel station.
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
            <p className="text-lg text-slate-600">Everything you need to know about commercial bollard installation and repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to discuss your bollard project.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284" data-testid="btn-faq-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Helpful Bollard Guides</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Planning a bollard project? These in-depth guides cover what it costs and how to space and place posts to meet code.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                slug: "how-much-does-commercial-bollard-installation-cost",
                title: "How Much Does Commercial Bollard Installation Cost in 2026?",
                excerpt: "Commercial bollard installation in Northern Illinois typically runs $400–$1,500+ per post installed. Here's a detailed breakdown of what drives the price and how to budget.",
                readTime: "9 min read"
              },
              {
                slug: "bollard-spacing-and-code-requirements-for-storefronts",
                title: "Bollard Spacing & Code Requirements for Storefronts: A 2026 Guide",
                excerpt: "How far apart should storefront bollards be? Learn proper spacing, height, footing depth, and the ADA and fire-code rules Northern Illinois businesses need to know.",
                readTime: "10 min read"
              }
            ].map((article) => (
              <Link key={article.slug} href={`/blog/${article.slug}`}>
                <article className="h-full flex flex-col p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/40 transition-all cursor-pointer" data-testid={`link-bollard-guide-${article.slug}`}>
                  <span className="text-xs font-bold text-primary uppercase tracking-wider mb-3">Guide · {article.readTime}</span>
                  <h3 className="text-xl font-black text-slate-900 mb-3 font-heading leading-snug">{article.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-4 flex-1">{article.excerpt}</p>
                  <span className="text-primary font-bold text-sm inline-flex items-center gap-1">Read the guide →</span>
                </article>
              </Link>
            ))}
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
                <li><Link href="/commercial-concrete-contractor" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-commercial-contractor">Commercial Concrete Contractor</Link></li>
                <li><Link href="/parking-lot-concrete" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-parking-lot">Parking Lot Concrete</Link></li>
                <li><Link href="/loading-dock-concrete" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-loading-dock">Loading Dock Concrete</Link></li>
                <li><Link href="/commercial-sidewalks-curbs" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-sidewalks-curbs">Commercial Sidewalks & Curbs</Link></li>
                <li><Link href="/industrial-concrete-slabs" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-industrial-slabs">Industrial Concrete Slabs</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/commercial-services" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-commercial-services">All Commercial Services</Link></li>
                <li><Link href="/commercial-concrete" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-commercial-concrete">Commercial Concrete</Link></li>
                <li><Link href="/commercial-retaining-walls" className="text-slate-600 hover:text-primary transition-colors">Commercial Retaining Walls</Link></li>
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-concrete-repair">Concrete Repair</Link></li>
                <li><Link href="/commercial-masonry-contractor" className="text-slate-600 hover:text-primary transition-colors">Commercial Masonry Contractor</Link></li>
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
      <RelatedReading slugs={["bollard-spacing-and-code-requirements-for-storefronts", "how-much-does-commercial-bollard-installation-cost"]} />

      <Footer />
    </div>
  );
}
