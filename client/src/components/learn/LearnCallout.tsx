import { GraduationCap } from "lucide-react";
import { Link } from "wouter";
import { ToolCard } from "@/components/learn/LearnLayout";
import { learnTools } from "@shared/learnTools";

/** "Try the interactive guide" strip shown on matching service pages. */
export default function LearnCallout({ slugs, heading }: { slugs: string[]; heading?: string }) {
  const tools = slugs.map((s) => learnTools.find((t) => t.slug === s)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  if (tools.length === 0) return null;
  return (
    <section className="py-14 bg-white border-t" data-testid="section-learn-callout">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="inline-flex items-center gap-2 text-primary font-bold uppercase text-xs tracking-wider mb-1"><GraduationCap className="h-4 w-4" /> Interactive guides</p>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 font-heading">{heading ?? "See it for yourself"}</h2>
          </div>
          <Link href="/learn" className="text-primary font-bold text-sm hover:underline">Learning Center →</Link>
        </div>
        <div className={`grid gap-5 ${tools.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {tools.map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </div>
    </section>
  );
}
