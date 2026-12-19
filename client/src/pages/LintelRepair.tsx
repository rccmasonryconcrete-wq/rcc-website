import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Construction, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import heroLintelImg from "@assets/Screenshot_2026-03-06_at_9.06.32_AM_1772821068506.webp";
import lintelDamageImg from "@assets/Screenshot_2026-03-04_at_1.05.30_PM_1772821109149.webp";
import { lintelRepairFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { lintelRepairQuickAnswer } from "@/data/quickAnswerData";
import { lintelRepairHowTo } from "@/data/howToData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function LintelRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Lintel Repair in McHenry County, IL"
        description="Steel lintel repair & replacement for brick buildings in McHenry & Lake County, IL. Prevent collapse & water damage. Licensed contractor. Free estimates — (224) 441-5284."
        canonical="/lintel-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Steel Lintel Repair & Replacement", description: "Steel lintel repair and replacement to prevent wall collapse above windows and doors in brick buildings across McHenry and Lake County, Illinois.", url: "/lintel-repair", estimatedCost: "500-1500 per opening", serviceOutput: "Replaced steel lintel, restored brickwork above window or door", howToSteps: lintelRepairHowTo.howToSteps, howToName: lintelRepairHowTo.howToName }}
        reviews={getReviewsByService("Lintel Repair")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroLintelImg} alt="Steel lintel replacement above window on brick building in Woodstock IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Construction className="h-4 w-4" />
              Structural Masonry Support
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Lintel Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Rusting steel lintels cause "brick heaving" and structural cracks above windows and doors. Our expert replacement services restore the structural integrity of your home across McHenry and Lake County.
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

      <QuickAnswerBlock {...lintelRepairQuickAnswer} />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <img src={lintelDamageImg} alt="Corroded lintel causing brick cracks above window in McHenry IL" className="w-full aspect-4/3 object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Rusting steel lintels forcing bricks upward and creating dangerous cracks</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                What is a Lintel and Why Does It Fail?
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                A lintel is the structural steel beam that sits above your windows and doors to support the weight of the bricks above. Over time, moisture penetrates the masonry, causing the raw steel to rust (oxidize). 
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                As steel rusts, it expands. This expansion exerts incredible pressure on the surrounding brickwork, a process called "rust jacking." This causes bricks to heave, mortar to pop, and vertical cracks to form at the corners of your window frames.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs Your Lintels Need Replacement:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Stepped or vertical cracks at the top corners of window/door frames",
                    "Visible rust or flaking steel above the window opening",
                    "Bricks physically shifting or 'bowing' outward above a window",
                    "Windows that have become difficult to open or close",
                    "Water leaks appearing inside the home above window frames"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Repair Process</h2>
            <p className="text-xl text-slate-600">
              We don't just paint over the rust. We perform full structural replacements using galvanized steel and proper flashing systems.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Support & Removal",
                desc: "We safely support the brickwork above the opening, then carefully remove the surrounding bricks and the failed, rusted steel lintel without damaging the window frame.",
                icon: Hammer
              },
              {
                title: "2. Galvanized Installation",
                desc: "We install a new, heavy-duty prime-painted or galvanized steel lintel. Unlike the original raw steel, our replacements are engineered to resist rust for decades.",
                icon: ShieldAlert
              },
              {
                title: "3. Flashing & Re-Bricking",
                desc: "We install a new waterproof flashing membrane and 'weep holes' to ensure water can escape the wall in the future. Finally, we relay the bricks with matching mortar for a seamless finish.",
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
            Protect Your Home's Structural Integrity.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Rusted lintels only get worse with time. Get a professional assessment and prevent a major masonry collapse today.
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Every lintel replacement uses professional-grade materials designed for long-term structural performance in Illinois weather.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Steel Angle Iron", desc: "Heavy-duty structural steel angles sized to carry the full load of brickwork above each window and door opening." },
              { name: "Galvanized Steel Lintels", desc: "Hot-dip galvanized steel that resists rust and corrosion for decades — unlike the raw steel in most original installations." },
              { name: "Epoxy Anchoring Systems", desc: "High-strength epoxy used to secure new lintels into the surrounding masonry, providing a permanent structural bond." },
              { name: "Waterproof Flashing Membrane", desc: "Self-adhering rubberized flashing installed over the lintel to direct water out through weep holes, preventing future rust." },
              { name: "Color-Matched Brick", desc: "We source replacement bricks that match your existing wall in color, texture, and size for a seamless finished appearance." },
              { name: "Type S Mortar", desc: "High-strength mortar rated for structural and exterior applications, color-matched to your existing joints for an invisible repair." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Lintel Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Lintel failure is one of the most common structural problems in brick homes across McHenry and Lake County. Here's what we see most often.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Rusted & Expanded Lintels", detail: "The original raw steel oxidizes and expands (rust jacking), pushing bricks outward and creating dangerous structural cracks above openings." },
              { issue: "Cracked Headers Above Windows", detail: "Stepped or diagonal cracks radiating from the top corners of window frames — the classic sign that the lintel beneath has failed." },
              { issue: "Brick Displacement & Heaving", detail: "Bricks physically shifting upward or bulging outward above doors and windows as the expanding rust forces them out of alignment." },
              { issue: "Water Intrusion Through Lintels", detail: "Failed flashing or corroded lintels allow water to enter the wall cavity, causing interior leaks, mold growth, and wood rot." },
              { issue: "Windows That Won't Open or Close", detail: "As the lintel fails and the surrounding masonry shifts, window frames become racked and misaligned, making them difficult to operate." },
              { issue: "Multiple Lintel Failures", detail: "Homes built in the same era often have all lintels fail around the same time — we frequently replace 4-8 lintels in a single project." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Honest, upfront pricing for lintel replacement in McHenry and Lake County. Every project includes a free on-site estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Single Window Lintel Replacement", range: "$800 - $1,500", note: "Standard window opening with accessible height" },
              { service: "Door Lintel Replacement", range: "$1,000 - $2,000", note: "Wider openings require longer steel and more brick work" },
              { service: "Multi-Lintel Project (3-5 openings)", range: "$2,500 - $5,000", note: "Per-lintel cost decreases with multiple replacements" },
              { service: "Second-Story Lintel Replacement", range: "$1,200 - $2,500", note: "Additional scaffolding and access requirements" },
              { service: "Lintel + Flashing + Brick Repair", range: "$1,500 - $3,000", note: "Full replacement with waterproof flashing and color-matched brick" },
              { service: "Emergency Structural Stabilization", range: "$500 - $1,500", note: "Temporary shoring to prevent collapse while scheduling full repair" }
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
            <p className="text-lg text-slate-600">Everything you need to know about lintel repair.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about lintel repair.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284">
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
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Repair & Restoration</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation & Repair</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Cary, IL</Link></li>
                <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Lintel Repair Services in Round Lake</Link></li>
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
      <ProudlyServingSection serviceName="Lintel Repair" />

      <LearnCallout slugs={["brick-doctor", "cost-estimator"]} />
      <Footer />
    </div>
  );
}