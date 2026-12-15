import { FlaskConical, Grid3x3, Layers } from "lucide-react";
import { buildStandardData } from "@/data/buildStandardData";

interface BuildStandardSectionProps {
  variant: keyof typeof buildStandardData | string;
  className?: string;
}

export default function BuildStandardSection({ variant, className = "" }: BuildStandardSectionProps) {
  const copy = buildStandardData[variant];
  if (!copy) return null;

  const pillars = [
    { icon: FlaskConical, ...copy.mix },
    { icon: Grid3x3, ...copy.reinforcement },
    { icon: Layers, ...copy.subBase },
  ];

  return (
    <section className={`py-20 bg-slate-900 relative overflow-hidden ${className}`} data-testid="section-build-standard">
      <div
        className="absolute inset-0 opacity-10"
        style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "28px 28px" }}
      ></div>
      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-primary font-bold uppercase tracking-widest text-sm mb-3">The RCC Difference</p>
          <h2 className="text-3xl md:text-4xl font-black text-white font-heading mb-5">Our Build Standard</h2>
          <p className="text-lg text-slate-300 leading-relaxed">{copy.intro}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:bg-white/10 transition-colors"
              data-testid={`card-build-standard-${i}`}
            >
              <div className="bg-primary/20 text-primary w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                <pillar.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 font-heading">{pillar.title}</h3>
              <p className="text-slate-300 leading-relaxed text-sm">{pillar.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
