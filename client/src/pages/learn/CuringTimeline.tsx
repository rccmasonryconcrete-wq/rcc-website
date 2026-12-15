import { useState } from "react";
import { Footprints, Car, Truck, Droplets, Snowflake, Ban, CheckCircle2, XCircle } from "lucide-react";
import LearnLayout from "@/components/learn/LearnLayout";
import { getLearnTool } from "@shared/learnTools";

// Approximate strength gain of typical concrete (% of 28-day strength).
const STRENGTH: [number, number][] = [[0, 0], [1, 16], [3, 40], [7, 68], [14, 88], [21, 95], [28, 100], [30, 101]];
function strengthAt(day: number): number {
  for (let i = 1; i < STRENGTH.length; i++) {
    const [d1, s1] = STRENGTH[i];
    const [d0, s0] = STRENGTH[i - 1];
    if (day <= d1) return Math.round(s0 + ((s1 - s0) * (day - d0)) / (d1 - d0));
  }
  return 100;
}

interface Rule { icon: typeof Car; label: string; okFrom: number; note: string }
const rules: Rule[] = [
  { icon: Footprints, label: "Walk on it", okFrom: 2, note: "Light foot traffic after about 24–48 hours." },
  { icon: Car, label: "Drive a car on it", okFrom: 7, note: "Passenger cars after about 7 days — stay off the edges." },
  { icon: Truck, label: "Heavy trucks, RVs, dumpsters", okFrom: 28, note: "Wait for full strength (about 28 days)." },
  { icon: Droplets, label: "Apply sealer", okFrom: 28, note: "Seal once it has cured — usually about a month in." },
];

const milestones: { day: number; title: string; text: string }[] = [
  { day: 0, title: "Pour day", text: "Keep people, pets and leaves off. In hot weather it's kept moist; in cold weather it's covered so it can't freeze." },
  { day: 2, title: "Light foot traffic", text: "You can walk on it carefully. Skip the bikes, skateboards and dragging anything heavy." },
  { day: 7, title: "Cars are OK", text: "It's around two-thirds of full strength — enough for normal cars. Avoid parking right on the edges." },
  { day: 14, title: "Mostly there", text: "Close to full strength, but hold off on heavy trucks and equipment." },
  { day: 28, title: "Full design strength", text: "Heavy vehicles are fine, and it's ready for sealer." },
];

export default function CuringTimeline() {
  const tool = getLearnTool("concrete-curing-timeline")!;
  const [day, setDay] = useState(7);
  const pct = strengthAt(day);
  const current = [...milestones].reverse().find((m) => day >= m.day)!;

  // strength curve path in a 560x180 box
  const pts = Array.from({ length: 31 }, (_, d) => `${20 + (d / 30) * 520},${170 - (strengthAt(d) / 100) * 150}`).join(" ");
  const cx = 20 + (day / 30) * 520;
  const cy = 170 - (pct / 100) * 150;

  return (
    <LearnLayout
      tool={tool}
      intro={<>New concrete isn't "dry" — it's <strong>curing</strong>, getting stronger every day for about a month. Drag the slider to see what's safe on each day, so your new driveway or patio gets off to the right start.</>}
    >
      <div className="rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 bg-white">
        <label htmlFor="day" className="flex items-end justify-between mb-3">
          <span className="font-black text-slate-900 font-heading text-lg">Days since the pour</span>
          <span className="text-4xl font-black text-primary">Day {day}</span>
        </label>
        <input id="day" type="range" min={0} max={30} value={day} onChange={(e) => setDay(Number(e.target.value))} className="w-full accent-[#9e1b22] h-2" data-testid="slider-day" />
        <div className="flex justify-between text-xs text-slate-400 mt-1"><span>Pour</span><span>1 week</span><span>2 weeks</span><span>3 weeks</span><span>~1 month</span></div>

        <div className="grid lg:grid-cols-2 gap-8 mt-8">
          <div>
            <svg viewBox="0 0 560 190" className="w-full h-auto" role="img" aria-label={`Concrete is about ${pct}% of full strength on day ${day}`}>
              <line x1="20" y1="170" x2="540" y2="170" stroke="#cbd5e1" />
              <line x1="20" y1="20" x2="540" y2="20" stroke="#e2e8f0" strokeDasharray="4 4" />
              <text x="24" y="16" fontSize="11" fill="#64748b">100% strength</text>
              <polyline points={pts} fill="none" stroke="#9e1b22" strokeWidth="4" strokeLinejoin="round" />
              <line x1={cx} y1="170" x2={cx} y2={cy} stroke="#9e1b22" strokeDasharray="3 3" />
              <circle cx={cx} cy={cy} r="8" fill="#9e1b22" stroke="#fff" strokeWidth="3" />
            </svg>
            <p className="text-center text-slate-600 mt-2">
              About <strong className="text-slate-900 text-xl">{pct}%</strong> of full strength
            </p>
          </div>
          <div aria-live="polite">
            <h2 className="text-2xl font-black text-slate-900 font-heading mb-2">{current.title}</h2>
            <p className="text-slate-700 mb-5">{current.text}</p>
            <ul className="space-y-2">
              {rules.map((r) => {
                const ok = day >= r.okFrom;
                const Icon = r.icon;
                return (
                  <li key={r.label} className={`flex items-start gap-3 rounded-lg border p-3 ${ok ? "bg-emerald-50 border-emerald-200" : "bg-slate-50 border-slate-200"}`}>
                    <Icon className={`h-5 w-5 mt-0.5 ${ok ? "text-emerald-700" : "text-slate-400"}`} />
                    <div className="flex-1">
                      <p className="font-bold text-slate-900 flex items-center gap-2">
                        {r.label} {ok ? <CheckCircle2 className="h-4 w-4 text-emerald-600" /> : <XCircle className="h-4 w-4 text-slate-400" />}
                      </p>
                      <p className="text-sm text-slate-600">{r.note}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-sky-50 border border-sky-200 p-5 flex gap-3">
          <Snowflake className="h-6 w-6 text-sky-700 shrink-0" />
          <div>
            <h3 className="font-black text-slate-900 mb-1">The first winter rule</h3>
            <p className="text-sm text-slate-700">Don't use rock salt or chemical de-icers on concrete during its first winter. Use sand for traction and shovel promptly. Salt on young concrete is the top cause of flaking surfaces.</p>
          </div>
        </div>
        <div className="rounded-xl bg-red-50 border border-red-200 p-5 flex gap-3">
          <Ban className="h-6 w-6 text-red-700 shrink-0" />
          <div>
            <h3 className="font-black text-slate-900 mb-1">Hairline cracks?</h3>
            <p className="text-sm text-slate-700">Thin shrinkage cracks, especially along control joints, are normal as concrete cures. Wide, uneven or sinking cracks aren't — call us if you see those.</p>
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-400 mt-4">Times are typical for standard mixes in mild weather. Cold weather slows curing; your crew will give you exact guidance for your pour.</p>
    </LearnLayout>
  );
}
