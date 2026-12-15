import { Phone, CheckCircle2, MapPin, Snowflake, Hammer, ChevronDown, Star, Quote } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import QuickAnswerBlock, { type QuickAnswerData } from "@/components/QuickAnswerBlock";
import type { FaqItem } from "@/data/faqData";
import { getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";

export interface ProcessStep {
  title: string;
  desc: string;
}

export interface AreaServedItem {
  type: "City" | "AdministrativeArea" | "State";
  name: string;
}

export interface GeoServicePageProps {
  // SEO
  title: string;
  description: string;
  canonical: string;
  serviceName: string;
  serviceDescription: string;
  estimatedCost: string;
  reviewServiceKey: string;
  areaServed: AreaServedItem[];

  // Hero
  h1: string;
  heroBadge: string;
  heroImage: string;
  heroImageAlt: string;
  heroIntro: string;

  // Region & body copy
  regionName: string;
  regionShort: string;
  quickAnswer: QuickAnswerData;

  // Long-form body copy paragraphs (3-4)
  whyHeading: string;
  whyParagraphs: string[];

  // Process steps (3-4)
  processSteps: ProcessStep[];

  // Trust block
  trustHeading: string;
  trustParagraph: string;
  citiesServed: string[];

  // FAQ
  faqItems: FaqItem[];

  // CTA
  ctaHeadline: string;
  ctaSubhead: string;

  // Parent service page back-link
  parentServiceHref: string;
  parentServiceLabel: string;
}

export default function GeoServicePage(props: GeoServicePageProps) {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const pageReviews = getReviewsByService(props.reviewServiceKey).slice(0, 3);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title={props.title}
        description={props.description}
        canonical={props.canonical}
        faqItems={props.faqItems}
        serviceSchema={{
          name: props.serviceName,
          description: props.serviceDescription,
          url: props.canonical,
          estimatedCost: props.estimatedCost,
          areaServed: props.areaServed,
        }}
        reviews={getReviewsByService(props.reviewServiceKey)}
      />


      {/* Hero */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={props.heroImage}
            alt={props.heroImageAlt}
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <MapPin className="h-4 w-4" />
              {props.heroBadge}
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              {props.h1}
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              {props.heroIntro}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-hero-quote">
                  Request a Free Quote
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...props.quickAnswer} />

      {/* Why Northern IL */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-primary font-bold mb-4">
            <Snowflake className="h-5 w-5" />
            <span className="uppercase tracking-wider text-sm">Built for {props.regionShort}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8 font-heading">
            {props.whyHeading}
          </h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            {props.whyParagraphs.map((p, i) => (
              <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary font-heading">The RCC Process</h2>
            <p className="text-xl text-slate-600">
              Every {props.serviceName.toLowerCase()} project in {props.regionShort} follows the same disciplined process — engineered for our climate, soils, and code requirements.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {props.processSteps.map((step, i) => (
              <div key={i} className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mb-6 font-black text-xl shadow">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 font-heading">
                {props.trustHeading}
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">{props.trustParagraph}</p>
              <ul className="space-y-3 mb-6">
                {[
                  "Licensed, bonded & insured masonry and concrete contractor",
                  "Free on-site estimates — no obligation, no high-pressure sales",
                  "Local crew based in Lakemoor, IL — not a national franchise",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-1 shrink-0" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-trust-call">
                  <Phone className="mr-2 h-5 w-5" />
                  (224) 441-5284
                </a>
              </Button>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
              <h3 className="font-bold text-xl mb-4 text-slate-900 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Communities We Serve in {props.regionName}
              </h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {props.citiesServed.map((city) => (
                  <span key={city} className="bg-white border border-slate-200 px-3 py-1.5 rounded-full text-sm text-slate-700 font-medium">
                    {city}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Don't see your town? We service the entire {props.regionName} area — call us to confirm coverage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local Reviews */}
      {pageReviews.length > 0 && (
        <section className="py-20 bg-slate-50 border-y border-slate-200" data-testid="section-local-reviews">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 font-heading">
                What {props.regionShort} Homeowners Say
              </h2>
              <p className="text-lg text-slate-600">
                5.0 average rating · verified RCC {props.serviceName.toLowerCase()} customers.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {pageReviews.map((r, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col" data-testid={`card-review-${i}`}>
                  <Quote className="h-8 w-8 text-primary/20 mb-3" />
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(r.rating)].map((_, j) => (
                      <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-slate-700 leading-relaxed mb-4 flex-1">"{r.body}"</p>
                  <div className="pt-4 border-t border-slate-100">
                    <div className="font-bold text-slate-900">{r.author}</div>
                    <div className="text-sm text-slate-500">{r.service} · {new Date(r.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/testimonials" className="text-primary font-bold hover:underline" data-testid="link-all-reviews">
                Read all customer reviews →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md font-heading">
            {props.ctaHeadline}
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            {props.ctaSubhead}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-3 h-6 w-6" />
                Call (224) 441-5284
              </a>
            </Button>
            <span className="text-white/80 font-bold uppercase tracking-widest text-sm">OR</span>
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-cta-quote">
                Get a Free Quote
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">{props.serviceName} questions from homeowners in {props.regionName}.</p>
          </div>
          <div className="space-y-4">
            {props.faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
                  data-testid={`btn-faq-toggle-${i}`}
                >
                  <h3 className="font-bold text-slate-900 text-lg">{item.question}</h3>
                  <ChevronDown className={`h-6 w-6 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                </button>
                {expandedFaq === i && (
                  <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                    <p className="text-slate-700 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Keep Exploring</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Overview</h3>
              <ul className="space-y-2">
                <li><Link href={props.parentServiceHref} className="text-slate-600 hover:text-primary transition-colors" data-testid="link-parent-service"><Hammer className="inline h-4 w-4 mr-1" />{props.parentServiceLabel}</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">All Masonry Services</Link></li>
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">All Concrete Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area" className="text-slate-600 hover:text-primary transition-colors">All Cities We Serve</Link></li>
                <li><Link href="/tuckpointing-mchenry-county-il" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing — McHenry County</Link></li>
                <li><Link href="/chimney-repair-lake-county-il" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair — Lake County</Link></li>
                <li><Link href="/concrete-driveway-lakemoor-il" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveways — Lakemoor</Link></li>
                <li><Link href="/stamped-concrete-mchenry-il" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete — McHenry</Link></li>
                <li><Link href="/retaining-walls-northern-illinois" className="text-slate-600 hover:text-primary transition-colors">Retaining Walls — Northern Illinois</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Get Started</h3>
              <ul className="space-y-2">
                <li><a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary transition-colors">Free Estimate</a></li>
                <li><Link href="/projects" className="text-slate-600 hover:text-primary transition-colors">View Our Projects</Link></li>
                <li><Link href="/testimonials" className="text-slate-600 hover:text-primary transition-colors">Read Customer Reviews</Link></li>
                <li><a href="tel:224-441-5284" className="text-slate-600 hover:text-primary transition-colors">(224) 441-5284</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
