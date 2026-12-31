import { Link } from "wouter";
import { Wrench, Hammer, Building2, ArrowRight } from "lucide-react";

const paths = [
  {
    icon: Wrench,
    title: "Fix something",
    text: "Cracked brick, crumbling mortar, a leaning chimney, sinking or flaking concrete.",
    primary: { label: "Diagnose it with Brick Doctor", href: "/learn/brick-doctor" },
    links: [
      { label: "Tuckpointing", href: "/tuckpointing" },
      { label: "Chimney repair", href: "/chimney-repair" },
      { label: "Concrete repair", href: "/concrete-repair" },
      { label: "Foundation repair", href: "/foundation-repair" },
      { label: "Basement leaks", href: "/basement-waterproofing" },
    ],
  },
  {
    icon: Hammer,
    title: "Build something new",
    text: "Driveways, patios, stamped concrete, steps, retaining walls, brick and stone.",
    primary: { label: "Get a ballpark price", href: "/learn/cost-estimator" },
    links: [
      { label: "Driveways & patios", href: "/driveways-patios" },
      { label: "Stamped concrete", href: "/stamped-concrete" },
      { label: "Retaining walls", href: "/retaining-walls" },
      { label: "Stone & brick veneer", href: "/stone-masonry" },
    ],
  },
  {
    icon: Building2,
    title: "Commercial project",
    text: "GCs, property managers and businesses — flatwork, masonry restoration, bollards and more.",
    primary: { label: "See commercial services", href: "/commercial-services" },
    links: [
      { label: "Commercial masonry", href: "/commercial-masonry-contractor" },
      { label: "Commercial concrete", href: "/commercial-concrete" },
      { label: "Parking lots", href: "/parking-lot-concrete" },
      { label: "Safety bollards", href: "/commercial-bollard-installation" },
    ],
  },
];

/** "What do you need?" — sends each visitor down the right path in one click. */
export default function NeedPicker() {
  return (
    <section className="py-16 md:py-20 bg-white" data-testid="section-need-picker">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 font-heading mb-3">What do you need?</h2>
          <p className="text-lg text-slate-600">Pick one and we'll point you to the right place.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {paths.map((p) => (
            <div key={p.title} className="flex flex-col rounded-2xl border-2 border-slate-200 p-6 md:p-8 hover:border-primary/50 hover:shadow-xl transition-all bg-white">
              <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <p.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 font-heading mb-2">{p.title}</h3>
              <p className="text-slate-600 mb-5">{p.text}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {p.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-slate-800 font-semibold hover:text-primary inline-flex items-center gap-1">
                      <ArrowRight className="h-4 w-4 text-primary" /> {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={p.primary.href} className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md bg-slate-900 text-white font-bold hover:bg-primary transition-colors">
                {p.primary.label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
