import { useState } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import LearnLayout from "@/components/learn/LearnLayout";
import { getLearnTool } from "@shared/learnTools";

interface Layer {
  id: string;
  name: string;
  right: { h: number; color: string; depth: string };
  cut: { h: number; color: string; depth: string };
  job: string;
  skipped: string;
}

const layers: Layer[] = [
  {
    id: "sealer", name: "Sealer",
    right: { h: 6, color: "#60a5fa", depth: "Thin coat, after curing" },
    cut: { h: 0, color: "#60a5fa", depth: "Skipped" },
    job: "A penetrating sealer slows down water and de-icing salt — the two things that cause surface flaking (scaling) in Illinois winters.",
    skipped: "Skipping it saves a little up front; salt damage in the first few winters costs a lot more.",
  },
  {
    id: "concrete", name: "Concrete slab",
    right: { h: 70, color: "#cbd5e1", depth: "4–6\" air-entrained concrete" },
    cut: { h: 46, color: "#cbd5e1", depth: "Thin pour, wrong mix" },
    job: "The part you see. Air-entrained concrete has microscopic air bubbles that give freezing water room to expand instead of cracking the surface.",
    skipped: "Thin slabs and non-air-entrained mixes crack under trucks and flake after a few freeze-thaw winters.",
  },
  {
    id: "rebar", name: "Reinforcement",
    right: { h: 10, color: "#78716c", depth: "Rebar or wire mesh, held mid-slab" },
    cut: { h: 0, color: "#78716c", depth: "Missing or lying on the ground" },
    job: "Steel holds cracked pieces together so a hairline crack stays a hairline crack instead of separating and sinking.",
    skipped: "Mesh left lying on the stone does nothing — it has to be lifted into the middle of the slab.",
  },
  {
    id: "base", name: "Compacted stone base",
    right: { h: 64, color: "#a8a29e", depth: "Several inches of crushed stone, compacted in layers" },
    cut: { h: 18, color: "#a8a29e", depth: "Thin, loose, or none" },
    job: "Gives the slab a firm, even, well-drained bed so water doesn't sit under it and freeze.",
    skipped: "The #1 shortcut. A thin or uncompacted base is why driveways sink, crack and heave.",
  },
  {
    id: "subgrade", name: "Prepared subgrade (soil)",
    right: { h: 70, color: "#92400e", depth: "Soft spots dug out, soil compacted & graded" },
    cut: { h: 70, color: "#b45309", depth: "Poured over soft soil / old roots" },
    job: "The native ground. It's dug out, soft spots and organics removed, and graded so water runs away from the house and garage.",
    skipped: "Pouring over soft clay, old roots or fill leads to sinking corners within a few years.",
  },
];

