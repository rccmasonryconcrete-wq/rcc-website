import type { ReactNode } from "react";
import { Link } from "wouter";
import { Phone, FileText, ArrowRight, ChevronRight, GraduationCap } from "lucide-react";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { learnTools, type LearnTool } from "@shared/learnTools";

/** "Talk to a pro" box used at the end of every tool. */
export function NextStepCTA({ heading, text }: { heading?: string; text?: string }) {
  return (
    <div className="rounded-2xl bg-slate-950 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6" data-testid="learn-next-step">
      <div className="flex-1">
        <h3 className="text-xl md:text-2xl font-black font-heading mb-1">{heading ?? "Want a pro to look at yours?"}</h3>
        <p className="text-slate-300">{text ?? "Free on-site estimates across McHenry County, Lake County and the North Shore. We'll tell you honestly if it can wait."}</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 shrink-0">
        <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 h-12 px-5 rounded-md bg-primary font-bold hover:bg-primary/90">
          <FileText className="h-5 w-5" /> Free Quote
        </a>
        <a href="tel:224-441-5284" className="flex items-center justify-center gap-2 h-12 px-5 rounded-md bg-white text-slate-900 font-bold hover:bg-slate-100">
          <Phone className="h-5 w-5" /> (224) 441-5284
        </a>
      </div>
    </div>
  );
}

export function ToolCard({ tool }: { tool: LearnTool }) {
  return (
    <Link
      href={`/learn/${tool.slug}`}
      className="group flex flex-col p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-primary/40 transition-all"
      data-testid={`card-learn-${tool.slug}`}
    >
      <span className="text-4xl mb-3" aria-hidden="true">{tool.emoji}</span>
      <span className="font-black text-lg text-slate-900 font-heading group-hover:text-primary transition-colors">{tool.name}</span>
      <span className="text-slate-600 text-sm mt-1 flex-1">{tool.tagline}</span>
      <span className="mt-4 inline-flex items-center gap-1 text-primary font-bold text-sm">
        Try it · {tool.minutes} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
      </span>
    </Link>
  );
}

/** Page shell for an interactive Learning Center tool. */
export default function LearnLayout({ tool, intro, children }: { tool: LearnTool; intro: ReactNode; children: ReactNode }) {
  const others = learnTools.filter((t) => t.slug !== tool.slug).slice(0, 3);
  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO title={tool.metaTitle} description={tool.metaDescription} canonical={`/learn/${tool.slug}`} />

      <section className="bg-gradient-to-b from-slate-50 to-white border-b">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl py-10 md:py-14">
          <nav className="flex items-center gap-1 text-sm text-slate-500 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/learn" className="hover:text-primary">Learning Center</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-slate-700 font-medium">{tool.name}</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <GraduationCap className="h-4 w-4" /> Interactive guide · {tool.minutes}
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 font-heading leading-tight mb-4">
            <span aria-hidden="true">{tool.emoji} </span>{tool.name}
          </h1>
          <div className="text-lg text-slate-600 max-w-3xl">{intro}</div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 max-w-5xl py-10 md:py-14">
        {children}
      </section>

      <section className="container mx-auto px-4 md:px-6 max-w-5xl pb-12">
        <NextStepCTA />
        <p className="text-center text-sm text-slate-500 mt-4">
          Related service: <Link href={tool.relatedService.href} className="text-primary font-bold hover:underline">{tool.relatedService.label} →</Link>
        </p>
      </section>

      <section className="bg-slate-50 border-t py-12">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl font-black text-slate-900 font-heading">Keep learning</h2>
            <Link href="/learn" className="text-primary font-bold text-sm hover:underline">All tools & guides →</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {others.map((t) => <ToolCard key={t.slug} tool={t} />)}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/** Small colored urgency pill reused by several tools. */
export function UrgencyBadge({ level }: { level: "watch" | "soon" | "now" }) {
  const map = {
    watch: { label: "Keep an eye on it", cls: "bg-emerald-100 text-emerald-800 border-emerald-200" },
    soon: { label: "Fix this season", cls: "bg-amber-100 text-amber-800 border-amber-200" },
    now: { label: "Call a pro now", cls: "bg-red-100 text-red-800 border-red-200" },
  }[level];
  return <span className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wide ${map.cls}`}>{map.label}</span>;
}
