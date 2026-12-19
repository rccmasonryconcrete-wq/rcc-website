import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Construction, ChevronDown, Droplets } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { windowDoorLeakRepairFaqItems as faqItems } from "@/data/faqData";

export default function WindowDoorLeakRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Window & Door Leak Repair | McHenry & Lake County, IL"
        description="Window & door leak repair for residential and commercial buildings in McHenry & Lake County, IL. Flashing repair, weep holes, sealant replacement. Free estimates — (224) 441-5284."
        canonical="/window-door-leak-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Window & Door Leak Repair", description: "Professional window and door leak repair including flashing, weep hole installation, lintel waterproofing, and sealant replacement for residential and commercial buildings across McHenry and Lake County, Illinois.", url: "/window-door-leak-repair" }}
        reviews={getReviewsByService("Window & Door Leak Repair")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/window_leak_repair_1.webp" alt="Window and door leak repair on brick building in McHenry County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Droplets className="h-4 w-4" />
              Waterproofing & Leak Prevention
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Window & Door <span>Leak Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Water infiltration around windows and doors causes hidden damage to your walls, insulation, and structure. Our expert flashing and waterproofing services stop leaks at the source for residential and commercial buildings across McHenry and Lake County.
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
              <img src="/images/window_leak_repair_1.webp" alt="Water damage around window opening in brick wall in Lake County IL" className="w-full aspect-4/3 object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Failed flashing and sealant allowing water infiltration around window openings</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Do Windows and Doors Leak?
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Window and door leaks in masonry buildings are almost always caused by failed flashing, deteriorated sealant, or clogged weep holes. Over time, exposure to Illinois freeze-thaw cycles breaks down the waterproofing systems that keep moisture out of your wall cavity.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Without proper repair, water infiltration leads to rusted lintels, rotted framing, mold growth inside walls, and damaged insulation — problems that escalate quickly in both residential homes and commercial buildings.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs You Have a Window or Door Leak:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Water stains or discoloration on interior walls near windows or doors",
                    "Peeling paint, bubbling drywall, or soft spots around window frames",
                    "Visible gaps or cracked sealant between the window frame and brick",
                    "Musty smell or mold growth on windowsills or door frames",
                    "Efflorescence (white mineral deposits) on brickwork below window openings"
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
              We trace every leak to its source and apply lasting repairs using professional-grade flashing, sealants, and drainage systems.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Leak Diagnosis",
                desc: "We perform a thorough inspection to identify the exact source of water intrusion — whether it's failed flashing, deteriorated sealant, clogged weep holes, or a corroded lintel allowing moisture into the wall cavity.",
                icon: Hammer
              },
              {
                title: "2. Flashing & Waterproofing",
                desc: "We remove damaged flashing and install new waterproof membrane systems above lintels and around openings. We clear or install weep holes to ensure proper drainage, preventing water from becoming trapped inside the wall.",
                icon: ShieldAlert
              },
              {
                title: "3. Sealing & Restoration",
                desc: "We apply commercial-grade sealant around all window and door frames, repair any damaged brick or mortar, and restore the finished appearance. Every repair is tested to confirm the leak is fully resolved.",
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
            Stop Water Damage Before It Spreads.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Window and door leaks cause hidden damage that gets worse every storm. Get a professional diagnosis and permanent repair today.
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials & Techniques We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Every leak repair uses professional-grade materials designed for permanent waterproofing performance in Illinois weather conditions.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Self-Adhering Flashing Membrane", desc: "Rubberized asphalt flashing that bonds directly to masonry and steel lintels, creating a watertight barrier that directs moisture to weep holes." },
              { name: "Polyurethane Sealant", desc: "Commercial-grade flexible sealant rated for masonry-to-frame joints that maintains adhesion through freeze-thaw cycles without cracking." },
              { name: "Weep Hole Systems", desc: "Properly spaced weep holes with mesh inserts that allow trapped moisture to drain from the wall cavity while preventing insect entry." },
              { name: "Backer Rod", desc: "Closed-cell foam backer rod installed behind sealant joints to control depth and ensure proper sealant adhesion on both sides." },
              { name: "Through-Wall Flashing", desc: "Extended flashing systems that span the full depth of the wall to redirect water from behind the brick to the exterior face." },
              { name: "Color-Matched Mortar", desc: "Type S mortar blended to match your existing joints, ensuring any brick or mortar repair is virtually invisible in the finished wall." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Window & Door Leak Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Water intrusion around openings is one of the most common problems in brick buildings across McHenry and Lake County. Here's what we see most often.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Failed Window Flashing", detail: "The flashing membrane above the window has deteriorated, torn, or was never installed properly — allowing water to flow directly into the wall cavity behind the brick." },
              { issue: "Deteriorated Sealant Joints", detail: "Caulk and sealant around window and door frames cracks, shrinks, or pulls away over time, creating gaps where rainwater enters between the frame and masonry." },
              { issue: "Clogged or Missing Weep Holes", detail: "Weep holes that are blocked by mortar, debris, or paint cannot drain trapped moisture, causing water to accumulate and damage the wall from the inside." },
              { issue: "Corroded Lintel Leaks", detail: "Rusted lintels above windows and doors lose their waterproof coating, allowing moisture to wick along the steel and drip into the wall cavity and interior." },
              { issue: "Mortar Joint Failure Around Openings", detail: "Deteriorated mortar joints adjacent to windows and doors allow wind-driven rain to penetrate the wall, especially on exposed sides of the building." },
              { issue: "Improper Drainage Slope", detail: "Window sills or thresholds without proper slope direct water toward the building instead of away, causing pooling and persistent leaks at the base of openings." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Honest, upfront pricing for window and door leak repair in McHenry and Lake County. Every project includes a free on-site estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Sealant Replacement (Per Window)", range: "$150 - $400", note: "Remove old caulk, prep surfaces, apply commercial-grade sealant" },
              { service: "Flashing Repair (Single Opening)", range: "$600 - $1,200", note: "Remove brick, install new flashing membrane, relay brick" },
              { service: "Weep Hole Installation", range: "$200 - $500", note: "Drill and install weep holes with mesh inserts along wall base" },
              { service: "Lintel Waterproofing", range: "$800 - $1,500", note: "Flash and seal existing lintel to prevent moisture infiltration" },
              { service: "Full Window Leak Repair Package", range: "$1,200 - $2,500", note: "Flashing, sealant, weep holes, and mortar repair combined" },
              { service: "Commercial Multi-Opening Repair", range: "$3,000 - $8,000+", note: "Multiple windows/doors with scaffolding and full waterproofing" }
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
            <p className="text-lg text-slate-600">Everything you need to know about window and door leak repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about window and door leak repair.</p>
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
                <li><Link href="/lintel-repair" className="text-slate-600 hover:text-primary transition-colors">Lintel Repair & Replacement</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Repair & Restoration</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Cary, IL</Link></li>
                <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Leak Repair Services in Round Lake</Link></li>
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
      <ProudlyServingSection serviceName="Window & Door Leak Repair" />

      <Footer />
    </div>
  );
}