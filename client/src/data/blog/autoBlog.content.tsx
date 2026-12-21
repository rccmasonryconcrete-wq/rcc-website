import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import type { ArticleBody } from "@/data/blog/types";

// Bodies for posts listed in autoBlog.meta.ts, keyed by slug.
// Follow the same markup and class names as concreteFacts.content.tsx.

export const autoBlogContent: Record<string, ArticleBody> = {
  "where-to-pile-snow-away-from-foundation": {
    faqItems: [
      {
        question: "How far from my house should I pile snow?",
        answer:
          "North Dakota State University Extension says that where the ground slopes away from the house at about 1 inch per foot, moving snow just 3 to 5 feet away reduces snowmelt problems. If your yard is flatter than that, or slopes toward the house, move it farther.",
      },
      {
        question: "Can snow piled against the house cause a wet basement?",
        answer:
          "Yes. When snow melts, the water can run down along the basement walls and seep in, especially through cracks or gaps. NDSU Extension estimates that piled or compacted snow holds about 2 to 3 gallons of water per cubic foot.",
      },
      {
        question: "Should I clear snow out of my window wells?",
        answer:
          "Yes. The City of Winnipeg's spring-melt guidance specifically recommends removing snow that has collected in window wells, since the meltwater sits right against the foundation and the window.",
      },
      {
        question: "How far should downspouts carry water from the house?",
        answer:
          "University of Maryland Extension recommends sending downspout water at least 5 feet from homes with crawlspaces and 10 feet from homes with basements, onto ground that can soak it up.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          After a big snowfall, the easiest place to throw snow is right next to the house. It feels harmless while it is frozen. But every pile is stored water, and when it melts it lands exactly where your <Link href="/foundation-repair" className="text-primary font-semibold hover:underline">foundation</Link> is most likely to let it in.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Quick Fact</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Snow holds more water than it looks like. North Dakota State University (NDSU) Extension estimates that drifted, piled or compacted snow holds about <strong>2 to 3 gallons of water per cubic foot</strong>. A pile 10 feet high and 20 feet across can hold 2,000 to 3,000 gallons. Bank snow against the house and much of that water can run down along the basement walls when it thaws.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The good news is that you don't have to move it far. NDSU Extension says that if the ground slopes away from the house at about 1 inch per foot, moving snow just <strong>3 to 5 feet</strong> from the house will reduce problems.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why It Matters for Masonry and Concrete</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Water that soaks in along a foundation looks for any way inside: a hairline crack, a gap where a pipe passes through, or a joint between the wall and the floor. Over time that is how small <Link href="/foundation-wall-crack-repair" className="text-primary font-semibold hover:underline">foundation wall cracks</Link> turn into damp basements.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Brick and stone above the ground are affected too. A snowbank against a wall keeps the bottom courses wet for weeks, and in Northern Illinois that wet masonry goes through <Link href="/learn/freeze-thaw" className="text-primary font-semibold hover:underline">freeze-thaw cycles</Link> all winter. On brick veneer, a bank of snow can also bury the <Link href="/blog/what-are-weep-holes-in-brick-walls" className="text-primary font-semibold hover:underline">weep holes</Link> near the base of the wall that let water drain out from behind the brick.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">A Quick Winter Checklist</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Pile snow at least a few feet out</strong>, on ground that slopes away from the house, not against the walls, steps or patio edge.</li>
          <li><strong>Clear window wells.</strong> The City of Winnipeg, which deals with a lot of spring melt, specifically recommends removing snow that collects in them.</li>
          <li><strong>Point downspouts away.</strong> University of Maryland Extension suggests carrying roof water at least 5 feet from homes with crawlspaces and 10 feet from homes with basements.</li>
          <li><strong>Test the sump pump</strong> before the thaw by pouring water into the pit, and keep its discharge hose on sloped ground so it drains and doesn't freeze.</li>
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">When to Call Someone</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          If you already see damp spots inside after a thaw, cracks in the foundation, crumbling brick near the ground, or concrete next to the house that has sunk and now tips water toward the walls, it's worth having it looked at before spring. Settled slabs can often be fixed; see our page on <Link href="/sinking-concrete-driveway-repair" className="text-primary font-semibold hover:underline">sinking concrete repair</Link>.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry &amp; Concrete repairs foundations, brick and concrete across <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>. <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Request a free estimate</a> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sources</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><a href="https://www.ag.ndsu.edu/news/newsreleases/2011/feb-28-2011/reduce-snowmelt-problems-now" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">North Dakota State University Extension, Reduce Snowmelt Problems Now</a></li>
          <li><a href="https://extension.umd.edu/sites/extension.umd.edu/files/2021-03/Downspout_ExtensionBrief.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">University of Maryland Extension, Disconnecting and Redirecting Your Downspouts</a></li>
          <li><a href="https://www.winnipeg.ca/people-culture/our-city-our-stories/5-tips-keeping-your-basement-dry-during-spring-melt" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">City of Winnipeg, 5 Tips for Keeping Your Basement Dry During the Spring Melt</a></li>
        </ul>
      </>
    ),
  },
  "white-stains-on-brick-efflorescence": {
    faqItems: [
      {
        question: "What is the white powder on my brick?",
        answer:
          "It is most likely efflorescence: salt left on the surface when water moves through the masonry and evaporates. The salt usually comes from mortar, concrete or block rather than from the brick itself.",
      },
      {
        question: "Does efflorescence go away on its own?",
        answer:
          "On masonry less than a year old, it often does as the wall dries out and weathers. On an older wall, it tends to come back until the source of the water is found and repaired.",
      },
      {
        question: "Is efflorescence a sign of serious damage?",
        answer:
          "The white deposit is usually harmless and does not affect structural performance. On an older wall, though, it generally means too much water is getting in or the wall is not draining well. Salts that crystallize inside the brick can also make the face flake off, so a recurring stain is worth checking.",
      },
      {
        question: "Can I clean efflorescence off brick in winter?",
        answer:
          "Dry brushing with a stiff, nonmetallic brush is fine on a dry day. Save anything involving water or cleaners for warmer weather. The U.S. General Services Administration says not to do exterior wet work below 40 degrees F or when frost is likely.",
      },
      {
        question: "Will sealing my brick stop efflorescence?",
        answer:
          "Not by itself. The Brick Industry Association does not recommend coatings as the only treatment. If water is still entering the wall, a coating can cause salt to crystallize behind the surface and damage the brick. Fix the water source first.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          You look at your brick on a cold, dry day and notice a chalky white film that wasn't there in summer. It wipes off on your glove, then comes back a few weeks later. That is <strong>efflorescence</strong>, and the powder itself is rarely the problem. What matters is the water that put it there. This guide explains where it comes from, what its location tells you, and how to clean it without making things worse.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What Is the White Stuff on My Brick?</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Efflorescence is salt. Water moving through masonry dissolves small amounts of natural salts, carries them to the surface, and evaporates. The water leaves and the salt stays behind as a white, powdery or crystalline deposit. You can see it on brick, block, stone and concrete.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The Brick Industry Association (BIA) says three things have to happen together:
        </p>
        <ol className="list-decimal pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Salts</strong> are present in the wall or touching it.</li>
          <li><strong>Water</strong> stays in contact with them long enough to dissolve them.</li>
          <li><strong>A path and a push</strong> move that water to the surface, through pores in the masonry and differences in temperature or humidity.</li>
        </ol>
        <p className="text-slate-600 leading-relaxed mb-6">
          Take away any one of the three and the staining stops. You can't realistically remove every trace of salt from a finished wall, so controlling the water is the practical fix.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          It is also easy to blame the wrong material. BIA notes that clay brick is rarely the source. Most of the salt comes from cement in the mortar, or from concrete and block behind or beside the brick. Soil touching the wall can add more.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why It Shows Up in Winter</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          If your wall looks worse between December and March, you aren't imagining it. The Concrete Masonry &amp; Hardscapes Association (CMHA) explains that efflorescence is more common in winter because water evaporates more slowly, which gives salts time to travel all the way to the surface. A second round can appear in spring, when warmer weather releases moisture that was frozen in the wall.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">New Wall or Old Wall? The Age Matters</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Under a year old:</strong> a light, even haze across new masonry is so common that the trade calls it "new building bloom." It comes from moisture left over from construction, and it often fades on its own as the wall dries and the weather rinses it.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>More than a year old:</strong> now it is a clue. BIA says efflorescence on older brickwork generally points to too much water getting in or poor drainage. If a wall that has been clean for years suddenly turns white, look for a new source of water.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Read the Location Like a Map</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Where the white appears can help you narrow down where to look first. These are starting points, not a diagnosis:
        </p>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Along the bottom of the wall:</strong> masonry touching soil can wick groundwater up, sometimes several feet above grade. Check the grading, and make sure the <Link href="/blog/what-are-weep-holes-in-brick-walls" className="text-primary font-semibold hover:underline">weep holes</Link> are open.</li>
          <li><strong>Below a gutter or downspout:</strong> look for a leak, a clog or an overflow soaking the same spot.</li>
          <li><strong>Under windows, sills or wall caps:</strong> check the sealant and the joints. BIA calls sealant joints the most frequent source of rain entry. See our pages on <Link href="/window-door-leak-repair" className="text-primary font-semibold hover:underline">window and door leak repair</Link> and <Link href="/caulking-expansion-joints" className="text-primary font-semibold hover:underline">caulking and expansion joints</Link>.</li>
          <li><strong>On the chimney:</strong> inspect the crown, the flashing and the mortar joints. A chimney stands in the weather on every side. Our <Link href="/chimney-repair" className="text-primary font-semibold hover:underline">chimney repair</Link> page covers the common trouble spots.</li>
          <li><strong>Scattered around worn joints:</strong> open or crumbling mortar lets rain in, and <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing</Link> is often the fix.</li>
          <li><strong>On basement block or concrete:</strong> moisture is coming through from the soil side. Look at drainage outside, and have any cracks checked by a <Link href="/foundation-repair" className="text-primary font-semibold hover:underline">foundation repair</Link> contractor.</li>
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Is It Harmful?</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          On the surface, usually not. BIA describes it as normally harmless to brickwork, and CMHA says it does not affect structural performance. The concern is what can happen out of sight.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          When salts crystallize <em>inside</em> the masonry instead of on its face, the growing crystals can build up enough pressure to break the surface off. That is one cause of <Link href="/spalling-brick-repair" className="text-primary font-semibold hover:underline">spalling brick</Link>. The water is a problem of its own in Northern Illinois, because a wet wall is exposed to every <Link href="/learn/freeze-thaw" className="text-primary font-semibold hover:underline">freeze-thaw cycle</Link> of the season.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How to Remove Efflorescence Safely</h2>
        <ol className="list-decimal pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Fix the water first.</strong> BIA, CMHA and the U.S. General Services Administration all say to find and repair the cause before cleaning. Otherwise the stain can come back.</li>
          <li><strong>Give new masonry time.</strong> New building bloom often weathers away without help.</li>
          <li><strong>Dry brush it.</strong> Use a stiff, nonmetallic brush on a dry day. This is usually enough for light deposits. Skip the wire brush.</li>
          <li><strong>Save rinsing for warm, dry weather.</strong> Water can soak in and bring more salt to the surface. The U.S. General Services Administration says not to do exterior wet cleaning below 40 degrees F, or whenever frost is likely. Around here, that means waiting for spring.</li>
          <li><strong>Leave stubborn stains to the right cleaner.</strong> Use a product made for your type of masonry, follow the manufacturer's directions, and test a small hidden area first.</li>
        </ol>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Three Mistakes That Make It Worse</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Reaching for muriatic acid.</strong> BIA warns against cleaning brickwork with unbuffered muriatic (hydrochloric) acid. It can leave new stains that are harder to remove than the salt was: white scum, yellow or green vanadium stains on light brick, and brown manganese stains. The National Park Service says it should not be used on historic masonry at all.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Blasting it with a pressure washer.</strong> High pressure drives more water into the wall, which is the very thing that caused the stain.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Sealing over it.</strong> A clear water repellent can be useful on the right wall, but not as the only treatment. If water is still getting in from somewhere else, a coating can cause salts to crystallize just behind the surface, where they can make the brick spall. The National Park Service warns that these coatings are especially damaging on masonry that contains salts, and should never go on a damp wall.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">When It Isn't Efflorescence</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Efflorescence dissolves in water. If the white doesn't, it may be something else. A hard, crusty white or gray trail running down from a crack or a weep hole is probably a <strong>lime run</strong>, which will not rinse off and keeps forming until the water stops. A dull white or gray film left after an acid cleaning may be <strong>white scum</strong>. Each one needs a different treatment, so identify the stain before you buy a cleaner.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">A Simple Winter Checklist</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li>Photograph the white areas and note the date, so you can tell whether they are growing.</li>
          <li>Watch the same spots during a thaw or a rain. Is water dripping or running there?</li>
          <li>Keep gutters and downspouts clear, and send the water away from the house.</li>
          <li>Don't pile snow against brick or block walls.</li>
          <li>Look for cracked sealant, open mortar joints and flaking brick.</li>
          <li>Plan any wet cleaning and repairs for warmer weather.</li>
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">When to Call a Mason</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Have the wall looked at if the white keeps returning after you brush it off, if it appears suddenly on an older wall, or if you also see flaking brick, crumbling mortar or damp spots inside. You can start with our free <Link href="/learn/brick-doctor" className="text-primary font-semibold hover:underline">Brick Doctor</Link> tool, or read more about <Link href="/masonry-cleaning" className="text-primary font-semibold hover:underline">masonry cleaning</Link> and <Link href="/masonry-repair" className="text-primary font-semibold hover:underline">masonry repair</Link>.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry &amp; Concrete works on brick, block, stone and chimneys across <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>. <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Request a free estimate</a> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sources</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><a href="https://www.gobrick.com/media/file/23a-tn23a.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Technical Note 23A: Efflorescence – Causes and Prevention</a></li>
          <li><a href="https://www.gobrick.com/media/file/23-tn23.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Technical Note 23: Stains – Identification and Prevention</a></li>
          <li><a href="https://www.cmha.org/resource/tek-08-03a/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Concrete Masonry &amp; Hardscapes Association (formerly NCMA), TEK 08-03A: Control and Removal of Efflorescence</a></li>
          <li><a href="https://gsa.gov/real-estate/historic-preservation/historic-preservation-policy-tools/preservation-tools-resources/technical-procedures/removing-saltsefflorescence-from-brick-and-stone-masonry" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">U.S. General Services Administration, Removing Salts/Efflorescence From Brick and Stone Masonry</a></li>
          <li><a href="https://www.nps.gov/orgs/1739/upload/preservation-brief-01-cleaning-masonry.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">National Park Service, Preservation Brief 1: Assessing Cleaning and Water-Repellent Treatments for Historic Masonry Buildings</a></li>
        </ul>
      </>
    ),
  },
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
