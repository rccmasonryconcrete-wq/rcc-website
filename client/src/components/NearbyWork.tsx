import { Link } from "wouter";
import { projects } from "@/pages/ProjectPage";
import { mcHenryCountyCities, lakeCountyCities, cityToSlug } from "@shared/cities";
import { blogTitles } from "@shared/pageTitles";
import { isRetiredBlogSlug } from "@shared/redirects";

// Photos too small to show large without looking blurry
const TOO_SMALL = /cracked_brick|tuckpointing_crew|boulder|flagstone|commercial_concrete_staircase|concrete_porch|nicodemus/;
// Too far away, or the job page names only a county or region instead of a town
const NO_TOWN = /Elwood|Woodridge| County|Northern Illinois/;
const town = (location: string) => location.split(",")[0];
const region = (city: string) =>
  mcHenryCountyCities.includes(city) ? "McHenry" : lakeCountyCities.includes(city) ? "Lake" : "Cook";

/** Real RCC jobs closest to this town: same town first, then same county. Each card names where the job actually was. */
export default function NearbyWork({ city }: { city: string; county: string }) {
  const here = region(city);
  const start = city.length; // different towns lead with different jobs
  const pool = projects.filter((p) => p.images[0].startsWith("/images/rcc_") && !TOO_SMALL.test(p.images[0]) && !NO_TOWN.test(p.location));
  const rank = (p: (typeof pool)[number]) => (town(p.location) === city ? 0 : region(town(p.location)) === here ? 1 : 2);
  const jobs = pool
    .map((p, i) => ({ p, i: (i + start) % pool.length }))
    .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i)
    .slice(0, 3)
    .map((x) => x.p);
  const articles = Object.entries(blogTitles).filter(([slug]) => slug.endsWith(`-${cityToSlug(city)}-il`) && !isRetiredBlogSlug(slug));
  return (
    <section className="py-16 bg-white border-t" data-testid="section-nearby-work">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3 font-heading">RCC jobs in and around {city}</h2>
        <p className="text-lg text-slate-600 mb-8">Finished work from our own crews, with the town where each job was done.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {jobs.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="group block">
              <img src={p.images[0]} alt={`${p.title} by RCC Masonry & Concrete in ${p.location}`} width={800} height={600} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
              <h3 className="mt-3 text-lg font-bold text-slate-900 group-hover:text-primary">{p.title}</h3>
              <p className="text-slate-600">{p.location}</p>
            </Link>
          ))}
        </div>
        {articles.length > 0 && (
          <div className="mt-10">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Reading for {city} homeowners</h3>
            <ul className="space-y-2">
              {articles.map(([slug, title]) => <li key={slug}><Link href={`/blog/${slug}`} className="text-primary font-semibold underline underline-offset-4">{title}</Link></li>)}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
