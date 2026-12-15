import { Phone, Star, MapPin, ArrowRight, Clock, ShieldCheck, Wrench, HardHat } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { mcHenryCountyCities, lakeCountyCities, northShoreCities, cityToSlug } from "./CityPage";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import TrustBar from "@/components/TrustBar";
import NeedPicker from "@/components/home/NeedPicker";
import LearnTeaser from "@/components/home/LearnTeaser";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { beforeAfterPairs } from "@/data/beforeAfter";
import FinancingBanner from "@/components/FinancingBanner";
import { homeMasonryServices, homeConcreteServices, serviceCatalog } from "@/data/serviceData";
import { reviews, getReviewSchema, AGGREGATE_RATING } from "@/data/reviewData";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";

// Images
import testimonialImage from "@assets/Screenshot_2026-03-05_at_11.06.43_AM_1772730413169.webp";
import CityLink from "@/components/CityLink";

const galleryImages = [
  { src: "/images/rcc_crew_team_photo.webp", alt: "RCC Masonry & Concrete team crew photo on the job site in McHenry County IL" },
  { src: "/images/rcc_real_5351.webp", alt: "RCC crew on boom lift restoring red window trim on historic limestone building" },
  { src: "/images/rcc_real_5345.webp", alt: "RCC technician on extended boom lift performing high-elevation masonry repair" },
  { src: "/images/rcc_real_5370.webp", alt: "Close-up of RCC crew member hand-painting window trim during restoration" },
  { src: "/images/rcc_stone_veneer_install.webp", alt: "RCC crew installing natural stone veneer on a new construction home in progress" },
  { src: "/images/rcc_real_5352.webp", alt: "RCC crew member inspecting and detailing window frame on stone building facade" },
  { src: "/images/rcc_new_driveway_residential.webp", alt: "Broom-finish concrete driveway poured in Wauconda IL" },
  { src: "/images/rcc_real_5342.webp", alt: "RCC crew operating boom lift platform during commercial masonry restoration" },
  { src: "/images/rcc_stamped_patio_firepit.webp", alt: "Stamped concrete walkway in cobblestone pattern near Fox Lake" },
  { src: "/images/rcc_real_5354.webp", alt: "Two RCC technicians on lift restoring window frames on limestone facade" },
  { src: "/images/rcc_concrete_patio_paver.webp", alt: "Concrete pool deck resurfacing with slip-resistant finish in Lake Zurich" },
  { src: "/images/rcc_large_driveway_pour.webp", alt: "Commercial concrete flatwork for Cary IL business" },
  { src: "/images/rcc_real_5343.webp", alt: "RCC crew with Sunbelt Rentals boom lift at large stone block building" },
  { src: "/images/rcc_finished_driveway.webp", alt: "Two-car concrete driveway with control joints in Huntley IL" },
];

