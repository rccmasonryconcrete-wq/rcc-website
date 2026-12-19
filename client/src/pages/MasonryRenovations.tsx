import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Paintbrush, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { masonryRenovationsFaqItems as faqItems } from "@/data/faqData";

export default function MasonryRenovations() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Masonry Renovations | McHenry & Lake County, IL"
        description="Masonry renovations — facade updates, brick-to-stone conversions, structural upgrades & exterior makeovers in McHenry & Lake County, IL. Licensed contractor. Free estimates — (224) 441-5284."
        canonical="/masonry-renovations"
        faqItems={faqItems}
        serviceSchema={{ name: "Masonry Renovations", description: "Masonry renovation services including facade updates, brick-to-stone conversions, structural upgrades, and exterior makeovers for residential and commercial properties across McHenry and Lake County, Illinois.", url: "/masonry-renovations" }}
        reviews={getReviewsByService("Masonry Renovations")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/masonry_renovation_1.webp" alt="Masonry facade renovation with stone veneer upgrade in Lake County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Paintbrush className="h-4 w-4" />
              Facade Updates & Exterior Makeovers
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Masonry Renovations</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Transform your property's exterior with professional masonry renovations. From brick-to-stone conversions and facade updates to structural upgrades and complete exterior makeovers for homes and businesses across McHenry and Lake County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <img src="/images/masonry_renovation_1.webp" alt="Brick-to-stone facade conversion on residential home in McHenry County" className="w-full aspect-4/3 object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Complete masonry facade renovations that transform your property's appearance</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Upgrade Your Property's Exterior
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Masonry renovations are one of the most impactful improvements you can make to any property. Whether you're modernizing a dated brick facade, converting to natural stone, or adding architectural details, a masonry renovation increases curb appeal, property value, and structural performance.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                RCC Masonry & Concrete specializes in residential and commercial masonry renovations. We handle everything from partial facade updates and accent wall additions to full exterior makeovers — including structural assessment, material selection, and expert installation.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs It's Time to Renovate:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Outdated or deteriorating brick or block exterior",
                    "Widespread mortar failure or spalling bricks across the facade",
                    "Structural settling causing cracks in walls or foundations",
                    "Desire to convert from brick to stone or update the exterior style",
                    "Commercial building requiring a modern, refreshed appearance"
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

      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Renovation Process</h2>
            <p className="text-xl text-slate-600">
              Every masonry renovation starts with a thorough assessment and ends with a transformed property — built to last and finished to perfection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Assessment & Design",
                desc: "We inspect the existing masonry for structural issues, assess the substrate condition, and work with you to design the renovation — including material selection, color choices, and architectural details.",
                icon: Hammer
              },
              {
                title: "2. Structural Modifications",
                desc: "We address any underlying structural issues — reinforcing walls, repairing foundations, replacing lintels, and preparing the substrate. This ensures the renovation is built on a solid, lasting foundation.",
                icon: ShieldAlert
              },
              {
                title: "3. Finishing & Restoration",
                desc: "The new masonry is installed with precision — whether it's stone veneer, new brick, or a combination. We install flashing, seal joints, and complete final detailing for a flawless, weatherproof result.",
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

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Transform Your Property Today.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            A masonry renovation adds beauty, value, and decades of durability to any home or commercial building. Let our expert masons bring your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call">
                <Phone className="mr-3 h-6 w-6" />
                Call (224) 441-5284
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Every renovation project uses premium materials selected to match your design vision and deliver lasting performance in Illinois weather.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Natural Stone Veneer", desc: "Limestone, fieldstone, bluestone, and ledgestone options for facade conversions — cut and fitted for a natural, timeless appearance." },
              { name: "Manufactured Stone", desc: "Lightweight, cost-effective manufactured stone veneer in dozens of styles and colors, installed over existing masonry or new substrate." },
              { name: "Premium Face Brick", desc: "High-quality clay brick in a wide range of colors and textures for partial or full facade replacements and accent features." },
              { name: "Structural Reinforcement", desc: "Steel lintels, rebar, helical ties, and engineered anchoring systems to strengthen and stabilize the existing structure during renovation." },
              { name: "Waterproof Flashing & Membranes", desc: "Self-adhering and through-wall flashing systems to protect the renovated wall assembly from moisture infiltration." },
              { name: "Color-Matched Mortar", desc: "Custom-colored mortar mixed to match your chosen material for seamless joints and a polished, professional finish." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Renovation Challenges We Solve</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Masonry renovations involve more than cosmetic changes. Here are the challenges we handle on every project in McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Outdated Brick Facade", detail: "Dated 1970s-90s brick can be transformed with a stone veneer overlay or full brick replacement. We prepare the substrate and install the new material for a modern, lasting look." },
              { issue: "Brick-to-Stone Conversion", detail: "Converting a brick exterior to natural or manufactured stone requires proper substrate prep, moisture management, and expert installation to ensure the stone adheres and performs." },
              { issue: "Structural Settling & Cracks", detail: "Before any cosmetic renovation, we address underlying structural issues — repairing foundations, replacing failed lintels, and stabilizing walls to prevent future problems." },
              { issue: "Mismatched Previous Repairs", detail: "Past repairs with wrong brick colors or mortar types look patchy. We remove the mismatched work and renovate with consistent materials for a uniform appearance." },
              { issue: "Commercial Facade Compliance", detail: "Commercial renovations often require code compliance, ADA updates, and municipal approval. We manage the permitting and engineering aspects of commercial facade projects." },
              { issue: "Water Infiltration & Damage", detail: "Renovations often reveal hidden moisture damage. We address water infiltration at its source — installing flashing, weep systems, and waterproof membranes before finishing." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Honest, upfront pricing for masonry renovations in McHenry and Lake County. Every project includes a free on-site estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Partial Facade Update", range: "$3,000 - $10,000", note: "Accent walls, entrance upgrades, or partial stone overlay" },
              { service: "Full Facade Renovation", range: "$10,000 - $40,000", note: "Complete exterior masonry replacement or conversion" },
              { service: "Brick-to-Stone Conversion", range: "$20 - $45 per sq ft", note: "Installed price including demolition, substrate prep, and stone" },
              { service: "Structural Upgrade & Renovation", range: "$5,000 - $20,000", note: "Foundation repair, lintel replacement, and wall stabilization" },
              { service: "Commercial Facade Renovation", range: "$25,000 - $150,000+", note: "Full commercial exterior renovation with engineering and permits" },
              { service: "Accent Feature Addition", range: "$2,000 - $8,000", note: "Stone columns, window surrounds, wainscoting, or decorative details" }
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
            <p className="text-lg text-slate-600">Everything you need to know about masonry renovations.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any questions about masonry renovations.</p>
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
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation & Repair</Link></li>
                <li><Link href="/stone-masonry" className="text-slate-600 hover:text-primary transition-colors">Stone Masonry Services</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Repair & Restoration</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Cary, IL</Link></li>
                <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Masonry Renovations in Round Lake</Link></li>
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
      <ProudlyServingSection serviceName="Masonry Renovations" />

      <Footer />
    </div>
  );
}