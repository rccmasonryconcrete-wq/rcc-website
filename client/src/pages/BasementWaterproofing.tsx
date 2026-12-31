import { Phone, Droplets, ChevronDown, ClipboardCheck } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";
import { basementWaterproofingFaqItems as faqItems } from "@/data/faqData";

const leakSources = [
  {
    where: "A crack in the wall",
    signs: "A wet line or stain running down from a crack, usually in a poured concrete wall.",
    fix: "Polyurethane foam injected into the crack. It expands and seals the crack through the thickness of the wall.",
  },
  {
    where: "The joint where the wall meets the floor",
    signs: "Water along the edge of the floor after heavy rain or a thaw, often in several spots at once.",
    fix: "Interior drain tile along the wall that carries the water to a sump pump.",
  },
  {
    where: "Block walls",
    signs: "Damp blocks, white powder on the surface or peeling paint near the bottom of the wall.",
    fix: "Drain tile to relieve the water, plus repair of any cracked joints. Bowing walls are braced first.",
  },
  {
    where: "Around pipes and windows",
    signs: "One wet spot below a pipe or a window well that fills up in a storm.",
    fix: "Sealing around the pipe, or repairing the window well, the sill and the masonry around it.",
  },
];

const costs = [
  { service: "Crack injection, polyurethane foam", range: "$400 - $1,200 per crack", note: "For a crack that leaks but isn't a structural problem" },
  { service: "Crack injection, epoxy", range: "$500 - $1,500 per crack", note: "Bonds the concrete back together where strength matters" },
  { service: "Interior drain tile and sump pump", range: "$3,000 - $8,000", note: "For water at the floor edge or in more than one place" },
  { service: "Exterior waterproofing", range: "$5,000 - $15,000+", note: "Digging down to the footing, a membrane on the wall and new drain tile" },
];

export default function BasementWaterproofing() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Basement Waterproofing & Leak Repair | McHenry & Lake County"
        description="Water in your basement? Leaking crack repair, drain tile, sump pumps and exterior waterproofing in McHenry & Lake County, IL. Free estimates: (224) 441-5284."
        canonical="/basement-waterproofing"
        faqItems={faqItems}
        serviceSchema={{ name: "Basement Waterproofing", description: "Basement leak repair, crack injection, interior drain tile, sump pumps and exterior waterproofing in McHenry and Lake County, Illinois.", url: "/basement-waterproofing" }}
        reviews={getReviewsByService("Foundation Repair")}
      />

      <section className="bg-slate-900 pt-20 pb-20 md:pt-28 md:pb-28">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6" data-testid="text-page-title">
              Basement Waterproofing & Leak Repair <span>in McHenry & Lake County</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium">
              Water in the basement usually comes in at one of a few places. We find where, explain it in plain words, and fix that instead of selling you a system you don't need.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call"><Phone className="mr-2 h-5 w-5" />Call (224) 441-5284</a>
              </Button>
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-hero-quote">Get a Free Estimate</a>
              </Button>
            </div>
          </div>
          <img src="/images/rcc_crack_injection_repair.webp" alt="Foundation wall crack repaired by RCC Masonry & Concrete" className="w-full h-80 lg:h-[26rem] object-cover rounded-2xl shadow-2xl" />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4" data-testid="text-sources-heading">Where is the water coming in?</h2>
          <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-3xl">
            The right repair depends on the entry point. Look for these signs before you call, and take a photo while it's wet if you can.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {leakSources.map((item, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-xl border border-slate-200" data-testid={`leak-card-${i}`}>
                <h3 className="font-bold text-xl text-slate-900 mb-3 flex items-center gap-2"><Droplets className="h-5 w-5 text-primary shrink-0" />{item.where}</h3>
                <p className="text-slate-600 leading-relaxed mb-3"><strong className="text-slate-900">What you'll see:</strong> {item.signs}</p>
                <p className="text-slate-600 leading-relaxed"><strong className="text-slate-900">How we fix it:</strong> {item.fix}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-600 mt-8 leading-relaxed">
            Horizontal cracks, stair-step cracks or a wall that leans inward are a structural problem as well as a leak. See <Link href="/foundation-wall-crack-repair" className="text-primary font-semibold hover:underline">foundation wall crack repair</Link> for how those are handled.
          </p>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 flex items-center gap-3" data-testid="text-check-heading"><ClipboardCheck className="h-8 w-8 text-primary shrink-0" />Check these first</h2>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">Some wet basements are fixed outside for very little money. Rule these out before paying for waterproofing:</p>
          <ul className="space-y-3 text-lg text-slate-700 list-disc pl-6">
            <li>Gutters are clear and not spilling over next to the house.</li>
            <li>Downspouts empty several feet away from the foundation.</li>
            <li>The ground slopes away from the house, not toward it.</li>
            <li>Snow isn't piled against the walls, where it melts straight down.</li>
            <li>The sump pump turns on when you pour a bucket of water into the pit.</li>
          </ul>
          <h2 className="text-3xl font-black text-foreground mt-14 mb-4">Why winter is a good time to fix it</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Crack injection and interior drain tile are indoor jobs, so they can be done while the ground is frozen. Snowmelt and spring rain put the most water against a foundation in Northern Illinois, and a repair made now is in place before that starts. Exterior digging usually waits until the ground thaws.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 font-heading">What basement waterproofing costs</h2>
          <p className="text-lg text-slate-600 mb-10">Typical price ranges in McHenry and Lake County. Your price depends on the wall, the access and how much water there is.</p>
          <div className="space-y-4">
            {costs.map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-6 bg-slate-50 rounded-xl border border-slate-200" data-testid={`cost-card-${i}`}>
                <div>
                  <h3 className="font-bold text-slate-900">{item.service}</h3>
                  <p className="text-slate-600 text-sm">{item.note}</p>
                </div>
                <div className="text-primary font-black text-xl sm:text-right shrink-0">{item.range}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Water in the basement right now?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto font-medium">Call us, or send photos with the estimate form. RCC Masonry & Concrete is based in Lakemoor, IL.</p>
          <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-black text-xl px-10 h-16 shadow-xl" asChild>
            <a href="tel:224-441-5284" data-testid="btn-footer-call"><Phone className="mr-3 h-6 w-6" />Call (224) 441-5284</a>
          </Button>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-10 font-heading">Basement waterproofing questions</h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)} aria-expanded={expandedFaq === i} className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 bg-white hover:bg-slate-50 transition-colors" data-testid={`btn-faq-${i}`}>
                  <h3 className="font-bold text-slate-900 text-lg">{item.question}</h3>
                  <ChevronDown className={`h-6 w-6 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                </button>
                {expandedFaq === i && (<div className="px-6 py-4 bg-slate-50 border-t border-slate-200"><p className="text-slate-700 leading-relaxed">{item.answer}</p></div>)}
              </div>
            ))}
          </div>
          <p className="mt-10 text-slate-600">
            Related: <Link href="/foundation-repair" className="text-primary font-semibold hover:underline">foundation repair</Link>, <Link href="/foundation-wall-crack-repair" className="text-primary font-semibold hover:underline">foundation wall cracks</Link>, <Link href="/window-door-leak-repair" className="text-primary font-semibold hover:underline">window and door leaks</Link> and <Link href="/projects" className="text-primary font-semibold hover:underline">our projects</Link>.
          </p>
        </div>
      </section>

      <ProudlyServingSection serviceName="Basement Waterproofing" />
      <Footer />
    </div>
  );
}
