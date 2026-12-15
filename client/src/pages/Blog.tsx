import { Phone, Search, X } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Helmet } from "react-helmet-async";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, useLocation, useSearch } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { blogMeta } from "@/data/blog";
import type { BlogCategory } from "@/data/blog/types";

const CATEGORIES: { value: BlogCategory; label: string }[] = [
  { value: "tuckpointing", label: "Tuckpointing" },
  { value: "concrete", label: "Concrete" },
  { value: "chimney", label: "Chimney" },
  { value: "masonry", label: "Masonry & Foundation" },
  { value: "cost-guides", label: "Cost Guides" },
  { value: "how-to", label: "How-To" },
  { value: "case-studies", label: "Case Studies" },
];

const CATEGORY_LABELS: Record<BlogCategory, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.value, c.label]),
) as Record<BlogCategory, string>;

export default function Blog() {
  const searchString = useSearch();
  const [, navigate] = useLocation();
  const params = new URLSearchParams(searchString);
  const rawTopic = params.get("topic") ?? "";
  const activeCategory: BlogCategory | "" = CATEGORIES.some((c) => c.value === rawTopic)
    ? (rawTopic as BlogCategory)
    : "";
  const [query, setQuery] = useState("");

  const setCategory = (value: BlogCategory | "") => {
    const next = new URLSearchParams(searchString);
    if (value) {
      next.set("topic", value);
    } else {
      next.delete("topic");
    }
    const qs = next.toString();
    navigate(`/blog${qs ? `?${qs}` : ""}`, { replace: true });
  };

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogMeta.filter((article) => {
      if (activeCategory && article.category !== activeCategory) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  const blogSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "RCC Masonry & Concrete Blog",
    "description": "Expert masonry and concrete tips, cost guides, and repair advice.",
    "url": "https://rccmasonryconcrete.com/blog",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": blogMeta.map((article, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "url": `https://rccmasonryconcrete.com/blog/${article.slug}`,
        "name": article.title
      }))
    }
  });

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Masonry & Concrete Blog | McHenry & Lake County, IL"
        description="Expert masonry & concrete tips, cost guides, and repair advice for McHenry & Lake County, IL — tuckpointing, chimney repair, concrete driveways, foundation repair & more from RCC Masonry & Concrete."
        canonical="/blog"
      />
      <Helmet>
        <script type="application/ld+json">{blogSchema}</script>
      </Helmet>


      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-primary/20 z-0"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 max-w-5xl text-center">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-4" data-testid="text-blog-label">RCC Masonry & Concrete Blog</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white font-heading leading-tight mb-6" data-testid="text-blog-heading">
            Masonry & Concrete <span className="text-primary">Blog</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed" data-testid="text-blog-subtitle">
            Our comprehensive guides cover everything homeowners and business owners need to know about masonry and concrete work. From detailed cost breakdowns for tuckpointing and chimney repair to step-by-step guides on finding qualified contractors and understanding concrete maintenance, we share insider knowledge backed by 6 years of professional experience. Each article provides actionable advice to help you make informed decisions, prevent costly mistakes, and protect your investment in masonry and concrete improvements.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="mb-10">
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <button
                onClick={() => setCategory("")}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-colors border ${
                  activeCategory === ""
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-slate-700 border-slate-300 hover:border-primary hover:text-primary"
                }`}
                data-testid="chip-all"
              >
                All Articles
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(activeCategory === cat.value ? "" : cat.value)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-colors border ${
                    activeCategory === cat.value
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-slate-700 border-slate-300 hover:border-primary hover:text-primary"
                  }`}
                  data-testid={`chip-${cat.value}`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles…"
                className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
                data-testid="input-blog-search"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Clear search"
                  data-testid="btn-clear-search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-4" data-testid="text-result-count">
              Showing {filteredArticles.length} of {blogMeta.length} articles
              {activeCategory && ` in ${CATEGORY_LABELS[activeCategory]}`}
            </p>
          </div>
          {filteredArticles.length === 0 && (
            <div className="text-center py-16" data-testid="text-no-results">
              <p className="text-lg text-slate-600 mb-4">No articles match your search.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setQuery("");
                  setCategory("");
                }}
                data-testid="btn-reset-filters"
              >
                Clear Filters
              </Button>
            </div>
          )}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200"
                data-testid={`card-blog-${article.slug}`}
              >
                <div className="aspect-video bg-slate-200 overflow-hidden">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={article.heroImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    width="600"
                    height="338"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span data-testid={`text-date-${article.slug}`}>{article.date}</span>
                    <span>•</span>
                    <span data-testid={`text-read-${article.slug}`}>{article.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 font-heading group-hover:text-primary transition-colors mb-3" data-testid={`text-title-${article.slug}`}>
                    {article.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed" data-testid={`text-excerpt-${article.slug}`}>{article.excerpt}</p>
                  <span className="inline-block mt-4 text-primary font-bold text-sm group-hover:underline">Read Full Article →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl font-black font-heading text-slate-900 mb-6" data-testid="text-seo-heading">Trusted Masonry &amp; Concrete Advice for McHenry &amp; Lake County, IL</h2>
          <p className="text-slate-600 leading-relaxed mb-5" data-testid="text-seo-intro">
            Welcome to the <strong>RCC Masonry &amp; Concrete blog</strong> — your local resource for honest, experience-backed guidance on every kind of masonry and concrete work in Northern Illinois. Based in Lakemoor and serving homeowners and businesses across McHenry County and Lake County, we write these guides to answer the real questions we hear from customers every day: How much does tuckpointing cost? When does a chimney need to be rebuilt? Why is my concrete driveway cracking? How do I know if my foundation is settling? Our goal is simple — give you clear, trustworthy information so you can protect your property and make confident decisions.
          </p>

          <h3 className="text-xl font-black font-heading text-slate-900 mt-8 mb-3">Masonry Topics We Cover</h3>
          <p className="text-slate-600 leading-relaxed mb-5">
            Our masonry articles dig into the issues that matter most in our freeze-thaw climate, including <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing and mortar repair</Link>, <Link href="/chimney-repair" className="text-primary font-semibold hover:underline">chimney repair and rebuilding</Link>, <Link href="/brick-veneer" className="text-primary font-semibold hover:underline">brick veneer installation</Link>, and <Link href="/foundation-repair" className="text-primary font-semibold hover:underline">foundation crack repair</Link>. You'll find cost breakdowns, warning signs to watch for, seasonal maintenance checklists, and how-to guides that help you tell the difference between a quick cosmetic fix and a structural problem that needs a professional mason.
          </p>

          <h3 className="text-xl font-black font-heading text-slate-900 mt-8 mb-3">Concrete Topics We Cover</h3>
          <p className="text-slate-600 leading-relaxed mb-5">
            On the concrete side, we explain everything from <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">concrete driveways and patios</Link> and <Link href="/stamped-concrete" className="text-primary font-semibold hover:underline">stamped and decorative concrete</Link> to <Link href="/concrete-repair" className="text-primary font-semibold hover:underline">concrete repair and resurfacing</Link> and <Link href="/commercial-concrete" className="text-primary font-semibold hover:underline">commercial concrete</Link>. We cover the facts that affect durability in Illinois — proper PSI mixes, air-entrained concrete for freeze-thaw protection, the right base preparation, and why de-icing salt is so damaging to new slabs — so your investment lasts for decades, not just a few winters.
          </p>

          <h3 className="text-xl font-black font-heading text-slate-900 mt-8 mb-3">Local Expertise You Can Trust</h3>
          <p className="text-slate-600 leading-relaxed mb-5">
            Every article is written from real, hands-on experience working on homes and commercial buildings throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">our service area</Link> — including Lakemoor, McHenry, Crystal Lake, Woodstock, Grayslake, Lake in the Hills, Algonquin, and dozens of surrounding communities. Northern Illinois masonry and concrete face unique challenges from harsh winters and heavy freeze-thaw cycles, and our advice is tailored to those exact conditions. When you're ready for a professional opinion, <Link href="/contact-us" className="text-primary font-semibold hover:underline">contact RCC Masonry &amp; Concrete</Link> for a free, no-pressure estimate.
          </p>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl font-black font-heading mb-4">Need Professional Help?</h2>
          <p className="text-white/80 mb-8 text-lg">Our licensed masonry and concrete contractors are ready to help with your project. Free estimates, transparent pricing.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-white text-primary hover:bg-slate-100 font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
            <Button className="bg-white/10 border border-white/30 hover:bg-white/20 text-white font-bold px-8 h-12" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-cta-contact">Get a Free Estimate</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Explore Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Masonry Services</h3>
              <ul className="space-y-2">
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing & Mortar Repair</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Crack Repair</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Concrete Services</h3>
              <ul className="space-y-2">
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveways & Patios</Link></li>
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Concrete Repair & Resurfacing</Link></li>
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped & Decorative Concrete</Link></li>
                <li><Link href="/commercial-concrete" className="text-slate-600 hover:text-primary transition-colors">Commercial Concrete</Link></li>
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
