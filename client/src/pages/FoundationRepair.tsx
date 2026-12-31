import { useState } from "react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Phone, AlertTriangle, ShieldAlert, Wrench, Droplets, ArrowDownToLine, Activity, Layers, Repeat, ShieldCheck, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { foundationRepairFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { foundationRepairQuickAnswer } from "@/data/quickAnswerData";
import { foundationRepairHowTo } from "@/data/howToData";

const heroImage = "/images/rcc_cracked_brick.webp";
const damageImage = "/images/rcc_staircrack_brick.webp";

export default function FoundationRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Foundation Repair in McHenry & Lake County, IL"
        description="Structural foundation repair in McHenry & Lake County, IL. Crack injection, wall stabilization & waterproofing by licensed contractors. Free estimates — (224) 441-5284."
        canonical="/foundation-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Foundation Repair & Waterproofing", description: "Structural foundation crack injection, wall stabilization, and basement waterproofing by licensed contractors in McHenry and Lake County, Illinois.", url: "/foundation-repair", estimatedCost: "500-15000+", serviceOutput: "Stabilized foundation, sealed cracks, waterproofed basement walls", howToSteps: foundationRepairHowTo.howToSteps, howToName: foundationRepairHowTo.howToName }}
        reviews={getReviewsByService("Foundation Repair")}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10"></div>
          <img loading="eager" fetchPriority="high" 
            src={heroImage} 
            alt="Foundation crack repair on residential home in McHenry County IL" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <ShieldCheck className="h-4 w-4" />
              Secure Your Home's Base
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Structural <span>Foundation Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              A compromised foundation threatens your entire home. We don't believe in "one-size-fits-all" fixes. We diagnose the specific structural failure and apply targeted, engineered solutions to permanently stabilize your property.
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

      <QuickAnswerBlock {...foundationRepairQuickAnswer} />

      {/* Problem Section */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
                Why Foundations Fail in Illinois
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Northern Illinois soil is heavily clay-based. When it rains, the clay absorbs water and expands, putting immense "hydrostatic pressure" on your foundation walls. When it dries, the soil shrinks, removing support and causing the foundation to settle.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Over decades, this constant expanding and contracting causes concrete to crack, block walls to bow inward, and footings to sink. Identifying exactly <em>how</em> your foundation is failing is the first step to choosing the right repair application.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs of Structural Movement:
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0"><AlertTriangle className="h-3 w-3" /></div>
                    <span className="font-medium text-slate-700">Horizontal or stair-step cracks in basement walls</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0"><AlertTriangle className="h-3 w-3" /></div>
                    <span className="font-medium text-slate-700">Doors and windows that stick or won't close properly</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0"><AlertTriangle className="h-3 w-3" /></div>
                    <span className="font-medium text-slate-700">Walls leaning or bowing inward</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0"><AlertTriangle className="h-3 w-3" /></div>
                    <span className="font-medium text-slate-700">Water actively leaking through floor or wall cracks</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 border-4 border-primary/30 z-10 rounded-xl pointer-events-none"></div>
              <img loading="lazy" decoding="async" 
                src={damageImage} 
                alt="Severe foundation wall cracking on home in Crystal Lake IL" 
                className="w-full h-auto aspect-[4/3] object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Hydrostatic pressure causing structural wall cracking</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tailored Solutions Section */}
      <section className="py-20 bg-slate-50 relative">
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900">Tailored Repair Applications</h2>
            <p className="text-xl text-slate-600">
              We diagnose the exact cause of your foundation issue and apply the specific structural engineering method required to fix it permanently. Here is exactly how we solve different failures.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* 1. Crack Repair */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl relative transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <Activity className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">1. Epoxy & Polyurethane Injection</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Best For:</strong> Minor, non-moving cracks and water infiltration in poured concrete walls.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                <strong>Our Process:</strong> We clean the crack thoroughly and install injection ports along its length. We then inject structural epoxy (for strength) or expanding polyurethane (to stop active water leaks) deep into the wall under pressure, completely filling the void from the inside out to restore structural integrity.
              </p>
            </div>

            {/* 2. Tuckpointing */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl relative transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <Layers className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">2. Foundation Tuckpointing</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Best For:</strong> Older block or brick foundations with deteriorating mortar joints.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                <strong>Our Process:</strong> Deteriorated mortar severely weakens block walls. We use specialized dustless grinders to remove the failing mortar to a uniform depth. We then inject high-strength structural mortar back into the joints, tooling it to create a waterproof, load-bearing seal that prevents further deterioration.
              </p>
            </div>

            {/* 3. Wall Reinforcement */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl relative transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">3. Wall Reinforcement Systems</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Best For:</strong> Walls that are bowing, leaning, or bulging inward from soil pressure.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                <strong>Our Process:</strong> Depending on the severity of the bow, we install structural supports to halt movement. This includes installing rigid steel I-beams, applying aerospace-grade carbon fiber straps directly to the wall, or installing wall anchors driven deep into the exterior yard to pull the wall back into alignment.
              </p>
            </div>

            {/* 4. Underpinning */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl relative transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <ArrowDownToLine className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">4. Underpinning & Piering</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Best For:</strong> Foundations that are actively sinking or settling due to weak soil beneath the footings.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                <strong>Our Process:</strong> We excavate down to the foundation footing. We then hydraulically drive heavy-duty steel push piers or helical piers deep into the earth until they hit solid bedrock or load-bearing strata. The weight of your home is then transferred from the weak soil onto these steel piers, permanently lifting and stabilizing the structure.
              </p>
            </div>

            {/* 5. Drainage */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl relative transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <Droplets className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">5. Drainage Improvements</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Best For:</strong> Stopping hydrostatic pressure and preventing future foundation movement.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                <strong>Our Process:</strong> Water is the enemy of foundations. We relieve pressure by installing interior or exterior French drain tile systems, installing high-capacity sump pumps, improving exterior soil grading to pitch water away from the home, and extending downspouts away from the foundation zone.
              </p>
            </div>

            {/* 6. Waterproofing */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl relative transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">6. Exterior Waterproofing</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Best For:</strong> Preventing ground water from penetrating porous block or concrete walls.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                <strong>Our Process:</strong> We excavate the exterior wall down to the footing. We repair any exterior cracks, apply a thick, rubberized elastomeric membrane to the wall, and install a dimpled drainage board. This creates an impenetrable barrier that forces water down to the drain tile instead of into your basement.
              </p>
            </div>

            {/* 7. Rebuild */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl relative transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <Repeat className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">7. Partial/Full Rebuilds</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Best For:</strong> Severely deteriorated block or stone foundations that are beyond saving.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                <strong>Our Process:</strong> When a wall has failed completely, we install heavy-duty shoring jacks to support the weight of the house above it. We then safely demolish the failed foundation section and rebuild it entirely using modern, reinforced concrete block or poured concrete, tying it seamlessly into the existing structure.
              </p>
            </div>

            {/* 8. Resurfacing */}
            <div className="bg-white border border-slate-200 p-8 rounded-2xl relative transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary/10 text-primary w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                  <Wrench className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">8. Concrete Resurfacing</h3>
              </div>
              <p className="text-slate-600 leading-relaxed mb-4">
                <strong>Best For:</strong> Foundations with surface flaking (spalling) but sound underlying structure.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                <strong>Our Process:</strong> We chip away all loose, flaking concrete until we reach solid material. We apply a bonding agent, then trowel on a specialized, high-strength structural repair mortar. This restores the smooth, uniform look of the wall and seals the aggregate from further freeze-thaw damage.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Expert Insight: Why Lake County Foundations Crack — The Science Behind the Damage
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              McHenry and Lake County sit on glacial-deposit clay soils that behave like a sponge — absorbing water and swelling in spring, then drying out and shrinking dramatically during summer droughts. This seasonal volume change creates what structural engineers call "differential settlement": different sections of your foundation move at different rates, generating concentrated stress that exceeds the concrete's tensile strength (typically only 400-500 PSI) and produces cracks.
            </p>
            <p>
              The frost line in Northern Illinois extends to 42 inches below grade — meaning your foundation footings must extend at least that deep to sit below the zone where soil freezes and expands. Homes built before modern code enforcement (pre-1970s) often have footings at only 30-36 inches, leaving them vulnerable to frost heave. When soil beneath a footing freezes and lifts one section of your wall while the adjacent section stays put, the resulting shear force cracks the wall along the weakest path — usually through window openings or at cold joints where the pour was interrupted.
            </p>
            <p>
              Horizontal cracks in block or poured walls tell a different story. These are caused by hydrostatic pressure — the literal weight of water-saturated clay soil pressing inward against your foundation wall. In Lake County, spring snowmelt can saturate soil to depths of 4-6 feet, generating lateral pressures exceeding 40 pounds per square foot. Block walls are especially vulnerable because the mortar joints between blocks are inherently weaker than the blocks themselves. When hydrostatic pressure exceeds the mortar's bond strength, the wall bows inward along the horizontal joint — a failure that, left unaddressed, will eventually cause the wall to collapse.
            </p>
            <p>
              RCC approaches each foundation differently based on the failure mechanism. For vertical settlement cracks under ¼ inch, epoxy injection bonds the crack at full structural strength while creating a waterproof seal. For horizontal bowing, we install carbon fiber reinforcement straps — rated at 14,000 PSI tensile strength — that permanently prevent further inward movement. For severe cases where the wall has moved more than 2 inches, we install steel I-beam braces anchored to the floor slab and floor joists. Every repair also addresses the root cause: exterior drainage, downspout extensions, and grading corrections that redirect water away from the foundation wall.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
            Foundation Repair Methods: When to Use Each in Northern Illinois
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Lake County's expansive clay soils create foundation problems that require specific repair methods. Using the wrong approach wastes money and can make the problem worse. Here's how we match repair method to damage type:
          </p>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Repair Method</th>
                  <th className="p-4 font-bold">Problem It Solves</th>
                  <th className="p-4 font-bold">Typical Cost</th>
                  <th className="p-4 font-bold">Illinois-Specific Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Epoxy Crack Injection</td>
                  <td className="p-4 text-slate-600">Non-structural shrinkage cracks (hairline to ¼")</td>
                  <td className="p-4 text-slate-600">$500–$1,500</td>
                  <td className="p-4 text-slate-600">Rigid structural bond; only appropriate when foundation is stable and crack is not actively moving</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Polyurethane Injection</td>
                  <td className="p-4 text-slate-600">Active water leaks, expanding cracks</td>
                  <td className="p-4 text-slate-600">$600–$1,800</td>
                  <td className="p-4 text-slate-600">Flexible seal accommodates seasonal clay soil movement; better than epoxy for Lake County's shifting soils</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-primary font-black">Carbon Fiber Straps</td>
                  <td className="p-4 text-slate-600">Bowing walls (up to 2" inward deflection)</td>
                  <td className="p-4 text-primary font-semibold">$800–$1,200/strap</td>
                  <td className="p-4 text-slate-600">10x stronger than steel per weight; prevents further inward movement from hydrostatic pressure and frost heave</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Steel I-Beam Braces</td>
                  <td className="p-4 text-slate-600">Severe bowing (over 2" deflection), actively moving walls</td>
                  <td className="p-4 text-slate-600">$1,000–$1,500/beam</td>
                  <td className="p-4 text-slate-600">Can be tightened over time to gradually straighten wall; anchored to footing and floor joist for full structural support</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Helical Piers</td>
                  <td className="p-4 text-slate-600">Foundation settling, sinking corners</td>
                  <td className="p-4 text-slate-600">$1,500–$3,000/pier</td>
                  <td className="p-4 text-slate-600">Screwed through clay into stable bearing soil (typically 15-25 ft deep in McHenry County); lifts foundation back to level</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Exterior Waterproofing</td>
                  <td className="p-4 text-slate-600">Chronic water infiltration, failed drain tile</td>
                  <td className="p-4 text-slate-600">$8,000–$15,000+</td>
                  <td className="p-4 text-slate-600">Excavation to footing, new drainage membrane + drain tile; essential for homes on high water table areas near Fox River and Chain O'Lakes</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl">
            <h3 className="text-xl font-black text-slate-900 mb-3">Why We Start Every Project with Crack Monitoring</h3>
            <p className="text-slate-700 leading-relaxed">
              Before recommending a repair method, we install crack monitors on active cracks for 2-4 weeks to determine if the foundation is still moving or has stabilized. A crack that hasn't moved in years needs a different solution than one that's actively widening. This diagnostic step prevents overbuilding (expensive overkill) and underbuilding (repair that fails within a year). It's standard practice for structural engineers — and should be standard for any foundation contractor working in Lake County's clay soils.
            </p>
          </div>
        </div>
      </section>

      <ProudlyServingSection serviceName="Foundation Repair" />

      {/* Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Don't Let Foundation Issues Compound.
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
            Foundation problems never fix themselves—they only get worse and more expensive over time. Contact our structural experts today for a comprehensive evaluation.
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We use engineered materials designed to permanently stabilize and protect your foundation.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Hydraulic Cement", desc: "Fast-setting, water-resistant cement that expands as it cures to create a watertight seal in active leaks and cracks." },
              { name: "Epoxy Injection Resin", desc: "Structural-grade epoxy injected under pressure to fill and bond concrete cracks, restoring full load-bearing capacity." },
              { name: "Carbon Fiber Straps", desc: "Aerospace-grade carbon fiber reinforcement bonded to bowing walls to halt inward movement and provide permanent stabilization." },
              { name: "Steel Push Piers", desc: "Heavy-duty galvanized steel piers driven to bedrock to permanently support and lift settling foundations." },
              { name: "Polyurethane Foam", desc: "Expanding polyurethane injection that fills voids and stops active water leaks through foundation walls and floor joints." },
              { name: "Waterproof Membranes", desc: "Rubberized elastomeric coatings applied to exterior foundation walls to create an impenetrable moisture barrier." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Foundation Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">These are the most frequent foundation problems we encounter in Northern Illinois homes.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Horizontal Cracks", detail: "Cracks running horizontally along basement walls indicate extreme hydrostatic soil pressure pushing against the foundation — a serious structural failure." },
              { issue: "Stair-Step Cracks", detail: "Diagonal cracks following mortar joints in block walls, typically caused by differential foundation settlement or soil movement." },
              { issue: "Bowing & Leaning Walls", detail: "Foundation walls bowing inward from clay soil expansion pressure — common in Illinois homes built on expansive clay soils." },
              { issue: "Water Seepage", detail: "Active water leaking through floor-wall joints, cracks, or porous block walls during heavy rain or snowmelt periods." },
              { issue: "Foundation Settlement", detail: "The foundation sinking unevenly due to weak or eroding soil beneath the footings, causing doors to stick and floors to slope." },
              { issue: "Deteriorating Block Walls", detail: "Concrete block foundations with crumbling mortar joints, spalling faces, or structural failure from decades of moisture exposure." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for foundation repair in McHenry and Lake County.</p>
          <div className="space-y-4">
            {[
              { service: "Crack Injection (Epoxy/Polyurethane)", range: "$500 - $1,500", note: "Per crack — sealing non-moving cracks and stopping active water leaks" },
              { service: "Wall Tuckpointing & Mortar Repair", range: "$1,500 - $3,000", note: "Repointing deteriorated mortar joints in block or brick foundation walls" },
              { service: "Carbon Fiber Wall Reinforcement", range: "$3,000 - $6,000", note: "Per wall — stabilizing bowing walls with carbon fiber strap systems" },
              { service: "Steel Pier Underpinning", range: "$5,000 - $10,000+", note: "Driving steel piers to bedrock to lift and stabilize settling foundations" },
              { service: "Exterior Waterproofing", range: "$4,000 - $8,000", note: "Excavation, membrane application, and drainage installation per wall" },
              { service: "Complete Foundation Rebuild", range: "$8,000 - $15,000+", note: "Partial or full wall demolition and reconstruction with reinforced concrete" }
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
            <p className="text-lg text-slate-600">Everything you need to know about foundation repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about foundation repair.</p>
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
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Masonry Repair Services</Link></li>
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Concrete Crack Repair & Resurfacing</Link></li>
                <li><Link href="/stair-repair" className="text-slate-600 hover:text-primary transition-colors">Stair Repair & Rebuilding</Link></li>
                <li><Link href="/foundation-wall-crack-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Wall Crack Repair</Link></li>
                <li><Link href="/basement-waterproofing" className="text-slate-600 hover:text-primary transition-colors">Basement Leaks & Waterproofing</Link></li>
                <li><Link href="/historic-masonry-restoration" className="text-slate-600 hover:text-primary transition-colors">Historic Rubble & Limestone Foundation Stabilization</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/mchenry" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair Contractor in McHenry</Link></li>
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors">Masonry & Concrete Services in Grayslake</Link></li>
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
      <RelatedReading slugs={["foundation-crack-repair-guide", "foundation-repair-cost-illinois", "how-to-prevent-foundation-cracks-northern-illinois", "case-study-foundation-repair-lakemoor-il"]} />

      <Footer />
    </div>
  );
}