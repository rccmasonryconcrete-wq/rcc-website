import { useState } from "react";
import type { BeforeAfterPair } from "@/data/beforeAfter";

/** Drag (or use the keyboard) to wipe between a before and after photo. */
export default function BeforeAfterSlider({ pair }: { pair: BeforeAfterPair }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
      <div className="relative aspect-[4/3] select-none">
        <img src={pair.after} alt={`After: ${pair.title}`} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <img src={pair.before} alt={`Before: ${pair.title}`} loading="lazy" decoding="async" className="absolute inset-0 h-full object-cover max-w-none" style={{ width: `${10000 / Math.max(pos, 1)}%` }} />
        </div>
        <div className="absolute inset-y-0 w-1 bg-white shadow" style={{ left: `calc(${pos}% - 2px)` }} aria-hidden="true">
          <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 h-10 w-10 rounded-full bg-white shadow-lg flex items-center justify-center font-black text-slate-700">&lt; &gt;</span>
        </div>
        <span className="absolute top-3 left-3 px-2 py-1 rounded bg-black/70 text-white text-xs font-bold">BEFORE</span>
        <span className="absolute top-3 right-3 px-2 py-1 rounded bg-primary text-white text-xs font-bold">AFTER</span>
        <input
          type="range" min={0} max={100} value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          aria-label={`Compare before and after: ${pair.title}`}
        />
      </div>
      <figcaption className="p-4">
        <p className="font-black text-slate-900">{pair.title}</p>
        <p className="text-sm text-slate-600">{pair.caption}</p>
      </figcaption>
    </figure>
  );
}
