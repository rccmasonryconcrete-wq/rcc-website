/** Plain local-knowledge section: a heading, short paragraphs, then towns linked to their pages. */
import { Link } from "wouter";
import { cityHref } from "@/components/CityLink";
import { cityToSlug, isPriorityCitySlug } from "@shared/cities";

export default function LocalNotes({ id, heading, notes, towns, hub }: {
  id: string;
  heading: string;
  notes: { title: string; body: string }[];
  towns: string[];
  /** Which town page to link to, e.g. "/masonry-services" */
  hub: "/service-area" | "/concrete-services" | "/masonry-services";
}) {
  return (
    <section id={id} className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-black text-foreground mb-8">{heading}</h2>
        <div className="space-y-6">
          {notes.map((n) => (
            <div key={n.title}>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{n.title}</h3>
              <p className="text-lg text-slate-600 leading-relaxed">{n.body}</p>
            </div>
          ))}
        </div>
        <p className="text-lg text-slate-600 leading-relaxed mt-8">
          Towns we work in include{" "}
          {towns.filter((t) => isPriorityCitySlug(cityToSlug(t))).map((t, i, all) => (
            <span key={t}>
              {i > 0 ? (i === all.length - 1 ? " and " : ", ") : ""}
              <Link href={cityHref(hub, t)} className="text-primary font-semibold hover:underline">{t}</Link>
            </span>
          ))}
          .
        </p>
      </div>
    </section>
  );
}
