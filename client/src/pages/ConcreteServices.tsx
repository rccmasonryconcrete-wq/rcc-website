import { Phone, ArrowRight, ShieldCheck, HardHat, CheckCircle2, Construction, ShieldAlert, ChevronDown, Ruler, Layers, Droplets, Timer, Thermometer, FlaskConical, MapPin } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import BuildStandardSection from "@/components/BuildStandardSection";
import TrustBar from "@/components/TrustBar";
import FinancingBanner from "@/components/FinancingBanner";
import { getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { concreteServicesFaqItems as faqItems } from "@/data/faqData";
import { concreteServicesPageItems } from "@/data/serviceData";
import { lakeCountyCities, mcHenryCountyCities, cityToSlug } from "./CityPage";
import CityLink from "@/components/CityLink";
import LearnCallout from "@/components/learn/LearnCallout";

export default function ConcreteServices() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const concreteServices = concreteServicesPageItems;

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Concrete Contractor in McHenry, IL"
        description="Concrete contractor in McHenry & Lake County, IL. Driveways, patios, stamped concrete, sidewalks & commercial slabs. Call (224) 441-5284 for a free estimate."
        canonical="/concrete-services"
        faqItems={faqItems}
        serviceSchema={{ name: "Concrete Contractor Services", description: "Licensed concrete contractor offering driveways, patios, stamped concrete, foundations, and commercial slabs in McHenry and Lake County, Illinois.", url: "/concrete-services" }}
        reviews={getReviewsByService("Concrete Services")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            loading="eager"
            fetchPriority="high"
            src="/images/concrete_hero-1024.webp"
            srcSet="/images/concrete_hero-640.webp 640w, /images/concrete_hero-1024.webp 1024w, /images/concrete_hero-1600.webp 1600w"
            sizes="(max-width: 640px) 640px, (max-width: 1024px) 1024px, 1600px"
            width={1600}
            height={939}
            alt="Professional concrete driveway and walkway installation in Lakemoor IL"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide uppercase shadow-lg">
              <HardHat className="h-4 w-4" />
              Professional Concrete Solutions
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg" data-testid="text-page-title">
              Concrete <span>Services</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From residential driveways to commercial parking lots, RCC Masonry & Concrete delivers expert flatwork and structural concrete built to last through Northern Illinois winters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#concrete-services" data-testid="btn-hero-explore">
                  Explore Our Services
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <TrustBar variant="light" />

      <section className="py-20 bg-slate-50 border-b">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 text-center" data-testid="text-about-heading">
            The Science Behind Concrete That Lasts
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Most concrete failures in Northern Illinois come down to one thing: the mix wasn't designed for the environment. McHenry and Lake County endure over <strong className="text-slate-900">80 freeze-thaw cycles per year</strong>, combined with heavy road salt exposure and expansive clay soils that shift with moisture. Generic concrete poured without the right air entrainment, PSI rating, or reinforcement will crack, spall, and heave within a few seasons.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                At RCC Masonry & Concrete, we approach every pour as an engineering problem. We analyze your site's soil conditions, drainage patterns, and load requirements before selecting the right mix design, reinforcement strategy, and finishing technique. This is why our concrete outlasts the competition by years.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h3 className="font-bold text-slate-900 text-xl mb-6">Why Illinois Is Harder on Concrete</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <Thermometer className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div><strong className="text-slate-900">80+ freeze-thaw cycles/year</strong> — water expands 9% when it freezes inside unsealed pores</div>
                </li>
                <li className="flex gap-3 items-start">
                  <Droplets className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div><strong className="text-slate-900">Road salt exposure</strong> — chloride ions accelerate surface scaling and rebar corrosion</div>
                </li>
                <li className="flex gap-3 items-start">
                  <Layers className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div><strong className="text-slate-900">Expansive clay soils</strong> — soil heaving puts enormous upward pressure on slabs without proper base prep</div>
                </li>
                <li className="flex gap-3 items-start">
                  <Timer className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <div><strong className="text-slate-900">Short pour windows</strong> — concrete must be placed, finished, and cured within tight temperature ranges</div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">From Ground Up: How We Build Every Slab</h2>
            <p className="text-xl text-slate-600">
              A step-by-step look at the process that makes RCC concrete outlast the competition.
            </p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2"></div>
            {[
              { step: "01", title: "Site Evaluation & Soil Analysis", desc: "We evaluate your site's grade, drainage flow, soil type, and existing utilities. For problem soils (common in McHenry County's glacial clay), we specify deeper excavation and thicker aggregate bases to prevent heaving.", side: "left", icon: Ruler },
              { step: "02", title: "Excavation & Sub-Base Preparation", desc: "We excavate 4-8 inches below finished grade and install compacted CA-6 crushed stone in lifts using a plate compactor. This engineered drainage layer is the most critical step — it prevents frost heave and settlement that causes cracking.", side: "right", icon: Construction },
              { step: "03", title: "Reinforcement & Form Work", desc: "#4 Grade 60 steel rebar is set on chairs in the lower third of the slab — where tensile stress concentrates — and tied at every intersection. We position expansion joints at all fixed structures. Forms are set to proper pitch for drainage.", side: "left", icon: ShieldAlert },
              { step: "04", title: "Mix Design & Pour", desc: "We specify air-entrained concrete (5-7% air content) in 3500-5000 PSI mixes depending on application. Air entrainment creates microscopic bubbles that absorb freeze-thaw pressure. The concrete arrives in metered trucks and is placed within 90 minutes of batching.", side: "right", icon: FlaskConical },
              { step: "05", title: "Finishing & Control Joints", desc: "After screeding and bull-floating, we cut control joints at intervals no greater than 2-3x the slab thickness to control where cracks form. Broom, stamped, or exposed aggregate finishes are applied before final set. Edges are tooled for clean, professional lines.", side: "left", icon: CheckCircle2 },
              { step: "06", title: "Curing & Protection", desc: "We apply liquid curing compound or wet-cure with blankets to ensure the concrete reaches full strength over 28 days. In cold weather, we use insulated blankets; in heat, we schedule early-morning pours. Sealer is recommended after 30 days.", side: "right", icon: ShieldCheck }
            ].map((item, i) => (
              <div key={i} className={`relative flex items-start gap-8 mb-12 ${item.side === "right" ? "md:flex-row-reverse" : ""}`}>
                <div className={`flex-1 ${item.side === "right" ? "md:text-right" : ""}`}>
                  <div className={`bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-shadow ${item.side === "right" ? "md:ml-8" : "md:mr-8"}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-primary font-black text-2xl">{item.step}</span>
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <div className="hidden md:flex w-12 h-12 bg-primary text-white rounded-full items-center justify-center font-black text-sm shrink-0 z-10 shadow-lg">
                  {item.step}
                </div>
                <div className="hidden md:block flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="concrete-services" className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6" data-testid="text-services-heading">
              Our Concrete Services
            </h2>
            <p className="text-xl text-slate-400">
              Click any service below to learn more about how we can help with your project.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {concreteServices.map((service, i) => (
              <Link key={i} href={service.link}>
                <div
                  className="group block h-full bg-slate-800 border border-slate-700 rounded-2xl p-8 hover:bg-primary hover:border-primary transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl"
                  data-testid={`card-service-${i}`}
                >
                  <h3 className="text-xl font-bold text-white mb-4 flex justify-between items-center">
                    {service.title}
                    <ArrowRight className="w-5 h-5 text-primary group-hover:text-white transform group-hover:translate-x-1 transition-transform" />
                  </h3>
                  <p className="text-slate-400 group-hover:text-white/90 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Real Projects, Real Results</h2>
            <p className="text-xl text-slate-600">
              Here's what recent concrete projects look like from start to finish in McHenry and Lake County.
            </p>
          </div>
          <div className="space-y-16">
            {[
              {
                label: "Residential Driveway",
                location: "Crystal Lake, IL",
                challenge: "A 40-year-old driveway with severe frost heave damage and tree root intrusion. The homeowner needed a surface that could handle two SUVs and a boat trailer without cracking.",
                solution: "Full tear-out and removal of 680 sqft of failed concrete. Excavated 8 inches, removed root mass, installed 6 inches of compacted CA-6 aggregate. Poured 4,000 PSI air-entrained concrete at 5 inches thick with #4 Grade 60 rebar on 24-inch centers. Broom finish with tooled edges and sealed control joints.",
                result: "Completed in 3 days from demo to finish. The driveway now handles daily trailer loading without stress. Proper pitch eliminated the standing water problem the old driveway had near the garage."
              },
              {
                label: "Stamped Patio & Fire Pit Pad",
                location: "Woodstock, IL",
                challenge: "Backyard was a muddy slope after spring rains. The homeowner wanted a 450 sqft entertainment patio with a separate pad for a fire pit, connected by a walkway, all with a natural stone appearance.",
                solution: "Regraded the slope for positive drainage away from the foundation. Installed 6 inches of compacted base on the fill area. Poured 4-inch slab with fiber mesh and wire reinforcement. Applied Ashlar Slate stamp pattern with Desert Brown color hardener and Charcoal release agent. Sealed with high-gloss acrylic sealer.",
                result: "Transformed an unusable backyard into a three-season outdoor living space. The stamped finish eliminated the need for natural stone at less than half the cost, and the fire pit pad was positioned with proper clearance from the house."
              },
              {
                label: "Commercial Parking Lot Section",
                location: "McHenry, IL",
                challenge: "A 2,400 sqft section of a retail parking lot had sunk 3 inches due to poor original compaction. Potholes were forming and the surface was breaking apart under delivery truck traffic.",
                solution: "Saw-cut and removed the failed section. Discovered the original pour had no sub-base — just concrete on clay. Excavated 12 inches, installed geotextile fabric, then 8 inches of compacted CA-6. Poured 6 inches of 4,500 PSI concrete with #4 Grade 60 rebar grid on 18-inch centers. Finished with light broom for slip resistance.",
                result: "The new section is flush with the existing lot and handles daily delivery truck traffic. We installed isolation joints at the boundary to prevent differential movement from cracking the new slab."
              }
            ].map((project, i) => (
              <div key={i} className="grid md:grid-cols-3 gap-8 p-8 bg-slate-50 rounded-2xl border border-slate-200" data-testid={`project-snapshot-${i}`}>
                <div className="md:col-span-1">
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold text-sm rounded-full mb-3">{project.label}</div>
                  <p className="text-slate-500 text-sm">{project.location}</p>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Challenge</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{project.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Our Approach</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{project.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-primary mb-1">Result</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{project.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BuildStandardSection variant="concrete-services" />

      <ProudlyServingSection serviceName="Concrete Services" />

      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4 drop-shadow-md" data-testid="text-cta-heading">
            Get a Free Concrete Estimate
          </h2>
          <p className="text-lg text-slate-400 mb-3 max-w-2xl mx-auto">
            We'll evaluate your site, discuss your options, and provide a detailed written quote — no pressure, no obligation.
          </p>
          <p className="text-primary font-bold text-xl mb-10">Most estimates scheduled within 48 hours.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call">
                <Phone className="mr-3 h-6 w-6" />
                (224) 441-5284
              </a>
            </Button>
            <div className="text-slate-400 text-lg font-medium">
              RCC Masonry & Concrete &bull; Lakemoor, IL
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Cost Expectations</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">General pricing ranges for concrete projects in McHenry and Lake County.</p>
          <div className="space-y-4">
            {[
              { service: "Concrete Driveways", range: "$8 - $15/sqft", note: "Standard reinforced pour with broom finish and control joints" },
              { service: "Concrete Patios", range: "$10 - $18/sqft", note: "Standard to decorative finishes depending on design complexity" },
              { service: "Stamped Concrete", range: "$12 - $20/sqft", note: "Includes color hardener, stamping, release agent, and sealer" },
              { service: "Sidewalks & Walkways", range: "$8 - $14/sqft", note: "Standard 4-inch pour with reinforcement and broom finish" },
              { service: "Garage Floors & Slabs", range: "$5 - $12/sqft", note: "Varies by thickness, reinforcement, and coating options" },
              { service: "Concrete Repair", range: "$300 - $2,000+", note: "Per-project pricing based on scope, from patching to full section replacement" }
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
            <p className="text-lg text-slate-600">Everything you need to know about our concrete services.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about your concrete project.</p>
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

      <section className="py-16 bg-slate-50 border-t border-slate-200" data-testid="section-concrete-cities">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-4">
              <MapPin className="h-4 w-4" />
              Concrete Services by City
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Professional Concrete Services Across Lake County, IL</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">RCC Masonry & Concrete delivers expert driveway installation, patio construction, stamped concrete, garage floors, and commercial flatwork in every Lake County community. Click your city for a dedicated concrete services page.</p>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-bold text-slate-900 mb-4 font-heading flex items-center gap-2">
              <Construction className="h-5 w-5 text-primary" />
              Lake County Cities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {lakeCountyCities.map((city) => (
                <CityLink
                  key={city}
                  prefix="/concrete-services" city={city}
                  className="group flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all shadow-sm hover:shadow-md"
                  testId={`link-concrete-city-${cityToSlug(city)}`}
                >
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors truncate">{city}</span>
                </CityLink>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-bold text-slate-900 mb-4 font-heading flex items-center gap-2">
              <Construction className="h-5 w-5 text-primary" />
              McHenry County Cities
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {mcHenryCountyCities.map((city) => (
                <CityLink
                  key={city}
                  prefix="/concrete-services" city={city}
                  className="group flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all shadow-sm hover:shadow-md"
                  testId={`link-concrete-city-${cityToSlug(city)}`}
                >
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="text-sm font-medium text-slate-700 group-hover:text-primary transition-colors truncate">{city}</span>
                </CityLink>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-3 font-heading">Don't See Your City?</h3>
            <p className="text-slate-600 mb-6">We serve all of Lake County and McHenry County, Illinois. Call us to discuss concrete services for your specific location.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284" data-testid="btn-concrete-cities-call">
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
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete Patios & Driveways</Link></li>
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveway & Patio Installation</Link></li>
                <li><Link href="/pool-decks" className="text-slate-600 hover:text-primary transition-colors">Concrete Pool Deck Installation</Link></li>
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Concrete Repair</Link></li>
                <li><Link href="/garage-floors" className="text-slate-600 hover:text-primary transition-colors">Garage Floor & Slab Pouring</Link></li>
                <li><Link href="/commercial-concrete-contractor" className="text-slate-600 hover:text-primary transition-colors">Commercial Concrete Contractor</Link></li>
                <li><Link href="/parking-lot-concrete" className="text-slate-600 hover:text-primary transition-colors">Parking Lot Concrete</Link></li>
                <li><Link href="/warehouse-concrete-floors" className="text-slate-600 hover:text-primary transition-colors">Warehouse Concrete Floors</Link></li>
                <li><Link href="/loading-dock-concrete" className="text-slate-600 hover:text-primary transition-colors">Loading Dock Concrete Repair</Link></li>
                <li><Link href="/industrial-concrete-slabs" className="text-slate-600 hover:text-primary transition-colors">Industrial Concrete Slabs</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/lakemoor" className="text-slate-600 hover:text-primary transition-colors">Concrete Contractor in Lakemoor, IL</Link></li>
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Concrete Services in Crystal Lake</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Get Started</h3>
              <ul className="space-y-2">
                <li><a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary transition-colors">Get a Free Estimate</a></li>
                <li><Link href="/" className="text-slate-600 hover:text-primary transition-colors">RCC Masonry & Concrete Home</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">Masonry Services</Link></li>
                <li><Link href="/blog/commercial-concrete-vs-residential-concrete" className="text-slate-600 hover:text-primary transition-colors">Commercial vs Residential Concrete</Link></li>
                <li><Link href="/blog/cost-of-commercial-concrete-parking-lots" className="text-slate-600 hover:text-primary transition-colors">Cost of Commercial Parking Lots</Link></li>
                <li><Link href="/blog" className="text-slate-600 hover:text-primary transition-colors">Read Our Blog</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <LearnCallout slugs={["driveway-anatomy", "concrete-curing-timeline", "cost-estimator"]} />
      <Footer />
    </div>
  );
}
