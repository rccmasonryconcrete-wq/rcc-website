import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import type { ArticleBody } from "@/data/blog/types";

// Bodies for posts listed in autoBlog.meta.ts, keyed by slug.
// Follow the same markup and class names as concreteFacts.content.tsx.

export const autoBlogContent: Record<string, ArticleBody> = {
  "what-are-weep-holes-in-brick-walls": {
    faqItems: [
      {
        question: "What are weep holes in a brick wall?",
        answer:
          "Weep holes (or 'weeps') are small openings left in the bottom course of a brick wall, and above windows and doors, so water that gets behind the brick can drain out. They are often open vertical mortar joints, sometimes fitted with a small plastic or mesh vent.",
      },
      {
        question: "Should I fill in or caulk the weep holes in my brick?",
        answer:
          "No. Weeps are the exit for water that collects on the flashing behind the brick. Sealing them traps that water inside the wall, where it can damage the brick, mortar, wall ties and framing. If insects are a concern, a mesh or vented weep insert keeps the opening working while discouraging pests.",
      },
      {
        question: "Why does water get behind brick in the first place?",
        answer:
          "Brick and mortar are not waterproof. According to the Brick Industry Association, wind-driven rain will get through a single layer of brick, mostly through tiny gaps where the brick meets the mortar. A brick veneer wall is designed to expect this: water runs down the air space behind the brick, lands on flashing, and leaves through the weeps.",
      },
      {
        question: "How far apart should weep holes be?",
        answer:
          "The Brick Industry Association recommends open-joint weeps no more than 24 inches apart (about every third brick) and wick weeps no more than 16 inches apart. Most building codes allow up to 33 inches. The Concrete Masonry & Hardscapes Association gives a 32-inch maximum for concrete masonry walls.",
      },
      {
        question: "What if my brick house has no weep holes?",
        answer:
          "Older solid brick walls (two or more layers of brick bonded together) were built differently and may not have weeps. A brick veneer wall over wood or steel framing should have them. If you can't find any, or you see staining, efflorescence or damp interior walls, have a masonry contractor take a look.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Walk around a brick house built in the last few decades and look near the bottom of the wall. Every couple of feet you'll likely see a vertical joint with no mortar in it, or a small plastic vent. It looks like the mason forgot something. They didn't. Those gaps are <strong>weep holes</strong>, and they are one of the most important parts of a brick wall.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Brick Walls Are Built Expecting Water to Get In</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Brick looks solid, but it isn't waterproof. The Brick Industry Association (BIA) says it is nearly impossible to stop heavy, wind-driven rain from getting through a single layer of brick. Most of that water sneaks in through hairline gaps where the brick meets the mortar. So modern <Link href="/brick-veneer" className="text-primary font-semibold hover:underline">brick veneer</Link> is designed as a drainage system rather than a barrier: there is an air space behind the brick (building codes call for about 1 inch), and any water that gets through runs down the back of the brick inside that space.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Flashing Catches It, Weeps Let It Out</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          At the bottom of the wall, and over windows and doors, the mason installs <strong>through-wall flashing</strong>: a waterproof sheet that catches the water and slopes it toward the outside. Weeps sit right on top of that flashing so the water has a way out. BIA's guidance is specific: weeps belong at the level of the flashing, not a course or two higher, because water would pool below them. BIA recommends open-joint weeps no more than 24 inches apart, which works out to roughly every third brick, and wick-style weeps no more than 16 inches apart.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why You Should Never Seal Them</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          A well-meaning homeowner, painter or caulking crew sometimes fills those "missing" joints. Once weeps are blocked, water that gets behind the brick has nowhere to go. It sits on the flashing, soaks the lower courses, and can show up as white efflorescence stains, damp sheathing, rusted wall ties or spalling brick. Mortar droppings left in the air space during construction can cause the same problem from the inside, which is why BIA's workmanship checklist asks simply: are the weeps installed and clear?
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">A Winter Tip for Northern Illinois</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          BIA recommends keeping base flashing and weeps no more than 10 inches above finished grade, so they sit close to the ground. That means snow shoveled or plowed against the house, piled mulch, or raised landscaping beds can bury them. When you clear walks this winter, try not to bank snow against brick walls, and in spring check that soil and mulch sit below the weep line. If you're worried about insects, a mesh or vented weep insert keeps the opening working. In our freeze-thaw climate, water trapped in brick is what turns small problems into <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing</Link> and <Link href="/masonry-repair" className="text-primary font-semibold hover:underline">masonry repair</Link> jobs.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Not Sure Your Brick Is Draining?</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          If you can't find weeps on a brick veneer wall, see staining low on the wall, or notice damp spots inside, it's worth having the wall looked at before the next freeze-thaw season. RCC Masonry &amp; Concrete inspects and repairs brick across <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>. <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Request a free estimate</a> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sources</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li>
            <a href="https://www.gobrick.com/media/file/7-water-penetration-resistance-design.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Technical Note 7: Water Penetration Resistance – Design and Detailing</a>
          </li>
          <li>
            <a href="https://www.gobrick.com/media/file/builder_notes_2-basics-of-brick-veneer-construction-workmanship-checklist.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Builder Notes 2: Basics of Brick Veneer Construction &amp; Workmanship Checklist</a>
          </li>
          <li>
            <a href="https://www.cmha.org/resource/tek-19-05a/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Concrete Masonry &amp; Hardscapes Association (formerly NCMA), TEK 19-05A: Flashing Details for Concrete Masonry Walls</a>
          </li>
          <li>
            <a href="https://masonrymagazine.com/blog/2016/10/24/weeps-getting-water/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Masonry Magazine (Mason Contractors Association of America), "Weeps: Getting the Water Out"</a>
          </li>
        </ul>
      </>
    ),
  },
};
