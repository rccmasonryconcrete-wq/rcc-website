import { Link } from "wouter";
import { BookOpen, ArrowRight } from "lucide-react";
import { blogMeta } from "@/data/blog";

interface RelatedReadingProps {
  slugs: string[];
  heading?: string;
}

export default function RelatedReading({ slugs, heading = "Helpful Guides & Related Reading" }: RelatedReadingProps) {
  const articles = slugs
    .map((slug) => blogMeta.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  if (articles.length === 0) return null;

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-200" data-testid="section-related-reading">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-3 mb-3">
          <BookOpen className="h-6 w-6 text-primary" />
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 font-heading text-center">{heading}</h2>
        </div>
        <p className="text-slate-600 text-center mb-10 max-w-2xl mx-auto">
          Learn more from our in-depth guides written by the RCC team for Northern Illinois homeowners and businesses.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group flex flex-col p-6 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/40 transition-all"
              data-testid={`link-related-article-${article.slug}`}
            >
              <h3 className="font-bold text-slate-900 text-lg leading-snug mb-2 group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">{article.excerpt}</p>
              <span className="inline-flex items-center gap-1.5 text-primary font-bold text-sm">
                Read the guide
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
