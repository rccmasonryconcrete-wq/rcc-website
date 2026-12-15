import { Phone, AlertTriangle, ShieldAlert, Zap, ChevronDown, Hammer, Wrench } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { foundationWallCrackRepairFaqItems as faqItems } from "@/data/faqData";

export default function FoundationWallCrackRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Foundation Wall Crack Repair in McHenry & Lake County, IL"
        description="Cracks in your basement walls? Expert foundation wall crack repair in McHenry & Lake County, IL. Epoxy injection, carbon fiber, wall stabilization. Free estimates — (224) 441-5284."
        canonical="/foundation-wall-crack-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Foundation Wall Crack Repair", description: "Professional foundation wall crack repair including epoxy injection, carbon fiber reinforcement, and wall stabilization in McHenry and Lake County, Illinois.", url: "/foundation-wall-crack-repair" }}
        reviews={getReviewsByService("Foundation Repair")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10"></div>
          <div className="w-full h-full bg-gradient-to-br from-zinc-800/40 to-slate-900/60"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <AlertTriangle className="h-4 w-4" />
              Structural & Water Damage Risk
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg" data-testid="text-page-title">
              Foundation Wall Crack Repair <span className="text-primary">in McHenry & Lake County</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Cracks in your basement walls can mean water intrusion, structural movement, or both. RCC Masonry & Concrete provides professional crack injection, wall reinforcement, and waterproofing to stop leaks and stabilize your foundation permanently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284 Now</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6" data-testid="text-causes-heading">
            What's Causing Cracks in Your Foundation Walls?
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Foundation wall cracks are common in Northern Illinois — but not all cracks are created equal. Understanding the type and cause of your crack determines the right repair approach. Our heavy clay soils expand when saturated and contract when dry, putting enormous lateral pressure on basement walls.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            During spring thaw and heavy rains, hydrostatic pressure from water-logged soil can push against your foundation walls with thousands of pounds of force per square foot. In winter, frozen soil expands even further. This constant pressure cycle causes cracks to form, widen, and eventually lead to wall failure if not addressed.
          </p>

          <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg mb-12">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
              <AlertTriangle className="h-5 w-5" />
              Types of Foundation Wall Cracks:
            </h3>
            <ul className="space-y-3">
              {[
                "Vertical cracks — often shrinkage cracks from original curing, but can indicate settling",
                "Horizontal cracks — serious sign of lateral soil pressure pushing the wall inward",
                "Stair-step cracks in block walls — indicate structural movement and settlement",
                "Diagonal cracks from corners of windows or doors — sign of differential settling",
                "Wide cracks (over 1/4 inch) — structural concern requiring immediate professional evaluation",
                "Cracks with water seepage — water infiltration causing mold, damage, and health concerns"
              ].map((sign, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0"><Zap className="h-3 w-3" /></div>
                  <span className="font-medium text-slate-700">{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 text-center" data-testid="text-urgency-heading">
            Why Foundation Cracks Get Worse Over Time
          </h2>
          <p className="text-lg text-slate-600 mb-12 text-center max-w-3xl mx-auto">
            Foundation cracks are progressive — the forces causing them don't stop, and the damage compounds with every season.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Water Intrusion & Mold", detail: "Even hairline cracks allow water vapor and liquid water into your basement. This creates conditions for mold growth, musty odors, and damage to stored belongings, drywall, and flooring." },
              { issue: "Structural Movement", detail: "Horizontal and stair-step cracks indicate the wall is actively moving under soil pressure. Without reinforcement, these cracks widen and the wall eventually bows inward — potentially leading to collapse." },
              { issue: "Foundation Settling", detail: "Cracks caused by settling get wider over time as the soil beneath the footing continues to erode or compact. Doors and windows start sticking, floors slope, and secondary cracks appear." },
              { issue: "Insect & Radon Entry", detail: "Foundation cracks provide pathways for insects, rodents, and radon gas to enter your home. Radon is the second leading cause of lung cancer in the US and enters primarily through foundation cracks." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm" data-testid={`urgency-card-${i}`}>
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

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary" data-testid="text-process-heading">How We Repair Foundation Wall Cracks</h2>
            <p className="text-xl text-slate-600">
              We match the repair method to the crack type and severity — from simple injection for minor cracks to structural reinforcement for bowing walls.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "1. Professional Assessment", desc: "We inspect every crack, measure width and movement, evaluate wall alignment, and identify the root cause — whether it's hydrostatic pressure, settlement, or construction defects. We explain our findings in plain language.", icon: Wrench },
              { title: "2. Targeted Repair", desc: "Vertical shrinkage cracks get epoxy or polyurethane injection. Horizontal cracks and bowing walls get carbon fiber strap or steel I-beam reinforcement. Settlement cracks may need underpinning with helical or push piers.", icon: Hammer },
              { title: "3. Waterproof & Protect", desc: "After structural repair, we address water management — crack injection with waterproof materials, interior drain tile, sump pump systems, and exterior waterproofing membranes to keep your basement dry permanently.", icon: ShieldAlert }
            ].map((step, i) => (
              <div key={i} className="bg-primary text-primary-foreground border border-primary-foreground/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-primary/95 transition-colors shadow-lg" data-testid={`process-card-${i}`}>
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><step.icon className="w-32 h-32" /></div>
                <div className="bg-white text-primary w-12 h-12 rounded-full flex items-center justify-center mb-6 relative z-10 font-black text-xl shadow-sm">{i + 1}</div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">{step.title}</h3>
                <p className="text-primary-foreground/90 leading-relaxed relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Cost Expectations</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for foundation wall crack repair in the McHenry and Lake County area.</p>
          <div className="space-y-4">
            {[
              { service: "Epoxy Crack Injection", range: "$500 - $1,500/crack", note: "Structural bonding for vertical shrinkage and settling cracks" },
              { service: "Polyurethane Foam Injection", range: "$400 - $1,200/crack", note: "Flexible waterproof seal for actively leaking cracks" },
              { service: "Carbon Fiber Strap Reinforcement", range: "$800 - $1,500/strap", note: "Stabilize bowing block or poured walls (most walls need 3-5 straps)" },
              { service: "Steel I-Beam Wall Support", range: "$1,000 - $2,000/beam", note: "Heavy-duty stabilization for severely bowing walls" },
              { service: "Interior Drain Tile & Sump", range: "$3,000 - $8,000", note: "Manage water pressure and keep basement dry" },
              { service: "Exterior Waterproofing", range: "$5,000 - $15,000+", note: "Excavation, membrane, and drain tile on the outside of the wall" }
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

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">Don't Ignore Foundation Wall Cracks.</h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            A crack that costs $500 to fix today can become a $15,000 wall rebuild if you wait. Get a professional assessment now — before the next rainy season tests your foundation.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call"><Phone className="mr-3 h-6 w-6" />Call (224) 441-5284</a>
            </Button>
            <span className="text-white/80 font-bold uppercase tracking-widest text-sm">OR</span>
            <div className="text-white text-lg font-medium text-left">
              Based in <strong className="font-black">Lakemoor, IL</strong><br />RCC Masonry & Concrete
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Everything you need to know about foundation wall crack repair.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors" data-testid={`btn-faq-${i}`}>
                  <h3 className="font-bold text-slate-900 text-lg">{item.question}</h3>
                  <ChevronDown className={`h-6 w-6 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                </button>
                {expandedFaq === i && (<div className="px-6 py-4 bg-slate-50 border-t border-slate-200"><p className="text-slate-700 leading-relaxed">{item.answer}</p></div>)}
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 bg-primary/10 border border-primary/20 rounded-xl text-center">
            <h3 className="text-xl font-bold text-foreground mb-3">Still Have Questions?</h3>
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about foundation crack repair.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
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
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair & Stabilization</Link></li>
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Concrete Repair & Resurfacing</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Masonry Repair</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Other Problems We Fix</h3>
              <ul className="space-y-2">
                <li><Link href="/cracked-brick-repair" className="text-slate-600 hover:text-primary transition-colors">Cracked Brick Repair</Link></li>
                <li><Link href="/leaning-chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Leaning Chimney Repair</Link></li>
                <li><Link href="/sinking-concrete-driveway-repair" className="text-slate-600 hover:text-primary transition-colors">Sinking Driveway Repair</Link></li>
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
      <ProudlyServingSection serviceName="Foundation Wall Crack Repair" />

      <Footer />
    </div>
  );
}