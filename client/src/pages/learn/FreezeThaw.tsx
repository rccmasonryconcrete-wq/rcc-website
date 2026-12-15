import { useEffect, useState } from "react";
import { Play, Pause, ChevronLeft, ChevronRight, Thermometer } from "lucide-react";
import LearnLayout from "@/components/learn/LearnLayout";
import { getLearnTool } from "@shared/learnTools";

interface Stage { title: string; temp: string; cold: boolean; text: string }

const stages: Stage[] = [
  { title: "1. A healthy joint", temp: "50°F", cold: false, text: "Solid mortar sheds rain. Water runs down the face of the wall and drips away." },
  { title: "2. A tiny crack lets water in", temp: "45°F", cold: false, text: "After years of weather, mortar shrinks and cracks. Rain now soaks into the joint instead of running off." },
  { title: "3. It freezes — and pushes", temp: "18°F", cold: true, text: "Water expands about 9% when it turns to ice. That ice acts like a wedge, prying the crack wider from the inside." },
  { title: "4. It thaws — and more water gets in", temp: "40°F", cold: false, text: "The ice melts, leaving a bigger gap. The next rain fills it deeper than before." },
  { title: "5. Dozens of cycles later", temp: "Every winter", cold: true, text: "Northern Illinois swings above and below freezing again and again each winter. Joints crumble and brick faces pop off (spalling)." },
  { title: "6. The fix: seal the joint", temp: "Spring–fall", cold: false, text: "Tuckpointing removes the failed mortar and repacks fresh, color-matched mortar so water can't get a foothold. Caught early, it's the cheapest fix there is." },
];

