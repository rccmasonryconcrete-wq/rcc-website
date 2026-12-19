import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import LocalNotes from "@/components/LocalNotes";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import heroImage from "@assets/Screenshot_2026-03-08_at_12.32.06_AM_1772951530787.webp";
import damageImage from "@assets/IMG_8025_1772951733928.webp";
import { tuckpointingFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { tuckpointingQuickAnswer } from "@/data/quickAnswerData";
import { tuckpointingHowTo } from "@/data/howToData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function Tuckpointing() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Tuckpointing in McHenry & Lake County, IL"
        description="Tuckpointing & mortar joint repair in McHenry & Lake County, IL. Restore brickwork, stop water damage & extend wall life. Call (224) 441-5284 for a free estimate."
        canonical="/tuckpointing"
        faqItems={faqItems}
        serviceSchema={{ name: "Tuckpointing & Mortar Repair", description: "Professional tuckpointing and mortar joint restoration to waterproof, strengthen, and extend the life of brickwork in McHenry and Lake County, Illinois.", url: "/tuckpointing", estimatedCost: "8-15 per square foot", serviceOutput: "Restored mortar joints, waterproofed brickwork, extended wall lifespan", howToSteps: tuckpointingHowTo.howToSteps, howToName: tuckpointingHowTo.howToName }}
        reviews={getReviewsByService("Tuckpointing")}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/70 z-10"></div>
          <img 
            src={heroImage} 
            alt="Tuckpointing contractor applying fresh mortar to brick wall in Lakemoor IL" 
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <ShieldAlert className="h-4 w-4" />
              Restore & Protect Your Brickwork
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Tuckpointing</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Don't let crumbling mortar lead to expensive structural damage. We provide expert color-matched tuckpointing services across McHenry and Lake County to restore your masonry to its original strength and beauty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-tuckpoint" data-testid="btn-hero-learn">
                  Why is Tuckpointing Important?
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...tuckpointingQuickAnswer} />

      {/* Problem Section: Why it matters */}
      <section id="why-tuckpoint" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img 
                src={damageImage} 
                alt="Crumbling mortar joints needing tuckpointing repair in McHenry IL" 
                className="w-full h-auto aspect-4/3 object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
                decoding="async"
                width="600"
                height="450"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Severely deteriorated mortar joints allowing water penetration</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                The Hidden Dangers of Failing Mortar
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Brick and stone are incredibly durable, but the mortar holding them together is designed to be the sacrificial element. Over time, weathering, freeze-thaw cycles, and building settlement cause mortar joints to crack, crumble, and wash away.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                When mortar fails, water easily enters your wall system. In freezing temperatures, this trapped water expands, physically breaking apart the faces of your bricks (spalling) and potentially destroying the structural integrity of your wall.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs You Need Tuckpointing:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Visible gaps, holes, or missing chunks in your mortar joints",
                    "A white powdery substance (efflorescence) appearing on the brick",
                    "Water leaks or moisture spots on your interior plaster or drywall",
                    "Bricks that feel loose or appear to be bulging outward",
                    "Mortar that easily flakes away when you rub it with a key or coin"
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

      {/* Solution Section */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Tuckpointing Process</h2>
            <p className="text-xl text-slate-600">
              We don't just smear new mortar over the old problems. RCC follows a rigorous, professional process to ensure a permanent, structurally sound repair that looks seamless.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Precise Grinding",
                desc: "We use specialized diamond-blade grinders equipped with dust vacuums to carefully remove the deteriorated mortar to a uniform depth, without damaging the surrounding brick faces.",
                icon: Hammer
              },
              {
                title: "2. Custom Mortar Matching",
                desc: "We analyze your existing mortar to create a custom mix. We match not just the color, but the exact strength and aggregate texture so the repair blends in flawlessly.",
                icon: ShieldAlert
              },
              {
                title: "3. Professional Tooling",
                desc: "Our master masons inject the new mortar and 'tool' the joints to match the original profile (concave, V-joint, etc.), creating a weather-tight seal that sheds water efficiently.",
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

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Expert Insight: Why Lake County's Climate Demands Specific Mortar Types
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              Northern Illinois experiences one of the most aggressive freeze-thaw environments in the country. Between November and March, the McHenry and Lake County region averages over 80 freeze-thaw cycles per winter — meaning temperatures cross the 32°F threshold roughly once per day. Each cycle allows moisture inside your mortar joints to freeze, expand by approximately 9%, and physically fracture the mortar from within. Over a single season, this can degrade a mortar joint by ⅛" or more.
            </p>
            <p>
              This is why mortar selection is critical — and why so many tuckpointing jobs done by general contractors fail within a few years. Modern Portland-based Type S mortar (the most common off-the-shelf mix) is extremely hard and rigid. On homes built before 1920 that use soft, lime-fired brick, Type S mortar is actually <em>too hard</em>. It doesn't flex with the building's natural thermal movement, and instead transfers stress directly into the brick faces, causing them to crack and spall. The result? Your tuckpointing job makes the damage worse, not better.
            </p>
            <p>
              At RCC, we test your existing mortar before mixing a single batch. For older homes in Crystal Lake, Woodstock, and Barrington, we often specify Type O or a custom lime-rich hybrid mortar that's softer than the surrounding brick. This allows the mortar to absorb movement and act as the sacrificial element it's designed to be — protecting your irreplaceable bricks for decades. For newer construction with modern engineered brick, we use Type N or Type S with precise air-entrainment ratios (5-7%) that create microscopic air bubbles inside the mortar, giving frozen water room to expand without fracturing the joint.
            </p>
            <p>
              We also pay close attention to joint profile. A tooled concave joint sheds water far more effectively than a flat or raked joint, reducing the amount of moisture that penetrates the wall system in the first place. In Lake County's climate, this single detail can extend the life of your tuckpointing by 10-15 years compared to an improper joint profile. These are the details that separate a professional tuckpointing job from one that looks good for a season and then fails.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
            Mortar Type Selection Guide for Northern Illinois
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Choosing the wrong mortar type is the #1 cause of premature tuckpointing failure in McHenry and Lake County. Mortar must be <strong>softer than the brick it surrounds</strong> — otherwise freeze-thaw stress cracks the brick instead of the replaceable mortar joint. Here's how we select mortar for every project:
          </p>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Mortar Type</th>
                  <th className="p-4 font-bold">Compressive Strength</th>
                  <th className="p-4 font-bold">When We Use It</th>
                  <th className="p-4 font-bold">Common Applications</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Type O</td>
                  <td className="p-4 text-slate-600">350 PSI</td>
                  <td className="p-4 text-slate-600">Pre-1920s soft clay brick, historic restoration</td>
                  <td className="p-4 text-slate-600">Lime-rich mortar for antique Chicago common brick; allows moisture to escape through joints rather than through brick face</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Type K</td>
                  <td className="p-4 text-slate-600">75 PSI</td>
                  <td className="p-4 text-slate-600">Pre-1900 lime mortar buildings, landmark structures</td>
                  <td className="p-4 text-slate-600">Pure lime putty mortar for the softest historic brick; used on buildings originally built with no Portland cement</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-primary font-black">Type N</td>
                  <td className="p-4 text-primary font-semibold">750 PSI</td>
                  <td className="p-4 text-slate-600">Post-1950 residential, above-grade walls, chimneys</td>
                  <td className="p-4 text-slate-600">The standard for most residential tuckpointing in Lake County; best balance of bond strength, flexibility, and freeze-thaw durability</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Type S</td>
                  <td className="p-4 text-slate-600">1,800 PSI</td>
                  <td className="p-4 text-slate-600">Below-grade, retaining walls, foundations, high-wind areas</td>
                  <td className="p-4 text-slate-600">Higher Portland content for structural applications; too hard for most above-grade residential brick — causes spalling on softer brick</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Type M</td>
                  <td className="p-4 text-slate-600">2,500 PSI</td>
                  <td className="p-4 text-slate-600">Foundation walls, load-bearing structures, below-grade</td>
                  <td className="p-4 text-slate-600">Maximum compressive strength for heavy structural loads; poor bond strength makes it wrong for above-grade walls and chimneys</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
              <h3 className="text-xl font-black text-red-900 mb-3">Common Mistake We Fix</h3>
              <p className="text-slate-700 leading-relaxed">
                Many contractors use Type S mortar on everything because it's "stronger." On above-grade residential brick walls, Type S is actually <em>too strong</em> — it doesn't flex with thermal movement. When the wall expands and contracts through our 120°F annual temperature swing, the rigid mortar transfers stress into the brick, causing face spalling. We've repaired hundreds of walls in Crystal Lake, Woodstock, and Barrington where Type S mortar destroyed the brick it was supposed to protect.
              </p>
            </div>
            <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl">
              <h3 className="text-xl font-black text-slate-900 mb-3">Our Illinois-Specific Spec</h3>
              <p className="text-slate-700 leading-relaxed">
                For most residential tuckpointing in McHenry and Lake County, we specify Type N mortar with 6% air entrainment. The air entrainment creates microscopic relief chambers inside the mortar that absorb the expansion pressure when water freezes — extending mortar joint life by 30-50% compared to non-air-entrained mix. We also add integral color pigment to match your existing mortar tone, so the repair is invisible.
              </p>
            </div>
          </div>
        </div>
      </section>

      <LocalNotes
        id="local-tuckpointing"
        heading="Tuckpointing homes in McHenry and Lake County"
        hub="/masonry-services"
        towns={["McHenry","Crystal Lake","Woodstock","Algonquin","Cary","Huntley","Lake in the Hills","Lakemoor","Johnsburg","Island Lake","Libertyville","Grayslake","Wauconda","Mundelein","Gurnee"]}
        notes={[
          { title: "Older brick needs softer mortar", body: "A farmhouse from the 1890s in Woodstock was built with soft brick and lime mortar. Pack hard modern mortar into those joints and the brick faces pop off within a few winters. A 1990s house in Crystal Lake has harder brick that takes Type N. We check the age of the wall before we mix anything." },
          { title: "We plan around the weather", body: "Mortar needs temperatures above 40 degrees to cure, so most exterior tuckpointing here happens from April through October. Homes near Wonder Lake, Pistakee Lake and the Fox River dry more slowly, and we check the joints for moisture before we finish them." },
          { title: "We look for movement first", body: "Clay soil settles unevenly under older homes and can crack a brick wall. New mortar over a moving crack is wasted money. If we see settlement, we tell you and look at the foundation before quoting the mortar work." },
        ]}
      />

      <ProudlyServingSection serviceName="Tuckpointing" />

      {/* Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Save Your Brickwork Today.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Waiting to fix crumbling mortar will eventually lead to a total tear-down and rebuild. Protect your property value with our expert tuckpointing services.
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We select professional-grade mortar products and pigments to ensure every tuckpointing repair is durable and visually seamless.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Type N Mortar", desc: "A versatile, medium-strength mortar ideal for above-grade exterior walls and chimneys. Excellent workability and weather resistance for Northern Illinois conditions." },
              { name: "Type S Mortar", desc: "A high-strength mortar used for below-grade applications, retaining walls, and areas subject to heavy wind loads or lateral pressure." },
              { name: "Lime Putty Mortar", desc: "A traditional, softer mortar essential for historic brick homes (pre-1920s). Prevents spalling by allowing old, soft brick to flex naturally." },
              { name: "Custom-Matched Pigments", desc: "We blend iron oxide and mineral-based pigments to precisely match the color of your existing mortar joints, ensuring invisible repairs." },
              { name: "Grout Bags & Pointing Tools", desc: "Professional pointing bags and specialized joint tooling equipment allow us to fill and shape mortar joints with precision and consistency." },
              { name: "Diamond-Blade Grinders", desc: "We use precision diamond-tipped grinders with dust vacuum attachments to remove deteriorated mortar without damaging surrounding brick faces." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Tuckpointing Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Illinois freeze-thaw cycles take a heavy toll on mortar joints. Here are the most common problems we repair for homeowners in McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Deteriorated Mortar Joints", detail: "Crumbling, receding, or missing mortar that exposes brick to moisture infiltration and structural weakening over time." },
              { issue: "Water Infiltration", detail: "Failed mortar joints allow water behind the brick wall, causing interior dampness, mold growth, and damage to framing and insulation." },
              { issue: "Spalling Bricks", detail: "When water trapped in mortar joints freezes, it expands and physically breaks apart the face of bricks — a common problem in Northern Illinois winters." },
              { issue: "Efflorescence", detail: "White, chalky mineral deposits on brick surfaces caused by moisture migrating through failing mortar joints and evaporating on the surface." },
              { issue: "Step Cracking", detail: "Diagonal cracks that follow the mortar joint pattern, often indicating foundation settling or structural movement that needs immediate attention." },
              { issue: "Chimney Joint Failure", detail: "Chimneys are the most exposed masonry element and deteriorate fastest. Failed chimney joints can lead to leaks, loose bricks, and safety hazards." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm" data-testid={`issue-card-${i}`}>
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for tuckpointing services in the McHenry and Lake County area. Every project receives a free, detailed estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Standard Tuckpointing", range: "$8 - $15/sq ft", note: "Typical residential mortar joint repair on accessible walls." },
              { service: "Chimney Tuckpointing", range: "$800 - $2,500", note: "Full chimney mortar restoration including scaffold access." },
              { service: "Full Wall Restoration", range: "$3,000 - $8,000+", note: "Complete tuckpointing of an entire exterior wall face." },
              { service: "Historic Mortar Matching", range: "$12 - $25/sq ft", note: "Specialized lime-based mortar for pre-1920s brick homes." },
              { service: "Window & Door Lintels", range: "$500 - $1,500", note: "Repointing mortar around window and door headers." },
              { service: "Foundation Repointing", range: "$10 - $20/sq ft", note: "Below-grade mortar repair using Type S high-strength mortar." }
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
            <p className="text-lg text-slate-600">Everything you need to know about tuckpointing.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about tuckpointing.</p>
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
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Masonry Repair</Link></li>
                <li><Link href="/historic-masonry-restoration" className="text-slate-600 hover:text-primary transition-colors">Historic Masonry Restoration & Lime Mortar Repointing</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Custom Brick Veneer Installation</Link></li>
                <li><Link href="/cracked-brick-repair" className="text-slate-600 hover:text-primary transition-colors">Cracked Brick Repair</Link></li>
                <li><Link href="/spalling-brick-repair" className="text-slate-600 hover:text-primary transition-colors">Spalling Brick Repair</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">All Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors font-semibold">Tuckpointing in McHenry County, IL →</Link></li>
                <li><Link href="/service-area/wauconda" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing Contractor in Wauconda, IL</Link></li>
                <li><Link href="/service-area/fox-lake" className="text-slate-600 hover:text-primary transition-colors">Masonry Services in Fox Lake, IL</Link></li>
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
      <RelatedReading slugs={["how-to-tell-if-tuckpointing-needs-repair", "cost-of-tuckpointing", "tuckpointing-vs-repointing-difference", "how-long-does-tuckpointing-last"]} />

      <LearnCallout slugs={["tuckpointing-quiz", "freeze-thaw", "brick-doctor"]} />
      <Footer />
    </div>
  );
}