import { Phone, Search, Filter, ArrowRight, X } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import TrustBar from "@/components/TrustBar";
import FinancingBanner from "@/components/FinancingBanner";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { naturalStoneCatalog, naturalStoneBrands } from "@/data/naturalStoneCatalog";

const ITEMS_PER_PAGE = 36;

function getStoneColor(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("black") || n.includes("midnight") || n.includes("charcoal") || n.includes("dark") || n.includes("ebony")) return "bg-gray-800";
  if (n.includes("white") || n.includes("cream") || n.includes("ivory") || n.includes("platinum") || n.includes("linen")) return "bg-stone-200";
  if (n.includes("grey") || n.includes("gray") || n.includes("silver") || n.includes("mist") || n.includes("slate") || n.includes("pewter") || n.includes("ash")) return "bg-stone-500";
  if (n.includes("buff") || n.includes("sand") || n.includes("tan") || n.includes("creme") || n.includes("sandhill") || n.includes("fond du lac")) return "bg-amber-300";
  if (n.includes("brown") || n.includes("walnut") || n.includes("coffee") || n.includes("shady") || n.includes("cinnamon") || n.includes("jute")) return "bg-amber-800";
  if (n.includes("gold") || n.includes("amber") || n.includes("honey") || n.includes("vintage gold")) return "bg-amber-500";
  if (n.includes("red") || n.includes("rusty") || n.includes("copper") || n.includes("scotch")) return "bg-red-700";
  if (n.includes("blue") || n.includes("greenwich")) return "bg-slate-600";
  if (n.includes("rose") || n.includes("dusty rose")) return "bg-rose-400";
  if (n.includes("rustic") || n.includes("colonial") || n.includes("heritage") || n.includes("northern")) return "bg-amber-700";
  return "bg-stone-500";
}

