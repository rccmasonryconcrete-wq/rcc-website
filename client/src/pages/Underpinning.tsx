import { useState } from "react";
import { Phone, ArrowDownToLine, ShieldCheck, AlertTriangle, Layers, Anchor, Building2, Home, Ruler, HardHat, ChevronDown, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ProudlyServingSection from "@/components/ProudlyServingSection";
import { getReviewsByService } from "@/data/reviewData";
import QuickAnswerBlock from "@/components/QuickAnswerBlock";
import { underpinningFaqItems as faqItems } from "@/data/faqData";
import { underpinningQuickAnswer } from "@/data/quickAnswerData";
import { underpinningHowTo } from "@/data/howToData";

import logoImage from "@assets/rcc-logo_1772650162043.webp";

const heroImage = "/images/rcc_staircrack_brick.webp";
const pierImage = "/images/rcc_commercial_foundation_pier.webp";

const RED = "#9e1b22";

/* ---------------------------------------------------------------- *
 *  Diagram 1 — What underpinning does (before / after cross-section)
 * ---------------------------------------------------------------- */
function BeforeAfterDiagram() {
  return (
    <svg viewBox="0 0 760 360" className="w-full h-auto" role="img" aria-label="Cross-section diagram comparing a settling foundation on weak soil with an underpinned foundation that transfers load down to stable load-bearing strata">
      <defs>
        <pattern id="weakSoil" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="14" height="14" fill="#e7d9c4" />
          <line x1="0" y1="0" x2="0" y2="14" stroke="#c9b48f" strokeWidth="2" />
        </pattern>
        <pattern id="stableSoil" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#b8c2cc" />
          <circle cx="3" cy="3" r="1.3" fill="#7a8794" />
          <circle cx="9" cy="8" r="1.3" fill="#7a8794" />
        </pattern>
      </defs>

      {/* ---------- BEFORE ---------- */}
      <text x="180" y="26" textAnchor="middle" className="fill-slate-900" fontSize="18" fontWeight="700">The Problem: Settlement</text>
      {/* sky */}
      <rect x="20" y="36" width="320" height="84" fill="#eef2f7" />
      {/* weak soil */}
      <rect x="20" y="120" width="320" height="220" fill="url(#weakSoil)" />
      {/* stable strata (deep, untouched) */}
      <rect x="20" y="300" width="320" height="40" fill="url(#stableSoil)" />
      {/* building (tilted slightly) */}
      <g transform="rotate(2 180 90)">
        <rect x="110" y="44" width="140" height="76" fill="#d7dde4" stroke="#9aa6b2" strokeWidth="2" />
        <rect x="124" y="58" width="26" height="26" fill="#fff" stroke="#9aa6b2" />
        <rect x="210" y="58" width="26" height="26" fill="#fff" stroke="#9aa6b2" />
        {/* settlement crack */}
        <path d="M180 44 L172 70 L186 92 L176 120" fill="none" stroke={RED} strokeWidth="3" strokeLinecap="round" />
        {/* footing sitting in weak soil */}
        <rect x="104" y="120" width="152" height="20" fill="#8a939d" />
      </g>
      {/* settlement arrow */}
      <line x1="180" y1="158" x2="180" y2="196" stroke={RED} strokeWidth="3" markerEnd="url(#arrowRed)" />
      <text x="180" y="222" textAnchor="middle" className="fill-slate-700" fontSize="12">Footing sinks into</text>
      <text x="180" y="238" textAnchor="middle" className="fill-slate-700" fontSize="12">weak, shifting soil</text>
      <text x="186" y="324" textAnchor="middle" className="fill-slate-500" fontSize="11" fontStyle="italic">Stable strata (unused)</text>

      {/* ---------- AFTER ---------- */}
      <text x="580" y="26" textAnchor="middle" className="fill-slate-900" fontSize="18" fontWeight="700">The Fix: Underpinning</text>
      <rect x="420" y="36" width="320" height="84" fill="#eef2f7" />
      <rect x="420" y="120" width="320" height="220" fill="url(#weakSoil)" />
      <rect x="420" y="300" width="320" height="40" fill="url(#stableSoil)" />
      {/* building level again */}
      <rect x="510" y="44" width="140" height="76" fill="#d7dde4" stroke="#9aa6b2" strokeWidth="2" />
      <rect x="524" y="58" width="26" height="26" fill="#fff" stroke="#9aa6b2" />
      <rect x="610" y="58" width="26" height="26" fill="#fff" stroke="#9aa6b2" />
      {/* existing footing */}
      <rect x="504" y="120" width="152" height="20" fill="#8a939d" />
      {/* new underpinning piers down to stable strata */}
      <rect x="516" y="140" width="26" height="160" fill={RED} />
      <rect x="618" y="140" width="26" height="160" fill={RED} />
      {/* load transfer arrows */}
      <line x1="529" y1="150" x2="529" y2="290" stroke="#fff" strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#arrowWhite)" />
      <line x1="631" y1="150" x2="631" y2="290" stroke="#fff" strokeWidth="2" strokeDasharray="5 5" markerEnd="url(#arrowWhite)" />
      <text x="580" y="232" textAnchor="middle" className="fill-slate-700" fontSize="12">New supports carry the</text>
      <text x="580" y="248" textAnchor="middle" className="fill-slate-700" fontSize="12">load down to firm ground</text>
      <text x="580" y="324" textAnchor="middle" className="fill-white" fontSize="11" fontWeight="700">Stable load-bearing strata</text>

      <defs>
        <marker id="arrowRed" markerWidth="9" markerHeight="9" refX="4" refY="6" orient="auto"><path d="M0 0 L8 6 L0 12 Z" fill={RED} /></marker>
        <marker id="arrowWhite" markerWidth="9" markerHeight="9" refX="4" refY="6" orient="auto"><path d="M0 0 L8 6 L0 12 Z" fill="#fff" /></marker>
      </defs>
    </svg>
  );
}

/* ---------------------------------------------------------------- *
 *  Method mini-diagrams
 * ---------------------------------------------------------------- */
function SoilDefs({ p }: { p: string }) {
  return (
    <defs>
      <pattern id={`${p}_weak`} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="12" height="12" fill="#e7d9c4" />
        <line x1="0" y1="0" x2="0" y2="12" stroke="#c9b48f" strokeWidth="2" />
      </pattern>
      <pattern id={`${p}_stable`} width="10" height="10" patternUnits="userSpaceOnUse">
        <rect width="10" height="10" fill="#b8c2cc" />
        <circle cx="2.5" cy="2.5" r="1.1" fill="#7a8794" />
        <circle cx="7.5" cy="7" r="1.1" fill="#7a8794" />
      </pattern>
    </defs>
  );
}

function MassConcreteDiagram() {
  return (
    <svg viewBox="0 0 260 200" className="w-full h-auto" role="img" aria-label="Mass concrete underpinning: concrete poured into excavated pits beneath the footing in alternating bays down to stable soil">
      <SoilDefs p="mc" />
      <rect x="0" y="0" width="260" height="70" fill="#eef2f7" />
      <rect x="0" y="70" width="260" height="130" fill="url(#mc_weak)" />
      <rect x="0" y="160" width="260" height="40" fill="url(#mc_stable)" />
      {/* wall + existing footing */}
      <rect x="80" y="20" width="100" height="40" fill="#d7dde4" stroke="#9aa6b2" strokeWidth="2" />
      <rect x="70" y="60" width="120" height="14" fill="#8a939d" />
      {/* mass concrete bays (alternating) */}
      <rect x="74" y="74" width="32" height="86" fill={RED} />
      <rect x="154" y="74" width="32" height="86" fill={RED} />
      <rect x="114" y="74" width="32" height="56" fill="#c97a7e" />
      <text x="130" y="192" textAnchor="middle" className="fill-slate-500" fontSize="10">Poured in numbered bays (1-3-5, then 2-4)</text>
    </svg>
  );
}

function BeamBaseDiagram() {
  return (
    <svg viewBox="0 0 260 200" className="w-full h-auto" role="img" aria-label="Beam and base underpinning: a reinforced concrete beam spans onto deeper concrete bases that reach stable soil">
      <SoilDefs p="bb" />
      <rect x="0" y="0" width="260" height="70" fill="#eef2f7" />
      <rect x="0" y="70" width="260" height="130" fill="url(#bb_weak)" />
      <rect x="0" y="160" width="260" height="40" fill="url(#bb_stable)" />
      <rect x="80" y="20" width="100" height="40" fill="#d7dde4" stroke="#9aa6b2" strokeWidth="2" />
      {/* reinforced beam */}
      <rect x="50" y="60" width="160" height="20" fill={RED} />
      <g stroke="#fff" strokeWidth="1.5" strokeDasharray="4 3">
        <line x1="58" y1="70" x2="202" y2="70" />
      </g>
      {/* deeper bases */}
      <rect x="64" y="80" width="30" height="80" fill={RED} />
      <rect x="166" y="80" width="30" height="80" fill={RED} />
      <text x="130" y="192" textAnchor="middle" className="fill-slate-500" fontSize="10">Beam spans load onto deep bases</text>
    </svg>
  );
}

function PierDiagram() {
  return (
    <svg viewBox="0 0 260 200" className="w-full h-auto" role="img" aria-label="Mini-piled underpinning: steel piers driven through weak soil into bedrock, with brackets transferring the footing load onto the piers">
      <SoilDefs p="pp" />
      <rect x="0" y="0" width="260" height="60" fill="#eef2f7" />
      <rect x="0" y="60" width="260" height="110" fill="url(#pp_weak)" />
      <rect x="0" y="150" width="260" height="50" fill="url(#pp_stable)" />
      {/* bedrock band */}
      <rect x="0" y="172" width="260" height="28" fill="#8d99a6" />
      <rect x="80" y="20" width="100" height="36" fill="#d7dde4" stroke="#9aa6b2" strokeWidth="2" />
      <rect x="70" y="56" width="120" height="12" fill="#8a939d" />
      {/* brackets */}
      <rect x="72" y="60" width="16" height="12" fill={RED} />
      <rect x="172" y="60" width="16" height="12" fill={RED} />
      {/* steel piers into bedrock */}
      <rect x="77" y="60" width="6" height="118" fill={RED} />
      <rect x="177" y="60" width="6" height="118" fill={RED} />
      <text x="130" y="192" textAnchor="middle" className="fill-white" fontSize="10" fontWeight="700">Steel piers reach bedrock</text>
    </svg>
  );
}

export default function Underpinning() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const methods = [
    {
      icon: Layers,
      title: "Mass Concrete (Pit) Underpinning",
      best: "Best when stable soil sits relatively close beneath the footing.",
      desc: "We excavate beneath the existing footing in short, alternating bays and fill each with high-strength concrete down to firm soil. Working one numbered bay at a time keeps the building fully supported throughout.",
      diagram: <MassConcreteDiagram />,
    },
    {
      icon: Ruler,
      title: "Beam & Base Underpinning",
      best: "Best for spreading load and bridging localized weak spots.",
      desc: "A reinforced concrete beam is cast under or beside the wall and spans onto deeper concrete bases or piers. The beam redistributes the building's weight away from failing ground onto solid bearing points.",
      diagram: <BeamBaseDiagram />,
    },
    {
      icon: Anchor,
      title: "Mini-Piled / Push Pier Underpinning",
      best: "Best when stable strata are deep or access is tight.",
      desc: "Heavy-duty steel push piers or helical piers are driven through the weak soil until they reach bedrock or dense load-bearing soil. Brackets then transfer the foundation load directly onto the piers — often allowing some lift back to level.",
      diagram: <PierDiagram />,
    },
  ];

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Foundation Underpinning in McHenry County, IL"
        description="Residential & commercial foundation underpinning in McHenry & Lake County, IL. Mass concrete, beam-and-base & steel pier systems to stop settlement and add capacity. Call (224) 441-5284."
        canonical="/underpinning"
        faqItems={faqItems}
        serviceSchema={{ name: "Foundation Underpinning", description: "Residential and commercial foundation underpinning using mass concrete, beam-and-base, and driven steel/helical pier systems to correct settlement, deepen foundations, and add load capacity in McHenry and Lake County, Illinois.", url: "/underpinning", estimatedCost: "1200-100000+", serviceOutput: "Foundation load transferred to stable, deeper strata; settlement halted and structure stabilized", howToSteps: underpinningHowTo.howToSteps, howToName: underpinningHowTo.howToName }}
        reviews={getReviewsByService("Foundation Repair")}
      />


      {/* Hero */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/80 z-10"></div>
          <img loading="eager" fetchPriority="high" src={heroImage} alt="Settlement cracking on a foundation requiring underpinning in McHenry County IL" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <ArrowDownToLine className="h-4 w-4" />
              Residential & Commercial
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Foundation <span>Underpinning</span>
              <span className="block text-[0.48em] leading-snug mt-3"> in McHenry &amp; Lake County, IL</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl font-medium drop-shadow">
              When the soil beneath a foundation can no longer carry the load, we deepen and strengthen it — transferring your building's weight down to stable ground or bedrock. Engineered solutions for sinking homes, additions, basement projects, and commercial structures across Northern Illinois.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 h-14 shadow-xl" asChild>
                <a href="tel:224-441-5284" data-testid="btn-hero-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284 for an Assessment
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <QuickAnswerBlock {...underpinningQuickAnswer} />

      {/* What is underpinning + before/after diagram */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">What Is Underpinning?</h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Underpinning extends an existing foundation downward so its weight rests on deeper, stronger soil instead of the unstable ground causing it to move. The result: settlement stops, cracks stabilize, and the structure is safe to keep — or to build on top of.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-10 shadow-sm">
            <BeforeAfterDiagram />
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="bg-primary/10 text-primary w-11 h-11 rounded-lg flex items-center justify-center mb-3"><AlertTriangle className="h-5 w-5" /></div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">1. The footing loses support</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Expansive clay, frost heave, or undersized original footings let part of the foundation sink, cracking walls and tilting the structure.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="bg-primary/10 text-primary w-11 h-11 rounded-lg flex items-center justify-center mb-3"><HardHat className="h-5 w-5" /></div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">2. We build new support deeper</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Working in small, engineered sections, we install concrete bays, beams, or steel piers that reach firm, load-bearing ground.</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="bg-primary/10 text-primary w-11 h-11 rounded-lg flex items-center justify-center mb-3"><ShieldCheck className="h-5 w-5" /></div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">3. The load transfers down</h3>
              <p className="text-slate-600 text-sm leading-relaxed">The building's weight bypasses the weak soil entirely and rests on stable strata — a permanent fix that won't shift with the seasons.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Methods with diagrams */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900">Our Underpinning Methods</h2>
            <p className="text-xl text-slate-600">
              There's no single "right" way to underpin — the correct method depends on your soil, how deep stable ground sits, the load, and site access. A structural engineer specifies the approach and the safe sequence for your project.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {methods.map((m, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:border-primary/50 hover:shadow-xl" data-testid={`card-method-${i}`}>
                <div className="bg-slate-50 border-b border-slate-200 p-4">{m.diagram}</div>
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-primary/10 text-primary w-11 h-11 rounded-xl flex items-center justify-center shrink-0"><m.icon className="h-5 w-5" /></div>
                    <h3 className="text-lg font-bold text-gray-900">{m.title}</h3>
                  </div>
                  <p className="text-primary font-semibold text-sm mb-3">{m.best}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Residential vs Commercial applications */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">How Underpinning Is Used</h2>
            <p className="text-xl text-slate-600">From a settling family home to a warehouse adding heavy equipment, underpinning solves the same core problem — not enough support — across very different buildings.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Residential */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary text-white w-12 h-12 rounded-xl flex items-center justify-center"><Home className="h-6 w-6" /></div>
                <h3 className="text-2xl font-black text-gray-900">Residential</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Stop a sinking or settling foundation that's cracking walls and sticking doors",
                  "Support a sagging room addition or porch that was built on shallow footings",
                  "Lower or deepen a basement to gain headroom and finished living space",
                  "Strengthen the foundation before adding a second story",
                  "Stabilize a home built on filled, disturbed, or expansive clay soil",
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Commercial */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary text-white w-12 h-12 rounded-xl flex items-center justify-center"><Building2 className="h-6 w-6" /></div>
                <h3 className="text-2xl font-black text-gray-900">Commercial & Industrial</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Correct settlement in retail buildings, offices, and multi-unit properties",
                  "Increase load capacity for new machinery, mezzanines, or added floors",
                  "Protect and shore an existing structure during adjacent excavation or new construction",
                  "Stabilize warehouse and industrial slabs over weak or variable soils",
                  "Restore assisted-living and apartment foundations while keeping the building occupied",
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-8 items-center bg-slate-900 rounded-2xl overflow-hidden">
            <img loading="lazy" decoding="async" src={pierImage} alt="Steel pier installed beneath a commercial foundation footing in Lake County IL" className="w-full h-full object-cover aspect-[4/3]" />
            <div className="p-8 md:p-10">
              <h3 className="text-2xl font-black text-white mb-4">Engineered, Sequenced, Documented</h3>
              <p className="text-slate-300 leading-relaxed mb-4">Underpinning is structural work that has to be done in the right order. We work to an engineer's design, excavate in short alternating sections so the building is never left unsupported, and document the depths reached and load transferred for your records.</p>
              <p className="text-slate-300 leading-relaxed">In most projects the home stays livable or the business stays open while we work from the exterior or isolated interior pits.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Signs you may need underpinning */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Signs Your Foundation May Need Underpinning</h2>
          <p className="text-lg text-slate-600 mb-10">A few hairline cracks are normal. Underpinning becomes the answer when movement is ongoing and the soil itself can no longer support the load. Watch for:</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Stair-step or diagonal cracks in brick, block, or drywall",
              "Cracks that are wider at the top than the bottom (rotational settlement)",
              "Doors and windows that suddenly stick, jam, or won't latch",
              "Floors that slope, sag, or feel bouncy",
              "Gaps opening where walls meet ceilings or where an addition meets the main structure",
              "Exterior cracks, separating expansion joints, or a visibly tilting wall or column",
            ].map((t, i) => (
              <div key={i} className="flex items-start gap-3 bg-white border border-slate-200 rounded-xl p-5">
                <AlertTriangle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process timeline */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-12 text-center">Our Underpinning Process</h2>
          <div className="space-y-6">
            {underpinningHowTo.howToSteps.map((s, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="bg-primary text-white font-black text-lg w-12 h-12 rounded-xl flex items-center justify-center shrink-0">{String(i + 1).padStart(2, "0")}</div>
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-1">{s.name}</h3>
                  <p className="text-slate-600 leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert insight */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">Why Underpinning Is So Common in Northern Illinois</h2>
          <div className="prose prose-lg max-w-none text-slate-700 space-y-5">
            <p>
              McHenry and Lake County sit on glacial-deposit clay soils that act like a sponge — swelling when saturated in spring and shrinking during summer droughts. This constant volume change moves the ground beneath foundations unevenly, a phenomenon engineers call differential settlement. When one part of a footing drops while an adjacent part stays put, the resulting stress cracks walls and racks door and window openings.
            </p>
            <p>
              Compounding this, the Northern Illinois frost line reaches roughly 42 inches deep. Footings that don't extend below that depth are exposed to frost heave, lifting and dropping with each freeze-thaw cycle. Many older homes and small commercial buildings were also founded on shallow or undersized footings that simply don't meet the demands placed on them today — especially when an addition, a second story, or heavy equipment increases the load.
            </p>
            <p>
              Surface repairs like crack injection treat the symptom; underpinning treats the cause. By carrying the structure's weight past the troublesome upper soil and onto stable, deeper strata — or driven steel piers seated in dense load-bearing soil or bedrock — the foundation no longer depends on ground that moves. That's why underpinning is considered a permanent solution rather than a patch, and why it's the right call whenever settlement is active or you plan to add significant load.
            </p>
            <p>
              RCC matches the method to the conditions: mass concrete where firm soil is shallow, beam-and-base to bridge weak zones and spread load, and mini-piled or push-pier systems where stable ground is deep or access is restricted. Every project follows an engineered design and a strict bay-by-bay sequence so the building stays safely supported from start to finish.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-10 text-center">Underpinning FAQs</h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  data-testid={`button-faq-${i}`}
                  aria-expanded={expandedFaq === i}
                >
                  <span className="font-bold text-gray-900">{item.question}</span>
                  <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform ${expandedFaq === i ? "rotate-180" : ""}`} />
                </button>
                {expandedFaq === i && (
                  <div className="px-6 pb-6 text-slate-600 leading-relaxed" data-testid={`text-faq-answer-${i}`}>
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Worried Your Foundation Is Settling?</h2>
          <p className="text-lg text-white/90 mb-8">Get a free on-site assessment. We'll confirm the cause, explain whether underpinning is the right fix, and give you a clear written estimate — for homes and commercial buildings across McHenry & Lake County.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-bold text-lg px-8 h-14 shadow-xl" asChild>
              <a href="tel:224-441-5284" data-testid="btn-cta-call">
                <Phone className="mr-2 h-5 w-5" />
                Call (224) 441-5284
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary font-bold text-lg px-8 h-14" asChild>
              <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-cta-quote">
                Request a Free Estimate
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
          <div className="mt-6">
            <Link href="/foundation-repair" className="text-white/80 hover:text-white underline text-sm font-medium" data-testid="link-foundation-repair">
              Or explore our full foundation repair services
            </Link>
            <span className="text-white/60 mx-2">·</span>
            <Link href="/historic-masonry-restoration" className="text-white/80 hover:text-white underline text-sm font-medium" data-testid="link-historic-restoration">
              Underpinning a pre-war rubble foundation? See historic masonry restoration
            </Link>
          </div>
        </div>
      </section>

      <ProudlyServingSection />
      <Footer />
    </div>
  );
}
