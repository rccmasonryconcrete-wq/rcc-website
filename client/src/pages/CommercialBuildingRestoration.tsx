import { Phone, CheckCircle2, ChevronDown, Building2, Shield, Hammer } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { commercialBuildingRestorationFaqItems as faqItems } from "@/data/faqData";

export default function CommercialBuildingRestoration() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Commercial Building Restoration | McHenry & Lake County, IL"
        description="Expert commercial building restoration in McHenry & Lake County, IL. Full-facade tuckpointing, brick replacement, lintel repair & parapet rebuilds. Licensed contractor. Call (224) 441-5284."
        canonical="/commercial-building-restoration"
        faqItems={faqItems}
        serviceSchema={{ name: "Commercial Building Restoration", description: "Full-facade commercial building restoration including tuckpointing, brick replacement, lintel repair, parapet wall rebuilds, and historic masonry restoration in McHenry and Lake County, Illinois.", url: "/commercial-building-restoration" }}
        reviews={getReviewsByService("Commercial Masonry")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/tuckpointing_brick_1.webp" alt="Commercial building brick restoration and tuckpointing in McHenry County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 max-w-4xl">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Commercial Masonry Services</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-6" data-testid="text-hero-heading">
            Commercial Building <span>Restoration</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium">
            Full-facade masonry restoration for commercial buildings. Expert tuckpointing, brick replacement, lintel repair, and historic preservation — protecting your building's value and structural integrity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-lg" asChild>
              <a href="tel:224-441-5284" data-testid="btn-hero-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
            </Button>
            <Button className="bg-white/10 border-2 border-white/30 hover:bg-white/20 text-white font-bold text-lg px-8 h-14" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer">Get Free Estimate</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 text-center mb-6">Complete Building Envelope Restoration</h2>
          <p className="text-lg text-slate-600 text-center mb-16 max-w-3xl mx-auto">
            Your commercial building's masonry is its first line of defense against the elements — and its most visible asset. When mortar deteriorates, bricks crack, and lintels fail, water infiltration causes exponentially more damage with every season. Our restoration process addresses every element of your building envelope.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Hammer className="h-8 w-8 text-primary" />, title: "Full-Facade Tuckpointing", desc: "Complete mortar joint removal and replacement across entire building facades. We match mortar color, profile, and type to your building's original specifications." },
              { icon: <Building2 className="h-8 w-8 text-primary" />, title: "Brick Replacement & Repair", desc: "Individual damaged brick replacement with matching brick sourced from salvage yards or specialty manufacturers. Seamless integration with existing brickwork." },
              { icon: <Shield className="h-8 w-8 text-primary" />, title: "Lintel & Beam Repair", desc: "Corroded steel lintel removal and replacement above windows, doors, and openings. Prevents cascading brick failure from rusted, expanding steel." },
              { icon: <CheckCircle2 className="h-8 w-8 text-primary" />, title: "Parapet Wall Rebuilds", desc: "Full parapet wall reconstruction including proper coping, flashing, and waterproofing. Stops the water infiltration that parapet failures cause." },
              { icon: <Shield className="h-8 w-8 text-primary" />, title: "Waterproofing & Sealing", desc: "Breathable masonry sealant application after restoration to prevent moisture penetration while allowing trapped moisture to escape." },
              { icon: <Building2 className="h-8 w-8 text-primary" />, title: "Historic Preservation", desc: "Lime mortar matching, historic brick sourcing, and period-appropriate restoration techniques for buildings with historic significance." },
            ].map((service, i) => (
              <div key={i} className="bg-slate-50 p-6 rounded-xl border border-slate-200" data-testid={`card-service-${i}`}>
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 font-heading">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-t border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl font-black font-heading text-slate-900 text-center mb-12">Property Types We Restore</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Office Buildings", "Retail Centers", "Strip Malls", "Warehouses",
              "Churches & Schools", "Municipal Buildings", "Apartment Complexes", "Historic Buildings",
              "Medical Facilities", "Restaurant Buildings", "Industrial Facilities", "HOA Properties"
            ].map((type, i) => (
              <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span className="font-semibold text-slate-800">{type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl font-black font-heading text-slate-900 text-center mb-12">Why Commercial Buildings Deteriorate</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-slate-600 leading-relaxed mb-4">
                Northern Illinois commercial buildings face relentless assault from freeze-thaw cycles, wind-driven rain, road salt splash, and UV exposure. When mortar joints deteriorate, water penetrates behind the brick veneer and accelerates damage to the structural wall, insulation, and interior finishes.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Deferred maintenance compounds exponentially — what starts as a $10,000 tuckpointing job becomes a $100,000+ wall reconstruction in just a few years. Our phased restoration approach lets you address the most critical areas first while planning for complete restoration over time.
              </p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-4 font-heading">Warning Signs Your Building Needs Restoration</h3>
              <ul className="space-y-3">
                {[
                  "Crumbling or missing mortar joints",
                  "Spalling or cracked brick faces",
                  "White efflorescence deposits on walls",
                  "Cracking above windows or doors (lintel failure)",
                  "Water stains on interior walls",
                  "Bowing or leaning wall sections",
                  "Loose or fallen bricks"
                ].map((sign, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {faqItems.length > 0 && (
        <section className="py-16 bg-slate-50 border-t border-slate-200">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2 className="text-3xl font-black text-slate-900 font-heading text-center mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqItems.map((faq, i) => (
                <div key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <button className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors" onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} data-testid={`btn-faq-toggle-${i}`}>
                    <span className="font-bold text-slate-900 pr-4">{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {expandedFaq === i && (
                    <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-white mb-8 font-heading text-center">Related Commercial Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Commercial Masonry Contractor", link: "/commercial-masonry-contractor" },
              { title: "Brick Building Repair", link: "/brick-building-repair" },
              { title: "Tuckpointing Contractor", link: "/tuckpointing-contractor" },
              { title: "Apartment Building Masonry", link: "/apartment-building-masonry-repair" },
              { title: "Assisted Living Masonry", link: "/assisted-living-masonry-contractor" },
              { title: "All Commercial Services", link: "/commercial-services" },
            ].map((s, i) => (
              <Link key={i} href={s.link} className="bg-white/10 hover:bg-white/20 rounded-lg p-4 text-white font-semibold text-center transition-colors border border-white/10">
                {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl font-black font-heading mb-4">Get a Free Building Assessment</h2>
          <p className="text-white/80 mb-8 text-lg">We provide comprehensive building envelope assessments with honest recommendations and transparent pricing. No obligation, no pressure.</p>
          <Button className="bg-white text-primary hover:bg-slate-100 font-bold px-8 h-12 text-lg" asChild>
            <a href="tel:224-441-5284" data-testid="btn-footer-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
          </Button>
        </div>
      </section>
      <ProudlyServingSection serviceName="Commercial Building Restoration" />

      <Footer />
    </div>
  );
}
