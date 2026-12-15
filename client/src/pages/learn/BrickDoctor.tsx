import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Wrench, Search, Lightbulb } from "lucide-react";
import LearnLayout, { UrgencyBadge } from "@/components/learn/LearnLayout";
import { getLearnTool } from "@shared/learnTools";

type Level = "watch" | "soon" | "now";
interface Symptom {
  id: string;
  label: string;
  x: number; y: number; // hotspot position in the 800x520 drawing
  see: string;
  why: string;
  level: Level;
  youCan: string;
  weDo: string;
  cost: string;
  service: { label: string; href: string };
}

const symptoms: Symptom[] = [
  {
    id: "mortar", label: "Crumbling or missing mortar", x: 150, y: 400,
    see: "Joints between bricks look sunken, sandy, or have gaps you can push a key into.",
    why: "Mortar is designed to wear out before the brick does. After 20–30 Illinois winters of rain and freeze-thaw, it erodes and lets water into the wall.",
    level: "soon",
    youCan: "Scratch a joint with a key. If mortar powders out more than about 1/4\", it's time.",
    weDo: "Grind out failed mortar to a uniform depth and repack it with color-matched mortar (tuckpointing).",
    cost: "Typically $8–$15 per sq ft of wall",
    service: { label: "Tuckpointing", href: "/tuckpointing" },
  },
  {
    id: "spall", label: "Brick faces flaking off (spalling)", x: 560, y: 430,
    see: "The front of a brick is popping off in chips or sheets, leaving a rough, pitted face.",
    why: "Water soaks into the brick, freezes and expands. Hard modern mortar, sealers that trap moisture, and salt splash make it much worse.",
    level: "soon",
    youCan: "Look for the water source above it: gutters, downspouts, sprinklers or a failing sill.",
    weDo: "Cut out damaged brick, replace with matched units, and fix the water source so it doesn't return.",
    cost: "Priced per brick or area after inspection",
    service: { label: "Spalling Brick Repair", href: "/spalling-brick-repair" },
  },
  {
    id: "efflo", label: "White powder or stains", x: 690, y: 300,
    see: "A chalky white film or streaks on the brick, often after rain or in spring.",
    why: "That's efflorescence — salts carried to the surface by water moving through the wall. The salt is harmless; the water behind it is the message.",
    level: "watch",
    youCan: "Dry-brush it off. If it keeps coming back in the same spot, find where water is getting in.",
    weDo: "Trace the moisture (caps, flashing, joints), fix it, then clean with masonry-safe methods — never a pressure washer on old brick.",
    cost: "Cleaning is low cost; the fix depends on the water source",
    service: { label: "Masonry Cleaning", href: "/masonry-cleaning" },
  },
  {
    id: "stair", label: "Stair-step crack", x: 330, y: 320,
    see: "A zig-zag crack that follows the mortar joints diagonally, like a staircase.",
    why: "Usually means part of the wall or foundation is moving — settling soil, frost heave, or a failing footing. Wide or growing cracks are structural.",
    level: "now",
    youCan: "Tape a dated pencil mark at each end. If it grows in a few weeks, or is wider than about 1/4\", call.",
    weDo: "Find and fix the cause first (foundation, drainage), then rebuild or stitch the cracked section.",
    cost: "Depends on cause — from a few hundred dollars to foundation work",
    service: { label: "Cracked Brick Repair", href: "/cracked-brick-repair" },
  },
  {
    id: "lintel", label: "Rust or cracks above a window", x: 520, y: 205,
    see: "Rust stains or a horizontal crack right above a window or door, or bricks pushed out at the corners.",
    why: "A steel lintel carries the brick over the opening. When it rusts, it swells and pushes the brick apart (rust-jacking).",
    level: "soon",
    youCan: "Check every opening — if one lintel is rusting, the others are the same age.",
    weDo: "Remove brick above the opening, replace or treat the lintel, add flashing, and rebuild the brick.",
    cost: "Typically $500–$1,500 per opening",
    service: { label: "Lintel Repair", href: "/lintel-repair" },
  },
  {
    id: "chimney", label: "Leaning or cracked chimney", x: 640, y: 60,
    see: "The chimney tilts, has cracks in the crown on top, or loose bricks near the roofline.",
    why: "Chimneys take the worst weather on the house. A cracked crown lets water straight down inside; a lean means the structure is failing.",
    level: "now",
    youCan: "Look from the street with binoculars. Don't use the fireplace if bricks are loose or it leans.",
    weDo: "Rebuild the crown, repair or rebuild the stack above the roofline, and add a cap to keep water out.",
    cost: "Typically $200 for small repairs up to $10,000+ for a rebuild",
    service: { label: "Chimney Repair", href: "/chimney-repair" },
  },
];

