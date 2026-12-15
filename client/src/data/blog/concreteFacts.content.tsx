import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import type { ArticleBody } from "@/data/blog/types";

export const concreteFactsContent: Record<string, ArticleBody> = {
  "interesting-facts-about-concrete": {
    faqItems: [
      {
        question: "Is concrete the most used material in the world?",
        answer:
          "Yes — after water, concrete is the most consumed material on the planet. Humans produce billions of tons of it every year, more than all other building materials (steel, wood, plastic, aluminum) combined. Its low cost, local availability, strength, and fire resistance make it the default choice for foundations, roads, bridges, and buildings worldwide.",
      },
      {
        question: "Does concrete dry or cure?",
        answer:
          "Concrete cures — it does not simply dry. Curing is a chemical reaction called hydration, where water and cement combine to form a hard crystalline structure. This is why concrete can harden underwater. Removing water too quickly (from sun or wind) actually weakens it, which is why contractors keep fresh slabs moist while they cure.",
      },
      {
        question: "Does concrete keep getting stronger over time?",
        answer:
          "Yes. Concrete reaches about 70% of its strength in the first 7 days and roughly 99% of its rated strength at 28 days, but hydration continues for months and even years. A well-mixed, properly cured slab keeps gaining strength long after it looks and feels solid.",
      },
      {
        question: "How long does concrete last?",
        answer:
          "With good design, proper mix, and reasonable maintenance, concrete structures routinely last 50 to 100+ years. Some Roman concrete structures are still standing after 2,000 years. In Northern Illinois, the main threat to longevity isn't age — it's freeze-thaw cycles and de-icing salt, which is why air-entrained concrete and good drainage matter so much here.",
      },
      {
        question: "Is concrete the same as cement?",
        answer:
          "No. Cement is just one ingredient in concrete — the powder that acts as the glue. Concrete is the finished material made by combining cement with water, sand, and gravel (aggregate). Calling concrete 'cement' is like calling a cake 'flour.' We break this down fully in our companion guide on concrete vs. cement.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          You walk on it, park on it, and live inside structures built on it every single day — yet most people know almost nothing about <strong>concrete</strong>. It's the quiet workhorse of the modern world, and the science behind it is genuinely surprising. Here are 15 facts about concrete that even many homeowners have never heard.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">1. It's the Most-Used Material on Earth (After Water)</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Humans use more concrete than every other building material combined. Each year the world produces billions of tons of it — enough to build the equivalent of a wall many feet tall around the entire planet. Nothing else comes close in scale, and that's because concrete is affordable, strong, fire-resistant, and can be made almost anywhere.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">2. Concrete and Cement Are Not the Same Thing</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          This is the single most common misconception. Cement is a fine gray powder — it's the glue. <strong>Concrete</strong> is the finished material you get when you mix cement with water, sand, and stone. When someone says "a cement driveway," they almost always mean a concrete driveway. We cover the full difference in our guide to <Link href="/blog/concrete-vs-cement-facts" className="text-primary font-semibold hover:underline">concrete vs. cement</Link>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">3. Concrete Cures — It Doesn't Just Dry</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Fresh concrete doesn't harden by drying out. It hardens through a chemical reaction called <strong>hydration</strong>, in which water and cement bond into a tough crystalline matrix. That's why concrete can set underwater and why a slab that dries out too fast in the sun or wind actually ends up weaker. Good contractors keep new pours damp while they cure.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">4. It Keeps Getting Stronger for Years</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete reaches roughly 70% of its strength in the first week and about 99% at the 28-day mark — the industry's standard benchmark. But hydration never fully stops. Decades-old concrete is often stronger than the day it was rated, as long as it's protected from the elements.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">5. The Romans Were Concrete Pioneers</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Roman concrete structures like the Pantheon's dome and ancient harbor walls have survived for nearly 2,000 years. Their secret was a mix using volcanic ash, which reacted with seawater to form rare, durable minerals. Modern researchers are still studying Roman concrete to make today's mixes last longer.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">6. The Pantheon Still Holds a Record</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Rome's Pantheon, completed around 126 AD, still has the largest unreinforced concrete dome in the world. The Romans cleverly used lighter aggregate near the top to reduce weight — an early example of engineering a mix for its specific job, something we still do today.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">7. Concrete Is Strong in Compression, Weak in Tension</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete handles squeezing forces (compression) extremely well but cracks under pulling or bending forces (tension). That's why we add steel — Grade 60 rebar set on chairs — inside slabs, footings, and walls. The concrete resists the load, and the steel holds everything together where it wants to pull apart. This is the foundation of nearly all modern <Link href="/concrete-services" className="text-primary font-semibold hover:underline">concrete construction</Link>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">8. Reinforced Concrete Changed the World</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The invention of steel-reinforced concrete in the 1800s made skyscrapers, long bridges, and modern highways possible. By combining concrete's compressive strength with steel's tensile strength, engineers could finally build tall, long, and thin — shapes plain concrete could never support on its own.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">9. There's Such a Thing as Self-Healing Concrete</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Researchers have developed concrete mixes containing dormant bacteria or special capsules that activate when water enters a crack, producing limestone that seals the gap. While still emerging, self-healing concrete points to a future of structures that repair their own small cracks before they grow.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">10. Strength Is Measured in PSI</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete strength is rated in pounds per square inch (PSI). A typical residential driveway uses around 4,000 PSI concrete, while heavy commercial slabs and industrial floors may call for 4,500–5,000 PSI or more. The right PSI depends on the load — which is why a warehouse floor and a garden path are not poured from the same mix.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">11. Tiny Air Bubbles Protect It from Illinois Winters</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Air-entrained concrete contains millions of microscopic air bubbles per cubic inch. These bubbles give freezing water somewhere to expand, preventing the internal pressure that causes surface flaking (spalling). In Northern Illinois, where we get dozens of freeze-thaw cycles each winter, air entrainment is essential for any exterior <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">driveway or patio</Link>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">12. Concrete Can Be Stamped to Look Like Stone or Brick</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Using textured mats and color hardeners, plain concrete can be molded to mimic flagstone, slate, brick, or wood plank at a fraction of the cost of the real material. <Link href="/stamped-concrete" className="text-primary font-semibold hover:underline">Stamped concrete</Link> has become one of the most popular ways to upgrade patios and walkways without the price tag of natural stone.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">13. It's Fireproof and Doesn't Rot</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete doesn't burn, rot, rust, or feed termites. This is a major reason it's chosen for foundations, fire-rated walls, and commercial buildings. While it can be damaged by water and freeze-thaw over time, it won't degrade the way wood or steel can when left exposed.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">14. Salt Is Concrete's Worst Enemy in the Midwest</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          De-icing salt dramatically accelerates surface damage by increasing the number of freeze-thaw cycles and drawing moisture into the slab. That's why we recommend Illinois homeowners avoid using rock salt on new concrete and instead use sand for traction. Salt damage is one of the most common reasons for <Link href="/concrete-repair" className="text-primary font-semibold hover:underline">concrete repair</Link> in our area.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">15. Good Concrete Outlives the People Who Pour It</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          With the right mix, proper reinforcement, good drainage, and basic maintenance, concrete you pour today can easily last 50 to 100 years or more. The difference between concrete that fails in a decade and concrete that lasts generations almost always comes down to how it was installed — the soil prep, the mix, the reinforcement, and the cure.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Concrete You Can Count On in McHenry & Lake County</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Understanding what makes concrete strong is exactly why we obsess over the details on every pour — proper base preparation, the correct PSI and air-entrained mix for Illinois winters, steel reinforcement, and careful curing. Whether you're planning a new driveway, patio, or commercial slab, <Link href="/contact-us" className="text-primary font-semibold hover:underline">RCC Masonry &amp; Concrete</Link> builds it to last. Explore our full range of <Link href="/concrete-services" className="text-primary font-semibold hover:underline">concrete services</Link> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for a free estimate.
        </p>
      </>
    ),
  },
  "concrete-vs-cement-facts": {
    faqItems: [
      {
        question: "What is the difference between concrete and cement?",
        answer:
          "Cement is an ingredient; concrete is the finished product. Cement is a fine powder that, when mixed with water, acts as the binding glue. Concrete is what you get when you combine that cement with water, sand, and gravel (aggregate). All concrete contains cement, but cement on its own is not concrete.",
      },
      {
        question: "What is concrete made of?",
        answer:
          "Standard concrete is made from four ingredients: cement (about 10–15%), water (15–20%), and aggregates — sand and gravel or crushed stone — which make up the remaining 60–75%. The aggregates provide bulk and strength, while the cement-and-water paste binds everything together as it cures.",
      },
      {
        question: "Why do people call concrete 'cement'?",
        answer:
          "It's simply a long-standing habit of language. Because cement is the active ingredient that makes concrete harden, people started using the words interchangeably. Technically, though, a 'cement driveway' or 'cement patio' is really made of concrete. Cement alone would be far too weak and brittle for those uses.",
      },
      {
        question: "What does PSI mean for concrete?",
        answer:
          "PSI (pounds per square inch) measures concrete's compressive strength — how much pressure it can withstand. Residential driveways typically use 4,000 PSI concrete, while commercial and industrial slabs often require 4,500–5,000 PSI. Higher PSI generally means more cement and a stronger, more durable finished product for heavier loads.",
      },
      {
        question: "Does it matter whether I use the right concrete mix in Illinois?",
        answer:
          "Absolutely. In Northern Illinois, exterior concrete must be air-entrained to survive freeze-thaw cycles, and it needs the correct PSI for its load. The wrong mix can flake, crack, or fail within a few winters. Matching the mix to the job and the climate is one of the biggest factors in how long your concrete lasts.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          "Cement driveway." "Cement patio." "Pour some cement." You hear it constantly — and it's almost always wrong. <strong>Cement and concrete are not the same thing</strong>, and understanding the difference helps you make smarter decisions about any project around your home or business. Here are the facts.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Short Answer: Cement Is an Ingredient, Concrete Is the Product</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The simplest way to remember it: <strong>cement is to concrete what flour is to cake</strong>. Cement is a fine gray powder. On its own, it's just one component. <strong>Concrete</strong> is the finished, rock-hard material you get when you mix that cement with water, sand, and stone. So every concrete driveway contains cement — but cement by itself would never make a usable driveway.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What Cement Actually Is</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Cement is made by heating limestone and clay to extreme temperatures, then grinding the result into a powder. The most common type, Portland cement, was patented in the 1800s and named after a building stone it resembled. When cement powder meets water, it begins a chemical reaction (hydration) that causes it to harden — and that reaction is what binds concrete together. Used alone, cement is brittle and cracks easily, which is why it's almost never used by itself for structural work.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What's Inside Concrete</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete is a recipe with four main ingredients:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-6">
          <li><strong>Cement (~10–15%)</strong> — the binder that glues everything together.</li>
          <li><strong>Water (~15–20%)</strong> — triggers hydration so the cement can cure.</li>
          <li><strong>Sand (fine aggregate)</strong> — fills the small gaps for a dense, smooth mix.</li>
          <li><strong>Gravel or crushed stone (coarse aggregate)</strong> — provides bulk and most of the strength.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          Together, the sand and stone make up roughly 60–75% of the mix. The cement-and-water paste coats each piece of aggregate and locks it all into a single solid mass as it cures.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why the Mix Ratio Matters</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Getting the proportions right is everything. Too much water makes concrete easier to pour but significantly weaker and more prone to cracking — a common shortcut that leads to early failure. Too little water, and the mix won't cure properly or finish smoothly. Professional crews control the water-to-cement ratio carefully because it directly determines the strength and lifespan of the finished slab.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Understanding PSI (Concrete Strength)</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete is graded by its compressive strength in PSI (pounds per square inch). Here's how it generally breaks down:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-6">
          <li><strong>3,000 PSI</strong> — light-duty applications like some footings and interior pads.</li>
          <li><strong>4,000 PSI</strong> — the standard for residential <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">driveways and patios</Link>.</li>
          <li><strong>4,500–5,000 PSI</strong> — heavy commercial slabs, <Link href="/warehouse-concrete-floors" className="text-primary font-semibold hover:underline">warehouse floors</Link>, and industrial loads.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          Choosing the right PSI for the job is one of the clearest signs of a contractor who knows what they're doing. Pouring a garage floor at the same strength as a garden walkway is a recipe for premature cracking.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why This Matters Even More in Illinois</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          In Northern Illinois, the mix isn't just about strength — it's about surviving winter. Exterior concrete needs to be <strong>air-entrained</strong>, meaning it contains microscopic air bubbles that give freezing water room to expand without flaking the surface. With dozens of freeze-thaw cycles each season, concrete poured without air entrainment can start spalling within just a few years. The right mix, proper drainage, and avoiding de-icing salt are what separate concrete that lasts decades from concrete that fails fast. If your existing surfaces are already showing damage, our <Link href="/concrete-repair" className="text-primary font-semibold hover:underline">concrete repair</Link> team can help.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Bottom Line</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Next time someone mentions a "cement driveway," you'll know they mean concrete. More importantly, you'll understand that what's <em>inside</em> that concrete — the right cement content, water ratio, PSI, and air entrainment — determines whether it lasts five years or fifty. Want to learn more surprising facts? Read our companion guide on <Link href="/blog/interesting-facts-about-concrete" className="text-primary font-semibold hover:underline">fascinating facts about concrete</Link>.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/contact-us" className="text-primary font-semibold hover:underline">RCC Masonry &amp; Concrete</Link>, we match every mix to the job and to Illinois weather, so you get concrete that's built to last. Explore our <Link href="/concrete-services" className="text-primary font-semibold hover:underline">concrete services</Link> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for a free estimate across McHenry &amp; Lake County.
        </p>
      </>
    ),
  },
};
