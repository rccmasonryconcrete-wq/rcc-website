import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { AGGREGATE_RATING } from "@shared/reviews";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { createWall, brick } from "@/lib/homeWall";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Run fn once per frame while the element is on screen and the page scrolls; onResize on real size changes. */
function onScrollNear(el: HTMLElement, fn: () => void, onResize?: () => void) {
  let q = 0;
  const near = () => { const r = el.getBoundingClientRect(); return r.bottom > -200 && r.top < innerHeight + 200; };
  const scroll = () => { if (!q) q = requestAnimationFrame(() => { q = 0; if (near()) fn(); }); };
  let w = innerWidth, h = innerHeight;
  // Phone address bars change the height a little on every scroll: ignore that.
  const resize = () => { if (innerWidth === w && Math.abs(innerHeight - h) < 120) return; w = innerWidth; h = innerHeight; onResize?.(); fn(); };
  addEventListener("scroll", scroll, { passive: true });
  addEventListener("resize", resize);
  fn();
  return () => { removeEventListener("scroll", scroll); removeEventListener("resize", resize); cancelAnimationFrame(q); };
}
/** 0 → 1 while a tall section scrolls past its pinned child. */
function pinProgress(el: HTMLElement) {
  const pin = el.firstElementChild as HTMLElement;
  const top = parseFloat(getComputedStyle(pin).top) || 0;
  const r = el.getBoundingClientRect();
  return clamp((top - r.top) / Math.max(1, r.height - pin.offsetHeight));
}

export function HeroWall() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const wall = createWall(cv.current!, reduced());
    let w = innerWidth;
    const resize = () => { if (innerWidth !== w) { w = innerWidth; wall.resize(); } };
    addEventListener("resize", resize);
    return () => { removeEventListener("resize", resize); wall.destroy(); };
  }, []);
  return (
    <>
      <section id="home" className="hs hs-top">
        <canvas ref={cv} role="img" aria-label="The letters RCC laid in brick" />
        <div className="hs-say">
          <h1>Masonry &amp; concrete contractor in McHenry &amp; Lake County, IL</h1>
          <p>RCC Masonry &amp; Concrete builds and repairs flatwork, foundations and structural masonry, from residential driveways to commercial projects.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a className="hs-btn" href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-quote-cta">Request a free quote</a>
            <a className="hs-btn alt" href="tel:224-441-5284" data-testid="link-cta-phone">Call (224) 441-5284</a>
          </div>
        </div>
      </section>
      <section className="hs hs-area">
        <img src="/images/home_hero-1024.webp" srcSet="/images/home_hero-640.webp 640w, /images/home_hero-1024.webp 1024w, /images/home_hero-1600.webp 1400w" sizes="(max-width: 800px) 100vw, 58vw" alt="Home with a stone chimney and stone walls" width={1400} height={1050} decoding="async" />
        <div>
          <h2>Serving McHenry County, Lake County and the North Shore</h2>
          <p>Licensed, bonded and insured. Based in Lakemoor, with quotes back within 24 hours.</p>
          <Link href="/projects" className="hs-btn">See our projects</Link>
        </div>
      </section>
    </>
  );
}

const steps = [
  ["Dig it out", "The old surface and soft soil come out, and the ground is graded so water runs away from the house."],
  ["Compact the gravel", "A packed stone base drains water and keeps the slab from settling through freeze and thaw."],
  ["Set forms and mesh", "Boards hold the shape. Steel mesh, with fiber in the mix, holds the concrete together."],
  ["Pour the concrete", "High-strength mix goes in from the garage to the street and gets leveled as it goes."],
  ["Finish and cure", "A broom finish gives tires grip, joints control the cracking, then it cures before you park on it."],
];

export function DrivewayBuild() {
  const root = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const [flat, setFlat] = useState(false);
  useEffect(() => {
    const el = root.current!;
    if (reduced()) { setFlat(true); return; }
    let model: { draw: (p: number) => void; resize: () => void; destroy: () => void } | null = null, gone = false;
    const li = Array.from(el.querySelectorAll("li")), bars = Array.from(el.querySelectorAll<HTMLElement>(".hs-bar b"));
    const draw = () => {
      const p = pinProgress(el), s = Math.min(4.999, p * 5);
      li.forEach((e, i) => e.classList.toggle("on", i === Math.floor(s)));
      bars.forEach((e, i) => { e.style.transform = `scaleX(${clamp(s - i)})`; });
      model?.draw(p);
    };
    const off = onScrollNear(el, draw, () => model?.resize());
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      import("@/lib/driveway3d")
        .then((m) => { if (!gone) { model = m.createDriveway(cv.current); draw(); } })
        .catch(() => { if (!gone) { off(); setFlat(true); } });
    }, { rootMargin: "900px 0px" });
    // The 3D code is large: fetch it once the visitor starts scrolling, not during the first view.
    const start = () => { removeEventListener("scroll", start); if (!gone) io.observe(el); };
    if (scrollY > 0) start(); else addEventListener("scroll", start, { passive: true });
    return () => { gone = true; removeEventListener("scroll", start); off(); io.disconnect(); model?.destroy(); };
  }, []);
  return (
    <section ref={root} className={`hs hs-build${flat ? " flat" : ""}`} data-testid="section-driveway-build">
      <div className="pin">
        <canvas ref={cv} role="img" aria-label="3D model of a concrete driveway being built in front of a brick house" />
        <div className="txt">
          <h2>Watch a concrete driveway go in, layer by layer</h2>
          <div className="hs-bar" aria-hidden="true">{steps.map(([t]) => <i key={t}><b /></i>)}</div>
          <ol>{steps.map(([t, d], i) => <li key={t} className={i ? "" : "on"}><h3>{t}</h3><p>{d}</p></li>)}</ol>
          <Link href="/driveways-patios" className="more">Concrete driveways and patios</Link>
        </div>
      </div>
    </section>
  );
}