export default function NaturalStone() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const filteredStones = useMemo(() => {
    return naturalStoneCatalog.filter((stone) => {
      const matchesSearch = searchTerm === "" ||
        stone.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        stone.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrand === "All" || stone.brand === selectedBrand;
      return matchesSearch && matchesBrand;
    });
  }, [searchTerm, selectedBrand]);

  const totalPages = Math.ceil(filteredStones.length / ITEMS_PER_PAGE);
  const paginatedStones = filteredStones.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    naturalStoneCatalog.forEach((s) => { counts[s.brand] = (counts[s.brand] || 0) + 1; });
    return counts;
  }, []);

  const handleBrandSelect = (brand: string) => {
    setSelectedBrand(brand);
    setCurrentPage(1);
  };

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO
        title="Natural Stone | McHenry & Lake County, IL"
        description="Browse 420+ natural stone veneer products from Buechel, Delgado Stone, Rademann, Halquist & more. Serving McHenry & Lake County, IL. Visit our showroom or call (224) 441-5284."
        canonical="/natural-stone"
      />


      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="w-full h-full bg-gradient-to-br from-amber-700/40 via-slate-800 to-slate-900"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">Natural Stone Supply</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-6">
              Natural Stone Veneer
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              Browse our extensive collection of {naturalStoneCatalog.length}+ natural stone veneer products from
              premium quarries and manufacturers including <strong className="text-white">Buechel</strong>,{" "}
              <strong className="text-white">Delgado Stone</strong>, <strong className="text-white">Rademann</strong>,{" "}
              <strong className="text-white">Halquist</strong>, <strong className="text-white">Semco</strong>,
              and more — sourced through <strong className="text-white">Brickworks Supply</strong>.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 py-6" asChild>
                <a href="tel:224-441-5284" data-testid="btn-call-hero">
                  <Phone className="h-5 w-5 mr-2" />
                  Get a Quote
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold text-lg px-8 py-6" asChild>
                <Link href="/stone-masonry" data-testid="link-stone-masonry">
                  Our Stone Masonry Services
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
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-4">Natural Stone Catalog</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {filteredStones.length} {filteredStones.length === 1 ? "product" : "products"} available
              {selectedBrand !== "All" && ` from ${selectedBrand}`}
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
                    placeholder="Search stones..."
                    value={searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="w-full pl-10 pr-8 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    data-testid="input-search-stones"
                  />
                  {searchTerm && (
                    <button onClick={() => handleSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2" data-testid="btn-clear-search">
                      <X className="h-4 w-4 text-muted-foreground hover:text-slate-700" />
                    </button>
                  )}
                </div>

                <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider mb-3">Brand</h3>
                <div className="space-y-1 max-h-[400px] overflow-y-auto">
                  <button
                    onClick={() => handleBrandSelect("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedBrand === "All" ? "bg-primary/10 text-primary font-bold" : "text-slate-600 hover:bg-gray-100"}`}
                    data-testid="btn-filter-brand-all"
                  >
                    All Brands ({naturalStoneCatalog.length})
                  </button>
                  {naturalStoneBrands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => handleBrandSelect(brand)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedBrand === brand ? "bg-primary/10 text-primary font-bold" : "text-slate-600 hover:bg-gray-100"}`}
                      data-testid={`btn-filter-brand-${brand.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {brand} ({brandCounts[brand] || 0})
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <div className="flex-1">
              {paginatedStones.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-lg text-muted-foreground">No stone products found matching your criteria.</p>
                  <button
                    onClick={() => { setSearchTerm(""); setSelectedBrand("All"); setCurrentPage(1); }}
                    className="mt-4 text-primary font-semibold hover:underline"
                    data-testid="btn-clear-filters"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                    {paginatedStones.map((stone, idx) => (
                      <div
                        key={`${stone.brand}-${stone.name}-${idx}`}
                        className="bg-white rounded-xl border shadow-sm hover:shadow-md transition-shadow overflow-hidden group"
                        data-testid={`card-stone-${idx}`}
                      >
                        <div className={`aspect-[4/3] ${getStoneColor(stone.name)} flex items-center justify-center relative overflow-hidden`}>
                          {stone.image ? (
                            <img
                              loading="lazy"
                              src={stone.image}
                              alt={`${stone.name} natural stone veneer sample`}
                              className="w-full h-full object-cover"
                              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                            />
                          ) : (
                            <span className="text-white/80 text-xs font-medium uppercase tracking-widest z-10">Stone Sample</span>
                          )}
                        </div>
                        <div className="p-3 md:p-4">
                          <p className="text-xs text-primary font-semibold uppercase tracking-wide mb-1">{stone.brand}</p>
                          <h3 className="font-bold text-sm md:text-base text-slate-900 leading-snug">{stone.name}</h3>
                        </div>
                      </div>
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-10">
                      <button
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 rounded-lg border text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition-colors"
                        data-testid="btn-prev-page"
                      >
                        Previous
                      </button>
                      {Array.from({ length: totalPages }, (_, i) => i + 1)
                        .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 2)
                        .reduce<(number | string)[]>((acc, page, i, arr) => {
                          if (i > 0 && page - (arr[i - 1] as number) > 1) acc.push("...");
                          acc.push(page);
                          return acc;
                        }, [])
                        .map((item, i) =>
                          typeof item === "string" ? (
                            <span key={`ellipsis-${i}`} className="px-2 text-muted-foreground">...</span>
                          ) : (
                            <button
                              key={item}
                              onClick={() => setCurrentPage(item)}
                              className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${currentPage === item ? "bg-primary text-white" : "border hover:bg-gray-50"}`}
                              data-testid={`btn-page-${item}`}
                            >
                              {item}
                            </button>
                          )
                        )}
                      <button
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 rounded-lg border text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition-colors"
                        data-testid="btn-next-page"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-6">
              The Beauty of Real Stone
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Natural stone veneer is quarried from real stone, offering authentic textures and color variations 
              that manufactured stone simply cannot replicate. Each piece is unique.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Search className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Genuine Character</h3>
                <p className="text-muted-foreground text-sm">Real stone with natural color variations, textures, and veining that add timeless character to any project.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <ArrowRight className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Built to Last</h3>
                <p className="text-muted-foreground text-sm">Natural stone is incredibly durable, resists weathering, and maintains its beauty for decades with minimal maintenance.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Expert Installation</h3>
                <p className="text-muted-foreground text-sm">Our experienced masons install natural stone with precision craftsmanship.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white font-heading mb-4">
            Ready for Natural Stone?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Call us today for a free consultation. We'll help you select the perfect natural stone and provide a detailed estimate for your project.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold text-lg px-8 py-6" asChild>
              <a href="tel:224-441-5284" data-testid="btn-call-cta">
                <Phone className="h-5 w-5 mr-2" />
                (224) 441-5284
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold text-lg px-8 py-6" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="link-contact-cta">
                Request a Free Estimate
                <ArrowRight className="h-5 w-5 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <FinancingBanner />
      <ProudlyServingSection serviceName="Natural Stone" />

      <Footer />
    </div>
  );
}
