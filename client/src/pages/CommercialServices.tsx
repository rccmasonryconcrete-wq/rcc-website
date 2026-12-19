import { Phone, Building2, ChevronDown, ArrowRight, CheckCircle2, Shield, Hammer, Truck, HardHat, Menu, X } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";
import TrustBar from "@/components/TrustBar";
import FinancingBanner from "@/components/FinancingBanner";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { commercialServicesFaqItems as faqItems } from "@/data/faqData";

const commercialConcreteServices = [
  {
    title: "Commercial Concrete Contractor",
    link: "/commercial-concrete-contractor",
    desc: "Full-service commercial concrete contractor for parking lots, sidewalks, loading docks, slabs, and ADA-compliant flatwork.",
    icon: <HardHat className="h-7 w-7 text-primary" />,
  },
  {
    title: "Parking Lot Concrete",
    link: "/parking-lot-concrete",
    desc: "New concrete parking lots, replacement, and repair. Engineered for heavy traffic with proper reinforcement, drainage, and ADA compliance.",
    icon: <Truck className="h-7 w-7 text-primary" />,
  },
  {
    title: "Warehouse Concrete Floors",
    link: "/warehouse-concrete-floors",
    desc: "High-strength warehouse floor slabs designed for heavy equipment, forklifts, and pallet racking. Flat, durable, and built to spec.",
    icon: <Building2 className="h-7 w-7 text-primary" />,
  },
  {
    title: "Loading Dock Concrete",
    link: "/loading-dock-concrete",
    desc: "Loading dock pads, approach ramps, and aprons built to handle daily truck traffic. Heavy-duty reinforcement and proper drainage.",
    icon: <Truck className="h-7 w-7 text-primary" />,
  },
  {
    title: "Industrial Concrete Slabs",
    link: "/industrial-concrete-slabs",
    desc: "Industrial-grade concrete slabs for equipment pads, manufacturing floors, and heavy-load applications. Engineered thickness and reinforcement.",
    icon: <Hammer className="h-7 w-7 text-primary" />,
  },
  {
    title: "Commercial Sidewalks & Curbs",
    link: "/commercial-sidewalks-curbs",
    desc: "ADA-compliant commercial sidewalks, curb and gutter installation, trip hazard repair, and decorative walkways for commercial properties.",
    icon: <Shield className="h-7 w-7 text-primary" />,
  },
  {
    title: "Bollard Installation & Repair",
    link: "/commercial-bollard-installation",
    desc: "Flat-rate steel-and-concrete safety bollards for storefronts, parking lots, loading docks, drive-thrus, and fuel stations. New installs plus repair of bent or damaged posts.",
    icon: <Shield className="h-7 w-7 text-primary" />,
  },
  {
    title: "Commercial Retaining Walls",
    link: "/commercial-retaining-walls",
    desc: "Engineered commercial retaining walls for grade changes, erosion control, and property management. Block, poured concrete, and stone options.",
    icon: <Building2 className="h-7 w-7 text-primary" />,
  },
  {
    title: "Commercial Concrete Overview",
    link: "/commercial-concrete",
    desc: "Complete overview of our commercial concrete capabilities including flatwork, structural pours, and specialty applications.",
    icon: <CheckCircle2 className="h-7 w-7 text-primary" />,
  },
];

