import { Phone, CheckCircle2, AlertTriangle, Hammer, ShieldAlert, Zap, Construction, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { reviews, getReviewsByService } from "@/data/reviewData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { limestoneInstallationFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { limestoneInstallationQuickAnswer } from "@/data/quickAnswerData";
import { limestoneInstallationHowTo } from "@/data/howToData";

export default function LimestoneInstallation() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Limestone Installation | McHenry & Lake County, IL"
        description="Professional limestone installation for sills, caps, copings, steps, columns, and facades in McHenry & Lake County, IL. Custom cuts & expert craftsmanship. Free estimates — (224) 441-5284."
        canonical="/limestone-installation"
        faqItems={faqItems}
        serviceSchema={{ name: "Limestone Installation & Repair", description: "Professional limestone installation including sills, caps, copings, steps, columns, accents, facades, and custom cuts for residential and commercial buildings across McHenry and Lake County, Illinois.", url: "/limestone-installation", estimatedCost: "Contact for estimate", serviceOutput: "Professionally installed limestone sills, caps, steps, or facade elements", howToSteps: limestoneInstallationHowTo.howToSteps, howToName: limestoneInstallationHowTo.howToName }}
        reviews={getReviewsByService("Limestone Installation")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/limestone_1.webp" alt="Professional limestone installation on residential home in Lake County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Construction className="h-4 w-4" />
              Premium Stone Craftsmanship
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Limestone Installation</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              From elegant sills and caps to grand steps and columns, limestone adds timeless beauty and lasting value to residential and commercial properties. Our expert craftsmen deliver precision installation across McHenry and Lake County.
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

      <QuickAnswerBlock {...limestoneInstallationQuickAnswer} />


      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-xl overflow-hidden shadow-2xl group">
              <img src="/images/limestone_1.webp" alt="Limestone sills and copings on brick building in McHenry County IL" className="w-full aspect-4/3 object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Custom limestone sills, caps, and accents elevate any masonry project</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Choose Limestone for Your Project?
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Indiana limestone has been the premier building stone in America for over 150 years. Its natural beauty, workability, and durability make it the ideal choice for window sills, wall caps, copings, steps, columns, and architectural accents on both residential homes and commercial buildings.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Unlike cast stone or precast concrete, natural limestone develops a beautiful patina over time, is easy to clean and maintain, and can be custom cut to exact specifications. It complements brick, block, and stone masonry perfectly and adds significant value to any property.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Common Limestone Applications:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Window sills — both replacement of deteriorated sills and new installations",
                    "Wall caps and copings to protect the top of masonry walls from water",
                    "Front steps, stoops, and landing platforms for elegant entryways",
                    "Column wraps and pillar caps for porches and architectural features",
                    "Building facade accents, banding, and decorative trim elements"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Installation Process</h2>
            <p className="text-xl text-slate-600">
              Every limestone installation begins with careful planning and ends with precision craftsmanship. Here's how we deliver exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Design & Selection",
                desc: "We work with you to select the right limestone type, finish, and profile for your project. Precise field measurements are taken and detailed shop drawings are created for custom fabrication.",
                icon: Hammer
              },
              {
                title: "2. Custom Cutting & Prep",
                desc: "Each limestone piece is custom cut to exact specifications with proper drip edges, slopes, and profiles. The installation area is prepared with proper substrate, flashing, and waterproofing as needed.",
                icon: ShieldAlert
              },
              {
                title: "3. Installation & Finishing",
                desc: "Limestone pieces are set with high-strength mortar and properly shimmed for level and plumb. Joints are pointed with color-matched mortar and sealed for lasting weather protection.",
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
            Elevate Your Property with Natural Limestone.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Whether you need replacement sills, new steps, or custom architectural elements, our expert masons deliver precision limestone craftsmanship.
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Limestone Types & Finishes</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We work with premium Indiana limestone in a variety of grades, colors, and finishes to match any architectural style.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Indiana Limestone (Select Grade)", desc: "The finest grade with minimal veining and uniform color. Ideal for high-visibility applications like front steps, sills, and facade accents." },
              { name: "Indiana Limestone (Standard Grade)", desc: "Slightly more natural variation in color and veining. An excellent choice for caps, copings, and residential sills at a more accessible price point." },
              { name: "Honed Finish", desc: "Smooth, matte surface achieved by machine grinding. Creates an elegant, refined appearance ideal for sills, caps, and architectural trim." },
              { name: "Rock-Face (Split) Finish", desc: "Rough, natural-looking surface created by splitting the stone. Adds texture and character to steps, walls, and rustic architectural elements." },
              { name: "Thermal Finish", desc: "Textured, slip-resistant surface created by flame treatment. Perfect for steps, treads, and walkways where traction is important." },
              { name: "Custom Profiles & Mouldings", desc: "CNC-cut custom profiles including bullnose, ogee, chamfer, and decorative mouldings for unique architectural details and restoration projects." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Limestone Projects We Handle</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">From simple sill replacements to complete facade installations, we handle every type of limestone project for residential and commercial clients in McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Window Sill Replacement", detail: "Cracked, chipped, or deteriorated limestone and concrete sills replaced with custom-cut Indiana limestone sized to fit your existing openings perfectly." },
              { issue: "Wall Caps & Copings", detail: "Protective limestone caps installed on top of masonry walls, parapets, and garden walls to shed water and prevent freeze-thaw damage to the wall below." },
              { issue: "Front Steps & Stoops", detail: "New limestone steps, treads, and landing platforms for residential and commercial entryways. Thermal finish available for slip resistance in wet conditions." },
              { issue: "Column Caps & Bases", detail: "Custom limestone caps, bases, and wraps for porch columns, pilasters, and decorative pillars that complement your building's architectural style." },
              { issue: "Facade Accents & Banding", detail: "Limestone bands, quoins, keystones, and decorative trim installed on brick and stone facades to add architectural distinction to residential and commercial buildings." },
              { issue: "Historic Limestone Restoration", detail: "Matching and replacing damaged limestone elements on historic buildings using traditional profiles and stone grades to maintain architectural authenticity." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Honest, upfront pricing for limestone installation in McHenry and Lake County. Every project includes a free on-site estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Window Sill Replacement (per sill)", range: "$300 - $800", note: "Custom-cut Indiana limestone sized to your opening" },
              { service: "Wall Caps & Copings (per linear foot)", range: "$40 - $90", note: "Including removal of old cap and new mortar setting" },
              { service: "Limestone Steps (per tread)", range: "$500 - $1,500", note: "Custom thermal-finished treads with proper slope" },
              { service: "Column Caps & Bases", range: "$400 - $1,200 each", note: "Custom profiles sized to your existing columns" },
              { service: "Facade Accent Installation", range: "$2,000 - $10,000", note: "Banding, quoins, and decorative elements per project" },
              { service: "Complete Limestone Package", range: "$5,000 - $25,000+", note: "Full sill, cap, and accent installation for entire building" }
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
            <p className="text-lg text-slate-600">Everything you need to know about limestone installation.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about limestone installation.</p>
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
                <li><Link href="/stone-masonry" className="text-slate-600 hover:text-primary transition-colors">Natural Stone Masonry</Link></li>
                <li><Link href="/brick-veneer" className="text-slate-600 hover:text-primary transition-colors">Brick Veneer Installation & Repair</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Repair & Restoration</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Cary, IL</Link></li>
                <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Limestone Installation in Round Lake</Link></li>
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
      <ProudlyServingSection serviceName="Limestone Installation" />

      <Footer />
    </div>
  );
}