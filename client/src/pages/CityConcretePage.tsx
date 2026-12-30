import { AGGREGATE_RATING } from "@shared/reviews";
import NearbyWork from "@/components/NearbyWork";
import { Phone, CheckCircle2, MapPin, ArrowRight, ChevronRight, Star, HardHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { reviews } from "@/data/reviewData";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { mcHenryCountyCities, lakeCountyCities, northShoreCities, cityToSlug, slugToCity, getCounty, isNorthShoreCity, getCityData, getNearbyCities, getPriorityCityContent } from "./CityPage";
import CityLink from "@/components/CityLink";

const concreteServices = [
  {
    title: "Concrete Driveways",
    link: "/driveways-patios",
    desc: "Heavy-duty concrete driveways engineered for {city}'s harsh freeze-thaw cycles. Broom, stamped, and exposed aggregate finishes with superior sub-base preparation.",
    short: "Durable driveways built for Illinois winters",
  },
  {
    title: "Concrete Patios",
    link: "/driveways-patios",
    desc: "Custom outdoor living spaces designed for {city} homeowners. From simple pads to complex multi-level patio designs with decorative finishes.",
    short: "Custom patio design & installation",
  },
  {
    title: "Stamped Concrete",
    link: "/stamped-concrete",
    desc: "Beautiful decorative textures and colors mimicking natural stone, brick, or wood for {city} properties. High-end aesthetics with concrete durability.",
    short: "Decorative stamped patterns & colors",
  },
  {
    title: "Concrete Sidewalks",
    link: "/concrete-sidewalks",
    desc: "Durable, trip-free walkways and city sidewalks for {city} homes and businesses. Proper grading and ADA compliance on every project.",
    short: "ADA-compliant walkways & paths",
  },
  {
    title: "Garage Floors & Slabs",
    link: "/garage-floors",
    desc: "Reinforced garage slabs, foundation slabs, and shed pads for {city} properties. Fiber + mesh reinforcement with high-strength mixes for crack resistance.",
    short: "Reinforced slabs & garage floors",
  },
  {
    title: "Concrete Steps",
    link: "/concrete-steps",
    desc: "Custom-poured stairs and entryways for {city} homes. Safe, slip-resistant treads built with precise rise and run measurements.",
    short: "Safe, code-compliant concrete stairs",
  },
  {
    title: "Pool Decks",
    link: "/pool-decks",
    desc: "Slip-resistant, cool-deck concrete pool surrounds for {city} backyards. Built for safety, durability, and aesthetic appeal around your pool.",
    short: "Slip-resistant pool surrounds",
  },
  {
    title: "Concrete Repair",
    link: "/concrete-repair",
    desc: "Professional resurfacing, crack filling, leveling, and patching for {city} properties. Restore structural integrity at a fraction of replacement cost.",
    short: "Resurfacing, leveling & crack repair",
  },
  {
    title: "Commercial Concrete",
    link: "/commercial-concrete",
    desc: "Commercial-grade flatwork, parking lots, loading docks, ADA-compliant sidewalks, and industrial slabs for {city} businesses built to handle heavy traffic.",
    short: "Parking lots, docks & industrial slabs",
  },
  {
    title: "Retaining Walls",
    link: "/retaining-walls",
    desc: "Structural retaining walls for {city} properties using poured concrete, block, stone, or boulder. Proper drainage systems and engineering for long-term stability.",
    short: "Block, stone & poured concrete walls",
  },
  {
    title: "Concrete Curbs & Gutters",
    link: "/commercial-sidewalks-curbs",
    desc: "Code-compliant concrete curbs, gutters, and aprons for {city} residential and commercial properties. Proper drainage grading and durable construction.",
    short: "Curbs, gutters & drainage grading",
  },
  {
    title: "Sinking Driveway & Slab Repair",
    link: "/sinking-concrete-driveway-repair",
    desc: "Sunken, uneven, or settling concrete driveways and slabs repaired for {city} properties. Foam lifting, mudjacking, and full replacement options.",
    short: "Foam lifting & slab leveling",
  },
  {
    title: "Uneven Sidewalk Repair",
    link: "/uneven-sidewalk-repair",
    desc: "Tripping hazard from lifted or uneven sidewalks at your {city} property? Expert leveling, panel replacement, and root barriers to restore safe walkways.",
    short: "Leveling, panel replacement & root barriers",
  },
  {
    title: "Foundation Wall Crack Repair",
    link: "/foundation-wall-crack-repair",
    desc: "Basement wall cracks in your {city} home? Epoxy injection, carbon fiber reinforcement, and wall stabilization to stop leaks and restore structural integrity.",
    short: "Epoxy injection & crack sealing",
  },
  {
    title: "Outdoor Fireplaces & Fire Pits",
    link: "/masonry-fireplaces",
    desc: "Custom concrete and masonry outdoor fireplaces, fire pits, and hearths for {city} backyards. Durable construction built to withstand Northern Illinois winters.",
    short: "Concrete fire pits & outdoor hearths",
  },
  {
    title: "New Construction Concrete",
    link: "/new-construction",
    desc: "New construction concrete services for {city} builders and homeowners. Foundations, footings, flatwork, and structural slabs for residential and commercial projects.",
    short: "Foundations, footings & structural slabs",
  },
  {
    title: "Concrete Renovations",
    link: "/masonry-renovations",
    desc: "Complete concrete and masonry renovation services for {city} properties. Facade updates, structural upgrades, and exterior makeovers to modernize your property.",
    short: "Exterior upgrades & facade updates",
  },
  {
    title: "Caulking & Expansion Joints",
    link: "/caulking-expansion-joints",
    desc: "Professional caulking and expansion joint repair for {city} concrete structures. Stop water infiltration and prevent costly freeze-thaw damage to slabs and walls.",
    short: "Sealant replacement & joint repair",
  },
  {
    title: "Skim Coating & Resurfacing",
    link: "/skim-coating",
    desc: "Cement skim coating for {city} concrete block walls, basement surfaces, and spalled concrete. Restore a smooth, weather-resistant finish at a fraction of replacement cost.",
    short: "Block wall finishing & surface restoration",
  },
  {
    title: "Limestone Steps & Accents",
    link: "/limestone-installation",
    desc: "Custom limestone steps, sills, caps, and accents for {city} homes. Pair beautiful limestone elements with your concrete work for a premium, lasting finish.",
    short: "Steps, sills, caps & architectural accents",
  },
  {
    title: "Window & Door Leak Repair",
    link: "/window-door-leak-repair",
    desc: "Stop water leaks around windows and doors in {city} concrete and masonry buildings. Flashing repair, weep hole installation, and sealant replacement by licensed pros.",
    short: "Flashing repair & leak prevention",
  },
  {
    title: "Concrete & Masonry Design",
    link: "/masonry-design",
    desc: "Expert concrete and masonry design consultation for {city} homeowners. Material selection, pattern layouts, color schemes, and project planning for driveways, patios, and hardscapes.",
    short: "Design consultation & material selection",
  },
];

export default function CityConcretePage() {
  const params = useParams<{ city: string }>();
  const city = slugToCity(params.city || "");
  const county = getCounty(city);
  const data = getCityData(city);
  const priority = getPriorityCityContent(city);

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO
        title={`Concrete Contractor in ${city}, IL`}
        description={`Licensed concrete contractor serving ${city}, IL. Driveways, patios, stamped concrete, sidewalks, garage floors & commercial slabs. Free estimates — (224) 441-5284.`}
        canonical={`/concrete-services/${params.city}`}
        serviceSchema={{ name: `Concrete Contractor in ${city}, IL`, description: `Professional concrete services for ${city}, Illinois including driveways, patios, stamped concrete, sidewalks, garage floors, pool decks, and commercial flatwork.`, url: `/concrete-services/${params.city}` }}
        reviews={reviews.filter(r => r.service.toLowerCase().includes("concrete") || r.service.toLowerCase().includes("driveway") || r.service.toLowerCase().includes("stamped") || r.service.toLowerCase().includes("garage") || r.service.toLowerCase().includes("pool") || r.service.toLowerCase().includes("sidewalk") || r.service.toLowerCase().includes("step"))}
        localBusiness={{ cityName: city, countyName: county }}
        faqItems={[
          { question: `How much does a concrete driveway cost in ${city}, IL?`, answer: `Concrete driveway installation in ${city} typically costs $8–$15 per square foot for standard broom finish, including demolition, grading, and sub-base preparation. Stamped or decorative finishes add $4–$8 per square foot. A typical two-car driveway runs $5,000–$10,000. Call (224) 441-5284 for a free estimate.` },
          { question: `What concrete services does RCC provide in ${city}?`, answer: `RCC Masonry & Concrete${isNorthShoreCity(city) ? ` serves ${city} from our Northfield office at 2450 Waukegan Rd — just minutes away — and` : ""} provides driveways, patios, stamped concrete, sidewalks, garage floors, pool decks, concrete steps, concrete repair, retaining walls, curbs & gutters, sinking slab repair, uneven sidewalk repair, foundation crack repair, outdoor fireplaces, new construction concrete, renovations, caulking & joints, skim coating, limestone accents, and commercial flatwork in ${city}, IL.` },
          { question: `How long does concrete last in ${city}'s climate?`, answer: `Properly installed concrete with air-entrained mix and adequate sub-base lasts 25–30 years in ${city}'s freeze-thaw climate. RCC uses 4,000+ PSI concrete with fiber or mesh reinforcement and a minimum 4-inch compacted gravel sub-base to maximize longevity.` },
          { question: `When is the best time to pour concrete in ${city}, IL?`, answer: `The best time for concrete work in ${city} is May through October when temperatures consistently stay above 50°F. Fall pours (September–October) are ideal because moderate temps allow excellent curing conditions with less extreme heat.` },
        ]}
      />

      <section className="relative py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Crect x='0' y='0' width='30' height='30'/%3E%3Crect x='30' y='30' width='30' height='30'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 uppercase tracking-wide">
            <MapPin className="h-4 w-4" /> {county}, Illinois
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 font-heading leading-tight" data-testid="text-page-title">
            Concrete Contractor in {city}, IL
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Licensed concrete contractor serving {city}, {county}{isNorthShoreCity(city) ? " — just minutes from our Northfield office at 2450 Waukegan Rd" : ""}. Expert driveways, patios, stamped concrete, sidewalks, garage floors, pool decks, retaining walls, steps, and commercial flatwork — engineered to last through Northern Illinois winters.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-8 h-16 shadow-[0_0_40px_-10px_rgba(158,27,34,0.7)]" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-hero-quote">
                Request a Free Quote
                <ArrowRight className="ml-3 h-6 w-6" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-16" asChild>
              <a href="tel:224-441-5284" data-testid="btn-hero-call">
                <Phone className="mr-3 h-6 w-6" />
                Call for Free Estimate
              </a>
            </Button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3">
            <div className="flex">
              {[1,2,3,4,5].map(i => <Star key={i} className={i <= Math.floor(AGGREGATE_RATING.ratingValue) ? "w-5 h-5 fill-yellow-400 text-yellow-400" : "w-5 h-5 text-yellow-400"} />)}
            </div>
            <p className="text-white font-medium">Rated {AGGREGATE_RATING.ratingValue.toFixed(1)} out of 5 on Google</p>
          </div>
        </div>
      </section>

      {priority ? (
        <section className="py-16 bg-slate-100 border-b" data-testid="section-city-intro">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 font-heading text-center" data-testid="text-city-intro-heading">
              Concrete in {city}, IL — What Makes It Different
            </h2>
            <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
              {priority.intro.map((paragraph, i) => (
                <p key={i} data-testid={`text-city-intro-paragraph-${i}`}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>
      ) : data.facts.length > 0 && (
        <section className="py-16 bg-slate-100 border-b">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 font-heading text-center" data-testid="text-city-facts">
              About {city}, IL
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {data.facts.map((fact, i) => (
                <div key={i} className="flex gap-4 items-start bg-white p-6 rounded-lg border border-slate-200">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-slate-700 leading-relaxed">{fact}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-slate-50 border-b">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 font-heading text-center">
            Why {city} Chooses RCC for Concrete
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <HardHat className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Freeze-Thaw Engineering</h3>
              <p className="text-slate-600 text-sm">Air-entrained, high-PSI concrete mixes and proper sub-base engineering designed specifically for {city}'s climate.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Local to {county}</h3>
              <p className="text-slate-600 text-sm">{isNorthShoreCity(city) ? `Minutes from our Northfield office at 2450 Waukegan Rd — we know the soil conditions, codes, and weather challenges in ${city}.` : `Based in Lakemoor — we know the soil conditions, codes, and weather challenges in ${city}.`}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading" data-testid="text-services-heading">
              Concrete Services in {city}, IL
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Complete concrete solutions for {city} residential and commercial properties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {concreteServices.map((service, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-shadow" data-testid={`card-concrete-service-${i}`}>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                  <Link href={service.link}>
                    <span className="text-primary hover:text-primary/80 font-bold text-sm flex items-center gap-1 cursor-pointer shrink-0">
                      Details <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {service.desc.replace(/\{city\}/g, city)}
                </p>
                <div className="flex items-center gap-2 text-sm text-primary font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  {service.short}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NearbyWork city={city} county={county} />

      {data.testimonials.length > 0 && (
        <section className="py-20 bg-white border-t">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">
              What {city} Homeowners Say
            </h2>
            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
              Real reviews from satisfied concrete customers in {city}.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {data.testimonials.map((testimonial, i) => (
                <div key={i} className="p-8 bg-slate-50 rounded-2xl border border-slate-200 hover:border-primary/30 transition-colors" data-testid={`card-testimonial-${i}`}>
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map(j => <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                  </div>
                  <p className="text-slate-700 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                  <div className="border-t pt-4">
                    <p className="font-bold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-primary font-medium">{testimonial.service}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-primary text-white" data-testid="section-city-cta">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6 font-heading" data-testid="text-city-cta-headline">
            {priority ? priority.cta.headline : `Ready for Your ${city} Concrete Project?`}
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto" data-testid="text-city-cta-body">
            {priority ? priority.cta.body : `Get a free, no-obligation estimate for any concrete work at your ${city} property. We'll inspect the site and provide a thorough assessment with a transparent, fixed-scope proposal.`}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-lg px-8 h-16 shadow-xl" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-cta-quote">
                Request a Free Quote
                <ArrowRight className="ml-3 h-6 w-6" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 font-bold text-lg px-8 h-16" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-3 h-6 w-6" />
                {priority?.cta.buttonLabel ?? "(224) 441-5284"}
              </a>
            </Button>
          </div>
        </div>
      </section>

      {getNearbyCities(city).length > 0 && (
        <section className="py-16 bg-white border-b">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-8 font-heading text-center" data-testid="text-nearby-cities">
              Nearby Cities We Serve
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {getNearbyCities(city).map(nearbyCity => (
                <CityLink key={nearbyCity} prefix="/concrete-services" city={nearbyCity}>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-primary/40 hover:shadow-md transition-all cursor-pointer text-center" data-testid={`link-nearby-${cityToSlug(nearbyCity)}`}>
                    <MapPin className="w-4 h-4 text-primary mx-auto mb-2" />
                    <span className="font-bold text-slate-900 text-sm">{nearbyCity}, IL</span>
                    <span className="block text-xs text-slate-500 mt-1">Concrete Services</span>
                  </div>
                </CityLink>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <h2 className="text-3xl font-black text-slate-900 mb-4 font-heading text-center">
            Concrete Services Across {county}
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            We provide professional concrete services to every community in McHenry County, Lake County, and Chicago's North Shore.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 border-b pb-3 font-heading">McHenry County</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {mcHenryCountyCities.map(c => (
                  <CityLink key={c} prefix="/concrete-services" city={c}>
                    <span className={`block text-sm py-2 px-3 rounded-lg transition-colors cursor-pointer ${c === city ? "bg-primary text-white font-bold" : "text-slate-700 hover:bg-primary/10 hover:text-primary"}`} data-testid={`link-city-${cityToSlug(c)}`}>
                      {c}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 border-b pb-3 font-heading">Lake County</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {lakeCountyCities.map(c => (
                  <CityLink key={c} prefix="/concrete-services" city={c}>
                    <span className={`block text-sm py-2 px-3 rounded-lg transition-colors cursor-pointer ${c === city ? "bg-primary text-white font-bold" : "text-slate-700 hover:bg-primary/10 hover:text-primary"}`} data-testid={`link-city-${cityToSlug(c)}`}>
                      {c}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 border-b pb-3 font-heading">North Shore</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {northShoreCities.map(c => (
                  <CityLink key={c} prefix="/concrete-services" city={c}>
                    <span className={`block text-sm py-2 px-3 rounded-lg transition-colors cursor-pointer ${c === city ? "bg-primary text-white font-bold" : "text-slate-700 hover:bg-primary/10 hover:text-primary"}`} data-testid={`link-city-${cityToSlug(c)}`}>
                      {c}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
