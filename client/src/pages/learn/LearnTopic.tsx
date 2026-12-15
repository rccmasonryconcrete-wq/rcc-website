import { Link, useParams } from "wouter";
import { ChevronRight, Clock } from "lucide-react";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import NotFound from "@/pages/not-found";
import { ToolCard, NextStepCTA } from "@/components/learn/LearnLayout";
import { learnTopics, learnTools, topicForArticle } from "@shared/learnTools";
import { blogMeta } from "@/data/blog";

export default function LearnTopic() {
  const params = useParams<{ topic: string }>();
  const topic = learnTopics.find((t) => t.slug === params.topic);
  if (!topic) return <NotFound />;

  const articles = blogMeta
    .filter((a) => topicForArticle(a.slug, a.category) === topic.slug)
    .sort((a, b) => (b.dateISO || "").localeCompare(a.dateISO || ""));
  const tools = learnTools.filter((t) => topic.toolSlugs.includes(t.slug));

  return (
    <div className="min-h-screen bg-white font-sans text-foreground">
      <SEO title={topic.metaTitle} description={topic.metaDescription} canonical={`/learn/topics/${topic.slug}`} />

      <section className="bg-gradient-to-b from-slate-50 to-white border-b">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl py-10 md:py-14">
          <nav className="flex items-center gap-1 text-sm text-slate-500 mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link href="/learn" className="hover:text-primary">Learning Center</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-slate-700 font-medium">{topic.name}</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 font-heading leading-tight mb-3">{topic.name}</h1>
          <p className="text-lg text-slate-600 max-w-3xl">{topic.intro}</p>
          <div className="flex flex-wrap gap-2 mt-6">
            {learnTopics.filter((t) => t.slug !== topic.slug).map((t) => (
              <Link key={t.slug} href={`/learn/topics/${t.slug}`} className="px-3 py-1.5 rounded-full text-sm font-semibold border border-slate-200 bg-white text-slate-700 hover:border-primary hover:text-primary">{t.name}</Link>
            ))}
          </div>
        </div>
      </section>

      {tools.length > 0 && (
        <section className="container mx-auto px-4 md:px-6 max-w-6xl pt-12">
          <h2 className="text-2xl font-black text-slate-900 font-heading mb-5">Interactive tools</h2>
          <div className="grid md:grid-cols-3 gap-5">{tools.map((t) => <ToolCard key={t.slug} tool={t} />)}</div>
        </section>
      )}

      <section className="container mx-auto px-4 md:px-6 max-w-6xl py-12">
        <h2 className="text-2xl font-black text-slate-900 font-heading mb-5">{articles.length} guides</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {articles.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex flex-col rounded-2xl border border-slate-200 overflow-hidden bg-white hover:shadow-lg hover:border-primary/40 transition-all">
              {a.heroImage && <img src={a.heroImage} alt={a.title} loading="lazy" decoding="async" width={400} height={225} className="w-full aspect-video object-cover" />}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-slate-900 leading-snug group-hover:text-primary">{a.title}</h3>
                <p className="text-sm text-slate-600 mt-2 flex-1 line-clamp-3">{a.excerpt}</p>
                <p className="text-xs text-slate-400 mt-3 flex items-center gap-1"><Clock className="h-3 w-3" /> {a.readTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 max-w-6xl pb-14"><NextStepCTA /></section>
      <Footer />
    </div>
  );
}
