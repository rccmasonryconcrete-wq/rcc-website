import { useState } from "react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import BuildStandardSection from "@/components/BuildStandardSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import heroDrivewayImg from "@assets/Screenshot_2026-03-06_at_9.10.19_AM_1772812056890.webp";
import sunkenPatioImg from "@assets/IMG_8283_1772812198314.webp";
import drivewayImg1 from "@assets/Screenshot_2026-03-06_at_9.09.24_AM_1772811426601.webp";
import drivewayImg2 from "@assets/Screenshot_2026-03-06_at_9.39.01_AM_1772811548932.webp";
import drivewayImg3 from "@assets/Screenshot_2026-03-06_at_9.39.59_AM_1772811683435.webp";
import drivewayImg4 from "@assets/Screenshot_2026-03-06_at_9.40.12_AM_1772811685113.webp";
import drivewayImg5 from "@assets/Screenshot_2026-03-06_at_9.40.25_AM_1772811686713.webp";
import drivewayImg6 from "@assets/Screenshot_2026-03-06_at_9.40.40_AM_1772811688258.webp";
import drivewayImg7 from "@assets/Screenshot_2026-03-06_at_9.41.05_AM_1772811690493.webp";
import workImg1 from "@assets/Screenshot_2026-03-06_at_9.07.48_AM_1772811428401.webp";
import { drivewaysPatiosFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { drivewaysPatiosQuickAnswer } from "@/data/quickAnswerData";
import { drivewaysPatiosHowTo } from "@/data/howToData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function DrivewaysPatios() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const projectGallery = [
    drivewayImg1,
    drivewayImg2,
    drivewayImg3,
    drivewayImg4,
    drivewayImg5,
    drivewayImg6,
    drivewayImg7,
    workImg1
  ];
  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Concrete Driveways & Patios in McHenry County, IL"
        description="Concrete driveways & patios in McHenry & Lake County, IL — built to last Illinois winters. Licensed contractor. Call (224) 441-5284 for a free quote."
        canonical="/driveways-patios"
        faqItems={faqItems}
        serviceSchema={{ name: "Concrete Driveways & Patios", description: "Durable concrete driveways, patios, and walkways with broom, stamped, and exposed aggregate finishes in McHenry and Lake County, Illinois.", url: "/driveways-patios", estimatedCost: "8-20 per square foot", serviceOutput: "Durable concrete driveway or patio with chosen finish and sealer", howToSteps: drivewaysPatiosHowTo.howToSteps, howToName: drivewaysPatiosHowTo.howToName }}
        reviews={getReviewsByService("Concrete Driveways & Patios")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroDrivewayImg} alt="Stamped concrete patio installation in Round Lake IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <ShieldAlert className="h-4 w-4" />
              Built to Last Through Every Season
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Concrete Driveways & Patios</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From cracked, sunken slabs to brand-new installations, RCC Masonry & Concrete delivers durable, expertly finished concrete driveways and patios designed to withstand Illinois freeze-thaw cycles for decades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-driveways" data-testid="btn-hero-learn">
                  Why Choose RCC?
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...drivewaysPatiosQuickAnswer} />


      <section id="why-driveways" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <img src={sunkenPatioImg} alt="Sunken concrete patio slab with settling damage in Fox Lake IL" className="w-full aspect-[4/3] object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Sunken, cracked patio area in need of professional replacement</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Illinois Concrete Fails — And How We Prevent It
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Northern Illinois is one of the toughest environments for concrete. Our extreme freeze-thaw cycles, heavy clay soils, and seasonal moisture create the perfect storm for cracking, heaving, and settling. A driveway or patio poured without proper preparation won't survive more than a few winters.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                At RCC, we engineer every pour to handle these conditions — from compacted granular sub-bases and proper drainage slopes to high-PSI concrete mixes with air entrainment and strategically placed control joints and rebar reinforcement.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs Your Driveway or Patio Needs Attention:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Wide cracks or spider-web cracking across the surface",
                    "Sections of slab that have sunk, heaved, or become uneven",
                    "Water pooling near your foundation instead of draining away",
                    "Surface scaling or flaking from salt damage and freeze-thaw",
                    "Crumbling edges and deteriorating expansion joints"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Driveway & Patio Process</h2>
            <p className="text-xl text-slate-600">
              Every concrete project starts with a solid foundation — literally. RCC follows a proven, step-by-step process that ensures your new driveway or patio is built to last through decades of Illinois weather.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Removal & Grading",
                desc: "We demolish and haul away the old concrete, then excavate and grade the sub-base to ensure proper drainage slope away from your home. We compact 4-6 inches of granular stone to create a stable, frost-resistant foundation that prevents sinking.",
                icon: Hammer
              },
              {
                title: "2. Reinforcement & Forms",
                desc: "We set precision wood forms and install a #4 Grade 60 rebar grid on chairs in the lower third of the slab (not wire mesh, which shifts during the pour). For driveways, we use 4-5\" thick slabs with 4,000+ PSI air-entrained concrete, engineered specifically for Illinois freeze-thaw cycles.",
                icon: ShieldAlert
              },
              {
                title: "3. Pour, Finish & Guarantee",
                desc: "Our crew pours and applies a professional broom or decorative finish. We cut deep control joints to manage expansion and apply a high-solids curing compound to lock in moisture, guaranteeing a hard, durable, and beautiful finish.",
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

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-slate-900 font-heading">Our Recent Driveway Projects</h2>
            <p className="text-xl text-slate-600">
              Take a look at some of our professional concrete driveway installations across McHenry and Lake County.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectGallery.map((img, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden shadow-lg group aspect-video">
                <img 
                  src={img} 
                  alt={["Broom-finish concrete driveway with control joints in Lakemoor IL", "Concrete driveway pour with forms and rebar in Crystal Lake IL", "Finished residential concrete driveway in McHenry County IL", "Two-car concrete driveway with expansion joints in Wauconda IL", "Concrete patio extension with step-down in Grayslake IL", "Fresh concrete driveway curing in Round Lake IL", "Completed driveway and walkway installation in Fox Lake IL", "Concrete flatwork crew finishing driveway in Woodstock IL"][i] || "Concrete driveway installation in Lake County IL"} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  loading="lazy"
                  decoding="async"
                  width="600"
                  height="338"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Expert Insight: Why Most Illinois Driveways Fail Within 10 Years
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              The number-one reason concrete driveways fail in McHenry and Lake County isn't bad concrete — it's bad sub-base preparation. Northern Illinois sits on heavy clay soil (CL-CH classification in the Unified Soil System) that expands when wet and contracts when dry. During spring thaw, this soil can heave upward with enough force to crack a 4-inch slab like a cracker. During summer drought, it shrinks and creates voids underneath your driveway, leading to the sunken, cracked sections homeowners dread.
            </p>
            <p>
              At RCC, every driveway project in our region begins with removing the existing slab and excavating down to undisturbed soil — typically 8-10 inches below grade. We then install a minimum 4-inch layer of CA-6 crushed limestone, compacted in lifts with a plate compactor to 95% Modified Proctor density. This granular base does two critical things: it provides a stable, non-expansive platform that won't heave with clay soil movement, and it creates a drainage layer that channels water away from underneath your slab through the naturally porous aggregate.
            </p>
            <p>
              The concrete itself matters just as much. We specify a minimum 4,000 PSI mix with 6% ± 1% air entrainment for every exterior pour. Those microscopic air bubbles aren't an imperfection — they're engineered relief valves that give freezing water room to expand without fracturing the concrete matrix. A driveway poured with non-air-entrained concrete in Crystal Lake or Woodstock will start surface-scaling within two winters. We also add synthetic macro-fiber reinforcement at 3 lbs per cubic yard, which bridges hairline cracks before they propagate into structural failures.
            </p>
            <p>
              Control joint placement is the final piece most contractors get wrong. Joints must be cut within 6-12 hours of the pour, to a depth of at least 25% of the slab thickness, and spaced no further apart than 10-12 feet in each direction. The purpose is to create predetermined "weak points" so the concrete cracks at your joints — where it's invisible — instead of randomly across your surface. We also slope every driveway at a minimum ⅛" per foot pitch away from the garage, preventing the ponding water that accelerates freeze-thaw destruction in our climate.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
            Concrete Mix Specifications for Illinois Driveways & Patios
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Most driveway failures in McHenry and Lake County aren't caused by bad concrete — they're caused by the wrong concrete specification for our climate. Here are the exact mix parameters we require on every residential pour:
          </p>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Specification</th>
                  <th className="p-4 font-bold">Industry Minimum</th>
                  <th className="p-4 font-bold text-primary">What We Specify</th>
                  <th className="p-4 font-bold">Why It Matters in Illinois</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Compressive Strength</td>
                  <td className="p-4 text-slate-600">3,500 PSI</td>
                  <td className="p-4 text-primary font-semibold">4,000 PSI minimum</td>
                  <td className="p-4 text-slate-600">Higher strength resists surface scaling from de-icing salts and heavy vehicle loads</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Air Entrainment</td>
                  <td className="p-4 text-slate-600">4-5%</td>
                  <td className="p-4 text-primary font-semibold">5-7%</td>
                  <td className="p-4 text-slate-600">Microscopic air bubbles absorb freeze-thaw expansion pressure; verified on-site with pressure meter before placing</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Slump (Workability)</td>
                  <td className="p-4 text-slate-600">4-5 inches</td>
                  <td className="p-4 text-primary font-semibold">4 inches max</td>
                  <td className="p-4 text-slate-600">Lower slump = less water in the mix = denser, more durable surface; we reject loads above 5"</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Water-Cement Ratio</td>
                  <td className="p-4 text-slate-600">0.50</td>
                  <td className="p-4 text-primary font-semibold">0.45 or lower</td>
                  <td className="p-4 text-slate-600">Lower w/c ratio reduces porosity and salt permeability; critical for driveways exposed to road salt runoff</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Slab Thickness</td>
                  <td className="p-4 text-slate-600">4 inches</td>
                  <td className="p-4 text-primary font-semibold">4" patios / 5-6" driveways</td>
                  <td className="p-4 text-slate-600">Thicker slabs resist cracking from clay soil heave; driveway aprons poured 6" minimum for vehicle turning loads</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Fiber Reinforcement</td>
                  <td className="p-4 text-slate-600">Optional</td>
                  <td className="p-4 text-primary font-semibold">Polypropylene micro-fiber in every load</td>
                  <td className="p-4 text-slate-600">Controls plastic shrinkage cracking during curing; adds impact resistance for freeze-thaw durability</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Sub-Base</td>
                  <td className="p-4 text-slate-600">4" gravel</td>
                  <td className="p-4 text-primary font-semibold">6" compacted CA-6 limestone</td>
                  <td className="p-4 text-slate-600">Angular crushed limestone locks together under compaction; provides drainage and prevents clay soil from pumping up through slab</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Control Joints</td>
                  <td className="p-4 text-slate-600">Every 10-12 ft</td>
                  <td className="p-4 text-primary font-semibold">Every 8-10 ft, cut within 4-12 hours</td>
                  <td className="p-4 text-slate-600">Tighter joint spacing controls crack location; early cutting prevents random cracking as concrete shrinks during cure</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl">
            <h3 className="text-xl font-black text-slate-900 mb-3">Why We Reject Concrete Loads On-Site</h3>
            <p className="text-slate-700 leading-relaxed">
              Before any concrete is placed on your property, we test the delivered load for slump (consistency) and air content. If the ready-mix truck arrives with a slump above 5 inches (too much water) or air entrainment below 5% (not enough freeze-thaw protection), we reject the load and call for a replacement. This costs time, but it prevents the premature surface failure that cheap, watered-down concrete causes within 2-3 Northern Illinois winters. Most contractors skip this step.
            </p>
          </div>
        </div>
      </section>

      <BuildStandardSection variant="driveways-patios" />

      <ProudlyServingSection serviceName="Driveways & Patios" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Get a Driveway or Patio That Lasts.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Stop patching and start building right. RCC Masonry & Concrete delivers professional concrete driveways and patios engineered for Northern Illinois conditions.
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Professional-grade materials engineered for Northern Illinois freeze-thaw conditions and decades of daily use.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "4,000+ PSI Air-Entrained Concrete", desc: "High-strength concrete with microscopic air bubbles that allow expanding ice to move without cracking — essential for surviving Illinois winters." },
              { name: "#4 Grade 60 Rebar Grid", desc: "Grade 60 steel rebar placed on chairs in the lower third of the slab — where tensile stress concentrates — provides superior structural strength and prevents shifting and cracking under heavy loads." },
              { name: "Fiber Mesh Reinforcement", desc: "Synthetic fibers blended into the concrete mix add secondary crack control and increase tensile strength across the entire slab." },
              { name: "Chairs & Positioning Hardware", desc: "Steel supports that hold rebar in the lower third of the slab through the entire pour — the reason our reinforcement works where hand-pulled wire mesh fails." },
              { name: "Expansion Joint Material", desc: "Flexible pre-formed joint filler installed where new concrete meets existing structures, allowing independent movement without bonding stress." },
              { name: "CA-6 Compacted Granular Base", desc: "6 inches of compacted crushed limestone creates a stable, frost-resistant sub-base that prevents settling and heaving in clay-heavy Illinois soils." }
            ].map((mat, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-xl border border-slate-200" data-testid={`material-card-${i}`}>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{mat.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{mat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Driveway & Patio Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">The most frequent problems we see and repair for homeowners across McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Cracking & Spider-Web Fractures", detail: "Caused by inadequate reinforcement, improper control joints, or sub-base failure. We remove and replace cracked sections with properly reinforced concrete." },
              { issue: "Settling & Sinking Slabs", detail: "Clay soils and poor compaction cause slabs to sink unevenly. We excavate, re-compact the base, and pour a new level slab with proper drainage." },
              { issue: "Surface Spalling & Scaling", detail: "Salt damage and freeze-thaw cycles cause the top layer to flake off. We replace damaged sections and apply penetrating sealers to prevent recurrence." },
              { issue: "Frost Heave & Upheaval", detail: "Water trapped beneath the slab freezes and expands, pushing concrete upward. Proper drainage and granular sub-base installation eliminates this issue." },
              { issue: "Poor Drainage & Water Pooling", detail: "Incorrectly graded concrete allows water to pool near foundations. We re-grade and pour with proper slope to direct water away from your home." },
              { issue: "Deteriorating Expansion Joints", detail: "Old, crumbling joint material allows water infiltration and weed growth. We remove and replace with flexible, weather-resistant joint filler." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm" data-testid={`repair-card-${i}`}>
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for driveway and patio projects in the McHenry and Lake County area.</p>
          <div className="space-y-4">
            {[
              { service: "Concrete Driveway (standard broom finish)", range: "$8 - $12/sq ft", note: "Includes demo, grading, compacted base, rebar, pour, and finishing." },
              { service: "Concrete Driveway (exposed aggregate or stamped)", range: "$12 - $18/sq ft", note: "Decorative finish options with integral color and professional sealer." },
              { service: "Concrete Patio (broom finish)", range: "$10 - $14/sq ft", note: "Standard patio installation with proper drainage slope and control joints." },
              { service: "Concrete Patio (stamped or decorative)", range: "$14 - $20/sq ft", note: "Decorative patio with stamping, color hardener, and two-coat sealer." },
              { service: "Driveway or Patio Removal & Replacement", range: "$8 - $15/sq ft", note: "Complete tear-out, haul-away, re-grading, and new pour with reinforcement." },
              { service: "Concrete Resurfacing (polymer overlay)", range: "$5 - $9/sq ft", note: "Cost-effective option for structurally sound slabs with surface damage only." }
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

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Everything you need to know about driveways and patios.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about driveways and patios.</p>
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
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Concrete Repair</Link></li>
                <li><Link href="/garage-floors" className="text-slate-600 hover:text-primary transition-colors">Garage Floor Installation & Coating</Link></li>
                <li><Link href="/sinking-concrete-driveway-repair" className="text-slate-600 hover:text-primary transition-colors">Sinking Driveway Repair</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Complete Concrete Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/concrete-driveway-lakemoor-il" className="text-slate-600 hover:text-primary transition-colors font-semibold">Concrete Driveways in Lakemoor, IL →</Link></li>
                <li><Link href="/service-area/mchenry" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveway Contractor in McHenry</Link></li>
                <li><Link href="/service-area/wauconda" className="text-slate-600 hover:text-primary transition-colors">Patio Installation in Wauconda, IL</Link></li>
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
      <RelatedReading slugs={["concrete-driveway-cost-lake-county-il", "concrete-driveway-vs-asphalt-illinois", "how-to-maintain-concrete-driveway-illinois", "concrete-patio-cost-illinois"]} />

      <LearnCallout slugs={["driveway-anatomy", "concrete-curing-timeline", "cost-estimator"]} />
      <Footer />
    </div>
  );
}