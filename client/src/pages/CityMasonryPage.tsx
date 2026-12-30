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

const masonryServices = [
  {
    title: "Tuckpointing",
    link: "/tuckpointing",
    desc: "Mortar joints in {city} homes deteriorate from Illinois freeze-thaw cycles. Our tuckpointing restores structural integrity and waterproofs your brick walls for decades.",
    short: "Mortar joint restoration & waterproofing",
  },
  {
    title: "Lintel Repair",
    link: "/lintel-repair",
    desc: "Corroded steel lintels above windows and doors cause dangerous cracking in {city} homes. We replace rusted lintels and rebuild surrounding masonry to prevent collapse.",
    short: "Steel beam replacement above openings",
  },
  {
    title: "Chimney Repair",
    link: "/chimney-repair",
    desc: "From cracked crowns to leaning stacks, {city} chimneys take a beating from harsh winters. We handle full rebuilds, cap installation, flue repair, and flashing.",
    short: "Rebuilds, caps & leak prevention",
  },
  {
    title: "Foundation Repair",
    link: "/foundation-repair",
    desc: "Basement cracks, bowing walls, and water seepage threaten {city} homes. We offer epoxy injection, wall reinforcement, underpinning, and waterproofing solutions.",
    short: "Crack repair, stabilization & waterproofing",
  },
  {
    title: "Stone Masonry",
    link: "/stone-masonry",
    desc: "Whether it's a limestone facade, natural stone retaining wall, or decorative accent, we deliver precision stone craftsmanship to {city} properties.",
    short: "Custom stone installation & repair",
  },
  {
    title: "Brick Veneer",
    link: "/brick-veneer",
    desc: "Upgrade your {city} home's exterior with brick veneer installation or repair cracked, spalling brick to restore curb appeal and structural protection.",
    short: "Exterior brick facing & wall repair",
  },
  {
    title: "Stair Repair",
    link: "/stair-repair",
    desc: "Crumbling concrete or brick steps are a liability. We rebuild and resurface stairs for {city} homes to eliminate tripping hazards permanently.",
    short: "Masonry & concrete stair rebuilds",
  },
  {
    title: "Masonry Cleaning & Waterproofing",
    link: "/masonry-cleaning",
    desc: "Protect your {city} investment with professional power washing, efflorescence removal, sealant application, and protective coatings that extend your masonry's life.",
    short: "Cleaning, sealing & moisture protection",
  },
  {
    title: "Masonry Repair",
    link: "/masonry-repair",
    desc: "Expert restoration of brick, stone, and block structures in {city}. We match original materials and mortar for seamless, long-lasting structural repairs.",
    short: "Brick, stone & block restoration",
  },
  {
    title: "Masonry Fireplaces",
    link: "/masonry-fireplaces",
    desc: "Custom indoor and outdoor masonry fireplaces designed and built for {city} homeowners. Wood-burning, gas-ready, and decorative fire pits with lasting craftsmanship.",
    short: "Indoor & outdoor fireplace construction",
  },
  {
    title: "New Construction Masonry",
    link: "/new-construction",
    desc: "Ground-up masonry for new homes and commercial builds in {city}. Brick walls, block foundations, stone facades, and full structural envelopes.",
    short: "New build brick, block & stone",
  },
  {
    title: "Masonry Renovations",
    link: "/masonry-renovations",
    desc: "Transform your {city} property with masonry facade updates, brick-to-stone conversions, structural upgrades, and complete exterior makeovers.",
    short: "Facade updates & exterior makeovers",
  },
  {
    title: "Limestone Installation",
    link: "/limestone-installation",
    desc: "Custom limestone sills, caps, copings, steps, columns, and facade accents for {city} homes and commercial buildings. Precision-cut and expertly set.",
    short: "Sills, caps, copings & accents",
  },
  {
    title: "Caulking & Expansion Joints",
    link: "/caulking-expansion-joints",
    desc: "Professional caulking, sealant replacement, and expansion joint repair for {city} masonry buildings. Stop water infiltration and prevent structural damage.",
    short: "Sealant replacement & joint repair",
  },
  {
    title: "Skim Coating",
    link: "/skim-coating",
    desc: "Cement skim coating for {city} block walls, basement surfaces, and spalled masonry. Restore a smooth, weather-resistant finish to deteriorated surfaces.",
    short: "Block wall finishing & surface restoration",
  },
  {
    title: "Window & Door Leak Repair",
    link: "/window-door-leak-repair",
    desc: "Stop water leaks around windows and doors in {city} masonry buildings. Flashing repair, weep hole installation, and sealant replacement by licensed pros.",
    short: "Flashing repair & leak prevention",
  },
  {
    title: "Masonry Design",
    link: "/masonry-design",
    desc: "Expert masonry design consultation for {city} homeowners. Material selection, pattern layouts, color schemes, and architectural coordination for your project.",
    short: "Design consultation & material selection",
  },
  {
    title: "Retaining Walls",
    link: "/retaining-walls",
    desc: "Structural retaining walls for {city} properties using block, stone, poured concrete, or boulder. Proper drainage systems included for long-term stability.",
    short: "Block, stone & concrete retaining walls",
  },
];

