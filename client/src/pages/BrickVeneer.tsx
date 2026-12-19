import { Phone, CheckCircle2, Home, Building2, PaintBucket, MapPin, Hammer, ArrowRight, ChevronDown } from "lucide-react";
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
import { brickVeneerFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { brickVeneerQuickAnswer } from "@/data/quickAnswerData";
import { brickVeneerHowTo } from "@/data/howToData";

const heroImage = "/images/brick_veneer_kitchen.webp";
const detailImage = "/images/brick_veneer_detail.webp";

export default function BrickVeneer() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Brick Veneer Contractor in McHenry & Lake County, IL"
        description="Brick veneer siding, thin brick cladding & brick facade installation in Crystal Lake, Huntley, Grayslake & McHenry/Lake County, IL. Residential & commercial. Free estimates — (224) 441-5284."
        canonical="/brick-veneer"
        faqItems={faqItems}
        serviceSchema={{ name: "Brick Veneer Installation & Repair", description: "Professional brick veneer installation and repair for homes and commercial buildings in McHenry and Lake County, Illinois.", url: "/brick-veneer", estimatedCost: "12-30 per square foot", serviceOutput: "Installed brick veneer facade, accent wall, or fireplace surround", howToSteps: brickVeneerHowTo.howToSteps, howToName: brickVeneerHowTo.howToName }}
        reviews={getReviewsByService("Brick Veneer")}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/60 z-10"></div>
          <img loading="eager" fetchPriority="high" 
            src={heroImage} 
            alt="Brick veneer installation on modern home exterior in Grayslake IL" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              Brick Siding & Cladding Experts — Since 2020
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Brick Veneer <span>Installation & Repair</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Professional brick veneer siding, thin brick cladding, and brick facade installation for homes and commercial buildings in McHenry & Lake County, IL. New construction, siding replacement, accent walls, and brick veneer repair.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 for a Quote
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...brickVeneerQuickAnswer} />


      {/* What is Brick Veneer Section */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                What is Brick Veneer Siding?
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Brick veneer — also called brick cladding or brick siding — is a single wythe (layer) of real brick installed over a home's structural wood or steel frame. Unlike solid double-wythe brick construction, veneer is non-structural: your home's framing carries the load while the brick provides the exterior finish. This means you get the identical curb appeal, weather resistance, and durability of a full brick house at roughly half the material cost.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                The key advantage of brick veneer over other siding materials is the drainage cavity — a 1-inch air gap between the brick and the sheathing that acts as both an insulation buffer and a moisture management system. In Northern Illinois, where wind-driven rain and freeze-thaw cycles are constant threats, this rain screen design is critical for preventing water damage behind the exterior wall.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                At RCC Masonry & Concrete, we install both traditional full-thickness brick veneer (3⅝" deep, laid with mortar on a foundation ledge) and adhered thin-brick veneer (½" to ¾" slices bonded to cement board or metal lath), ensuring the right application for your structural needs, budget, and design goals.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <Home className="h-6 w-6 text-primary mb-2" />
                  <h4 className="font-bold text-slate-900">New Construction</h4>
                  <p className="text-sm text-slate-600">Full exterior wrapping for new builds.</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <PaintBucket className="h-6 w-6 text-primary mb-2" />
                  <h4 className="font-bold text-slate-900">Remodeling</h4>
                  <p className="text-sm text-slate-600">Upgrading vinyl/wood siding to premium brick.</p>
                </div>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 border-4 border-primary/30 z-10 rounded-xl pointer-events-none"></div>
              <img loading="lazy" decoding="async" 
                src={detailImage} 
                alt="Close-up of professional brick veneer installation in Lake County IL" 
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900">Full-Thickness vs. Thin Brick Veneer</h2>
            <p className="text-xl text-slate-600">
              We install both types of brick veneer. The right choice depends on your structure, budget, and application. Here's how they compare.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-black text-slate-900 mb-4">Full-Thickness Brick Veneer</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">Traditional brick siding — a full 3⅝"-deep brick wythe laid with mortar on a concrete foundation ledge or steel angle iron. This is the standard for new construction and full exterior brick cladding projects.</p>
              <ul className="space-y-3">
                {["Requires foundation ledge or lintel support", "1-inch drainage cavity behind brick", "Best for: new builds, full exterior wraps, additions", "50-100+ year lifespan with minimal maintenance", "Maximum curb appeal and resale value"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-2xl font-black text-slate-900 mb-4">Thin Brick Veneer (Adhered)</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">Real clay brick sliced or molded to ½"–¾" thickness, adhered to cement board, metal lath, or directly to concrete block with polymer-modified mortar. Ideal for remodeling and interior applications.</p>
              <ul className="space-y-3">
                {["No foundation ledge needed — lighter weight", "Can install over existing siding substrates", "Best for: accent walls, interior brick, remodels, fireplaces", "Real brick appearance and texture at lower cost", "Weighs ~⅓ of full-thickness — less structural demand"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900">Where to Add Brick Veneer</h2>
            <p className="text-xl text-slate-600">
              Brick cladding isn't limited to full exteriors. It adds warmth, character, and lasting value to specific areas of your property — inside and out.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Full Exterior Brick Siding",
                desc: "Replace aging vinyl, wood, or fiber cement siding with a complete brick veneer wrap that instantly elevates curb appeal, home value, and weather resistance.",
              },
              {
                title: "Brick Wainscoting (Half-Walls)",
                desc: "Add brick cladding to the lower third or half of your exterior walls — a popular choice in Crystal Lake, Huntley, and Barrington that protects against snow splash and grounds the house visually.",
              },
              {
                title: "Interior Accent Walls & Backsplashes",
                desc: "Thin brick veneer transforms living rooms, kitchens, basements, and commercial spaces with authentic exposed-brick texture. No structural modifications required.",
              },
              {
                title: "Chimneys, Fireplaces & Columns",
                desc: "Wrap an existing block chimney, build a new brick fireplace surround, or add brick columns to your porch or entryway for a timeless architectural detail.",
              }
            ].map((step, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 p-8 rounded-2xl relative transition-all duration-300 hover:border-primary/50 hover:shadow-xl">
                <div className="bg-primary/10 text-primary w-12 h-12 rounded-full flex items-center justify-center mb-6 font-bold text-xl">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900">Brick Veneer vs. Other Siding Options</h2>
            <p className="text-xl text-slate-600">
              How does brick veneer siding compare to vinyl, fiber cement (Hardie board), wood, and stone? Here's an honest breakdown from a contractor who installs them all.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse bg-white rounded-xl overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-4 font-bold">Feature</th>
                  <th className="p-4 font-bold text-primary">Brick Veneer</th>
                  <th className="p-4 font-bold">Vinyl Siding</th>
                  <th className="p-4 font-bold">Fiber Cement</th>
                  <th className="p-4 font-bold">Natural Stone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  ["Lifespan", "50–100+ years", "20–30 years", "30–50 years", "100+ years"],
                  ["Maintenance", "Almost none", "Periodic washing", "Paint every 7–10 yrs", "Minimal"],
                  ["Fire Resistance", "Non-combustible", "Melts/warps", "Non-combustible", "Non-combustible"],
                  ["Insulation Value", "Excellent (thermal mass + air cavity)", "Poor", "Moderate", "Good"],
                  ["Wind Resistance", "130+ mph", "100–110 mph", "130+ mph", "130+ mph"],
                  ["Cost per sq ft", "$18–$30", "$3–$8", "$8–$14", "$30–$50+"],
                  ["Resale ROI", "Highest of all siding", "Moderate", "Good", "Highest"],
                  ["Freeze-Thaw Durability", "Excellent with air entrainment", "Cracks in extreme cold", "Good", "Excellent"],
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                    <td className="p-4 font-bold text-slate-900">{row[0]}</td>
                    <td className="p-4 text-primary font-semibold">{row[1]}</td>
                    <td className="p-4 text-slate-600">{row[2]}</td>
                    <td className="p-4 text-slate-600">{row[3]}</td>
                    <td className="p-4 text-slate-600">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-500 mt-6 text-center">Brick veneer costs more upfront than vinyl or fiber cement, but its 50–100+ year lifespan, zero painting costs, and superior resale value make it the lowest total cost of ownership over the life of your home.</p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-6">
                The Superiority of Brick
              </h2>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Brick is one of the oldest and most trusted building materials in human history for a reason. Choosing brick veneer over vinyl or wood siding offers massive long-term benefits for Illinois homeowners.
              </p>
              
              <ul className="space-y-6">
                {[
                  {
                    title: "Virtually Zero Maintenance",
                    desc: "Brick never needs to be painted, stained, or treated. It naturally resists rot, termites, and woodpeckers."
                  },
                  {
                    title: "Superior Insulation",
                    desc: "The air cavity between the brick veneer and your home's framing provides excellent thermal mass, keeping you warmer in winter and cooler in summer."
                  },
                  {
                    title: "Fire Resistance",
                    desc: "Because brick is fired in a kiln at up to 2000°F, it is a non-combustible material that provides excellent fire protection."
                  },
                  {
                    title: "Sound Dampening",
                    desc: "The density of a brick veneer wall blocks out significantly more exterior noise (traffic, neighbors, lawnmowers) than standard siding."
                  }
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-primary p-1.5 rounded-full text-white shrink-0">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-white mb-1">{benefit.title}</h4>
                      <p className="text-slate-400">{benefit.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
              <h3 className="text-2xl font-bold mb-6 text-white border-b border-slate-700 pb-4">The RCC Installation Difference</h3>
              <p className="text-slate-300 mb-6">A brick veneer is only as good as the masonry holding it up. We never cut corners on the structural requirements:</p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-200">
                  <ArrowRight className="h-5 w-5 text-primary" /> <strong>Proper Weep Holes:</strong> Ensuring moisture can escape from behind the wall.
                </li>
                <li className="flex items-center gap-3 text-slate-200">
                  <ArrowRight className="h-5 w-5 text-primary" /> <strong>Heavy-Duty Wall Ties:</strong> Securing the brick firmly to the house frame.
                </li>
                <li className="flex items-center gap-3 text-slate-200">
                  <ArrowRight className="h-5 w-5 text-primary" /> <strong>Premium Flashing:</strong> Preventing water from entering around windows and doors.
                </li>
                <li className="flex items-center gap-3 text-slate-200">
                  <ArrowRight className="h-5 w-5 text-primary" /> <strong>Expert Mortar Mixing:</strong> Guaranteeing joint strength and uniform color.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Expert Insight: Why Brick Veneer Performance Depends on the Details Behind the Wall
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              In Northern Illinois, a brick veneer wall is not simply an aesthetic choice — it's a rain screen system that must manage moisture, temperature differentials, and structural movement simultaneously. The brick itself is the outermost layer; behind it sits a critical 1-inch air gap, a water-resistive barrier (WRB), and weep holes at the base that allow any moisture that penetrates the brick to drain out of the wall cavity. When any of these components fail or are omitted during construction, the consequences in our freeze-thaw climate are severe and expensive.
            </p>
            <p>
              The most common brick veneer failure we repair in McHenry and Lake County is "moisture trapping." When a mason fills the drainage cavity with excess mortar (called "mortar droppings") during construction, or when weep holes are blocked or omitted, water that penetrates the veneer has no exit path. It saturates the sheathing, freezes during winter, and creates a cascading failure: rotted OSB sheathing, corroded brick ties, efflorescence on the brick face, and eventually bowing or bulging sections of wall. By the time the homeowner notices exterior symptoms, the hidden damage is often extensive.
            </p>
            <p>
              Brick selection for new veneer in our climate requires understanding absorption rates. Bricks with high initial rate of absorption (IRA) — above 30 grams per minute — suck moisture out of the mortar too quickly, creating a weak bond at the mortar-brick interface. This weak bond allows water to penetrate the joint during driving rain, which then freezes and pops the brick face. We select bricks with an IRA between 5-25 g/min for Northern Illinois installations, and we pre-wet high-absorption bricks before laying to ensure the mortar achieves full bond strength. We also specify Type N mortar for veneer work — it provides the ideal balance of bond strength and flexibility that allows the wall to accommodate the thermal expansion our climate demands.
            </p>
            <p>
              Brick ties — the metal connectors that anchor the veneer to the structural wall — are the hidden structural component that determines whether your veneer stays attached for 100 years or separates from the building within 20. In Lake County's freeze-thaw environment, we exclusively use stainless steel corrugated ties at 16" on center vertically and every stud horizontally, with additional ties around all window and door openings. Galvanized ties corrode in as few as 15-20 years when exposed to moisture in the wall cavity, eventually losing their grip and allowing the veneer to pull away from the structure — a safety hazard that requires complete wall reconstruction to fix.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Can You Add Brick Veneer to an Existing House?
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              Yes — and it's one of the most common requests we receive in McHenry and Lake County. Adding brick veneer siding to an existing home is absolutely possible, but it requires careful structural evaluation and proper engineering. The main consideration is whether your existing foundation can support the additional weight of a full-thickness brick wythe, which adds roughly 40 pounds per square foot to the wall.
            </p>
            <p>
              For homes with an existing concrete foundation that extends beyond the framing (a "ledge"), full-thickness brick veneer can often be installed directly. Many homes in Huntley, Crystal Lake, Algonquin, and Lake in the Hills were built with this ledge specifically to accommodate future brick cladding. If no foundation ledge exists, we install a galvanized steel angle iron (lintel) anchored to the foundation wall with concrete wedge anchors. This steel support transfers the brick's weight directly to the foundation without modifying the footing.
            </p>
            <p>
              For homes where structural loading is a concern — older homes, second-story applications, or homes on pier foundations — adhered thin-brick veneer is the ideal solution. Thin brick weighs approximately 12-15 pounds per square foot (compared to 40+ for full brick), can be installed over cement board attached to existing studs, and requires no foundation modification. From 10 feet away, thin brick is visually indistinguishable from full-thickness — the color, texture, and mortar joints are identical because thin bricks are literally sliced from full-size bricks.
            </p>
            <p>
              The conversion process from vinyl or wood siding to brick typically takes 2-4 weeks for an average-sized home. We remove the existing siding, inspect the sheathing for rot or damage (repairing as needed), install a water-resistive barrier, and then build the brick veneer with a proper drainage plane behind it. The result is a dramatic transformation — homes in Grayslake, Mundelein, and Libertyville that have converted from vinyl to brick typically see an immediate 5-8% increase in appraised value, plus significantly lower long-term maintenance costs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">
            Commercial Brick Veneer Installation
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              Brick veneer isn't just for residential homes. We install brick cladding and brick facades on commercial buildings, retail storefronts, restaurants, office buildings, and multi-family properties throughout McHenry and Lake County. Commercial brick veneer projects require different engineering than residential — larger wall areas mean more thermal expansion stress, higher wind loads require closer tie spacing, and commercial building codes (IBC) have stricter requirements for fire ratings, cavity barriers, and flashing details.
            </p>
            <p>
              For commercial new construction, we work directly with architects and general contractors to ensure the brick veneer specification meets both the design intent and structural requirements. We're experienced with running bond, stacked bond, Flemish bond, and herringbone patterns — each creating a distinct architectural character. We also install brick veneer over steel stud framing (common in commercial construction), which requires adjustable brick ties that accommodate the larger deflection tolerances of steel versus wood framing.
            </p>
            <p>
              For commercial renovations and tenant improvements, thin brick veneer panels are an excellent solution. They can be installed over existing block, concrete, or drywall surfaces with minimal disruption to business operations. Restaurants, breweries, and retail spaces across Lake Zurich, Vernon Hills, and Wauconda use interior thin brick to create an authentic industrial or loft aesthetic that attracts customers.
            </p>
          </div>
        </div>
      </section>

      <ProudlyServingSection serviceName="Brick Veneer" />

      {/* Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Ready to Build with Brick?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
            Contact us today to discuss your project. We'll help you select the perfect brick style, explain the process, and provide a detailed estimate.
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We use only premium brick products and installation materials to ensure every veneer project is structurally sound and visually stunning.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Clay Brick", desc: "Traditional kiln-fired clay brick available in hundreds of colors, textures, and sizes. Extremely durable and weather-resistant for Illinois conditions." },
              { name: "Thin Brick Veneer", desc: "Sliced or molded brick panels roughly 1/2\" thick that adhere directly to walls. Weighs about one-third of full brick, ideal for interior accent walls and remodels." },
              { name: "Adhesive Mortar", desc: "High-bond, polymer-modified mortar specifically designed for securing thin brick veneer to various substrates including drywall, concrete, and cement board." },
              { name: "Weep Hole Systems", desc: "Engineered drainage inserts installed at the base of veneer walls to allow trapped moisture to escape, preventing water damage behind the brick." },
              { name: "Galvanized Flashing", desc: "Corrosion-resistant metal flashing installed above windows, doors, and foundation lines to direct water away from the wall cavity." },
              { name: "Heavy-Duty Wall Ties", desc: "Corrugated or adjustable galvanized steel ties that mechanically anchor the brick veneer to the home's structural framing at code-required intervals." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Brick Veneer Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Even durable brick veneer can develop problems over time, especially in the harsh Northern Illinois climate. Here are the issues we see and repair most often.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Cracking & Shifting", detail: "Foundation settling, thermal expansion, or improper installation can cause cracks in the brick veneer or visible shifts in the wall plane." },
              { issue: "Efflorescence", detail: "White, powdery mineral deposits that appear on brick surfaces when moisture migrates through the wall and evaporates, leaving salt crystals behind." },
              { issue: "Mortar Joint Deterioration", detail: "Freeze-thaw cycles and weathering cause mortar between bricks to crumble, creating gaps that allow water infiltration and further damage." },
              { issue: "Water Damage & Moisture Intrusion", detail: "Failed flashing, missing weep holes, or cracked mortar can allow water behind the veneer, leading to mold, rot, and structural decay." },
              { issue: "Brick Spalling", detail: "When trapped moisture freezes inside the brick face, it causes the outer layer to flake or pop off — especially common on north-facing walls in Illinois." },
              { issue: "Lintel Failure Above Openings", detail: "Rusted or sagging steel lintels above windows and doors cause the brick above to crack, separate, or bow outward, requiring immediate repair." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for brick veneer projects in the McHenry and Lake County area. Every project receives a free, detailed estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Full Brick Veneer Exterior", range: "$18 - $30/sq ft", note: "Complete exterior brick wrapping for new construction or siding replacement." },
              { service: "Brick Wainscoting (Half-Wall)", range: "$12 - $22/sq ft", note: "Brick veneer applied to the lower portion of exterior walls." },
              { service: "Interior Thin Brick Accent Wall", range: "$12 - $20/sq ft", note: "Thin brick veneer installed on interior walls for modern or rustic aesthetics." },
              { service: "Chimney Brick Wrapping", range: "$2,000 - $5,000", note: "Applying brick veneer to an existing block or framed chimney chase." },
              { service: "Brick Veneer Repair", range: "$500 - $2,500", note: "Fixing cracked, spalling, or water-damaged sections of existing brick veneer." },
              { service: "Fireplace Surround", range: "$1,500 - $4,000", note: "Custom brick facing for indoor or outdoor fireplace surrounds." }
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
            <p className="text-lg text-slate-600">Everything you need to know about brick veneer installation.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about brick veneer installation.</p>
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
                <li><Link href="/stone-masonry" className="text-slate-600 hover:text-primary transition-colors">Custom Stone Masonry</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Masonry Repair</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">All Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer in Crystal Lake, IL</Link></li>
                <li><Link href="/service-area/huntley" className="text-slate-600 hover:text-primary transition-colors">Brick Siding Contractor in Huntley, IL</Link></li>
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors">Brick Cladding in Grayslake, IL</Link></li>
                <li><Link href="/service-area/barrington" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation in Barrington, IL</Link></li>
                <li><Link href="/service-area/mchenry" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Contractor in McHenry, IL</Link></li>
                <li><Link href="/service-area/mundelein" className="text-slate-600 hover:text-primary transition-colors">Brick Facade Installer in Mundelein, IL</Link></li>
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
      <RelatedReading slugs={["brick-vs-stone-veneer-illinois", "how-to-identify-types-of-brick-damage", "how-to-spot-winter-damage-on-illinois-brickwork"]} />

      <Footer />
    </div>
  );
}