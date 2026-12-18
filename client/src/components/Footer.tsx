import { Phone, Mail, MapPin, ChevronRight, ShieldCheck, Briefcase, Users, Award } from "lucide-react";
import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import logoImage from "@assets/rcc-logo_1772650162043.webp";

const masonryLinks = [
  { title: "Tuckpointing Repair", href: "/tuckpointing" },
  { title: "Chimney Repair", href: "/chimney-repair" },
  { title: "Brick Veneer & Restoration", href: "/brick-veneer" },
  { title: "Stone Masonry", href: "/stone-masonry" },
  { title: "Masonry Repair", href: "/masonry-repair" },
  { title: "Historic Masonry Restoration", href: "/historic-masonry-restoration" },
  { title: "Lintel Repair", href: "/lintel-repair" },
  { title: "Stair Repair", href: "/stair-repair" },
  { title: "Masonry Cleaning", href: "/masonry-cleaning" },
  { title: "Masonry Fireplaces", href: "/masonry-fireplaces" },
  { title: "New Construction", href: "/new-construction" },
  { title: "Masonry Renovations", href: "/masonry-renovations" },
  { title: "Caulking & Expansion Joints", href: "/caulking-expansion-joints" },
  { title: "Skim Coating", href: "/skim-coating" },
  { title: "Limestone Installation", href: "/limestone-installation" },
  { title: "Window & Door Leak Repair", href: "/window-door-leak-repair" },
  { title: "Masonry Design", href: "/masonry-design" },
  { title: "Retaining Walls", href: "/retaining-walls" },
];

const concreteLinks = [
  { title: "Driveways & Patios", href: "/driveways-patios" },
  { title: "Stamped Concrete", href: "/stamped-concrete" },
  { title: "Foundation Repair", href: "/foundation-repair" },
  { title: "Foundation Underpinning", href: "/underpinning" },
  { title: "Garage Floors & Slabs", href: "/garage-floors" },
  { title: "Pool Decks", href: "/pool-decks" },
  { title: "Concrete Repair", href: "/concrete-repair" },
  { title: "Concrete Steps", href: "/concrete-steps" },
  { title: "Commercial Concrete", href: "/commercial-concrete" },
  { title: "Commercial Foundation Repair", href: "/commercial-foundation-repair" },
  { title: "Bollard Installation & Repair", href: "/commercial-bollard-installation" },
];

const problemLinks = [
  { title: "Cracked Brick Repair", href: "/cracked-brick-repair" },
  { title: "Leaning Chimney Repair", href: "/leaning-chimney-repair" },
  { title: "Spalling Brick Repair", href: "/spalling-brick-repair" },
  { title: "Sinking Driveway Repair", href: "/sinking-concrete-driveway-repair" },
  { title: "Uneven Sidewalk Repair", href: "/uneven-sidewalk-repair" },
  { title: "Foundation Wall Cracks", href: "/foundation-wall-crack-repair" },
];

const serviceAreaLinks = [
  { title: "Tuckpointing — McHenry County", href: "/tuckpointing-mchenry-county-il" },
  { title: "Chimney Repair — Lake County", href: "/chimney-repair-lake-county-il" },
  { title: "Concrete Driveways — Lakemoor", href: "/concrete-driveway-lakemoor-il" },
  { title: "Stamped Concrete — McHenry", href: "/stamped-concrete-mchenry-il" },
  { title: "Retaining Walls — Northern Illinois", href: "/retaining-walls-northern-illinois" },
];

