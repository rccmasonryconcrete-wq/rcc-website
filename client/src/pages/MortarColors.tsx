import { useState, useMemo } from "react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Phone, ArrowRight, Search, X, Filter, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import TrustBar from "@/components/TrustBar";
import FinancingBanner from "@/components/FinancingBanner";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import mortarChart1 from "@assets/IMG_9322_1776118620337.webp";
import mortarChart2 from "@assets/IMG_9324_1776118620337.webp";
import mortarChart3 from "@assets/IMG_9326_1776118620331.webp";
import { mortarColorCatalog, mortarColorCategories } from "@/data/mortarColorCatalog";
import type { MortarColor } from "@/data/mortarColorCatalog";

function MortarColorCard({ color, index }: { color: MortarColor; index: number }) {
  return (
    <div
      className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group"
      data-testid={`card-mortar-${index}`}
    >
      <div className="aspect-[4/3] relative overflow-hidden">
        <div
          className="w-full h-full group-hover:scale-105 transition-transform duration-500"
          style={{ backgroundColor: color.hex }}
        />
        <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm rounded px-2 py-0.5 text-[10px] font-mono font-bold text-slate-600 uppercase">
          {color.hex}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-primary font-bold uppercase tracking-wide">{color.category}</span>
          <span className="text-xs text-muted-foreground font-mono">{color.code}</span>
        </div>
        <h3 className="font-bold text-base text-slate-900 leading-snug">{color.name}</h3>
      </div>
    </div>
  );
}

export default function MortarColors() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    mortarColorCatalog.forEach((c) => {
      counts[c.category] = (counts[c.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredColors = useMemo(() => {
    return mortarColorCatalog.filter((c) => {
      const matchesCategory = selectedCategory === "All" || c.category === selectedCategory;
      const matchesSearch =
        !searchTerm ||
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const handleSearch = (value: string) => setSearchTerm(value);

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO
        title="Mortar Colors in McHenry County, IL"
        description="24 standard mortar colors for brick, block & stone masonry — grays, whites, buffs, browns & reds. Mortar matching in McHenry & Lake County, IL. Call (224) 441-5284."
        canonical="/mortar-colors"
      />


      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Crect x='0' y='0' width='30' height='30'/%3E%3Crect x='30' y='30' width='30' height='30'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900/80 z-[1]"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">Masonry Materials</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-6" data-testid="text-page-title">
              Mortar Colors
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              Browse our complete collection of <strong className="text-white">{mortarColorCatalog.length} standard mortar colors</strong> — from classic grays and whites
              to warm buffs, rich browns, and distinctive reds. The right mortar color transforms the look of any brick, block, or stone project across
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
                <Link href="/masonry-services" data-testid="link-masonry-services">
                  Our Masonry Services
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
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-4">Standard Color Palette</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {filteredColors.length} {filteredColors.length === 1 ? "color" : "colors"} available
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
                    placeholder="Search mortar colors..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="w-full pl-10 pr-8 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    data-testid="input-search-mortar"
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
                    All Colors ({mortarColorCatalog.length})
                  </button>
                  {mortarColorCategories.map((cat) => (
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
              {filteredColors.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-lg text-muted-foreground">No mortar colors found matching your criteria.</p>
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
                  {filteredColors.map((color, idx) => (
                    <MortarColorCard key={color.code} color={color} index={idx} />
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
              Full Color Selection Charts
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              View all {mortarColorCatalog.length} standard mortar colors at a glance. Ask about any color by name or code number.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-lg border">
              <img
                src={mortarChart1}
                alt="Standard mortar color palette showing Gray, White, Antique White, Tanglewood, Nantucket, and Light Buff"
                className="w-full h-auto"
                loading="lazy"
                data-testid="img-mortar-chart-1"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border">
              <img
                src={mortarChart2}
                alt="Mortar color palette showing Burleywood, Suede, Medium Buff, Dark Buff, Medium Brown, Tumbleweed, Dark Brown, Amber, and Tangerine"
                className="w-full h-auto"
                loading="lazy"
                data-testid="img-mortar-chart-2"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg border">
              <img
                src={mortarChart3}
                alt="Mortar color palette showing Dusty Rose, Salmon, Burgundy, Rosewood, Firestone, Red, Briarwood, Silverstone, and Sable"
                className="w-full h-auto"
                loading="lazy"
                data-testid="img-mortar-chart-3"
              />
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Color samples shown above. Actual mortar color may vary based on sand type, mix ratios, curing conditions, and weather.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-4">
              Why Mortar Color Matters
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Brick Matching", desc: "The right mortar color can make brick joints blend seamlessly or create a bold contrast that highlights the brickwork pattern." },
              { title: "Tuckpointing Repair", desc: "When repointing old brickwork, matching the original mortar color is critical for a seamless, invisible repair." },
              { title: "Stone Masonry", desc: "Natural and manufactured stone installations benefit from coordinated mortar tones that complement the stone's natural coloring." },
              { title: "New Construction", desc: "Choosing mortar color during planning ensures the finished wall matches your design vision from day one." },
              { title: "Curb Appeal", desc: "Mortar makes up 15-20% of a masonry wall's visible surface — the right color choice dramatically impacts overall appearance." },
              { title: "Historical Restoration", desc: "Period-appropriate mortar colors are essential for maintaining architectural integrity on historic buildings." },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl border shadow-sm p-6" data-testid={`card-reason-${i}`}>
                <h3 className="font-black text-lg text-slate-900 mb-2 font-heading">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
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
                How Mortar Color Matching Works
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                Our crew has 15+ years of field experience matching mortar colors for new construction, repairs, and restoration projects. Here's our process:
              </p>
              <ul className="space-y-4">
                {[
                  { label: "On-Site Assessment", desc: "We examine your existing masonry to identify the current mortar color, joint profile, and overall wall composition." },
                  { label: "Color Selection", desc: "Choose from our 24 standard colors or we can create custom blends to match unique or aged mortar." },
                  { label: "Sample Test", desc: "For critical matches, we prepare mortar test samples and let them cure so you can approve the color before full application." },
                  { label: "Professional Application", desc: "Our experienced masons apply the matched mortar with consistent joint depth and tooling for a flawless result." },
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
                <Droplets className="h-5 w-5 text-primary" /> Color Families
              </h3>
              <div className="space-y-3">
                {mortarColorCategories.map((cat) => (
                  <div key={cat} className="flex items-center justify-between py-2 px-3 bg-white rounded-lg border">
                    <span className="font-medium text-slate-700">{cat}</span>
                    <span className="text-sm text-primary font-bold">{categoryCounts[cat]} colors</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t text-center">
                <p className="text-sm text-muted-foreground mb-3">Need help matching a mortar color?</p>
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
            Ready to Choose Your Mortar Color?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Call us for a free consultation. We'll help you select the perfect mortar color to complement your brick, block, or stone project.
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
      <ProudlyServingSection serviceName="Mortar Color Matching" />

      <Footer />
    </div>
  );
}
