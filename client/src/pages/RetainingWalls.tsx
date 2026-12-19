import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Construction, ChevronDown } from "lucide-react";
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
import { retainingWallsFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { retainingWallsQuickAnswer } from "@/data/quickAnswerData";
import { retainingWallsHowTo } from "@/data/howToData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function RetainingWalls() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Retaining Walls | McHenry & Lake County, IL"
        description="Professional retaining wall construction for residential and commercial properties in McHenry & Lake County, IL. Block walls, poured concrete, natural stone, boulder walls. Free estimates — (224) 441-5284."
        canonical="/retaining-walls"
        faqItems={faqItems}
        serviceSchema={{ name: "Retaining Wall Construction", description: "Professional retaining wall construction including block walls, poured concrete, natural stone, and boulder walls with proper drainage systems for residential and commercial properties across McHenry and Lake County, Illinois.", url: "/retaining-walls", estimatedCost: "30-55 per square foot face", serviceOutput: "Engineered retaining wall with drainage system", howToSteps: retainingWallsHowTo.howToSteps, howToName: retainingWallsHowTo.howToName }}
        reviews={getReviewsByService("Retaining Walls")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/retaining_wall_1.webp" alt="Professional retaining wall construction with natural stone in McHenry County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Construction className="h-4 w-4" />
              Structural Earth Retention
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Retaining Walls</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Engineered retaining walls that control erosion, manage water flow, and create usable outdoor space. We build block, poured concrete, natural stone, and boulder walls for residential and commercial properties across McHenry and Lake County.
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

      <QuickAnswerBlock {...retainingWallsQuickAnswer} />


      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <img src="/images/retaining_wall_1.webp" alt="Retaining wall holding back hillside with proper drainage in Lake County IL" className="w-full aspect-4/3 object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Engineered retaining wall with integrated drainage system preventing erosion and soil movement</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why You Need a Properly Built Retaining Wall
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Retaining walls do more than hold back earth — they manage water drainage, prevent erosion, protect foundations, and create usable space on sloped properties. A poorly built wall will lean, crack, and eventually collapse under the pressure of soil and water.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Professional retaining wall construction requires proper engineering, adequate drainage, and quality materials. Whether you need a small garden wall or a large commercial earth retention system, every wall must be designed to handle the specific loads and water conditions of your site.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs You Need a Retaining Wall:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Soil erosion washing away your yard, garden, or landscaping after heavy rain",
                    "Sloped property with unusable areas that could be leveled for outdoor living",
                    "Water pooling against your foundation due to poor grading or drainage",
                    "Existing retaining wall leaning, cracking, bulging, or showing signs of failure",
                    "Hillside or embankment threatening your driveway, sidewalk, or structure"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Construction Process</h2>
            <p className="text-xl text-slate-600">
              Every retaining wall we build follows a proven engineering process that ensures long-term stability, proper drainage, and a finished appearance that enhances your property.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Site Assessment & Engineering",
                desc: "We evaluate your site conditions including soil type, slope grade, water flow patterns, and load requirements. For walls over 4 feet, we provide engineered designs that meet local building codes and permit requirements.",
                icon: Hammer
              },
              {
                title: "2. Foundation & Drainage",
                desc: "We excavate a proper foundation trench, install compacted gravel base, and set up drainage systems including perforated pipe and filter fabric. Proper drainage is the single most important factor in retaining wall longevity.",
                icon: ShieldAlert
              },
              {
                title: "3. Wall Construction & Backfill",
                desc: "We build the wall course by course with proper setback, reinforcement, and drainage aggregate behind each layer. The wall is backfilled with clean gravel, capped, and the surrounding grade is restored for proper water flow.",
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
            Build a Wall That Lasts a Lifetime.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Erosion and soil movement only get worse over time. Get a professionally engineered retaining wall that solves the problem permanently.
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Wall Types & Materials</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We build retaining walls using the right material for your site conditions, aesthetic preferences, and budget requirements.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Segmental Block Walls", desc: "Interlocking concrete block systems with built-in setback and pinning. The most popular choice for residential walls up to 6 feet, available in many colors and textures." },
              { name: "Poured Concrete Walls", desc: "Reinforced poured concrete for maximum strength and height capacity. Ideal for commercial applications, basement walls, and engineered earth retention systems." },
              { name: "Natural Stone Walls", desc: "Fieldstone, limestone, and bluestone walls that provide a timeless, organic appearance. Dry-stacked or mortared depending on height and structural requirements." },
              { name: "Boulder Walls", desc: "Large natural boulders placed and anchored to create a rugged, natural-looking retaining solution. Excellent for larger slopes and naturalized landscape designs." },
              { name: "Drainage Systems", desc: "Perforated pipe, filter fabric, and clean gravel drainage aggregate installed behind every wall to relieve hydrostatic pressure and prevent wall failure." },
              { name: "Geogrid Reinforcement", desc: "High-strength geogrid fabric layered into the backfill behind taller walls to increase soil stability and allow construction of walls over 4 feet in height." }
            ].map((mat, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{mat.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{mat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LocalNotes
        id="local-retaining-walls"
        heading="Why retaining walls fail in Northern Illinois"
        hub="/service-area"
        towns={["McHenry","Crystal Lake","Woodstock","Algonquin","Cary","Huntley","Lake in the Hills","Lakemoor","Johnsburg","Island Lake","Libertyville","Grayslake","Wauconda","Mundelein","Gurnee"]}
        notes={[
          { title: "Water is usually the cause", body: "Our clay soil holds water after the spring thaw and heavy rain. With nowhere to drain, that water pushes on the back of the wall until it tilts, cracks or falls. Most failing walls we are called to look at have poor drainage behind them." },
          { title: "What goes behind our walls", body: "We set a 4-inch perforated drain pipe at the base, wrap it in filter fabric and surround it with clean washed stone. The pipe runs out to daylight or to a storm drain, so water leaves before it can build up." },
          { title: "Taller walls need reinforcement", body: "Block walls over 4 feet get layers of geogrid that reach back into the soil and tie the wall and the ground together. For taller walls, or walls that hold up a driveway, we work with a structural engineer on a stamped design and the permit. RCC is a certified Allan Block and Versa-Lok installer." },
        ]}
      />

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Retaining Wall Problems We Solve</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Retaining wall failure is common across McHenry and Lake County due to clay soils, freeze-thaw cycles, and improper drainage. Here's what we fix most often.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Leaning or Tilting Walls", detail: "Walls that lean forward under soil pressure due to inadequate foundation, missing drainage, or insufficient setback. Often requires complete rebuild with proper engineering." },
              { issue: "Cracked or Bulging Block", detail: "Hydrostatic water pressure building behind the wall causes blocks to crack, bow, or pop out of alignment. Drainage failure is almost always the root cause." },
              { issue: "Erosion Under or Around Walls", detail: "Water flowing under or around the wall undermines the foundation and washes away the retained soil, causing settlement and eventual collapse." },
              { issue: "Failed Timber Walls", detail: "Old railroad tie or landscape timber walls rotting, shifting, and collapsing. We replace these with permanent block, stone, or concrete solutions." },
              { issue: "Inadequate Height or Coverage", detail: "Existing walls that are too short or too narrow to effectively retain the slope, causing continued erosion and soil movement above or beside the wall." },
              { issue: "Poor Drainage Causing Foundation Issues", detail: "Retaining walls without proper drainage direct water toward building foundations instead of away, creating basement flooding and foundation damage." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Honest, upfront pricing for retaining wall construction in McHenry and Lake County. Every project includes a free on-site estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Small Garden Wall (under 3 ft)", range: "$1,500 - $4,000", note: "Decorative block or stone, typically 10-20 linear feet" },
              { service: "Standard Residential Wall (3-4 ft)", range: "$4,000 - $10,000", note: "Segmental block with drainage, 20-50 linear feet" },
              { service: "Tall Engineered Wall (4-6 ft)", range: "$8,000 - $20,000", note: "Engineered design with geogrid reinforcement and permits" },
              { service: "Natural Stone Retaining Wall", range: "$50 - $120 per sq ft", note: "Premium natural stone, mortared or dry-stacked construction" },
              { service: "Boulder Retaining Wall", range: "$35 - $80 per linear ft", note: "Large natural boulders placed with equipment, naturalized look" },
              { service: "Commercial Earth Retention", range: "$15,000 - $50,000+", note: "Engineered poured concrete or block, full drainage systems" }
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
            <p className="text-lg text-slate-600">Everything you need to know about retaining wall construction.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about retaining walls.</p>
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
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair & Waterproofing</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Concrete Services</Link></li>
                <li><Link href="/stone-masonry" className="text-slate-600 hover:text-primary transition-colors">Natural Stone Masonry</Link></li>
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Driveways & Patios</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/retaining-walls" className="text-slate-600 hover:text-primary transition-colors font-semibold">Retaining Walls in Northern Illinois →</Link></li>
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Cary, IL</Link></li>
                <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Retaining Walls in Round Lake</Link></li>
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
      <ProudlyServingSection serviceName="Retaining Walls" />

      <RelatedReading slugs={["how-to-tell-if-retaining-wall-is-failing", "best-concrete-for-illinois-freeze-thaw", "what-causes-cracks-in-concrete"]} />

      <LearnCallout slugs={["retaining-wall-anatomy", "cost-estimator"]} />
      <Footer />
    </div>
  );
}