import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import type { ArticleBody } from "@/data/blog/types";

export const existingContent: Record<string, ArticleBody> = {
  "cost-of-tuckpointing": {
    faqItems: [
      {
        question: "How much does tuckpointing cost per square foot?",
        answer: "Tuckpointing typically costs $8 to $15 per square foot in Northern Illinois, depending on the extent of mortar deterioration, accessibility of the work area, mortar color matching complexity, and whether scaffolding is required. Simple ground-level jobs tend to fall on the lower end, while multi-story homes or intricate historic brickwork run higher."
      },
      {
        question: "Is tuckpointing worth the cost?",
        answer: "Absolutely. Tuckpointing is one of the most cost-effective ways to protect your home's structural integrity. Neglecting deteriorated mortar joints allows water infiltration, which leads to brick spalling, wall bulging, and interior water damage. A $3,000–$5,000 tuckpointing job can prevent $20,000–$50,000 in wall reconstruction costs down the road."
      },
      {
        question: "How long does tuckpointing last?",
        answer: "Professional tuckpointing done with proper mortar selection and technique lasts 25 to 30 years in the Northern Illinois climate. Quality materials and skilled installation make a significant difference — cheap mortar or improper joint profiles can fail in under 10 years, especially on north-facing walls exposed to freeze-thaw cycles."
      },
      {
        question: "Can I do tuckpointing myself to save money?",
        answer: "Basic mortar patching on a small area is possible for experienced DIYers, but full tuckpointing requires specialized diamond-blade grinders, custom mortar mixing, and proper joint finishing techniques. Improper grinding can permanently damage brick faces, and using the wrong mortar type (such as Type S on pre-1920s brick) can cause accelerated deterioration. For anything beyond small cosmetic patches, professional installation is strongly recommended."
      },
      {
        question: "Does tuckpointing increase home value?",
        answer: "Yes. Well-maintained brickwork is one of the first things home inspectors and buyers notice. Deteriorated mortar joints are a red flag that often leads to lower offers or inspection contingency demands. Tuckpointing typically returns 70–90% of its cost at resale, and prevents far more expensive structural problems that could derail a sale entirely."
      },
      {
        question: "What time of year is best for tuckpointing?",
        answer: "The ideal window in Illinois is late April through early October, when temperatures stay consistently above 40°F for proper mortar curing. Mortar applied in freezing conditions won't bond correctly and will fail prematurely. Spring and fall are typically the busiest seasons, so scheduling in early summer can sometimes mean shorter wait times."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          If you've noticed crumbling mortar between your bricks, you're probably wondering: <strong>how much does tuckpointing cost?</strong> It's one of the most common questions homeowners in Northern Illinois ask — and the answer depends on several key factors we'll break down in this guide.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Tuckpointing is the process of removing deteriorated mortar from brick joints and replacing it with fresh mortar. It's not just cosmetic — it's a critical structural maintenance task that prevents water infiltration, brick spalling, and eventual wall failure. In the McHenry and Lake County area, where freeze-thaw cycles punish masonry relentlessly, tuckpointing is especially important.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Average Tuckpointing Costs in 2026</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          In Northern Illinois, homeowners can expect to pay <strong>$8 to $15 per square foot</strong> for professional tuckpointing. Here's how that translates to common residential projects:
        </p>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Project Type</th>
                <th className="pb-3 text-slate-900 font-bold">Typical Cost Range</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Chimney tuckpointing</td><td className="py-3">$800 – $2,500</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Single wall (200–400 sq ft)</td><td className="py-3">$1,600 – $6,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Two-story home (full exterior)</td><td className="py-3">$5,000 – $15,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Foundation walls</td><td className="py-3">$2,000 – $5,000</td></tr>
              <tr><td className="py-3">Commercial building</td><td className="py-3">$8,000 – $30,000+</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">
          These ranges reflect 2026 pricing in the McHenry County and Lake County area. Urban areas or historic districts may see slightly higher rates due to specialized mortar requirements and permit costs.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Factors That Affect Tuckpointing Cost</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Several variables determine where your project falls within the price range:
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">1. Extent of Mortar Deterioration</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Minor joint cracking requires less material and labor than deeply eroded or completely missing mortar. If the mortar has receded more than ¼ inch from the brick face, the deterioration is moderate. If mortar crumbles when touched, or bricks are loose, the damage is severe and will cost more to repair. A professional assessment determines exact scope — most contractors, including our team at RCC Masonry & Concrete, provide free on-site estimates.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">2. Wall Height and Accessibility</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Ground-level work is straightforward and economical. Second-story walls or hard-to-reach areas require scaffolding or lift equipment, which adds $500 to $2,000 to the total cost. Chimneys above the roofline are particularly access-intensive. If your property has difficult terrain (slopes, landscaping, narrow alleys), setup costs increase accordingly.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">3. Mortar Color and Type Matching</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Standard gray mortar is the most affordable option. Custom color matching — blending pigments to match existing mortar — adds complexity and material cost. Historic homes often require lime-based mortars (Type K or Type O) instead of modern Portland cement mortars, which require different mixing techniques and cure times. Using the wrong mortar type on older brick can actually accelerate deterioration, so proper matching is critical, not optional.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">4. Wall Condition and Brick Replacement</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Tuckpointing assumes the bricks themselves are in good condition. If bricks are spalled (the face has flaked off), cracked, or missing, they'll need to be replaced individually. Brick replacement adds $5 to $15 per brick, depending on matching availability. Heavily damaged walls may need partial reconstruction rather than simple tuckpointing, which is a larger-scope project.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">5. Geographic Location and Season</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Material and labor costs vary regionally. In the McHenry and Lake County area, rates are competitive compared to downtown Chicago, where parking, permits, and logistics drive prices higher. Seasonality matters too — spring and fall are peak demand, so scheduling in early summer or late fall can sometimes offer better availability and pricing.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Signs Your Home Needs Tuckpointing</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Don't wait until you see major damage. These early warning signs indicate it's time to call a <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">professional tuckpointing contractor</Link>:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Mortar is crumbling, cracking, or receding from brick faces",
            "White powdery deposits (efflorescence) on brick surfaces",
            "Water stains or dampness on interior walls near exterior brick",
            "Bricks feel loose or shift when pressed",
            "Visible gaps between bricks where mortar should be",
            "Mortar can be scraped out with a key or coin",
            "Brick faces are flaking or spalling (often caused by water getting behind deteriorated mortar)"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          In Northern Illinois, we recommend having your brickwork inspected every 5 to 10 years. Our harsh winters — with dozens of freeze-thaw cycles per season — accelerate mortar decay faster than milder climates. Catching problems early means smaller, less expensive repairs.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Tuckpointing vs. Repointing: What's the Difference?</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          These terms are often used interchangeably, but there's a technical distinction. <strong>Repointing</strong> is the basic process of removing old mortar and applying new mortar. <strong>Tuckpointing</strong> traditionally refers to a specific technique where two contrasting mortar colors are used to create the illusion of fine, precise joints. In common usage today — especially in the Midwest — "tuckpointing" refers to any mortar joint restoration work. When you hire a contractor for "tuckpointing," you're getting mortar replacement, regardless of the specific finishing technique used.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">DIY Tuckpointing vs. Hiring a Professional</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          It's tempting to tackle tuckpointing yourself to save money. Here's an honest comparison:
        </p>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-3">DIY Tuckpointing</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>• Material cost: $50–$200 for mortar and tools</li>
              <li>• Suitable for small areas (under 10 sq ft)</li>
              <li>• Risk of improper mortar type causing damage</li>
              <li>• Risk of damaging brick faces with angle grinder</li>
              <li>• Time-intensive learning curve</li>
            </ul>
          </div>
          <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
            <h4 className="font-bold text-slate-900 mb-3">Professional Tuckpointing</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>• Proper mortar type selection for your brick age</li>
              <li>• Professional diamond-blade grinding (precise depth)</li>
              <li>• Custom color matching for seamless appearance</li>
              <li>• Correct joint profiles for water shedding</li>
              <li>• Completed in days, not weeks</li>
            </ul>
          </div>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">
          For small patches on ground-level walls, DIY can work. For anything involving chimney work, second-story walls, historic brick, or areas larger than a few square feet, professional installation is the safer and more cost-effective choice long-term.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How to Save Money on Tuckpointing</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          While tuckpointing isn't a place to cut corners (bad mortar work causes bigger problems), there are legitimate ways to manage costs:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Get multiple estimates — but compare scope, not just price. The cheapest bid often cuts corners on mortar quality or joint depth.",
            "Schedule in early summer or late season when demand is lower and contractors may offer better pricing.",
            "Address problems early — small repairs cost far less than letting deterioration spread to entire walls.",
            "Combine with other masonry work. If you need chimney repair and wall tuckpointing, doing both at once saves on setup and scaffolding costs.",
            "Ask about partial tuckpointing. Not every joint on every wall may need attention — a good contractor will identify priority areas."
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="font-bold text-primary mr-1">{i + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Cost of NOT Tuckpointing</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Delayed tuckpointing is a classic case of "pay a little now, or pay a lot later." When mortar joints fail, water enters the wall cavity. In Northern Illinois, that trapped water freezes and expands — sometimes dozens of times per winter. This freeze-thaw cycle cracks bricks from the inside out, destabilizes walls, damages interior framing, and can lead to mold growth. What starts as a $3,000 tuckpointing job can become a $15,000–$30,000 wall reconstruction project if ignored for too long. We've seen it happen many times across McHenry and Lake County.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Free Tuckpointing Estimate</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we provide honest, transparent tuckpointing estimates at no cost and no obligation. We'll inspect your mortar joints, explain exactly what needs attention (and what doesn't), and provide a detailed written quote. We serve homeowners throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link> — including Crystal Lake, Wauconda, Fox Lake, Woodstock, and Grayslake.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Call us at <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">request a free estimate online</a>. We're licensed, bonded, and insured.
        </p>
      </>
    ),
  },
  "how-to-find-brick-repair-contractors": {
    faqItems: [
      {
        question: "How do I find a good brick repair contractor near me?",
        answer: "Start by searching for licensed masonry contractors in your area — not general contractors or handymen. Check that they carry liability insurance and workers' compensation. Ask for references from recent brick repair projects, and look at online reviews on Google and the BBB. A reputable contractor will offer a free on-site estimate and explain the scope of work in detail before quoting a price."
      },
      {
        question: "How much does brick repair cost?",
        answer: "Brick repair costs vary widely depending on the type and scope of work. Minor mortar repairs (tuckpointing) run $8–$15 per square foot. Individual brick replacement costs $5–$15 per brick. Structural brick wall repairs can range from $2,000 to $10,000+. Chimney brick repair typically costs $800–$3,000. Get a written estimate that details materials, labor, and timeline before committing."
      },
      {
        question: "What's the difference between a mason and a general contractor?",
        answer: "A mason specializes exclusively in brickwork, stonework, concrete, and mortar — they have specialized training, tools, and experience with masonry materials. A general contractor manages overall construction projects and may subcontract masonry work to a mason. For brick repair specifically, hiring a dedicated masonry contractor ensures you get specialized expertise rather than a generalist's approach."
      },
      {
        question: "Should I repair or replace damaged bricks?",
        answer: "Individual damaged bricks (spalled, cracked, or broken) should be replaced rather than patched. Cosmetic surface damage can sometimes be addressed with resurfacing, but structural cracks require full replacement. If more than 30% of the bricks in an area are damaged, a larger reconstruction project may be more cost-effective than individual replacements. A qualified mason can assess the most practical approach."
      },
      {
        question: "Do brick repair contractors need to be licensed?",
        answer: "Licensing requirements vary by state and municipality. In Illinois, there is no state-level masonry license, but many municipalities require contractor registration and building permits for structural masonry work. Always verify that your contractor carries general liability insurance (minimum $1 million) and workers' compensation insurance. Ask for certificates of insurance — legitimate contractors provide these without hesitation."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          When your brickwork starts showing cracks, crumbling mortar, or water damage, finding the right <strong>brick repair contractor</strong> becomes urgent. But how do you separate skilled masons from fly-by-night operators? This guide walks you through everything you need to know about hiring a brick repair contractor — from what credentials to look for to the questions that reveal whether a contractor actually knows what they're doing.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">When Do You Need a Brick Repair Contractor?</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Not every brick issue requires professional intervention, but most do. Here are the situations where you should call a <Link href="/masonry-contractor-near-me" className="text-primary font-semibold hover:underline">professional masonry contractor</Link>:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Crumbling or missing mortar between bricks (requires tuckpointing)",
            "Cracked, spalled, or broken bricks that need replacement",
            "Bulging or leaning brick walls (structural concern — don't delay)",
            "Water infiltration through brick walls causing interior damage",
            "Chimney brick damage, leaning, or deteriorated crown",
            "Foundation brick or block cracking",
            "Stair-step cracks in brick walls (potential settlement issue)",
            "Brick veneer separating from the wall structure"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          Small cosmetic mortar patches on ground-level walls might be DIY-appropriate. But anything involving structural integrity, height, chimneys, or water damage should be handled by a licensed professional with masonry-specific experience.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Types of Brick Repair Services</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Understanding the type of repair you need helps you find the right contractor and evaluate quotes. Common brick repair services include:
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Tuckpointing (Mortar Joint Repair)</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          The most common brick repair service. <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">Tuckpointing</Link> involves grinding out deteriorated mortar joints and replacing them with fresh mortar. A skilled mason matches the mortar color and type to your existing brickwork for a seamless appearance. This is a specialized trade — improper mortar selection or grinding technique can cause more damage than the original problem.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Brick Replacement</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          When individual bricks are cracked, spalled (face has flaked off), or broken, they need to be carefully removed and replaced with matching bricks. Finding matching bricks for older homes can be challenging — an experienced mason knows salvage sources and can blend new bricks to match aged patina. The surrounding mortar must also be properly matched and tooled.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Brick Veneer Repair</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          <Link href="/brick-veneer" className="text-primary font-semibold hover:underline">Brick veneer</Link> is a single layer of brick attached to a framed wall. When veneer separates, cracks, or shows water damage, repair involves reattaching or replacing the veneer layer and addressing the underlying moisture barrier. This is different from structural brick repair and requires understanding of veneer tie systems and weather barriers.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Structural Brick Repair</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Bulging walls, stair-step cracks, and settlement-related damage are structural concerns that require a contractor experienced in <Link href="/masonry-repair" className="text-primary font-semibold hover:underline">structural masonry repair</Link>. These jobs often involve partial wall rebuilding, lintel replacement, and sometimes engineering consultation. This is not handyman-level work.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What to Look for in a Brick Repair Contractor</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Choosing the right contractor is the single most important factor in a successful brick repair project. Here's what separates qualified masonry contractors from the rest:
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Masonry-Specific Experience</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Masonry is a specialized trade. A general contractor, handyman, or concrete contractor may not have the specific knowledge needed for proper mortar selection, joint profiles, and brick matching. Look for contractors whose primary business is masonry — not companies that list masonry as one of thirty services they offer.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Insurance and Licensing</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          At minimum, your contractor should carry general liability insurance ($1 million minimum) and workers' compensation insurance. Ask for certificates of insurance — not just verbal confirmation. If a contractor is reluctant to provide proof of insurance, that's a major red flag. Also verify any required municipal licenses or registrations for your area.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Portfolio and References</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Ask to see photos of completed brick repair projects similar to yours. A contractor who specializes in masonry will have dozens or hundreds of project photos readily available. Request 2–3 references from recent customers and actually call them. Ask the references about communication, cleanliness, timeline accuracy, and quality of the finished work.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Written Estimates and Contracts</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          A professional contractor provides a detailed written estimate that itemizes materials, labor, scope of work, and timeline. Be wary of verbal quotes or vague estimates like "it'll be around $5,000." A detailed written proposal demonstrates professionalism and protects both parties. At RCC Masonry & Concrete, we provide free on-site estimates with full breakdowns — no surprises, no hidden fees.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Red Flags to Watch For</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          These warning signs should make you think twice before hiring:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Requires large upfront payment before starting work (standard practice is a small deposit with progress payments)",
            "Cannot provide proof of insurance or avoids the question",
            "No written estimate or contract — everything is verbal",
            "Significantly undercuts all other bids (they're likely cutting corners on materials or skill level)",
            "Pressures you to decide immediately or offers a 'today-only' discount",
            "No portfolio, references, or online reviews to verify their work",
            "Uses terms like 'concrete mix' instead of proper mortar terminology — suggests they aren't masonry specialists",
            "Shows up in an unmarked vehicle with no company branding"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-red-500 rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Questions to Ask Before Hiring</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          These questions help you evaluate a contractor's expertise and professionalism:
        </p>
        <ol className="space-y-4 mb-6">
          {[
            { q: "What type of mortar will you use, and why?", a: "A knowledgeable mason will explain mortar type selection based on your brick age and condition. If they can't explain the difference between Type N, S, O, and K mortars, they may not have the expertise needed." },
            { q: "How deep will you grind the joints?", a: "Proper tuckpointing requires grinding joints to a minimum depth of ¾ inch. Shallow grinding (¼ to ½ inch) is a shortcut that leads to premature mortar failure." },
            { q: "Do you match mortar color?", a: "Mismatched mortar is highly visible and looks unprofessional. Quality contractors custom-blend pigments for a seamless match." },
            { q: "Can I see your insurance certificates?", a: "This should be an easy 'yes.' Hesitation is a red flag." },
          ].map((item, i) => (
            <li key={i} className="text-slate-600">
              <span className="font-bold text-slate-900">{i + 1}. "{item.q}"</span>
              <p className="mt-1 text-sm">{item.a}</p>
            </li>
          ))}
        </ol>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Brick Repair Cost Expectations</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Understanding typical costs helps you evaluate quotes and budget appropriately:
        </p>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Service</th>
                <th className="pb-3 text-slate-900 font-bold">Typical Cost</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Tuckpointing (mortar repair)</td><td className="py-3">$8 – $15 / sq ft</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Individual brick replacement</td><td className="py-3">$5 – $15 / brick</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Chimney repair</td><td className="py-3">$800 – $3,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Brick veneer repair</td><td className="py-3">$1,500 – $5,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Structural wall repair</td><td className="py-3">$3,000 – $10,000+</td></tr>
              <tr><td className="py-3">Full wall reconstruction</td><td className="py-3">$15,000 – $40,000+</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why Choose a Local Masonry Contractor?</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Local masonry contractors understand regional building practices, climate challenges, and common brick types in your area. In Northern Illinois, freeze-thaw cycles are the primary enemy of brickwork — a local contractor knows which mortar types perform best in this climate and can identify problems specific to homes in McHenry and Lake County. Local contractors also have established supply relationships for matching older brick styles common in the area.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get Expert Brick Repair from RCC Masonry & Concrete</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, brick repair is our specialty. We've been serving McHenry and Lake County homeowners since 2020, delivering quality masonry work with transparent pricing. Whether you need <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing</Link>, <Link href="/brick-veneer" className="text-primary font-semibold hover:underline">brick veneer repair</Link>, <Link href="/chimney-repair" className="text-primary font-semibold hover:underline">chimney restoration</Link>, or structural brick repair — we're ready to help.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Call us at <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for a free, no-obligation estimate. We're licensed, bonded, and insured — and we show up when we say we will.
        </p>
      </>
    ),
  },
  "concrete-driveway-repair-guide": {
    faqItems: [
      {
        question: "How much does concrete driveway repair cost?",
        answer: "Minor crack sealing runs $1–$3 per linear foot. Surface patching costs $3–$8 per square foot. Full resurfacing (overlay) costs $5–$15 per square foot. Mudjacking or foam leveling for sunken slabs costs $500–$1,500 per section. Complete driveway replacement runs $8–$15 per square foot. The best approach depends on the type and extent of damage — a professional assessment helps determine the most cost-effective repair method."
      },
      {
        question: "Can a cracked concrete driveway be repaired?",
        answer: "Yes, in most cases. Hairline cracks (under 1/4 inch) can be sealed with flexible concrete caulk. Wider cracks (1/4 to 1/2 inch) can be filled with concrete patching compound. Surface spalling or flaking can be addressed with resurfacing overlays. However, if the slab has severe heaving, multiple wide cracks, or has settled significantly, replacement is usually more practical and cost-effective than repeated patching."
      },
      {
        question: "Should I repair or replace my concrete driveway?",
        answer: "Repair makes sense when damage is limited to surface cracks, minor spalling, or isolated sections. Replace when you see widespread cracking throughout the entire slab, significant heaving or settlement (more than 1-2 inches), tree root damage undermining the base, or when the slab is over 25 years old with multiple ongoing problems. Generally, if repair costs exceed 50% of replacement cost, replacement is the better investment."
      },
      {
        question: "How long does concrete driveway repair last?",
        answer: "Properly executed repairs can last 5–10 years for crack filling, 8–15 years for resurfacing overlays, and 25–30+ years for full replacement. Longevity depends on the quality of materials used, proper base preparation, climate conditions, and ongoing maintenance. In Northern Illinois, using air-entrained concrete and applying sealant every 2–3 years significantly extends the life of both repairs and new installations."
      },
      {
        question: "What causes concrete driveways to crack?",
        answer: "The most common causes in Northern Illinois are freeze-thaw cycling (water seeps into pores, freezes, expands, and cracks the concrete), poor base preparation during original installation, tree root growth underneath the slab, heavy vehicle loads exceeding the slab's design capacity, improper concrete mix without adequate air entrainment, missing or poorly placed control joints, and natural settling of the soil underneath."
      },
      {
        question: "How can I prevent my concrete driveway from cracking?",
        answer: "Apply a quality penetrating concrete sealer every 2–3 years to reduce water absorption. Keep the driveway clean and remove standing water. Avoid using rock salt deicers — use sand or calcium magnesium acetate instead. Ensure proper drainage away from the slab edges. Address small cracks immediately before they widen. If installing new concrete, insist on 4,000 PSI air-entrained concrete with #4 Grade 60 rebar on chairs and properly spaced control joints."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Your concrete driveway takes more abuse than almost any other surface on your property. Heavy vehicles, oil drips, freeze-thaw cycles, and years of weather exposure eventually take their toll. If you're seeing cracks, spalling, or sinking sections, this guide will help you understand your <strong>concrete driveway repair</strong> options, what they cost, and when it makes more sense to replace rather than repair.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Common Concrete Driveway Problems</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Before choosing a repair method, it helps to understand what's going wrong and why. Here are the most common driveway issues we see across McHenry and Lake County:
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Hairline Cracks</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Narrow surface cracks (under ¼ inch wide) are extremely common and usually not structurally concerning. They're typically caused by normal concrete shrinkage during curing, thermal expansion and contraction, or minor surface stress. While they're mostly cosmetic, hairline cracks should be sealed to prevent water from entering and freezing — which turns a small crack into a big one over Northern Illinois winters.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Wide or Deep Cracks</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Cracks wider than ¼ inch or that extend through the full depth of the slab indicate more significant structural stress. These can result from soil settlement, tree root growth, heavy vehicle loads, or poor original construction (insufficient base thickness, missing reinforcement, or improper control joints). These cracks will continue to widen if the underlying cause isn't addressed.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Spalling and Surface Flaking</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          When the top layer of concrete flakes, peels, or pits, it's called spalling. This is extremely common in Northern Illinois, where freeze-thaw cycles and road salt (tracked in by vehicles) attack the concrete surface. Spalling is often caused by deicing chemicals, finishing concrete while bleed water is still present, or concrete that wasn't properly air-entrained during mixing. While ugly, spalling is often repairable with resurfacing overlays.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Sinking or Heaving Sections</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          When sections of your driveway sink below or rise above adjacent sections, the underlying soil is the problem — not the concrete itself. Sinking happens when the base soil washes out or compacts unevenly. Heaving occurs when frost pushes the slab upward (frost heave) or tree roots grow underneath. Trip hazards at slab joints are a liability concern that should be addressed promptly.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Concrete Driveway Repair Methods</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          The right repair method depends on the type and severity of damage:
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Crack Sealing</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          For cracks under ½ inch wide, flexible concrete caulk or polyurethane sealant fills the crack and prevents water infiltration. This is the simplest and least expensive repair — often $1 to $3 per linear foot. The key is using a <em>flexible</em> sealant, not rigid mortar, since the crack will continue to move with temperature changes. Rigid filler cracks and fails quickly.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Concrete Patching</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          For wider cracks, small holes, or localized damage, concrete patching compounds fill and level the damaged area. Proper patching requires cleaning the area thoroughly, applying bonding adhesive, and using a polymer-modified patching mix that adheres to existing concrete. Cost: $3 to $8 per square foot. Patches work best for isolated damage — if the entire surface is deteriorating, resurfacing is more practical.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Resurfacing (Concrete Overlay)</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          <Link href="/concrete-repair" className="text-primary font-semibold hover:underline">Concrete resurfacing</Link> applies a thin layer (¼ to ½ inch) of polymer-modified concrete over the entire driveway surface. This creates a fresh, uniform appearance and covers surface spalling, minor cracks, and discoloration. Resurfacing costs $5 to $15 per square foot and can last 8 to 15 years when properly applied. Important: resurfacing only works when the underlying slab is structurally sound — it won't fix a slab that's cracking from underneath.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Mudjacking and Foam Leveling</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          For sunken slab sections, mudjacking (pumping a cement slurry under the slab) or polyurethane foam injection lifts the slab back to its original level. This is far more cost-effective than removing and replacing sunken sections. Mudjacking costs $500 to $1,500 per section and is completed in hours rather than days. Foam injection is lighter and more precise but slightly more expensive.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Full Slab Replacement</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          When damage is extensive — widespread cracking, severe heaving, crumbling base — <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">full driveway replacement</Link> is the most practical solution. This involves demolishing the existing slab, preparing a proper compacted gravel base, and pouring new reinforced concrete. Cost: $8 to $15 per square foot for a standard broom-finish driveway, or $12 to $25+ for <Link href="/stamped-concrete" className="text-primary font-semibold hover:underline">stamped or decorative concrete</Link>. A properly installed new driveway with 4,000 PSI air-entrained concrete and #4 Grade 60 rebar on chairs lasts 25 to 30+ years.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Repair vs. Replace: Making the Right Decision</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Here's a practical framework for deciding:
        </p>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <h4 className="font-bold text-green-800 mb-3">✓ Repair When:</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>• Damage is isolated to one area or section</li>
              <li>• Cracks are narrow (under ½ inch) and limited</li>
              <li>• Surface spalling but the slab is structurally solid</li>
              <li>• Slab is less than 15 years old</li>
              <li>• Repair cost is less than 50% of replacement cost</li>
              <li>• One section has sunk but the rest is level</li>
            </ul>
          </div>
          <div className="bg-red-50 rounded-xl p-6 border border-red-200">
            <h4 className="font-bold text-red-800 mb-3">✗ Replace When:</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>• Cracking is widespread throughout the entire slab</li>
              <li>• Significant heaving or settlement (over 1–2 inches)</li>
              <li>• Tree roots have undermined the base</li>
              <li>• Slab is over 25 years old with recurring problems</li>
              <li>• Repair costs approach 50%+ of replacement cost</li>
              <li>• You want to upgrade to stamped or decorative concrete</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Concrete Driveway Repair Costs</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Repair Type</th>
                <th className="pb-3 text-slate-900 font-bold">Cost Range</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Crack sealing</td><td className="py-3">$1 – $3 / linear foot</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Surface patching</td><td className="py-3">$3 – $8 / sq ft</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Resurfacing overlay</td><td className="py-3">$5 – $15 / sq ft</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Mudjacking / foam leveling</td><td className="py-3">$500 – $1,500 / section</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Section replacement</td><td className="py-3">$8 – $12 / sq ft</td></tr>
              <tr><td className="py-3">Full driveway replacement</td><td className="py-3">$8 – $15 / sq ft</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">
          For a typical two-car driveway (400–600 sq ft), crack sealing might run $200–$500, resurfacing $2,000–$9,000, and full replacement $3,200–$9,000. These ranges reflect 2026 pricing in the McHenry and Lake County area.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Preventing Future Driveway Damage</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Whether you repair or replace, these maintenance practices extend your driveway's life significantly:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Apply a penetrating concrete sealer every 2–3 years. This reduces water absorption — the primary cause of freeze-thaw damage in our climate.",
            "Avoid rock salt deicers. Use sand, kitty litter, or calcium magnesium acetate (CMA) for traction. Salt accelerates surface spalling.",
            "Fix cracks immediately. A $5 tube of concrete caulk today prevents a $500 repair next year.",
            "Ensure proper drainage. Water should flow away from the slab edges, not pool against them. Adjust grading if needed.",
            "Remove oil stains promptly. Oil softens concrete over time and accelerates surface deterioration.",
            "Avoid parking heavy equipment or RVs on residential-grade driveways not designed for those loads."
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="font-bold text-primary mr-1">{i + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Professional Driveway Assessment</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Not sure whether your driveway needs patching, resurfacing, or replacement? At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we provide free on-site assessments for homeowners throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County</Link>. We'll inspect the damage, identify the underlying cause, and recommend the most cost-effective solution — whether that's a simple repair or a new driveway built to last.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Call us at <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">request your free estimate online</a>. Every concrete project comes with transparent, no-surprise pricing.
        </p>
      </>
    ),
  },
  "foundation-crack-repair-guide": {
    faqItems: [
      {
        question: "When should I worry about a foundation crack?",
        answer: "Worry about horizontal cracks (they indicate lateral pressure from soil), stair-step cracks wider than 1/4 inch in block or brick foundations, cracks that are wider at the top than the bottom (indicates active settlement), any crack accompanied by wall bowing or leaning, cracks that are growing or widening over time, and cracks with water actively leaking through them. Vertical hairline cracks in poured concrete are usually normal shrinkage and not structurally concerning, but should still be sealed to prevent water entry."
      },
      {
        question: "How much does foundation crack repair cost?",
        answer: "Epoxy or polyurethane injection for non-structural cracks costs $300–$800 per crack. Carbon fiber strap reinforcement for bowing walls costs $500–$1,000 per strap. Steel beam wall bracing costs $4,000–$8,000 for a full wall. Underpinning with helical piers costs $1,000–$2,000 per pier (typically 6–10 piers needed). Exterior waterproofing and drainage runs $5,000–$15,000. The appropriate repair method depends on the type of crack and the underlying cause."
      },
      {
        question: "Can I repair foundation cracks myself?",
        answer: "Small, non-structural hairline cracks (under 1/8 inch) in poured concrete walls can be sealed with DIY epoxy or polyurethane injection kits. However, any crack that might be structural — horizontal cracks, stair-step cracks, cracks wider than 1/4 inch, or cracks in block foundations — should be evaluated by a professional before any repair is attempted. Incorrectly sealing a structural crack can mask ongoing movement and lead to much larger problems."
      },
      {
        question: "What causes foundation cracks?",
        answer: "The most common causes are concrete shrinkage during initial curing (normal and usually harmless), soil settlement or expansion (especially clay soils common in Illinois), hydrostatic water pressure against basement walls, frost heave from freeze-thaw cycles, poor drainage directing water toward the foundation, tree roots growing near the foundation, and original construction defects (inadequate reinforcement, improper curing, poor soil compaction). Identifying the cause is essential for choosing the right repair method."
      },
      {
        question: "Do foundation cracks affect home value?",
        answer: "Unrepaired foundation cracks — especially structural ones — significantly impact home value and can derail real estate transactions. Home inspectors always flag foundation issues, and buyers often demand significant price reductions or walk away entirely. However, properly repaired foundation issues with documentation showing the repair method and any engineering assessments actually demonstrate responsible maintenance and don't necessarily lower value. Getting repairs done and documented is far better than trying to sell a home with unaddressed foundation concerns."
      },
      {
        question: "How long does foundation crack repair take?",
        answer: "Epoxy or polyurethane crack injection takes 2–4 hours per crack and is fully cured within 24 hours. Carbon fiber strap installation takes 1–2 days. Steel beam bracing installation takes 2–3 days. Helical pier underpinning takes 3–5 days depending on the number of piers. Exterior waterproofing with drainage correction can take 5–10 days due to excavation requirements. Most interior repairs cause minimal disruption to daily living."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Discovering a crack in your foundation is unsettling. Your mind immediately goes to worst-case scenarios — is your house sinking? Is the wall going to collapse? Take a breath. While some <strong>foundation cracks</strong> are serious, many are completely normal and easily repairable. This guide will help you identify what type of crack you're dealing with, understand what's causing it, and know when to call a professional.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Types of Foundation Cracks (and What They Mean)</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          The direction, width, and pattern of a foundation crack tells a lot about its cause and severity. Here's how to read them:
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Vertical Cracks</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Vertical cracks (running straight up and down) are the most common type in poured concrete foundations. They're usually caused by concrete shrinkage during the initial curing process — the concrete loses moisture and contracts slightly, creating narrow vertical cracks. These are typically <strong>non-structural</strong> and appear within the first few years after construction. However, they should still be sealed because they provide a direct path for water to enter your basement. If a vertical crack is wider than ¼ inch or appears to be widening over time, it may indicate settlement and warrants professional evaluation.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Horizontal Cracks</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Horizontal cracks are the most concerning type. They indicate <strong>lateral pressure</strong> from the soil outside pushing inward against the wall. In Northern Illinois, this pressure comes from two main sources: hydrostatic water pressure (wet, heavy soil) and frost pressure (frozen soil expanding against the wall). Horizontal cracks are a structural issue that requires professional repair — the wall is being pushed inward and may eventually bow or fail if the pressure isn't addressed. Don't ignore these.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Stair-Step Cracks</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Stair-step cracks follow the mortar joints in block or brick foundations, creating a diagonal stepped pattern. They indicate <strong>differential settlement</strong> — one section of the foundation is settling faster or more than an adjacent section. This is often caused by changes in soil moisture (one side of the house is wetter than the other), poor soil compaction during construction, or erosion washing away support from underneath. The severity depends on the crack width: under ¼ inch is generally minor, but wider stair-step cracks indicate active settlement that needs professional attention.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Diagonal Cracks</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Diagonal cracks (running at 30–75 degree angles) in poured concrete walls typically indicate settlement or soil pressure. Cracks that are wider at the top than the bottom suggest the foundation is settling on one end. Cracks wider at the bottom suggest frost heave or soil expansion lifting one section. The direction and width pattern help engineers determine the cause and appropriate repair.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Spider Web / Map Cracking</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          A pattern of small, interconnected cracks covering a large area (like a spider web or road map) is called pattern cracking or crazing. This is almost always a surface issue caused by rapid drying during the original concrete pour. While unsightly, map cracking is rarely structural. However, in severe cases, the surface can begin to flake and spall, which warrants a protective sealant application.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What Causes Foundation Cracks?</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Understanding the cause is essential for choosing the right repair — and preventing the problem from recurring:
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Concrete Shrinkage</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          All concrete shrinks slightly as it cures (loses moisture). This is completely normal and accounts for the majority of vertical hairline cracks in poured concrete foundations. Properly placed control joints (deliberate weakened lines in the wall) are designed to control where shrinkage cracks occur, but they don't prevent them entirely. Shrinkage cracks are typically static — they form and then don't widen further.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Soil Settlement and Expansion</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Illinois soils — particularly the clay-heavy soils common in McHenry and Lake County — expand when wet and contract when dry. This seasonal volume change exerts tremendous pressure on foundation walls and can cause walls to shift, crack, and bow over time. Poor soil compaction during original construction makes this worse, as loosely compacted fill soil settles unevenly under the foundation's weight.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Water Pressure and Poor Drainage</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          When soil around your foundation stays saturated (from poor grading, clogged gutters, or inadequate drain tile), hydrostatic pressure builds against the basement walls. This pressure can reach several thousand pounds per square foot and is the primary cause of horizontal wall cracks and wall bowing. Properly managing water — through grading, gutters, downspout extensions, and drain tile systems — is the most important thing you can do to protect your foundation.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Freeze-Thaw Cycles</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          In Northern Illinois, we experience 50 to 80 freeze-thaw cycles per winter. Water in the soil freezes and expands, pushing against foundation walls (frost pressure). When it thaws, the soil relaxes. This repeated push-and-release cycle gradually weakens walls and widens existing cracks. Frost penetration depth in our area reaches 42 inches — which is why building codes require footings to be at least that deep. Shallow foundations are especially vulnerable.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Foundation Crack Repair Methods</h2>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Epoxy Injection</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          For non-structural cracks in poured concrete walls, epoxy injection fills the crack from front to back with a structural adhesive that bonds the concrete together and prevents water entry. Epoxy creates a seal that's actually stronger than the surrounding concrete. This is the standard repair for vertical shrinkage cracks. Cost: $300 to $600 per crack.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Polyurethane Injection</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Similar to epoxy injection, but polyurethane foam expands as it cures, making it ideal for actively leaking cracks. The expanding foam fills voids and stops water flow. Polyurethane is more flexible than epoxy, which makes it better for cracks that may experience slight seasonal movement. Cost: $400 to $800 per crack.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Carbon Fiber Straps</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          For walls showing early signs of bowing (inward deflection up to 2 inches), carbon fiber straps bonded to the wall surface with structural epoxy prevent further movement. Carbon fiber has a higher tensile strength than steel, is only a few millimeters thick (so it doesn't reduce basement space), and can be finished over to be virtually invisible. Cost: $500 to $1,000 per strap, with straps typically placed every 4 feet.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Steel Beam Bracing</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          For walls with more significant bowing (over 2 inches), steel I-beams anchored to the floor and ceiling provide structural bracing that stops and can sometimes reverse wall movement. Steel beams are the traditional solution for bowing basement walls and are extremely effective. Cost: $4,000 to $8,000 for a full wall system.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Helical Pier Underpinning</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          When foundation settlement is the issue — the foundation is actually sinking — helical piers (steel screw-like shafts) are driven through the settling soil down to stable bearing strata, then used to lift and stabilize the foundation. This is the definitive solution for settlement problems and is used when cracks indicate the foundation is actively moving downward. Cost: $1,000 to $2,000 per pier, with most homes needing 6 to 10 piers.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Foundation Crack Repair Costs</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Repair Method</th>
                <th className="pb-3 text-slate-900 font-bold">Typical Cost</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Epoxy crack injection</td><td className="py-3">$300 – $600 / crack</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Polyurethane injection</td><td className="py-3">$400 – $800 / crack</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Carbon fiber straps</td><td className="py-3">$500 – $1,000 / strap</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Steel beam bracing</td><td className="py-3">$4,000 – $8,000 / wall</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Helical pier underpinning</td><td className="py-3">$1,000 – $2,000 / pier</td></tr>
              <tr><td className="py-3">Exterior waterproofing + drainage</td><td className="py-3">$5,000 – $15,000</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">When to Call a Professional</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Call a <Link href="/foundation-repair" className="text-primary font-semibold hover:underline">foundation repair professional</Link> immediately if you notice:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Any horizontal crack in a basement wall",
            "Stair-step cracks wider than ¼ inch in block or brick foundations",
            "Cracks that are visibly wider at one end than the other",
            "Walls that are bowing, leaning, or tilting inward",
            "Cracks that are growing or widening over time (mark them with tape and check monthly)",
            "Water actively leaking through cracks during rain",
            "Doors or windows sticking or not closing properly (can indicate foundation movement)",
            "Floors that are noticeably sloping or uneven"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-red-500 rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          For small vertical hairline cracks in poured concrete that aren't leaking, monitoring is reasonable. But if you're unsure about any crack, getting a professional evaluation is always the safe choice. At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, foundation inspections and estimates are free.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Preventing Foundation Problems</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Most foundation problems are water problems. Managing moisture around your foundation is the single most effective prevention strategy:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Maintain proper grading — soil should slope away from the foundation at least 6 inches over the first 10 feet.",
            "Keep gutters clean and direct downspouts at least 6 feet away from the foundation.",
            "Ensure sump pump is working properly and has a battery backup.",
            "Don't plant trees within 10 feet of the foundation — roots seek moisture and can undermine soil.",
            "Fix plumbing leaks promptly — persistent water near the foundation saturates soil.",
            "Maintain consistent soil moisture levels — extreme wet-dry cycles cause expansive clay soils to shift."
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="font-bold text-primary mr-1">{i + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Free Foundation Assessment</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Foundation concerns shouldn't keep you up at night. At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we provide honest foundation assessments — we'll tell you if a crack is nothing to worry about, or if it needs attention. We serve homeowners throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link> and provide detailed, written estimates at no cost.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">request your free estimate online</a>. Licensed, bonded, and insured.
        </p>
      </>
    ),
  },
  "signs-brick-building-needs-tuckpointing": {
    faqItems: [
      {
        question: "How do I know if my building needs tuckpointing or a full rebuild?",
        answer: "If the mortar is deteriorating but the bricks themselves are still solid — no spalling, no cracking, no shifting — then tuckpointing repair is the right solution. However, if bricks are loose, cracked, bulging outward, or the wall is leaning, the damage has progressed beyond tuckpointing and structural masonry repair or partial rebuilding may be necessary. A professional assessment is the only reliable way to determine which approach your masonry structures require."
      },
      {
        question: "Can tuckpointing be done in winter in Illinois?",
        answer: "Standard tuckpointing requires temperatures consistently above 40°F for proper mortar curing, which limits the ideal season to April through October in Northern Illinois. However, emergency tuckpointing repair can be performed in winter using cold-weather admixtures and heated enclosures when structural safety is at risk. These winter methods cost more and should only be used when delaying repairs would cause further damage to your masonry structures."
      },
      {
        question: "How much does tuckpointing cost for a commercial building?",
        answer: "Commercial tuckpointing typically ranges from $8 to $20 per square foot depending on building height, accessibility, mortar matching complexity, and the extent of deteriorating mortar. A small commercial storefront might cost $3,000 to $8,000, while a multi-story building can run $15,000 to $50,000 or more. Scaffolding and lift equipment for taller buildings add significant cost. We provide free on-site estimates for all commercial brickwork repairs."
      },
      {
        question: "What happens if I ignore the signs and don't tuckpoint?",
        answer: "Ignoring deteriorating mortar is one of the most expensive mistakes property owners make. Water penetrates through failing joints, freezes inside the wall, and physically breaks apart bricks from the inside out. Within 3-5 years of visible mortar failure, you can expect brick spalling, interior water damage, mold growth behind walls, and eventually structural instability. A $3,000-$5,000 tuckpointing job today prevents a $20,000-$50,000 wall reconstruction later."
      },
      {
        question: "How long does professional tuckpointing last?",
        answer: "Professional tuckpointing repair performed with proper mortar selection and technique lasts 25 to 30 years in the Northern Illinois climate. The key factors are using the correct mortar type for your specific brick (lime-based for pre-1920s buildings, Portland-based for modern construction), grinding joints to proper depth before repointing, and applying the right joint profile to shed water effectively."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Brick is one of the most durable building materials available, but the mortar holding it together is not permanent. In Northern Illinois, where freeze-thaw cycles punish masonry structures 80+ times every winter, mortar joints deteriorate steadily over time. Knowing the warning signs that your brick building needs <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">professional tuckpointing</Link> can save you thousands in structural masonry repair costs down the road.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Tuckpointing is the process of removing deteriorating mortar from brick joints and replacing it with fresh, properly matched mortar. It's not cosmetic — it's a critical structural maintenance task that waterproofs your walls, prevents brick damage, and extends the life of your masonry structures by decades.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">8 Warning Signs Your Building Needs Tuckpointing</h2>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">1. Crumbling or Cracking Mortar Joints</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          The most obvious sign is mortar that's visibly crumbling, cracking, or falling out of the joints. Run your finger along the mortar lines — if material flakes off or you can scrape it out with a key, the mortar has lost its binding strength. This deteriorating mortar can no longer keep water out, and every rain event drives moisture deeper into the wall.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">2. Receding Mortar (Joints Look Sunken)</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Healthy mortar joints should be roughly flush with or slightly recessed from the brick face. If the mortar has receded more than ¼ inch behind the brick, it's eroding from weather exposure. Deeply recessed joints act as tiny shelves that catch rainwater and direct it into the wall cavity — accelerating the deterioration cycle and creating conditions that demand brickwork repairs.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">3. White Staining on Brick (Efflorescence)</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          White, chalky deposits on brick surfaces are called efflorescence. This occurs when water penetrates through failing mortar joints, dissolves mineral salts inside the masonry, and carries them to the surface where they crystallize as the water evaporates. Efflorescence is a direct indicator that water is moving through your wall — a problem that tuckpointing repair addresses at the source.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">4. Loose or Shifting Bricks</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          If you can wiggle individual bricks by hand, the mortar has completely failed around those units. Loose bricks are a safety hazard — they can fall from height and cause injury. More importantly, loose bricks indicate that the surrounding mortar is also near failure. This level of deterioration typically requires both brick repair and tuckpointing to restore the wall's structural integrity.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">5. Water Stains on Interior Walls</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Damp spots, water stains, or peeling paint on interior walls adjacent to exterior brick are strong indicators that water is penetrating through failed mortar joints. By the time you see interior damage, the moisture problem has been developing for months or years. The wall cavity may contain hidden mold, rotted framing, or corroded structural elements that compound the cost of delayed masonry repair.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">6. Brick Spalling (Faces Flaking Off)</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Spalling is when the face of a brick chips, flakes, or pops off in layers. It's caused by water entering through deteriorating mortar, freezing inside the brick, and expanding with enough force to break the brick apart from the inside. Spalled bricks cannot be repaired — they must be replaced individually as part of the brick restoration process. The underlying cause is almost always failed mortar that should have been addressed with tuckpointing repair years earlier.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">7. Gaps Between Bricks and Window/Door Frames</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Visible gaps where brickwork meets window frames, door frames, or other structural elements indicate mortar failure and potential structural movement. These gaps allow water, air, and insects into the building envelope. In severe cases, they signal that the masonry structure is settling unevenly, which may require structural masonry repair beyond standard tuckpointing.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">8. Stair-Step Cracks in Mortar Joints</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Diagonal cracks that follow the mortar joints in a stair-step pattern are a serious warning sign. While minor stair-step cracks may indicate normal settling, wide or growing cracks suggest foundation movement, structural overload, or severe mortar failure. These cracks require immediate professional evaluation to determine whether tuckpointing repair alone will solve the problem or if deeper structural masonry repair is needed.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why Timing Matters: The Cost of Waiting</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Masonry deterioration is not linear — it accelerates exponentially. A small mortar crack lets in a little water. That water freezes and makes the crack bigger. The bigger crack lets in more water. Within a few seasons, what started as a $500 tuckpointing repair becomes a $5,000 wall restoration, and eventually a $15,000+ brick wall construction rebuild.
        </p>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Stage of Deterioration</th>
                <th className="pb-3 text-slate-900 font-bold">Typical Repair Cost</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Early mortar cracking (tuckpointing repair)</td><td className="py-3">$500 – $3,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Moderate deterioration + some brick damage</td><td className="py-3">$3,000 – $8,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Severe spalling + structural concerns</td><td className="py-3">$8,000 – $15,000</td></tr>
              <tr><td className="py-3">Full wall or chimney rebuild</td><td className="py-3">$15,000 – $50,000+</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How to Inspect Your Building</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          You can perform a basic mortar assessment yourself. Here's what to check:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Walk the perimeter and visually scan all mortar joints for cracks, gaps, or receding",
            "Run a key or screwdriver along mortar lines — if material scrapes out easily, it's failing",
            "Check for efflorescence (white deposits) especially on north-facing and shaded walls",
            "Look at window sills, lintels, and chimney crowns — water pools at these points first",
            "Inspect interior walls opposite exterior brick for stains, dampness, or peeling paint",
            "Note any loose bricks — press firmly on any brick that looks suspect"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="text-slate-600 leading-relaxed mb-6">
          If you spot any of these issues, the next step is a professional evaluation. At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we provide free on-site inspections throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>. We'll assess the condition of your masonry structures, identify the root cause, and provide a detailed written estimate for the necessary brickwork repairs — no pressure, no upselling.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">request your free estimate online</a>. Licensed, bonded, and insured.
        </p>
      </>
    ),
  },
  "commercial-concrete-vs-residential-concrete": {
    faqItems: [
      {
        question: "What PSI concrete is used for commercial vs residential projects?",
        answer: "Residential projects like driveways, patios, and sidewalks in Northern Illinois should use 4,000 PSI air-entrained concrete — the minimum spec for freeze-thaw durability, and the standard we pour on every residential job. Commercial projects require 4,000 to 6,000+ PSI concrete to handle heavy truck traffic, equipment loads, and constant wear. Industrial applications like loading docks and warehouse floors may require 5,000 to 8,000 PSI high-performance mixes."
      },
      {
        question: "Is commercial concrete more expensive than residential?",
        answer: "Yes. Commercial concrete projects cost more per square foot due to higher-strength mixes, heavier reinforcement (rebar vs fiber alone), thicker slabs, ADA compliance requirements, and more complex logistics. Residential concrete typically runs $6 to $15 per square foot, while commercial concrete ranges from $8 to $25+ per square foot depending on specifications and project scope."
      },
      {
        question: "Can a residential concrete contractor handle commercial work?",
        answer: "Not necessarily. Commercial concrete requires different equipment, engineering knowledge, ADA compliance expertise, and often specific contractor licensing and insurance coverage. A contractor experienced in residential driveways may lack the capability for large-scale commercial pours that require precise grade control, heavy equipment coordination, and compliance with commercial building codes. Always verify that your contractor has commercial project experience and appropriate insurance limits."
      },
      {
        question: "How thick should commercial concrete be compared to residential?",
        answer: "Residential driveways are typically 4 inches thick, while residential sidewalks and patios are 4 inches. Commercial parking lots require 5 to 6 inches minimum, truck lanes and loading areas need 6 to 8 inches, and industrial warehouse floors can be 6 to 12 inches thick depending on load requirements. The additional thickness accounts for heavier vehicle loads and more intensive use cycles."
      },
      {
        question: "Does commercial concrete need different reinforcement?",
        answer: "Yes. Quality residential work uses #4 Grade 60 rebar set on chairs in the lower third of the slab — wire mesh, still common on cut-rate bids, gets pulled up during the pour and rarely ends up where it can arrest a crack. Commercial concrete steps up to heavier grids — typically #4 rebar on 18-inch centers for parking lots, and #5 rebar on 12-inch centers for heavy-load areas. Some commercial applications also incorporate dowel bars at joints and post-tension cables for large, monolithic slabs."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Whether you're planning a new driveway or a commercial parking lot, understanding the differences between commercial and residential concrete is essential for getting the right result at the right price. These aren't just different scales of the same thing — they involve different materials, engineering, reinforcement, and construction methods.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we handle both residential and <Link href="/commercial-concrete" className="text-primary font-semibold hover:underline">commercial concrete</Link> projects across Northern Illinois. Here's what property owners and developers need to know about how these two categories differ — and why it matters for your project.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Concrete Strength (PSI Requirements)</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          The most fundamental difference is compressive strength, measured in PSI (pounds per square inch). The concrete mix design determines how much weight and stress the slab can handle over its lifetime.
        </p>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Application</th>
                <th className="pb-3 text-slate-900 font-bold">Typical PSI</th>
                <th className="pb-3 text-slate-900 font-bold hidden md:table-cell">Air Entrained</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Residential sidewalks & patios</td><td className="py-3">4,000 PSI</td><td className="py-3 hidden md:table-cell">Yes (6%)</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Residential driveways</td><td className="py-3">4,000 PSI</td><td className="py-3 hidden md:table-cell">Yes (6%)</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Commercial sidewalks & parking</td><td className="py-3">4,000–4,500 PSI</td><td className="py-3 hidden md:table-cell">Yes (5-6%)</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Commercial truck lanes</td><td className="py-3">5,000–6,000 PSI</td><td className="py-3 hidden md:table-cell">Yes (5%)</td></tr>
              <tr><td className="py-3">Industrial floors & loading docks</td><td className="py-3">5,000–8,000 PSI</td><td className="py-3 hidden md:table-cell">Varies</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">
          In Northern Illinois, all exterior concrete should be air-entrained (tiny air bubbles mixed into the concrete) to resist freeze-thaw damage. This is non-negotiable for both residential and commercial applications in the McHenry and Lake County area.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Slab Thickness</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Thickness directly impacts load-bearing capacity and long-term durability. Under-specified thickness is one of the most common causes of premature concrete failure.
        </p>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Project Type</th>
                <th className="pb-3 text-slate-900 font-bold">Residential</th>
                <th className="pb-3 text-slate-900 font-bold">Commercial</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Sidewalks</td><td className="py-3">4 inches</td><td className="py-3">5–6 inches</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Driveways / Parking</td><td className="py-3">4 inches</td><td className="py-3">5–6 inches</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Garage / Interior Floors</td><td className="py-3">4 inches</td><td className="py-3">6–8 inches</td></tr>
              <tr><td className="py-3">Heavy Equipment Areas</td><td className="py-3">N/A</td><td className="py-3">6–12 inches</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Reinforcement Methods</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Reinforcement is where residential and commercial concrete diverge most significantly. The right reinforcement prevents cracking and distributes loads evenly across the slab.
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Residential: #4 Grade 60 rebar on chairs in the lower third of the slab is our standard for driveways, patios, and garage slabs. Welded wire mesh — still common on low bids — gets stepped on during the pour and rarely stays where it can work.",
            "Commercial parking: #4 rebar on 18-inch centers in both directions, placed on chairs to maintain proper positioning in the slab center.",
            "Heavy commercial: #5 rebar on 12-inch centers, dowel bars at construction and control joints, and sometimes post-tension cables for large monolithic pours.",
            "Industrial: Engineered reinforcement designs specific to the expected loads — often including steel fiber reinforcement in addition to conventional rebar."
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Sub-Base Preparation</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          A proper sub-base is the foundation of any concrete project. For residential work, we typically excavate 4-6 inches and install compacted CA-6 crushed stone. Commercial projects require deeper excavation (6-12 inches), more aggressive compaction with vibratory rollers, and sometimes geotextile fabric to stabilize poor soil. In areas with expansive clay soils — common throughout McHenry County — commercial sub-base engineering is especially critical to prevent slab heaving and settlement.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Finishing and Surface Options</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Residential projects offer the widest range of decorative options — <Link href="/stamped-concrete" className="text-primary font-semibold hover:underline">stamped concrete</Link>, exposed aggregate, colored concrete, and smooth trowel finishes. Homeowners choose based on aesthetics and personal preference.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Commercial projects prioritize function over form. Broom finishes are standard for slip resistance on sidewalks and parking areas. ADA compliance requires specific surface textures and detectable warning surfaces at curb ramps. Loading areas use heavy broom or even rougher textures for equipment traction. Decorative options are available for commercial storefronts, but durability and code compliance always come first.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Code Compliance and Permits</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Residential concrete work in most McHenry and Lake County municipalities requires permits for driveways and sidewalks adjacent to public right-of-way. Commercial projects face significantly more regulatory requirements — ADA accessibility standards, stormwater management plans, fire lane specifications, parking lot striping minimums, and often engineered drawings stamped by a licensed PE. Your concrete contractor should handle or coordinate all permitting requirements.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Cost Comparison</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Factor</th>
                <th className="pb-3 text-slate-900 font-bold">Residential</th>
                <th className="pb-3 text-slate-900 font-bold">Commercial</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Cost per sq ft</td><td className="py-3">$6 – $15</td><td className="py-3">$8 – $25+</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Sub-base depth</td><td className="py-3">4–6 inches</td><td className="py-3">6–12 inches</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Concrete PSI</td><td className="py-3">4,000 (air-entrained)</td><td className="py-3">4,500–6,000+</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Permits</td><td className="py-3">Simple</td><td className="py-3">Complex</td></tr>
              <tr><td className="py-3">Project timeline</td><td className="py-3">1–3 days</td><td className="py-3">1–4 weeks</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Choosing the Right Contractor</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Not every concrete contractor can handle both residential and commercial work. Commercial projects require specialized equipment (concrete pumps, laser screeds, large-volume finishing crews), engineering knowledge, higher insurance limits, and experience with ADA and municipal codes. At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we handle both — from residential <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">driveways and patios</Link> to full-scale <Link href="/commercial-concrete" className="text-primary font-semibold hover:underline">commercial concrete</Link> projects across <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">request your free estimate online</a>. Licensed, bonded, and insured.
        </p>
      </>
    ),
  },
  "cost-of-commercial-concrete-parking-lots": {
    faqItems: [
      {
        question: "How much does a commercial concrete parking lot cost per square foot?",
        answer: "Commercial concrete parking lots typically cost $8 to $25+ per square foot in Northern Illinois, depending on slab thickness, reinforcement, drainage requirements, site preparation complexity, and ADA compliance features. A standard 5-inch slab with rebar reinforcement and basic striping falls in the $10-$15 per square foot range. Projects requiring heavy-duty truck access, extensive drainage, or decorative finishes run higher."
      },
      {
        question: "Is concrete or asphalt cheaper for a commercial parking lot?",
        answer: "Asphalt has a lower upfront cost ($4-$8 per square foot vs $8-$25 for concrete), but concrete has significantly lower lifetime costs. Asphalt requires seal coating every 2-3 years ($0.15-$0.25/sq ft each time) and full replacement every 15-20 years. Quality concrete lasts 30-40+ years with minimal maintenance. Over a 30-year period, concrete typically costs 20-35% less than asphalt when you factor in maintenance and replacement cycles."
      },
      {
        question: "How thick should a commercial parking lot be?",
        answer: "Standard commercial parking lots for passenger vehicles should be 5 to 6 inches thick with a properly compacted sub-base. Areas with regular truck traffic (delivery zones, fire lanes, dumpster pads) need 6 to 8 inches. Loading docks and heavy equipment areas may require 8 to 12 inches. Under-specifying thickness is one of the most common causes of premature parking lot failure and is always more expensive to fix than getting right the first time."
      },
      {
        question: "What ADA requirements apply to concrete parking lots?",
        answer: "ADA compliance includes accessible parking spaces (one per 25 standard spaces, minimum), van-accessible spaces with 8-foot access aisles, maximum 2% slope in accessible spaces, detectable warning surfaces at curb ramps, accessible routes from parking to building entrances, and proper signage. Non-compliance can result in Department of Justice complaints, lawsuits, and fines. We design every commercial parking lot to meet or exceed current ADA standards."
      },
      {
        question: "How long does it take to pour a commercial parking lot?",
        answer: "Timeline depends on lot size and complexity. A small 20-space lot typically takes 2-3 weeks from start to finish (including excavation, sub-base, forming, pouring, curing, and striping). A 100+ space lot may take 4-8 weeks. Concrete requires 7-28 days of curing time before it can handle full traffic loads, so phased pours are common for businesses that need to maintain partial lot access during construction."
      },
      {
        question: "Do I need a permit for a commercial parking lot?",
        answer: "Yes. Commercial parking lot construction requires permits in virtually all McHenry and Lake County municipalities. You'll typically need a building permit, a stormwater management plan (demonstrating how runoff will be handled), engineering drawings, and potentially zoning approval if you're expanding the lot footprint. Some municipalities also require a grading permit. We handle the permitting process for our commercial clients as part of the project."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          If you're a business owner or property developer planning a new parking lot or replacing a failing one, understanding the true cost of a <Link href="/commercial-concrete" className="text-primary font-semibold hover:underline">commercial concrete parking lot</Link> is critical for budgeting and making informed decisions. This guide breaks down every cost factor based on real-world pricing in Northern Illinois.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete parking lots cost more upfront than asphalt, but they last significantly longer — 30 to 40+ years compared to asphalt's 15 to 20 years — and require far less maintenance. For many commercial property owners, concrete is the better long-term investment.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Average Cost Breakdown</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Here's what commercial property owners in McHenry and Lake County can expect to pay in 2026:
        </p>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Lot Size</th>
                <th className="pb-3 text-slate-900 font-bold">Approx. Sq Ft</th>
                <th className="pb-3 text-slate-900 font-bold">Cost Range</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Small (10–20 spaces)</td><td className="py-3">3,000–6,000</td><td className="py-3">$30,000 – $90,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Medium (20–50 spaces)</td><td className="py-3">6,000–15,000</td><td className="py-3">$60,000 – $225,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Large (50–100 spaces)</td><td className="py-3">15,000–30,000</td><td className="py-3">$150,000 – $450,000</td></tr>
              <tr><td className="py-3">Extra Large (100+ spaces)</td><td className="py-3">30,000+</td><td className="py-3">$300,000+</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">
          These ranges include excavation, sub-base preparation, concrete pouring, finishing, control joints, basic drainage, and standard line striping. ADA features, decorative elements, and complex drainage systems add to these base costs.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Cost Factors Explained</h2>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">1. Site Preparation and Excavation</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Before any concrete is poured, the existing surface must be removed and the ground properly prepared. This includes demolition of existing pavement ($1.50–$3.00/sq ft), excavation to proper depth, soil compaction, and installation of compacted CA-6 crushed stone sub-base (6–12 inches deep). Poor soil conditions — common in the clay-heavy soils of McHenry County — may require deeper excavation, soil remediation, or geotextile fabric underlayment, adding $1–$3 per square foot.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">2. Concrete Thickness and Mix Design</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Standard commercial parking areas use 5-inch slabs with 4,500 PSI air-entrained concrete. Areas handling truck traffic require 6–8 inches at 5,000+ PSI. The difference between a 5-inch and 6-inch slab is approximately $1.50–$2.50 per square foot — but that extra inch can double the load-bearing capacity and add years of service life. Every exterior pour in our region should use air-entrained concrete to resist the freeze-thaw cycles that destroy non-air-entrained slabs.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">3. Steel Reinforcement</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Commercial parking lots require steel rebar reinforcement — not just fiber or wire mesh. Standard parking areas use #4 rebar on 18-inch centers in both directions, placed on chairs to keep the steel centered in the slab. Heavy-duty areas upgrade to #5 rebar on 12-inch centers. Dowel bars at construction joints maintain load transfer across joint lines. Reinforcement adds $1.50–$3.50 per square foot depending on the specification.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">4. Drainage Systems</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          Proper drainage is critical and often the most overlooked cost factor. Every parking lot must manage stormwater runoff per local ordinances. Options range from simple slope-to-drain designs ($1–$2/sq ft) to catch basins with underground piping ($3–$6/sq ft) to retention/detention systems for larger lots ($5–$10/sq ft). McHenry and Lake County municipalities have specific stormwater management requirements that must be met before permits are issued.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">5. ADA Compliance Features</h3>
        <p className="text-slate-600 leading-relaxed mb-4">
          ADA requirements are not optional for commercial properties. Required features include accessible parking spaces, van-accessible spaces, curb ramps with detectable warning surfaces, accessible routes to building entrances, and proper signage. Budget $2,000–$5,000 per accessible space for the full installation including curb ramps, signage, and striping. Non-compliance exposes property owners to lawsuits and Department of Justice enforcement actions.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">6. Striping and Signage</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Line striping typically costs $0.25–$0.50 per linear foot for standard parking lines, plus $75–$200 per accessible space for the required blue paint, access aisles, and wheelchair symbols. Directional arrows, fire lane markings, "No Parking" zones, and speed bumps are additional items that add $500–$2,000 depending on lot complexity.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Concrete vs Asphalt: Long-Term Cost Analysis</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Many property owners default to asphalt because the upfront price is lower. But here's how the numbers play out over 30 years for a 10,000 square foot parking lot:
        </p>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Cost Category</th>
                <th className="pb-3 text-slate-900 font-bold">Asphalt</th>
                <th className="pb-3 text-slate-900 font-bold">Concrete</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Initial installation</td><td className="py-3">$50,000</td><td className="py-3">$120,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Seal coating (every 2-3 yrs)</td><td className="py-3">$22,500</td><td className="py-3">$0</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Crack repair & patching</td><td className="py-3">$15,000</td><td className="py-3">$3,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Full replacement (year 18)</td><td className="py-3">$55,000</td><td className="py-3">$0</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3 font-bold text-slate-900">30-Year Total</td><td className="py-3 font-bold text-slate-900">$142,500</td><td className="py-3 font-bold text-slate-900">$123,000</td></tr>
              <tr><td className="py-3 font-bold text-primary">Savings</td><td className="py-3">—</td><td className="py-3 font-bold text-primary">$19,500 less</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete wins on lifetime value in nearly every scenario. The larger the lot and the longer the ownership horizon, the more compelling the concrete advantage becomes.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How to Reduce Parking Lot Costs</h2>
        <ul className="space-y-3 mb-6">
          {[
            "Phase the project — pour in sections to spread costs across budget cycles",
            "Schedule during off-peak months (early summer or late fall) for better contractor availability and pricing",
            "Combine with other concrete work (sidewalks, loading docks) for volume discounts on material and mobilization",
            "Design with long-term maintenance in mind — proper joint spacing and drainage reduce future repair costs",
            "Get multiple bids, but compare specifications carefully — the cheapest bid often cuts corners on thickness or reinforcement"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get Your Free Commercial Estimate</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we provide detailed commercial parking lot estimates that break down every cost — no surprises, no hidden fees. We serve commercial properties throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County, IL</Link>, and our team handles everything from site engineering and permitting to pouring, finishing, and striping.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">request your free estimate online</a>. Licensed, bonded, and insured.
        </p>
      </>
    ),
  },
  "tuckpointing-crystal-lake-il": {
    faqItems: [
      {
        question: "How much does tuckpointing cost in Crystal Lake, IL?",
        answer: "Tuckpointing in Crystal Lake typically costs $8 to $15 per square foot. A typical Crystal Lake home chimney costs $800-$2,500, while a full wall section runs $2,000-$6,000 depending on size and accessibility. Prices are consistent with the broader McHenry County market."
      },
      {
        question: "How often do Crystal Lake homes need tuckpointing?",
        answer: "Most Crystal Lake homes with brick exteriors need tuckpointing attention every 25-30 years. However, the north and west-facing walls take more punishment from prevailing weather and may need repair sooner. Homes near Crystal Lake itself may experience higher moisture exposure that accelerates mortar deterioration."
      },
      {
        question: "Do I need a permit for tuckpointing in Crystal Lake?",
        answer: "Standard tuckpointing repair in Crystal Lake typically does not require a permit since it's considered maintenance rather than structural modification. However, if the work involves lintel replacement, wall reconstruction, or scaffold installation on public right-of-way, permits may be required. We handle permitting when needed."
      },
      {
        question: "What is the best time of year for tuckpointing in Crystal Lake?",
        answer: "The ideal window is late April through October in Crystal Lake, when temperatures consistently stay above 40°F for proper mortar curing. Spring and early summer are the most popular times, so booking in advance helps secure your preferred schedule."
      },
      {
        question: "How do I find a reliable tuckpointing contractor in Crystal Lake?",
        answer: "Look for a contractor with specific tuckpointing experience (not just general handyman services), proper licensing and insurance, and references from local Crystal Lake and McHenry County projects. RCC Masonry & Concrete is based in nearby Lakemoor and has served Crystal Lake homeowners for over 15 years."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Crystal Lake is one of the most beautiful communities in McHenry County — and also one where brick homes face serious weather challenges. With its proximity to Crystal Lake itself creating higher local humidity, combined with Northern Illinois's brutal <strong>80+ freeze-thaw cycles per year</strong>, brick homes in Crystal Lake need attentive masonry maintenance to stay structurally sound and looking their best.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          If you own a brick home in Crystal Lake and have noticed crumbling mortar, cracked brick, or white deposits on your walls, this guide will help you understand what's happening, what it costs to fix, and how to find a qualified <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing contractor</Link> you can trust.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why Crystal Lake Homes Are Vulnerable</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Crystal Lake's geography creates a microclimate that's particularly tough on brick and mortar. The lake effect increases local humidity, which means brick walls absorb more moisture. When temperatures drop below freezing — which happens over 100 nights per year in McHenry County — that moisture expands and damages mortar joints from the inside out.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The most common masonry issues we see on Crystal Lake homes include:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Deteriorated mortar joints, especially on north and west-facing walls",
            "Spalling brick (surface flaking) from freeze-thaw moisture damage",
            "Efflorescence (white salt deposits) indicating moisture movement through walls",
            "Step cracking above windows from failed steel lintels",
            "Chimney deterioration from exposure at the roofline",
            "Foundation-level mortar erosion from splash-back and road salt"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Crystal Lake Tuckpointing Costs</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Here's what Crystal Lake homeowners can expect to pay for common tuckpointing projects in 2026:
        </p>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Project</th>
                <th className="pb-3 text-slate-900 font-bold">Cost Range</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Chimney tuckpointing</td><td className="py-3">$800 – $2,500</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Single wall section (200 sq ft)</td><td className="py-3">$1,600 – $3,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Full home tuckpointing</td><td className="py-3">$5,000 – $15,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Lintel replacement (per opening)</td><td className="py-3">$800 – $2,500</td></tr>
              <tr><td className="py-3">Brick replacement (per sq ft)</td><td className="py-3">$15 – $30</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Crystal Lake Neighborhoods We Serve</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry & Concrete provides <Link href="/tuckpointing-contractor" className="text-primary font-semibold hover:underline">tuckpointing services</Link> throughout Crystal Lake and surrounding communities. We regularly work in the downtown Crystal Lake historic district (where older brick buildings need lime-based mortar matching), the Coventry subdivision, Lake in the Hills border areas, Crystal Lake's lakefront neighborhoods, and all residential areas throughout the city.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How to Inspect Your Crystal Lake Home's Brickwork</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          You can do a basic visual inspection yourself. Walk around your home and look for:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Mortar joints that are recessed, crumbling, or missing — push gently with a screwdriver; if mortar crumbles easily, it needs repair",
            "Cracked or flaking brick faces — a sign that water has gotten behind the surface and frozen",
            "White powdery deposits (efflorescence) — indicates moisture is moving through the masonry",
            "Diagonal cracks above windows or doors — often indicates a failing lintel that needs replacement",
            "Leaning or bowing sections of wall — a more serious structural issue requiring prompt professional assessment"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why Choose a Local McHenry County Contractor</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Crystal Lake homeowners are best served by a contractor based in McHenry County who understands the local climate, soil conditions, and building styles. A contractor from Chicago or the western suburbs may not appreciate how Crystal Lake's lake-effect humidity and McHenry County's heavy clay soils affect masonry differently than other areas. Local contractors are also more invested in their reputation — you're a neighbor, not just a job number.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> is based in Lakemoor — just minutes from Crystal Lake. We've been serving Crystal Lake homeowners and businesses for over 15 years with expert <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing</Link>, <Link href="/chimney-repair" className="text-primary font-semibold hover:underline">chimney repair</Link>, <Link href="/brick-building-repair" className="text-primary font-semibold hover:underline">brick repair</Link>, and <Link href="/foundation-repair" className="text-primary font-semibold hover:underline">foundation repair</Link>.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Free Tuckpointing Estimate in Crystal Lake</h2>
        <p className="text-slate-600 leading-relaxed">
          Don't wait for minor mortar damage to become a major brick repair. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for a free on-site assessment of your Crystal Lake home's brickwork. We'll inspect every wall, identify all areas of concern, and provide a detailed estimate with transparent pricing — no surprises, no pressure. Visit our <Link href="/service-area/crystal-lake" className="text-primary font-semibold hover:underline">Crystal Lake service area page</Link> for more information.
        </p>
      </>
    ),
  },
  "concrete-driveway-mchenry-il": {
    faqItems: [
      {
        question: "How much does a concrete driveway cost in McHenry, IL?",
        answer: "A concrete driveway in McHenry typically costs $8-$14 per square foot for standard broom finish and $12-$20 for stamped or decorative concrete. A typical two-car driveway (600-800 sq ft) runs $5,000-$11,000 for standard and $7,200-$16,000 for stamped. Prices include excavation, gravel base, forming, pouring, and finishing."
      },
      {
        question: "What type of concrete is best for McHenry, IL driveways?",
        answer: "The ideal concrete for McHenry County driveways is 4,000+ PSI air-entrained (6% air content) with #4 Grade 60 rebar set on chairs in the lower third of the slab. Air entrainment is critical — it creates microscopic air bubbles that give freezing water room to expand, preventing surface scaling and spalling that destroys non-air-entrained concrete in our climate."
      },
      {
        question: "How long does a concrete driveway last in McHenry?",
        answer: "A properly installed concrete driveway in McHenry lasts 25-30 years. Key factors include using air-entrained concrete, proper base preparation with compacted gravel, adequate thickness (minimum 4 inches), control joint placement, and sealing every 2-3 years. Avoiding deicing salt in the first year is also critical."
      },
      {
        question: "Do I need a permit for a driveway in McHenry, IL?",
        answer: "The City of McHenry requires a driveway permit for new installation or replacement. The permit process includes submitting a site plan, paying a permit fee, and passing an inspection. Driveway approaches (the section between the street and sidewalk) must meet city specifications. We handle all permitting as part of the project."
      },
      {
        question: "When is the best time to pour a driveway in McHenry?",
        answer: "The best time is May through October when temperatures consistently stay above 50°F during the day and above 40°F at night for proper curing. We can extend the season into April and November with cold-weather precautions, but mid-summer pours often yield the best results due to optimal curing temperatures."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          If you're a homeowner in McHenry, IL considering a new concrete driveway, you're making one of the smartest investments in your property. A well-built concrete driveway adds curb appeal, increases home value, and provides decades of reliable service — if it's done right. This guide covers everything you need to know about <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">concrete driveways</Link> specific to the McHenry area.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          McHenry's location in the Fox River Valley means homeowners deal with heavy clay soils, significant frost heave, and some of the worst freeze-thaw cycles in Illinois. Generic concrete solutions from contractors unfamiliar with these conditions lead to premature failure. You need a driveway built specifically for McHenry County conditions.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Concrete Driveway Costs in McHenry</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Driveway Type</th>
                <th className="pb-3 text-slate-900 font-bold">Per Sq Ft</th>
                <th className="pb-3 text-slate-900 font-bold">Typical 2-Car (700 sq ft)</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Standard broom finish</td><td className="py-3">$8 – $14</td><td className="py-3">$5,600 – $9,800</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Stamped concrete</td><td className="py-3">$12 – $20</td><td className="py-3">$8,400 – $14,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Exposed aggregate</td><td className="py-3">$10 – $18</td><td className="py-3">$7,000 – $12,600</td></tr>
              <tr><td className="py-3">Colored/stained concrete</td><td className="py-3">$10 – $16</td><td className="py-3">$7,000 – $11,200</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">
          These prices include removal of the old driveway (if applicable), excavation, compacted gravel base, forming, concrete pouring and finishing, and control joint cutting. Site-specific factors like steep grades, poor soil conditions, or extended length can affect the final price.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why McHenry Driveways Need Special Attention</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          McHenry sits in one of the most challenging environments for concrete in the Midwest. Here's what makes it different:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Heavy clay soils throughout the Fox River Valley that expand and contract with moisture, causing subgrade movement",
            "42-inch frost depth — deeper than many areas, requiring proper base preparation to prevent heaving",
            "80+ freeze-thaw cycles per year that punish concrete without proper air entrainment",
            "Heavy road salt use that attacks concrete surfaces — especially in the first year",
            "Significant snowfall totals that mean plowing and snow load stress on driveway surfaces"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What Makes a McHenry Driveway Last</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          At RCC, every driveway we pour in McHenry includes these non-negotiable specifications:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "4,000+ PSI air-entrained concrete with 6% air content for freeze-thaw resistance",
            "Minimum 4-inch thickness (5-6 inches for RV/truck parking areas)",
            "4-6 inches of compacted CA-6 gravel base for drainage and frost protection",
            "#4 Grade 60 rebar on chairs in the lower third of the slab — not wire mesh, which shifts during the pour and can't hold cracks tight",
            "Control joints every 8-10 feet to prevent random cracking",
            "Proper 1/4-inch per foot slope for water drainage away from the garage"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Stamped Concrete: A Popular McHenry Upgrade</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          <Link href="/stamped-concrete" className="text-primary font-semibold hover:underline">Stamped concrete</Link> is increasingly popular among McHenry homeowners who want the look of brick, stone, or slate without the maintenance hassles and trip hazards of pavers. Popular patterns in the McHenry area include ashlar slate, herringbone brick, and cobblestone. We recommend stamped concrete with integral color (mixed into the concrete) rather than surface-applied color for the best durability in our freeze-thaw climate.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">McHenry Neighborhoods We Serve</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          We pour concrete driveways throughout McHenry and surrounding communities including downtown McHenry, Johnsburg, Lakemoor, McCullom Lake, Fox River Grove, and the lakefront neighborhoods along the Fox Chain of Lakes. Whether you're in a newer subdivision or an established neighborhood with mature trees (root issues!) and older infrastructure, we adapt our approach to your specific site conditions.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">First-Year Care for Your McHenry Driveway</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The first winter is critical for new concrete in McHenry. Do NOT apply rock salt or deicing chemicals during the first winter season. Use sand for traction instead. After 30 days, apply a penetrating concrete sealer. Avoid parking heavy equipment or dumpsters on new concrete for at least 28 days. Following these guidelines prevents the premature scaling we see on too many driveways where these steps were skipped.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get Your Free Estimate in McHenry</h2>
        <p className="text-slate-600 leading-relaxed">
          <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> is based right here in McHenry County. We've poured hundreds of driveways in McHenry and know exactly what it takes to build a driveway that lasts in our climate. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for a free on-site estimate, or visit our <Link href="/service-area/mchenry" className="text-primary font-semibold hover:underline">McHenry service area page</Link> for more information.
        </p>
      </>
    ),
  },
  "masonry-repair-woodstock-il": {
    faqItems: [
      {
        question: "How much does masonry repair cost in Woodstock, IL?",
        answer: "Masonry repair in Woodstock costs $8-$15 per square foot for tuckpointing, $800-$2,500 for chimney repair, and $800-$2,500 per opening for lintel replacement. Historic buildings in the downtown Woodstock square area may cost 10-20% more due to specialized lime mortar requirements and color matching."
      },
      {
        question: "Do Woodstock historic buildings require special masonry techniques?",
        answer: "Yes. Buildings in the Woodstock Historic District and on the square require historically appropriate mortar — typically a lime-based mix (Type O or K) rather than modern Portland cement mortar. Using the wrong mortar on historic brick causes irreversible damage. The Woodstock Historic Preservation Commission may also require review of exterior masonry work on designated properties."
      },
      {
        question: "What masonry problems are most common in Woodstock?",
        answer: "The most common issues we see in Woodstock are deteriorated mortar joints from freeze-thaw cycles, spalling brick on north-facing walls, chimney deterioration, failed lintels above windows on homes built in the 1950s-1980s, and foundation mortar erosion. Historic downtown buildings also commonly need brick replacement and facade restoration."
      },
      {
        question: "How do I find a masonry contractor in Woodstock, IL?",
        answer: "Look for a contractor with specific masonry experience (not a general handyman), knowledge of historic masonry techniques if you own an older property, proper insurance and licensing, and local references. RCC Masonry & Concrete serves Woodstock regularly from our base in nearby Lakemoor."
      },
      {
        question: "Can masonry repair increase my Woodstock home's value?",
        answer: "Absolutely. Well-maintained brickwork is one of the first things buyers and inspectors notice. Deteriorated mortar is a red flag that leads to lower offers and inspection contingencies. Tuckpointing typically returns 70-90% of its cost at resale and prevents far more expensive structural damage."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Woodstock, Illinois is known for its beautiful historic architecture — from the iconic Woodstock Square to tree-lined streets with brick homes spanning more than a century of construction. Whether you own a historic property in the downtown district or a newer brick home in the surrounding neighborhoods, maintaining your masonry is essential to protecting both your property value and your building's structural integrity.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          This guide covers everything Woodstock homeowners and property owners need to know about <Link href="/masonry-services" className="text-primary font-semibold hover:underline">masonry repair</Link>, from understanding common problems to navigating historic preservation requirements.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Woodstock's Unique Masonry Challenges</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Woodstock sits at one of the higher elevations in McHenry County, which means slightly more wind exposure and colder temperatures than valley communities. Combined with the standard Northern Illinois assault of 80+ freeze-thaw cycles, heavy road salt use, and expansive clay soils, Woodstock buildings take a beating. The historic downtown buildings face additional challenges — many were built with softer brick and lime mortar that require specialized repair techniques modern contractors often get wrong.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Common Masonry Issues in Woodstock Homes</h2>
        <ul className="space-y-3 mb-6">
          {[
            "Deteriorated mortar joints — the most common issue on homes 25+ years old. Mortar crumbles and recesses, allowing water behind the brick",
            "Chimney deterioration — exposed at the roofline to wind, rain, and freeze-thaw from all sides. Most Woodstock chimneys need attention every 15-20 years",
            "Failed steel lintels — homes built in the 1950s-1980s commonly have corroding lintels above windows. The rusting steel expands and cracks the brick above",
            "Spalling brick faces — freeze-thaw damage causes the outer face of brick to flake off, exposing the softer interior to accelerated damage",
            "Foundation mortar erosion — ground-level mortar takes punishment from splash-back, lawn sprinklers, and road salt runoff",
            "Historic mortar incompatibility — previous repairs using Portland cement mortar on old lime-mortar buildings cause the brick itself to crack and spall"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Masonry Repair Costs in Woodstock</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Service</th>
                <th className="pb-3 text-slate-900 font-bold">Cost Range</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Tuckpointing (per sq ft)</td><td className="py-3">$8 – $15</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Chimney tuckpointing</td><td className="py-3">$800 – $2,500</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Lintel replacement (per opening)</td><td className="py-3">$800 – $2,500</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Brick replacement (per sq ft)</td><td className="py-3">$15 – $30</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Chimney rebuild (above roofline)</td><td className="py-3">$3,000 – $8,000</td></tr>
              <tr><td className="py-3">Historic lime mortar tuckpointing</td><td className="py-3">$12 – $20/sq ft</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Historic Woodstock Buildings: Special Considerations</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          If your building is in or near the Woodstock Historic District — especially the buildings around the famous Woodstock Square — masonry repairs require extra care. Historic brick is typically softer than modern brick, and the original mortar was lime-based. Modern Portland cement mortar is much harder than the brick itself, which causes the brick to crack and spall rather than allowing natural flex. A qualified masonry contractor must use historically appropriate lime mortar (Type O or Type K) and match the original joint profile and color.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The Woodstock Historic Preservation Commission may review exterior masonry work on designated historic properties. RCC has experience working within these guidelines and can coordinate the review process for property owners.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Woodstock Neighborhoods We Serve</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          RCC Masonry & Concrete provides <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing</Link>, <Link href="/brick-building-repair" className="text-primary font-semibold hover:underline">brick repair</Link>, <Link href="/chimney-repair" className="text-primary font-semibold hover:underline">chimney repair</Link>, and <Link href="/foundation-repair" className="text-primary font-semibold hover:underline">foundation repair</Link> throughout Woodstock and surrounding communities including Bull Valley, Greenwood, Ridgefield, and the lakefront communities. We're familiar with the building styles, soil conditions, and weather patterns specific to this part of McHenry County.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Free Masonry Assessment in Woodstock</h2>
        <p className="text-slate-600 leading-relaxed">
          Whether you own a historic building on the square or a ranch home in a Woodstock subdivision, RCC provides free on-site masonry assessments with honest recommendations. We'll inspect every wall, identify all issues, and provide a detailed estimate. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or visit our <Link href="/service-area/woodstock" className="text-primary font-semibold hover:underline">Woodstock service area page</Link>.
        </p>
      </>
    ),
  },
  "foundation-repair-grayslake-il": {
    faqItems: [
      {
        question: "How much does foundation repair cost in Grayslake, IL?",
        answer: "Foundation repair in Grayslake ranges from $300-$800 per crack for injection repair, $3,000-$8,000 per wall for carbon fiber reinforcement, $4,000-$12,000 for drain tile systems, and $5,000-$15,000+ for partial wall rebuilds. Costs depend on the type and severity of damage. We provide free assessments with no-obligation estimates."
      },
      {
        question: "What causes foundation problems in Grayslake?",
        answer: "Grayslake's heavy clay soils expand when wet and shrink when dry, creating constant pressure on foundation walls. Combined with a 42-inch frost depth, poor drainage, mature tree roots, and 80+ freeze-thaw cycles per year, foundations in Lake County are under significant stress. Homes built on improperly compacted fill or with inadequate drainage are especially vulnerable."
      },
      {
        question: "Are foundation cracks common in Grayslake homes?",
        answer: "Yes — some type of foundation cracking is present in the majority of Grayslake homes. Hairline vertical cracks in poured concrete are usually normal shrinkage cracks and not structural concerns (though they should be sealed to prevent water entry). Horizontal cracks in block walls, stair-step cracks, and wide vertical cracks indicate more serious issues that need professional evaluation."
      },
      {
        question: "How do I know if my Grayslake home needs foundation repair?",
        answer: "Warning signs include cracks in foundation walls (especially horizontal or stair-step patterns), water seeping into the basement, doors and windows that stick, gaps between walls and floors, uneven floors, and bowing or leaning walls. If you notice any of these, call for a professional assessment before the problem worsens."
      },
      {
        question: "Do I need a permit for foundation repair in Grayslake?",
        answer: "Minor repairs like crack injection and tuckpointing typically don't require permits. Structural repairs like wall replacement, underpinning, or major waterproofing systems may require building permits from the Village of Grayslake. We handle all necessary permitting as part of the project."
      }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          If you're a homeowner in Grayslake, IL dealing with basement water, foundation cracks, or sticking doors, you're not alone. Lake County's heavy clay soils and extreme weather create some of the most challenging conditions for residential foundations in the Midwest. This guide covers the common <Link href="/foundation-repair" className="text-primary font-semibold hover:underline">foundation issues</Link> we see in Grayslake, what they cost to fix, and how to protect your home long-term.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          The good news: most foundation problems caught early are far less expensive to fix than homeowners fear. The bad news: ignoring them always makes them worse and more costly.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why Grayslake Foundations Are Vulnerable</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Grayslake sits on some of the heaviest clay soils in Lake County. These soils have a high "plasticity index" — meaning they expand significantly when they absorb water and shrink when they dry out. This seasonal swelling and shrinking exerts enormous lateral pressure on foundation walls, especially during spring when snowmelt saturates the soil.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Additional factors affecting Grayslake foundations include:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "42-inch frost depth that causes deep soil movement during freeze-thaw cycles",
            "High water table in many Grayslake neighborhoods, especially near lakes and wetlands",
            "Mature tree roots that can exert pressure on foundation walls and extract moisture from soil (causing shrinkage cracks)",
            "Homes built in the 1970s-1990s building boom — many with block foundations that are more vulnerable than poured concrete",
            "Inadequate drainage on many properties, allowing water to pool against foundation walls"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Common Foundation Problems in Grayslake</h2>
        <div className="space-y-6 mb-6">
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Horizontal Cracks in Block Walls</h3>
            <p className="text-slate-600">The most concerning crack type. Horizontal cracks in the middle third of a block foundation wall indicate lateral soil pressure exceeding the wall's capacity. These require structural repair — typically carbon fiber reinforcement or steel bracing — and should not be ignored.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Stair-Step Cracks in Block Foundations</h3>
            <p className="text-slate-600">Diagonal stair-step cracks following the mortar joints indicate foundation settlement — one section of the foundation is sinking relative to the rest. Common in areas with variable soil conditions or improperly compacted backfill. May require underpinning or piering depending on severity.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Vertical Cracks in Poured Concrete</h3>
            <p className="text-slate-600">Hairline vertical cracks are usually normal shrinkage cracks from the curing process. However, they can still let water in and should be sealed with epoxy or polyurethane injection. Vertical cracks wider than 1/4 inch or cracks wider at the top than bottom suggest active movement.</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Bowing or Leaning Walls</h3>
            <p className="text-slate-600">Walls that bow inward more than 1/2 inch are experiencing serious lateral pressure. This is most common in spring when saturated clay soils push hardest. Solutions range from carbon fiber straps (for minor bowing) to wall anchors or I-beam bracing (for more significant movement).</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Water Infiltration</h3>
            <p className="text-slate-600">Basement water in Grayslake homes usually enters through foundation cracks, the joint where walls meet the floor (cove joint), deteriorated mortar in block walls, or window wells. Proper repair addresses both the entry point and the drainage system to prevent recurrence.</p>
          </div>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Foundation Repair Costs in Grayslake</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Repair Type</th>
                <th className="pb-3 text-slate-900 font-bold">Cost Range</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Crack injection (per crack)</td><td className="py-3">$300 – $800</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Carbon fiber reinforcement (per wall)</td><td className="py-3">$3,000 – $8,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Wall anchor system (per wall)</td><td className="py-3">$3,500 – $10,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Block wall tuckpointing (per sq ft)</td><td className="py-3">$8 – $15</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Interior drain tile system</td><td className="py-3">$4,000 – $12,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Sump pump installation</td><td className="py-3">$1,000 – $3,000</td></tr>
              <tr><td className="py-3">Partial wall rebuild</td><td className="py-3">$5,000 – $15,000+</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Preventing Foundation Problems in Grayslake</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Many foundation problems in Grayslake are preventable with proper drainage and maintenance:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Extend downspouts at least 6 feet from the foundation — this single step prevents a huge percentage of basement water issues",
            "Maintain positive grading — soil should slope away from the foundation at least 6 inches over 10 feet",
            "Keep gutters clean and functional — overflowing gutters dump massive volumes of water right against your foundation",
            "Address window well drainage — install covers and ensure drains at the bottom are clear",
            "Manage landscaping moisture — don't over-water near the foundation; keep mulch beds from trapping moisture against walls",
            "Monitor cracks — measure and photograph foundation cracks annually so you can detect any growth"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Free Foundation Assessment in Grayslake</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> provides honest, no-pressure foundation assessments throughout Grayslake and Lake County. We'll tell you what's serious, what's cosmetic, and what can wait — we'd rather earn your trust than sell you repairs you don't need.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for your free assessment, or visit our <Link href="/service-area/grayslake" className="text-primary font-semibold hover:underline">Grayslake service area page</Link> and <Link href="/foundation-repair-contractor" className="text-primary font-semibold hover:underline">foundation repair contractor page</Link> for more information. Financing is available for larger projects.
        </p>
      </>
    ),
  },
};