const quickLinks = [
  { title: "All Masonry Services", href: "/masonry-services" },
  { title: "All Concrete Services", href: "/concrete-services" },
  { title: "Commercial Services", href: "/commercial-services" },
  { title: "For General Contractors", href: "/subcontractors.html", static: true },
  { title: "Service Area Map", href: "/service-area" },
  { title: "Project Portfolio", href: "/projects" },
  { title: "Customer Reviews", href: "/testimonials" },
  { title: "Learning Center (tools)", href: "/learn" },
  { title: "Blog & Guides", href: "/blog" },
  { title: "About Us", href: "/about" },
  { title: "Contact & Free Estimate", href: QUOTE_FORM_URL, external: true },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-10 border-b border-slate-800 pb-16">
          <div className="lg:col-span-2">
            <Link href="/">
              <img
                loading="lazy"
                decoding="async"
                src={logoImage}
                alt="RCC Masonry & Concrete logo - licensed masonry and concrete contractor in Lakemoor, Illinois"
                className="h-16 mb-6 rounded-lg shadow-md cursor-pointer"
                width="64"
                height="64"
                data-testid="link-footer-logo"
              />
            </Link>
            <p className="text-lg mb-6 max-w-md">
              Northern Illinois' trusted contractor for masonry and concrete services since 2020. Specializing in tuckpointing, chimney repair, brick restoration, stamped concrete, driveways, patios, foundations, and commercial flatwork. Licensed, bonded & insured.
            </p>
            <div className="flex gap-4 mb-4">
              <ShieldCheck className="w-8 h-8 text-primary" />
              <div>
                <div className="text-white font-bold">Licensed, Bonded & Insured</div>
                <div className="text-sm">15+ years protecting Northern IL properties</div>
              </div>
            </div>
            <a href="mailto:rccmanagement@outlook.com" className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors mt-4" data-testid="link-footer-email">
              <Mail className="w-4 h-4" />
              <span>rccmanagement@outlook.com</span>
            </a>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-heading">Masonry Services</h4>
            <ul className="space-y-2.5">
              {masonryLinks.map((s, i) => (
                <li key={i}>
                  <Link href={s.href}>
                    <span className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-sm">
                      <ChevronRight className="w-3 h-3 shrink-0" /> {s.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-heading">Concrete Services</h4>
            <ul className="space-y-2.5">
              {concreteLinks.map((s, i) => (
                <li key={i}>
                  <Link href={s.href}>
                    <span className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-sm">
                      <ChevronRight className="w-3 h-3 shrink-0" /> {s.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-heading">Service Areas</h4>
            <ul className="space-y-2.5 mb-8">
              {serviceAreaLinks.map((s, i) => (
                <li key={i}>
                  <Link href={s.href}>
                    <span className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-sm" data-testid={`link-footer-service-area-${i}`}>
                      <ChevronRight className="w-3 h-3 shrink-0" /> {s.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-white font-bold text-lg mb-6 font-heading">Common Problems We Fix</h4>
            <ul className="space-y-2.5">
              {problemLinks.map((s, i) => (
                <li key={i}>
                  <Link href={s.href}>
                    <span className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-sm" data-testid={`link-footer-problem-${i}`}>
                      <ChevronRight className="w-3 h-3 shrink-0" /> {s.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 font-heading">Quick Links</h4>
            <ul className="space-y-2.5 mb-8">
              {quickLinks.map((s, i) => (
                <li key={i}>
                  {"external" in s || "static" in s ? (
                    <a href={s.href} {...("external" in s ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      <span className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-sm">
                        <ChevronRight className="w-3 h-3 shrink-0" /> {s.title}
                      </span>
                    </a>
                  ) : (
                    <Link href={s.href}>
                      <span className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-sm">
                        <ChevronRight className="w-3 h-3 shrink-0" /> {s.title}
                      </span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <h4 className="text-white font-bold text-lg mb-4 font-heading">Contact Us</h4>
            <a href="tel:224-441-5284" className="flex items-center gap-3 text-white text-lg font-bold hover:text-primary transition-colors mb-3" data-testid="link-footer-phone">
              <div className="bg-primary/20 p-2 rounded-full"><Phone className="w-4 h-4 text-primary" /></div>
              (224) 441-5284
            </a>
            <div className="flex items-start gap-3 mt-3">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div className="text-sm">
                <strong className="text-white block mb-0.5">Lakemoor, IL</strong>
                McHenry & Lake County
              </div>
            </div>
            <div className="flex items-start gap-3 mt-3">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div className="text-sm">
                <strong className="text-white block mb-0.5">2450 Waukegan Rd, Northfield, IL 60093</strong>
                Chicago North Shore
              </div>
            </div>
          </div>
        </div>

        <div className="border-b border-slate-800 pb-10 pt-6">
          <h4 className="text-white font-bold text-lg mb-6 font-heading text-center">Cities We Serve</h4>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h5 className="text-primary font-bold text-sm uppercase tracking-wider mb-3">McHenry County</h5>
              <div className="flex flex-wrap gap-x-1 gap-y-1">
                {["Crystal Lake", "McHenry", "Woodstock", "Algonquin", "Huntley", "Lakemoor", "Cary"].map((city, i) => (
                  <span key={city}>
                    <Link href={`/service-area/${city.toLowerCase().replace(/\s+/g, "-")}`}>
                      <span className="text-slate-400 hover:text-primary transition-colors text-sm cursor-pointer" data-testid={`link-footer-city-${city.toLowerCase().replace(/\s+/g, "-")}`}>{city}</span>
                    </Link>
                    {i < 6 && <span className="text-slate-600 text-sm"> · </span>}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h5 className="text-primary font-bold text-sm uppercase tracking-wider mb-3">Lake County</h5>
              <div className="flex flex-wrap gap-x-1 gap-y-1">
                {["Gurnee", "Libertyville", "Mundelein", "Wauconda", "Grayslake", "Buffalo Grove", "Lake Zurich", "Barrington"].map((city, i) => (
                  <span key={city}>
                    <Link href={`/service-area/${city.toLowerCase().replace(/\s+/g, "-")}`}>
                      <span className="text-slate-400 hover:text-primary transition-colors text-sm cursor-pointer" data-testid={`link-footer-city-${city.toLowerCase().replace(/\s+/g, "-")}`}>{city}</span>
                    </Link>
                    {i < 7 && <span className="text-slate-600 text-sm"> · </span>}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h5 className="text-primary font-bold text-sm uppercase tracking-wider mb-3">North Shore</h5>
              <div className="flex flex-wrap gap-x-1 gap-y-1">
                {["Northfield", "Northbrook", "Glenview", "Winnetka", "Wilmette", "Evanston", "Skokie", "Park Ridge"].map((city, i) => (
                  <span key={city}>
                    <Link href={`/service-area/${city.toLowerCase().replace(/\s+/g, "-")}`}>
                      <span className="text-slate-400 hover:text-primary transition-colors text-sm cursor-pointer" data-testid={`link-footer-city-${city.toLowerCase().replace(/\s+/g, "-")}`}>{city}</span>
                    </Link>
                    {i < 7 && <span className="text-slate-600 text-sm"> · </span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <Link href="/service-area">
              <span className="text-primary hover:text-primary/80 text-sm font-semibold cursor-pointer" data-testid="link-footer-all-cities">View All Cities We Serve →</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-b border-slate-800 text-center">
          {[
            { icon: Briefcase, value: "500+", label: "Projects Completed" },
            { icon: Users, value: "350+", label: "Customers Served" },
            { icon: Award, value: "15+", label: "Years of Field Experience" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <stat.icon className="w-5 h-5 text-primary mb-1" />
              <span className="text-white text-xl font-black">{stat.value}</span>
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="text-center pt-8 text-sm flex flex-col md:flex-row justify-between items-center gap-2">
          <p>&copy; {new Date().getFullYear()} RCC Masonry &amp; Concrete. All rights reserved. Licensed & Insured.</p>
          <p>Masonry & concrete contractor serving <Link href="/service-area" className="text-slate-400 hover:text-primary transition-colors underline">McHenry County & Lake County, IL</Link></p>
        </div>
      </div>
    </footer>
  );
}
