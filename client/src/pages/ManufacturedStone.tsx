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
import { stoneCatalog, stoneCollections, stoneBrands } from "@/data/stoneCatalog";

function getStoneColor(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("midnight") || n.includes("black") || n.includes("onyx") || n.includes("charcoal")) return "bg-gray-800";
  if (n.includes("white") || n.includes("dover") || n.includes("frost") || n.includes("glacier") || n.includes("linen")) return "bg-stone-200";
  if (n.includes("gray") || n.includes("grey") || n.includes("slate") || n.includes("graphite") || n.includes("shadow") || n.includes("storm") || n.includes("sierra")) return "bg-stone-500";
  if (n.includes("cream") || n.includes("sand") || n.includes("bermuda") || n.includes("chardonnay") || n.includes("aspen") || n.includes("wheaton")) return "bg-amber-200";
  if (n.includes("caramel") || n.includes("walnut") || n.includes("autumn") || n.includes("timber") || n.includes("tennessee") || n.includes("tan") || n.includes("tuscany") || n.includes("bella")) return "bg-amber-700";
  if (n.includes("red") || n.includes("rundle")) return "bg-red-800";
  if (n.includes("desert") || n.includes("mojave") || n.includes("colorado") || n.includes("coastal") || n.includes("dune")) return "bg-amber-500";
  if (n.includes("wolf") || n.includes("umber") || n.includes("buckingham") || n.includes("bucks") || n.includes("breckenridge")) return "bg-stone-600";
  if (n.includes("echo") || n.includes("skyline") || n.includes("mesa") || n.includes("mountain") || n.includes("summit") || n.includes("denali") || n.includes("ridge")) return "bg-stone-400";
  if (n.includes("eucalyptus") || n.includes("hudson") || n.includes("gunnison") || n.includes("seville") || n.includes("pebble")) return "bg-stone-500";
  if (n.includes("berkshire") || n.includes("arcadia") || n.includes("manistee") || n.includes("petoskey") || n.includes("mackinaw") || n.includes("wisconsin") || n.includes("camden")) return "bg-stone-600";
  return "bg-stone-500";
}

function getStonePattern(collection: string): string {
  if (collection.includes("Cobblefield") || collection.includes("Cobblestone") || collection.includes("Fieldstone") || collection === "Brookstone") {
    return `radial-gradient(ellipse 30px 20px at 25% 30%, rgba(0,0,0,0.15) 0%, transparent 100%), radial-gradient(ellipse 25px 18px at 70% 60%, rgba(0,0,0,0.12) 0%, transparent 100%), radial-gradient(ellipse 20px 15px at 50% 80%, rgba(0,0,0,0.1) 0%, transparent 100%), radial-gradient(ellipse 28px 22px at 80% 20%, rgba(0,0,0,0.12) 0%, transparent 100%)`;
  }
  return `repeating-linear-gradient(0deg, transparent, transparent 12px, rgba(0,0,0,0.08) 12px, rgba(0,0,0,0.08) 14px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(0,0,0,0.05) 60px, rgba(0,0,0,0.05) 62px)`;
}