function Scene({ s }: { s: number }) {
  const crack = s >= 1 && s <= 4;
  const gap = s === 0 ? 0 : s === 1 ? 3 : s === 2 ? 8 : s === 3 ? 9 : 14;
  const water = s === 1 || s === 3;
  const ice = s === 2 || s === 4;
  const fixed = s === 5;
  return (
    <svg viewBox="0 0 600 340" className="w-full h-auto rounded-2xl border border-slate-200" role="img" aria-label={stages[s].title}>
      <rect width="600" height="340" fill={stages[s].cold ? "#e0f2fe" : "#f1f5f9"} className="transition-colors duration-700" />
      {/* rain or snow */}
      {Array.from({ length: 18 }).map((_, i) => {
        const x = 30 + i * 32;
        return stages[s].cold ? (
          <circle key={i} cx={x} cy={20 + (i % 4) * 14} r="3" fill="#ffffff" stroke="#bae6fd" />
        ) : (
          <line key={i} x1={x} y1={10 + (i % 3) * 12} x2={x - 4} y2={26 + (i % 3) * 12} stroke="#38bdf8" strokeWidth="2" />
        );
      })}
      {/* top brick */}
      <rect x="60" y="80" width="480" height="100" rx="4" fill="#a8432f" />
      {s === 4 && <path d="M120 180 l40 -26 l60 10 l30 16 z" fill="#e7b9a6" stroke="#7c2d1f" strokeDasharray="3 2" />}
      {/* mortar joint */}
      <rect x="60" y="180" width="480" height="28" fill={fixed ? "#cbd5e1" : "#d6d3d1"} />
      {fixed && <rect x="60" y="180" width="480" height="28" fill="#e2e8f0" stroke="#16a34a" strokeWidth="3" />}
      {/* crack */}
      {crack || s === 4 ? (
        <path
          d={`M300 180 L${300 - gap} 188 L${300 + gap / 2} 196 L${300 - gap / 2} 208 L${300 + gap} 208 L${300 + gap / 2} 196 L${300 + gap * 1.5} 188 L${300 + gap} 180 Z`}
          fill={ice ? "#a5f3fc" : water ? "#38bdf8" : "#57534e"}
          stroke="#1e293b"
          strokeWidth="1.5"
          className="transition-all duration-700"
        />
      ) : null}
      {s === 4 && <rect x="420" y="190" width="70" height="18" fill="#57534e" opacity="0.7" />}
      {/* bottom brick */}
      <rect x="60" y="208" width="480" height="100" rx="4" fill="#9c3d2b" />
      {/* ice expansion arrows */}
      {ice && (
        <g stroke="#0369a1" strokeWidth="3" fill="#0369a1">
          <line x1="300" y1="176" x2="300" y2="150" /><polygon points="292,152 308,152 300,140" />
          <line x1="300" y1="212" x2="300" y2="238" /><polygon points="292,236 308,236 300,248" />
        </g>
      )}
      {ice && <text x="318" y="152" fontSize="15" fontWeight="800" fill="#0369a1">ice expands ~9%</text>}
      {water && <text x="318" y="160" fontSize="15" fontWeight="800" fill="#0284c7">water soaks in</text>}
      {fixed && <text x="300" y="232" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">fresh, sealed mortar joint ✓</text>}
      {s === 0 && <text x="300" y="232" textAnchor="middle" fontSize="15" fontWeight="800" fill="#ffffff">water runs off ↓</text>}
    </svg>
  );
}

export default function FreezeThaw() {
  const tool = getLearnTool("freeze-thaw")!;
  const [s, setS] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (s >= stages.length - 1) setPlaying(false);
      else setS(s + 1);
    }, 2800);
    return () => clearTimeout(t);
  }, [playing, s]);

  const stage = stages[s];
  return (
    <LearnLayout
      tool={tool}
      intro={<>Brick is tough. Water and our winters are tougher. Press <strong>play</strong> to watch how one small crack turns into a crumbling wall — and why fixing mortar early saves you from replacing brick later.</>}
    >
      <div className="grid lg:grid-cols-5 gap-8 items-start">
        <div className="lg:col-span-3">
          <Scene s={s} />
          <div className="flex items-center gap-3 mt-4">
            <button type="button" onClick={() => setS(Math.max(0, s - 1))} className="h-11 w-11 rounded-full border border-slate-200 flex items-center justify-center hover:border-primary" aria-label="Previous step">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => { if (s >= stages.length - 1) setS(0); setPlaying(!playing); }}
              className="h-11 px-5 rounded-full bg-primary text-white font-bold flex items-center gap-2 hover:bg-primary/90"
              data-testid="btn-freeze-play"
            >
              {playing ? <><Pause className="h-4 w-4" /> Pause</> : <><Play className="h-4 w-4" /> {s === 0 ? "Play" : s >= stages.length - 1 ? "Replay" : "Resume"}</>}
            </button>
            <button type="button" onClick={() => setS(Math.min(stages.length - 1, s + 1))} className="h-11 w-11 rounded-full border border-slate-200 flex items-center justify-center hover:border-primary" aria-label="Next step">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="flex gap-1.5 ml-auto" aria-hidden="true">
              {stages.map((_, i) => <span key={i} className={`h-2.5 w-2.5 rounded-full ${i === s ? "bg-primary" : "bg-slate-300"}`} />)}
            </div>
          </div>
        </div>
        <article className="lg:col-span-2 rounded-2xl border border-slate-200 shadow-lg p-6 bg-white min-h-[220px]" aria-live="polite">
          <p className={`inline-flex items-center gap-1 text-sm font-bold mb-2 ${stage.cold ? "text-sky-700" : "text-amber-700"}`}>
            <Thermometer className="h-4 w-4" /> {stage.temp}
          </p>
          <h2 className="text-2xl font-black text-slate-900 font-heading mb-3">{stage.title}</h2>
          <p className="text-slate-700 text-lg">{stage.text}</p>
        </article>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-4">
        {[
          ["Keep water off the wall", "Clean gutters, extend downspouts and aim sprinklers away from brick."],
          ["Check every spring", "Look for sunken joints, white stains and flaking brick after the thaw."],
          ["Don't trap moisture", "Avoid cheap sealers and hard cement patches on older brick — they can make spalling worse."],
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
