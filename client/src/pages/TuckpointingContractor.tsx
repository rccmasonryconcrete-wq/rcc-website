import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Building2, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { tuckpointingContractorFaqItems as faqItems } from "@/data/faqData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function TuckpointingContractor() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Tuckpointing Contractor | McHenry & Lake County, IL"
        description="Licensed tuckpointing contractor serving McHenry & Lake County, IL. Expert mortar joint repair & brick restoration for homes and commercial buildings. 15 years experience. (224) 441-5284."
        canonical="/tuckpointing-contractor"
        faqItems={faqItems}
        serviceSchema={{ name: "Tuckpointing Contractor Services", description: "Licensed tuckpointing contractor providing expert mortar joint repair, brick restoration, and tuckpointing services for residential and commercial buildings in McHenry and Lake County, Illinois.", url: "/tuckpointing-contractor" }}
        reviews={getReviewsByService("Tuckpointing")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/tuckpointing_brick_2.webp" alt="Tuckpointing contractor repairing mortar joints on brick home in Lakemoor IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Building2 className="h-4 w-4" />
              15 Years of Tuckpointing Excellence
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Tuckpointing <span>Contractor</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              RCC Masonry & Concrete is McHenry and Lake County's trusted tuckpointing contractor. With 15 years of experience in mortar joint repair, brick restoration, and masonry maintenance, we protect your brick building from Northern Illinois weather damage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur font-bold text-lg px-8 h-14" asChild>
                <a href="#why-rcc" data-testid="btn-hero-learn">
                  Why Choose RCC?
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="why-rcc" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 border-4 border-primary/20 z-10 rounded-xl pointer-events-none group-hover:border-primary/40 transition-colors"></div>
              <img src="/images/tuckpointing_brick_3.webp" alt="Freshly tuckpointed mortar joints on brick wall in Crystal Lake IL" className="w-full aspect-4/3 object-cover" loading="lazy" decoding="async" width="600" height="450" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Precision tuckpointing repair that restores and protects your brickwork</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Choose RCC as Your Tuckpointing Contractor
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Tuckpointing is not a DIY project or a job for a general handyman. Improper mortar removal damages brick. Wrong mortar mix causes premature failure. Poor joint finishing looks terrible and doesn't seal properly. You need a contractor who specializes in masonry — not one who does it occasionally between other jobs.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                RCC has performed thousands of tuckpointing repair projects across McHenry and Lake County. We understand the specific mortar formulations, joint profiles, and techniques that deliver lasting results in Northern Illinois conditions.
              </p>
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                  What Sets Us Apart:
                </h3>
                <ul className="space-y-3">
                  {[
                    "15 years of dedicated masonry and tuckpointing experience",
                    "Custom mortar color matching for invisible repairs",
                    "Proper mortar removal depth (3/4\" minimum) — never shortcuts",
                    "Licensed, insured, and fully bonded",
                    "Free on-site assessments with honest recommendations",
                    "Residential and commercial tuckpointing expertise"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0">
                        <Zap className="h-3 w-3" />
                      </div>
                      <span className="font-medium text-slate-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Tuckpointing Process</h2>
            <p className="text-xl text-slate-600">
              Proper tuckpointing is a multi-step process that requires skill, patience, and the right materials. Here's how we do it.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Inspection & Prep",
                desc: "We inspect all mortar joints, identify areas of deterioration, check for underlying issues (failed lintels, drainage problems), and prepare a detailed scope. We protect surrounding surfaces and set up dust containment.",
                icon: Hammer
              },
              {
                title: "2. Mortar Removal & Repair",
                desc: "We remove deteriorated mortar to a minimum 3/4\" depth using grinders and hand tools — never just skim-coating over bad joints. Fresh mortar is custom-mixed to match your existing color and packed in lifts for maximum bond strength.",
                icon: ShieldAlert
              },
              {
                title: "3. Finishing & Protection",
                desc: "We tool each joint to match the existing profile (concave, v-joint, flush, etc.), clean all residue from brick faces, and apply waterproofing sealant when appropriate. The result is tuckpointing that looks original and lasts 25-30 years.",
                icon: CheckCircle2
              }
            ].map((step, i) => (
              <div key={i} className="bg-primary text-primary-foreground border border-primary-foreground/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-primary/95 transition-colors shadow-lg">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                  <step.icon className="w-32 h-32" />
                </div>
                <div className="bg-white text-primary w-12 h-12 rounded-full flex items-center justify-center mb-6 relative z-10 font-black text-xl shadow-sm">
                  {i + 1}
                </div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">{step.title}</h3>
                <p className="text-primary-foreground/90 leading-relaxed relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Tuckpointing Pricing</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent tuckpointing costs in McHenry and Lake County.</p>
          <div className="space-y-4">
            {[
              { service: "Residential Tuckpointing", range: "$8 - $12/sqft", note: "Standard mortar joint repair on homes and residential buildings." },
              { service: "Commercial Tuckpointing", range: "$10 - $18/sqft", note: "Multi-story and commercial buildings requiring scaffolding or lifts." },
              { service: "Chimney Tuckpointing", range: "$800 - $2,500", note: "Complete mortar joint repair on residential and commercial chimneys." },
              { service: "Brick Replacement (with tuckpointing)", range: "$15 - $30/sqft", note: "Damaged brick removal, matching, and reinstallation." },
              { service: "Waterproofing (add-on)", range: "$3 - $6/sqft", note: "Penetrating sealant applied after tuckpointing for extra protection." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <h3 className="font-bold text-slate-900">{item.service}</h3>
                  <p className="text-slate-500 text-sm">{item.note}</p>
                </div>
                <div className="mt-2 sm:mt-0 text-primary font-black text-xl whitespace-nowrap">{item.range}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm mt-8">Prices vary based on joint condition, building height, and access. Contact us for a free on-site estimate.</p>
        </div>
      </section>

      <ProudlyServingSection serviceName="Tuckpointing" />

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Your Brick Deserves a Specialist.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Don't trust your brickwork to someone who does tuckpointing on the side. Call RCC — tuckpointing and masonry is all we do, and we do it right.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call">
                <Phone className="mr-3 h-6 w-6" />
                Call (224) 441-5284
              </a>
            </Button>
            <span className="text-white/80 font-bold uppercase tracking-widest text-sm">OR</span>
            <div className="text-white text-lg font-medium text-left">
              Based in <strong className="font-black">Lakemoor, IL</strong><br />
              RCC Masonry & Concrete
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Common questions about hiring a tuckpointing contractor.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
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
          <div className="mt-12 p-8 bg-primary/10 border border-primary/20 rounded-xl text-center">
            <h3 className="text-xl font-bold text-foreground mb-3">Still Have Questions?</h3>
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to discuss your tuckpointing needs.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284" data-testid="btn-faq-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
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
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing Services</Link></li>
                <li><Link href="/brick-building-repair" className="text-slate-600 hover:text-primary transition-colors">Brick Building Repair</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair</Link></li>
                <li><Link href="/commercial-masonry-contractor" className="text-slate-600 hover:text-primary transition-colors">Commercial Masonry Contractor</Link></li>
                <li><Link href="/apartment-building-masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Apartment Building Masonry</Link></li>
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">All Masonry Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/crystal-lake" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing in Crystal Lake, IL</Link></li>
                <li><Link href="/service-area/woodstock" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing in Woodstock, IL</Link></li>
                <li><Link href="/service-area/grayslake" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing in Grayslake, IL</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Get Started</h3>
              <ul className="space-y-2">
                <li><a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary transition-colors">Get a Free Estimate</a></li>
                <li><Link href="/" className="text-slate-600 hover:text-primary transition-colors">RCC Masonry & Concrete Home</Link></li>
                <li><Link href="/testimonials" className="text-slate-600 hover:text-primary transition-colors">Read Customer Reviews</Link></li>
                <li><Link href="/blog/signs-brick-building-needs-tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Signs Your Building Needs Tuckpointing</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <LearnCallout slugs={["tuckpointing-quiz", "freeze-thaw"]} />
      <Footer />
    </div>
  );
}
