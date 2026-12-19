import { Phone, CheckCircle2, MapPin, Clock, Star, ShieldCheck, HardHat, Hammer, ArrowRight, MoveDown, ChevronDown } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/RelatedReading";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import BuildStandardSection from "@/components/BuildStandardSection";
import { reviews, getReviewsByService } from "@/data/reviewData";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import stepImg1 from "@assets/Screenshot_2026-03-06_at_9.42.17_AM_1772811888863.webp";
import { concreteStepsFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { concreteStepsQuickAnswer } from "@/data/quickAnswerData";
import { concreteStepsHowTo } from "@/data/howToData";

export default function ConcreteSteps() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const projectGallery = [stepImg1];
  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Concrete Steps in McHenry County, IL"
        description="Concrete step installation & repair in McHenry & Lake County, IL. Slip-resistant, code-compliant stairs. Licensed concrete contractor. Call (224) 441-5284."
        canonical="/concrete-steps"
        faqItems={faqItems}
        serviceSchema={{ name: "Concrete Steps & Stoops", description: "Concrete step installation, repair, and replacement with slip-resistant finishes in McHenry and Lake County, Illinois.", url: "/concrete-steps", estimatedCost: "Contact for estimate", serviceOutput: "Code-compliant concrete steps with proper footings and reinforcement", howToSteps: concreteStepsHowTo.howToSteps, howToName: concreteStepsHowTo.howToName }}
        reviews={getReviewsByService("Concrete Steps")}
      />



      <main>
        <section className="relative py-20 bg-slate-900 text-white">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h1 className="text-4xl md:text-6xl font-black mb-6 font-heading">
              <span className="text-primary">Concrete Steps</span> & Stairs
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Safe, durable, and beautiful concrete stair solutions for your home or business.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-8 h-16 shadow-xl" asChild>
              <a href="tel:224-441-5284"><Phone className="mr-3 h-6 w-6" /> Free Estimate</a>
            </Button>
          </div>
        </section>

      <QuickAnswerBlock {...concreteStepsQuickAnswer} />

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-black text-slate-900 mb-6 font-heading border-l-8 border-primary pl-6">How do we guarantee a perfect stair finish?</h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-10">
              Steps are the most visible part of many concrete projects. We guarantee a great finish by using custom-built wood forms that ensure every riser is identical in height (to within 1/8th of an inch). We 'vibrate' the concrete during the pour to eliminate air pockets (honeycombing) on the face of the steps. Finally, we hand-tool the 'nose' of every step for a smooth, rounded edge that looks beautiful and resists chipping.
            </p>

            <h2 className="text-3xl font-black text-slate-900 mb-6 font-heading border-l-8 border-primary pl-6">Our Stair Rebuilding Process</h2>
            <div className="space-y-8 mb-16">
              {[
                { t: "Structural Demolition", d: "We remove the old stairs down to the frost line. If needed, we install concrete piers or 'pins' into the foundation to prevent the new stairs from pulling away from the house." },
                { t: "Precision Forming", d: "We build heavy-duty forms using 2x8 or 2x10 lumber. We calculate the exact 'rise and run' to ensure your stairs are comfortable to walk on and meet all local building codes." },
                { t: "Consolidated Pouring", d: "We use a low-slump concrete mix (less water) to ensure the steps are dense and strong. We use internal vibration to ensure the concrete is packed tight against the forms for a smooth face." },
                { t: "Detail Finishing", d: "Once the concrete 'sets up', we remove the riser forms and hand-finish the face of the steps. We apply a slip-resistant texture to the treads and a protective sealer." }
              ].map((step, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary text-white font-black rounded-full flex items-center justify-center text-xl shadow-lg">{i+1}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-slate-900">{step.t}</h3>
                    <p className="text-slate-600">{step.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 rounded-3xl p-10 text-white text-center shadow-2xl">
              <h2 className="text-3xl font-black mb-4 font-heading">Need a Quote Fast?</h2>
              <p className="text-xl text-slate-300 mb-8">We can provide a quote for your concrete steps within 24-48 hours.</p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-xl px-10 h-16" asChild>
                <a href="tel:224-441-5284">Call (224) 441-5284</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-50 border-t">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl font-black text-center mb-12">Our Concrete Step Projects</h2>
            <div className="max-w-4xl mx-auto">
              {projectGallery.map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden shadow-md aspect-video">
                  <img loading="eager" fetchPriority="high" src={img} alt={["New concrete steps and stoop installed at home in Lakemoor IL", "Concrete porch step replacement with rebar reinforcement in Crystal Lake IL", "Front entry concrete steps with handrail in McHenry County IL"][i] || "Concrete step installation in Lake County IL"} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We use commercial-grade materials engineered for the demands of Northern Illinois stairwork.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "4,000 PSI Concrete", desc: "Low-slump, air-entrained mix that provides dense, durable steps resistant to freeze-thaw damage and salt exposure." },
                { name: "Grade 60 Steel Rebar", desc: "#4 Grade 60 rebar placed throughout the stair structure ties the steps to the foundation and prevents shifting or separation." },
                { name: "Non-Slip Broom Finish", desc: "Medium broom texture applied to all treads provides reliable traction in wet and icy conditions year-round." },
                { name: "Form Liners", desc: "Precision-cut lumber forms ensure uniform riser heights and clean, professional edges on every step." },
                { name: "Concrete Vibrator", desc: "Internal vibration eliminates air pockets (honeycombing) for a smooth, defect-free step face after form removal." },
                { name: "Penetrating Sealer", desc: "High-quality sealer applied after curing reduces water absorption and protects against salt and freeze-thaw cycles." }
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
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Step Repairs We Handle</h2>
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">These are the most frequent concrete step problems we solve for homeowners across McHenry and Lake County.</p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { issue: "Crumbling Edges & Nosings", detail: "Freeze-thaw cycles and salt exposure cause step edges to deteriorate. We rebuild with dense, low-slump concrete and rounded bullnose edges." },
                { issue: "Steps Settling Away from House", detail: "Frost heave pushes steps away from the foundation. We excavate to the frost line, pour proper footings, and pin steps to the foundation wall." },
                { issue: "Uneven Tread Heights", detail: "Non-uniform risers create a trip hazard and fail code inspection. We rebuild with precision forms to within 1/8-inch tolerance." },
                { issue: "Handrail Anchoring Issues", detail: "Loose or improperly anchored railings compromise safety. We set post sleeves during the pour for the strongest possible connection." },
                { issue: "Surface Spalling & Flaking", detail: "Deicing salt and poor finishing cause the top layer to peel. We tear out and repour with air-entrained concrete and proper sealing." },
                { issue: "Structural Cracking", detail: "Deep cracks through the step body indicate foundation movement or inadequate reinforcement. Full tear-out and rebuild is the lasting solution." }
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
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent investment guidance for concrete step projects in the McHenry and Lake County area.</p>
            <div className="space-y-4">
              {[
                { service: "Front Entry Steps (3-5 risers)", range: "$1,200 - $2,500", note: "Full tear-out and rebuild with rebar, footings, and sealer" },
                { service: "Side/Back Entry Steps (2-4 risers)", range: "$800 - $1,800", note: "Standard rebuild with proper drainage and non-slip finish" },
                { service: "Large Staircase (6+ risers)", range: "$2,500 - $3,000+", note: "Extended stair runs with landings and handrail anchoring" },
                { service: "Step Overlay / Resurfacing", range: "$500 - $1,200", note: "Bonded overlay on structurally sound existing steps" },
                { service: "Handrail Post Installation", range: "$150 - $400/post", note: "Cast-in-place sleeves or drilled anchors for railing attachment" }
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
              <p className="text-lg text-slate-600">Everything you need to know about concrete steps.</p>
            </div>
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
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
              <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about concrete steps.</p>
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
                <a href="tel:224-441-5284">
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
                  <li><Link href="/concrete-sidewalks" className="text-slate-600 hover:text-primary transition-colors">Concrete Sidewalk Installation</Link></li>
                  <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Concrete Repair</Link></li>
                  <li><Link href="/stair-repair" className="text-slate-600 hover:text-primary transition-colors">Stair Repair & Rebuilding</Link></li>
                  <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair & Restoration</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
                <ul className="space-y-2">
                  <li><Link href="/service-area/woodstock" className="text-slate-600 hover:text-primary transition-colors">Concrete Steps in Woodstock, IL</Link></li>
                  <li><Link href="/service-area/lake-zurich" className="text-slate-600 hover:text-primary transition-colors">Concrete Step Installation in Lake Zurich</Link></li>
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
      </main>
      <BuildStandardSection variant="concrete-steps" />

      <ProudlyServingSection serviceName="Concrete Steps" />

      <RelatedReading slugs={["concrete-crack-repair-near-me", "what-causes-cracks-in-concrete", "how-to-protect-concrete-from-salt-damage-illinois"]} />

      <Footer />
    </div>
  );
}
