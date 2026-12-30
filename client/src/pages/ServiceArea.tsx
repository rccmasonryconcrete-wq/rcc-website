import { Phone, MapPin, ChevronRight, Star } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { mcHenryCountyCities, lakeCountyCities, northShoreCities, cityToSlug } from "./CityPage";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import CityLink from "@/components/CityLink";

export default function ServiceArea() {
  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Service Area | McHenry, Lake County & North Shore, IL"
        description="Masonry & concrete service area covering 85+ cities in McHenry County, Lake County & Chicago's North Shore, IL. Offices in Lakemoor & Northfield. Find expert masonry & concrete services in your city. Call (224) 441-5284 for a free estimate."
        canonical="/service-area"
      />

      <section className="relative py-20 md:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Crect x='0' y='0' width='30' height='30'/%3E%3Crect x='30' y='30' width='30' height='30'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 uppercase tracking-wide">
            <MapPin className="h-4 w-4" /> McHenry, Lake County & the North Shore, Illinois
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 font-heading leading-tight" data-testid="text-page-title">
            Our Service Area
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed" data-testid="text-page-description">
            RCC Masonry & Concrete proudly serves every community across McHenry County, Lake County, and Chicago's North Shore from our Lakemoor and Northfield offices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-8 h-16 shadow-[0_0_40px_-10px_rgba(158,27,34,0.7)]" asChild>
              <a href="tel:224-441-5284" data-testid="button-call-hero">
                <Phone className="mr-3 h-6 w-6" />
                Call for Free Estimate
              </a>
            </Button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3">
            <div className="flex">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
            </div>
            <p className="text-white font-medium">5-Star Rated Across Northern Illinois</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading" data-testid="text-cities-heading">
              Cities We Serve
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Click any city to see the masonry and concrete services we provide in your area.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 border-b-2 border-primary pb-3 font-heading flex items-center gap-2" data-testid="text-mchenry-heading">
                <MapPin className="w-6 h-6 text-primary" /> McHenry County
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {mcHenryCountyCities.map(city => (
                  <CityLink key={city} prefix="/service-area" city={city}>
                    <span className="block text-sm py-2.5 px-3 rounded-lg text-slate-700 hover:bg-primary hover:text-white transition-colors cursor-pointer font-medium" data-testid={`link-city-${cityToSlug(city)}`}>
                      {city}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 border-b-2 border-primary pb-3 font-heading flex items-center gap-2" data-testid="text-lake-heading">
                <MapPin className="w-6 h-6 text-primary" /> Lake County
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {lakeCountyCities.map(city => (
                  <CityLink key={city} prefix="/service-area" city={city}>
                    <span className="block text-sm py-2.5 px-3 rounded-lg text-slate-700 hover:bg-primary hover:text-white transition-colors cursor-pointer font-medium" data-testid={`link-city-${cityToSlug(city)}`}>
                      {city}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 mb-6 border-b-2 border-primary pb-3 font-heading flex items-center gap-2" data-testid="text-northshore-heading">
                <MapPin className="w-6 h-6 text-primary" /> North Shore & North Suburbs
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {northShoreCities.map(city => (
                  <CityLink key={city} prefix="/service-area" city={city}>
                    <span className="block text-sm py-2.5 px-3 rounded-lg text-slate-700 hover:bg-primary hover:text-white transition-colors cursor-pointer font-medium" data-testid={`link-city-${cityToSlug(city)}`}>
                      {city}
                    </span>
                  </CityLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6 font-heading" data-testid="text-cta-heading">
            Need Masonry or Concrete Work?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Get a free, no-obligation estimate for any masonry or concrete project in McHenry County, Lake County, or the North Shore. Call us today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-lg px-8 h-16 shadow-xl" asChild>
              <a href="tel:224-441-5284" data-testid="button-call-cta">
                <Phone className="mr-3 h-6 w-6" />
                (224) 441-5284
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
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">Professional Concrete Services</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Services</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete Patios & Driveways</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/lakemoor" className="text-slate-600 hover:text-primary transition-colors">Masonry & Concrete Contractor in Lakemoor</Link></li>
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Concrete Services in Crystal Lake, IL</Link></li>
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