const commercialMasonryServices = [
  {
    title: "Commercial Masonry Contractor",
    link: "/commercial-masonry-contractor",
    desc: "Licensed commercial masonry contractor for tuckpointing, brick restoration, chimney repair, and structural masonry work on commercial buildings.",
    icon: <HardHat className="h-7 w-7 text-primary" />,
  },
  {
    title: "Commercial Building Restoration",
    link: "/commercial-building-restoration",
    desc: "Full-facade masonry restoration including tuckpointing, brick replacement, lintel repair, parapet rebuilds, and historic preservation.",
    icon: <Building2 className="h-7 w-7 text-primary" />,
  },
  {
    title: "Brick Building Repair",
    link: "/brick-building-repair",
    desc: "Expert brick repair and restoration for commercial brick buildings. Tuckpointing, brick replacement, crack repair, and structural stabilization.",
    icon: <Hammer className="h-7 w-7 text-primary" />,
  },
  {
    title: "Tuckpointing Contractor",
    link: "/tuckpointing-contractor",
    desc: "Professional tuckpointing services for commercial properties. Mortar joint restoration, color matching, and waterproofing for brick buildings.",
    icon: <Shield className="h-7 w-7 text-primary" />,
  },
  {
    title: "Apartment Building Masonry",
    link: "/apartment-building-masonry-repair",
    desc: "Specialized masonry repair for apartment complexes and multi-family buildings. Facade restoration, balcony repair, and common area masonry.",
    icon: <Building2 className="h-7 w-7 text-primary" />,
  },
  {
    title: "Assisted Living Masonry",
    link: "/assisted-living-masonry-contractor",
    desc: "Masonry services for assisted living and healthcare facilities. Safety-focused repairs with minimal disruption to residents and operations.",
    icon: <Shield className="h-7 w-7 text-primary" />,
  },
  {
    title: "Commercial Foundation Repair",
    link: "/commercial-foundation-repair",
    desc: "Structural foundation repair for commercial buildings. Crack injection, carbon fiber reinforcement, wall stabilization, and waterproofing systems.",
    icon: <Hammer className="h-7 w-7 text-primary" />,
  },
  {
    title: "Foundation Repair Contractor",
    link: "/foundation-repair-contractor",
    desc: "Experienced foundation repair contractor for commercial and residential properties. Free assessments with honest recommendations.",
    icon: <CheckCircle2 className="h-7 w-7 text-primary" />,
  },
];

