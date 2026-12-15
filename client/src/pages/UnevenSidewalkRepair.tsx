import { Phone, AlertTriangle, ShieldAlert, Zap, ChevronDown, Hammer, Wrench } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";
import logoImage from "@assets/rcc-logo_1772650162043.webp";
import { unevenSidewalkRepairFaqItems as faqItems } from "@/data/faqData";

export default function UnevenSidewalkRepair() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Uneven Sidewalk Repair in McHenry & Lake County, IL"
        description="Tripping hazard from lifted or uneven sidewalks? Expert uneven sidewalk repair in McHenry & Lake County, IL. Leveling, panel replacement & root barriers. Free estimates — (224) 441-5284."
        canonical="/uneven-sidewalk-repair"
        faqItems={faqItems}
        serviceSchema={{ name: "Uneven Sidewalk Repair", description: "Professional repair of uneven, lifted, and settling sidewalks including foam leveling, panel replacement, and root barriers in McHenry and Lake County, Illinois.", url: "/uneven-sidewalk-repair" }}
        reviews={getReviewsByService("Concrete Sidewalks")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10"></div>
          <div className="w-full h-full bg-gradient-to-br from-gray-700/40 to-slate-900/60"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <AlertTriangle className="h-4 w-4" />
              Tripping Hazard & Liability Risk
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg" data-testid="text-page-title">
              Uneven Sidewalk Repair <span className="text-primary">in McHenry & Lake County</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Lifted, sunken, or heaved sidewalk panels are tripping hazards and liability risks for homeowners. RCC Masonry & Concrete levels, replaces, and reinforces sidewalk sections to eliminate hazards and bring your walkways up to code.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284 Now</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6" data-testid="text-causes-heading">
            What Causes Sidewalks to Become Uneven?
          </h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Sidewalks in Northern Illinois face a constant battle against nature. Tree roots pushing upward from below, frost heave from our brutal freeze-thaw cycles, soil erosion from water runoff, and natural settling all conspire to push sidewalk panels out of alignment — creating dangerous steps and lips between sections.
          </p>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Our heavy clay soils make the problem worse. Clay swells dramatically when wet and shrinks when dry, creating a pumping action beneath the concrete that lifts panels in winter and drops them in summer. Without proper sub-base engineering, this cycle gradually pushes panels further and further out of level.
          </p>

          <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg mb-12">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
              <AlertTriangle className="h-5 w-5" />
              Signs Your Sidewalk Needs Repair:
            </h3>
            <ul className="space-y-3">
              {[
                "Raised edges or lips between adjacent sidewalk panels",
                "Panels that have sunk below the level of their neighbors",
                "Visible tree root bumps pushing concrete upward",
                "Cracks running across panels from heaving or settling stress",
                "Water pooling on or near sidewalk surfaces after rain",
                "Municipal violation notice requiring sidewalk repair"
              ].map((sign, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary shrink-0"><Zap className="h-3 w-3" /></div>
                  <span className="font-medium text-slate-700">{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6 text-center" data-testid="text-urgency-heading">
            Why Uneven Sidewalks Are a Serious Problem
          </h2>
          <p className="text-lg text-slate-600 mb-12 text-center max-w-3xl mx-auto">
            Beyond the obvious tripping risk, uneven sidewalks create legal, financial, and safety concerns for property owners.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Personal Injury Liability", detail: "Illinois homeowners are legally responsible for maintaining adjacent sidewalks. If someone trips on your uneven sidewalk and is injured, you may be held liable for medical costs, lost wages, and damages." },
              { issue: "Municipal Code Violations", detail: "Many McHenry and Lake County municipalities issue violation notices when sidewalk panels are more than 1/2 inch out of level. Failure to repair can result in fines and the municipality billing you for the work." },
              { issue: "ADA Accessibility Issues", detail: "Uneven sidewalks create barriers for wheelchair users, people with walkers, and those with mobility challenges. This is especially important for commercial property owners who must maintain ADA compliance." },
              { issue: "Property Value Impact", detail: "Damaged sidewalks are visible from the street and create a negative first impression. During home sales, inspectors flag uneven walkways, and buyers may demand repairs or reduce their offer accordingly." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200 shadow-sm" data-testid={`urgency-card-${i}`}>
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

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary" data-testid="text-process-heading">How We Fix Uneven Sidewalks</h2>
            <p className="text-xl text-slate-600">
              We use the right repair method for each situation — from foam leveling for minor settling to full panel replacement for severely damaged sections.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "1. Inspect & Measure", desc: "We survey every panel, measure the degree of offset, identify the cause (roots, frost heave, settling), and determine whether each section can be leveled in place or needs full replacement.", icon: Wrench },
              { title: "2. Level or Replace", desc: "Sound panels that have settled are lifted with polyurethane foam injection. Cracked, heaved, or root-damaged panels are removed, the sub-base is re-engineered, and new matching concrete is poured.", icon: Hammer },
              { title: "3. Prevent Recurrence", desc: "We install root barriers near trees, improve drainage, and pour on compacted granular base to prevent the same problem from returning. All work meets local code requirements and passes inspection.", icon: ShieldAlert }
            ].map((step, i) => (
              <div key={i} className="bg-primary text-primary-foreground border border-primary-foreground/10 p-8 rounded-2xl relative overflow-hidden group hover:bg-primary/95 transition-colors shadow-lg" data-testid={`process-card-${i}`}>
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><step.icon className="w-32 h-32" /></div>
                <div className="bg-white text-primary w-12 h-12 rounded-full flex items-center justify-center mb-6 relative z-10 font-black text-xl shadow-sm">{i + 1}</div>
                <h3 className="text-2xl font-bold mb-4 relative z-10">{step.title}</h3>
                <p className="text-primary-foreground/90 leading-relaxed relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Cost Expectations</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Transparent pricing for uneven sidewalk repair in the McHenry and Lake County area.</p>
          <div className="space-y-4">
            {[
              { service: "Foam Leveling (per panel)", range: "$300 - $800", note: "Lift and level sunken panels without replacement" },
              { service: "Panel Replacement", range: "$8 - $14/sq ft", note: "Remove and replace individual damaged panels" },
              { service: "Multi-Panel Replacement", range: "$6 - $12/sq ft", note: "Volume pricing for replacing 3+ consecutive panels" },
              { service: "Root Barrier Installation", range: "$5 - $10/linear ft", note: "Prevent tree roots from lifting new panels" },
              { service: "ADA-Compliant Ramp Addition", range: "$1,000 - $2,500", note: "Detectable warning surfaces and proper slopes where needed" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200" data-testid={`cost-card-${i}`}>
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

      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 drop-shadow-md">Fix the Trip Hazard Before Someone Gets Hurt.</h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Don't wait for a liability claim or a municipal violation. Get your uneven sidewalk assessed and repaired by professionals who know Northern Illinois conditions.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl w-full sm:w-auto" asChild>
              <a href="tel:224-441-5284" data-testid="btn-footer-call"><Phone className="mr-3 h-6 w-6" />Call (224) 441-5284</a>
            </Button>
            <span className="text-white/80 font-bold uppercase tracking-widest text-sm">OR</span>
            <div className="text-white text-lg font-medium text-left">
              Based in <strong className="font-black">Lakemoor, IL</strong><br />RCC Masonry & Concrete
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Everything you need to know about uneven sidewalk repair.</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors" data-testid={`btn-faq-${i}`}>
                  <h3 className="font-bold text-slate-900 text-lg">{item.question}</h3>
                  <ChevronDown className={`h-6 w-6 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                </button>
                {expandedFaq === i && (<div className="px-6 py-4 bg-slate-50 border-t border-slate-200"><p className="text-slate-700 leading-relaxed">{item.answer}</p></div>)}
              </div>
            ))}
          </div>
          <div className="mt-12 p-8 bg-primary/10 border border-primary/20 rounded-xl text-center">
            <h3 className="text-xl font-bold text-foreground mb-3">Still Have Questions?</h3>
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about sidewalk repair.</p>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
              <a href="tel:224-441-5284"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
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
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Concrete Repair & Resurfacing</Link></li>
                <li><Link href="/concrete-steps" className="text-slate-600 hover:text-primary transition-colors">Concrete Steps</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Other Problems We Fix</h3>
              <ul className="space-y-2">
                <li><Link href="/sinking-concrete-driveway-repair" className="text-slate-600 hover:text-primary transition-colors">Sinking Driveway Repair</Link></li>
                <li><Link href="/foundation-wall-crack-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Wall Crack Repair</Link></li>
                <li><Link href="/cracked-brick-repair" className="text-slate-600 hover:text-primary transition-colors">Cracked Brick Repair</Link></li>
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
      <ProudlyServingSection serviceName="Uneven Sidewalk Repair" />

      <Footer />
    </div>
  );
}