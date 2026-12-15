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
import { crackedBrickRepairFaqItems as faqItems } from "@/data/faqData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function CrackedBrickRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Cracked Brick Repair in McHenry & Lake County, IL"
        description="Cracked, broken, or deteriorating bricks? Expert cracked brick repair in McHenry & Lake County, IL. We match brick color & mortar perfectly. Free estimates — (224) 441-5284."
        canonical="/cracked-brick-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Cracked Brick Repair", description: "Professional cracked brick repair, brick replacement, and mortar restoration for deteriorating brickwork in McHenry and Lake County, Illinois.", url: "/cracked-brick-repair" }}
        reviews={getReviewsByService("Tuckpointing")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10"></div>
          <div className="w-full h-full bg-gradient-to-br from-red-900/40 to-slate-900/60"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <AlertTriangle className="h-4 w-4" />
              Don't Let Cracks Spread
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg" data-testid="text-page-title">
              Cracked Brick Repair <span className="text-primary">in McHenry & Lake County</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Cracked, broken, or deteriorating bricks let water into your walls — and every Illinois winter makes the damage worse. RCC Masonry replaces damaged bricks with perfect color matches and restores your mortar joints to stop the damage cycle permanently.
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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6" data-testid="text-causes-heading">
              What Causes Bricks to Crack in Northern Illinois?
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Northern Illinois is one of the toughest environments for brickwork in the country. Our extreme temperature swings — from sub-zero winters to 90°F summers — create constant expansion and contraction stress on masonry structures. But the real killer is moisture combined with freeze-thaw cycles.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              When water enters through deteriorated mortar joints, porous brick, or hairline cracks, it gets trapped inside the masonry. As temperatures drop below freezing, that water expands by 9%, physically breaking the brick apart from the inside out. Each freeze-thaw cycle pushes the crack a little wider, accelerating the damage exponentially.
            </p>

            <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg mb-12">
              <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                <AlertTriangle className="h-5 w-5" />
                Signs You Have a Cracked Brick Problem:
              </h3>
              <ul className="space-y-3">
                {[
                  "Visible cracks running through individual bricks or along mortar joints",
                  "Pieces of brick face flaking or popping off (spalling)",
                  "Stair-step cracking patterns following the mortar joint lines",
                  "Gaps between bricks where mortar has crumbled away",
                  "White powdery deposits (efflorescence) on the brick surface",
                  "Water stains or dampness on interior walls behind the brickwork"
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
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 text-center" data-testid="text-urgency-heading">
            Why You Shouldn't Wait to Fix Cracked Bricks
          </h2>
          <p className="text-lg text-slate-600 mb-12 text-center max-w-3xl mx-auto">
            A few cracked bricks might look like a minor cosmetic issue, but left untreated, the damage compounds rapidly — especially through harsh Illinois winters.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Water Infiltration", detail: "Cracked bricks and failed mortar create pathways for rain and snowmelt to enter your wall system, causing interior water damage, mold growth, and insulation failure." },
              { issue: "Accelerating Freeze-Thaw Damage", detail: "Every winter cycle forces more water deeper into cracks, breaking bricks apart faster. What starts as hairline cracks becomes major structural damage within 2-3 seasons." },
              { issue: "Structural Weakening", detail: "Widespread cracking reduces the load-bearing capacity of masonry walls. In severe cases, cracked sections can shift, bow, or collapse — creating serious safety hazards." },
              { issue: "Declining Property Value", detail: "Visible brick damage is one of the first things home inspectors and potential buyers notice. Cracked masonry signals deferred maintenance and can reduce your home's value significantly." }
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary" data-testid="text-process-heading">How We Fix Cracked Bricks</h2>
            <p className="text-xl text-slate-600">
              RCC Masonry follows a precise, proven process to restore cracked and damaged brickwork to full structural integrity with invisible repairs.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "1. Assessment & Matching", desc: "We inspect the damage to determine root cause (freeze-thaw, settling, mortar failure), then source replacement bricks that match your existing wall in color, texture, and size.", icon: Wrench },
              { title: "2. Precision Removal", desc: "Damaged bricks are carefully removed using specialized tools without disturbing surrounding brickwork. We clean the cavity and prepare it for the new brick and mortar.", icon: Hammer },
              { title: "3. Install & Seal", desc: "New bricks are set with custom-matched mortar, tooled to match your existing joint profile, and the entire area is sealed with breathable waterproofing to prevent future damage.", icon: ShieldAlert }
            ].map((step, i) => (
              <div key={i} className="bg-primary text-primary-foreground border border-primary-foreground/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-primary/95 transition-colors shadow-lg" data-testid={`process-card-${i}`}>
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <step.icon className="w-32 h-32" />
                </div>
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for cracked brick repair in the McHenry and Lake County area.</p>
          <div className="space-y-4">
            {[
              { service: "Mortar Joint Tuckpointing", range: "$8 - $15/sq ft", note: "Grinding out and replacing cracked or crumbling mortar joints" },
              { service: "Individual Brick Replacement", range: "$20 - $50/brick", note: "Removal, matching, and installation of individual cracked bricks" },
              { service: "Section Repair (10-50 bricks)", range: "$1,000 - $3,000", note: "Replacing a damaged section with matched brick and mortar" },
              { service: "Wall Section Rebuild", range: "$3,000 - $8,000+", note: "Extensive repair of large areas with widespread cracking" },
              { service: "Masonry Waterproofing", range: "$2 - $5/sq ft", note: "Breathable silane-siloxane sealer to prevent future water damage" }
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
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Stop Cracked Bricks Before Winter Makes Them Worse.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Every freeze-thaw cycle drives the damage deeper. Get your brickwork assessed and repaired now — before a small fix becomes a major rebuild.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call"><Phone className="mr-3 h-6 w-6" />Call (224) 441-5284</a>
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
            <p className="text-lg text-slate-600">Everything you need to know about cracked brick repair.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors" data-testid={`btn-faq-${i}`}>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about cracked brick repair.</p>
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
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/spalling-brick-repair" className="text-slate-600 hover:text-primary transition-colors">Spalling Brick Repair</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Masonry Repair</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Other Problems We Fix</h3>
              <ul className="space-y-2">
                <li><Link href="/leaning-chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Leaning Chimney Repair</Link></li>
                <li><Link href="/foundation-wall-crack-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Wall Crack Repair</Link></li>
                <li><Link href="/sinking-concrete-driveway-repair" className="text-slate-600 hover:text-primary transition-colors">Sinking Concrete Driveway Repair</Link></li>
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
      <ProudlyServingSection serviceName="Cracked Brick Repair" />

      <LearnCallout slugs={["brick-doctor", "freeze-thaw"]} />
      <Footer />
    </div>
  );
}