function BrickWall({ active, onPick }: { active: string; onPick: (id: string) => void }) {
  return (
    <svg viewBox="0 0 800 520" className="w-full h-auto rounded-2xl border border-slate-200 bg-sky-50" role="img" aria-label="Drawing of a brick house wall with six problem areas you can tap">
      <defs>
        <pattern id="brick" width="60" height="26" patternUnits="userSpaceOnUse">
          <rect width="60" height="26" fill="#d9d0c3" />
          <rect x="1.5" y="1.5" width="57" height="10" rx="1" fill="#a8432f" />
          <rect x="-28.5" y="14.5" width="57" height="10" rx="1" fill="#9c3d2b" />
          <rect x="31.5" y="14.5" width="57" height="10" rx="1" fill="#b04a35" />
        </pattern>
        <radialGradient id="efflo">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* roof + chimney */}
      <polygon points="40,150 400,40 760,150" fill="#475569" />
      <g transform="rotate(4 640 110)">
        <rect x="610" y="30" width="62" height="110" fill="url(#brick)" stroke="#7c2d1f" />
        <rect x="602" y="22" width="78" height="12" fill="#94a3b8" />
        <path d="M620 22 l8 9 l-5 7" stroke="#334155" strokeWidth="2" fill="none" />
      </g>
      {/* wall */}
      <rect x="40" y="150" width="720" height="340" fill="url(#brick)" />
      {/* window + lintel */}
      <rect x="440" y="222" width="160" height="120" fill="#bae6fd" stroke="#e2e8f0" strokeWidth="8" />
      <line x1="520" y1="222" x2="520" y2="342" stroke="#e2e8f0" strokeWidth="6" />
      <rect x="428" y="206" width="184" height="12" fill="#7c2d12" />
      <rect x="440" y="206" width="40" height="12" fill="#c2410c" opacity="0.8" />
      <path d="M612 210 l14 -6 l10 4" stroke="#1e293b" strokeWidth="2" fill="none" />
      {/* recessed mortar area */}
      <g stroke="#57534e" strokeWidth="3" opacity="0.85">
        {[372, 385, 398, 411, 424].map((y) => <line key={y} x1="95" y1={y} x2="215" y2={y} />)}
      </g>
      {/* stair-step crack */}
      <polyline points="250,250 280,250 280,276 310,276 310,302 340,302 340,328 370,328 370,354 400,354 400,380" stroke="#111827" strokeWidth="3" fill="none" />
      {/* spalling */}
      {[[520, 415], [580, 441], [610, 415]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="50" height="10" fill="#e7b9a6" stroke="#7c2d1f" strokeDasharray="3 2" />
      ))}
      {/* efflorescence */}
      <ellipse cx="690" cy="300" rx="55" ry="40" fill="url(#efflo)" />
      {/* door */}
      <rect x="250" y="390" width="80" height="100" fill="#334155" />
      {/* hotspots */}
      {symptoms.map((s, i) => {
        const on = s.id === active;
        return (
          <g
            key={s.id}
            role="button"
            tabIndex={0}
            aria-label={`Problem ${i + 1}: ${s.label}`}
            aria-pressed={on}
            onClick={() => onPick(s.id)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(s.id); } }}
            className="cursor-pointer focus:outline-none"
          >
            <circle cx={s.x} cy={s.y} r={on ? 24 : 20} fill={on ? "#9e1b22" : "#ffffff"} stroke="#9e1b22" strokeWidth="4" className="transition-all">
              {!on && <animate attributeName="r" values="18;22;18" dur="2s" repeatCount="indefinite" />}
            </circle>
            <text x={s.x} y={s.y + 6} textAnchor="middle" fontSize="18" fontWeight="800" fill={on ? "#ffffff" : "#9e1b22"} pointerEvents="none">{i + 1}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function BrickDoctor() {
  const tool = getLearnTool("brick-doctor")!;
  const [active, setActive] = useState(symptoms[0].id);
  const s = symptoms.find((x) => x.id === active)!;

  return (
    <LearnLayout
      tool={tool}
      intro={<>Most brick problems give clear warning signs years before they get expensive. <strong>Tap a numbered spot</strong> on the wall (or pick from the list) to see what it means, how urgent it is, and what you can check yourself.</>}
    >
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-3">
          <BrickWall active={active} onPick={setActive} />
          <div className="mt-4 grid sm:grid-cols-2 gap-2">
            {symptoms.map((x, i) => (
              <button
                key={x.id}
                type="button"
                onClick={() => setActive(x.id)}
                className={`text-left px-3 py-2 rounded-lg border text-sm font-semibold transition-colors ${x.id === active ? "bg-primary text-white border-primary" : "bg-white text-slate-700 border-slate-200 hover:border-primary/50"}`}
                data-testid={`btn-symptom-${x.id}`}
              >
                {i + 1}. {x.label}
              </button>
            ))}
          </div>
        </div>

        <article className="lg:col-span-2 lg:sticky lg:top-28 rounded-2xl border border-slate-200 shadow-lg p-6 bg-white" aria-live="polite" data-testid="panel-diagnosis">
          <UrgencyBadge level={s.level} />
          <h2 className="text-2xl font-black text-slate-900 font-heading mt-3 mb-4">{s.label}</h2>
          <dl className="space-y-4 text-slate-700">
            <div><dt className="font-bold text-slate-900 flex items-center gap-2"><Search className="h-4 w-4 text-primary" /> What you're seeing</dt><dd className="mt-1">{s.see}</dd></div>
            <div><dt className="font-bold text-slate-900 flex items-center gap-2"><Lightbulb className="h-4 w-4 text-primary" /> Why it happens</dt><dd className="mt-1">{s.why}</dd></div>
            <div className="rounded-lg bg-slate-50 p-3"><dt className="font-bold text-slate-900">Check it yourself</dt><dd className="mt-1">{s.youCan}</dd></div>
            <div><dt className="font-bold text-slate-900 flex items-center gap-2"><Wrench className="h-4 w-4 text-primary" /> How we fix it</dt><dd className="mt-1">{s.weDo}</dd></div>
            <div><dt className="font-bold text-slate-900">Ballpark cost</dt><dd className="mt-1">{s.cost}</dd></div>
          </dl>
          <Link href={s.service.href} className="mt-5 inline-flex items-center gap-1 text-primary font-bold hover:underline">
            Learn about {s.service.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </article>
      </div>

      <div className="mt-10 rounded-xl bg-amber-50 border border-amber-200 p-5 text-amber-900 text-sm">
        <strong>Safety first:</strong> loose bricks near a roofline, a leaning chimney, or a crack you can fit a finger into should be looked at by a professional before winter. This guide is general information — every wall is different.
      </div>
    </LearnLayout>
  );
}