export default function CityMasonryPage() {
  const params = useParams<{ city: string }>();
  const city = slugToCity(params.city || "");
  const county = getCounty(city);
  const data = getCityData(city);
  const priority = getPriorityCityContent(city);

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO
        title={`Masonry Contractor in ${city}, IL`}
        description={`Expert masonry contractor serving ${city}, IL. Tuckpointing, chimney repair, brick veneer, foundation repair & stone masonry. Free estimates — (224) 441-5284.`}
        canonical={`/masonry-services/${params.city}`}
        serviceSchema={{ name: `Masonry Contractor in ${city}, IL`, description: `Expert masonry services for ${city}, Illinois including tuckpointing, chimney repair, foundation repair, brick veneer, stone masonry, and masonry restoration.`, url: `/masonry-services/${params.city}` }}
        reviews={reviews.filter(r => r.service === "Tuckpointing" || r.service === "Chimney Repair" || r.service === "Foundation Repair" || r.service === "Brick Veneer" || r.service === "Stone Masonry" || r.service === "Masonry Cleaning" || r.service === "Stair Repair" || r.service === "Lintel Repair")}
        localBusiness={{ cityName: city, countyName: county }}
        faqItems={[
          { question: `How much does tuckpointing cost in ${city}, IL?`, answer: `Tuckpointing in ${city} typically costs $8–$15 per square foot depending on the condition of existing mortar, wall height, and access requirements. Most residential projects range from $2,000–$8,000. Call (224) 441-5284 for a free on-site estimate at your ${city} property.` },
          { question: `What masonry services does RCC provide in ${city}?`, answer: `RCC Masonry & Concrete${isNorthShoreCity(city) ? ` serves ${city} from our Northfield office at 2450 Waukegan Rd — just minutes away — and` : ""} provides tuckpointing, chimney repair, brick veneer, foundation repair, stone masonry, lintel replacement, stair repair, masonry cleaning, fireplace construction, new construction masonry, renovations, limestone installation, caulking & joints, skim coating, window leak repair, masonry design, and retaining walls in ${city}, IL.` },
          { question: `How do I know if my ${city} home needs tuckpointing?`, answer: `Run your finger along the mortar joints between bricks. If mortar crumbles to the touch, is recessed more than ¼ inch, or is missing in spots, your home needs tuckpointing. In ${city}'s freeze-thaw climate, deteriorated mortar allows water entry that causes rapid, escalating damage.` },
          { question: `Does RCC do chimney repair in ${city}, IL?`, answer: `Yes, RCC provides full chimney repair services in ${city} including crown repair, tuckpointing, flashing replacement, cap installation, and complete chimney rebuilds. Chimneys are the most exposed masonry on your home and require regular maintenance in Northern Illinois.` },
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
            Masonry Contractor in {city}, IL
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Licensed masonry contractor serving {city}, {county}{isNorthShoreCity(city) ? " — just minutes from our Northfield office at 2450 Waukegan Rd" : ""}. Expert tuckpointing, chimney repair & rebuild, brick veneer, foundation stabilization, stone masonry, lintel replacement, fireplace construction, and masonry renovations.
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
              Masonry in {city}, IL — What Makes It Different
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
            Why {city} Chooses RCC for Masonry
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <HardHat className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Expert Craftsmanship</h3>
              <p className="text-slate-600 text-sm">Our team specializes in matching original materials, mortar colors, and brick patterns for seamless {city} home repairs.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Local to {county}</h3>
              <p className="text-slate-600 text-sm">{isNorthShoreCity(city) ? `Minutes from our Northfield office at 2450 Waukegan Rd — we understand the soil conditions, building codes, and weather challenges in ${city}.` : `Based in Lakemoor — we understand the soil conditions, building codes, and weather challenges in ${city}.`}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading" data-testid="text-services-heading">
              Masonry Services in {city}, IL
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Complete masonry solutions for {city} residential and commercial properties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {masonryServices.map((service, i) => (
              <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-shadow" data-testid={`card-masonry-service-${i}`}>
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
              Real reviews from satisfied masonry customers in {city}.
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
            {priority ? priority.cta.headline : `Ready for Your ${city} Masonry Project?`}
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto" data-testid="text-city-cta-body">
            {priority ? priority.cta.body : `Get a free, no-obligation estimate for any masonry work at your ${city} property. We'll inspect the issue and provide an honest assessment.`}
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
                <CityLink key={nearbyCity} prefix="/masonry-services" city={nearbyCity}>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-primary/40 hover:shadow-md transition-all cursor-pointer text-center" data-testid={`link-nearby-${cityToSlug(nearbyCity)}`}>
                    <MapPin className="w-4 h-4 text-primary mx-auto mb-2" />
                    <span className="font-bold text-slate-900 text-sm">{nearbyCity}, IL</span>
                    <span className="block text-xs text-slate-500 mt-1">Masonry Services</span>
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
            Masonry Services Across {county}
          </h2>
          <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
            We provide expert masonry services to every community in McHenry County, Lake County, and Chicago's North Shore.
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 border-b pb-3 font-heading">McHenry County</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {mcHenryCountyCities.map(c => (
                  <CityLink key={c} prefix="/masonry-services" city={c}>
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
                  <CityLink key={c} prefix="/masonry-services" city={c}>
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
                  <CityLink key={c} prefix="/masonry-services" city={c}>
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
