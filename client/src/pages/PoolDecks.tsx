import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Waves, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import BuildStandardSection from "@/components/BuildStandardSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import poolDeckImg from "@assets/Screenshot_2026-03-08_at_12.25.38_AM_1772951210592.webp";
import crackedPoolImg from "@assets/Screenshot_2026-03-08_at_12.28.57_AM_1772951364128.webp";
import { poolDecksFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { poolDecksQuickAnswer } from "@/data/quickAnswerData";
import { poolDecksHowTo } from "@/data/howToData";

export default function PoolDecks() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Pool Decks in McHenry County, IL"
        description="Slip-resistant concrete pool decks in McHenry & Lake County, IL. Expert installation, resurfacing & stamped finishes built for Illinois weather. Free estimates — (224) 441-5284."
        canonical="/pool-decks"
        faqItems={faqItems}
        serviceSchema={{ name: "Pool Deck Installation & Resurfacing", description: "Slip-resistant, cool-deck concrete pool surrounds built for safety and aesthetics in McHenry and Lake County, Illinois.", url: "/pool-decks", estimatedCost: "Contact for estimate", serviceOutput: "Slip-resistant, cool-deck concrete pool surround", howToSteps: poolDecksHowTo.howToSteps, howToName: poolDecksHowTo.howToName }}
        reviews={getReviewsByService("Pool Decks")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={poolDeckImg} alt="Concrete pool deck installation with slip-resistant finish in Libertyville IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Waves className="h-4 w-4" />
              Beautiful & Safe Pool Surrounds
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Concrete <span>Pool Decks</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Create a stunning, slip-resistant pool deck that's built to handle Illinois weather. From new pours to resurfacing existing decks, RCC Masonry & Concrete delivers pool surrounds that are as safe as they are beautiful.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-pool-decks" data-testid="btn-hero-learn">
                  Why Upgrade Your Pool Deck?
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...poolDecksQuickAnswer} />


      <section id="why-pool-decks" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src={crackedPoolImg} alt="Cracked pool deck surface before resurfacing in Lake Zurich IL" className="w-full aspect-[4/3] object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Cracked and uneven pool decks pose serious slip and trip hazards</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Your Pool Deck Takes a Beating
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Pool decks endure constant exposure to water, pool chemicals, sun, and foot traffic. In Illinois, the brutal freeze-thaw cycle adds even more stress — water seeps into cracks, freezes, expands, and breaks the concrete apart from the inside out.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                A damaged pool deck isn't just an eyesore — it's a safety hazard. Uneven surfaces, spalled concrete, and rough edges can cause slips, trips, and cuts, especially around wet areas where bare feet are the norm.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs Your Pool Deck Needs Attention:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Cracks spreading across the deck surface or along expansion joints",
                    "Spalling or flaking concrete exposing rough aggregate beneath",
                    "Uneven or sunken sections creating trip hazards and puddles",
                    "Surface too hot to walk on barefoot during summer afternoons",
                    "Staining, discoloration, or worn-out sealer losing its grip"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Pool Deck Process</h2>
            <p className="text-xl text-slate-600">
              Whether you need a brand-new pool deck or resurfacing of an existing one, RCC delivers a result that's slip-resistant, properly drained, and built to last through harsh Illinois seasons.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Assessment & Prep",
                desc: "We evaluate your existing deck condition and pool layout, then prepare the site with proper grading to ensure drainage slopes away from the pool — preventing standing water and foundation issues.",
                icon: Hammer
              },
              {
                title: "2. Pour & Texture",
                desc: "Using crack-resistant, high-PSI concrete mixes with proper expansion joints, we pour your new deck with slip-resistant textures. Options include cool-deck finishes, stamped patterns, and broom-finished surfaces.",
                icon: ShieldAlert
              },
              {
                title: "3. Seal & Protect",
                desc: "We apply premium sealers that protect against UV damage, chlorine exposure, and freeze-thaw cycles. The finish keeps the surface cooler underfoot and enhances the color and texture for years to come.",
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

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Expert Insight: Building Pool Decks That Handle Illinois' Extreme Temperature Swings
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              Pool decks in McHenry and Lake County face a challenge that most Sun Belt contractors never encounter: the concrete must perform in 95°F barefoot-comfort conditions in July <em>and</em> survive -10°F deep freeze in January with standing water and ice. This 105-degree temperature range creates enormous thermal expansion and contraction stress that requires specific engineering decisions at every step of the pour.
            </p>
            <p>
              The first consideration is slip resistance at wet conditions. A pool deck that's safe when dry can become dangerously slick when wet with pool splash. We apply a specialized broom or "cool deck" texture that provides consistent grip even when submerged. For stamped pool decks, we add a non-slip additive directly to the sealer — microbeads of aluminum oxide or polymer grit that create an invisible but effective texture. The key is applying these additives during the <em>final</em> sealer coat, not mixed into the concrete itself, where they'd be buried below the surface.
            </p>
            <p>
              Chlorinated pool water is another factor unique to pool decks. Splash-out and backwash water contains chlorine levels that chemically attack the calcium hydroxide in standard concrete, gradually weakening the surface paste. We use a slightly richer mix design (higher cement content) and apply a penetrating silane-siloxane sealer that blocks chlorine penetration while still allowing the concrete to breathe. This sealer must be reapplied every 2-3 years in our climate — a small investment that prevents costly surface repairs.
            </p>
            <p>
              Joint design around pools is particularly critical in Northern Illinois. We install isolation joints where the deck meets the pool coping, allowing the slab and pool structure to move independently during frost heave. Control joints are cut in a radial pattern from the pool edge, typically every 8-10 feet, to control cracking direction. Without proper jointing, freeze-thaw movement will create random diagonal cracks that are nearly impossible to repair aesthetically. Every joint is filled with a flexible, self-leveling polyurethane sealant rated for pool chemical exposure and UV stability.
            </p>
          </div>
        </div>
      </section>

      <BuildStandardSection variant="pool-decks" />

      <ProudlyServingSection serviceName="Pool Decks" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Build the Pool Deck You Deserve.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            A cracked, uneven pool deck is more than ugly — it's dangerous. Upgrade to a beautiful, slip-resistant concrete surface that your family can enjoy all summer long.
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

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Premium pool deck materials selected for safety, durability, and comfort underfoot.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Slip-Resistant Concrete", desc: "High-PSI concrete with air entrainment and broom-finish textures engineered for wet environments and bare-foot safety around pools." },
              { name: "Cool Deck Coatings", desc: "Specialized acrylic coatings that reflect heat and reduce surface temperature by up to 40%, keeping the deck comfortable on hot summer days." },
              { name: "Stamped Concrete Overlays", desc: "Decorative overlays that mimic natural stone, brick, or tile patterns while providing a durable, slip-resistant surface for pool surrounds." },
              { name: "Acrylic Sealers", desc: "UV-resistant, chlorine-proof sealers that protect against fading, staining, and freeze-thaw damage while enhancing color and texture." },
              { name: "Fiber Mesh Reinforcement", desc: "Polypropylene fibers mixed into the concrete to reduce shrinkage cracking and improve long-term surface integrity around the pool." },
              { name: "Expansion Joint Materials", desc: "Flexible, weather-resistant joint fillers that absorb thermal expansion and contraction, preventing stress cracks in the deck surface." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Pool Deck Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Illinois pool decks face unique challenges from weather, chemicals, and constant use.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Surface Cracking & Spalling", detail: "Freeze-thaw cycles and chlorine exposure cause surface flaking and cracks that worsen each season if left unrepaired." },
              { issue: "Fading & Discoloration", detail: "UV exposure and pool chemicals bleach color from stamped or sealed surfaces, leaving the deck looking dull and worn." },
              { issue: "Slip Hazards", detail: "Worn sealers and smooth, polished surfaces lose their grip when wet, creating dangerous slip zones around the pool." },
              { issue: "Poor Drainage & Ponding", detail: "Settling or improper grading causes water to pool on the deck surface, leading to algae growth, staining, and accelerated deterioration." },
              { issue: "Uneven or Sunken Sections", detail: "Soil erosion and settling beneath the slab create trip hazards and uneven surfaces that collect standing water." },
              { issue: "Expansion Joint Failure", detail: "Dried-out or missing joint sealant allows water infiltration into the sub-base, accelerating frost heave and structural damage." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for pool deck projects in McHenry and Lake County.</p>
          <div className="space-y-4">
            {[
              { service: "Broom-Finish Pool Deck", range: "$10 - $16/sqft", note: "Standard slip-resistant finish with proper grading and drainage." },
              { service: "Stamped Concrete Pool Deck", range: "$15 - $25/sqft", note: "Decorative stamped patterns with color hardener and sealer." },
              { service: "Cool Deck Coating", range: "$12 - $20/sqft", note: "Heat-reflective coating applied over new or existing concrete." },
              { service: "Pool Deck Resurfacing", range: "$8 - $15/sqft", note: "Overlay existing deck with new decorative or textured finish." },
              { service: "Crack & Spall Repair", range: "$300 - $1,500", note: "Targeted repair of damaged areas without full replacement." }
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
            <p className="text-lg text-slate-600">Everything you need to know about concrete pool decks.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about pool decks.</p>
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
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete Patios & Driveways</Link></li>
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveway & Patio Installation</Link></li>
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Concrete Repair</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Complete Concrete Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/lakemoor" className="text-slate-600 hover:text-primary transition-colors">Pool Deck Contractor in Lakemoor</Link></li>
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Concrete Pool Deck Services in Cary, IL</Link></li>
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
      <RelatedReading slugs={["how-to-extend-life-of-stamped-concrete-patio", "how-to-choose-right-concrete-finish-for-your-project", "how-to-protect-concrete-from-salt-damage-illinois"]} />

      <Footer />
    </div>
  );
}