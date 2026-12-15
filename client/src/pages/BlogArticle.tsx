import { Phone, ChevronDown, Calendar, Clock, ArrowLeft } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import {
  blogMeta,
  getArticleMeta,
  getArticleBody,
  preloadArticle,
  type ArticleBody,
} from "@/data/blog";

export { blogMeta };

export default function BlogArticlePage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug ?? "";
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [body, setBody] = useState<ArticleBody | undefined>(() => getArticleBody(slug));

  const article = getArticleMeta(slug);

  useEffect(() => {
    const cached = getArticleBody(slug);
    if (cached) {
      setBody(cached);
      return;
    }
    setBody(undefined);
    let cancelled = false;
    preloadArticle(slug).then(() => {
      if (!cancelled) setBody(getArticleBody(slug));
    });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-concrete-pattern" data-testid="page-not-found">
        <div className="text-center">
          <h1 className="text-4xl font-black font-heading text-slate-900 mb-4">Article Not Found</h1>
          <p className="text-slate-600 mb-8">The article you're looking for doesn't exist.</p>
          <Button className="bg-primary hover:bg-primary/90 text-white font-bold" asChild>
            <Link href="/blog" data-testid="link-back-blog">Back to Blog</Link>
          </Button>
        </div>
      </div>
    );
  }

  const Content = body?.content;
  const faqItems = body?.faqItems ?? [];

  const articleSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.metaDescription,
    "image": `https://rccmasonryconcrete.com${article.heroImage}`,
    "datePublished": article.dateISO,
    "dateModified": article.dateISO,
    "author": {
      "@type": "Organization",
      "name": "RCC Masonry & Concrete",
      "url": "https://rccmasonryconcrete.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "RCC Masonry & Concrete",
      "url": "https://rccmasonryconcrete.com"
    }
  });

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title={article.metaTitle}
        brandSuffix="RCC Blog"
        description={article.metaDescription}
        canonical={`/blog/${article.slug}`}
        faqItems={faqItems}
      />


      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img loading="eager" fetchPriority="high" src={article.heroImage} alt={article.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-800/50 z-10"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20 max-w-4xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors text-sm font-medium" data-testid="link-back-blog">
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>
          <div className="flex items-center gap-4 text-white/70 text-sm mb-4">
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {article.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {article.readTime}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-white font-heading leading-tight" data-testid="text-article-title">
            {article.title}
          </h1>
        </div>
      </section>

      <article className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          {Content ? (
            <Content />
          ) : (
            <div className="flex items-center justify-center py-16" data-testid="loading-article">
              <div className="w-10 h-10 border-4 border-slate-200 border-t-[#9e1b22] rounded-full animate-spin" aria-label="Loading" />
            </div>
          )}

          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleSchema }} />
        </div>
      </article>

      {faqItems.length > 0 && (
        <section className="py-16 bg-slate-50 border-t border-slate-200">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <h2 className="text-3xl font-black text-slate-900 font-heading text-center mb-10">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqItems.map((faq, index) => (
                <div key={index} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm" data-testid={`faq-item-${index}`}>
                  <button
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    data-testid={`btn-faq-${index}`}
                  >
                    <span className="font-bold text-slate-900 pr-4">{faq.question}</span>
                    <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform duration-200 ${expandedFaq === index ? "rotate-180" : ""}`} />
                  </button>
                  {expandedFaq === index && (
                    <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 pt-4" data-testid={`text-faq-answer-${index}`}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 font-heading mb-5" data-testid="text-location-seo-heading">
            Serving Homeowners &amp; Businesses Across McHenry &amp; Lake County, IL
          </h2>
          <p className="text-slate-600 leading-relaxed mb-5" data-testid="text-location-seo-intro">
            <strong>RCC Masonry &amp; Concrete</strong> is a locally owned masonry and concrete contractor based in Lakemoor, Illinois. The advice in this article comes straight from our hands-on work on homes, businesses, and commercial properties throughout Northern Illinois — and it's tailored to our region's harsh freeze-thaw winters, clay-heavy soil, and de-icing salt exposure, the conditions that affect masonry and concrete here more than almost anywhere else.
          </p>
          <p className="text-slate-600 leading-relaxed mb-5">
            We provide tuckpointing, chimney repair, brick and stone masonry, concrete driveways and patios, foundation repair, and commercial concrete services across <Link href="/service-area" className="text-primary font-semibold hover:underline">our full service area</Link>, including{" "}
            <Link href="/service-area/lakemoor" className="text-primary font-semibold hover:underline">Lakemoor</Link>,{" "}
            <Link href="/service-area/mchenry" className="text-primary font-semibold hover:underline">McHenry</Link>,{" "}
            <Link href="/service-area/crystal-lake" className="text-primary font-semibold hover:underline">Crystal Lake</Link>,{" "}
            <Link href="/service-area/woodstock" className="text-primary font-semibold hover:underline">Woodstock</Link>,{" "}
            <Link href="/service-area/grayslake" className="text-primary font-semibold hover:underline">Grayslake</Link>,{" "}
            <Link href="/service-area/algonquin" className="text-primary font-semibold hover:underline">Algonquin</Link>,{" "}
            <Link href="/service-area/lake-in-the-hills" className="text-primary font-semibold hover:underline">Lake in the Hills</Link>, and dozens of surrounding communities throughout McHenry County and Lake County.
          </p>
          <p className="text-slate-600 leading-relaxed">
            If you have a masonry or concrete project anywhere in the area, <Link href="/contact-us" className="text-primary font-semibold hover:underline">contact RCC Masonry &amp; Concrete</Link> or call{" "}
            <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for a free, no-pressure local estimate.
          </p>
        </div>
      </section>

      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-3xl">
          <h2 className="text-3xl font-black font-heading mb-4">Need Professional Help?</h2>
          <p className="text-white/80 mb-8 text-lg">Our licensed masonry and concrete contractors are ready to help. Free estimates and transparent pricing.</p>
          <Button className="bg-white text-primary hover:bg-slate-100 font-bold px-8 h-12" asChild>
            <a href="tel:224-441-5284" data-testid="btn-cta-call">
              <Phone className="mr-2 h-5 w-5" />
              Call (224) 441-5284
            </a>
          </Button>
        </div>
      </section>

      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">More Articles & Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Articles</h3>
              <ul className="space-y-2">
                {blogMeta
                  .filter((a) => a.slug !== article.slug)
                  .slice(0, 4)
                  .map((a) => (
                    <li key={a.slug}>
                      <Link href={`/blog/${a.slug}`} className="text-slate-600 hover:text-primary transition-colors">{a.title}</Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Our Services</h3>
              <ul className="space-y-2">
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer</Link></li>
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveways & Patios</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair</Link></li>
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