export default function CommercialServices() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Commercial Services | McHenry & Lake County, IL"
        description="Commercial masonry & concrete contractor in McHenry & Lake County, IL. Parking lots, building restoration, tuckpointing & foundation repair. Call (224) 441-5284."
        canonical="/commercial-services"
        faqItems={faqItems}
        serviceSchema={{ name: "Commercial Masonry & Concrete Services", description: "Comprehensive commercial masonry and concrete services including parking lot construction, building restoration, tuckpointing, foundation repair, loading docks, warehouse floors, sidewalks, and retaining walls in McHenry and Lake County, Illinois.", url: "/commercial-services" }}
        reviews={getReviewsByService("Commercial Concrete")}
      />


      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/rcc_large_driveway_pour.webp" alt="Commercial masonry and concrete work on brick building in Waukegan IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent z-10"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide uppercase">
            <Building2 className="h-4 w-4" /> Commercial Division
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-6" data-testid="text-hero-heading">
            Commercial Masonry & <span>Concrete Services</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium">
            Full-service commercial masonry and concrete contractor serving McHenry & Lake County, IL. Parking lots, building restoration, foundation repair, warehouse floors, loading docks, and more — built to code and on schedule.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-lg" asChild>
              <a href="tel:224-441-5284" data-testid="btn-hero-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
            </Button>
            <Button className="bg-white/10 border-2 border-white/30 hover:bg-white/20 text-white font-bold text-lg px-8 h-14" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-hero-estimate">Get Free Estimate</a>
            </Button>
          </div>
        </div>
      </section>

      <TrustBar variant="dark" />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Commercial Concrete</p>
            <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-4">Commercial Concrete Services</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              From parking lots and warehouse floors to loading docks and ADA-compliant sidewalks — our commercial concrete team handles projects of every scale with precision engineering and code-compliant execution.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commercialConcreteServices.map((service, i) => (
              <Link
                key={i}
                href={service.link}
                className="group bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300"
                data-testid={`card-concrete-${i}`}
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 font-heading group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{service.desc}</p>
                <span className="inline-flex items-center gap-1 text-primary font-bold text-sm group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center mb-16">
            <p className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Commercial Masonry</p>
            <h2 className="text-3xl md:text-4xl font-black font-heading text-slate-900 mb-4">Commercial Masonry Services</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Expert masonry services for commercial buildings — from full-facade building restoration and tuckpointing to foundation repair and specialty masonry for assisted living and apartment complexes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commercialMasonryServices.map((service, i) => (
              <Link
                key={i}
                href={service.link}
                className="group bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-300"
                data-testid={`card-masonry-${i}`}
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 font-heading group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{service.desc}</p>
                <span className="inline-flex items-center gap-1 text-primary font-bold text-sm group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl font-black font-heading text-slate-900 text-center mb-12">Property Types We Serve</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "Office Buildings", "Retail Centers", "Strip Malls", "Warehouses",
              "Industrial Facilities", "Restaurants", "Medical Facilities", "Churches & Schools",
              "Municipal Buildings", "Apartment Complexes", "Assisted Living", "HOA Properties",
              "Shopping Centers", "Banks & Financial", "Auto Dealerships", "Storage Facilities"
            ].map((type, i) => (
              <div key={i} className="flex items-center gap-3 bg-slate-50 p-4 rounded-lg border border-slate-200">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span className="font-semibold text-slate-800 text-sm">{type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900 text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl font-black font-heading text-center mb-12">Why Choose RCC for Commercial Work</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "15+ Years of Hands-On Field Experience", desc: "Over 15 years of commercial masonry and concrete experience across McHenry and Lake County. We know commercial building codes inside and out." },
              { title: "Fully Licensed & Insured", desc: "Full commercial general liability, workers' compensation, and all required licensing. COI available on request." },
              { title: "Minimal Disruption", desc: "We work around your business hours, phase projects to maintain access, and keep clean, organized worksites." },
              { title: "Permitting & Compliance", desc: "We handle all permits, ADA compliance, stormwater management, and building department coordination." },
              { title: "Financing Available", desc: "Flexible financing options for larger commercial projects. Let us help you fit the investment into your budget." },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/10">
                <h3 className="text-lg font-bold text-white mb-2 font-heading">{item.title}</h3>
                <p className="text-slate-300 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinancingBanner variant="compact" />

      {faqItems.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2 className="text-3xl font-black text-slate-900 font-heading text-center mb-10">Commercial Services FAQ</h2>
            <div className="space-y-4">
              {faqItems.map((faq, i) => (
                <div key={i} className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <button className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-100 transition-colors" onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} data-testid={`btn-faq-toggle-${i}`}>
                    <span className="font-bold text-slate-900 pr-4">{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {expandedFaq === i && (
                    <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black font-heading text-slate-900 text-center mb-8">Service Areas</h2>
          <p className="text-slate-600 text-center mb-8 max-w-3xl mx-auto">
            We provide commercial masonry and concrete services throughout McHenry County, Lake County, and surrounding areas in Northern Illinois.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Crystal Lake", "McHenry", "Woodstock", "Cary", "Lakemoor",
              "Grayslake", "Fox Lake", "Wauconda", "Algonquin", "Lake in the Hills",
              "Huntley", "Johnsburg", "Island Lake", "Round Lake", "Mundelein"
            ].map((city, i) => (
              <Link key={i} href={`/service-area/${city.toLowerCase().replace(/\s+/g, '-')}`} className="bg-white px-4 py-2 rounded-full border border-slate-200 text-slate-700 font-medium text-sm hover:border-primary hover:text-primary transition-colors shadow-sm">
                {city}, IL
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl font-black font-heading mb-4">Ready to Start Your Commercial Project?</h2>
          <p className="text-white/80 mb-8 text-lg">Free estimates and transparent pricing on all commercial masonry and concrete work. Licensed, bonded, and insured.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-primary hover:bg-slate-100 font-bold px-8 h-12 text-lg" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
            </Button>
            <Button className="bg-white/10 border border-white/30 hover:bg-white/20 text-white font-bold px-8 h-12 text-lg" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer">Get a Free Estimate</a>
            </Button>
          </div>
        </div>
      </section>
      <ProudlyServingSection serviceName="Commercial Masonry & Concrete" />
      <Footer />
    </div>
  );
}
