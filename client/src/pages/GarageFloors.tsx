import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Layers, HardHat, ChevronDown } from "lucide-react";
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
import slabImg1 from "@assets/Screenshot_2026-03-06_at_9.40.12_AM_1772811717468.webp";
import slabImg2 from "@assets/Screenshot_2026-03-06_at_9.44.27_AM_1772811899577.webp";
import crackedSlabImg from "@assets/Screenshot_2026-03-08_at_12.23.19_AM_1772951043423.webp";
import { garageFloorsFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { garageFloorsQuickAnswer } from "@/data/quickAnswerData";
import { garageFloorsHowTo } from "@/data/howToData";

export default function GarageFloors() {
  const projectGallery = [slabImg1, slabImg2];
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Garage Floors & Slabs in McHenry County, IL"
        description="Heavy-duty concrete garage floors & structural slabs in McHenry & Lake County, IL. Reinforced for maximum strength. Free estimates — (224) 441-5284."
        canonical="/garage-floors"
        faqItems={faqItems}
        serviceSchema={{ name: "Garage Floors & Concrete Slabs", description: "Reinforced garage floor slabs, foundation slabs, and industrial flatwork with fiber and mesh reinforcement in McHenry and Lake County, Illinois.", url: "/garage-floors", estimatedCost: "1500-6000", serviceOutput: "New concrete garage floor slab or professional coating system", howToSteps: garageFloorsHowTo.howToSteps, howToName: garageFloorsHowTo.howToName }}
        reviews={getReviewsByService("Garage Floors")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/garage_floor_1.webp" alt="Concrete garage floor replacement in Huntley IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Layers className="h-4 w-4" />
              Built to Bear the Load
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Garage <span>Floors</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From heavy-duty garage floors to reinforced foundation slabs and ICF construction, we pour concrete built to handle Illinois conditions and years of daily use.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-garage-floors" data-testid="btn-hero-learn">
                  Why Proper Slabs Matter
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...garageFloorsQuickAnswer} />

      <section id="why-garage-floors" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src={crackedSlabImg} alt="Cracked and settled garage floor slab before replacement in Island Lake IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Cracked and settling garage slab in need of replacement</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Garage Floor Quality Matters
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Your garage floor and foundation slabs carry tremendous loads — vehicles, equipment, storage, and the weight of your structure itself. A poorly poured slab without proper reinforcement, vapor barriers, or control joints will crack, settle, and fail prematurely.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                In Illinois, freeze-thaw cycles put enormous stress on concrete. Without adequate sub-base preparation, proper drainage, and high-PSI mixes, slabs heave, crack, and become a safety hazard. Moisture intrusion from missing vapor barriers leads to mold, efflorescence, and coating failures.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs You Need a New Slab or Repair:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Wide cracks or heaving sections across the garage floor",
                    "Uneven or sinking areas where vehicles park",
                    "Persistent moisture, puddles, or efflorescence on the surface",
                    "Spalling or flaking concrete from salt damage or freeze-thaw",
                    "Foundation cracks that are growing wider over time"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Slab & Floor Process</h2>
            <p className="text-xl text-slate-600">
              Every slab we pour is engineered for strength and longevity. From sub-base prep through finishing, we follow best practices that ensure your concrete performs for decades.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Base Prep & Vapor Barrier",
                desc: "We excavate to code, compact 6\" of CA-6 stone, and install a 10-mil vapor barrier. This prevents 'sweating' and moisture migration, ensuring your garage stays dry and protecting any future floor coatings.",
                icon: Hammer
              },
              {
                title: "2. Heavy-Duty Reinforcement",
                desc: "Garage slabs face extreme vehicle loads. We install #4 Grade 60 rebar on chairs so it stays in the lower third of the slab, where tensile stress concentrates. We use a 4,000 PSI air-entrained mix with fiber reinforcement for secondary crack control.",
                icon: ShieldAlert
              },
              {
                title: "3. Power Trowel Finish",
                desc: "We use power trowels to create an ultra-smooth, dense, and hard-wearing surface. We saw-cut control joints within 24 hours to guarantee that if the slab moves, the cracks stay hidden in the joints.",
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
            Expert Insight: Engineering a Garage Slab That Survives Illinois Winters
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              Garage floors in McHenry and Lake County take more punishment than almost any other concrete surface on your property. Every winter, your vehicles drive in carrying hundreds of pounds of snow, ice, and road salt, which melt directly onto the slab surface. This creates a uniquely destructive environment: standing saltwater pools at temperatures hovering right around the freeze-thaw threshold, subjecting the surface to dozens of micro-cycles daily as your garage temperature fluctuates.
            </p>
            <p>
              The single most important specification for a garage slab in our climate is air entrainment — and it's the detail most contractors skip to save $3-5 per cubic yard. Air-entrained concrete contains billions of microscopic air bubbles (40-60 microns in diameter) distributed evenly throughout the mix. When water inside the concrete freezes and expands, these bubbles provide relief chambers that absorb the expansion pressure. Without them, the expanding ice has nowhere to go and fractures the concrete matrix from within. We specify 5-7% air content for every garage pour — verified with a pressure meter on-site before placing.
            </p>
            <p>
              Sub-base preparation for a garage is more critical than most homeowners realize. Because garages are enclosed, moisture can't evaporate downward through the soil as easily as with outdoor slabs. We install a 6-mil vapor barrier over the compacted gravel base to prevent ground moisture from wicking upward through the slab. Without this barrier, moisture migration causes the surface to remain perpetually damp, accelerating salt scaling and creating the white mineral deposits (efflorescence) that make garage floors look permanently dirty.
            </p>
            <p>
              For finishing, we apply a medium broom texture rather than a smooth steel trowel finish. While a smooth finish looks cleaner initially, it becomes dangerously slippery when wet and is more prone to surface scaling because the troweling process densifies the top layer and can trap bleed water. A broom finish provides tire traction, hides minor imperfections, and allows the surface to breathe — all critical advantages in our climate where your garage floor will be wet with snowmelt from November through March.
            </p>
          </div>
        </div>
      </section>

      <BuildStandardSection variant="garage-floors" />

      <ProudlyServingSection serviceName="Garage Floors" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Get a Concrete Floor That Lasts.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Whether you need a new garage floor, a foundation slab, or reinforced footings for an addition, RCC delivers concrete built to perform under load and through every Illinois season.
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-slate-900 font-heading">Slab & Flatwork Gallery</h2>
            <p className="text-xl text-slate-600">
              Structural concrete pads and reinforced floors built for maximum strength and performance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {projectGallery.map((img, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden shadow-lg aspect-video">
                <img src={img} alt={i === 0 ? "Reinforced concrete garage floor slab poured in Lakemoor IL" : "Garage floor concrete installation with control joints in McHenry IL"} className="w-full h-full object-cover" loading="lazy" decoding="async" width="600" height="338" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Heavy-duty materials selected for maximum strength, moisture protection, and long-term performance under daily vehicle loads.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "High-Strength 4,000+ PSI Concrete", desc: "Engineered air-entrained concrete mix designed to handle vehicle loads and resist Northern Illinois's 25–30 annual freeze-thaw cycles in garage environments." },
              { name: "Epoxy Floor Coatings", desc: "Two-part industrial epoxy systems that create a chemical-resistant, easy-to-clean surface available in solid colors, flake, and metallic finishes." },
              { name: "Polyurea Floor Coatings", desc: "Next-generation coating technology that cures in 24 hours, resists hot tire pickup, and won't yellow from UV exposure — ideal for garages with natural light." },
              { name: "#4 Grade 60 Rebar on Chairs", desc: "Grade 60 steel reinforcement bar placed on chairs in the lower third of the slab — where tensile stress concentrates — providing maximum structural strength for heavy vehicle and equipment loads." },
              { name: "10-Mil Vapor Barrier", desc: "Heavy-duty polyethylene sheeting installed beneath the slab to prevent moisture migration, sweating, and coating delamination caused by ground moisture." },
              { name: "Fiber Mesh Reinforcement", desc: "Synthetic fibers blended into the concrete mix for secondary crack control, adding tensile strength throughout the entire slab thickness." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Garage Floor Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">The most frequent garage floor problems we encounter and resolve for homeowners in McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Cracking & Structural Fractures", detail: "Caused by inadequate reinforcement, thin slabs, or sub-base failure. We replace damaged slabs with properly reinforced concrete engineered for vehicle loads." },
              { issue: "Surface Spalling & Flaking", detail: "Salt, deicers, and freeze-thaw cycles cause the top layer to deteriorate. We remove damaged concrete and pour a new slab with air-entrained mix for lasting protection." },
              { issue: "Moisture Problems & Sweating", detail: "Missing or failed vapor barriers allow ground moisture to migrate through the slab, causing condensation, mold, and coating failures. We install proper moisture protection." },
              { issue: "Uneven Settling & Sinking", detail: "Poor compaction of the sub-base causes sections to sink unevenly, creating trip hazards and pooling water. We excavate and re-pour on a properly compacted granular base." },
              { issue: "Coating Delamination & Peeling", detail: "DIY epoxy kits and improper prep cause coatings to peel and flake. We diamond-grind the surface and apply professional-grade coatings with proper adhesion." },
              { issue: "Oil Stains & Chemical Damage", detail: "Years of oil drips, antifreeze, and chemical spills eat into unprotected concrete. We clean, repair, and coat the surface to prevent future absorption and damage." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for garage floor projects in the McHenry and Lake County area.</p>
          <div className="space-y-4">
            {[
              { service: "New Garage Floor Slab (2-car garage)", range: "$5 - $9/sq ft", note: "Complete installation with excavation, compacted base, vapor barrier, rebar, and power-trowel finish." },
              { service: "Garage Floor Replacement", range: "$8 - $12/sq ft", note: "Includes demolition, haul-away, new sub-base, vapor barrier, and reinforced pour." },
              { service: "Epoxy Floor Coating System", range: "$4 - $7/sq ft", note: "Diamond grinding, crack repair, primer, epoxy base coat, and decorative flake or solid color topcoat." },
              { service: "Polyurea Floor Coating System", range: "$6 - $10/sq ft", note: "Premium coating with 24-hour cure time, UV stability, and hot tire pickup resistance." },
              { service: "Concrete Crack & Spall Repair", range: "$300 - $1,500", note: "Epoxy injection, patching, and surface restoration for localized damage." },
              { service: "Garage Floor Leveling & Mudjacking", range: "$3 - $6/sq ft", note: "Foam or slurry injection to lift and level sunken slab sections without full replacement." }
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
            <p className="text-lg text-slate-600">Everything you need to know about garage floors and concrete slabs.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about garage floors and concrete slabs.</p>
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
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Concrete Repair</Link></li>
                <li><Link href="/commercial-concrete" className="text-slate-600 hover:text-primary transition-colors">Commercial Concrete Solutions</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Complete Concrete Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/woodstock" className="text-slate-600 hover:text-primary transition-colors">Garage Floor Contractor in Woodstock</Link></li>
                <li><Link href="/service-area/fox-lake" className="text-slate-600 hover:text-primary transition-colors">Concrete Slab Services in Fox Lake, IL</Link></li>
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
      <RelatedReading slugs={["concrete-slab-installation-cost", "best-concrete-for-illinois-freeze-thaw", "what-causes-cracks-in-concrete"]} />

      <Footer />
    </div>
  );
}