const stats = [
  [AGGREGATE_RATING.ratingValue.toFixed(1), `Google rating, ${AGGREGATE_RATING.reviewCount} reviews`],
  ["500+", "Projects completed"], ["350+", "Customers served"], ["15+", "Years of field experience"],
];

export function MixerStats() {
  const road = useRef<HTMLDivElement>(null), truck = useRef<SVGSVGElement>(null), stripes = useRef<SVGGElement>(null);
  useEffect(() => {
    const r = road.current!, t = truck.current!, wheels = Array.from(t.querySelectorAll("[data-wheel]")), still = reduced();
    return onScrollNear(r, () => {
      const b = r.getBoundingClientRect(), g = t.getBoundingClientRect().width, p = clamp((innerHeight - b.top) / (innerHeight + b.height));
      const x = still ? b.width * 0.3 : -g * 0.6 + (b.width + g * 0.3) * p;
      t.style.transform = `translateX(${x}px)`;
      wheels.forEach((w) => w.setAttribute("transform", `rotate(${(x / b.height) * 210})`));
      stripes.current?.setAttribute("transform", `translate(${(x * 0.5) % 70} 0)`);
    });
  }, []);
  return (
    <section className="hs hs-stats" data-testid="section-stats">
      <div className="container mx-auto px-4 max-w-7xl"><dl>{stats.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl></div>
      <div className="hs-road" ref={road}>
        <svg ref={truck} viewBox="0 0 520 250" aria-hidden="true">
<rect x="20" y="178" width="470" height="18" fill="#1d2538"/>
<path d="M60 180L72 120H92L100 180ZM300 180L306 130H326L332 180Z" fill="#2b3550"/>
<clipPath id="dc"><path d="M34 70L96 34Q200 8 296 66L330 104Q336 128 318 142L96 168Q62 160 52 112Z"/></clipPath>
<g clipPath="url(#dc)"><rect width="360" height="190" fill="#fff"/><g ref={stripes} fill="#d5d4d1">{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 70 - 140} 0h26L${i * 70 - 60} 190h-26Z`}/>)}</g><path d="M40 128Q190 150 340 112V190H30Z" fill="#0f172a" opacity=".16"/></g>
<path d="M22 52L60 40 72 78 40 96Z" fill="#2b3550"/><path d="M14 98L44 92 30 150 8 156Z" fill="#b9b7b2"/>
<path d="M352 178V66Q352 54 364 54H424Q436 54 442 66L462 112 490 122Q498 126 498 136V186H352Z" fill="#fff"/>
<path d="M384 70H420Q428 70 431 77L446 112H384Z" fill="#22304d"/><path d="M384 70H404L390 112H384Z" fill="#46587c"/>
<path d="M352 150H498V186H352Z" fill="#d5d4d1"/><text x="390" y="143" fontFamily="Georgia,serif" fontWeight="700" fontSize="28" fill="#9c1621">RCC</text>
<rect x="484" y="136" width="14" height="12" fill="#ffd98a"/><rect x="340" y="38" width="7" height="140" fill="#b9b7b2"/>
{[92, 158, 300, 444].map((x) => (<g key={x} transform={`translate(${x} 206)`}><circle r="34" fill="#0b1120"/><g data-wheel=""><circle r="18" fill="#d5d4d1"/>{[0, 60, 120].map((a) => <rect key={a} x="-16" y="-2.5" width="32" height="5" fill="#6b7180" transform={`rotate(${a})`}/>)}<circle r="5" fill="#0b1120"/></g></g>))}</svg>
      </div>
    </section>
  );
}

export function TuckpointDemo() {
  const a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const [v, setV] = useState(52);
  useEffect(() => {
    const paint = () => { brick(a.current, 1); brick(b.current, 0); };
    let done = false;
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { done = true; paint(); io.disconnect(); } }, { rootMargin: "600px 0px" });
    io.observe(a.current!);
    let w = innerWidth;
    const rs = () => { if (innerWidth !== w) { w = innerWidth; if (done) paint(); } };
    addEventListener("resize", rs);
    return () => { io.disconnect(); removeEventListener("resize", rs); };
  }, []);
  return (
    <section className="hs hs-fix" data-testid="section-tuckpoint-demo">
      <div className="container mx-auto px-4 max-w-7xl g">
        <div className="grid gap-5 justify-items-start">
          <h2>Bad mortar lets the water in</h2>
          <p className="text-lg text-slate-200">Illinois winters freeze that water inside the wall, and the brick starts to break. <Link href="/tuckpointing" className="underline underline-offset-4 font-semibold text-white">Tuckpointing</Link> grinds out the failed joints and packs in fresh mortar before it gets that far.</p>
          <Link href="/learn/brick-doctor" className="hs-btn">Check your wall with Brick Doctor</Link>
        </div>
        <div>
          <div className="hs-cmp">
            <canvas ref={a} aria-hidden="true" /><canvas ref={b} aria-hidden="true" style={{ clipPath: `inset(0 0 0 ${v}%)` }} />
            <span style={{ left: 12 }}>Before</span><span style={{ right: 12 }}>After</span>
            <input type="range" min={0} max={100} value={v} onChange={(e) => setV(Number(e.target.value))} aria-label="Compare a brick wall before and after tuckpointing" />
            <div className="hs-hd" style={{ left: `${v}%` }} />
          </div>
          <p className="text-sm text-slate-300 mt-3">Illustration. Drag to compare.</p>
        </div>
      </div>
    </section>
  );
}

// Only photos whose content was checked; each links to the project or service it shows.
const jobs = [
  ["rcc_libertyville_brick_home", "White brick home, Libertyville", "Masons working on a white brick home with an arched entry", "/projects/white-brick-home-exterior-libertyville", 1400, 1050],
  ["rcc_woodridge_trench_drain_pour", "Warehouse trench drains, Woodridge", "Fresh concrete along two trench drains in a warehouse floor", "/projects/warehouse-trench-drain-floor-woodridge", 1400, 1049],
  ["rcc_raised_patio_steps", "Raised patio, McHenry County", "Raised concrete patio with solid concrete steps behind a home", "/projects/raised-concrete-patio-steps-mchenry-county", 1400, 1050],
  ["rcc_bordered_driveway", "Bordered driveway, Wonder Lake", "New concrete driveway with a smooth border around each panel", "/projects/concrete-driveways-smooth-border", 1400, 1050],
  ["rcc_real_5351", "Nicodemus National Historic Site, Kansas", "RCC crew on a lift restoring a historic limestone building", "/projects/historic-restoration-nicodemus-kansas", 900, 1200],
  ["rcc_stamped_patio_firepit", "Patio, fire pit and seat walls", "Patio with a fire pit and stone seat walls", "/projects/decorative-stamped-patio-johnsburg", 1179, 872],
  ["rcc_chimney_cap", "Chimney crown and cap, Wauconda", "Stone chimney with a newly formed crown and metal cap", "/projects/full-chimney-reconstruction-wauconda", 853, 1020],
  ["rcc_large_driveway_pour", "Concrete driveway", "Long new concrete driveway with control joints", "/driveways-patios", 1200, 1600],
  ["rcc_stone_fireplace", "Custom stone fireplace, Algonquin", "Full-height stone fireplace under construction", "/projects/custom-stone-fireplace-algonquin", 765, 1020],
  ["rcc_commercial_foundation_pier", "Warehouse column base, Elwood", "New round concrete column base in a warehouse floor", "/projects/structural-column-replacement-xpo-logistics-elwood", 765, 1020],
  ["rcc_stamped_patio_ashlar_finished", "Stamped concrete patio", "Stamped concrete patio in an ashlar slate pattern", "/stamped-concrete", 1200, 1600],
  ["rcc_concrete_steps", "Front entry stair rebuild, Chicago", "New concrete front steps with an iron railing", "/projects/front-entry-stair-rebuild-chicago", 765, 1020],
] as const;

export function JobRail() {
  const rail = useRef<HTMLDivElement>(null);
  const go = (d: number) => rail.current?.scrollBy({ left: d * innerWidth * 0.5, behavior: reduced() ? "auto" : "smooth" });
  const btn = "h-12 w-12 rounded bg-slate-900 text-white text-2xl font-black hover:bg-primary transition-colors";
  return (
    <section className="hs py-16 md:py-24 bg-white" data-testid="section-jobs">
      <div className="container mx-auto px-4 max-w-7xl flex items-end justify-between gap-4 mb-7">
        <h2 className="text-3xl md:text-5xl text-slate-900">Work from our own jobs</h2>
        <div className="hidden sm:flex gap-3"><button type="button" className={btn} onClick={() => go(-1)} aria-label="Previous photo">‹</button><button type="button" className={btn} onClick={() => go(1)} aria-label="Next photo">›</button></div>
      </div>
      <div className="hs-rail" ref={rail}>
        {jobs.map(([f, t, alt, href, w, h]) => (
          <Link key={f} href={href}><img src={`/images/${f}.webp`} alt={alt} width={w} height={h} loading="lazy" decoding="async" /><b>{t}</b></Link>
        ))}
      </div>
      <div className="container mx-auto px-4 max-w-7xl mt-8"><Link href="/projects" className="hs-btn alt">See all projects</Link></div>
    </section>
  );
}
