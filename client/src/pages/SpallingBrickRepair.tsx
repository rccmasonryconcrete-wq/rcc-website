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
import { spallingBrickRepairFaqItems as faqItems } from "@/data/faqData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function SpallingBrickRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Spalling Brick Repair in McHenry & Lake County, IL"
        description="Flaking, peeling, or crumbling brick faces? Expert spalling brick repair in McHenry & Lake County, IL. Stop freeze-thaw damage permanently. Free estimates — (224) 441-5284."
        canonical="/spalling-brick-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Spalling Brick Repair", description: "Professional spalling brick repair, brick replacement, and waterproofing to stop freeze-thaw damage in McHenry and Lake County, Illinois.", url: "/spalling-brick-repair" }}
        reviews={getReviewsByService("Tuckpointing")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10"></div>
          <div className="w-full h-full bg-gradient-to-br from-amber-900/30 to-slate-900/60"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <AlertTriangle className="h-4 w-4" />
              Freeze-Thaw Damage
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg" data-testid="text-page-title">
              Spalling Brick Repair <span className="text-primary">in McHenry & Lake County</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              When brick faces flake, peel, and crumble, it's not just ugly — it's your wall's waterproofing failing. RCC Masonry replaces spalled bricks, restores mortar joints, and applies professional waterproofing to stop the damage cycle caused by Illinois freeze-thaw conditions.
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
            What Is Spalling and Why Does It Happen?
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Spalling occurs when the outer face of a brick breaks off in flakes, chips, or large pieces — exposing the softer, more porous interior of the brick. It's the most visible and damaging form of masonry deterioration in Northern Illinois, and it's almost entirely caused by moisture and freeze-thaw cycles.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Here's what happens: water enters the brick through failing mortar joints, cracks, or the brick's own pores. When temperatures drop below freezing, that trapped water expands by 9%. This expansion physically breaks the brick's outer shell away from its core. Each freeze-thaw cycle — and Northern Illinois gets 50-80 per winter — pushes the damage further, until entire brick faces pop off.
          </p>

          <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg mb-12">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
              <AlertTriangle className="h-5 w-5" />
              Signs of Spalling Brick:
            </h3>
            <ul className="space-y-3">
              {[
                "Brick faces flaking, peeling, or chipping away in layers",
                "Exposed rough, porous interior where smooth brick face used to be",
                "Piles of brick fragments on the ground below your walls",
                "Bricks that look pitted, cratered, or have missing chunks",
                "Multiple bricks in the same area showing surface damage",
                "Efflorescence (white powder) on bricks near spalled areas"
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
            Why Spalling Gets Worse Fast
          </h2>
          <p className="text-lg text-slate-600 mb-12 text-center max-w-3xl mx-auto">
            Spalling is a self-accelerating problem — once it starts, it spreads to surrounding bricks rapidly.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Exposed Brick Core Absorbs More Water", detail: "Once the hard outer face is gone, the soft interior absorbs water like a sponge — dramatically accelerating freeze-thaw damage to that brick and its neighbors." },
              { issue: "Adjacent Bricks Start Failing", detail: "Water migrating through a spalled brick reaches surrounding bricks through shared mortar joints, starting the same freeze-thaw cycle in previously healthy bricks." },
              { issue: "Structural Integrity Loss", detail: "As bricks lose material, the wall loses its load-bearing capacity and weather resistance. Entire sections can become unstable if enough bricks are compromised." },
              { issue: "Water Penetrates the Wall System", detail: "Spalled bricks no longer shed water effectively. Rain and snowmelt reach the interior wall cavity, causing insulation failure, framing rot, and mold growth." }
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary" data-testid="text-process-heading">How We Repair Spalling Brick</h2>
            <p className="text-xl text-slate-600">
              Our three-step process addresses the damage, replaces compromised bricks, and prevents future spalling with professional waterproofing.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "1. Assess & Source", desc: "We evaluate the extent of spalling, identify the moisture source causing it, and source matching replacement bricks from regional suppliers. We also assess mortar joints to determine if tuckpointing is needed.", icon: Wrench },
              { title: "2. Replace & Restore", desc: "Spalled bricks are carefully removed and replaced with color-matched units. Deteriorated mortar joints are ground out and repointed with custom-matched mortar to eliminate water entry points.", icon: Hammer },
              { title: "3. Seal & Protect", desc: "We apply a breathable silane-siloxane waterproofing sealer to the entire repaired area. This blocks rain absorption while allowing trapped moisture vapor to escape — preventing future freeze-thaw spalling.", icon: ShieldAlert }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for spalling brick repair in the McHenry and Lake County area.</p>
          <div className="space-y-4">
            {[
              { service: "Individual Brick Replacement", range: "$20 - $50/brick", note: "Removal, matching, and installation of spalled bricks" },
              { service: "Tuckpointing (Mortar Repair)", range: "$8 - $15/sq ft", note: "Repointing deteriorated mortar joints that let water in" },
              { service: "Section Repair (10-50 bricks)", range: "$1,500 - $4,000", note: "Replacing a concentrated area of spalled bricks with matching units" },
              { service: "Masonry Waterproofing", range: "$2 - $5/sq ft", note: "Breathable silane-siloxane sealer application" },
              { service: "Full Wall Restoration", range: "$5,000 - $12,000+", note: "Extensive spalling repair with tuckpointing and waterproofing" }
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
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">Stop Spalling Before It Destroys Your Wall.</h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Every winter accelerates spalling damage exponentially. Replace damaged bricks and waterproof your walls now — before a small repair becomes a full wall rebuild.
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
            <p className="text-lg text-slate-600">Everything you need to know about spalling brick repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about spalling brick repair.</p>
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
                <li><Link href="/cracked-brick-repair" className="text-slate-600 hover:text-primary transition-colors">Cracked Brick Repair</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Masonry Repair</Link></li>
                <li><Link href="/masonry-cleaning" className="text-slate-600 hover:text-primary transition-colors">Masonry Cleaning & Waterproofing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Other Problems We Fix</h3>
              <ul className="space-y-2">
                <li><Link href="/leaning-chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Leaning Chimney Repair</Link></li>
                <li><Link href="/foundation-wall-crack-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Wall Crack Repair</Link></li>
                <li><Link href="/uneven-sidewalk-repair" className="text-slate-600 hover:text-primary transition-colors">Uneven Sidewalk Repair</Link></li>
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
      <ProudlyServingSection serviceName="Spalling Brick Repair" />

      <LearnCallout slugs={["brick-doctor", "freeze-thaw"]} />
      <Footer />
    </div>
  );
}