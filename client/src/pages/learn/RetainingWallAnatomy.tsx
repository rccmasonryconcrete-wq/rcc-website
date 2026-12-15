import { useState } from "react";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import LearnLayout from "@/components/learn/LearnLayout";
import { getLearnTool } from "@shared/learnTools";

interface Part { id: string; name: string; text: string; missing: string }
const parts: Part[] = [
  { id: "base", name: "Compacted base", text: "A trench of compacted crushed stone under the first course, often with the bottom block buried below grade. It keeps the wall level and stops it from settling.", missing: "Without it, the wall settles unevenly and starts to tip." },
  { id: "blocks", name: "Wall blocks with setback", text: "Each course steps back slightly into the hill, so the wall leans into the soil it holds back.", missing: "A wall built perfectly vertical with no setback has nothing working against the soil's push." },
  { id: "gravel", name: "Drainage stone", text: "Clean gravel right behind the wall lets water drain down instead of building up pressure against the back of the wall.", missing: "Backfilling with clay holds water like a sponge — this is the #1 reason walls bulge." },
  { id: "pipe", name: "Perforated drain pipe", text: "A pipe at the bottom of the gravel carries collected water out the end of the wall, away from the base.", missing: "Water pools at the base, softens the soil and freezes behind the wall in winter." },
  { id: "fabric", name: "Filter fabric", text: "Fabric between the gravel and the soil stops dirt from washing into the gravel and clogging it.", missing: "Over a few years the drainage stone silts up and stops working." },
  { id: "grid", name: "Geogrid reinforcement", text: "Layers of grid fabric laid between courses and run back into the soil tie the wall and the hill together into one heavy block. Taller walls need it.", missing: "Taller walls without grid can rotate or slide outward." },
];

function Section({ broken, active, onPick }: { broken: boolean; active: string; onPick: (id: string) => void }) {
  const on = (id: string) => (active === id ? { stroke: "#9e1b22", strokeWidth: 4 } : { stroke: "#334155", strokeWidth: 1 });
  const tilt = broken ? "rotate(-5 150 330)" : "";
  const hit = (id: string) => ({
    onClick: () => onPick(id),
    role: "button" as const,
    tabIndex: 0,
    "aria-label": parts.find((p) => p.id === id)!.name,
    onKeyDown: (e: React.KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(id); } },
    className: "cursor-pointer",
  });
  return (
    <svg viewBox="0 0 600 380" className="w-full h-auto rounded-2xl border border-slate-200" role="img" aria-label={broken ? "Retaining wall leaning from trapped water" : "Retaining wall cross-section with drainage"}>
      <rect width="600" height="380" fill="#e0f2fe" />
      {/* retained soil */}
      <path d="M150 60 L600 60 L600 380 L150 380 Z" fill={broken ? "#6b5b45" : "#92400e"} opacity="0.9" />
      {broken && <path d="M150 140 L600 140 L600 380 L150 380 Z" fill="#38bdf8" opacity="0.35" />}
      {/* lower ground */}
      <rect x="0" y="330" width="160" height="50" fill="#a16207" />
      {!broken && (
        <>
          {/* geogrid */}
          {[110, 190, 270].map((y) => (
            <line key={y} x1="150" y1={y} x2="470" y2={y} strokeDasharray="10 6" {...on("grid")} stroke={active === "grid" ? "#9e1b22" : "#facc15"} strokeWidth={active === "grid" ? 5 : 4} {...hit("grid")} />
          ))}
          {/* gravel — follows the battered back of the wall */}
          <polygon points="150,340 192,70 258,70 236,340" fill="#a8a29e" {...on("gravel")} {...hit("gravel")} />
          {Array.from({ length: 60 }).map((_, i) => {
            const t = ((i * 37) % 100) / 100;            // 0..1 down the wall
            const yy = 78 + t * 255;
            const left = 192 - (yy - 70) * (42 / 270) + 6;
            const right = 258 - (yy - 70) * (22 / 270) - 6;
            const xx = left + (((i * 53) % 100) / 100) * (right - left);
            return <circle key={i} cx={xx} cy={yy} r="4" fill="#78716c" pointerEvents="none" />;
          })}
          {/* fabric */}
          <line x1="258" y1="70" x2="236" y2="340" strokeDasharray="4 3" {...on("fabric")} stroke={active === "fabric" ? "#9e1b22" : "#f8fafc"} strokeWidth={active === "fabric" ? 6 : 4} {...hit("fabric")} />
          {/* pipe */}
          <circle cx="196" cy="318" r="16" fill="#111827" {...on("pipe")} {...hit("pipe")} />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={187 + i * 6} cy={312} r="2" fill="#e5e7eb" pointerEvents="none" />)}
        </>
      )}
      {/* base */}
      <rect x="40" y="335" width="150" height="30" fill="#78716c" {...on("base")} {...hit("base")} />
      {/* blocks */}
      <g transform={tilt} className="transition-transform duration-700">
        {Array.from({ length: 7 }).map((_, i) => {
          const y = 300 - i * 38;
          const x = 70 + i * 6;
          return <rect key={i} x={x} y={y} width="80" height="36" rx="3" fill="#94a3b8" {...on("blocks")} {...hit("blocks")} />;
        })}
      </g>
      {broken && (
        <g fill="#0369a1" stroke="#0369a1" strokeWidth="3">
          {[150, 210, 270].map((y) => (
            <g key={y}><line x1="300" y1={y} x2="235" y2={y} /><polygon points={`238,${y - 8} 238,${y + 8} 224,${y}`} /></g>
          ))}
          <text x="310" y="215" fontSize="15" fontWeight="800" stroke="none">trapped water pushes</text>
        </g>
      )}
      <text x="460" y="90" fontSize="14" fontWeight="700" fill="#fff">soil held back</text>
    </svg>
  );
}

