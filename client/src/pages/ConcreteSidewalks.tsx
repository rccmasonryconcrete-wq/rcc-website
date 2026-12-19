import { Phone, CheckCircle2, MapPin, Clock, Star, ShieldCheck, HardHat, Hammer, ArrowRight, ChevronDown } from "lucide-react";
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
import walkImg1 from "@assets/Screenshot_2026-03-06_at_9.42.17_AM_1772811763496.webp";
import walkImg2 from "@assets/Screenshot_2026-03-06_at_9.43.24_AM_1772811884218.webp";
import walkImg3 from "@assets/Screenshot_2026-03-06_at_9.43.41_AM_1772811901218.webp";
import { concreteSidewalksFaqItems as faqItems } from "@/data/faqData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { concreteSidewalksQuickAnswer } from "@/data/quickAnswerData";
import { concreteSidewalksHowTo } from "@/data/howToData";
import LearnCallout from "@/components/learn/LearnCallout";

export default function ConcreteSidewalks() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const projectGallery = [walkImg1, walkImg2, walkImg3];
  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO 
        title="Concrete Sidewalks in McHenry County, IL"
        description="Concrete sidewalk installation & replacement in McHenry & Lake County, IL. ADA-compliant, durable walkways for homes & businesses. Free estimates — (224) 441-5284."
        canonical="/concrete-sidewalks"
        faqItems={faqItems}
        serviceSchema={{ name: "Concrete Sidewalk Installation", description: "ADA-compliant concrete sidewalk installation for residential and commercial properties in McHenry and Lake County, Illinois.", url: "/concrete-sidewalks", estimatedCost: "8-14 per square foot", serviceOutput: "ADA-compliant concrete sidewalk installation or replacement", howToSteps: concreteSidewalksHowTo.howToSteps, howToName: concreteSidewalksHowTo.howToName }}
        reviews={getReviewsByService("Concrete Sidewalks")}
      />



      <main>
        <section className="relative py-20 bg-slate-900 text-white">
          <div className="container mx-auto px-4 max-w-5xl text-center">
            <h1 className="text-4xl md:text-6xl font-black mb-6 font-heading">
              Concrete <span className="text-primary">Sidewalks</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Durable, trip-free walkways designed to last through Illinois winters.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-lg px-8 h-16 shadow-xl" asChild>
              <a href="tel:224-441-5284"><Phone className="mr-3 h-6 w-6" /> Free Estimate</a>
            </Button>
          </div>
        </section>

      <QuickAnswerBlock {...concreteSidewalksQuickAnswer} />

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-black text-slate-900 mb-6 font-heading border-l-8 border-primary pl-6">How do we guarantee a great sidewalk finish?</h2>
            <p className="text-lg text-slate-700 leading-relaxed mb-10">
              A great sidewalk finish starts with precision. We don't just pour concrete; we engineer paths. By using fiber-mesh reinforcement and high-PSI mixes, we ensure your sidewalk doesn't settle or crack. Our finishing team uses magnesium floats for a smooth surface before applying a fine-hair broom finish that provides perfect traction while looking clean and professional.
            </p>

            <h2 className="text-3xl font-black text-slate-900 mb-6 font-heading border-l-8 border-primary pl-6">Our Sidewalk Process</h2>
            <div className="space-y-8 mb-16">
              {[
                { t: "Sub-Base Engineering", d: "We excavate 4-6 inches and install compacted stone. This provides the drainage needed to prevent 'frost heave' during Illinois winters." },
                { t: "Forms & Pitching", d: "We set forms with a 1/4\" per foot pitch to ensure water drains away from your building and landscaping, preventing puddles and ice patches." },
                { t: "Reinforced Pouring", d: "We use 4,000 PSI air-entrained concrete with integral fiber reinforcement. This provides 'secondary' reinforcement throughout the entire slab, not just where rebar sits." },
                { t: "Jointing & Finishing", d: "We hand-tool or saw-cut control joints every 5 feet. We finish with a consistent light-broom texture and tool all edges for a crisp, high-end look." }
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
              <h2 className="text-3xl font-black mb-4 font-heading">Get a Sidewalk Quote</h2>
              <p className="text-xl text-slate-300 mb-8">Fast, free estimates delivered within 24-48 hours.</p>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-xl px-10 h-16" asChild>
                <a href="tel:224-441-5284">Call (224) 441-5284</a>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-slate-50 border-t">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl font-black text-center mb-12">Our Sidewalk & Walkway Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projectGallery.map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden shadow-md aspect-video md:aspect-square">
                  <img loading="eager" fetchPriority="high" src={img} alt={["New concrete sidewalk with broom finish installed in Lakemoor IL", "ADA-compliant concrete walkway installation in Crystal Lake IL", "Residential concrete pathway connecting driveway to front entrance in Grayslake IL"][i] || "Concrete sidewalk installation in McHenry County IL"} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Materials We Use</h2>
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We select proven, high-performance materials engineered for Northern Illinois conditions.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "4,000 PSI Concrete", desc: "High-strength air-entrained mix designed to resist the 25–30 annual freeze-thaw cycles and heavy foot traffic common in McHenry and Lake County." },
                { name: "#4 Grade 60 Rebar", desc: "Where reinforcement is warranted — driveway crossings and aprons — #4 Grade 60 rebar set on chairs in the lower third of the slab holds cracks tight, unlike wire mesh that shifts during the pour." },
                { name: "Broom Finish Surface", desc: "A fine-hair broom texture applied during finishing provides excellent slip resistance in wet and icy conditions." },
                { name: "Control Joints", desc: "Saw-cut or hand-tooled every 5 feet to control cracking and create clean, uniform panel lines." },
                { name: "CA-6 Crushed Stone Base", desc: "Compacted aggregate sub-base provides drainage and prevents frost heave — critical for Illinois sidewalks." },
                { name: "Penetrating Sealer", desc: "Applied after curing to reduce water absorption, salt damage, and surface staining for long-term durability." }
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
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Sidewalk Issues We Fix</h2>
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Illinois weather and soil conditions cause specific problems we see — and solve — every day.</p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { issue: "Tree Root Damage", detail: "Roots lift and crack sidewalk panels, creating trip hazards. We remove damaged sections, install root barriers, and pour new concrete." },
                { issue: "Frost Heave", detail: "Freezing soil pushes panels upward, creating uneven surfaces. Proper sub-base preparation and drainage prevent recurrence." },
                { issue: "Settling & Sinking", detail: "Poor compaction or erosion causes sections to drop. We rebuild with engineered sub-base to eliminate future settling." },
                { issue: "ADA Compliance Violations", detail: "Uneven panels, excessive slopes, or missing detectable warnings. We bring walkways up to current ADA standards." },
                { issue: "Surface Spalling", detail: "Salt damage and freeze-thaw cycles cause the top layer to flake off. We replace affected sections with air-entrained concrete." },
                { issue: "Cracked Control Joints", detail: "Improperly spaced or missing joints cause random cracking. We install joints at correct intervals for controlled movement." }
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
            <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for sidewalk projects in McHenry and Lake County.</p>
            <div className="space-y-4">
              {[
                { service: "Standard Residential Sidewalk", range: "$8 - $14/sqft", note: "4-inch thick, broom finish with fiber-reinforced 4,000 PSI concrete" },
                { service: "ADA-Compliant Commercial Walkway", range: "$10 - $14/sqft", note: "Includes detectable warnings, proper slopes, and wider pour" },
                { service: "Sidewalk Section Replacement", range: "$8 - $12/sqft", note: "Remove and replace individual damaged panels" },
                { service: "Decorative Walkway", range: "$12 - $18/sqft", note: "Stamped or colored concrete with premium finish options" },
                { service: "Root Barrier Installation", range: "$5 - $10/linear ft", note: "Added protection for sidewalks near mature trees" }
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
              <p className="text-lg text-slate-600">Everything you need to know about concrete sidewalks.</p>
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
              <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about concrete sidewalks.</p>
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
                  <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Concrete Driveway & Patio Installation</Link></li>
                  <li><Link href="/concrete-steps" className="text-slate-600 hover:text-primary transition-colors">Concrete Step Building & Replacement</Link></li>
                  <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Professional Concrete Repair</Link></li>
                  <li><Link href="/uneven-sidewalk-repair" className="text-slate-600 hover:text-primary transition-colors">Uneven Sidewalk Repair</Link></li>
                  <li><Link href="/commercial-concrete" className="text-slate-600 hover:text-primary transition-colors">Commercial Concrete Services</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
                <ul className="space-y-2">
                  <li><Link href="/service-area/mchenry" className="text-slate-600 hover:text-primary transition-colors">Concrete Sidewalks in McHenry, IL</Link></li>
                  <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Sidewalk Installation in Round Lake</Link></li>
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
      <BuildStandardSection variant="concrete-sidewalks" />

      <ProudlyServingSection serviceName="Concrete Sidewalks" />

      <RelatedReading slugs={["get-concrete-quotes-near-me", "how-to-protect-concrete-from-salt-damage-illinois", "permit-for-concrete-work-illinois"]} />

      <LearnCallout slugs={["cost-estimator", "concrete-curing-timeline"]} />
      <Footer />
    </div>
  );
}
