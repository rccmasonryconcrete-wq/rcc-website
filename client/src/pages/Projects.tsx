import { Phone, MapPin, Clock, Mail, Star, Menu, X, Filter, ChevronRight } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { projects } from "./ProjectPage";

const allTags = [...new Set(projects.flatMap((p) => p.tags))].sort();
const categories = [
  { label: "All Projects", filter: "all" },
  ...allTags.map((tag) => ({ label: tag, filter: tag })),
];

export default function Projects() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered = activeFilter === "all"
    ? projects
    : projects.filter((p) => p.tags.some((t) => t === activeFilter));

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Masonry Projects in McHenry, IL"
        description="Masonry & concrete project portfolio in McHenry & Lake County, IL. Driveways, tuckpointing, chimneys & more. Call (224) 441-5284 to start your project."
        canonical="/projects"
      />


      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/70 to-slate-800/50 z-10"></div>
          <img loading="eager" fetchPriority="high" 
            src="/images/rcc_projects_header.jpeg"
            alt="RCC Masonry crew working on a commercial concrete pour in Lake County IL"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20 max-w-7xl">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide uppercase">
              Our Work
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 drop-shadow-lg font-heading" data-testid="text-projects-title">
              Our Projects
            </h1>
            <p className="text-lg md:text-xl text-slate-200 max-w-3xl font-medium drop-shadow leading-relaxed">
              Explore our extensive portfolio of residential and commercial masonry and concrete projects completed across McHenry and Lake County, Illinois. From intricate tuckpointing restoration and chimney rebuilds to stamped concrete patios, driveways, and large-scale commercial flatwork—each project demonstrates our attention to detail, use of premium materials, precise execution, and unwavering commitment to exceeding customer expectations. Whether working on historic homes or modern construction, we bring the same level of professionalism and craftsmanship to every job. Filter by service type to see projects matching your needs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="flex items-center gap-2 mb-6">
            <Filter className="w-5 h-5 text-slate-400" />
            <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Filter by Service</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.filter}
                onClick={() => setActiveFilter(cat.filter)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  activeFilter === cat.filter
                    ? "bg-primary text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
                data-testid={`filter-${cat.filter.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {cat.label}
                {cat.filter !== "all" && (
                  <span className="ml-1.5 text-xs opacity-75">
                    ({projects.filter((p) => p.tags.includes(cat.filter)).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="text-sm text-slate-500 mb-6">
            Showing {filtered.length} project{filtered.length !== 1 ? "s" : ""}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`}>
                <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group border border-slate-100 h-full" data-testid={`card-project-${project.slug}`}>
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img loading="lazy" decoding="async" 
                      src={project.images[0]} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary transition-colors mb-2">{project.title}</h3>
                    <div className="flex items-center gap-1 text-sm text-slate-500 mb-3">
                      <MapPin className="w-3.5 h-3.5" />
                      {project.location}
                    </div>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-3">{project.overview.slice(0, 120)}...</p>
                    <span className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      View Project <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 font-heading">Ready to Start Your Project?</h2>
          <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
            Get a free estimate for your masonry or concrete project. We serve all of McHenry and Lake County with quality craftsmanship and transparent pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
            <Link href="/contact-us">
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" data-testid="btn-cta-contact">
                Contact Us
              </Button>
            </Link>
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
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete Patios & Driveways</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveway Installation</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Masonry & Concrete Contractor in Crystal Lake</Link></li>
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors">Concrete Services in Grayslake, IL</Link></li>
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