export default function RetainingWallAnatomy() {
  const tool = getLearnTool("retaining-wall-anatomy")!;
  const [broken, setBroken] = useState(false);
  const [active, setActive] = useState("gravel");
  const p = parts.find((x) => x.id === active)!;

  return (
    <LearnLayout
      tool={tool}
      intro={<>A retaining wall holds back tons of soil — and after a rain, tons of water. Most of what makes a wall last is <strong>hidden behind it</strong>. Tap each part, then see what happens when drainage is skipped.</>}
    >
      <div className="inline-flex rounded-xl border border-slate-200 p-1 mb-6 bg-slate-50" role="tablist">
        <button type="button" role="tab" aria-selected={!broken} onClick={() => setBroken(false)}
          className={`px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 ${!broken ? "bg-white shadow text-emerald-700" : "text-slate-600"}`}>
          <CheckCircle2 className="h-4 w-4" /> Built with drainage
        </button>
        <button type="button" role="tab" aria-selected={broken} onClick={() => setBroken(true)}
          className={`px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 ${broken ? "bg-white shadow text-red-700" : "text-slate-600"}`}>
          <AlertTriangle className="h-4 w-4" /> No drainage
        </button>
      </div>

      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-3">
          <Section broken={broken} active={active} onPick={setActive} />
          <div className="flex flex-wrap gap-2 mt-4">
            {parts.map((x) => (
              <button key={x.id} type="button" onClick={() => { setActive(x.id); setBroken(false); }}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold border ${x.id === active ? "bg-primary text-white border-primary" : "bg-white border-slate-200 text-slate-700 hover:border-primary/50"}`}>
                {x.name}
              </button>
            ))}
          </div>
        </div>
        <article className="lg:col-span-2 rounded-2xl border border-slate-200 shadow-lg p-6 bg-white" aria-live="polite">
          {broken ? (
            <>
              <h2 className="text-2xl font-black text-red-700 font-heading mb-3">Why walls lean and fail</h2>
              <p className="text-slate-700 mb-3">With no drainage, every rain soaks the soil behind the wall. Wet soil is much heavier, and in winter that water freezes and expands. The wall gets pushed from behind until it bulges, leans or collapses.</p>
              <p className="text-slate-700">Rebuilding a failed wall usually costs more than building it right the first time — the old wall has to come out first.</p>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-black text-slate-900 font-heading mb-3">{p.name}</h2>
              <p className="text-slate-700 mb-3">{p.text}</p>
              <p className="text-slate-700"><strong className="text-red-700">If it's missing:</strong> {p.missing}</p>
            </>
          )}
        </article>
      </div>

      <div className="mt-10 rounded-2xl bg-slate-50 border border-slate-200 p-6">
        <h3 className="font-black text-slate-900 text-lg mb-3">Warning signs your wall is failing</h3>
        <ul className="grid sm:grid-cols-2 gap-2 text-slate-700">
          {["Bulging or bowing in the middle", "Leaning forward at the top", "Cracks or blocks shifting apart", "Soil or water seeping through the face", "Sinking or tipping at one end", "Puddles or soggy ground at the base"].map((x) => (
            <li key={x} className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-amber-600 shrink-0" /> {x}</li>
          ))}
        </ul>
        <p className="text-sm text-slate-500 mt-4">Taller walls (often anything over about 4 feet, or walls holding up a driveway or slope) usually need an engineered design and a village permit. We'll tell you if yours does.</p>
      </div>
    </LearnLayout>
  );
}
