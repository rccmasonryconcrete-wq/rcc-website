import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Building2, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { commercialRetainingWallsFaqItems as faqItems } from "@/data/faqData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function CommercialRetainingWalls() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Commercial Retaining Walls | McHenry & Lake County, IL"
        description="Engineered commercial retaining walls in Northern Illinois. Reinforced concrete, segmental block & natural stone walls built to code with proper drainage. Call (224) 441-5284."
        canonical="/commercial-retaining-walls"
        faqItems={faqItems}
        serviceSchema={{ name: "Commercial Retaining Wall Construction", description: "Engineered commercial retaining walls including reinforced concrete, segmental block, and natural stone walls for commercial properties in McHenry and Lake County, Illinois.", url: "/commercial-retaining-walls" }}
        reviews={getReviewsByService("Commercial Retaining Walls")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/stone_masonry_1.webp" alt="Commercial retaining wall construction with stone masonry in Algonquin IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Engineered for Commercial Use
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Commercial <span>Retaining Walls</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Engineered retaining walls for commercial properties — reinforced concrete, segmental block, and natural stone walls built to code with proper drainage and structural integrity for Northern Illinois businesses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#when-you-need" data-testid="btn-hero-learn">
                  When You Need a Retaining Wall
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="when-you-need" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/stone_masonry_2.webp" alt="Engineered stone retaining wall on commercial property in Huntley IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Engineered retaining walls designed for commercial-grade performance and longevity</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                When You Need a Commercial Retaining Wall
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Commercial retaining walls solve critical site challenges that affect the safety, usability, and value of your property. Whether you're dealing with grade changes, erosion, or need to maximize usable space, a properly engineered retaining wall is the permanent solution.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Unlike residential walls, commercial retaining walls must be engineered to handle greater loads, meet stricter building codes, and include proper drainage systems to prevent hydrostatic pressure buildup that causes wall failure.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Common Commercial Applications:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Grade changes and slope stabilization on commercial sites",
                    "Erosion control along roadways and drainage channels",
                    "Parking lot expansion on sloped or uneven terrain",
                    "Loading area and dock stabilization",
                    "Landscape terracing for commercial developments"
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Types of Retaining Walls We Build</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Each wall type serves different applications — we help you choose the right solution for your site conditions and budget.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Gravity Walls", detail: "Massive concrete or stone walls that rely on their own weight to resist soil pressure. Ideal for walls under 4 feet where simplicity and durability are priorities. No reinforcement steel required." },
              { issue: "Cantilevered Concrete Walls", detail: "Reinforced concrete walls with an engineered footing that uses leverage to resist soil pressure. The most common choice for commercial walls over 4 feet, offering maximum strength and design flexibility." },
              { issue: "Segmental Block Walls", detail: "Interlocking concrete block systems (Allan Block, Versa-Lok, etc.) that create attractive, durable walls with built-in drainage. Excellent for walls up to 6 feet without requiring engineered footings." },
              { issue: "Natural Stone Walls", detail: "Dry-stacked or mortared natural stone walls that combine structural function with premium aesthetics. Perfect for high-visibility commercial properties where appearance matters as much as performance." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm" data-testid={`card-wall-type-${i}`}>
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

      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Engineering & Drainage</h2>
            <p className="text-xl text-slate-600">
              Proper engineering and drainage are the difference between a retaining wall that lasts decades and one that fails within years. Every commercial wall we build includes engineered drainage systems to manage hydrostatic pressure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Structural Engineering",
                desc: "Every commercial retaining wall over 4 feet requires structural engineering. We work with licensed engineers to design walls that account for soil type, surcharge loads, water table, and seismic considerations specific to your site.",
                icon: Hammer
              },
              {
                title: "2. Drainage Systems",
                desc: "We install perforated drain pipe behind every wall, surrounded by clean drainage aggregate and wrapped in filter fabric. Weep holes at the base allow water to escape, preventing the hydrostatic pressure that causes most wall failures.",
                icon: ShieldAlert
              },
              {
                title: "3. Inspection & Compliance",
                desc: "All commercial retaining walls are built to meet local building codes and are ready for municipal inspection. We provide engineering drawings, material certifications, and as-built documentation for your records.",
                icon: CheckCircle2
              }
            ].map((step, i) => (
              <div key={i} className="bg-primary text-primary-foreground border border-primary-foreground/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-primary/95 transition-colors shadow-lg" data-testid={`card-process-${i}`}>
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

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Cost Expectations</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent commercial retaining wall pricing for projects in McHenry and Lake County.</p>
          <div className="space-y-4">
            {[
              { service: "Small Walls (under 4 ft)", range: "$25 - $40/sqft", note: "Gravity or segmental block walls for minor grade changes and landscape retention." },
              { service: "Medium Walls (4-6 ft)", range: "$35 - $55/sqft", note: "Engineered segmental block or poured concrete walls with drainage systems." },
              { service: "Large Walls (6-10 ft)", range: "$50 - $80/sqft", note: "Fully engineered walls with reinforced concrete, geo-grid, and comprehensive drainage." },
              { service: "Engineered Cantilevered Walls", range: "$60 - $100/sqft", note: "Reinforced concrete cantilevered walls with structural engineering and deep footings." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200" data-testid={`card-cost-${i}`}>
                <div>
                  <h3 className="font-bold text-slate-900">{item.service}</h3>
                  <p className="text-slate-500 text-sm">{item.note}</p>
                </div>
                <div className="mt-2 sm:mt-0 text-primary font-black text-xl">{item.range}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm mt-8">Prices are estimates and vary based on wall height, soil conditions, access, and engineering requirements. Contact us for a free, no-obligation quote.</p>
        </div>
      </section>

      <ProudlyServingSection serviceName="Commercial Retaining Walls" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Your Retaining Wall Project Starts Here.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Whether it's a small grade change or a major engineered wall, RCC has the experience, equipment, and engineering relationships to deliver commercial retaining walls built to last.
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
            <p className="text-lg text-slate-600">Everything you need to know about commercial retaining wall construction.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow" data-testid={`faq-item-${i}`}>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about commercial retaining walls.</p>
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
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/stone-masonry" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-related-stone-masonry">Stone Masonry</Link></li>
                <li><Link href="/commercial-concrete" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-related-commercial-concrete">Commercial Concrete</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-related-foundation">Foundation Repair</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-related-masonry-services">All Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-area-grayslake-footer">Retaining Walls in Grayslake, IL</Link></li>
                <li><Link href="/service-area/libertyville" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-area-libertyville-footer">Retaining Walls in Libertyville</Link></li>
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
      <LearnCallout slugs={["retaining-wall-anatomy"]} />
      <Footer />
    </div>
  );
}