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
import { caulkingExpansionJointsFaqItems as faqItems } from "@/data/faqData";

export default function CaulkingExpansionJoints() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO 
        title="Caulking & Expansion Joints | McHenry & Lake County, IL"
        description="Professional caulking & expansion joint repair for residential and commercial buildings in McHenry & Lake County, IL. Weatherproofing, sealant replacement, control joints. Free estimates — (224) 441-5284."
        canonical="/caulking-expansion-joints"
        faqItems={faqItems}
        serviceSchema={{ name: "Caulking & Expansion Joint Repair", description: "Professional caulking, sealant replacement, and expansion joint repair for residential and commercial buildings across McHenry and Lake County, Illinois.", url: "/caulking-expansion-joints" }}
        reviews={getReviewsByService("Caulking & Expansion Joints")}
      />

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/caulking_1.webp" alt="Professional caulking and expansion joint repair on commercial building in Lake County IL" className="w-full h-full object-cover" loading="eager" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <Construction className="h-4 w-4" />
              Weatherproofing & Sealant Services
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              <span>Caulking & Expansion Joints</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              Failed caulking and deteriorated expansion joints allow water infiltration, structural damage, and energy loss. Our professional sealant services protect residential and commercial buildings across McHenry and Lake County.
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
              <img src="/images/caulking_1.webp" alt="Deteriorated caulking and expansion joints on brick building in McHenry County" className="w-full aspect-4/3 object-cover" loading="lazy" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 z-10">
                <p className="text-white font-medium">Failed caulking allows water infiltration and accelerates masonry deterioration</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-6">
                Why Caulking & Expansion Joints Matter
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Caulking and expansion joints serve as critical barriers between building materials, preventing water, air, and debris from penetrating your structure. In Illinois, extreme temperature swings cause materials to expand and contract, making properly sealed joints essential for both residential homes and commercial buildings.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                When sealants dry out, crack, or pull away from surfaces, water enters wall cavities, causing freeze-thaw damage, mold growth, efflorescence, and structural deterioration. Expansion joints that have lost their flexibility can no longer absorb building movement, leading to cracked masonry and concrete.
              </p>
              
              <div className="bg-slate-50 border-l-4 border-primary p-6 rounded-r-lg">
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                  <AlertTriangle className="h-5 w-5" />
                  Signs Your Caulking Needs Replacement:
                </h3>
                <ul className="space-y-3">
                  {[
                    "Visible cracks, gaps, or separation in existing caulk lines",
                    "Water stains or moisture inside walls near windows and doors",
                    "Drafts or noticeable air leaks around sealed joints",
                    "Crumbling or missing material in expansion joints",
                    "Efflorescence (white mineral deposits) on brick or concrete surfaces"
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
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-primary">Our Repair Process</h2>
            <p className="text-xl text-slate-600">
              We follow a proven three-step process to ensure lasting, watertight seals on every residential and commercial project.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "1. Inspection & Removal",
                desc: "We thoroughly inspect all caulked joints and expansion joints, identifying failed areas. Old, cracked, and deteriorated sealant is completely removed down to clean substrate using specialized tools.",
                icon: Hammer
              },
              {
                title: "2. Surface Preparation",
                desc: "Joints are cleaned of debris, dust, and old adhesive residue. Backer rod is installed where needed to ensure proper joint depth-to-width ratio for optimal sealant performance and adhesion.",
                icon: ShieldAlert
              },
              {
                title: "3. Sealant Application",
                desc: "Professional-grade polyurethane or silicone sealant is applied with precision tooling to create a smooth, watertight seal. Each joint is inspected for full adhesion and proper profile.",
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
            Stop Water Damage Before It Starts.
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto font-medium">
            Failed caulking and expansion joints lead to costly structural damage. Get a professional assessment and protect your property today.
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Sealants & Techniques We Use</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">We use only professional-grade sealants and proven techniques designed for long-term performance in Illinois weather conditions.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Polyurethane Sealant", desc: "High-performance, flexible sealant ideal for masonry and concrete joints. Excellent adhesion, UV resistance, and ability to withstand building movement." },
              { name: "Silicone Sealant", desc: "Premium silicone for window perimeters, glass-to-metal joints, and areas requiring maximum flexibility and weather resistance." },
              { name: "Backer Rod", desc: "Closed-cell foam rod installed in joints to control sealant depth, improve adhesion, and create the proper hourglass profile for maximum flexibility." },
              { name: "Pre-Compressed Foam Sealant", desc: "Self-expanding foam tape used in expansion joints for immediate weatherproofing while maintaining joint movement capability." },
              { name: "Elastomeric Coating", desc: "Flexible waterproof coating applied over larger surface areas to bridge hairline cracks and protect masonry from water infiltration." },
              { name: "Control Joint Systems", desc: "Engineered control joint assemblies installed in new concrete and masonry to manage cracking and allow proper thermal movement." }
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
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading text-center">Common Caulking & Joint Issues We Fix</h2>
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">From residential homes to commercial buildings, failed sealants and expansion joints are among the most common causes of water damage in McHenry and Lake County.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { issue: "Cracked & Separated Caulking", detail: "Old caulking dries out, cracks, and pulls away from surfaces, creating gaps that allow water, air, and insects to enter the building envelope." },
              { issue: "Failed Expansion Joints", detail: "Expansion joints that have lost flexibility can no longer absorb thermal movement, leading to cracked concrete slabs, buckled pavement, and masonry damage." },
              { issue: "Window & Door Perimeter Leaks", detail: "Failed sealant around window and door frames is one of the most common sources of water intrusion, causing rot, mold, and energy loss in homes and commercial buildings." },
              { issue: "Control Joint Deterioration", detail: "Control joints in concrete and masonry walls lose their sealant over time, allowing water penetration that leads to freeze-thaw damage and structural cracking." },
              { issue: "Commercial Building Envelope Failure", detail: "Large commercial buildings experience significant thermal movement. Failed expansion joints between panels, at floor lines, and at material transitions cause widespread water damage." },
              { issue: "Concrete Sidewalk & Driveway Joints", detail: "Sealant in concrete control joints deteriorates from UV exposure and traffic, allowing water to undermine slabs and cause settling, heaving, and trip hazards." }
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
          <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">Honest, upfront pricing for caulking and expansion joint services in McHenry and Lake County. Every project includes a free on-site estimate.</p>
          <div className="space-y-4">
            {[
              { service: "Window & Door Re-Caulking (per unit)", range: "$75 - $200", note: "Complete removal and replacement of perimeter sealant" },
              { service: "Whole-House Caulking Package", range: "$800 - $2,500", note: "All windows, doors, and penetrations sealed" },
              { service: "Expansion Joint Repair (per linear foot)", range: "$15 - $35", note: "Removal, backer rod, and new sealant application" },
              { service: "Commercial Building Envelope Sealing", range: "$3,000 - $15,000", note: "Full building joint assessment and re-sealing" },
              { service: "Concrete Control Joint Sealing", range: "$5 - $15 per LF", note: "Driveways, sidewalks, parking lots, and slabs" },
              { service: "Masonry Expansion Joint Replacement", range: "$20 - $50 per LF", note: "Brick and block wall expansion joints with flexible sealant" }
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
            <p className="text-lg text-slate-600">Everything you need to know about caulking and expansion joint repair.</p>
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
            <p className="text-slate-600 mb-6">Contact us directly — we're happy to answer any concerns about caulking and expansion joints.</p>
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
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Professional Tuckpointing Services</Link></li>
                <li><Link href="/masonry-repair" className="text-slate-600 hover:text-primary transition-colors">Expert Masonry Repair & Restoration</Link></li>
                <li><Link href="/masonry-cleaning" className="text-slate-600 hover:text-primary transition-colors">Masonry Cleaning & Sealing</Link></li>
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Concrete Repair Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Service Areas</h3>
              <ul className="space-y-2">
                <li><Link href="/service-area/cary" className="text-slate-600 hover:text-primary transition-colors">Masonry Contractor in Cary, IL</Link></li>
                <li><Link href="/service-area/round-lake" className="text-slate-600 hover:text-primary transition-colors">Caulking Services in Round Lake</Link></li>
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
      <ProudlyServingSection serviceName="Caulking & Expansion Joints" />

      <Footer />
    </div>
  );
}