function QuoteForm() {
  return (
    <div
      className="bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8 md:p-10 border border-white/20 text-center"
      data-testid="quote-cta-card"
    >
      <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5">
        <Wrench className="h-8 w-8 text-primary" />
      </div>

      <h2 className="text-2xl md:text-3xl font-black text-slate-900 font-heading mb-2">
        Request a Free Quote
      </h2>
      <p className="text-slate-600 mb-6">
        Tell us about your project and we&apos;ll respond within 24 hours — no obligation.
      </p>

      <Button
        asChild
        className="w-full bg-primary hover:bg-primary/90 text-white font-black text-base h-12 shadow-lg"
        data-testid="btn-quote-cta"
      >
        <a
          href={QUOTE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2"
        >
          Request a Quote
          <ArrowRight className="h-4 w-4" />
        </a>
      </Button>

      <p className="text-sm text-slate-500 mt-5">
        Prefer to talk?{" "}
        <a
          href="tel:224-441-5284"
          className="text-primary font-bold hover:text-primary/80"
          data-testid="link-cta-phone"
        >
          (224) 441-5284
        </a>
      </p>

      <p className="text-xs text-slate-400 mt-4">
        <ShieldCheck className="inline h-3 w-3 mr-1" />
        Your info is private — never shared or sold.
      </p>
    </div>
  );
}

export default function Home() {

  const services = homeMasonryServices;
  const concreteServices = homeConcreteServices;


  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="McHenry County Masonry & Concrete Contractor"
        description="Masonry & concrete contractor in McHenry County, IL. Tuckpointing, driveways, chimney & foundation repair. Call (224) 441-5284 for a free quote."
        canonical="/"
        brandSuffix="RCC Masonry"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"],
              "@id": "https://rccmasonryconcrete.com/#business",
              "name": "RCC Masonry & Concrete",
              "alternateName": "Rivera Masonry",
              "url": "https://rccmasonryconcrete.com",
              "logo": "https://rccmasonryconcrete.com/favicon.png",
              "image": "https://rccmasonryconcrete.com/images/rcc_new_driveway_residential.webp",
              "telephone": "+1-224-441-5284",
              "email": "rccmanagement@outlook.com",
              "priceRange": "$$",
              "currenciesAccepted": "USD",
              "paymentAccepted": "Cash, Check, Credit Card",
              "slogan": "Trusted Masonry & Concrete Contractor in Northern Illinois",
              "description": "Licensed masonry and concrete contractor serving McHenry County, Lake County, and Chicago's North Shore, IL. Offices in Lakemoor and Northfield. Tuckpointing, chimney repair, concrete driveways, patios, foundation repair, and commercial flatwork.",
              "address": [
                {
                  "@type": "PostalAddress",
                  "addressLocality": "Lakemoor",
                  "addressRegion": "IL",
                  "postalCode": "60051",
                  "addressCountry": "US"
                },
                {
                  "@type": "PostalAddress",
                  "streetAddress": "2450 Waukegan Rd",
                  "addressLocality": "Northfield",
                  "addressRegion": "IL",
                  "postalCode": "60093",
                  "addressCountry": "US"
                }
              ],
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 42.328919,
                "longitude": -88.197236
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "07:00",
                  "closes": "18:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "08:00",
                  "closes": "16:00"
                }
              ],
              "serviceArea": [
                {
                  "@type": "AdministrativeArea",
                  "name": "McHenry County, IL",
                  "containedInPlace": {
                    "@type": "State",
                    "name": "Illinois",
                    "containedInPlace": { "@type": "Country", "name": "United States" }
                  }
                },
                {
                  "@type": "AdministrativeArea",
                  "name": "Lake County, IL",
                  "containedInPlace": {
                    "@type": "State",
                    "name": "Illinois",
                    "containedInPlace": { "@type": "Country", "name": "United States" }
                  }
                },
                {
                  "@type": "AdministrativeArea",
                  "name": "Cook County, IL (North Shore)",
                  "containedInPlace": {
                    "@type": "State",
                    "name": "Illinois",
                    "containedInPlace": { "@type": "Country", "name": "United States" }
                  }
                }
              ],
              "areaServed": [
                ...mcHenryCountyCities.map(city => ({
                  "@type": "City",
                  "name": city,
                  "containedInPlace": { "@type": "AdministrativeArea", "name": "McHenry County, IL" }
                })),
                ...lakeCountyCities.map(city => ({
                  "@type": "City",
                  "name": city,
                  "containedInPlace": { "@type": "AdministrativeArea", "name": "Lake County, IL" }
                })),
                ...northShoreCities.map(city => ({
                  "@type": "City",
                  "name": city,
                  "containedInPlace": { "@type": "AdministrativeArea", "name": "Cook County, IL" }
                }))
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Masonry & Concrete Services",
                "itemListElement": serviceCatalog.map(s => ({
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": s.name,
                    "url": `https://rccmasonryconcrete.com${s.url}`
                  }
                }))
              },
              "knowsAbout": [
                "Masonry", "Concrete", "Tuckpointing", "Chimney Repair",
                "Foundation Repair", "Stamped Concrete", "Brick Veneer",
                "Retaining Walls", "Commercial Flatwork", "Stone Masonry"
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": AGGREGATE_RATING.ratingValue,
                "reviewCount": AGGREGATE_RATING.reviewCount,
                "bestRating": AGGREGATE_RATING.bestRating,
                "worstRating": AGGREGATE_RATING.worstRating
              },
              "review": reviews.map(getReviewSchema)
            },
            {
              "@type": "WebPage",
              "@id": "https://rccmasonryconcrete.com/#webpage",
              "name": "RCC Masonry & Concrete - Home",
              "url": "https://rccmasonryconcrete.com",
              "description": "Expert masonry contractor and concrete contractor serving Lake County IL and McHenry County IL. Specializing in masonry repair, tuckpointing, concrete driveways, patios, and foundations.",
              "about": { "@id": "https://rccmasonryconcrete.com/#business" },
              "mainEntity": { "@id": "https://rccmasonryconcrete.com/#business" }
            }
          ]
        })}</script>
      </Helmet>


      {/* Hero Section */}
      <section id="home" className="relative min-h-[560px] sm:min-h-[640px] lg:min-h-[85vh] flex items-center overflow-hidden py-16 sm:py-20 lg:py-0">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/75 to-slate-900/55 lg:bg-gradient-to-r lg:from-slate-950/90 lg:via-slate-900/80 lg:to-slate-900/60 z-10"></div>
          <img
            loading="eager"
            fetchPriority="high"
            src="/images/home_hero-1024.webp"
            srcSet="/images/home_hero-640.webp 640w, /images/home_hero-1024.webp 1024w, /images/home_hero-1600.webp 1600w"
            sizes="(max-width: 640px) 640px, (max-width: 1024px) 1024px, 1600px"
            width={1600}
            height={1200}
            alt="Professional residential masonry work in Lakemoor IL"
            className="absolute inset-0 w-full h-full object-cover object-[center_60%] lg:object-center"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-20 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide uppercase">
                <HardHat className="h-4 w-4" /> Leading Masonry Experts in Northern IL
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.1] mb-6 drop-shadow-xl font-heading">
                RCC Masonry & Concrete
              </h1>
              <p className="text-lg md:text-xl text-slate-200 mb-8 font-medium leading-relaxed drop-shadow-md border-l-4 border-primary pl-6">
                Delivering flawless flatwork, foundations, and structural masonry built with precision, integrity, and pride. From residential driveways to commercial projects, our proven crews ensure strength and on-time completion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-8 h-14 shadow-[0_0_40px_-10px_rgba(158,27,34,0.7)]" asChild>
                  <a href="tel:224-441-5284">
                    <Phone className="mr-3 h-5 w-5" />
                    Call (224) 441-5284
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                  <a href="#services">Explore Services</a>
                </Button>
              </div>
              
              <div className="mt-8 flex items-center gap-4">
                <div className="flex">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-white font-medium text-sm">Top-rated on Google by local homeowners</p>
              </div>
            </div>

            <QuoteForm />
          </div>
        </div>
      </section>

      <TrustBar variant="dark" />

      <NeedPicker />

      {/* Services List (SEO Links) */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-heading">Our Expertise</h2>
            <p className="text-xl text-slate-600">Specialized masonry services and concrete solutions — from brick repair and masonry restoration to structural masonry repair.</p>
          </div>

          <h3 className="text-2xl font-black text-slate-900 mb-8 border-b pb-4 font-heading">Masonry & Structural Repair</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {services.map((service, i) => (
              <Link key={i} href={service.link}>
                <div className="group block h-full bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:bg-primary hover:border-primary transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl">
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

          <h3 className="text-2xl font-black text-slate-900 mb-8 border-b pb-4 font-heading">Specialty Construction & Restoration</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Retaining Walls & Foundations</h3>
              <p className="text-slate-600 text-sm">Build or repair structural retaining walls and foundations using concrete, block, or natural stone. Expert masonry installation for lasting stability.</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Brick Wall Construction & Repair</h3>
              <p className="text-slate-600 text-sm">New brick wall construction, brickwork repairs, and brick restoration for residential and commercial masonry structures.</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Masonry Fireplaces & Outdoor Kitchens</h3>
              <p className="text-slate-600 text-sm">Custom indoor and outdoor fireplace design, outdoor kitchen builds, and stone veneer masonry installation.</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-2">Historic Masonry Restoration & New Construction</h3>
              <p className="text-slate-600 text-sm">Expert masonry restoration of aging structures plus full-scale residential and commercial builds with premium materials.</p>
            </div>
          </div>

          <h3 id="concrete" className="text-2xl font-black text-slate-900 mb-8 border-b pb-4 font-heading">Concrete Services</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {concreteServices.map((service, i) => (
              <Link key={i} href={service.link}>
                <div className="group block h-full bg-slate-900 border border-slate-700 rounded-2xl p-6 hover:bg-primary hover:border-primary transition-all duration-300 cursor-pointer shadow-sm hover:shadow-xl">
                  <h3 className="text-xl font-bold text-white mb-3 flex justify-between items-center">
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

      <LearnTeaser />

      {beforeAfterPairs.length > 0 && (
        <section className="py-16 md:py-20 bg-white" data-testid="section-before-after">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 font-heading mb-3 text-center">Before &amp; after</h2>
            <p className="text-lg text-slate-600 text-center mb-10">Drag the slider to see the difference on real RCC jobs.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {beforeAfterPairs.map((pair) => <BeforeAfterSlider key={pair.after} pair={pair} />)}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose RCC */}
      <section className="py-24 bg-slate-50 border-t">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-heading">Why Homeowners & Contractors Choose RCC</h2>
            <p className="text-xl text-slate-600">What makes us the trusted choice for masonry repair, brick restoration, and concrete work in Northern Illinois.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4"><ShieldCheck className="w-6 h-6 text-primary" /></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Licensed, Bonded & Insured</h3>
              <p className="text-slate-600 leading-relaxed">Fully licensed local crews with full liability coverage. Your property is protected on every project.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4"><Wrench className="w-6 h-6 text-primary" /></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Reinforced Concrete Options</h3>
              <p className="text-slate-600 leading-relaxed">We use fiber + mesh reinforcement, high-strength mixes, and premium curing methods tailored to Illinois freeze-thaw cycles.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4"><Star className="w-6 h-6 text-primary" /></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Transparent Pricing</h3>
              <p className="text-slate-600 leading-relaxed">Detailed, written investment estimates with fixed-scope proposals. No hidden fees. No surprise costs. You know exactly what you're getting before we start.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4"><HardHat className="w-6 h-6 text-primary" /></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Strong Prep Work</h3>
              <p className="text-slate-600 leading-relaxed">We don't skip steps. Proper sub-base preparation, grading, and reinforcement mean your concrete lasts decades, not years.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4"><Clock className="w-6 h-6 text-primary" /></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Fast Scheduling & Estimates</h3>
              <p className="text-slate-600 leading-relaxed">We offer fast scheduling with same-week availability for estimates in most cases. Real people answering the phone, no runaround.</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4"><MapPin className="w-6 h-6 text-primary" /></div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Clean Job Sites & Local Crew</h3>
              <p className="text-slate-600 leading-relaxed">Our friendly, experienced local crew keeps your property clean throughout the project. Real project photos and updates along the way.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Self-Moving Gallery */}
      <section className="py-20 bg-slate-950 overflow-hidden border-y-8 border-primary">
        <div className="container mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-white font-heading">Our Crew in Action</h2>
        </div>
        
        {/* Infinite Scroll Container */}
        <div className="relative w-full flex overflow-hidden">
          <div className="animate-marquee flex items-center gap-6 px-3 w-max hover:[animation-play-state:paused]">
            {[...galleryImages, ...galleryImages].map((img, index) => {
              const thumb = img.src.replace(/\.webp$/, "-400w.webp");
              return (
                <img
                  key={index}
                  src={thumb}
                  srcSet={`${thumb} 400w, ${img.src} 1200w`}
                  sizes="(min-width: 768px) 384px, 288px"
                  alt={img.alt}
                  width={384}
                  height={288}
                  className="w-72 h-56 md:w-96 md:h-72 object-cover rounded-xl shadow-2xl border-2 border-slate-800 shrink-0 hover:border-primary transition-colors cursor-pointer"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-6 font-heading">Client Testimonials</h2>
            <p className="text-xl text-slate-600 mb-6">
              Leading 5-star masonry-concrete company on Google. See why homeowners return to RCC when repairing their property.
            </p>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="mb-12 flex justify-center">
            <img loading="lazy" decoding="async" src={testimonialImage} alt="5 star client reviews" className="w-full max-w-5xl rounded-xl shadow-xl border border-slate-200" />
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white font-bold" asChild>
              <a href="https://www.google.com/maps/place/RCC+Masonry+%26+Concrete/@42.328919,-88.1972363,17z/data=!3m1!4b1!4m6!3m5!1s0x880fc7ebbf39b2ff:0x8a734f3f0956b2c6!8m2!3d42.328919!4d-88.1972363!16s%2Fg%2F11vx0zcncc?entry=ttu&g_ep=EgoyMDI2MDMwMi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer">
                Leave Us a Review on Google <ExternalLinkIcon />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Full Service Area Section */}
      <section id="areas" className="py-24 bg-white border-t">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 font-heading">Service Area</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Proudly serving every community in McHenry County, Lake County, and Chicago's North Shore, Illinois. Click any city to see the services we provide in your area.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 border-b-2 border-primary pb-3 font-heading flex items-center gap-2">
                <MapPin className="w-6 h-6 text-primary" /> McHenry County
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {mcHenryCountyCities.map(city => (
                  <CityLink key={city} prefix="/service-area" city={city}>
                    <span className="block text-sm py-2.5 px-3 rounded-lg text-slate-700 hover:bg-primary hover:text-white transition-colors cursor-pointer font-medium">
                      {city}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 border-b-2 border-primary pb-3 font-heading flex items-center gap-2">
                <MapPin className="w-6 h-6 text-primary" /> Lake County
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {lakeCountyCities.map(city => (
                  <CityLink key={city} prefix="/service-area" city={city}>
                    <span className="block text-sm py-2.5 px-3 rounded-lg text-slate-700 hover:bg-primary hover:text-white transition-colors cursor-pointer font-medium">
                      {city}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 border-b-2 border-primary pb-3 font-heading flex items-center gap-2">
                <MapPin className="w-6 h-6 text-primary" /> North Shore
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {northShoreCities.map(city => (
                  <CityLink key={city} prefix="/service-area" city={city}>
                    <span className="block text-sm py-2.5 px-3 rounded-lg text-slate-700 hover:bg-primary hover:text-white transition-colors cursor-pointer font-medium">
                      {city}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinancingBanner variant="full" />

      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Explore Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete Patios & Driveways</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveway Installation</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Structural Foundation Repair</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/lakemoor" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Lakemoor, IL</Link></li>
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Concrete Services in Crystal Lake</Link></li>
                <li><Link href="/service-area/mchenry" className="text-slate-600 hover:text-primary transition-colors">Masonry & Concrete in McHenry, IL</Link></li>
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

function ExternalLinkIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 inline">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  );
}