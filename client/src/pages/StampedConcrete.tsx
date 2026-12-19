import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Palette, ChevronDown } from "lucide-react";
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
import heroImage from "@assets/Screenshot_2026-03-08_at_12.16.38_AM_1772950756727.webp";
import stampedImg1 from "@assets/Screenshot_2026-03-08_at_12.17.31_AM_1772950753189.webp";
import stampedImg2 from "@assets/Screenshot_2026-03-08_at_12.17.55_AM_1772950754977.webp";
import stampedImg4 from "@assets/Screenshot_2026-03-08_at_12.17.44_AM_1772950760356.webp";
import stampedImg5 from "@assets/Screenshot_2026-03-08_at_12.17.13_AM_1772950761824.webp";
import stampedImg6 from "@assets/Screenshot_2026-03-08_at_12.16.54_AM_1772950763608.webp";
import { stampedConcreteFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { stampedConcreteQuickAnswer } from "@/data/quickAnswerData";
import { stampedConcreteHowTo } from "@/data/howToData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function StampedConcrete() {
  const projectGallery = [stampedImg1, stampedImg2, stampedImg4, stampedImg5, stampedImg6];
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Stamped & Decorative Concrete in McHenry County, IL"
        description="Decorative stamped concrete driveways, patios & walkways in McHenry & Lake County, IL. Stone & brick patterns by expert contractors. Free estimates — (224) 441-5284."
        canonical="/stamped-concrete"
        faqItems={faqItems}
        serviceSchema={{ name: "Stamped & Decorative Concrete", description: "Custom stamped stone textures, colored concrete, and decorative finishes for patios, walkways, and pool decks in McHenry and Lake County, Illinois.", url: "/stamped-concrete", estimatedCost: "14-20 per square foot", serviceOutput: "Decorative stamped concrete surface with integral color and sealer", howToSteps: stampedConcreteHowTo.howToSteps, howToName: stampedConcreteHowTo.howToName }}
        reviews={getReviewsByService("Stamped Concrete")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Stamped concrete patio with stone pattern in Crystal Lake IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Palette className="h-4 w-4" />
              Decorative Concrete Solutions
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Stamped Concrete</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Transform your outdoor spaces with the elegance of natural stone, brick, or wood — at a fraction of the cost. Our expert stamped concrete installations deliver stunning, durable surfaces for patios, walkways, driveways, and pool decks across McHenry and Lake County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-stamped" data-testid="btn-hero-learn">
                  Explore Pattern Options
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...stampedConcreteQuickAnswer} />


      <section id="why-stamped" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src={stampedImg2} alt="Decorative stamped concrete with natural stone texture in Barrington IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Ashlar slate, cobblestone, flagstone, and more — endless design possibilities</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                The Look of Natural Stone, The Strength of Concrete
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Stamped concrete replicates the appearance of premium materials like natural stone, brick, slate, and even wood planks — but with the superior durability and lower maintenance that only concrete can offer. It's the perfect blend of beauty and performance.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                With integral color hardeners, accent release agents, and professional-grade sealers, your stamped concrete surface will resist UV fading, weather damage, and heavy foot traffic for years to come. It's the smartest upgrade for Illinois homeowners.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Popular Stamped Concrete Patterns:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Ashlar Slate — classic, sophisticated cut-stone appearance",
                    "Cobblestone — old-world European charm for walkways and driveways",
                    "Wood Plank — warm, rustic wood-grain texture without rotting or warping",
                    "Herringbone Brick — elegant, timeless brick pattern at a fraction of the cost",
                    "Flagstone — natural, irregular stone look perfect for patios and pool decks"
                  ].map((pattern, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0">
                        <Zap className="h-3 w-3" />
                      </div>
                      <span className="font-medium text-slate-700">{pattern}</span>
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Stamped Concrete Process</h2>
            <p className="text-xl text-slate-600">
              From site preparation to final sealing, every step is executed with precision to deliver a flawless, long-lasting decorative surface you'll love for decades.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Color & Detail Planning",
                desc: "We use integral color (mixed throughout the concrete) rather than just surface dust. This ensures the color won't chip off. We plan the layout to minimize visible seams and ensure a natural, stone-like appearance.",
                icon: Palette
              },
              {
                title: "2. Precision Stamping",
                desc: "Timing is critical. We apply a secondary 'release' color for antique highlights, then stamp using professional mats. We detail every joint by hand to guarantee a realistic texture that mimics natural slate, stone, or wood.",
                icon: Hammer
              },
              {
                title: "3. Double-Coat High-Gloss Seal",
                desc: "After a thorough wash and acid etch, we apply two coats of UV-resistant, slip-resistant solvent sealer. This 'pops' the color, provides a brilliant finish, and protects against salt and freeze-thaw damage.",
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
            Expert Insight: What Makes Stamped Concrete Last in Illinois' Freeze-Thaw Climate
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              Stamped concrete is one of the most beautiful — and most misunderstood — exterior finishes in our region. When done correctly, a stamped patio or walkway in Crystal Lake, Barrington, or Libertyville should last 25+ years with minimal maintenance. When done poorly, it starts delaminating and flaking within 2-3 winters. The difference comes down to three technical factors that most contractors in Northern Illinois either don't understand or cut corners on.
            </p>
            <p>
              First is the concrete mix itself. Stamped surfaces are stamped <em>before</em> the concrete fully sets, which means the surface cream (the top ⅛" layer of fine paste) must be strong enough to hold the stamp pattern permanently. We specify a 4,500 PSI mix — higher than standard flatwork — with 5-6% air entrainment. The higher PSI ensures the stamp impression holds its crisp detail for decades, while the air entrainment protects the decorative surface from the scaling and pop-outs that freeze-thaw cycles cause in non-air-entrained concrete. We also control our water-to-cement ratio tightly (never exceeding 0.45) because excess water weakens the surface cream and makes it vulnerable to delamination under de-icing salts.
            </p>
            <p>
              Second is the color hardener application. We prefer shake-on color hardener over integral color for stamped work in Illinois because the shake-on method actually <em>strengthens</em> the surface layer to approximately 8,000 PSI — nearly twice the strength of the base concrete. This creates an armor-like wearing surface that resists abrasion from snow shovels, ice, and foot traffic. We broadcast the color hardener in two applications: the first heavy coat is worked into the surface with bull floats, and the second lighter coat fills any thin spots before stamping begins. The release agent (which prevents stamps from sticking and adds antiquing color contrast) must be applied immediately before stamping — not in advance, where it can dry and create adhesion problems.
            </p>
            <p>
              Third — and this is where most failures occur — is the sealer. Stamped concrete in Northern Illinois <em>must</em> be sealed with a high-solids acrylic sealer (25-30% solids minimum) within 28 days of the pour, and resealed every 2-3 years. The sealer does far more than enhance color: it fills the microscopic pores in the surface that would otherwise absorb water, freeze, and pop off as surface flakes. We use solvent-based sealers rated for freeze-thaw exposure rather than cheaper water-based products that break down after one Illinois winter. This maintenance step alone accounts for the majority of stamped concrete longevity in our climate.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
            Stamped Concrete Mix & Sealer Specs for Northern Illinois
          </h2>
          <p className="text-lg text-slate-600 mb-10 max-w-3xl">
            Stamped concrete requires a higher-performance mix than standard flatwork because the stamping process and decorative finish create additional vulnerabilities to freeze-thaw damage. Here's what we specify — and why shortcuts fail in our climate:
          </p>
          <div className="overflow-x-auto mb-10">
            <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Component</th>
                  <th className="p-4 font-bold">Budget Contractor Spec</th>
                  <th className="p-4 font-bold text-primary">RCC Specification</th>
                  <th className="p-4 font-bold">Why the Difference Matters</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Mix Strength</td>
                  <td className="p-4 text-slate-600">3,500 PSI</td>
                  <td className="p-4 text-primary font-semibold">4,500 PSI</td>
                  <td className="p-4 text-slate-600">Stamped surfaces must resist stamp impressions wearing down under freeze-thaw; higher PSI maintains pattern definition for decades</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Color Method</td>
                  <td className="p-4 text-slate-600">Liquid integral color</td>
                  <td className="p-4 text-primary font-semibold">Shake-on color hardener (8,000+ PSI surface)</td>
                  <td className="p-4 text-slate-600">Color hardener creates an ultra-dense surface layer that resists salt scaling 3-5x better than integral color alone</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Release Agent</td>
                  <td className="p-4 text-slate-600">Powder release only</td>
                  <td className="p-4 text-primary font-semibold">Powder + liquid release (dual system)</td>
                  <td className="p-4 text-slate-600">Dual release ensures clean stamp release without pulling surface paste; creates richer antiquing contrast between base and accent colors</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Sealer Type</td>
                  <td className="p-4 text-slate-600">Water-based acrylic</td>
                  <td className="p-4 text-primary font-semibold">Solvent-based acrylic (25-30% solids)</td>
                  <td className="p-4 text-slate-600">Deeper penetration, stronger film, and UV resistance; water-based sealers peel and flake after 1-2 Illinois winters</td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 font-bold text-slate-900">Reseal Schedule</td>
                  <td className="p-4 text-slate-600">"As needed"</td>
                  <td className="p-4 text-primary font-semibold">Every 2-3 years (included in maintenance plan)</td>
                  <td className="p-4 text-slate-600">Regular resealing is the single most important factor in stamped concrete longevity; we send reminders and offer discounted reseal service</td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="p-4 font-bold text-slate-900">Reinforcement</td>
                  <td className="p-4 text-slate-600">Wire mesh or none</td>
                  <td className="p-4 text-primary font-semibold">#4 Grade 60 rebar on 24" centers</td>
                  <td className="p-4 text-slate-600">Rebar holds cracks tight if they occur; wire mesh shifts during pour and provides inconsistent reinforcement</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
            <h3 className="text-xl font-black text-red-900 mb-3">Why Stamped Concrete Fails in Illinois (And How We Prevent It)</h3>
            <p className="text-slate-700 leading-relaxed">
              The #1 stamped concrete failure in our area is sealer delamination — the glossy coating peels off in white sheets after 1-2 winters, leaving a dull, unprotected surface that rapidly deteriorates. This happens when contractors use cheap water-based sealer, apply it too thick, or seal over moisture-laden concrete. We apply our solvent-based sealer in two thin coats (not one thick coat), wait a minimum of 28 days after pour for full moisture release, and verify surface moisture content before application. The result is a sealer that bonds permanently and maintains its wet-look sheen for 2-3 full seasons between recoats.
            </p>
          </div>
        </div>
      </section>

      <BuildStandardSection variant="stamped-concrete" />

      <ProudlyServingSection serviceName="Stamped Concrete" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Upgrade Your Outdoor Space Today.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Why settle for plain gray concrete when you can have the look of natural stone or brick? Get a free consultation on stamped concrete for your patio, driveway, walkway, or pool deck.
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

      <section className="py-20 bg-slate-950 overflow-hidden border-y-8 border-primary">
        <div className="container mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-white font-heading">Stamped Concrete Gallery</h2>
          <p className="text-xl text-slate-300 mt-4 max-w-2xl mx-auto">
            Beautiful textures and colors that transform ordinary patios and walkways into architectural highlights.
          </p>
        </div>
        
        <div className="relative w-full flex overflow-hidden">
          <div className="animate-marquee flex items-center gap-6 px-3 w-max hover:[animation-play-state:paused]">
            {[...projectGallery, ...projectGallery].map((img, index) => (
              <img 
                key={index} 
                src={img} 
                alt={["Stamped concrete patio with ashlar slate pattern in Lakemoor IL", "Decorative stamped walkway with stone texture in Crystal Lake IL", "Stamped concrete pool deck with non-slip finish in Grayslake IL", "Custom stamped concrete entryway with brick border in McHenry IL", "Large stamped concrete patio for outdoor living in Wauconda IL", "Stamped concrete driveway with stone impression in Barrington IL"][index % projectGallery.length]}
                className="w-72 h-56 md:w-96 md:h-72 object-cover rounded-xl shadow-2xl border-2 border-slate-800 shrink-0 hover:border-primary transition-colors cursor-pointer"
                loading="lazy"
                decoding="async"
                width="384"
                height="288"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Premium products and proven techniques for stunning, long-lasting decorative concrete surfaces.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Integral Color Hardener", desc: "Color mixed throughout the entire concrete slab — not just surface-applied — so the pigment runs deep and won't chip, peel, or fade over time." },
              { name: "Powder & Liquid Release Agents", desc: "Applied before stamping to prevent mats from sticking and to create realistic antique highlights and color variation in the finished surface." },
              { name: "Acrylic Solvent-Based Sealers", desc: "UV-resistant, slip-resistant sealers applied in two coats to lock in color, protect against salt and moisture, and deliver a brilliant sheen." },
              { name: "Fiber Mesh Reinforcement", desc: "Synthetic fibers blended into the concrete mix to provide secondary crack control and increase the slab's overall tensile strength." },
              { name: "Professional Stamping Mats", desc: "Commercial-grade rubber mats in patterns like ashlar slate, cobblestone, flagstone, and wood plank for realistic, high-detail textures." },
              { name: "4,000+ PSI Air-Entrained Concrete", desc: "High-strength concrete with air entrainment specifically engineered to resist Illinois freeze-thaw cycles without surface scaling or cracking." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Stamped Concrete Applications</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Versatile decorative concrete solutions for every outdoor space around your home.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Patios & Outdoor Living Areas", detail: "The most popular application — stamped concrete patios create a stunning, low-maintenance surface for entertaining, dining, and relaxing outdoors." },
              { issue: "Pool Decks & Surrounds", detail: "Slip-resistant stamped finishes with cool deck properties keep bare feet comfortable while adding resort-style beauty around your pool." },
              { issue: "Walkways & Garden Paths", detail: "Curved or straight walkways in flagstone or cobblestone patterns add instant curb appeal and guide guests through your landscape." },
              { issue: "Driveways & Entryways", detail: "Make a bold first impression with a stamped concrete driveway that mimics the look of brick or natural stone at a fraction of the cost." },
              { issue: "Front Porches & Stoops", detail: "Upgrade a plain concrete porch with stamped patterns and color to match your home's architecture and boost curb appeal." },
              { issue: "Accent Borders & Bands", detail: "Add decorative stamped borders around plain concrete driveways or patios for a custom, high-end look without a full replacement." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm" data-testid={`application-card-${i}`}>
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for stamped concrete projects in McHenry and Lake County.</p>
          <div className="space-y-4">
            {[
              { service: "Basic Stamped Concrete (single pattern & color)", range: "$12 - $16/sq ft", note: "One stamp pattern with integral color and standard sealer." },
              { service: "Premium Stamped Concrete (multi-color with borders)", range: "$16 - $20/sq ft", note: "Multiple colors, accent release, decorative borders, and premium sealer." },
              { service: "Stamped Concrete Patio (200-400 sq ft)", range: "$3,000 - $7,000", note: "Complete installation including demo, grading, pour, stamp, and seal." },
              { service: "Stamped Driveway (400-800 sq ft)", range: "$6,000 - $14,000", note: "Full driveway with reinforcement, stamping, and two-coat sealer." },
              { service: "Stamped Walkway or Path", range: "$1,500 - $4,000", note: "Decorative walkways with pattern and color to complement your landscape." },
              { service: "Resealing Existing Stamped Concrete", range: "$1.50 - $3/sq ft", note: "Cleaning, prep, and two-coat resealing to restore color and protection." }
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
            <p className="text-lg text-slate-600">Everything you need to know about stamped concrete.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about stamped concrete.</p>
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
                <li><Link href="/pool-decks" className="text-slate-600 hover:text-primary transition-colors">Slip-Resistant Concrete Pool Decks</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Complete Concrete Services</Link></li>
                <li><Link href="/garage-floors" className="text-slate-600 hover:text-primary transition-colors">Garage Floor Installation & Coating</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/stamped-concrete-mchenry-il" className="text-slate-600 hover:text-primary transition-colors font-semibold">Stamped Concrete in McHenry, IL →</Link></li>
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete Contractor in Crystal Lake</Link></li>
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors">Decorative Concrete Services in Grayslake, IL</Link></li>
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
      <RelatedReading slugs={["stamped-concrete-patio-cost-estimate", "how-to-extend-life-of-stamped-concrete-patio", "case-study-stamped-concrete-patio-mchenry-county", "how-to-choose-right-concrete-finish-for-your-project"]} />

      <LearnCallout slugs={["cost-estimator", "concrete-curing-timeline"]} />
      <Footer />
    </div>
  );
}