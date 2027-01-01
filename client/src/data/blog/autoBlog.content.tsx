import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import type { ArticleBody } from "@/data/blog/types";

// Bodies for posts listed in autoBlog.meta.ts, keyed by slug.
// Follow the same markup and class names as concreteFacts.content.tsx.

export const autoBlogContent: Record<string, ArticleBody> = {
  "radon-foundation-cracks-sealing": {
    faqItems: [
      {
        question: "Does sealing foundation cracks get rid of radon?",
        answer:
          "Not on its own. The U.S. Environmental Protection Agency says it does not recommend sealing alone to reduce radon, because by itself sealing has not been shown to lower radon levels significantly or consistently. Sealing is still a basic part of most radon reduction systems, because it limits how much radon flows in and helps the main system work better.",
      },
      {
        question: "How does radon get into a house?",
        answer:
          "The EPA explains that the air pressure inside a home is usually lower than the pressure in the soil around the foundation, so the house acts like a vacuum and draws radon in through foundation cracks and other openings. Soil gas is the main source of high radon in U.S. homes. Radon can also come from well water and be released into the air during showering and other water use.",
      },
      {
        question: "What radon level needs to be fixed?",
        answer:
          "The EPA recommends fixing a home when radon is confirmed at 4 picocuries per liter (pCi/L) or higher, based on one long-term test or the average of two short-term tests. It says homeowners may also want to consider fixing levels between 2 and 4 pCi/L.",
      },
      {
        question: "Where can I get a radon test kit in Illinois?",
        answer:
          "The Illinois Emergency Management Agency and Office of Homeland Security (IEMA-OHS) says test kits are sold at most hardware and department stores, through the American Lung Association, and through the Illinois Radon HelpLine at 800-325-1245. It recommends starting with a short-term test, which usually takes 2 to 7 days, and calling the HelpLine for guidance if a result is at or above 4.0 pCi/L.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          January is National Radon Action Month, and Illinois uses it every year to remind homeowners to test. Here's a fact that catches a lot of people off guard: radon comes in through foundation cracks, but <strong>sealing those cracks alone is not considered a fix</strong>. That's not our opinion; it's the position of the U.S. Environmental Protection Agency (EPA).
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How Radon Gets In</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Radon is a radioactive gas that comes from the ground. You can't see it or smell it. The EPA's <em>Consumer's Guide to Radon Reduction</em> explains that the air pressure inside a house is usually a little lower than the pressure in the soil around the foundation. That difference makes the house act like a vacuum, pulling soil gas in through foundation cracks and other openings. The EPA names soil gas as the main source of high radon in American homes. Radon can also come from well water and escape into the air when the water is used.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          It's a serious health issue. Illinois emergency management officials estimate that more than 1,100 people in the state develop radon-related lung cancer each year.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why Patching Cracks Isn't Enough</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          If radon comes through cracks, closing the cracks sounds like the answer. The EPA says it doesn't recommend sealing alone because, by itself, sealing has not been shown to lower radon levels significantly or consistently. The reason is practical: it's hard to find every place radon is getting in, and hard to seal them all permanently. A foundation has many small openings, and the pressure that pulls gas inside is still there after you patch the ones you can see.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          That doesn't make sealing useless. The same EPA guide calls sealing cracks and openings <strong>a basic part of most radon reduction approaches</strong>, because it limits how much radon flows in and makes the main system more effective. The method the EPA calls the most common and usually the most reliable is <strong>active subslab suction</strong> (also called subslab depressurization), which pulls radon from under the floor and vents it outside before it can get in.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What to Do This Winter</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Test first.</strong> IEMA-OHS recommends starting with a short-term test, which usually takes 2 to 7 days. Kits are sold at most hardware stores and through the Illinois Radon HelpLine at 800-325-1245.</li>
          <li><strong>Know the number.</strong> The EPA recommends fixing a home when radon is confirmed at 4 pCi/L or higher, and says you may want to consider it between 2 and 4 pCi/L.</li>
          <li><strong>Use a licensed radon professional</strong> for mitigation. Illinois officials direct homeowners with high results to the HelpLine for a follow-up test and a licensed mitigation professional.</li>
          <li><strong>Still repair the cracks.</strong> Open cracks also let in water, and water plus our freeze-thaw winters make cracks grow. Our <Link href="/blog/foundation-crack-repair-guide" className="text-primary font-semibold hover:underline">foundation crack repair guide</Link> explains which cracks to watch.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry &amp; Concrete is a masonry and concrete contractor, not a radon mitigation company. We repair cracked and leaking foundation walls through our <Link href="/foundation-wall-crack-repair" className="text-primary font-semibold hover:underline">foundation wall crack repair</Link> and <Link href="/basement-waterproofing" className="text-primary font-semibold hover:underline">basement waterproofing</Link> services across <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>. <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Request a free estimate</a> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sources</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><a href="https://www.epa.gov/sites/default/files/2016-12/documents/2016_consumers_guide_to_radon_reduction.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">U.S. Environmental Protection Agency, Consumer's Guide to Radon Reduction</a></li>
          <li><a href="https://www.illinois.gov/content/dam/soi/en/web/illinois/iisnewsattachments/32093-011426-2026-01-14-iema-ohs-and-lung-assoc-radon-action-month-release.pdf.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Illinois Emergency Management Agency and Office of Homeland Security, Radon Action Month release (January 2026)</a></li>
          <li><a href="https://iemaohs.illinois.gov/news/press-release.30808.html" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Illinois Emergency Management Agency and Office of Homeland Security, January Is National Radon Action Month (January 2025)</a></li>
        </ul>
      </>
    ),
  },
  "fireplace-firebox-firebrick-refractory-mortar": {
    faqItems: [
      {
        question: "What is a fireplace firebox?",
        answer:
          "The firebox is the part of a masonry fireplace where the fire burns: the hearth, the opening, the combustion chamber and the throat above it. Because it takes direct flame and heat, the Brick Industry Association recommends lining it with firebrick or other brick suited to the job and laying it with mortar made for high heat.",
      },
      {
        question: "Can you use regular mortar inside a fireplace?",
        answer:
          "The Brick Industry Association's design note for fireplaces recommends refractory mortar meeting ASTM C199 (medium duty) in the combustion chamber, laid in thin joints. A Masonry magazine article on refractory mortar says older job-site mixes of fireclay and portland cement lose strength as they pass through about 600 to 800 degrees, which is why factory-made refractory mortar has become the accepted standard.",
      },
      {
        question: "Why do the mortar joints in my firebox keep opening up?",
        answer:
          "Heat makes firebrick, steel and the surrounding masonry expand by different amounts, and repeated heating and cooling works on the joints. Thick joints, the wrong mortar, and parts like dampers and lintels mortared in tight with no room to expand all make it worse. The Brick Industry Association also notes that running a fire with glass doors closed can raise temperatures enough to break down firebox mortar joints early.",
      },
      {
        question: "How often should a fireplace and chimney be inspected?",
        answer:
          "The Chimney Safety Institute of America points to NFPA 211, the national fire code standard for chimneys and fireplaces, which calls for chimneys and venting systems to be inspected every year. A more detailed inspection is recommended after a chimney fire, a storm or other event that may have caused damage, a change in fuel or appliance, and when a home is sold.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          The last night of the year is a busy one for fireplaces. While yours is getting its holiday workout, it's worth knowing that the brick box the fire sits in is built differently from every other piece of masonry in your house, and that it wears out in its own ways. Here's what's inside a well-built firebox, why the materials matter, and what to look for once the ashes cool.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What the Firebox Is</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The Brick Industry Association (BIA), whose technical notes are a standard reference for brick construction, describes the firebox as the working part of a fireplace: the <strong>hearth</strong> the fire sits on, the <strong>opening</strong> you look into, the <strong>combustion chamber</strong> (the back and side walls), and the <strong>throat</strong> above it, where smoke leaves for the damper and the chimney. Above the throat sits the smoke chamber, which funnels smoke into the flue.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Every part of that assembly faces heat, flame and the corrosive gases a wood fire gives off. The bricks on the face of your fireplace mostly see warm air. The bricks lining the combustion chamber see the fire itself. That's why the BIA treats them as a separate job with separate materials.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Firebrick: Brick Made for Heat</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The usual lining for a combustion chamber is <strong>firebrick</strong>, a refractory brick made to stand up to high temperatures and to sudden swings in temperature, which engineers call thermal shock. The BIA's fireplace design note calls for firebrick meeting ASTM C27 (low duty) and says the walls of the combustion chamber should be nominal 4-inch brick. Building codes allow the total wall to be thinner when it's lined with firebrick, because the lining does so much of the work.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The BIA also lists solid, weather-grade (Grade SW) building or face brick as an acceptable alternative in a wood-burning firebox, though it notes that ordinary brick may not be as durable there as firebrick. One thing it says not to use: salvaged brick, whose history and quality nobody can vouch for.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Refractory Mortar and Thin Joints</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The mortar holding that firebrick together matters as much as the brick. For the combustion chamber, the BIA recommends <strong>refractory mortar</strong> meeting ASTM C199 (medium duty), made mostly from fireclay with a binder, and it stresses that refractory mortar has to be laid in thin joints. Its construction note gives a preferred joint of about 1/16 to 3/16 of an inch for firebrick, specifically to cut down on heat movement and mortar joint deterioration. Even its fallback option, ordinary weather-grade brick with portland cement-lime mortar, caps joints at 1/2 inch.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Why not regular mortar? A refractory mortar article published by the Mason Contractors Association of America in <em>Masonry</em> magazine explains that the old job-site mixes of fireclay and portland cement break down and lose strength as they pass through roughly 600 to 800 degrees, and that factory-made refractory mortar is now the widely accepted standard. The same article draws a distinction worth knowing in a damp climate like ours: premixed refractory mortars that come in a pail are water soluble and can wash out even after drying, so the authors prefer the bagged, non-water-soluble kind in colder and wetter places and anywhere moisture can reach the joints.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Built to Move: Why Fireboxes Crack</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Every fire heats the firebox and every morning it cools again. Firebrick, ordinary brick and steel all expand by different amounts, and if the parts are locked together, something gives. The BIA's guidance is built around giving them room:
        </p>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li>A <strong>1-inch air space</strong> between the firebrick lining and the surrounding brickwork, which may be filled with compressible, noncombustible insulation, so the hot inner box can move on its own.</li>
          <li><strong>Dampers that are not mortared in solid</strong> at the ends, but set on a thin bed and wrapped with compressible material, because a damper that can't expand can crack the masonry around it.</li>
          <li><strong>Steel lintels</strong> over the opening with room at their ends for the same reason. (Steel over openings has a way of causing trouble; our <Link href="/blog/rusty-steel-lintel-cracks-above-windows" className="text-primary font-semibold hover:underline">post on rusty lintels</Link> covers the outdoor version.)</li>
          <li><strong>No fires for 30 days</strong> after a new firebox is built, so heat doesn't drive off the moisture the mortar needs to cure.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          How you use the fireplace counts too. The BIA warns that burning with glass doors closed can push temperatures in the combustion chamber higher, expand the doors and the steel lintel, and lead to early disintegration of the firebox mortar joints. And a fireplace is designed for wood: the BIA notes that fireboxes are not built for fuels that burn hotter than wood does.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Hearth in Front</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The floor of the firebox and the apron in front of it are part of the same safety system. The BIA summarizes the model building code rules this way: the inner hearth must be noncombustible and at least 4 inches thick, and the hearth extension must be noncombustible and run at least 16 inches in front of the opening and 8 inches past each side. For openings larger than 6 square feet, those numbers grow to 20 inches in front and 12 inches to each side. Your local code is the final word, but a hearth that's cracked, sunken or pulling away from the firebox is worth having looked at, since its whole job is to keep embers and heat away from the wood floor.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Signs Your Firebox Needs Attention</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          With the fire out and the firebox cool, take a flashlight and look for:
        </p>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Open, crumbling or missing mortar joints</strong> between the firebricks, especially on the back wall where the fire is hottest.</li>
          <li><strong>Firebricks that are cracked through, loose, or have pieces falling away</strong> from the face.</li>
          <li><strong>Gaps where the firebox meets the hearth</strong> or the brick or stone surround.</li>
          <li><strong>A damper that's rusted, warped or hard to open and close</strong>. Warped damper metal is one of the signs of a past chimney fire listed by the Chimney Safety Institute of America (CSIA).</li>
          <li><strong>Water stains, rust or dampness</strong> inside the firebox, which point to water getting in from above, often through a cracked <Link href="/blog/chimney-crown-cracks-winter" className="text-primary font-semibold hover:underline">chimney crown</Link> or a missing cap.</li>
          <li><strong>Cracked tiles, bits of liner or flaky, puffy creosote</strong> on the smoke shelf or hearth.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          That last one matters because many chimney fires go unnoticed. The CSIA says most of them are slow-burning fires that nobody sees, yet they can reach around 2,000 degrees, hot enough to melt mortar, crack flue tiles and damage the masonry around them.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Make It an Annual Habit</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The CSIA points to NFPA 211, the national standard for chimneys and fireplaces, which says chimneys and venting systems should be inspected every year. A more detailed inspection is called for after a chimney fire, a storm or other event that may have caused damage, a change in fuel or appliance, or the sale of a house. Our <Link href="/blog/chimney-inspection-repair-schedule" className="text-primary font-semibold hover:underline">chimney inspection and repair schedule</Link> lays out what to check through the year.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Damaged firebrick and worn joints are repairable, and catching them early is far simpler than waiting until heat has reached the masonry behind them. Our winters add their own pressure: water that gets into a chimney freezes and thaws all season long, as our <Link href="/learn/freeze-thaw" className="text-primary font-semibold hover:underline">freeze-thaw explainer</Link> shows.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry &amp; Concrete builds and repairs <Link href="/masonry-fireplaces" className="text-primary font-semibold hover:underline">masonry fireplaces</Link> and handles <Link href="/chimney-repair" className="text-primary font-semibold hover:underline">chimney repair</Link> across <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>. <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Request a free estimate</a> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sources</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><a href="https://www.gobrick.com/media/file/19-residential-fireplace-design.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Technical Note 19: Residential Fireplace Design</a></li>
          <li><a href="https://www.gobrick.com/media/file/19a-residential-fireplaces-details-and-construction.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Technical Note 19A: Residential Fireplaces, Details and Construction</a></li>
          <li><a href="https://www.masonrymagazine.com/blog/2012/11/27/refractory-mortar/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Masonry magazine (Mason Contractors Association of America), Refractory Mortar</a></li>
          <li><a href="https://www.csia.org/latest-news/levels-of-inspection" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Chimney Safety Institute of America, Levels of Inspection</a></li>
          <li><a href="https://www.csia.org/latest-news/preventing-chimney-fires" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Chimney Safety Institute of America, Preventing Chimney Fires</a></li>
        </ul>
      </>
    ),
  },
  "rusty-steel-lintel-cracks-above-windows": {
    faqItems: [
      {
        question: "What is a lintel?",
        answer:
          "A lintel is the beam that carries the brick over a window, door or other opening. In most brick homes it is a steel angle, an L-shaped piece of steel whose bottom leg the brick sits on. The Brick Industry Association notes that most building codes allow steel angle lintels over openings up to 8 feet wide.",
      },
      {
        question: "Why does a rusty lintel crack the brick?",
        answer:
          "Rust takes up more room than the steel it forms from. Federal Highway Administration research puts the volume of iron oxide at about three times that of solid steel. As layers of rust build up on the lintel, they push on the brick and mortar around it, which can crack joints, lift the brick and break off pieces.",
      },
      {
        question: "What are the signs of a failing lintel?",
        answer:
          "Look for rust you can see on the steel, rust streaks on the brick below it, cracks in the brick or mortar at the corners of the opening, a gap or bulge in the course of brick sitting on the lintel, and a lintel that sags in the middle. The National Park Service lists cracking or displacement of masonry around openings as a common problem caused by lintels that deflect or rust.",
      },
      {
        question: "Can I just paint a rusty lintel?",
        answer:
          "Cleaning and painting exposed steel is routine upkeep, and the Brick Industry Association says ungalvanized steel lintels need periodic maintenance to avoid corrosion. But paint does not undo rust that has already built up between the steel and the brick, or a lintel that has lost steel or started to sag. Those usually mean taking down the brick above the opening and replacing the lintel.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Here's a fact that surprises most homeowners: rust takes up roughly <strong>three times the space</strong> of the steel it came from. That's the figure Federal Highway Administration researchers use for iron oxide when they study why bridges crack. It also explains a crack you may have over a window right now.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Steel You Don't Notice</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Brick can't span an opening on its own, so above most windows and doors in a brick house sits a <strong>lintel</strong>: usually an L-shaped steel angle, with the bottom row of brick resting on its lower leg. The Brick Industry Association (BIA) notes that most building codes allow these steel angle lintels over openings up to 8 feet wide. All you normally see of it is a thin dark strip just above the window frame.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How Rust Pushes Brick Around</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          When water reaches that steel year after year, it rusts. Because rust is so much bulkier than steel, it doesn't just eat the lintel; it swells. Layers of rust build up between the steel and the brick and press on everything around them. Masons often call this <strong>rust jacking</strong>, because the swelling steel acts like a jack under the wall. The National Park Service's glossary of masonry problems describes the same chain of events: water makes embedded metal rust, the rust builds pressure inside the masonry, and pieces break off.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The NPS also lists cracking and displacement around openings as one of the common problems with brick buildings, and says plainly that iron and steel lintels cause cracking as they deflect or rust over time. Freeze-thaw winters like ours make it worse: once a crack opens, water gets in more easily and the cycle speeds up. Our <Link href="/learn/freeze-thaw" className="text-primary font-semibold hover:underline">freeze-thaw explainer</Link> shows how.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What to Look For</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Flaking or layered rust</strong> on the exposed edge of the steel above windows and doors.</li>
          <li><strong>Rust stains</strong> running down the brick or the window trim.</li>
          <li><strong>Cracks at the top corners of the opening</strong>, often stepping up through the mortar joints.</li>
          <li><strong>A lifted or bulging row of brick</strong> right above the steel, or mortar joints there that have opened up.</li>
          <li><strong>A lintel that sags</strong> in the middle, or a window or door that has started to stick.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          Why it happens in the first place usually comes down to water. The BIA says flashing should run over steel lintels, even galvanized ones, with <Link href="/blog/what-are-weep-holes-in-brick-walls" className="text-primary font-semibold hover:underline">weep holes</Link> at lintel level so water that gets behind the brick drains back out. It also says that in harsh climates, plain steel lintels need periodic maintenance to keep corrosion in check.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why Not Wait</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Light surface rust caught early can be cleaned and protected. But once rust has built up behind the brick or the steel has lost thickness, the NPS notes that the usual repair is replacing the failed part and rebuilding the masonry around the opening. A rotted lintel is also what holds up the brick over your window, so a sagging one is not something to leave through another winter. You can read how we handle it on our <Link href="/lintel-repair" className="text-primary font-semibold hover:underline">lintel repair</Link> page.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry &amp; Concrete inspects and replaces steel lintels and repairs the brick around them across <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>. <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Request a free estimate</a> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sources</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><a href="https://www.fhwa.dot.gov/publications/research/infrastructure/bridge/11060/007.cfm" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">U.S. Federal Highway Administration, Multiple Corrosion-Protection Systems for Reinforced Concrete Bridge Components (FHWA-HRT-11-060), Appendix B</a></li>
          <li><a href="https://www.gobrick.com/media/file/31b-structural-steel-lintels.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Technical Note 31B: Structural Steel Lintels</a></li>
          <li><a href="https://www.nps.gov/articles/common-problems-with-brick-masonry.htm" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">National Park Service, Common Problems with Brick Masonry</a></li>
          <li><a href="https://www.nps.gov/orgs/1739/upload/book-glossary-masonry-deterioration.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">National Park Service, A Glossary of Historic Masonry Deterioration Problems and Preservation Treatments</a></li>
        </ul>
      </>
    ),
  },
  "should-you-seal-brick-water-repellent": {
    faqItems: [
      {
        question: "Does brick need to be sealed?",
        answer:
          "Usually not. The Brick Industry Association says a water repellent is not necessary for water resistance in normal exposure when the materials, detailing, construction and maintenance are sound. The General Services Administration's historic preservation guidance goes further and calls masonry water repellents generally not necessary and not recommended.",
      },
      {
        question: "Can sealing brick cause spalling?",
        answer:
          "It can, with the wrong product or the wrong wall. Film-forming coatings slow evaporation, so if water is still getting into the wall, it gets trapped behind the coating. In freezing weather that moisture, and salts carried with it, can break the face off the brick. The Brick Industry Association does not recommend film-forming coatings on brick in freezing climates for that reason.",
      },
      {
        question: "Will a sealer stop water coming through my mortar joints?",
        answer:
          "Probably not. Most water gets into brick walls through mortar joints and cracks, and the Brick Industry Association notes that penetrating repellents seldom stop water through cracks wider than about 0.02 inch. Worn or cracked joints need to be repointed.",
      },
      {
        question: "How long does a brick water repellent last?",
        answer:
          "It depends on the type. The Brick Industry Association says most coatings must be reapplied every 5 to 15 years. It lists silanes and siloxanes at 10 years or more, acrylics at 5 to 7 years, and some silicone products as needing reapplication about once a year.",
      },
      {
        question: "Will a sealer get rid of efflorescence?",
        answer:
          "Not reliably. A breathable repellent may reduce efflorescence somewhat, but the GSA warns that salts can build up just behind the treated surface and cause spalling. The better fix is finding and stopping the water that is carrying the salts.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Walk down the masonry aisle at any home store and you'll find clear sealers for brick, sold with promises of keeping water out and protecting against winter. In a place like Northern Illinois, where brick gets soaked and frozen over and over every winter, that sounds like cheap insurance. The organizations that study brick for a living are a lot more cautious. Most brick walls don't need a clear coating at all, and the wrong one can make winter damage worse instead of better.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Brick Is Supposed to Get Wet and Dry Out</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Brick and mortar are porous. A brick wall takes on some water when it rains and gives it back as vapor when the weather dries out. A well-built wall is designed around that: water that gets past the face drains down behind the brick and out through flashing and <Link href="/blog/what-are-weep-holes-in-brick-walls" className="text-primary font-semibold hover:underline">weep holes</Link>, and the rest evaporates.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The trouble starts when water gets in and can't get out. Wet masonry that freezes is what pops the faces off bricks (<Link href="/spalling-brick-repair" className="text-primary font-semibold hover:underline">spalling</Link>), crumbles mortar, and leaves the white salt deposits of <Link href="/blog/white-stains-on-brick-efflorescence" className="text-primary font-semibold hover:underline">efflorescence</Link>. So the question with any coating is not only "does it keep water out?" but also "does it still let the wall dry?"
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What the Experts Actually Say</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The Brick Industry Association (BIA), in its technical note on clear coatings, says a water repellent is <strong>"not necessary to achieve water resistance"</strong> on brick in normal exposure, as long as the materials, detailing, construction and upkeep are sound. It also does not recommend them on newly built brick walls designed to drain.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The U.S. General Services Administration, which looks after many historic federal buildings, puts it more bluntly: masonry water repellents are "generally not necessary and not recommended." The National Park Service's preservation guidance on cleaning and water-repellent treatments takes the same line: a building that is kept watertight and in good repair generally doesn't need one, and coatings are not permanent, so they have to be put on again.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Two Very Different Kinds of "Sealer"</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          A lot of products get called sealers, but they fall into two groups that behave very differently on brick:
        </p>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Film-forming coatings</strong>, such as acrylics, urethanes and some silicone products, leave a thin layer on the surface. The BIA says they slow evaporation, and if the source of the water isn't fixed they can cause clouding and spalling. Its conclusion is that film-forming products are not recommended for brick in climates with freezing weather. That includes ours.</li>
          <li><strong>Penetrating repellents</strong>, mainly silanes and siloxanes, soak into the surface, up to about 3/8 inch according to the BIA, and coat the walls of the pores instead of bridging over them. That lets water vapor keep escaping far better than a film does. The GSA notes that siloxanes give good water repellency on both brick and more alkaline materials like concrete. Silanes work less well on brick on their own; the BIA says they need an added catalyst on less alkaline surfaces like brick.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          If a coating is used at all, the BIA recommends a breathable one, and suggests a treated sample should lose no more than about 10 percent of its ability to pass water vapor compared with untreated brick. "Breathable" on a label is a good sign, but it is not the same as a test result.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why a Sealer Won't Fix a Leaky Wall</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Most water doesn't soak in through the face of a good brick. The BIA says it usually gets in through the mortar joints and through cracks, and that penetrating repellents seldom stop water through cracks wider than about 0.02 inch, roughly the thickness of a few sheets of paper. A coating sprayed over worn joints, open cracks or a failed flashing leaves the real leak where it was.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          It can also make things worse. The GSA points out that repellents slow evaporation, so moisture rising from the ground can climb higher in a wall. And salts carried by that moisture can collect just behind the treated surface, where they can break off the face of the brick, which is exactly the damage people were hoping to prevent. The NPS adds that a coating should never go onto a damp wall.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Fix These First</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Before anyone talks about a coating, the BIA lays out the repairs to make first. In plain terms:
        </p>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Repoint worn or cracked mortar joints.</strong> This is the single most common fix. See our page on <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing</Link>.</li>
          <li><strong>Replace spalled or broken brick</strong>, and fill gaps and separations in the wall.</li>
          <li><strong>Redo failed sealant</strong> around windows, doors and other openings. Our <Link href="/caulking-expansion-joints" className="text-primary font-semibold hover:underline">caulking and expansion joint</Link> page covers this.</li>
          <li><strong>Clear the weep holes and repair flashing</strong> so water behind the brick has a way out.</li>
          <li><strong>Handle roof water.</strong> The NPS lists leaking roofs, clogged gutters and downspouts, and missing mortar among the moisture problems to correct before any treatment.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          After those repairs, the BIA advises waiting several months to see how the wall behaves before deciding whether a coating is needed at all. Very often it isn't.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">When a Repellent Can Make Sense</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          There are cases where a breathable penetrating repellent is reasonable: a wall that still lets water through after the repairs above, or brick that is especially absorbent. A few rules of thumb from the guidance:
        </p>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Choose a penetrating, vapor-permeable product</strong>, not a film-forming one, on any wall that freezes.</li>
          <li><strong>Try a test area first</strong> and look at it before and after. The BIA says the look of a treated wall is best judged that way, by comparing a sample area before and after treatment.</li>
          <li><strong>Only on dry, sound masonry.</strong> Never over damp brick or open joints.</li>
          <li><strong>Plan on reapplying.</strong> The BIA says most coatings need to be redone every 5 to 15 years. Its table lists silanes and siloxanes at 10 years or more and acrylics at 5 to 7, and says many silicone products need it about every year.</li>
          <li><strong>Be extra careful on older brick.</strong> Coatings can be very hard to remove later, and on historic brick the wall's ability to dry matters even more. See our notes on <Link href="/historic-masonry-restoration" className="text-primary font-semibold hover:underline">historic masonry restoration</Link>.</li>
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          Painting brick is a separate question with its own trade-offs; we won't cover it here, but the same principle applies: anything that traps moisture in a wall that freezes is a risk.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Bottom Line</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          A clear sealer is not a winter-proofing step for most brick homes. Sound mortar, working flashing and weep holes, and good gutters do far more to protect a wall than anything sprayed on its face. If you're seeing damp spots, crumbling joints or flaking brick this winter, that is a sign water is getting in somewhere, and the fix is to find where. Our <Link href="/learn/brick-doctor" className="text-primary font-semibold hover:underline">brick doctor</Link> page can help you narrow down what you're looking at.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry &amp; Concrete repoints, repairs and cleans brick, block and stone across <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>. <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Request a free estimate</a> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sources</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><a href="https://www.gobrick.com/media/file/6a-colorless-coatings-for-brick-masonry.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Technical Note 6A: Colorless Coatings for Brick Masonry</a></li>
          <li><a href="https://www.nps.gov/orgs/1739/upload/preservation-brief-01-cleaning-masonry.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">National Park Service, Preservation Brief 1: Assessing Cleaning and Water-Repellent Treatments for Historic Masonry Buildings</a></li>
          <li><a href="https://gsa.gov/real-estate/historic-preservation/historic-preservation-policy-tools/preservation-tools-resources/technical-procedures/types-of-masonry-water-repellents" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">U.S. General Services Administration, Types of Masonry Water Repellents</a></li>
        </ul>
      </>
    ),
  },
  "chimney-crown-cracks-winter": {
    faqItems: [
      {
        question: "What is a chimney crown?",
        answer:
          "The crown, sometimes called the chimney wash, is the cement-based slab that covers the top of a masonry chimney, from the flue liner out to the outer edge of the brick. Its job is to shed rain and snowmelt away from the chimney.",
      },
      {
        question: "Is a chimney crown the same as a chimney cap?",
        answer:
          "Not quite. The crown is the masonry or concrete top of the chimney. A chimney cap, or rain cover, is usually a metal cover that sits over the flue opening to keep out rain, snow and animals. The Chimney Safety Institute of America treats them as two separate items, and a full-width cap can also help protect the crown.",
      },
      {
        question: "Why do chimney crowns crack?",
        answer:
          "Many crowns are just a thin layer of mortar troweled over the top, and those usually crack from shrinkage. Crowns that are bonded tight to the flue liner can also crack when the liner heats up and expands. Once water gets into a crack, freezing and thawing widens it.",
      },
      {
        question: "Can I seal or paint over a cracked chimney crown?",
        answer:
          "The Chimney Safety Institute of America says paint or clear sealers should never be used on chimney masonry, and that any water repellent should go on only after repairs are made and should be fully vapor permeable. A badly cracked or crumbling crown generally needs to be repaired or replaced rather than coated.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          This time of year a lot of fireplaces get their biggest workout. While you're enjoying the fire, it's worth knowing about the one part of the chimney you probably never see: the slab on the very top. It's called the crown, and it does the same job for your chimney that the roof does for your house.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Quick Fact</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          A chimney stands in the weather on every side, and the crown is its only flat, upward-facing surface. The Chimney Safety Institute of America (CSIA) describes it as the top element of a masonry chimney, sealing everything from the flue liner to the outer edge. If the crown lets water in, that water goes straight down into the brick and mortar below.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The trouble is that many crowns aren't built like a roof at all. Masonry Magazine, published by the Mason Contractors Association of America, notes that many are just a thin coat of mortar troweled over the top, and that these usually crack from shrinkage. The CSIA says the same thing about common mortar mix: it will crack, chip or deteriorate.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What a Good Crown Looks Like</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>It slopes.</strong> The top should pitch down from the flue toward the edges so water runs off instead of sitting.</li>
          <li><strong>It overhangs.</strong> The CSIA recommends the crown project at least 2 inches past every side of the chimney, with a drip edge underneath so runoff falls clear instead of running down the brick.</li>
          <li><strong>It isn't glued to the flue.</strong> The clay flue liner grows when it heats up. Masonry Magazine recommends leaving a small gap (about 3/8 to 1/2 inch) around the liner filled with a flexible sealant, so the liner can move without cracking the crown.</li>
          <li><strong>It's thick enough to last.</strong> The Brick Industry Association warns against crowns that taper to a thin, feathered edge, and calls for reinforcement in cast-in-place crowns to control cracking from shrinkage and temperature changes.</li>
          <li><strong>The flue sticks up above it.</strong> The Brick Industry Association calls for the flue liner to extend at least 2 inches above the crown.</li>
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why It Matters in Northern Illinois</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          A hairline crack in a crown doesn't stay small here. Water gets in, freezes, expands and pushes the crack wider, over and over through the winter. That's the <Link href="/learn/freeze-thaw" className="text-primary font-semibold hover:underline">freeze-thaw cycle</Link> at work. Over time the water reaches the mortar joints and brick below, and the CSIA notes it can also rust steel and cast-iron parts like the damper and cause musty odors when it mixes with creosote.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What to Check</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          You don't need to climb on the roof. From the ground with binoculars, or from a window, look for cracks or missing chunks at the top, brick or mortar near the top that looks crumbly or stained, and white staining (<Link href="/blog/white-stains-on-brick-efflorescence" className="text-primary font-semibold hover:underline">efflorescence</Link>) on the chimney. Inside, watch for water stains near the fireplace or a damp, musty smell. If you see any of these, our list of <Link href="/blog/how-to-know-when-chimney-needs-repair" className="text-primary font-semibold hover:underline">chimney warning signs</Link> covers what else to look for.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry &amp; Concrete handles <Link href="/chimney-repair" className="text-primary font-semibold hover:underline">chimney repair</Link>, including crowns, across McHenry and Lake County, IL. <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Request a free estimate</a> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sources</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><a href="https://www.csia.org/water_and_masonry" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Chimney Safety Institute of America, Water and Your Masonry Chimney</a></li>
          <li><a href="https://www.masonrymagazine.com/masonry-chimney-checklist-for-weather-resistance/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Masonry Magazine (Mason Contractors Association of America), Masonry Chimney Checklist for Weather Resistance</a></li>
          <li><a href="https://www.gobrick.com/media/file/19b-residential-chimneys---design-and-construction.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Technical Note 19B: Residential Chimneys, Design and Construction</a></li>
        </ul>
      </>
    ),
  },
  "mortar-joint-profiles-weather-resistance": {
    faqItems: [
      {
        question: "What is the best mortar joint for outdoor brick walls?",
        answer:
          "For walls exposed to weather, the concave joint is the standard recommendation. The Brick Industry Association says concave, V and grapevine joints best resist water penetration because tooling presses the mortar against the brick and makes a dense surface. The Portland Cement Association calls the concave joint the most popular and durable of all joints.",
      },
      {
        question: "Are raked mortar joints bad?",
        answer:
          "Raked joints are not recommended for walls exposed to weather. The raking tool scoops mortar out of the joint instead of compacting it, and it leaves a small shelf on the top of each brick where water can sit. The Concrete Masonry & Hardscapes Association notes that a raked joint is not weather-resistant. It's fine indoors.",
      },
      {
        question: "When should mortar joints be tooled?",
        answer:
          "When the mortar is thumbprint hard: pressing your thumb into it leaves a clear print, but no mortar sticks to your thumb. Tooling too early smears mortar and can lighten the joint color; tooling too late means the surface can't be properly compacted.",
      },
      {
        question: "Should new mortar match the old joint shape when tuckpointing?",
        answer:
          "Yes, especially on older buildings. The National Park Service's guidance on repointing says new mortar should match the historic mortar in color, texture and tooling, so the repaired wall looks and behaves like the original.",
      },
      {
        question: "Can I tell what kind of joint I have just by looking?",
        answer:
          "Usually. A concave joint looks like a shallow, smooth curve pressed into the mortar. A V joint has a crisp groove. A raked joint sits recessed behind the brick face with a flat back. A struck joint slopes inward from top to bottom, leaving a ledge at the bottom of each joint.",
      },
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Most people look at a brick wall and see the brick. Masons look at the mortar. Run a finger along the joints on your house and you'll notice they have a shape: a smooth curve, a sharp groove, a flat face, or a recess set back behind the brick. That shape is called the joint profile, and it does more than set the look of the wall. It decides whether rain and snowmelt run off the wall or sit on it, and that matters a lot in a <Link href="/learn/freeze-thaw" className="text-primary font-semibold hover:underline">freeze-thaw climate</Link> like ours.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What "Tooling" a Joint Means</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          When a mason lays brick, the mortar squeezes out of the joints. Once it firms up a little, the mason runs a metal tool called a jointer along each joint. This step is called tooling, and it does two jobs at once: it gives the joint its final shape, and it presses the mortar tight against the edges of the brick.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          That second job is the one most homeowners never hear about. The Brick Industry Association (BIA) explains that the best joints produce "a dense and weather-tight surface" because the mortar is pressed against the brick and consolidated as it is tooled. A well-compacted joint has fewer tiny gaps where it meets the brick, and those hairline gaps are one of the main ways water gets into a wall.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Timing matters too. Both the BIA and the Concrete Masonry &amp; Hardscapes Association (CMHA) say joints should be tooled when the mortar is <strong>"thumbprint hard"</strong>: you can press a clear thumbprint into it, but no mortar comes off on your thumb. Tool too early and the mortar smears onto the brick and the joint can dry lighter in color. Tool too late and the surface can't be properly compacted, and the joint can come out darker.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Common Joint Profiles, From Best to Worst Outdoors</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The industry groups agree on the basic rule. CMHA puts it simply: for walls exposed to weather, use tooled joints that compact the mortar and don't create ledges that hold water. Here is how the common profiles stack up.
        </p>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Concave.</strong> A shallow curved groove made with a rounded jointer. It is the default for good reason. The Portland Cement Association (PCA) calls it "the most popular and durable of all joints," and CMHA says that unless something else is specified, joints should be tooled to a concave profile. The curve compacts the mortar and lets water run down and off the wall face.</li>
          <li><strong>V joint.</strong> A crisp V-shaped groove. It is tooled and compacted like a concave joint, and BIA groups it with concave as one of the profiles that best resist water. It casts a sharper shadow line, which some people prefer for the look.</li>
          <li><strong>Grapevine.</strong> A narrow line pressed into a flush joint, common on older and reproduction brickwork. BIA lists it with concave and V as weather-resistant. CMHA is more cautious, noting that it sheds water but doesn't get quite the same surface compaction.</li>
          <li><strong>Weathered.</strong> The mortar slopes inward from the bottom of the upper brick so the joint leans out at the bottom. Sources differ here: PCA ranks it among the next most durable after concave, while BIA and CMHA don't put it in their recommended group for exterior walls because of how it is formed and compacted.</li>
          <li><strong>Struck.</strong> The reverse of weathered: the joint is recessed at the bottom, which leaves a little shelf along the top edge of each brick below. CMHA warns that this shape "provides a ledge for rain, ice or snow" and is not recommended for walls exposed to weather.</li>
          <li><strong>Raked.</strong> The mortar is scraped back behind the face of the brick, up to about 1/2 inch deep according to CMHA, leaving a square recess. It creates strong shadow lines and is popular on modern buildings, but the raking removes mortar instead of compacting it, and it leaves a ledge at every course. CMHA says plainly that the raked joint is not weather-resistant.</li>
          <li><strong>Beaded.</strong> A rounded bead of mortar sticks out from the wall. It looks traditional, but CMHA notes the bead can collect water, ice or snow and doesn't recommend it for weather-exposed walls.</li>
          <li><strong>Flush and extruded.</strong> A flush joint is simply cut off level with the brick face, without much compaction; it is usually meant for walls that will be plastered or stuccoed. An extruded (or "squeezed") joint is the mortar left as it oozed out. Both are generally reserved for interior walls.</li>
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why This Matters More in Northern Illinois</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          A little ledge of mortar sounds harmless. But every course of brick on a wall with struck or raked joints has one, and every one of them catches rain, sleet and melting snow. Water that sits on a ledge has time to soak into the brick and the mortar instead of running off.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          In a mild climate that might not matter much; the PCA notes that joints in milder climates and on interior walls can be finished in any style. Here, wet masonry freezes and thaws many times each winter. Water expands as it freezes, and over the years that is what loosens mortar, pops the faces off bricks (<Link href="/spalling-brick-repair" className="text-primary font-semibold hover:underline">spalling</Link>) and leaves the white salt stains of <Link href="/blog/white-stains-on-brick-efflorescence" className="text-primary font-semibold hover:underline">efflorescence</Link>. A joint that sheds water simply gives freeze-thaw less to work with.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          None of this means a house with raked joints is doomed. Plenty of well-built walls use them, and a wall also depends on good flashing, open <Link href="/blog/what-are-weep-holes-in-brick-walls" className="text-primary font-semibold hover:underline">weep holes</Link>, gutters and full mortar joints. It does mean those walls are worth watching more closely, especially on sides that take the most wind-driven rain.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What It Means When You Repoint</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          When worn mortar is ground out and replaced, called <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing</Link> or repointing, the new joints get tooled too. This is where the profile question comes back:
        </p>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>Match the original on older buildings.</strong> The National Park Service's Preservation Brief 2 says new mortar must match the historic mortar in color, texture and tooling. A mismatched joint profile is one of the quickest ways to make a repair stand out, and on historic brick it changes the character of the wall. See our page on <Link href="/historic-masonry-restoration" className="text-primary font-semibold hover:underline">historic masonry restoration</Link>.</li>
          <li><strong>Remove enough old mortar.</strong> The same brief says old mortar should be removed to a depth of at least 2 to 2-1/2 times the width of the joint, which works out to roughly 1/2 to 1 inch for most brick joints. A thin skim of new mortar over old, crumbling mortar won't stay put.</li>
          <li><strong>Don't overfill.</strong> The NPS cautions that overfilled joints hide the real joint width and change the look of the brickwork, and on old brick with worn, rounded edges, a thin feather edge of mortar spread over the brick face breaks off easily and lets water in.</li>
          <li><strong>Mind the mortar itself.</strong> On older brick the new mortar should be softer and more vapor-permeable than the brick. We covered that in more detail in <Link href="/blog/lime-mortar-vs-portland-cement-historic-brick" className="text-primary font-semibold hover:underline">lime mortar vs. Portland cement</Link>. The <Link href="/mortar-colors" className="text-primary font-semibold hover:underline">mortar color</Link> should be matched as well.</li>
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What to Look for on Your Own Walls</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          You don't need a ladder for a first look. On a dry day, walk around the house and check:
        </p>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><strong>The shape of the joints.</strong> Curved or V-grooved joints are the weather-friendly kind. Recessed or sloped joints with ledges are worth keeping an eye on.</li>
          <li><strong>Joints that have eroded.</strong> Even a good concave joint wears back over decades. If the mortar has receded well behind the brick face, it is now acting like a raked joint, ledge and all. Our guide to <Link href="/blog/signs-brick-building-needs-tuckpointing" className="text-primary font-semibold hover:underline">signs your brick needs tuckpointing</Link> has more on this.</li>
          <li><strong>Where the damage gathers.</strong> Crumbling joints, stains or spalled brick concentrated under windowsills, near downspouts or low on the wall point to where water is sitting longest.</li>
          <li><strong>Patchy repairs.</strong> Old repairs smeared over the brick or tooled to a different shape than the rest of the wall may not be compacted well and often fail first.</li>
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Bottom Line</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The shape of a mortar joint is a small detail with a long reach. A compacted, curved or V-shaped joint helps a wall shed water for decades; a joint with a ledge gives water a place to sit. When it's time to repoint, ask how the joints will be tooled and make sure the profile matches the rest of the wall.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry &amp; Concrete repoints and repairs brick, block and stone across <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>. <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Request a free estimate</a> or call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sources</h2>
        <ul className="list-disc pl-6 text-slate-600 leading-relaxed mb-6 space-y-2">
          <li><a href="https://gobrick.com/media/file/7b-water-penetration-resistance-construction-and-workmanship.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Brick Industry Association, Technical Note 7B: Water Penetration Resistance, Construction and Workmanship</a></li>
          <li><a href="https://www.cmha.org/resource/tek-05-16/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Concrete Masonry &amp; Hardscapes Association, TEK 05-16: Aesthetic Design With Concrete Masonry</a></li>
          <li><a href="https://www.cement.org/materials-applications/masonry/masonry-construction/joint-types-and-weather-resistance" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Portland Cement Association, Joint Types and Weather Resistance</a></li>
          <li><a href="https://www.nps.gov/orgs/1739/upload/preservation-brief-02-repointing.pdf" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">National Park Service, Preservation Brief 2: Repointing Mortar Joints in Historic Masonry Buildings</a></li>
        </ul>
      </>
    ),
  },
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
