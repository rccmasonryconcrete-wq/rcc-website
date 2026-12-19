import { Phone, CheckCircle2, ChevronDown, Shield, AlertTriangle, Building2 } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { commercialFoundationRepairFaqItems as faqItems } from "@/data/faqData";

export default function CommercialFoundationRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Commercial Foundation Repair | McHenry & Lake County, IL"
        description="Commercial foundation repair in McHenry & Lake County, IL. Crack injection, wall stabilization, carbon fiber reinforcement & waterproofing for commercial buildings. Call (224) 441-5284."
        canonical="/commercial-foundation-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Commercial Foundation Repair", description: "Commercial foundation repair including crack injection, carbon fiber reinforcement, wall stabilization, waterproofing, and structural repair for commercial properties in McHenry and Lake County, Illinois.", url: "/commercial-foundation-repair" }}
        reviews={getReviewsByService("Foundation Repair")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_cracked_brick.webp" alt="Commercial foundation repair and structural crack fixing in Lake County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 max-w-4xl">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Commercial Foundation Services</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-6" data-testid="text-hero-heading">
            Commercial Foundation <span>Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium">
            Structural foundation repair for commercial buildings. Expert crack injection, carbon fiber reinforcement, wall stabilization, and waterproofing — keeping your commercial property safe and dry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-lg" asChild>
              <a href="tel:224-441-5284" data-testid="btn-hero-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
            </Button>
            <Button className="bg-white/10 border-2 border-white/30 hover:bg-white/20 text-white font-bold text-lg px-8 h-14" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer">Get Free Assessment</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 text-center mb-6">Commercial Foundation Repair Services</h2>
          <p className="text-lg text-slate-600 text-center mb-16 max-w-3xl mx-auto">
            Commercial foundation problems threaten your building's structural integrity, your tenants' safety, and your property value. Our experienced team diagnoses the root cause and implements lasting repairs — not temporary patches.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Shield className="h-8 w-8 text-primary" />, title: "Crack Injection", desc: "Epoxy and polyurethane injection to seal foundation cracks, stop water infiltration, and restore structural continuity. Effective for poured concrete and block foundations." },
              { icon: <Building2 className="h-8 w-8 text-primary" />, title: "Carbon Fiber Reinforcement", desc: "High-strength carbon fiber straps bonded to foundation walls to arrest bowing and prevent further movement. Non-invasive, permanent solution for lateral pressure damage." },
              { icon: <AlertTriangle className="h-8 w-8 text-primary" />, title: "Wall Stabilization", desc: "Steel I-beam bracing and wall anchor systems to stabilize bowing or leaning foundation walls. Adjustable systems that can gradually straighten walls over time." },
              { icon: <CheckCircle2 className="h-8 w-8 text-primary" />, title: "Block Wall Tuckpointing", desc: "Mortar joint restoration on block foundation walls to prevent water infiltration and restore structural integrity. Critical for older commercial buildings with block foundations." },
              { icon: <Shield className="h-8 w-8 text-primary" />, title: "Waterproofing Systems", desc: "Interior and exterior waterproofing including drain tile systems, sump pump installation, and vapor barriers. Complete moisture management for commercial basements and lower levels." },
              { icon: <Building2 className="h-8 w-8 text-primary" />, title: "Structural Rebuilds", desc: "Partial or full foundation wall reconstruction for severely damaged sections. Engineered solutions with licensed structural engineer coordination and stamped documentation." },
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
          <h2 className="text-3xl font-black font-heading text-slate-900 text-center mb-6">Warning Signs of Commercial Foundation Problems</h2>
          <p className="text-slate-600 text-center mb-10 max-w-3xl mx-auto text-lg">
            Foundation issues in commercial buildings compound quickly and can threaten occupant safety. If you notice any of these signs, schedule a professional assessment immediately.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Horizontal cracks in foundation walls",
              "Stair-step cracking in block foundations",
              "Water seeping into basement or lower level",
              "Bowing or leaning foundation walls",
              "Doors and windows sticking or misaligned",
              "Uneven or sloping floors",
              "Gaps between walls and floor slab",
              "Cracks in interior drywall above doorways",
              "Efflorescence (white deposits) on foundation"
            ].map((sign, i) => (
              <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                <AlertTriangle className="h-5 w-5 text-primary shrink-0" />
                <span className="text-slate-700 font-medium">{sign}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl font-black font-heading text-slate-900 text-center mb-6">Commercial Foundation Repair Costs</h2>
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-300">
                  <th className="pb-3 text-slate-900 font-bold">Repair Type</th>
                  <th className="pb-3 text-slate-900 font-bold">Cost Range</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b border-slate-200"><td className="py-3">Crack injection (per crack)</td><td className="py-3">$300 – $800</td></tr>
                <tr className="border-b border-slate-200"><td className="py-3">Carbon fiber reinforcement (per wall)</td><td className="py-3">$3,000 – $8,000</td></tr>
                <tr className="border-b border-slate-200"><td className="py-3">Wall anchor system (per wall)</td><td className="py-3">$3,500 – $10,000</td></tr>
                <tr className="border-b border-slate-200"><td className="py-3">Block wall tuckpointing (per sq ft)</td><td className="py-3">$8 – $15</td></tr>
                <tr className="border-b border-slate-200"><td className="py-3">Interior drain tile system</td><td className="py-3">$6,000 – $20,000</td></tr>
                <tr className="border-b border-slate-200"><td className="py-3">Sump pump installation</td><td className="py-3">$1,500 – $4,000</td></tr>
                <tr><td className="py-3">Partial wall rebuild</td><td className="py-3">$10,000 – $30,000+</td></tr>
              </tbody>
            </table>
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
              { title: "Foundation Repair Contractor", link: "/foundation-repair-contractor" },
              { title: "Commercial Masonry Contractor", link: "/commercial-masonry-contractor" },
              { title: "Commercial Building Restoration", link: "/commercial-building-restoration" },
              { title: "Commercial Concrete Contractor", link: "/commercial-concrete-contractor" },
              { title: "Warehouse Concrete Floors", link: "/warehouse-concrete-floors" },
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
          <h2 className="text-3xl font-black font-heading mb-4">Get a Free Foundation Assessment</h2>
          <p className="text-white/80 mb-8 text-lg">Honest foundation assessments with no obligation. We'll tell you what's structural, what's cosmetic, and what can wait.</p>
          <Button className="bg-white text-primary hover:bg-slate-100 font-bold px-8 h-12 text-lg" asChild>
            <a href="tel:224-441-5284" data-testid="btn-footer-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
          </Button>
        </div>
      </section>
      <ProudlyServingSection serviceName="Commercial Foundation Repair" />

      <Footer />
    </div>
  );
}