function CrossSection({ mode, active, onPick }: { mode: "right" | "cut"; active: string; onPick: (id: string) => void }) {
  const SLAB_X = 30, SLAB_W = 470, LABEL_X = 540, TOP = 44;
  // Lay out the visible layers top-down.
  const visible = layers.filter((l) => l[mode].h > 0);
  let y = TOP;
  const placed = visible.map((l) => {
    const top = y;
    y += l[mode].h;
    return { l, top, h: l[mode].h };
  });
  const bottom = y;
  // Labels sit to the right with leader lines; keep them at least 22px apart.
  let lastLabel = -Infinity;
  const labelYs = placed.map((p) => {
    const want = p.top + p.h / 2;
    const ly = Math.max(want, lastLabel + 22);
    lastLabel = ly;
    return ly;
  });
  const H = Math.max(bottom, lastLabel) + 24;
  return (
    <svg viewBox={`0 0 760 ${H}`} className="w-full h-auto rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-100 to-white" role="img" aria-label={`Cross-section of a driveway, ${mode === "right" ? "built right" : "with corners cut"}`}>
      <text x={SLAB_X} y="28" fontSize="15" fontWeight="800" fill={mode === "right" ? "#166534" : "#9e1b22"}>
        {mode === "right" ? "Built right: every layer doing its job" : "Corner-cut build: thinner layers, missing steel & sealer"}
      </text>
      {placed.map(({ l, top, h }, i) => {
        const spec = l[mode];
        const on = l.id === active;
        const ly = labelYs[i];
        const pick = () => onPick(l.id);
        return (
          <g key={l.id} onClick={pick} className="cursor-pointer" role="button" tabIndex={0} aria-label={l.name}
             onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } }}>
            <rect x={SLAB_X} y={top} width={SLAB_W} height={h} fill={spec.color} stroke={on ? "#9e1b22" : "#475569"} strokeWidth={on ? 4 : 1} />
            {l.id === "base" && Array.from({ length: 36 }).map((_, k) => (
              <circle key={k} cx={SLAB_X + 12 + ((k * 53) % (SLAB_W - 24))} cy={top + 6 + ((k * 17) % Math.max(h - 10, 4))} r="3.5" fill="#78716c" />
            ))}
            {l.id === "rebar" && Array.from({ length: 11 }).map((_, k) => (
              <circle key={k} cx={SLAB_X + 22 + k * 43} cy={top + h / 2} r="4" fill="#44403c" />
            ))}
            {l.id === "concrete" && mode === "right" && (
              <>
                <line x1={SLAB_X + SLAB_W / 2} y1={top} x2={SLAB_X + SLAB_W / 2} y2={top + h / 4} stroke="#334155" strokeWidth="3" />
                <text x={SLAB_X + SLAB_W / 2 + 8} y={top + 16} fontSize="12" fill="#334155">control joint</text>
              </>
            )}
            {l.id === "concrete" && mode === "cut" && (
              <polyline points={`${SLAB_X + SLAB_W / 2 - 40},${top} ${SLAB_X + SLAB_W / 2 - 20},${top + 20} ${SLAB_X + SLAB_W / 2 - 30},${top + h}`} stroke="#1e293b" strokeWidth="2.5" fill="none" />
            )}
            {/* leader line + label */}
            <polyline points={`${SLAB_X + SLAB_W},${top + h / 2} ${SLAB_X + SLAB_W + 18},${top + h / 2} ${LABEL_X - 8},${ly}`} fill="none" stroke={on ? "#9e1b22" : "#94a3b8"} strokeWidth="1.5" />
            <text x={LABEL_X} y={ly + 5} fontSize="15" fontWeight={on ? 800 : 600} fill={on ? "#9e1b22" : "#0f172a"}>{l.name}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function DrivewayAnatomy() {
  const tool = getLearnTool("driveway-anatomy")!;
  const [mode, setMode] = useState<"right" | "cut">("right");
  const [active, setActive] = useState("base");
  const l = layers.find((x) => x.id === active)!;

  return (
    <LearnLayout
      tool={tool}
      intro={<>Two driveways can look identical on day one. What's <strong>underneath</strong> decides whether it lasts 30 years or starts cracking in three. Tap any layer, then flip between a driveway built right and one where corners were cut.</>}
    >
      <div className="inline-flex rounded-xl border border-slate-200 p-1 mb-6 bg-slate-50" role="tablist">
        <button type="button" role="tab" aria-selected={mode === "right"} onClick={() => setMode("right")}
          className={`px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 ${mode === "right" ? "bg-white shadow text-emerald-700" : "text-slate-600"}`}>
          <CheckCircle2 className="h-4 w-4" /> Built right
        </button>
        <button type="button" role="tab" aria-selected={mode === "cut"} onClick={() => setMode("cut")}
          className={`px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 ${mode === "cut" ? "bg-white shadow text-red-700" : "text-slate-600"}`}>
          <AlertTriangle className="h-4 w-4" /> Corners cut
        </button>
      </div>

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-3">
          <CrossSection mode={mode} active={active} onPick={setActive} />
          <div className="flex flex-wrap gap-2 mt-4">
            {layers.map((x) => (
              <button key={x.id} type="button" onClick={() => setActive(x.id)}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold border ${x.id === active ? "bg-primary text-white border-primary" : "bg-white border-slate-200 text-slate-700 hover:border-primary/50"}`}>
                {x.name}
              </button>
            ))}
          </div>
        </div>
        <article className="lg:col-span-2 rounded-2xl border border-slate-200 shadow-lg p-6 bg-white" aria-live="polite">
          <h2 className="text-2xl font-black text-slate-900 font-heading mb-3">{l.name}</h2>
          <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3"><p className="font-bold text-emerald-800">Built right</p><p className="text-emerald-900">{l.right.depth}</p></div>
            <div className="rounded-lg bg-red-50 border border-red-200 p-3"><p className="font-bold text-red-800">Corners cut</p><p className="text-red-900">{l.cut.depth}</p></div>
          </div>
          <p className="text-slate-700 mb-3"><strong>Its job:</strong> {l.job}</p>
          <p className="text-slate-700"><strong className="text-red-700">When it's skimped:</strong> {l.skipped}</p>
        </article>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-4">
        {[
          ["Ask about the base", "How many inches of stone, and is it compacted in layers? A vague answer is a red flag."],
          ["Ask about the mix", "Exterior concrete here should be air-entrained. Ask what strength and mix they're ordering."],
          ["Ask about joints", "Control joints should be planned so cracks happen in straight lines, not across the middle of a panel."],
        ].map(([h, t]) => (
          <div key={h} className="rounded-xl bg-slate-50 border border-slate-200 p-5">
            <h3 className="font-black text-slate-900 mb-1">{h}</h3>
            <p className="text-sm text-slate-600">{t}</p>
          </div>
        ))}
      </div>
    </LearnLayout>
  );
}
