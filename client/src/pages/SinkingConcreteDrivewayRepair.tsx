import { Phone, AlertTriangle, ShieldAlert, Zap, ChevronDown, Hammer, Wrench } from "lucide-react";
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
import { sinkingConcreteDrivewayRepairFaqItems as faqItems } from "@/data/faqData";

export default function SinkingConcreteDrivewayRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Sinking Concrete Driveway Repair | McHenry County, IL"
        description="Sunken, uneven, or settling concrete driveway? Expert sinking driveway repair in McHenry & Lake County, IL. Foam lifting & full replacement. Free estimates — (224) 441-5284."
        canonical="/sinking-concrete-driveway-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Sinking Concrete Driveway Repair", description: "Professional repair of sunken, settling, and uneven concrete driveways using foam lifting and full replacement in McHenry and Lake County, Illinois.", url: "/sinking-concrete-driveway-repair" }}
        reviews={getReviewsByService("Concrete Driveways & Patios")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10"></div>
          <div className="w-full h-full bg-gradient-to-br from-stone-800/40 to-slate-900/60"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <AlertTriangle className="h-4 w-4" />
              Trip Hazard & Foundation Risk
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg" data-testid="text-page-title">
              Sinking Concrete Driveway Repair <span className="text-primary">in McHenry & Lake County</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              A sunken driveway is more than an eyesore — it directs water toward your foundation and creates dangerous trip hazards. RCC Masonry & Concrete offers both foam lifting and full replacement to restore your driveway to level, safe condition.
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
            Why Is Your Driveway Sinking?
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Concrete driveways don't sink because of the concrete itself — they sink because the ground beneath them gives way. In Northern Illinois, our heavy clay soils are notorious for causing this problem. Clay expands when wet and contracts when dry, creating voids beneath the slab over time.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Other common causes include poor original sub-base compaction during construction, downspout water eroding soil along the driveway edges, tree roots decomposing and leaving hollow spaces, and natural soil consolidation over time. Once a void forms, the heavy concrete slab settles into it — and the settling gets worse with every heavy rain.
          </p>

          <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg mb-12">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
              <AlertTriangle className="h-5 w-5" />
              Signs Your Driveway Is Sinking:
            </h3>
            <ul className="space-y-3">
              {[
                "Visible dips, low spots, or unevenness across the driveway surface",
                "Water pooling in areas that used to drain properly",
                "Cracks forming where slab sections have settled at different rates",
                "A noticeable step or lip between driveway panels",
                "The driveway slopes toward your garage or foundation instead of away",
                "Gaps opening between the driveway edge and adjacent sidewalks or garage floor"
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
            Why You Shouldn't Ignore a Sinking Driveway
          </h2>
          <p className="text-lg text-slate-600 mb-12 text-center max-w-3xl mx-auto">
            A sunken driveway creates cascading problems that get more expensive the longer you wait.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Foundation Water Damage", detail: "A sunken driveway can reverse the drainage slope, directing rainwater and snowmelt toward your foundation instead of away from it — leading to basement flooding and foundation damage." },
              { issue: "Trip & Vehicle Hazards", detail: "Uneven slab sections create trip hazards for pedestrians and can damage vehicle suspensions, tires, and undercarriages. This creates liability exposure for homeowners." },
              { issue: "Accelerating Concrete Damage", detail: "Water pooling on sunken sections accelerates freeze-thaw damage, causing cracks, spalling, and surface deterioration that make the concrete itself fail faster." },
              { issue: "Decreasing Property Value", detail: "A visibly sinking driveway signals deferred maintenance to buyers and inspectors, reducing curb appeal and potentially lowering your home's resale value." }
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary" data-testid="text-process-heading">How We Fix Sinking Driveways</h2>
            <p className="text-xl text-slate-600">
              We offer two proven approaches depending on the condition of your concrete and the severity of the settling.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "1. Assessment & Options", desc: "We evaluate your driveway's structural condition, measure the degree of settling, and identify the root cause. We then present both foam lifting and replacement options with honest recommendations about which approach will deliver the best long-term result.", icon: Wrench },
              { title: "2. Foam Lifting or Replacement", desc: "For sound concrete that has simply settled, we inject expanding polyurethane foam beneath the slab to fill voids and lift it back to level. For cracked or structurally damaged slabs, we remove and replace with properly engineered new concrete.", icon: Hammer },
              { title: "3. Prevention Engineering", desc: "Whether we lift or replace, we address the root cause — improving drainage, compacting sub-base material, and ensuring proper grading so water flows away from the driveway and your foundation permanently.", icon: ShieldAlert }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for sinking driveway repair in the McHenry and Lake County area.</p>
          <div className="space-y-4">
            {[
              { service: "Polyurethane Foam Lifting", range: "$500 - $1,500/section", note: "Lift and level sunken slab sections without replacement" },
              { service: "Partial Driveway Replacement", range: "$8 - $12/sq ft", note: "Remove and replace only the settled sections" },
              { service: "Full Driveway Replacement (broom finish)", range: "$8 - $12/sq ft", note: "Complete tear-out, grading, compacted base, rebar, pour, and finish" },
              { service: "Full Driveway Replacement (stamped)", range: "$12 - $18/sq ft", note: "Decorative stamped or exposed aggregate finish upgrade" },
              { service: "Drainage Correction", range: "$500 - $2,000", note: "Re-grading, downspout redirection, and drain installation" }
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
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">Stop Your Driveway From Sinking Further.</h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Every rain sends more soil washing away beneath your slab. Get a professional assessment and fix the problem before it damages your foundation.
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
            <p className="text-lg text-slate-600">Everything you need to know about sinking driveway repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about sinking driveway repair.</p>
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
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveway & Patio Installation</Link></li>
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Concrete Repair & Resurfacing</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Other Problems We Fix</h3>
              <ul className="space-y-2">
                <li><Link href="/uneven-sidewalk-repair" className="text-slate-600 hover:text-primary transition-colors">Uneven Sidewalk Repair</Link></li>
                <li><Link href="/foundation-wall-crack-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Wall Crack Repair</Link></li>
                <li><Link href="/cracked-brick-repair" className="text-slate-600 hover:text-primary transition-colors">Cracked Brick Repair</Link></li>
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
      <BuildStandardSection variant="sinking-driveway-repair" />

      <ProudlyServingSection serviceName="Sinking Driveway Repair" />

      <Footer />
    </div>
  );
}