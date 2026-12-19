import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Wrench, ChevronDown } from "lucide-react";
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
import repairImg1 from "@assets/Screenshot_2026-03-06_at_9.07.48_AM_1772811721948.webp";
import heroRepairImg from "@assets/Screenshot_2026-03-08_at_12.43.27_AM_1772952242818.webp";
import { concreteRepairFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { concreteRepairQuickAnswer } from "@/data/quickAnswerData";
import { concreteRepairHowTo } from "@/data/howToData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function ConcreteRepair() {
  const projectGallery = [repairImg1];
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Concrete Repair & Resurfacing in McHenry County, IL"
        description="Cracked or sunken concrete? Expert concrete repair & resurfacing in McHenry & Lake County, IL. Save up to 60% vs full replacement. Free estimates — (224) 441-5284."
        canonical="/concrete-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Concrete Repair & Resurfacing", description: "Crack repair, leveling, resurfacing, and patching of damaged concrete surfaces in McHenry and Lake County, Illinois.", url: "/concrete-repair", estimatedCost: "300-1500 per repair", serviceOutput: "Sealed cracks, leveled slabs, restored concrete surfaces", howToSteps: concreteRepairHowTo.howToSteps, howToName: concreteRepairHowTo.howToName }}
        reviews={getReviewsByService("Concrete Repair")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroRepairImg} alt="Concrete repair and resurfacing on residential slab in Lakemoor IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Wrench className="h-4 w-4" />
              Fix It Before It Spreads
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Concrete Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Cracked, sunken, or crumbling concrete doesn't always need full replacement. Our professional repair services restore structural integrity and curb appeal at a fraction of the cost — saving you time and money across McHenry and Lake County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-repair" data-testid="btn-hero-learn">
                  When to Repair vs. Replace
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...concreteRepairQuickAnswer} />

      <section id="why-repair" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/rcc_concrete_cutting.webp" alt="Settled concrete slab with cracks before leveling repair in Round Lake IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Settling, cracking, and spalling concrete caused by freeze-thaw damage</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                What's Causing Your Concrete to Fail?
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Illinois concrete takes a beating. Harsh freeze-thaw cycles, soil settling, tree root pressure, and poor original pours all contribute to cracks, sinking slabs, and surface deterioration. Left unchecked, small problems quickly become expensive replacements.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                The good news? Many concrete issues can be professionally repaired — restoring full structural integrity and extending the life of your existing slab by years or even decades. Knowing when to repair versus replace is the key to saving money.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Common Signs You Need Concrete Repair:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Hairline or widening cracks across driveways, sidewalks, or patios",
                    "Uneven or sunken slab sections creating trip hazards",
                    "Surface spalling — flaking, pitting, or exposed aggregate",
                    "Water pooling in areas that previously drained properly",
                    "Crumbling or disintegrating edges and control joints"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Repair Services</h2>
            <p className="text-xl text-slate-600">
              From crack injection to full slab leveling, RCC Masonry & Concrete offers a complete range of repair solutions tailored to the specific problem — not a one-size-fits-all approach.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Structural Bonding",
                desc: "For cracks, we don't just 'caulk' them. We grind them open and use structural epoxy injections or carbon fiber staples to bond the concrete back together, preventing the crack from returning next winter.",
                icon: Wrench
              },
              {
                title: "2. Surface Preparation",
                desc: "For resurfacing, we use industrial diamond grinders to remove the top layer of 'dead' concrete. This guarantees the new overlay has a mechanical bond to the original slab, ensuring it won't peel or flake.",
                icon: Hammer
              },
              {
                title: "3. Polymer-Modified Finish",
                desc: "We apply high-strength, polymer-modified cementitious coatings that are stronger than standard concrete. We finish with a protective sealer to guarantee a uniform, durable, and slip-resistant surface.",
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

          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {[
              {
                title: "Spall & Surface Repair",
                desc: "Flaking and pitting surfaces are ground down and patched with high-strength repair mortars that match your existing concrete color and texture."
              },
              {
                title: "Joint Sealing",
                desc: "Deteriorated control joints and expansion joints are cleaned and resealed with flexible, weather-resistant sealants to prevent water intrusion and weed growth."
              },
              {
                title: "Repair vs. Replace Assessment",
                desc: "Not sure what your concrete needs? We provide honest assessments — recommending repair when it makes sense and replacement only when structurally necessary."
              }
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Expert Insight: Why Concrete Deteriorates Faster in McHenry & Lake County
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              Concrete deterioration in Northern Illinois follows a predictable pattern driven by our unique combination of freeze-thaw cycling, road salt exposure, and clay soil instability. Understanding these mechanisms is the difference between choosing a repair method that lasts and one that wastes your money. The most common failure we see in McHenry and Lake County is <em>surface scaling</em> — the top layer of concrete flaking off in thin sheets, often after just 2-3 winters. This almost always indicates the original concrete was either finished too aggressively (overworked with a steel trowel, which seals the surface and traps bleed water) or poured without adequate air entrainment.
            </p>
            <p>
              De-icing salts dramatically accelerate concrete damage. When rock salt dissolves into the surface, it lowers the freezing point of water unevenly — creating pockets of ice and liquid water at different depths within the concrete. This "salt scaling" phenomenon generates internal pressures far greater than simple freeze-thaw alone, literally popping the surface apart in flakes and patches. Homes on main roads in Crystal Lake, Huntley, and Barrington see 3-5x faster surface deterioration than homes on quiet residential streets, purely due to salt exposure from snowplows.
            </p>
            <p>
              For repair, we match the solution to the damage type. Surface scaling under ¼" deep responds well to polymer-modified overlay — a thin (⅜" to ½") cementitious coating that bonds chemically to the existing concrete and restores a smooth, air-entrained surface. Structural cracking from soil settlement requires routing the crack, injecting flexible polyurethane caulk (not rigid epoxy, which will crack again with soil movement), and addressing the drainage or soil issue causing the settlement. For spalled or crumbling edges, we saw-cut beyond the damaged area and pour a bonded repair using a concrete bonding agent and low-shrinkage repair mix.
            </p>
            <p>
              The critical factor most homeowners miss: repair timing. In our climate, concrete repairs must be performed when temperatures will stay above 50°F for at least 7 consecutive days — typically May through mid-October. Repairs done in marginal weather (below 45°F overnight) will not cure properly and will fail within the first winter. We also apply a penetrating silane sealer after every repair to block future moisture intrusion, extending the repair life by an estimated 40-60% compared to unsealed surfaces.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
            Concrete Repair Methods: Matching the Fix to the Damage Type
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Not all concrete damage is the same, and not all repair methods work for every situation. Using the wrong approach in our freeze-thaw climate wastes money and often fails within the first winter. Here's how we diagnose and match repair method to damage:
          </p>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Damage Type</th>
                  <th className="p-4 font-bold">What It Looks Like</th>
                  <th className="p-4 font-bold text-primary">Repair Method</th>
                  <th className="p-4 font-bold">Materials We Use</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Surface Scaling</td>
                  <td className="p-4 text-slate-600">Top layer flaking off in thin sheets, rough texture</td>
                  <td className="p-4 text-primary font-semibold">Polymer-modified overlay (⅜"–½")</td>
                  <td className="p-4 text-slate-600">Cementitious overlay with polymer bonding agent; air-entrained to resist future scaling</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Structural Cracking</td>
                  <td className="p-4 text-slate-600">Cracks wider than ¼", often diagonal, may have vertical offset</td>
                  <td className="p-4 text-primary font-semibold">Routing + flexible polyurethane fill</td>
                  <td className="p-4 text-slate-600">Flexible (not rigid) sealant accommodates ongoing soil movement; routed to ½" width for proper adhesion</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Spalled Edges & Corners</td>
                  <td className="p-4 text-slate-600">Crumbling or broken concrete at slab edges, step noses, or joints</td>
                  <td className="p-4 text-primary font-semibold">Saw-cut & bonded partial-depth repair</td>
                  <td className="p-4 text-slate-600">Saw-cut 1" beyond damage, apply bonding agent, pour low-shrinkage repair mix with fiber reinforcement</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Settlement/Sinking</td>
                  <td className="p-4 text-slate-600">Slab has dropped creating trip hazards, water pooling</td>
                  <td className="p-4 text-primary font-semibold">Mudjacking or polyurethane foam lifting</td>
                  <td className="p-4 text-slate-600">Hydraulic lifting to original grade; polyurethane foam is lighter and more precise for Lake County's clay soils</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Pop-Outs</td>
                  <td className="p-4 text-slate-600">Small cone-shaped holes in surface, often with a pebble at the bottom</td>
                  <td className="p-4 text-primary font-semibold">Fill with non-shrink repair mortar</td>
                  <td className="p-4 text-slate-600">Caused by soft aggregate particles absorbing water and expanding; cosmetic repair + sealer prevents recurrence</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Full-Depth Failure</td>
                  <td className="p-4 text-slate-600">Entire slab sections crumbling, multiple intersecting cracks, rebar exposed</td>
                  <td className="p-4 text-primary font-semibold">Remove and replace (full tear-out)</td>
                  <td className="p-4 text-slate-600">When repair cost exceeds 50% of replacement cost, full tear-out with proper sub-base is the better investment</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl">
            <h3 className="text-xl font-black text-slate-900 mb-3">Post-Repair Sealing: The Step That Extends Repair Life by 40-60%</h3>
            <p className="text-slate-700 leading-relaxed">
              After every concrete repair, we apply a penetrating silane sealer to the repaired area and surrounding concrete. This invisible sealer bonds chemically with the concrete matrix and blocks water from penetrating the surface — the primary cause of freeze-thaw damage in Northern Illinois. A sealed repair lasts 40-60% longer than an unsealed one because it eliminates the moisture that drives the freeze-thaw destruction cycle. We recommend reapplication every 3-5 years for maximum protection.
            </p>
          </div>
        </div>
      </section>

      <BuildStandardSection variant="concrete-repair" />

      <ProudlyServingSection serviceName="Concrete Repair" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Stop the Damage Before It Spreads.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            A small crack today can become a full slab replacement tomorrow. Get a professional assessment and save thousands with timely concrete repair from RCC Masonry & Concrete.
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

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-slate-900 font-heading">Expert Repair Work</h2>
            <p className="text-xl text-slate-600">
              See the difference professional patching and structural bonding makes for failing concrete.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            {projectGallery.map((img, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden shadow-lg aspect-video">
                <img src={img} alt={["Concrete crack repair and slab resurfacing in Lakemoor IL", "Concrete leveling and patching on residential driveway in Crystal Lake IL", "Spalled concrete surface repaired and sealed in Grayslake IL"][i] || "Concrete repair project in McHenry County IL"} className="w-full h-full object-cover" loading="lazy" decoding="async" width="800" height="450" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Professional-grade repair materials that restore structural integrity and outlast the original concrete.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Epoxy Injection Systems", desc: "Two-part structural epoxies injected under pressure into cracks, bonding concrete back together with strength exceeding the original slab." },
              { name: "Polyurethane Foam", desc: "Expanding foam injected beneath sunken slabs to lift and level them without excavation — a fast, minimally invasive solution for settling concrete." },
              { name: "Polymer-Modified Overlay", desc: "High-strength cementitious coatings reinforced with polymers that bond to existing concrete, restoring a smooth, durable surface over spalled areas." },
              { name: "Carbon Fiber Staples", desc: "Industrial carbon fiber stitching embedded across cracks to prevent further movement and provide permanent structural reinforcement." },
              { name: "Hydraulic Cement", desc: "Fast-setting, water-resistant cement used for patching and filling voids in deteriorated concrete, especially in wet or below-grade applications." },
              { name: "Penetrating Sealers", desc: "Silane/siloxane sealers that penetrate the concrete surface to block water intrusion and protect against freeze-thaw damage and salt exposure." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Concrete Repairs We Handle</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">The most frequent concrete problems we fix for homeowners and businesses across Northern Illinois.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Slab Cracks & Fractures", detail: "Hairline to wide cracks caused by freeze-thaw cycles, soil movement, or poor original installation — repaired with epoxy injection or carbon fiber staples." },
              { issue: "Settling & Sunken Slabs", detail: "Sections of driveway, sidewalk, or patio that have sunk due to soil erosion or compaction — lifted and leveled with polyurethane foam injection." },
              { issue: "Surface Spalling & Flaking", detail: "Concrete surfaces that are pitting, flaking, or exposing aggregate — resurfaced with polymer-modified overlays for a smooth, durable finish." },
              { issue: "Control Joint Failure", detail: "Deteriorated or missing joint sealant that allows water infiltration, weed growth, and accelerated freeze-thaw damage between slab sections." },
              { issue: "Edge Crumbling & Deterioration", detail: "Driveway and sidewalk edges breaking apart from salt exposure, snowplow contact, or poor original forming — rebuilt with high-strength repair mortar." },
              { issue: "Water Pooling & Drainage Issues", detail: "Improper grading or settled slabs causing standing water that accelerates deterioration — corrected by leveling and regrading the affected areas." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Repair costs a fraction of full replacement — here's what to expect in the McHenry County area.</p>
          <div className="space-y-4">
            {[
              { service: "Crack Injection (Epoxy)", range: "$300 - $800", note: "Per crack — structural bonding for hairline to moderate cracks." },
              { service: "Slab Leveling (Foam Injection)", range: "$500 - $1,500", note: "Per slab section — lifts and levels sunken concrete without replacement." },
              { service: "Surface Resurfacing / Overlay", range: "$5 - $12/sqft", note: "Polymer-modified overlay to restore spalled or deteriorated surfaces." },
              { service: "Joint Sealing & Repair", range: "$3 - $8/linear ft", note: "Clean, fill, and seal deteriorated control and expansion joints." },
              { service: "Edge Repair & Patching", range: "$300 - $1,000", note: "Rebuild crumbling edges and damaged corners with high-strength mortar." },
              { service: "Full Slab Repair (Complex)", range: "$1,000 - $2,000+", note: "Multi-method repair combining injection, leveling, and resurfacing." }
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
            <p className="text-lg text-slate-600">Everything you need to know about concrete repair.</p>
          </div>
          
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
                >
                  <h3 className="font-bold text-slate-900 text-lg">{item.question}</h3>
                  <ChevronDown
                    className={`h-6 w-6 text-primary shrink-0 transition-transform ${
                      expandedFaq === i ? "rotate-180" : ""
                    }`}
                  />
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns and discuss your specific repair needs.</p>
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
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveway & Patio Installation</Link></li>
                <li><Link href="/concrete-steps" className="text-slate-600 hover:text-primary transition-colors">Concrete Step Building & Replacement</Link></li>
                <li><Link href="/concrete-sidewalks" className="text-slate-600 hover:text-primary transition-colors">Concrete Sidewalk Installation</Link></li>
                <li><Link href="/sinking-concrete-driveway-repair" className="text-slate-600 hover:text-primary transition-colors">Sinking Driveway Repair</Link></li>
                <li><Link href="/uneven-sidewalk-repair" className="text-slate-600 hover:text-primary transition-colors">Uneven Sidewalk Repair</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair & Restoration</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Concrete Repair in Crystal Lake, IL</Link></li>
                <li><Link href="/service-area/mundelein" className="text-slate-600 hover:text-primary transition-colors">Concrete Repair Services in Mundelein</Link></li>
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
      <RelatedReading slugs={["what-causes-cracks-in-concrete", "concrete-driveway-repair-guide", "how-to-protect-concrete-from-salt-damage-illinois", "emergency-concrete-repair-near-me"]} />

      <LearnCallout slugs={["driveway-anatomy", "concrete-curing-timeline"]} />
      <Footer />
    </div>
  );
}