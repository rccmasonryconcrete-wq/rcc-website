import { Phone, CheckCircle2, Flame, ShieldAlert, Hammer, MapPin, Search, Wind, Droplets, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { chimneyRepairFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { chimneyRepairQuickAnswer } from "@/data/quickAnswerData";
import { chimneyRepairHowTo } from "@/data/howToData";
import LearnCallout from "@/components/learn/LearnCallout";

const heroImage = "/images/rcc_stone_chimney_build.webp";
const capImage = "/images/rcc_chimney_cap.webp";

export default function ChimneyRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Chimney Repair in McHenry County, IL"
        description="Chimney repair, rebuilds & crown restoration in McHenry & Lake County, IL. Licensed masonry pros. Call (224) 441-5284 for a free estimate."
        canonical="/chimney-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Chimney Repair & Rebuilding", description: "Expert chimney repair, crown restoration, flue relining, and complete chimney rebuilds in McHenry and Lake County, Illinois.", url: "/chimney-repair", estimatedCost: "200-10000+", serviceOutput: "Repaired chimney structure, restored crown, waterproofed flue system", howToSteps: chimneyRepairHowTo.howToSteps, howToName: chimneyRepairHowTo.howToName }}
        reviews={getReviewsByService("Chimney Repair")}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/70 z-10"></div>
          <img loading="eager" fetchPriority="high" 
            src={heroImage} 
            alt="Chimney repair and rebuild on residential roof in Crystal Lake IL" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Flame className="h-4 w-4" />
              Safety & Structural Integrity
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Chimney Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From Level 2 inspections and flu cleaning to full structural rebuilds and custom caps. We keep your family safe and your chimney functioning perfectly through harsh Illinois winters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 for an Inspection
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...chimneyRepairQuickAnswer} />

      {/* Comprehensive Services Section */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-foreground">Our Chimney Services</h2>
            <p className="text-xl text-slate-600">
              A damaged chimney is a serious fire and structural hazard. We provide a full suite of services to restore, protect, and maintain your chimney top-to-bottom.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Professional Inspections",
                desc: "Thorough visual and camera inspections to identify creosote buildup, cracked flues, and masonry damage before they become dangerous.",
                icon: Search
              },
              {
                title: "Chimney Sweeping & Cleaning",
                desc: "Safe removal of dangerous creosote, soot, and blockages to prevent chimney fires and ensure proper drafting and ventilation.",
                icon: Wind
              },
              {
                title: "Flue Repair & Relining",
                desc: "Installation of durable stainless steel liners to repair cracked clay flues, preventing carbon monoxide leaks into your home.",
                icon: Flame
              },
              {
                title: "Chimney Caps & Chase Covers",
                desc: "Custom-fitted stainless steel caps to keep rain, snow, birds, and animals out while stopping dangerous sparks from escaping.",
                icon: ShieldAlert
              },
              {
                title: "Tuckpointing & Masonry",
                desc: "Grinding out and replacing crumbling mortar joints to restore structural integrity and stop water from freezing and spalling your bricks.",
                icon: Hammer
              },
              {
                title: "Waterproofing & Crown Repair",
                desc: "Repairing cracked concrete chimney crowns and applying breathable masonry water repellents to stop freeze-thaw damage.",
                icon: Droplets
              }
            ].map((step, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 p-8 rounded-2xl relative overflow-hidden group hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                <div className="bg-primary/10 text-primary w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Danger of Neglect Section */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 relative rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 border-4 border-primary/30 z-10 rounded-xl pointer-events-none"></div>
              <img loading="lazy" decoding="async" 
                src={capImage} 
                alt="Rebuilt brick chimney with stainless steel cap in Wauconda IL" 
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
            
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Water is Your Chimney's Worst Enemy
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Because your chimney sits entirely exposed above your roofline, it takes the brunt of Illinois' brutal freeze-thaw cycles. When a chimney cap is missing or a concrete crown cracks, water enters the masonry system.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                As temperatures drop below freezing, that trapped water expands, physically breaking apart mortar joints and popping the faces off your bricks (a process called spalling). 
              </p>
              
              <div className="bg-white p-6 rounded-xl border-l-4 border-primary shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-3 flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5" /> The RCC Prevention Plan
                </h3>
                <p className="text-slate-600 mb-3">To permanently stop water damage, we recommend a three-step approach:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-slate-700"><strong>1.</strong> Install a custom stainless steel chimney cap</li>
                  <li className="flex items-center gap-2 text-slate-700"><strong>2.</strong> Repair or pour a new sloped concrete crown</li>
                  <li className="flex items-center gap-2 text-slate-700"><strong>3.</strong> Tuckpoint failing joints & apply silane-siloxane waterproofing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Expert Insight: How Northern Illinois Winters Destroy Chimneys From the Inside Out
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              Your chimney is the most exposed masonry structure on your entire property. While the walls of your home are protected by roof overhangs and rain gutters, your chimney rises above the roofline completely unshielded — absorbing the full force of every rainstorm, ice event, and temperature swing McHenry and Lake County deliver. In a typical Northern Illinois winter, chimneys experience over 80 freeze-thaw cycles, with temperature swings of 40-60°F in a single day not uncommon during March "thaw-and-refreeze" periods.
            </p>
            <p>
              The damage sequence is predictable and progressive. First, the concrete crown at the top develops hairline cracks from thermal expansion. Water enters these cracks and freezes overnight, widening them. Within 2-3 winters, the crown cracks become large enough to funnel significant rainfall directly into the masonry. At that point, the mortar joints between your chimney bricks begin absorbing moisture. Each freeze cycle expands trapped water by 9%, physically pulverizing the mortar from within. By year 5, you'll notice mortar falling out in chunks, and the brick faces themselves will begin "spalling" — flaking off in layers as the internal freeze pressure destroys the brick from the inside.
            </p>
            <p>
              What makes chimney repair in our region particularly technical is the material selection. The crown must be poured with a flexible, high-bond concrete mix — never standard mortar, which is too brittle for the exposed horizontal surface. We use a polymer-modified crown mix that bonds permanently to the brick and flexes with thermal movement. For the chimney cap, we exclusively install stainless steel (never galvanized, which rusts through in 5-7 years in our salt-air winters). And for the tuckpointing work, we match mortar type to your brick era: lime-based for pre-1930s chimneys, Type N with 6% air entrainment for modern construction.
            </p>
            <p>
              The flashing where your chimney meets the roofline is another critical failure point specific to our climate. Ice dams that form at the chimney-roof junction in January and February force water upward underneath step flashing, causing interior leaks that homeowners often mistake for roof problems. Proper counter-flashing set into a reglet cut directly into the mortar joint — not surface-mounted with caulk — is the only permanent solution. This level of detail is what separates a chimney repair that lasts 25+ years from one that fails within 5.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
            Chimney Materials That Survive Illinois Winters — And Those That Don't
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Chimneys are the most exposed masonry structure on your home — no roof overhang, no shelter from wind-driven rain, and direct exposure to freeze-thaw from every direction. The materials used in chimney repair must be specifically selected for this extreme exposure:
          </p>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Component</th>
                  <th className="p-4 font-bold">Wrong Material (Common Mistake)</th>
                  <th className="p-4 font-bold text-primary">What We Use</th>
                  <th className="p-4 font-bold">Expected Lifespan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Chimney Cap</td>
                  <td className="p-4 text-slate-600">Galvanized steel (rusts in 5-7 years)</td>
                  <td className="p-4 text-primary font-semibold">304 stainless steel with mesh screen</td>
                  <td className="p-4 text-slate-600">Lifetime — won't corrode from salt air or moisture</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Crown Coat</td>
                  <td className="p-4 text-slate-600">Standard mortar (cracks within 2-3 winters)</td>
                  <td className="p-4 text-primary font-semibold">Polymer-modified crown mix with fiber reinforcement</td>
                  <td className="p-4 text-slate-600">15-20+ years; flexes with thermal movement without cracking</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Flashing</td>
                  <td className="p-4 text-slate-600">Roof cement/tar sealant (fails in 3-5 years)</td>
                  <td className="p-4 text-primary font-semibold">Step flashing + counter-flashing set into mortar joint</td>
                  <td className="p-4 text-slate-600">25-30+ years; two-piece system allows roof and chimney to move independently</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Tuckpointing Mortar</td>
                  <td className="p-4 text-slate-600">Type S (too rigid for chimney thermal cycling)</td>
                  <td className="p-4 text-primary font-semibold">Type N with 6% air entrainment, color-matched</td>
                  <td className="p-4 text-slate-600">20-30 years; flexes with expansion/contraction without cracking brick</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Flue Liner</td>
                  <td className="p-4 text-slate-600">Patching cracked clay tiles (temporary fix)</td>
                  <td className="p-4 text-primary font-semibold">316 stainless steel liner (full length)</td>
                  <td className="p-4 text-slate-600">Lifetime; resists creosote corrosion, thermal shock, and condensation acids</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Waterproof Sealer</td>
                  <td className="p-4 text-slate-600">Paint or film-forming sealer (traps moisture)</td>
                  <td className="p-4 text-primary font-semibold">Penetrating silane-siloxane breathable sealer</td>
                  <td className="p-4 text-slate-600">5-7 years per application; blocks water in, allows vapor out — critical for chimney masonry</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl">
            <h3 className="text-xl font-black text-slate-900 mb-3">The Counter-Flashing Detail Most Roofers Skip</h3>
            <p className="text-slate-700 leading-relaxed">
              Proper chimney flashing is a two-piece system: step flashing woven into the shingles, and counter-flashing set into a reglet (groove) cut into the mortar joint and sealed with urethane caulk. Most roofers in McHenry and Lake County skip the counter-flashing and instead smear roof cement over the step flashing — a shortcut that fails within 3-5 years as the tar dries and cracks. Because we're masons (not roofers), we understand that the chimney and roof move independently; the two-piece flashing system allows this movement without breaking the water seal. It's the difference between a repair that lasts 5 years and one that lasts 25.
            </p>
          </div>
        </div>
      </section>

      <ProudlyServingSection serviceName="Chimney Repair" />

      {/* Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Don't Wait for Winter to Test Your Chimney.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            A small leak or blockage today can lead to devastating structural damage or a fire hazard tomorrow. Schedule your professional inspection now.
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We use only professional-grade materials engineered to withstand Illinois' extreme weather and keep your chimney safe for decades.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Firebrick", desc: "Heat-resistant brick rated for extreme temperatures, used to line fireboxes and rebuild interior chimney walls exposed to direct flame." },
              { name: "Refractory Mortar", desc: "High-temperature mortar specifically formulated for firebox and flue repairs — standard mortar cracks under heat, refractory mortar does not." },
              { name: "Stainless Steel Flue Liners", desc: "Durable, corrosion-resistant liners inserted inside the chimney to safely contain heat and combustion gases, replacing cracked clay tiles." },
              { name: "Custom Chimney Caps", desc: "Heavy-gauge stainless steel caps custom-fitted to your flue to keep out rain, snow, animals, and debris while preventing spark escape." },
              { name: "Crown Sealant & Concrete", desc: "Flexible, weather-resistant crown coatings and high-strength concrete used to repair or replace cracked chimney crowns that let water in." },
              { name: "Silane-Siloxane Waterproofing", desc: "Breathable, penetrating water repellent applied to exterior masonry to block rain absorption while allowing interior moisture vapor to escape." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Chimney Repairs We Handle</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Northern Illinois weather is brutal on chimneys. These are the most common problems we diagnose and fix for homeowners in McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Cracked or Deteriorated Crown", detail: "The concrete cap on top of your chimney cracks from freeze-thaw cycles, allowing water to pour directly into the masonry system and accelerate damage." },
              { issue: "Missing or Damaged Chimney Cap", detail: "Without a cap, rain, snow, birds, and animals enter the flue freely — leading to moisture damage, blockages, and potential fire hazards." },
              { issue: "Deteriorated Flue Liner", detail: "Cracked clay flue tiles allow carbon monoxide and extreme heat to escape into your home's framing, creating serious fire and health risks." },
              { issue: "Leaning or Separating Chimney", detail: "Foundation settling or severe mortar deterioration can cause the entire chimney stack to lean away from the house, requiring partial or full rebuild." },
              { issue: "Spalling Brick & Mortar Failure", detail: "Water trapped in masonry freezes and expands, popping brick faces off and crumbling mortar joints — the #1 chimney issue in Illinois winters." },
              { issue: "Water Leaks Around Chimney", detail: "Failed flashing, cracked crowns, or deteriorated mortar allow water into your roof system, causing interior stains, mold, and structural rot." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for chimney services in the McHenry and Lake County area. Every project gets a free, detailed estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Chimney Cap Installation", range: "$200 - $600", note: "Custom stainless steel cap fitted to your flue size" },
              { service: "Crown Repair or Replacement", range: "$500 - $1,500", note: "Patching cracks or pouring a new sloped concrete crown" },
              { service: "Chimney Tuckpointing", range: "$1,000 - $3,000", note: "Depends on chimney size, height, and accessibility" },
              { service: "Flue Liner Replacement", range: "$1,500 - $3,500", note: "Stainless steel liner installed from top to firebox" },
              { service: "Partial Chimney Rebuild", range: "$2,000 - $5,000", note: "Rebuilding the top portion above the roofline" },
              { service: "Full Chimney Rebuild", range: "$5,000 - $10,000+", note: "Complete tear-down and reconstruction with new materials" }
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
            <p className="text-lg text-slate-600">Everything you need to know about chimney repair and maintenance.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about chimney repair and maintenance.</p>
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
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Masonry Repair</Link></li>
                <li><Link href="/lintel-repair" className="text-slate-600 hover:text-primary transition-colors">Lintel Repair & Replacement</Link></li>
                <li><Link href="/leaning-chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Leaning Chimney Repair</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">All Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/chimney-repair-lake-county-il" className="text-slate-600 hover:text-primary transition-colors font-semibold">Chimney Repair in Lake County, IL →</Link></li>
                <li><Link href="/service-area/woodstock" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair in Woodstock, IL</Link></li>
                <li><Link href="/service-area/mundelein" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Mundelein, IL</Link></li>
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
      <RelatedReading slugs={["how-to-know-when-chimney-needs-repair", "chimney-repair-vs-rebuild", "chimney-inspection-repair-schedule", "case-study-chimney-rebuild-crystal-lake-il"]} />

      <LearnCallout slugs={["brick-doctor", "freeze-thaw"]} />
      <Footer />
    </div>
  );
}