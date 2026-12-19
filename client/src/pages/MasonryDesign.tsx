import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Palette, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { masonryDesignFaqItems as faqItems } from "@/data/faqData";

export default function MasonryDesign() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Masonry Design Services | McHenry & Lake County, IL"
        description="Custom masonry design services for residential and commercial projects in McHenry & Lake County, IL. Design consultation, material selection, pattern layout. Free estimates — (224) 441-5284."
        canonical="/masonry-design"
        faqItems={faqItems}
        serviceSchema={{ name: "Masonry Design", description: "Professional masonry design consultation including material selection, pattern layout, color schemes, and architectural coordination for residential and commercial projects across McHenry and Lake County, Illinois.", url: "/masonry-design" }}
        reviews={getReviewsByService("Masonry Design")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/masonry_design_1.webp" alt="Custom masonry design project with brick and stone patterns in Lake County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Palette className="h-4 w-4" />
              Custom Masonry Design
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Masonry Design</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From material selection to pattern layout and color coordination, our design consultation transforms your vision into a detailed masonry plan for residential and commercial projects across McHenry and Lake County.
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


      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <img src="/images/masonry_design_1.webp" alt="Masonry design consultation with brick and stone samples in McHenry County" className="w-full aspect-4/3 object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Custom masonry design with coordinated brick patterns, stone accents, and color schemes</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Professional Masonry Design Matters
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Great masonry starts with great design. The right combination of materials, patterns, and colors can transform a standard project into a stunning architectural feature that adds lasting value to your property.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our design consultation ensures that every brick, stone, and mortar joint is planned before construction begins — eliminating costly mistakes and ensuring your finished project matches your vision exactly, whether it's a residential home or commercial building.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  What Our Design Service Includes:
                </h3>
                <ul className="space-y-3">
                  {[
                    "On-site consultation to understand your vision, style, and budget requirements",
                    "Material samples and selection guidance for brick, stone, and mortar colors",
                    "Pattern layout planning including bond patterns, accent bands, and transitions",
                    "Color scheme coordination to complement your existing architecture and landscaping",
                    "Architectural coordination with builders, architects, and landscape designers"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Design Process</h2>
            <p className="text-xl text-slate-600">
              We guide you through every step from initial concept to final construction-ready design, ensuring your masonry project is planned for perfection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Consultation & Vision",
                desc: "We meet at your property to discuss your goals, review the existing architecture, and understand your design preferences. We photograph the site, take measurements, and establish the project scope and budget.",
                icon: Hammer
              },
              {
                title: "2. Material Selection & Planning",
                desc: "We present brick, stone, and mortar samples that match your vision. We create pattern layouts showing bond types, accent details, and color combinations. You see exactly how the finished project will look before work begins.",
                icon: ShieldAlert
              },
              {
                title: "3. Design Finalization",
                desc: "We finalize the complete design package including material specifications, pattern drawings, and construction details. We coordinate with any other contractors involved and prepare everything needed for a flawless installation.",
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
            Bring Your Masonry Vision to Life.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Great design is the foundation of every great masonry project. Schedule a consultation and let us help you plan the perfect result.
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Design Options & Materials</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We work with a wide range of masonry materials and design techniques to create custom solutions for every project style and budget.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Brick Selection & Patterns", desc: "Choose from hundreds of brick colors, textures, and sizes. We design bond patterns including running bond, herringbone, basket weave, and custom layouts." },
              { name: "Natural Stone Design", desc: "Limestone, bluestone, fieldstone, and flagstone designs for walls, facades, walkways, and accent features that complement any architectural style." },
              { name: "Mortar Color Matching", desc: "Custom mortar color selection to complement or contrast with your chosen brick or stone, dramatically affecting the overall appearance of the finished work." },
              { name: "Accent & Detail Design", desc: "Soldier courses, rowlock sills, corbels, arches, and decorative bands that add architectural interest and distinguish your project from standard construction." },
              { name: "Veneer & Facade Planning", desc: "Thin brick and stone veneer designs for interior and exterior applications, including layout planning for fireplace surrounds, accent walls, and building facades." },
              { name: "Landscape Integration", desc: "Masonry design that coordinates with hardscaping, retaining walls, and landscape architecture for a cohesive property-wide aesthetic." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Design Challenges We Solve</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Every masonry project has unique design considerations. Here are the challenges we help homeowners and commercial property owners navigate most often.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Matching Existing Masonry", detail: "When adding to or repairing an existing structure, we source matching brick, stone, and mortar to ensure new work blends seamlessly with the original construction." },
              { issue: "Material Selection Overwhelm", detail: "With hundreds of options available, choosing the right combination can be paralyzing. We narrow the field based on your style, architecture, and budget to simplify the decision." },
              { issue: "Coordinating With Other Trades", detail: "Masonry design must integrate with framing, roofing, windows, and landscaping. We coordinate with all trades to ensure the design works structurally and aesthetically." },
              { issue: "Budget vs. Aesthetics Balance", detail: "We design solutions that maximize visual impact within your budget — using accent details, pattern variation, and strategic material placement for the best value." },
              { issue: "Code & Structural Requirements", detail: "Masonry design must meet local building codes for structural capacity, fire resistance, and moisture management. We ensure every design is compliant and buildable." },
              { issue: "Commercial Branding Integration", detail: "For commercial projects, we incorporate brand colors, signage placement, and corporate identity into the masonry design for a cohesive building exterior." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Honest, upfront pricing for masonry design services in McHenry and Lake County. Design fees are often credited toward construction costs.</p>
          <div className="space-y-4">
            {[
              { service: "Initial Design Consultation", range: "$200 - $500", note: "On-site visit, measurements, style discussion, and preliminary recommendations" },
              { service: "Material Selection Package", range: "$300 - $800", note: "Sample sourcing, color coordination, and material specification document" },
              { service: "Pattern & Layout Design", range: "$500 - $1,500", note: "Detailed bond pattern drawings, accent placement, and elevation sketches" },
              { service: "Full Residential Design Package", range: "$1,000 - $3,000", note: "Complete design with materials, patterns, details, and construction specs" },
              { service: "Commercial Design Package", range: "$2,500 - $8,000", note: "Full architectural coordination, code compliance, and detailed specifications" },
              { service: "Design-Build Package", range: "Credited toward build", note: "Design fee applied as credit when RCC performs the construction" }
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
            <p className="text-lg text-slate-600">Everything you need to know about masonry design services.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about masonry design.</p>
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
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation & Repair</Link></li>
                <li><Link href="/stone-masonry" className="text-slate-600 hover:text-primary transition-colors">Natural Stone Masonry</Link></li>
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped & Decorative Concrete</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Cary, IL</Link></li>
                <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Masonry Design in Round Lake</Link></li>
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
      <ProudlyServingSection serviceName="Masonry Design" />

      <Footer />
    </div>
  );
}