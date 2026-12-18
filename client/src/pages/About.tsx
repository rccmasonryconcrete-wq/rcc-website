import { Phone, Shield, Heart, Users, Award, MapPin, Star, CheckCircle2 } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import TrustBar from "@/components/TrustBar";
import { reviews } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";

const heroImage = "/images/rcc_team_statue_install.webp";

export default function About() {
  const displayReviews = reviews.slice(0, 6);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Masonry Contractor in Lakemoor, IL"
        description="Family-owned masonry & concrete contractor in Lakemoor, IL since 2020. 15+ years experience and 500+ projects across McHenry & Lake County. Call (224) 441-5284."
        canonical="/about"
        localBusiness={{ cityName: "Lakemoor", countyName: "McHenry County" }}
      />


      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/70 z-10"></div>
          <img
            src={heroImage}
            alt="RCC Masonry & Concrete team at work in McHenry County, Illinois"
            className="w-full h-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Heart className="h-4 w-4" />
              Family-Owned Since 2020
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              About <span className="text-primary">RCC Masonry</span> & Concrete
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Built on hard work, transparent fixed-scope proposals, and craftsmanship that lasts. We're your trusted local masonry and concrete contractor in McHenry and Lake County, Illinois.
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
                  Request a Free Estimate
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <TrustBar variant="dark" />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Our Story
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                RCC Masonry & Concrete was founded in 2020 in Lakemoor, Illinois by the Rivera family. What started as a small, hands-on operation has grown into one of McHenry and Lake County's most trusted masonry and concrete contractors — but we've never lost the family values that got us here.
              </p>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                With over 15 years of combined experience in the trade, our team brings deep expertise to every project — from residential tuckpointing and chimney repair to commercial concrete flatwork and building restoration. We've completed more than 500 projects and served over 350 satisfied customers across Northern Illinois.
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 shadow-lg">
              <h3 className="text-2xl font-black text-foreground mb-6 flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                Company Highlights
              </h3>
              <ul className="space-y-4">
                {[
                  "Founded in 2020 in Lakemoor, IL",
                  "Family-owned and operated",
                  "15+ years combined masonry experience",
                  "500+ projects completed across Northern IL",
                  "350+ satisfied customers and counting",
                  "Licensed, bonded & fully insured",
                  "Free estimates with no obligation"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3" data-testid={`highlight-item-${i}`}>
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="font-medium text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Mission & Values</h2>
            <p className="text-xl text-slate-600">
              We're not just laying bricks and pouring concrete — we're building lasting relationships with our neighbors in McHenry and Lake County.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Quality Craftsmanship",
                desc: "Every joint, every pour, every detail is done right. We use professional-grade materials and proven techniques to deliver work that stands the test of time."
              },
              {
                icon: Heart,
                title: "Transparent Proposals",
                desc: "Detailed, fixed-scope proposals with no surprise costs. You know exactly what your investment covers before work begins."
              },
              {
                icon: Users,
                title: "Licensed & Insured",
                desc: "Fully licensed, bonded, and insured for your protection. We carry comprehensive liability and workers' compensation coverage on every job site."
              }
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow" data-testid={`value-card-${i}`}>
                <div className="bg-primary/10 p-3 rounded-full w-fit mb-6">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">Our Team & Crew</h2>
            <p className="text-xl text-slate-600">
              Behind every project is a dedicated team of skilled masons and concrete professionals who take pride in their craft.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Experienced Masons",
                desc: "Our master masons bring years of hands-on experience in tuckpointing, brick veneer installation, chimney repair, and stone masonry. Every crew member is trained to uphold our quality standards.",
                icon: Award
              },
              {
                title: "Concrete Specialists",
                desc: "From precision-graded driveways to decorative stamped patios, our concrete crew handles residential and commercial flatwork with expert finishing and proper reinforcement techniques.",
                icon: Shield
              },
              {
                title: "Family Leadership",
                desc: "As a family-owned business, the Rivera family is personally involved in every project. You'll always have a direct line to the owners — no call centers, no runaround.",
                icon: Heart
              }
            ].map((item, i) => (
              <div key={i} className="bg-primary text-primary-foreground p-8 rounded-2xl relative overflow-hidden group hover:bg-primary/95 transition-colors shadow-lg" data-testid={`team-card-${i}`}>
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <item.icon className="w-32 h-32" />
                </div>
                <div className="bg-white text-primary w-12 h-12 rounded-full flex items-center justify-center mb-6 relative z-10 shadow-sm">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">{item.title}</h3>
                <p className="text-primary-foreground/90 leading-relaxed relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-black text-primary mb-4">Proudly Serving McHenry & Lake County</h2>
          <p className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto">
            We serve over 71 cities across McHenry and Lake County, Illinois. From Lakemoor to Crystal Lake, Wauconda to Woodstock — if you're in Northern Illinois, we've got you covered.
          </p>
          <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto mb-8">
            {["McHenry County", "Lake County", "Lakemoor", "Crystal Lake", "McHenry", "Wauconda", "Fox Lake", "Woodstock", "Cary", "Grayslake"].map((area, i) => {
              const slug = area.toLowerCase().replace(/\s+/g, "-");
              const isCounty = area.includes("County");
              const href = isCounty ? "/service-area" : `/service-area/${slug}`;
              return (
                <Link key={i} href={href} className="px-6 py-3 bg-slate-100 rounded-full text-slate-700 font-semibold shadow-sm border border-slate-200 hover:bg-white hover:text-primary transition-colors" data-testid={`area-link-${i}`}>
                  <MapPin className="inline h-4 w-4 mr-1 -mt-0.5" />
                  {area}
                </Link>
              );
            })}
          </div>
          <Link href="/service-area" className="text-primary font-bold hover:underline" data-testid="link-full-service-area">
            View Full Service Area Map →
          </Link>
        </div>
      </section>

      {displayReviews.length > 0 && (
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">What Our Customers Say</h2>
            <p className="text-lg text-slate-600">Real reviews from homeowners and businesses across McHenry and Lake County.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayReviews.map((review, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow" data-testid={`review-card-${i}`}>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed mb-4 text-sm">"{review.body}"</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground">{review.author}</span>
                  <span className="text-xs text-slate-400 font-medium">{review.service}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/testimonials" className="text-primary font-bold hover:underline" data-testid="link-all-reviews">
              Read All Customer Reviews →
            </Link>
          </div>
        </div>
      </section>
      )}

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Whether it's a small repair or a major build, the RCC team is here to help. Call us today for a free, no-obligation estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-3 h-6 w-6" />
                Call (224) 441-5284
              </a>
            </Button>
            <span className="text-white/80 font-bold uppercase tracking-widest text-sm">OR</span>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-black text-xl px-10 h-16 w-full sm:w-auto" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-cta-quote">
                Request a Free Quote
              </a>
            </Button>
          </div>
          <div className="mt-8 text-white/70 text-sm font-medium">
            Based in <strong className="text-white font-bold">Lakemoor, IL</strong> • Serving McHenry & Lake County
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
