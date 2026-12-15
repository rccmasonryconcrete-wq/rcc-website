import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Info } from "lucide-react";
import LearnLayout from "@/components/learn/LearnLayout";
import { getLearnTool } from "@shared/learnTools";

// Ranges match the estimates already published on each service page.
interface ProjectType {
  id: string;
  label: string;
  unit: "sqft" | "opening";
  unitLabel: string;
  low: number;
  high: number;
  defaultQty: number;
  min: number;
  max: number;
  step: number;
  sizeHint: (q: number) => string;
  includes: string;
  service: { label: string; href: string };
}

const projects: ProjectType[] = [
  {
    id: "driveway", label: "Concrete driveway or patio", unit: "sqft", unitLabel: "sq ft",
    low: 8, high: 20, defaultQty: 600, min: 100, max: 3000, step: 50,
    sizeHint: (q) => q >= 550 ? `About a ${q >= 900 ? "3" : "2"}-car driveway` : q >= 250 ? "About a mid-size patio" : "A small pad or walkway",
    includes: "Excavation, compacted stone base, reinforcement, 4–6\" concrete, control joints and broom finish.",
    service: { label: "Driveways & Patios", href: "/driveways-patios" },
  },
  {
    id: "stamped", label: "Stamped / decorative concrete", unit: "sqft", unitLabel: "sq ft",
    low: 14, high: 20, defaultQty: 400, min: 100, max: 2000, step: 50,
    sizeHint: (q) => q >= 500 ? "A large entertaining patio" : "A typical backyard patio",
    includes: "Base prep, reinforced concrete, pattern stamping, color and sealer.",
    service: { label: "Stamped Concrete", href: "/stamped-concrete" },
  },
  {
    id: "sidewalk", label: "Sidewalk or walkway", unit: "sqft", unitLabel: "sq ft",
    low: 8, high: 14, defaultQty: 150, min: 40, max: 1000, step: 10,
    sizeHint: (q) => `About ${Math.round(q / 4)} ft of a 4-ft-wide walk`,
    includes: "Removal of the old walk where needed, base, forms, concrete and finishing.",
    service: { label: "Concrete Sidewalks", href: "/concrete-sidewalks" },
  },
  {
    id: "tuckpointing", label: "Tuckpointing (mortar repair)", unit: "sqft", unitLabel: "sq ft of wall",
    low: 8, high: 15, defaultQty: 300, min: 50, max: 4000, step: 50,
    sizeHint: (q) => q >= 1500 ? "Most of a house" : q >= 500 ? "One full side of a house" : "A chimney or problem section",
    includes: "Grinding out failed mortar, color-matched repointing and cleanup.",
    service: { label: "Tuckpointing", href: "/tuckpointing" },
  },
  {
    id: "retaining", label: "Retaining wall", unit: "sqft", unitLabel: "sq ft of wall face",
    low: 30, high: 55, defaultQty: 120, min: 20, max: 1000, step: 10,
    sizeHint: (q) => `e.g. ${Math.round(q / 3)} ft long × 3 ft tall`,
    includes: "Excavation, compacted base, drainage stone and pipe, block or stone wall.",
    service: { label: "Retaining Walls", href: "/retaining-walls" },
  },
  {
    id: "veneer", label: "Brick veneer", unit: "sqft", unitLabel: "sq ft",
    low: 12, high: 30, defaultQty: 300, min: 50, max: 3000, step: 50,
    sizeHint: (q) => q >= 800 ? "A full elevation" : "An accent wall or base wrap",
    includes: "Weather barrier, ties, flashing, brick and mortar.",
    service: { label: "Brick Veneer", href: "/brick-veneer" },
  },
  {
    id: "stone", label: "Stone masonry", unit: "sqft", unitLabel: "sq ft",
    low: 15, high: 45, defaultQty: 200, min: 30, max: 2000, step: 10,
    sizeHint: () => "Natural or manufactured stone",
    includes: "Prep, stone (manufactured or natural) and installation.",
    service: { label: "Stone Masonry", href: "/stone-masonry" },
  },
  {
    id: "lintel", label: "Lintel repair (window/door)", unit: "opening", unitLabel: "openings",
    low: 500, high: 1500, defaultQty: 2, min: 1, max: 12, step: 1,
    sizeHint: (q) => `${q} window or door opening${q === 1 ? "" : "s"}`,
    includes: "Removing brick above the opening, replacing or treating the steel, flashing and rebuilding.",
    service: { label: "Lintel Repair", href: "/lintel-repair" },
  },
];