export default function ManufacturedStone() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [selectedCollection, setSelectedCollection] = useState<string>("All");

  const filteredStones = useMemo(() => {
    return stoneCatalog.filter((stone) => {
      const matchesSearch = searchTerm === "" ||
        stone.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        stone.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        stone.collection.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrand === "All" || stone.brand === selectedBrand;
      const matchesCollection = selectedCollection === "All" || stone.collection === selectedCollection;
      return matchesSearch && matchesBrand && matchesCollection;
    });
  }, [searchTerm, selectedBrand, selectedCollection]);

  const brandCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    stoneCatalog.forEach((s) => { counts[s.brand] = (counts[s.brand] || 0) + 1; });
    return counts;
  }, []);

  const collectionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    stoneCatalog.forEach((s) => { counts[s.collection] = (counts[s.collection] || 0) + 1; });
    return counts;
  }, []);

  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO
        title="Manufactured Stone | McHenry & Lake County, IL"
        description="Browse 64+ manufactured stone veneer products from Cultured Stone & QR Stone. Ledgestone, cobblestone, fieldstone & more. Serving McHenry & Lake County, IL. Call (224) 441-5284."
        canonical="/manufactured-stone"
      />


      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="w-full h-full bg-gradient-to-br from-stone-600/40 via-slate-800 to-slate-900"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <p className="text-primary font-bold text-sm tracking-widest uppercase mb-4">Stone Veneer Supply</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-6">
              Manufactured Stone Veneer
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
              Browse our curated selection of {stoneCatalog.length} manufactured stone veneer products from
              <strong className="text-white"> Cultured Stone</strong> and <strong className="text-white">QR Stone</strong>.
              From rustic ledgestone to classic cobblestone — sourced through <strong className="text-white">Brickworks Supply</strong> for
              your McHenry & Lake County project.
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
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-4">Stone Veneer Catalog</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {filteredStones.length} {filteredStones.length === 1 ? "product" : "products"} available
              {selectedBrand !== "All" && ` from ${selectedBrand}`}
              {selectedCollection !== "All" && ` in ${selectedCollection}`}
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
                <div className="space-y-1 mb-6">
                  <button
                    onClick={() => setSelectedBrand("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedBrand === "All" ? "bg-primary/10 text-primary font-bold" : "text-slate-600 hover:bg-gray-100"}`}
                    data-testid="btn-filter-brand-all"
                  >
                    All Brands ({stoneCatalog.length})
                  </button>
                  {stoneBrands.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedBrand === brand ? "bg-primary/10 text-primary font-bold" : "text-slate-600 hover:bg-gray-100"}`}
                      data-testid={`btn-filter-brand-${brand.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {brand} ({brandCounts[brand] || 0})
                    </button>
                  ))}
                </div>

                <h3 className="font-bold text-sm text-slate-900 uppercase tracking-wider mb-3">Collection</h3>
                <div className="space-y-1 max-h-[300px] overflow-y-auto">
                  <button
                    onClick={() => setSelectedCollection("All")}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCollection === "All" ? "bg-primary/10 text-primary font-bold" : "text-slate-600 hover:bg-gray-100"}`}
                    data-testid="btn-filter-collection-all"
                  >
                    All Collections ({stoneCatalog.length})
                  </button>
                  {stoneCollections.map((collection) => (
                    <button
                      key={collection}
                      onClick={() => setSelectedCollection(collection)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${selectedCollection === collection ? "bg-primary/10 text-primary font-bold" : "text-slate-600 hover:bg-gray-100"}`}
                      data-testid={`btn-filter-collection-${collection.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {collection} ({collectionCounts[collection] || 0})
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <div className="flex-1">
              {filteredStones.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-lg text-muted-foreground">No stone products found matching your criteria.</p>
                  <button
                    onClick={() => { setSearchTerm(""); setSelectedBrand("All"); setSelectedCollection("All"); }}
                    className="mt-4 text-primary font-semibold hover:underline"
                    data-testid="btn-clear-filters"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                  {filteredStones.map((stone, idx) => (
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
                            alt={`${stone.name} manufactured stone veneer sample`}
                            className="w-full h-full object-cover"
                            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                          />
                        ) : (
                          <>
                            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: getStonePattern(stone.collection) }}></div>
                            <span className="text-white/80 text-xs font-medium uppercase tracking-widest z-10">Stone Sample</span>
                          </>
                        )}
                      </div>
                      <div className="p-3 md:p-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-primary font-semibold uppercase tracking-wide">{stone.brand}</span>
                        </div>
                        <h3 className="font-bold text-sm md:text-base text-slate-900 leading-snug">{stone.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{stone.collection}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 font-heading mb-6">
              Why Choose Manufactured Stone Veneer?
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Manufactured stone veneer offers the beauty of natural stone at a fraction of the weight and cost —
              perfect for accent walls, fireplaces, foundations, and exterior facades.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Search className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Lightweight & Versatile</h3>
                <p className="text-muted-foreground text-sm">Installs on virtually any surface without structural reinforcement, reducing labor and material costs.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <ArrowRight className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Authentic Appearance</h3>
                <p className="text-muted-foreground text-sm">Crafted from molds of real stone, each piece captures the natural beauty, texture, and color variation of genuine stonework.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">Expert Installation</h3>
                <p className="text-muted-foreground text-sm">Our masons install stone veneer with precision craftsmanship.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white font-heading mb-4">
            Ready to Transform Your Home with Stone?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Call us today for a free consultation. We'll help you select the perfect stone veneer and provide a detailed estimate for your project.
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
      <ProudlyServingSection serviceName="Manufactured Stone" />

      <Footer />
    </div>
  );
}
