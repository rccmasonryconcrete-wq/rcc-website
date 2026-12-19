import { Phone, CheckCircle2, MapPin, Hammer, AlertTriangle, ArrowRight, TrendingUp, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import heroStairImg from "@assets/image_1775258235863.jpeg";
import { stairRepairFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { stairRepairQuickAnswer } from "@/data/quickAnswerData";
import { stairRepairHowTo } from "@/data/howToData";

const damageImage = "/images/stair_repair_2.webp";

export default function StairRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Stair Repair in McHenry County, IL"
        description="Brick & concrete stair repair in McHenry & Lake County, IL. Eliminate tripping hazards & restore safety. Licensed masonry contractor. Call (224) 441-5284."
        canonical="/stair-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Stair Repair & Rebuilding", description: "Masonry and concrete stair repair, rebuilding, and resurfacing for residential and commercial properties in McHenry and Lake County, Illinois.", url: "/stair-repair", estimatedCost: "Contact for estimate", serviceOutput: "Rebuilt or repaired masonry/concrete stairs with proper footings", howToSteps: stairRepairHowTo.howToSteps, howToName: stairRepairHowTo.howToName }}
        reviews={getReviewsByService("Stair Repair")}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/70 z-10"></div>
          <img loading="eager" fetchPriority="high" 
            src={heroStairImg} 
            alt="Fresh concrete stair installation by RCC Masonry in Lakemoor IL" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <AlertTriangle className="h-4 w-4" />
              Eliminate Tripping Hazards
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Masonry <span>Stair Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Crumbling steps aren't just an eyesore—they are a severe liability. We rebuild, tuckpoint, and restore brick and concrete stairs to make your entryway safe and beautiful again.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 for an Estimate
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-stairs-fail" data-testid="btn-hero-learn">
                  See Why Stairs Fail
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...stairRepairQuickAnswer} />

      {/* Problem Section: Why Stairs Fail */}
      <section id="why-stairs-fail" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img loading="lazy" decoding="async" 
                src={damageImage} 
                alt="Crumbling outdoor brick steps needing rebuild in Antioch IL" 
                className="w-full h-auto aspect-4/3 object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Water damage and settling causing stair collapse</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Are My Brick Stairs Sinking and Crumbling?
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Outdoor stairs take more abuse than any other part of your masonry. They have horizontal surfaces where snow and rain sit, and they support the daily impact of foot traffic.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                The most common cause of stair failure in Illinois is <strong>salt damage and freeze-thaw cycles</strong>. When de-icing salt melts snow, the water soaks into the porous brick. When it refreezes, it expands and blasts the faces off the brick.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Warning Signs You Need Repairs:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Loose or wobbly bricks on the treads (the part you step on)",
                    "Stairs visibly sinking or pulling away from the house foundation",
                    "Deep cracks running through the mortar joints",
                    "The faces of the bricks are flaking or popping off (spalling)",
                    "Uneven step heights creating a tripping hazard"
                  ].map((sign, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0">
                        <AlertTriangle className="h-3 w-3" />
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

      {/* Solutions Section */}
      <section className="py-20 bg-slate-900 text-white relative border-y border-slate-800">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6">Our Stair Repair Solutions</h2>
            <p className="text-xl text-slate-300">
              We don't do quick patch jobs that will fail again next winter. We assess the structural root cause and provide a permanent solution.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Tread Replacement",
                desc: "If just the top surfaces are damaged by salt, we can carefully remove the broken bricks and replace them with new, matching bricks and high-strength mortar.",
                icon: Hammer
              },
              {
                title: "Limestone Capping",
                desc: "Upgrade failing brick treads by capping them with solid, single-piece limestone slabs. Limestone is incredibly durable and eliminates the many mortar joints where water usually enters.",
                icon: TrendingUp
              },
              {
                title: "Full Teardown & Rebuild",
                desc: "If the stairs are sinking or pulling away from the house, the foundation has failed. We will tear down the steps, pour a proper concrete footing, and rebuild them from scratch.",
                icon: ArrowRight
              }
            ].map((step, i) => (
              <div key={i} className="bg-slate-800 border border-slate-700 p-8 rounded-2xl relative overflow-hidden group hover:border-primary/50 transition-colors">
                <div className="bg-primary/20 text-primary w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{step.title}</h3>
                <p className="text-slate-300 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProudlyServingSection serviceName="Stair Repair" />

      {/* Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Fix the Hazard Before Someone Falls.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Damaged stairs are a massive liability for homeowners. Contact us today for a free inspection and quote to make your entryway safe again.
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Quality materials matched to your existing structure for durable, long-lasting stair repairs.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Concrete Mix (4,000+ PSI)", desc: "High-strength concrete engineered for outdoor stairs that withstand heavy foot traffic and freeze-thaw cycles." },
              { name: "Matching Brick & Stone", desc: "Salvaged or new brick and natural stone carefully selected to match the color, size, and texture of your existing stairs." },
              { name: "Steel Rebar", desc: "Reinforcing steel embedded in concrete footings and stair structures for superior strength and crack resistance." },
              { name: "Non-Slip Treads", desc: "Textured or broom-finished surfaces and limestone caps that provide safe footing in wet and icy conditions." },
              { name: "Type N/S Mortar", desc: "Professional-grade mortar selected based on your stair's exposure and load requirements for maximum durability." },
              { name: "Breathable Sealers", desc: "Silane/siloxane-based sealers that protect against water penetration while allowing moisture to escape." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Stair Repairs We Handle</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">These are the most frequent stair problems homeowners face in Northern Illinois.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Crumbling Steps & Edges", detail: "Brick and concrete stair edges deteriorate from salt exposure and freeze-thaw cycles, creating tripping hazards and an unsightly appearance." },
              { issue: "Loose Railings & Anchors", detail: "Handrails that wobble or pull away from the masonry due to rusted anchors or deteriorated mortar — a serious safety and code violation." },
              { issue: "Uneven Risers & Treads", detail: "Steps that have settled at different rates creating inconsistent heights — a major tripping hazard that often requires releveling or rebuilding." },
              { issue: "Frost Damage & Spalling", detail: "Water trapped in brick and concrete expands during Illinois winters, causing faces to pop off and surfaces to flake apart." },
              { issue: "Sinking & Settling", detail: "Stairs pulling away from the house or sinking into the ground due to inadequate footings or soil erosion underneath." },
              { issue: "Failed Mortar Joints", detail: "Deteriorated mortar between bricks allows water infiltration that accelerates damage throughout the entire stair structure." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for stair repair projects in McHenry and Lake County.</p>
          <div className="space-y-4">
            {[
              { service: "Tuckpointing & Mortar Repair", range: "$500 - $1,200", note: "Repointing deteriorated mortar joints on existing brick stairs" },
              { service: "Tread Replacement (Brick)", range: "$800 - $2,000", note: "Removing and replacing damaged brick treads with matching units" },
              { service: "Limestone Capping", range: "$1,500 - $3,000", note: "Upgrading brick treads with solid limestone slabs for superior durability" },
              { service: "Full Stair Rebuild (Small)", range: "$2,000 - $3,000", note: "Complete teardown and rebuild of a 3-5 step staircase with proper footing" },
              { service: "Full Stair Rebuild (Large)", range: "$3,000 - $4,000", note: "Larger staircases with new footings, handrails, and code-compliant construction" }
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
            <p className="text-lg text-slate-600">Everything you need to know about stair repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about stair repair.</p>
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
                <li><Link href="/concrete-steps" className="text-slate-600 hover:text-primary transition-colors">Concrete Step Installation & Repair</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Repair & Restoration</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair & Stabilization</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/wauconda" className="text-slate-600 hover:text-primary transition-colors">Stair Repair Services in Wauconda, IL</Link></li>
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Crystal Lake</Link></li>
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
      <Footer />
    </div>
  );
}