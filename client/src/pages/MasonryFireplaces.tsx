import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Flame, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { masonryFireplacesFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { masonryFireplacesQuickAnswer } from "@/data/quickAnswerData";
import { masonryFireplacesHowTo } from "@/data/howToData";

export default function MasonryFireplaces() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Masonry Fireplaces | McHenry & Lake County, IL"
        description="Custom masonry fireplaces, fire pits, firebox repair & hearth construction in McHenry & Lake County, IL. Residential & commercial. Licensed contractor. Free estimates — (224) 441-5284."
        canonical="/masonry-fireplaces"
        faqItems={faqItems}
        serviceSchema={{ name: "Masonry Fireplaces & Fire Pits", description: "Custom indoor and outdoor masonry fireplace construction, fire pit installation, firebox repair, and hearth building for residential and commercial properties across McHenry and Lake County, Illinois.", url: "/masonry-fireplaces", estimatedCost: "3000-20000+", serviceOutput: "Custom masonry fireplace, fire pit, or hearth installation", howToSteps: masonryFireplacesHowTo.howToSteps, howToName: masonryFireplacesHowTo.howToName }}
        reviews={getReviewsByService("Masonry Fireplaces")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/masonry_fireplace_1.webp" alt="Custom masonry fireplace built by RCC in McHenry County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Flame className="h-4 w-4" />
              Indoor & Outdoor Fireplaces
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Custom <span>Masonry Fireplaces</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From stunning indoor fireplaces to backyard fire pits and outdoor living spaces, our expert masons build custom masonry fireplace installations for homes and commercial properties across McHenry and Lake County.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...masonryFireplacesQuickAnswer} />


      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <img src="/images/masonry_fireplace_1.webp" alt="Masonry fireplace construction with natural stone in Lake County IL" className="w-full aspect-4/3 object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Custom-built masonry fireplaces designed for beauty and lasting performance</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Choose a Masonry Fireplace?
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                A masonry fireplace is the gold standard in home heating and outdoor ambiance. Built with real brick, stone, and firebrick, these fireplaces radiate heat evenly, last for generations, and add significant value to your property.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Whether you want a traditional indoor wood-burning fireplace, a modern gas-insert surround, or an outdoor fireplace and fire pit for entertaining, our skilled masons design and build every project from the ground up — for both residential and commercial properties.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs Your Fireplace Needs Repair:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Cracked or crumbling firebrick inside the firebox",
                    "Damaged mortar joints on the fireplace surround or chimney",
                    "Smoke entering the room instead of drafting up the chimney",
                    "Visible gaps between the firebox and the surrounding masonry",
                    "Water stains or moisture damage around the hearth area"
                  ].map((sign, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0">
                        <Zap className="h-3 w-3" />
                      </div>
                      <span className="font-medium text-slate-700">{sign}</span>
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Build Process</h2>
            <p className="text-xl text-slate-600">
              Every masonry fireplace is custom-engineered from foundation to flue, built to code, and finished to your exact specifications.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Design & Foundation",
                desc: "We start with a thorough site evaluation and design consultation. For indoor fireplaces, we engineer the proper foundation and footing. For outdoor builds, we prepare the base and ensure proper drainage and clearance from structures.",
                icon: Hammer
              },
              {
                title: "2. Firebox Construction",
                desc: "The firebox is built with high-temperature firebrick and refractory mortar rated for direct flame contact. We size the firebox for optimal heat output and proper draft, ensuring safe and efficient operation for years to come.",
                icon: ShieldAlert
              },
              {
                title: "3. Chimney & Finishing",
                desc: "We construct the chimney or flue system with proper liner, cap, and spark arrestor. The exterior is finished with your choice of natural stone, brick, or manufactured veneer, topped with a custom mantel and hearth.",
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
                <p className="text-primary-foreground/90 leading-relaxed relative z-10">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">
            Build the Fireplace of Your Dreams.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Whether it's a cozy indoor hearth or a stunning outdoor fire feature, our expert masons bring your vision to life with lasting craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call">
                <Phone className="mr-3 h-6 w-6" />
                Call (224) 441-5284
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Every fireplace project uses premium materials selected for heat resistance, structural integrity, and visual beauty.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Firebrick & Refractory Mortar", desc: "High-temperature rated firebrick and refractory mortar designed to withstand direct flame exposure without cracking or deteriorating." },
              { name: "Natural Stone Veneer", desc: "Fieldstone, limestone, and ledgestone options for fireplace surrounds — each hand-selected for color consistency and structural fit." },
              { name: "Clay & Stainless Flue Liners", desc: "Code-compliant clay tile or stainless steel chimney liners that protect the chimney structure and ensure proper draft." },
              { name: "Concrete Hearth & Mantel", desc: "Custom-poured or precast concrete hearths and mantels finished to your specifications — from rustic to contemporary." },
              { name: "Chimney Caps & Spark Arrestors", desc: "Stainless steel or copper chimney caps with integrated spark arrestors to protect against moisture, animals, and fire hazards." },
              { name: "Type S & Type N Mortar", desc: "Structural-grade mortar for load-bearing fireplace construction and standard-grade mortar for veneer and finishing applications." }
            ].map((mat, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-900 text-lg mb-2">{mat.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{mat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Fireplace Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Masonry fireplaces require expert maintenance. Here are the most common issues we repair for homeowners and businesses in McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Cracked or Deteriorated Firebrick", detail: "Years of extreme heat cycles cause firebrick to crack, spall, and crumble. We replace damaged firebrick to restore firebox integrity and prevent chimney fires." },
              { issue: "Damaged Firebox Mortar Joints", detail: "Refractory mortar breaks down over time from heat stress. We repoint firebox joints with high-temperature mortar rated for direct flame contact." },
              { issue: "Chimney Draft Problems", detail: "Poor draft causes smoke to enter the room. We diagnose flue sizing, damper operation, and chimney height issues to restore proper airflow." },
              { issue: "Cracked Chimney Flue Liner", detail: "A cracked flue liner is a serious fire hazard. We reline chimneys with clay tile or stainless steel liners to meet current safety codes." },
              { issue: "Water Damage & Efflorescence", detail: "Moisture penetration causes white mineral deposits, spalling brick, and interior water stains. We waterproof and repair the chimney structure." },
              { issue: "Outdoor Fireplace Settling & Cracks", detail: "Outdoor fireplaces and fire pits settle and crack from freeze-thaw cycles. We repair foundations, rebuild walls, and restore structural stability." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="w-2 bg-primary rounded-full shrink-0"></div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{item.issue}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Cost Expectations</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Honest, upfront pricing for masonry fireplace projects in McHenry and Lake County. Every project includes a free on-site estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Firebox Repair & Repointing", range: "$500 - $1,500", note: "Firebrick replacement and refractory mortar repointing" },
              { service: "Indoor Fireplace Construction", range: "$5,000 - $15,000", note: "Full masonry fireplace with chimney, hearth, and surround" },
              { service: "Outdoor Fireplace Build", range: "$4,000 - $12,000", note: "Custom outdoor fireplace with stone or brick finish" },
              { service: "Fire Pit Construction", range: "$1,500 - $5,000", note: "Built-in masonry fire pit with seating wall options" },
              { service: "Chimney Relining", range: "$1,200 - $3,500", note: "Clay tile or stainless steel flue liner installation" },
              { service: "Hearth & Mantel Installation", range: "$800 - $3,000", note: "Custom stone, brick, or concrete hearth and mantel" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <h3 className="font-bold text-slate-900">{item.service}</h3>
                  <p className="text-slate-500 text-sm">{item.note}</p>
                </div>
                <div className="mt-2 sm:mt-0 text-primary font-black text-xl">{item.range}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 text-sm mt-8">Prices are estimates and vary based on project scope, materials, and site conditions. Contact us for a free, no-obligation quote.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Everything you need to know about masonry fireplaces and fire pits.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any questions about masonry fireplaces and fire pits.</p>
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
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Related Services</h3>
              <ul className="space-y-2">
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair & Restoration</Link></li>
                <li><Link href="/stone-masonry" className="text-slate-600 hover:text-primary transition-colors">Stone Masonry Services</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation & Repair</Link></li>
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete Patios</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Cary, IL</Link></li>
                <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Fireplace Builder in Round Lake</Link></li>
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
      <ProudlyServingSection serviceName="Masonry Fireplaces" />

      <Footer />
    </div>
  );
}