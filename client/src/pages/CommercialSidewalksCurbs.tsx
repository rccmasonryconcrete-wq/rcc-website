import { Phone, CheckCircle2, ChevronDown, Shield, Ruler, AlertTriangle } from "lucide-react";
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
import { commercialSidewalksCurbsFaqItems as faqItems } from "@/data/faqData";

export default function CommercialSidewalksCurbs() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Commercial Sidewalks & Curbs | McHenry & Lake County, IL"
        description="Commercial sidewalk & curb installation in McHenry & Lake County, IL. ADA-compliant walkways, curb & gutter, trip hazard repair for commercial properties. Call (224) 441-5284."
        canonical="/commercial-sidewalks-curbs"
        faqItems={faqItems}
        serviceSchema={{ name: "Commercial Sidewalks & Curbs", description: "ADA-compliant commercial sidewalk installation, curb and gutter replacement, trip hazard repair, and concrete apron construction for commercial properties in McHenry and Lake County, Illinois.", url: "/commercial-sidewalks-curbs" }}
        reviews={getReviewsByService("Commercial Concrete")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_large_driveway_pour.webp" alt="Commercial sidewalk and curb concrete installation in Grayslake IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 max-w-4xl">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Commercial Concrete Services</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-6" data-testid="text-hero-heading">
            Commercial Sidewalks <span>& Curbs</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium">
            ADA-compliant commercial sidewalks, curb and gutter installation, and trip hazard repair for commercial properties throughout McHenry and Lake County, IL.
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
          <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 text-center mb-6">Commercial Sidewalk & Curb Services</h2>
          <p className="text-lg text-slate-600 text-center mb-16 max-w-3xl mx-auto">
            Safe, accessible walkways and curbing are critical for commercial properties — not just for appearance, but for liability protection. Trip hazards, ADA violations, and deteriorated curbing expose property owners to lawsuits and municipal fines.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Ruler className="h-8 w-8 text-primary" />, title: "Sidewalk Installation", desc: "New commercial sidewalk pours with proper base preparation, reinforcement, ADA-compliant slopes, and durable broom or decorative finishes." },
              { icon: <Shield className="h-8 w-8 text-primary" />, title: "ADA Ramp Construction", desc: "Fully compliant curb ramps with proper slopes, detectable warning surfaces, and level landings. Designed to meet or exceed current ADA standards." },
              { icon: <AlertTriangle className="h-8 w-8 text-primary" />, title: "Trip Hazard Removal", desc: "Section replacement, concrete grinding, and leveling to eliminate trip hazards before they become lawsuits. Fast turnaround to minimize business disruption." },
              { icon: <CheckCircle2 className="h-8 w-8 text-primary" />, title: "Curb & Gutter", desc: "New curb and gutter installation, replacement of damaged sections, and transition curbing for parking lot entrances and exits." },
              { icon: <Ruler className="h-8 w-8 text-primary" />, title: "Concrete Aprons", desc: "Driveway aprons and loading zone transitions built to handle heavy vehicle traffic with proper thickness and reinforcement." },
              { icon: <Shield className="h-8 w-8 text-primary" />, title: "Decorative Walkways", desc: "Stamped, colored, and exposed aggregate sidewalks for properties that want enhanced curb appeal with commercial-grade durability." },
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
          <h2 className="text-3xl font-black font-heading text-slate-900 text-center mb-6">ADA Compliance Is Not Optional</h2>
          <p className="text-slate-600 text-center mb-10 max-w-3xl mx-auto text-lg">
            Commercial properties must comply with ADA accessibility standards. Non-compliance exposes you to lawsuits, Department of Justice complaints, and municipal fines. We design every commercial sidewalk project to meet or exceed current standards.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Maximum 2% cross-slope on walkways",
              "Maximum 5% running slope (or ramp requirements apply)",
              "Detectable warning surfaces at all curb ramps",
              "Minimum 36-inch clear width (48-inch preferred)",
              "Smooth transitions — no lips greater than 1/4 inch",
              "Level landings at top and bottom of ramps",
              "Proper signage at accessible routes",
              "Accessible routes from parking to building entrances"
            ].map((req, i) => (
              <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span className="text-slate-700 font-medium">{req}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl font-black font-heading text-slate-900 text-center mb-6">Commercial Sidewalk Pricing</h2>
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-300">
                  <th className="pb-3 text-slate-900 font-bold">Service</th>
                  <th className="pb-3 text-slate-900 font-bold">Cost Range</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-b border-slate-200"><td className="py-3">Standard sidewalk (broom finish)</td><td className="py-3">$8 – $14 / sq ft</td></tr>
                <tr className="border-b border-slate-200"><td className="py-3">Decorative / stamped sidewalk</td><td className="py-3">$12 – $20 / sq ft</td></tr>
                <tr className="border-b border-slate-200"><td className="py-3">ADA curb ramp (per location)</td><td className="py-3">$2,000 – $5,000</td></tr>
                <tr className="border-b border-slate-200"><td className="py-3">Curb & gutter replacement</td><td className="py-3">$15 – $30 / linear ft</td></tr>
                <tr className="border-b border-slate-200"><td className="py-3">Trip hazard grinding</td><td className="py-3">$50 – $200 / section</td></tr>
                <tr><td className="py-3">Concrete apron (driveway entrance)</td><td className="py-3">$2,000 – $6,000</td></tr>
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
              { title: "Parking Lot Concrete", link: "/parking-lot-concrete" },
              { title: "Commercial Concrete Contractor", link: "/commercial-concrete-contractor" },
              { title: "Commercial Retaining Walls", link: "/commercial-retaining-walls" },
              { title: "Loading Dock Concrete", link: "/loading-dock-concrete" },
              { title: "Industrial Concrete Slabs", link: "/industrial-concrete-slabs" },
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
          <h2 className="text-3xl font-black font-heading mb-4">Get a Free Commercial Sidewalk Estimate</h2>
          <p className="text-white/80 mb-8 text-lg">ADA-compliant sidewalks, curbs, and walkways built right the first time. Free estimates and transparent pricing.</p>
          <Button className="bg-white text-primary hover:bg-slate-100 font-bold px-8 h-12 text-lg" asChild>
            <a href="tel:224-441-5284" data-testid="btn-footer-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
          </Button>
        </div>
      </section>
      <BuildStandardSection variant="commercial-sidewalks-curbs" />

      <ProudlyServingSection serviceName="Commercial Sidewalks & Curbs" />

      <Footer />
    </div>
  );
}
