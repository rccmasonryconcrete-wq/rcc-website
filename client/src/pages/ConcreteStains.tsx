import { useState, useMemo } from "react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Phone, ArrowRight, Search, X, Filter, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import TrustBar from "@/components/TrustBar";
import FinancingBanner from "@/components/FinancingBanner";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import stainBoardImage from "@assets/concrete_stains_full.webp";
import { concreteStainCatalog, concreteStainCategories } from "@/data/concreteStainCatalog";
import type { ConcreteStain } from "@/data/concreteStainCatalog";
import { stainImages } from "@/data/concreteStainImages";

function StainCard({ stain, index }: { stain: ConcreteStain; index: number }) {
  const image = stainImages[stain.code];
  return (
    <div
      className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group"
      data-testid={`card-stain-${index}`}
    >
      <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
        {image ? (
          <img
            loading="lazy"
            src={image}
            alt={`${stain.name} concrete stain finish color sample #${stain.code}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center">
            <span className="text-white/60 text-xs font-bold uppercase tracking-[0.2em]">Sample</span>
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-primary font-bold uppercase tracking-wide">{stain.category}</span>
          <span className="text-xs text-muted-foreground font-mono">#{stain.code}</span>
        </div>
        <h3 className="font-bold text-base text-slate-900 leading-snug mb-1">{stain.name}</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">{stain.description}</p>
      </div>
    </div>
  );
}

export default function ConcreteStains() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    concreteStainCatalog.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredStains = useMemo(() => {
    return concreteStainCatalog.filter((s) => {
      const matchesCategory = selectedCategory === "All" || s.category === selectedCategory;
      const matchesSearch = !searchTerm || s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.code.toLowerCase().includes(searchTerm.toLowerCase()) || s.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const handleSearch = (value: string) => setSearchTerm(value);

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO
        title="Concrete Stains & Finishes"
        description="24 concrete stain colors — tans, browns, grays, reds & sage tones. Decorative concrete finishing in McHenry & Lake County, IL. Call (224) 441-5284 for a free estimate."
        canonical="/concrete-stains"
      />


      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0 opacity-15">
          <img src={stainBoardImage} alt="" className="w-full h-full object-cover" aria-hidden="true" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/80 z-[1]"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">Decorative Concrete</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-6" data-testid="text-page-title">
              Concrete Stains & Finishes
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              Browse our complete collection of <strong className="text-white">{concreteStainCatalog.length} professional concrete stain colors</strong> — from warm desert tans
              to bold charcoals. Each stain is available for patios, driveways, walkways, and interior floors across
              <strong className="text-white"> McHenry & Lake County, IL</strong>.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 py-6" asChild>
                <a href="tel:224-441-5284" data-testid="btn-call-hero">
                  <Phone className="h-5 w-5 mr-2" />
                  Get a Quote
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold text-lg px-8 py-6" asChild>
                <Link href="/stamped-concrete" data-testid="link-stamped-concrete-service">
                  Our Concrete Services
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-4">Stain Color Catalog</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {filteredStains.length} {filteredStains.length === 1 ? "color" : "colors"} available
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
              {searchTerm && ` matching "${searchTerm}"`}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-3 bg-white border rounded-lg font-semibold text-slate-700 shadow-sm"
              data-testid="btn-toggle-filters"
            >
              <Filter className="h-5 w-5" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>

            <aside className={`${showFilters ? "block" : "hidden"} lg:block lg:w-64 flex-shrink-0`}>
              <div className="bg-white rounded-xl border shadow-sm p-6 sticky top-32">
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search stain colors..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="w-full pl-10 pr-8 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    data-testid="input-search-stains"
                  />
                  {searchTerm && (
                    <button onClick={() => handleSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2" data-testid="btn-clear-search">
                      <X className="h-4 w-4 text-muted-foreground hover:text-slate-700" />
                    </button>
                  )}
                </div>

                <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider mb-3">Color Family</h3>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === "All" ? "bg-primary/10 text-primary font-bold" : "text-slate-600 hover:bg-gray-100"}`}
                    data-testid="btn-filter-category-all"
                  >
                    All Colors ({concreteStainCatalog.length})
                  </button>
                  {concreteStainCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === cat ? "bg-primary/10 text-primary font-bold" : "text-slate-600 hover:bg-gray-100"}`}
                      data-testid={`btn-filter-category-${cat.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
                    >
                      {cat} ({categoryCounts[cat] || 0})
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <div className="flex-1">
              {filteredStains.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-lg text-muted-foreground">No stain colors found matching your criteria.</p>
                  <button
                    onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}
                    className="mt-4 text-primary font-semibold hover:underline"
                    data-testid="btn-clear-filters"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {filteredStains.map((stain, idx) => (
                    <StainCard key={`${stain.code}-${idx}`} stain={stain} index={idx} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-4">
              Full Color Selection Chart
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              View all {concreteStainCatalog.length} concrete stain colors at a glance. Ask about any color by name or code number.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-lg border">
              <img
                src={stainBoardImage}
                alt="Complete concrete stain color selection chart showing all 24 available finish colors including tans, browns, grays, reds, and sage tones"
                className="w-full h-auto"
                loading="lazy"
                data-testid="img-stain-board"
              />
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Color samples shown above. Actual results may vary based on concrete mix, application method, and environmental conditions.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-4">
              Popular Applications
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Stamped Concrete Color", colors: "Sonoran Tan, Sandstone", desc: "Add depth and realism to stamped patterns with integral color stains that complement your chosen stamp design." },
              { title: "Patio Staining", colors: "Smoke, Pewter, Charcoal", desc: "Transform a plain gray patio into a stunning outdoor living space with professional concrete staining." },
              { title: "Driveway Enhancement", colors: "Autumn Oak, Mocha Brown", desc: "Boost curb appeal with warm earth tones that give your driveway a high-end, custom look." },
              { title: "Pool Deck Finishing", colors: "Coral Buff, Santa Fe Buff", desc: "Light, cool-toned stains that keep pool decks comfortable while adding sophisticated color." },
              { title: "Interior Concrete Floors", colors: "Shadow Slate, Deep Charcoal", desc: "Modern, polished interior floors with bold stain colors for a sleek industrial or contemporary aesthetic." },
              { title: "Walkways & Entryways", colors: "Georgia Clay, Brick Red", desc: "Welcome guests with warm, inviting stain colors that coordinate with your home's exterior palette." },
            ].map((app, i) => (
              <div key={i} className="bg-white rounded-xl border shadow-sm p-6" data-testid={`card-application-${i}`}>
                <h3 className="font-black text-lg text-slate-900 mb-2 font-heading">{app.title}</h3>
                <p className="text-xs text-primary font-bold uppercase tracking-wide mb-2">Popular: {app.colors}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{app.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 font-heading">
                How Concrete Staining Works
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Our professional staining process ensures long-lasting, vibrant color that penetrates deep into the concrete surface. Here's what to expect:
              </p>
              <ul className="space-y-4">
                {[
                  { label: "Surface Preparation", desc: "We clean, repair, and profile the concrete surface to ensure optimal stain adhesion and uniform color." },
                  { label: "Color Selection", desc: "Choose from 24 colors or combine multiple stains for custom blends and accent effects." },
                  { label: "Professional Application", desc: "Stain is applied evenly using specialized sprayers and techniques for consistent, streak-free results." },
                  { label: "Sealer Protection", desc: "A high-performance sealer locks in color, adds sheen, and protects against UV, moisture, and wear." },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700">
                    <span className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5 font-bold text-sm">{i + 1}</span>
                    <div>
                      <span className="font-bold text-slate-900">{item.label}</span>
                      <p className="text-sm text-slate-600 mt-0.5">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-50 rounded-2xl border p-8">
              <h3 className="text-xl font-black text-foreground mb-4 font-heading flex items-center gap-2">
                <Palette className="h-5 w-5 text-primary" /> Color Families
              </h3>
              <div className="space-y-3">
                {concreteStainCategories.map((cat) => (
                  <div key={cat} className="flex items-center justify-between py-2 px-3 bg-white rounded-lg border">
                    <span className="font-medium text-slate-700">{cat}</span>
                    <span className="text-sm text-primary font-bold">{categoryCounts[cat]} colors</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t text-center">
                <p className="text-sm text-muted-foreground mb-3">Need help choosing a color?</p>
                <Button className="bg-primary hover:bg-primary/90 text-white font-bold w-full" asChild>
                  <a href="tel:224-441-5284" data-testid="btn-call-sidebar">
                    <Phone className="h-4 w-4 mr-2" />
                    Call for Expert Advice
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-6 font-heading" data-testid="text-cta-heading">
            Ready to Choose Your Color?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Call us for a free on-site consultation. We'll bring color samples to your property so you can see exactly how each stain looks with your concrete and surroundings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-lg px-8 h-16 shadow-xl" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-3 h-6 w-6" />
                (224) 441-5284
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold text-lg px-8 h-16" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-cta-estimate">
                Request Free Estimate
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <FinancingBanner />
      <ProudlyServingSection serviceName="Concrete Staining" />

      <Footer />
    </div>
  );
}
