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
import { leaningChimneyRepairFaqItems as faqItems } from "@/data/faqData";

export default function LeaningChimneyRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Leaning Chimney Repair in McHenry & Lake County, IL"
        description="Is your chimney leaning or separating from your house? Expert leaning chimney repair & rebuild in McHenry & Lake County, IL. Structural stabilization. Free estimates — (224) 441-5284."
        canonical="/leaning-chimney-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Leaning Chimney Repair", description: "Structural repair and rebuilding of leaning, tilting, and separating chimneys in McHenry and Lake County, Illinois.", url: "/leaning-chimney-repair" }}
        reviews={getReviewsByService("Chimney Repair")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10"></div>
          <div className="w-full h-full bg-gradient-to-br from-orange-900/30 to-slate-900/60"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <AlertTriangle className="h-4 w-4" />
              Structural Safety Hazard
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg" data-testid="text-page-title">
              Leaning Chimney Repair <span className="text-primary">in McHenry & Lake County</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              A chimney pulling away from your home is a serious structural hazard that won't fix itself. RCC Masonry provides expert chimney rebuilds and foundation stabilization to permanently correct leaning, tilting, and separating chimneys across Northern Illinois.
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
            Why Is Your Chimney Leaning?
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            A chimney that tilts, leans, or separates from your house is almost always caused by foundation failure. Your chimney sits on its own concrete footing — separate from your home's foundation. When that footing settles unevenly due to soil erosion, clay expansion/contraction, or poor original construction, the chimney starts to lean.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            In Northern Illinois, our heavy clay soils and extreme moisture fluctuations are the primary culprits. Water from downspouts, grading issues, or poor drainage saturates the soil beneath the chimney pad, then freezes and thaws repeatedly — gradually undermining the footing until the chimney visibly shifts.
          </p>

          <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg mb-12">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
              <AlertTriangle className="h-5 w-5" />
              Warning Signs of a Leaning Chimney:
            </h3>
            <ul className="space-y-3">
              {[
                "Visible gap between the chimney and your house siding or roofline",
                "Chimney appears to tilt when viewed from ground level",
                "Cracked or separated flashing where chimney meets roof",
                "Interior water stains on walls or ceiling near the chimney",
                "Mortar joints on one side of the chimney are wider than the other",
                "Fireplace damper no longer opens or closes properly"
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
            Why a Leaning Chimney is an Emergency
          </h2>
          <p className="text-lg text-slate-600 mb-12 text-center max-w-3xl mx-auto">
            A leaning chimney creates multiple serious hazards that worsen with every season.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Roof & Water Damage", detail: "As the chimney separates from the house, it tears open flashing and creates gaps that allow rain and snowmelt directly into your roof system, causing rot, mold, and interior damage." },
              { issue: "Collapse Risk", detail: "A chimney leaning more than 1-2 inches is at risk of partial or full collapse, especially during high winds or heavy snow loads. Falling bricks can damage your roof, vehicles, and seriously injure people." },
              { issue: "Fire & CO Hazard", detail: "A shifting chimney can crack the flue liner, allowing carbon monoxide and heat to escape into your home's framing — creating both a fire hazard and a health emergency." },
              { issue: "Foundation Erosion", detail: "Water flowing through the gap between chimney and house erodes soil around your home's foundation, potentially causing additional settling and foundation problems beyond just the chimney." }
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary" data-testid="text-process-heading">How We Fix a Leaning Chimney</h2>
            <p className="text-xl text-slate-600">
              Our approach addresses both the symptom (the lean) and the root cause (the failed foundation) for a permanent structural repair.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "1. Structural Assessment", desc: "We inspect the chimney's foundation, measure the degree of lean, evaluate the condition of the bricks and mortar, and determine the root cause — whether it's soil erosion, undersized footings, or drainage failure.", icon: Wrench },
              { title: "2. Foundation Stabilization", desc: "We stabilize the chimney's foundation — either repairing the existing footing, installing helical piers to reach stable soil, or pouring a new reinforced concrete pad sized properly for the chimney's weight.", icon: Hammer },
              { title: "3. Chimney Rebuild", desc: "We rebuild the chimney from the point of failure using new brick, structural mortar, steel anchor ties into the house framing, new flashing, and a proper crown and cap — eliminating the lean permanently.", icon: ShieldAlert }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for leaning chimney repair in the McHenry and Lake County area.</p>
          <div className="space-y-4">
            {[
              { service: "Partial Chimney Rebuild (above roofline)", range: "$3,000 - $7,000", note: "Tear down and reconstruct the chimney from the roofline up" },
              { service: "Full Chimney Rebuild", range: "$7,000 - $15,000+", note: "Complete tear-down and reconstruction including foundation work" },
              { service: "Foundation Stabilization (Helical Piers)", range: "$3,000 - $6,000", note: "Steel piers driven to stable soil to support the chimney footing" },
              { service: "Chimney Cap & Crown", range: "$500 - $1,500", note: "New stainless steel cap and sloped concrete crown on rebuilt chimney" },
              { service: "Flashing & Waterproofing", range: "$500 - $1,200", note: "New step flashing, counter flashing, and masonry waterproofing" }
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
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">A Leaning Chimney Won't Fix Itself.</h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Every season the lean gets worse and the risks increase. Schedule a structural assessment now before winter accelerates the damage.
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
            <p className="text-lg text-slate-600">Everything you need to know about leaning chimney repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about leaning chimney repair.</p>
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
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Other Problems We Fix</h3>
              <ul className="space-y-2">
                <li><Link href="/cracked-brick-repair" className="text-slate-600 hover:text-primary transition-colors">Cracked Brick Repair</Link></li>
                <li><Link href="/spalling-brick-repair" className="text-slate-600 hover:text-primary transition-colors">Spalling Brick Repair</Link></li>
                <li><Link href="/foundation-wall-crack-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Wall Crack Repair</Link></li>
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
      <ProudlyServingSection serviceName="Leaning Chimney Repair" />

      <Footer />
    </div>
  );
}