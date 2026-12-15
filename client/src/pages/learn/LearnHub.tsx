import { Link } from "wouter";
import { GraduationCap, BookOpen, ArrowRight } from "lucide-react";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { ToolCard, NextStepCTA } from "@/components/learn/LearnLayout";
import { learnTools, learnTopics, topicForArticle } from "@shared/learnTools";
import { blogMeta } from "@/data/blog";

export default function LearnHub() {
  const counts: Record<string, number> = {};
  for (const a of blogMeta) {
    const t = topicForArticle(a.slug, a.category);
    counts[t] = (counts[t] || 0) + 1;
  }
  const featured = learnTools.slice(0, 3);
  const rest = learnTools.slice(3);

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO
        title="Learning Center: Brick & Concrete Guides and Tools"
        description="Free interactive tools and guides from RCC Masonry & Concrete: diagnose brick damage, estimate project costs, and learn how driveways, walls and mortar really work."
        canonical="/learn"
      />

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url(/images/tuckpointing_brick_2-1024.webp)", backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
        <div className="relative container mx-auto px-4 md:px-6 max-w-6xl py-16 md:py-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider mb-5">
            <GraduationCap className="h-4 w-4" /> RCC Learning Center
          </div>
          <h1 className="text-4xl md:text-6xl font-black font-heading leading-tight max-w-3xl">
            Understand your brick &amp; concrete <span className="text-primary">before</span> you call anyone.
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mt-5">
            Free, hands-on tools from the crew that fixes this stuff every day. Diagnose a problem, see what's under a driveway, and get honest price ranges — no sales pitch required.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/learn/brick-doctor" className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-primary font-bold hover:bg-primary/90">🩺 Diagnose my wall</Link>
            <Link href="/learn/cost-estimator" className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-white text-slate-900 font-bold hover:bg-slate-100">🧮 Estimate a project</Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 max-w-6xl py-14">
        <h2 className="text-3xl font-black text-slate-900 font-heading mb-2">Start here</h2>
        <p className="text-slate-600 mb-8">The three tools homeowners use most.</p>
        <div className="grid md:grid-cols-3 gap-5">
          {featured.map((t) => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </section>

      <section className="bg-slate-50 border-y py-14">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <h2 className="text-3xl font-black text-slate-900 font-heading mb-2">See how it's built</h2>
          <p className="text-slate-600 mb-8">Interactive cutaways and animations that show what's going on inside the wall, the slab and the hill.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {rest.map((t) => <ToolCard key={t.slug} tool={t} />)}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 max-w-6xl py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900 font-heading mb-2">Guides by topic</h2>
            <p className="text-slate-600">{blogMeta.length} in-depth articles written for Northern Illinois homes and buildings.</p>
          </div>
          <Link href="/blog" className="hidden sm:inline text-primary font-bold hover:underline">All articles →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {learnTopics.map((t) => (
            <Link key={t.slug} href={`/learn/topics/${t.slug}`} className="group p-6 rounded-2xl border border-slate-200 bg-white hover:border-primary/40 hover:shadow-lg transition-all" data-testid={`card-topic-${t.slug}`}>
              <BookOpen className="h-6 w-6 text-primary mb-3" />
              <h3 className="font-black text-lg text-slate-900 font-heading group-hover:text-primary">{t.name}</h3>
              <p className="text-sm text-slate-600 mt-1">{t.intro}</p>
              <p className="mt-4 text-sm font-bold text-primary inline-flex items-center gap-1">
                {counts[t.slug] || 0} guides <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 max-w-6xl pb-14">
        <NextStepCTA heading="Still not sure what you need?" text="Send us a photo or book a free on-site look. We'll explain what we see in plain English." />
      </section>

      <Footer />
    </div>
  );
}