const fmt = (n: number) => "$" + (Math.round(n / 50) * 50).toLocaleString("en-US");

export default function CostEstimator() {
  const tool = getLearnTool("cost-estimator")!;
  const [id, setId] = useState(projects[0].id);
  const p = projects.find((x) => x.id === id)!;
  const [qty, setQty] = useState(p.defaultQty);

  const pick = (next: string) => {
    const np = projects.find((x) => x.id === next)!;
    setId(next);
    setQty(np.defaultQty);
  };

  const { low, high } = useMemo(() => ({ low: qty * p.low, high: qty * p.high }), [qty, p]);
  const pos = (n: number) => `${((n - p.low * p.min) / (p.high * p.max - p.low * p.min)) * 100}%`;

  return (
    <LearnLayout
      tool={tool}
      intro={<>Pick a project and drag the size slider for a <strong>ballpark range</strong> based on typical Northern Illinois pricing. Your exact price depends on access, tear-out, soil and finish — we quote every job on site for free.</>}
    >
      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2">
          <h2 className="font-black text-slate-900 font-heading text-lg mb-3">1. What are you planning?</h2>
          <div className="grid gap-2" role="radiogroup" aria-label="Project type">
            {projects.map((x) => (
              <button
                key={x.id}
                type="button"
                role="radio"
                aria-checked={x.id === id}
                onClick={() => pick(x.id)}
                className={`text-left px-4 py-3 rounded-lg border-2 font-semibold transition-colors ${x.id === id ? "border-primary bg-primary/5 text-primary" : "border-slate-200 text-slate-700 hover:border-primary/40"}`}
                data-testid={`btn-project-${x.id}`}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
            <h2 className="font-black text-slate-900 font-heading text-lg mb-1">2. How big?</h2>
            <label htmlFor="qty" className="block text-slate-600 mb-4">
              <span className="text-3xl font-black text-slate-900">{qty.toLocaleString("en-US")}</span> {p.unitLabel}
              <span className="block text-sm text-slate-500">{p.sizeHint(qty)}</span>
            </label>
            <input
              id="qty"
              type="range"
              min={p.min}
              max={p.max}
              step={p.step}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full accent-[#9e1b22] h-2"
              data-testid="slider-qty"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-1">
              <span>{p.min.toLocaleString("en-US")}</span><span>{p.max.toLocaleString("en-US")}</span>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950 text-white p-6 md:p-8" aria-live="polite" data-testid="estimate-result">
            <p className="text-slate-400 font-bold uppercase text-xs tracking-wider mb-2">Typical range</p>
            <p className="text-4xl md:text-5xl font-black font-heading">{fmt(low)} – {fmt(high)}</p>
            <p className="text-slate-400 mt-1 text-sm">
              Based on ${p.low.toLocaleString("en-US")}–${p.high.toLocaleString("en-US")} per {p.unit === "sqft" ? "sq ft" : "opening"}
            </p>
            <div className="relative h-3 rounded-full bg-slate-800 mt-6" aria-hidden="true">
              <div className="absolute h-3 rounded-full bg-primary" style={{ left: pos(low), width: `calc(${pos(high)} - ${pos(low)})` }} />
            </div>
            <p className="mt-6 text-slate-300"><strong className="text-white">Usually includes:</strong> {p.includes}</p>
          </div>

          <div className="flex gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-600">
            <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <p>
              Ranges are for planning only, not a quote. Removal of old material, tight access, permits, poor soil and premium finishes push toward the top of the range or above it.
              {" "}<Link href={p.service.href} className="text-primary font-bold hover:underline">More about {p.service.label} →</Link>
            </p>
          </div>
        </div>
      </div>
    </LearnLayout>
  );
}
