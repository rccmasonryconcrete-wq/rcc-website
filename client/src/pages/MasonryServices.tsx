import { Phone, ArrowRight, ShieldCheck, HardHat, Landmark, Flame, Building2, Castle, ChevronDown, AlertTriangle, Search, Eye, Hammer, Wrench, Paintbrush, MapPin } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import TrustBar from "@/components/TrustBar";
import FinancingBanner from "@/components/FinancingBanner";
import { getReviewsByService } from "@/data/reviewData";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { masonryServicesFaqItems as faqItems } from "@/data/faqData";
import { masonryServicesPageItems } from "@/data/serviceData";
import { lakeCountyCities, mcHenryCountyCities, cityToSlug } from "./CityPage";
import CityLink from "@/components/CityLink";
import LearnCallout from "@/components/learn/LearnCallout";

export default function MasonryServices() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const services = masonryServicesPageItems;

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Masonry Contractor in McHenry, IL"
        description="Masonry contractor in McHenry & Lake County, IL. Tuckpointing, chimney repair, stone masonry & brick restoration. 15+ years experience. Call (224) 441-5284."
        canonical="/masonry-services"
        faqItems={faqItems}
        serviceSchema={{ name: "Masonry Contractor Services", description: "Full-service masonry contractor specializing in tuckpointing, chimney repair, stone masonry, brick veneer, and restoration in McHenry and Lake County, Illinois.", url: "/masonry-services" }}
        reviews={getReviewsByService("Tuckpointing")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            loading="eager"
            fetchPriority="high"
            src="/images/exposed_brick_accent_wall_kitchen-1024.webp"
            srcSet="/images/exposed_brick_accent_wall_kitchen-640.webp 640w, /images/exposed_brick_accent_wall_kitchen-1024.webp 1024w, /images/exposed_brick_accent_wall_kitchen.webp 1179w"
            sizes="(max-width: 640px) 640px, (max-width: 1024px) 1024px, 1179px"
            width={1179}
            height={1570}
            alt="Interior exposed brick accent wall masonry in a modern kitchen, Lakemoor IL"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide uppercase shadow-lg">
              <HardHat className="h-4 w-4" />
              Expert Masonry Services
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg" data-testid="text-page-title">
              Masonry <span>Services</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From tuckpointing and chimney repair to full structural restoration, RCC Masonry & Concrete delivers expert craftsmanship across McHenry and Lake County. We protect your home from Illinois' brutal freeze-thaw cycles.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
              <a href="tel:224-441-5284" data-testid="btn-hero-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284 Now
              </a>
            </Button>
          </div>
        </div>
      </section>

      <TrustBar variant="light" />

      <section className="py-20 bg-slate-50 border-b">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 text-center" data-testid="text-about-heading">
            Why Masonry Fails in Northern Illinois
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Brick and stone are among the most durable building materials on earth — but mortar is not. In Northern Illinois, masonry structures are under constant assault. Water enters through hairline cracks in mortar joints, freezes and expands overnight, then thaws the next afternoon. This cycle repeats <strong className="text-slate-900">80+ times every winter</strong>, steadily deteriorating mortar until professional repair becomes unavoidable.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                By the time most homeowners notice crumbling mortar, loose bricks, or chimney damage, the problem has been developing for years. Water has been migrating behind the wall, causing hidden deterioration that demands structural masonry repair, brick restoration, and brickwork repairs. Early intervention through professional tuckpointing repair and masonry restoration saves thousands compared to full rebuilds. Whether you need brick repair on a single wall or complete masonry restoration of a historic facade, our masonry services address the root cause — not just the symptoms.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-xl mb-2">Warning Signs to Watch For</h3>
              {[
                { sign: "Crumbling or sandy mortar joints", severity: "Moderate", desc: "Mortar is past its service life and water is entering the wall cavity." },
                { sign: "Bricks loose or shifting position", severity: "Serious", desc: "Structural bond has failed. Wall integrity is compromised." },
                { sign: "White powdery stains (efflorescence)", severity: "Early", desc: "Moisture is migrating through the masonry and depositing mineral salts." },
                { sign: "Chimney crown cracking or leaning", severity: "Urgent", desc: "Freeze-thaw damage to the crown allows water directly into the flue system." },
                { sign: "Horizontal cracks in foundation walls", severity: "Critical", desc: "Lateral soil pressure is exceeding the wall's structural capacity." }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm" data-testid={`warning-sign-${i}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <AlertTriangle className={`w-5 h-5 shrink-0 ${item.severity === "Critical" || item.severity === "Urgent" ? "text-red-500" : item.severity === "Serious" ? "text-orange-500" : "text-yellow-500"}`} />
                    <h4 className="font-bold text-slate-900 text-sm">{item.sign}</h4>
                    <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${item.severity === "Critical" || item.severity === "Urgent" ? "bg-red-100 text-red-700" : item.severity === "Serious" ? "bg-orange-100 text-orange-700" : item.severity === "Moderate" ? "bg-yellow-100 text-yellow-700" : "bg-blue-100 text-blue-700"}`}>{item.severity}</span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed pl-8">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6" data-testid="text-masonry-heading">Masonry & Structural Repair</h2>
            <p className="text-xl text-slate-600">
              Click any service below to learn more about how we can restore and protect your property.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <Link key={i} href={service.link}>
                <div className="group block h-full bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:bg-primary hover:border-primary transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl" data-testid={`card-service-${i}`}>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-white mb-3 flex justify-between items-center">
                    {service.title}
                    <ArrowRight className="w-5 h-5 text-primary group-hover:text-white transform group-hover:translate-x-1 transition-transform" />
                  </h3>
                  <p className="text-slate-600 group-hover:text-primary-foreground/90 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-t">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6" data-testid="text-approach-heading">How We Approach Every Masonry Repair</h2>
            <p className="text-xl text-slate-600">
              From brickwork repairs and brick wall construction to deteriorating mortar repair and masonry restoration — our process addresses root causes, not just symptoms.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Search, title: "Inspect & Diagnose", desc: "We examine every masonry structure — walls, chimneys, and joints — to identify moisture entry points, structural movement, and deteriorating mortar patterns. We photograph everything for your records." },
              { icon: Eye, title: "Identify Root Cause", desc: "Deteriorating mortar is a symptom of deeper issues. We trace the problem back — missing flashing, failed caulk joints, clogged weep holes, or grade issues directing water toward masonry structures." },
              { icon: Hammer, title: "Expert Masonry Repair", desc: "From tuckpointing repair and brick repair to full structural masonry repair, we grind out failed mortar to proper depth, match mortar type and color, and tool each joint to shed water. Structural repairs use helical ties and carbon fiber." },
              { icon: Paintbrush, title: "Protect & Seal", desc: "After brick restoration and masonry repair cures, we apply breathable silane/siloxane sealer that blocks water penetration while allowing trapped moisture to escape. We document the completed work." }
            ].map((step, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow" data-testid={`approach-step-${i}`}>
                <div className="bg-primary/10 text-primary w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white border-t">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Restoration Case Studies</h2>
            <p className="text-xl text-slate-600">
              Real masonry projects from McHenry and Lake County that show what proper restoration looks like.
            </p>
          </div>
          <div className="space-y-8">
            {[
              {
                label: "Full Chimney Rebuild",
                location: "Wauconda, IL",
                scope: "A two-story chimney was leaning 2 inches off plumb with a failed crown, missing cap, and deteriorated mortar from the roofline up. Interior water staining on the ceiling below the chimney indicated active leaks.",
                work: "Dismantled the chimney brick-by-brick from above the roofline (22 courses). Inspected and relined the flue. Rebuilt with salvaged original brick on the exposed face and new structural brick behind. Installed new stainless steel flashing with counter-flashing cut into the mortar joints. Poured a new reinforced concrete crown with drip edges and installed a stainless chimney cap.",
                outcome: "The chimney is plumb, watertight, and visually matches the original 1985 construction. The homeowner reported zero interior water staining after two full winters."
              },
              {
                label: "Historic Tuckpointing",
                location: "Woodstock Square Historic District, IL",
                scope: "A 1920s commercial brick building had severe mortar erosion on the west-facing wall — 40% of joints were recessed more than 1 inch, with visible voids and biological growth. The building is in the historic district, requiring mortar color and profile matching.",
                work: "Removed deteriorated mortar with carbide-tipped grinders to a minimum depth of 3/4 inch on 1,200 sqft of wall. Mixed custom-color Type N mortar to match the original warm grey tone. Repointed all joints with proper concave tooling to match the 1920s profile. Power-washed biological growth and applied breathable sealer after 28-day mortar cure.",
                outcome: "The restoration passed the Woodstock Historic Preservation Commission's review. The building owner avoided the cost of a full facade replacement, saving an estimated $45,000 compared to re-cladding with new brick."
              },
              {
                label: "Foundation Wall Stabilization",
                location: "Crystal Lake, IL",
                scope: "A 1970s ranch home's east foundation wall had a horizontal crack at mid-height with 3/4-inch inward displacement. The basement was actively leaking through the crack during heavy rains. The homeowner had been quoted $28,000 for full wall replacement.",
                work: "Installed 8 carbon fiber reinforcement straps at 4-foot intervals along the wall to arrest further movement. Injected structural epoxy into the horizontal crack and all secondary cracks. Applied crystalline waterproofing compound to the interior face. Corrected exterior grading to direct surface water away from the foundation.",
                outcome: "Wall movement was permanently arrested at a fraction of the replacement cost. After 18 months, the basement remains dry through multiple storm seasons. Total cost was under $6,000."
              }
            ].map((project, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden" data-testid={`case-study-${i}`}>
                <div className="bg-slate-900 text-white px-8 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="bg-primary px-3 py-1 rounded-full text-sm font-bold">{project.label}</span>
                    <span className="text-slate-400">{project.location}</span>
                  </div>
                </div>
                <div className="p-8 grid md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><Search className="w-4 h-4 text-primary" /> Scope</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{project.scope}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2"><Wrench className="w-4 h-4 text-primary" /> Our Work</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{project.work}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-2 flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Outcome</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{project.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md" data-testid="text-cta-heading">
                  Don't Wait Until It's an Emergency
                </h2>
                <p className="text-xl text-primary-foreground/90 mb-4 font-medium">
                  Masonry damage accelerates exponentially. A $500 tuckpointing repair today prevents a $15,000 rebuild in 3-5 years.
                </p>
                <p className="text-primary-foreground/70">
                  We'll inspect your masonry structures, identify the problems, and give you a clear written estimate — whether it's brickwork repairs, brick restoration, or new masonry installation. No pressure, no upselling.
                </p>
              </div>
              <div className="text-center md:text-right">
                <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto mb-4" asChild>
                  <a href="tel:224-441-5284" data-testid="btn-footer-call">
                    <Phone className="mr-3 h-6 w-6" />
                    (224) 441-5284
                  </a>
                </Button>
                <p className="text-white/80 font-medium">
                  RCC Masonry & Concrete<br />
                  Lakemoor, IL &bull; Since 2020
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Cost Expectations</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">General pricing ranges for our most common masonry services in McHenry and Lake County.</p>
          <div className="space-y-4">
            {[
              { service: "Tuckpointing", range: "$8 - $25/sqft", note: "Mortar joint removal and replacement — varies by wall height and joint depth" },
              { service: "Chimney Repair", range: "$300 - $5,000", note: "From cap installation to full chimney rebuild depending on scope" },
              { service: "Brick & Stone Veneer", range: "$12 - $55/sqft", note: "New installation or repair — varies by material type and complexity" },
              { service: "Masonry Cleaning & Sealing", range: "$3 - $8/sqft", note: "Professional cleaning and breathable sealer application" },
              { service: "Foundation Repair", range: "$2,000 - $10,000+", note: "Crack injection through full wall stabilization and waterproofing" },
              { service: "Stair Repair & Rebuild", range: "$500 - $4,000", note: "From tread replacement to complete staircase teardown and rebuild" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200" data-testid={`cost-row-${i}`}>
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

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Everything you need to know about our masonry services.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow" data-testid={`faq-item-${i}`}>
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
                  data-testid={`btn-faq-toggle-${i}`}
                >
                  <h3 className="font-bold text-slate-900 text-lg">{item.question}</h3>
                  <ChevronDown className={`h-6 w-6 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                </button>
                {expandedFaq === i && (
                  <div className="px-6 py-4 bg-white border-t border-slate-200">
                    <p className="text-slate-700 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 bg-primary/10 border border-primary/20 rounded-xl text-center">
            <h3 className="text-xl font-bold text-foreground mb-3">Still Have Questions?</h3>
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to discuss your masonry concerns and provide honest guidance.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284" data-testid="btn-faq-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
          </div>
        </div>
      </section>

      <FinancingBanner variant="compact" />

      <section className="py-16 bg-slate-50 border-t border-slate-200" data-testid="section-masonry-cities">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="h-4 w-4" />
              Masonry Services by City
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Expert Masonry Services Across Lake County, IL</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">RCC Masonry & Concrete provides professional tuckpointing, chimney repair, brick veneer, foundation repair, and stone masonry throughout every Lake County community. Click your city for a dedicated page with local masonry information.</p>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-bold text-slate-900 mb-4 font-heading flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              Lake County Cities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {lakeCountyCities.map((city) => (
                <CityLink
                  key={city}
                  prefix="/masonry-services" city={city}
                  className="group flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all shadow-sm hover:shadow-md"
                  testId={`link-masonry-city-${cityToSlug(city)}`}
                >
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors truncate">{city}</span>
                </CityLink>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-bold text-slate-900 mb-4 font-heading flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              McHenry County Cities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {mcHenryCountyCities.map((city) => (
                <CityLink
                  key={city}
                  prefix="/masonry-services" city={city}
                  className="group flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all shadow-sm hover:shadow-md"
                  testId={`link-masonry-city-${cityToSlug(city)}`}
                >
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors truncate">{city}</span>
                </CityLink>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-3 font-heading">Don't See Your City?</h3>
            <p className="text-slate-600 mb-6">We serve all of Lake County and McHenry County, Illinois. Call us to discuss masonry services for your specific location.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284" data-testid="btn-masonry-cities-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Explore Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
                <li><Link href="/stone-masonry" className="text-slate-600 hover:text-primary transition-colors">Custom Stone Masonry Installation</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation & Repair</Link></li>
                <li><Link href="/masonry-cleaning" className="text-slate-600 hover:text-primary transition-colors">Masonry Cleaning & Waterproofing</Link></li>
                <li><Link href="/commercial-masonry-contractor" className="text-slate-600 hover:text-primary transition-colors">Commercial Masonry Contractor</Link></li>
                <li><Link href="/commercial-retaining-walls" className="text-slate-600 hover:text-primary transition-colors">Commercial Retaining Walls</Link></li>
                <li><Link href="/assisted-living-masonry-contractor" className="text-slate-600 hover:text-primary transition-colors">Assisted Living Masonry</Link></li>
                <li><Link href="/apartment-building-masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Apartment Building Masonry</Link></li>
                <li><Link href="/brick-building-repair" className="text-slate-600 hover:text-primary transition-colors">Brick Building Repair</Link></li>
                <li><Link href="/tuckpointing-contractor" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing Contractor</Link></li>
                <li><Link href="/foundation-repair-contractor" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair Contractor</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/lakemoor" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Lakemoor, IL</Link></li>
                <li><Link href="/service-area/woodstock" className="text-slate-600 hover:text-primary transition-colors">Masonry Services in Woodstock, IL</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Get Started</h3>
              <ul className="space-y-2">
                <li><a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary transition-colors">Get a Free Estimate</a></li>
                <li><Link href="/" className="text-slate-600 hover:text-primary transition-colors">RCC Masonry & Concrete Home</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Concrete Services</Link></li>
                <li><Link href="/blog/signs-brick-building-needs-tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Signs Your Brick Building Needs Tuckpointing</Link></li>
                <li><Link href="/blog" className="text-slate-600 hover:text-primary transition-colors">Read Our Blog</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ProudlyServingSection serviceName="Masonry Services" />
      <LearnCallout slugs={["brick-doctor", "tuckpointing-quiz", "freeze-thaw"]} />
      <Footer />
    </div>
  );
}
