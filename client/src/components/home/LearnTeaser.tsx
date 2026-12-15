import { Link } from "wouter";
import { GraduationCap } from "lucide-react";
import { ToolCard } from "@/components/learn/LearnLayout";
import { learnTools } from "@shared/learnTools";

export default function LearnTeaser() {
  const picks = ["brick-doctor", "driveway-anatomy", "freeze-thaw"]
    .map((s) => learnTools.find((t) => t.slug === s)!)
    .filter(Boolean);
  return (
    <section className="py-16 md:py-20 bg-slate-50 border-y" data-testid="section-learn-teaser">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-primary font-bold uppercase text-sm tracking-wider mb-2"><GraduationCap className="h-5 w-5" /> Learning Center</p>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 font-heading mb-3">Know what you're looking at</h2>
            <p className="text-lg text-slate-600">Interactive guides that show how brick and concrete really work — and what's worth fixing now versus later.</p>
          </div>
          <Link href="/learn" className="inline-flex items-center justify-center h-12 px-6 rounded-md border-2 border-slate-900 font-bold text-slate-900 hover:bg-slate-900 hover:text-white transition-colors shrink-0">
            Explore all tools
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {picks.map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </div>
    </section>
  );
}
