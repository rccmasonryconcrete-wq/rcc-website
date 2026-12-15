import { Link } from "wouter";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import type { ArticleBody } from "@/data/blog/types";

const blogDriveway1 = "/images/rcc_new_driveway_residential.webp";
const blogPatio1 = "/images/rcc_concrete_patio_border.webp";
const blogDriveway2 = "/images/rcc_worker_driveway_finish.webp";
const blogPatio2 = "/images/rcc_concrete_slab_aerial.webp";
const blogAsphalt1 = "/images/rcc_asphalt_driveway_crew.webp";
const blogDriveway3 = "/images/rcc_large_driveway_pour.webp";
const blogDriveway4 = "/images/rcc_driveway_crew_pour.webp";
const blogAsphalt2 = "/images/rcc_asphalt_paving_crew.webp";
const blogAsphalt3 = "/images/rcc_asphalt_sealcoat.webp";
const blogDriveway5 = "/images/rcc_concrete_slab_fresh.webp";
const blogAsphalt4 = "/images/rcc_asphalt_driveway_finished.webp";
const blogStampedPatio = "/images/rcc_stamped_patio_sealed.webp";

export const questionBlogContent: Record<string, ArticleBody> = {
  "concrete-driveway-vs-asphalt-illinois": {
    faqItems: [
      { question: "Is a concrete driveway better than asphalt in Illinois?", answer: "For most Illinois homeowners, concrete is the better long-term investment. It lasts 25–30 years compared to asphalt's 15–20 years, requires less ongoing maintenance, and handles heavy loads without softening in summer heat. While concrete costs more upfront ($8–$15/sq ft vs $3–$7/sq ft for asphalt), its longer lifespan and lower maintenance costs make it more economical over time." },
      { question: "How does Illinois weather affect concrete vs asphalt driveways?", answer: "Both materials face freeze-thaw challenges in Illinois, but they respond differently. Concrete with proper air entrainment resists freeze-thaw damage effectively. Asphalt is more flexible and less prone to cracking from frost heave, but it softens in summer heat and is more susceptible to damage from de-icing chemicals. Proper installation is the biggest factor for either material." },
      { question: "Which is cheaper — concrete or asphalt driveway?", answer: "Asphalt is cheaper upfront at $3–$7 per square foot installed, compared to $8–$15 for concrete. However, asphalt requires seal coating every 2–3 years ($0.15–$0.25/sq ft) and typically needs replacement after 15–20 years. Concrete's 25–30 year lifespan with minimal maintenance often makes it the lower total cost option." },
      { question: "Can you put concrete over an existing asphalt driveway?", answer: "It's generally not recommended. Asphalt flexes and shifts, which will crack any concrete poured over it. The proper approach is to remove the asphalt completely, prepare a proper sub-base with compacted gravel, and pour new concrete. This ensures maximum lifespan and prevents premature cracking." },
      { question: "How long does a concrete driveway last in Illinois?", answer: "A properly installed concrete driveway using 4,000+ PSI air-entrained concrete with adequate sub-base preparation lasts 25–30 years in Northern Illinois. With proper sealing every 2–3 years and prompt crack repair, some driveways last even longer. The key factors are correct mix design, proper sub-base, and adequate control joint spacing." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          If you're planning a new driveway in Illinois, the first big decision is material: <strong>concrete or asphalt?</strong> Both have their merits, but Illinois' extreme weather — with harsh winters, hot summers, and relentless freeze-thaw cycles — makes this choice more consequential than in milder climates.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we've installed hundreds of <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">concrete driveways</Link> across McHenry and Lake County. As a full-service <Link href="/concrete-services" className="text-primary font-semibold hover:underline">concrete contractor</Link>, here's an honest, side-by-side comparison to help you make the right choice for your home.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Cost Comparison: Concrete vs Asphalt</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Factor</th>
                <th className="pb-3 text-slate-900 font-bold">Concrete</th>
                <th className="pb-3 text-slate-900 font-bold">Asphalt</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3 font-medium">Installation cost</td><td className="py-3">$8–$15/sq ft</td><td className="py-3">$3–$7/sq ft</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3 font-medium">Typical 600 sq ft driveway</td><td className="py-3">$5,000–$9,000</td><td className="py-3">$1,800–$4,200</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3 font-medium">Lifespan</td><td className="py-3">25–30 years</td><td className="py-3">15–20 years</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3 font-medium">Annual maintenance cost</td><td className="py-3">Minimal</td><td className="py-3">$150–$400 (seal coating)</td></tr>
              <tr><td className="py-3 font-medium">30-year total cost (600 sq ft)</td><td className="py-3">$6,000–$10,000</td><td className="py-3">$7,000–$12,000+</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-slate-600 leading-relaxed mb-6">
          While asphalt wins on upfront cost, concrete typically costs less over a 30-year period when you factor in maintenance, seal coating, and the likelihood of needing full replacement at the 15–20 year mark.
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-8">
          <div className="rounded-xl overflow-hidden shadow-md">
            <img src={blogDriveway1} alt="Fresh concrete driveway with control joints installed by RCC Masonry in Northern Illinois" className="w-full h-64 object-cover" loading="lazy" decoding="async" />
            <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">Concrete driveway with precision control joints</p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-md">
            <img src={blogAsphalt1} alt="Asphalt driveway being paved with roller compactor in McHenry County IL" className="w-full h-64 object-cover" loading="lazy" decoding="async" />
            <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">Asphalt driveway installation with roller compactor</p>
          </div>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Durability in Illinois Freeze-Thaw Conditions</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Northern Illinois experiences 60–80+ freeze-thaw cycles per winter. This is where material choice really matters. <strong>Concrete</strong> with proper air entrainment (tiny air bubbles mixed into the concrete) handles freeze-thaw cycles well — the air pockets give expanding water room to move without cracking the surface. However, concrete is rigid, so significant frost heave beneath the slab can cause cracking if the sub-base isn't properly prepared.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Asphalt</strong> is more flexible, which means it can absorb minor ground movement from frost heave without cracking. However, asphalt is more vulnerable to de-icing salt damage and can deteriorate faster when exposed to the chemical runoff common on Illinois driveways during winter months.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Maintenance Requirements</h2>
        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Concrete Maintenance</h3>
        <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-600">
          <li>Seal every 2–3 years with a penetrating sealer (optional but recommended)</li>
          <li>Fill cracks promptly to prevent water infiltration</li>
          <li>Avoid de-icing salt in the first winter after installation</li>
          <li>Power wash annually to remove stains and buildup</li>
        </ul>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Asphalt Maintenance</h3>
        <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-600">
          <li>Seal coat every 2–3 years (required, not optional)</li>
          <li>Fill cracks annually before winter</li>
          <li>Avoid parking heavy vehicles in the same spot during summer heat</li>
          <li>Edge maintenance to prevent crumbling along sides</li>
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Appearance and Curb Appeal</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete offers significantly more design flexibility. You can choose from broom finish, exposed aggregate, <Link href="/stamped-concrete" className="text-primary font-semibold hover:underline">stamped patterns</Link>, colored concrete, and decorative borders. Asphalt is limited to a uniform black surface that fades to gray over time. For homes where curb appeal matters — especially if you're planning to sell — concrete typically adds more property value.
        </p>

        <div className="grid md:grid-cols-2 gap-4 my-8">
          <div className="rounded-xl overflow-hidden shadow-md">
            <img src={blogDriveway3} alt="Curved concrete driveway with clean control joints by RCC Masonry in Lake County IL" className="w-full h-64 object-cover" loading="lazy" decoding="async" />
            <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">Concrete driveway — clean lines and lasting curb appeal</p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-md">
            <img src={blogAsphalt3} alt="Finished asphalt driveway leading to residential home in Illinois" className="w-full h-64 object-cover" loading="lazy" decoding="async" />
            <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">Asphalt driveway — smooth black finish</p>
          </div>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Environmental Considerations</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete reflects more sunlight, reducing the heat island effect around your home. Asphalt absorbs heat, which can make your driveway and surrounding area noticeably hotter in summer. On the other hand, asphalt is recyclable — old asphalt can be ground up and reused in new pavement. Concrete can also be recycled as aggregate for construction projects.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Our Recommendation for Illinois Homeowners</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          For most Northern Illinois homeowners, <strong>concrete is the better long-term investment</strong>. Its longer lifespan, lower maintenance requirements, superior appearance, and better resistance to de-icing chemicals make it the practical choice despite the higher upfront cost. The key is hiring a contractor who understands Illinois-specific requirements: 4,000+ PSI air-entrained mix, proper sub-base preparation, and correct control joint spacing.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Free Driveway Estimate</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Ready for a new driveway? <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> provides free estimates for <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">concrete driveway installation</Link> throughout McHenry and Lake County. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">request an estimate online</a>.
        </p>
      </>
    ),
  },
  "how-long-does-tuckpointing-last": {
    faqItems: [
      { question: "How long does tuckpointing last?", answer: "Professional tuckpointing with proper mortar selection and technique lasts 25 to 30 years in Northern Illinois. The lifespan depends on mortar quality, correct mortar type for your brick age, joint profile, wall exposure, and local climate conditions. Poor-quality work can fail in under 10 years." },
      { question: "What makes tuckpointing last longer?", answer: "Three factors have the biggest impact: using the correct mortar type for your brick (Type N for most modern brick, lime-based mortars for pre-1920s brick), proper joint depth (removing at least ¾ inch of old mortar), and correct joint finishing profile that sheds water. A skilled mason addresses all three." },
      { question: "How do I know when tuckpointing needs to be redone?", answer: "Signs it's time to re-tuckpoint include mortar that crumbles when touched, joints recessed more than ¼ inch from the brick face, visible gaps between mortar and brick, efflorescence (white deposits), and water staining on interior walls near exterior masonry. Annual visual inspections catch these signs early." },
      { question: "Does the direction a wall faces affect tuckpointing lifespan?", answer: "Yes, significantly. North-facing and west-facing walls deteriorate faster because they receive more moisture exposure and less sun for drying. In Northern Illinois, north-facing walls may need re-tuckpointing 5–8 years sooner than south-facing walls on the same building." },
      { question: "Can bad tuckpointing damage my bricks?", answer: "Absolutely. Using mortar that's too hard for your brick type (like Type S on soft, older bricks) causes the brick to crack and spall instead of the mortar. The mortar should always be softer than the brick so it acts as a sacrificial element. This is why hiring an experienced mason matters." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          <strong>How long does tuckpointing last?</strong> It's one of the most common questions homeowners ask before investing in mortar restoration. The short answer: <strong>25 to 30 years</strong> when done correctly. But the real answer depends on several critical factors that can dramatically shorten — or extend — that lifespan.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we've performed <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing</Link> on hundreds of homes across McHenry and Lake County. Here's what actually determines how long your tuckpointing will last — and how to get the most out of your investment.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Average Tuckpointing Lifespan</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Quality Level</th>
                <th className="pb-3 text-slate-900 font-bold">Expected Lifespan</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Professional — correct mortar, proper technique</td><td className="py-3">25–30 years</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Average — decent materials, adequate technique</td><td className="py-3">15–20 years</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Poor — wrong mortar type, shallow joints</td><td className="py-3">5–10 years</td></tr>
              <tr><td className="py-3">DIY — surface patching only</td><td className="py-3">2–5 years</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Factors That Affect Tuckpointing Lifespan</h2>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">1. Mortar Type and Compatibility</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          This is the single most important factor. Mortar must be compatible with your brick — specifically, it should be softer than the brick itself. Modern Portland cement mortars (Type S or Type N) work well with hard, modern bricks. But on homes built before 1920, the original soft lime bricks require lime-based mortars (Type O or Type K). Using too-hard mortar on soft bricks causes the bricks to crack and spall, because the mortar won't flex with natural building movement. This mistake doesn't show up immediately — it takes 3–5 years before the damage becomes visible, and by then it's too late.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">2. Joint Depth and Preparation</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Proper tuckpointing requires removing old mortar to a depth of at least ¾ inch — ideally 1 inch. This gives the new mortar enough surface area to bond securely. Contractors who only scrape out ¼ inch of old mortar (often to save time) create a thin layer that lacks bonding strength and fails much sooner. This is a common shortcut on lowball bids.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">3. Joint Profile</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          The shape of the finished mortar joint matters more than most people realize. A properly tooled concave joint sheds water effectively and compresses the mortar for better adhesion. Flat or raked joints allow water to sit on the mortar surface, accelerating deterioration. In Northern Illinois, where water infiltration leads to freeze-thaw damage, the joint profile directly impacts lifespan.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">4. Wall Exposure and Orientation</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Walls facing north and west take the most weather punishment. North-facing walls stay damp longer because they receive less direct sunlight. West-facing walls catch prevailing storms and driving rain. These walls typically need re-tuckpointing 5–8 years sooner than sheltered south-facing walls. Overhangs, landscaping, and gutter systems also affect moisture exposure.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">5. Climate and Freeze-Thaw Cycles</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Northern Illinois is one of the harshest environments for masonry in the country. With 60–80+ freeze-thaw cycles per winter, water that enters mortar joints freezes and expands repeatedly, grinding away at the mortar from within. This is why tuckpointing in our area rarely reaches the 35–40 year lifespan that's possible in milder climates.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How to Extend Tuckpointing Lifespan</h2>
        <ul className="space-y-3 mb-6">
          {[
            "Keep gutters clean and functional — overflowing gutters direct water onto masonry walls",
            "Maintain proper grading so ground water drains away from your foundation walls",
            "Inspect mortar joints annually, especially after harsh winters",
            "Address small mortar failures immediately before water penetrates deeper into the wall",
            "Ensure downspouts extend at least 4 feet from the foundation",
            "Consider a breathable masonry sealer on high-exposure walls (north and west facing)",
            "Trim vegetation away from brick walls — plants trap moisture against masonry"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Signs It's Time to Re-Tuckpoint</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Even quality tuckpointing eventually needs renewal. Watch for these signs:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Mortar crumbles when you press it with a finger or key",
            "Joints are recessed more than ¼ inch from the brick face",
            "You can see daylight or gaps between mortar and brick",
            "White powdery deposits (efflorescence) appear on the brick surface",
            "Water stains appear on interior walls adjacent to exterior masonry",
            "Bricks feel loose or shift when pressed"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Free Tuckpointing Assessment</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Not sure if your tuckpointing needs attention? <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> offers free on-site assessments throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County</Link>. We'll inspect your mortar joints, evaluate their condition, and give you an honest recommendation. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">request a free estimate online</a>.
        </p>
      </>
    ),
  },
  "concrete-patio-cost-illinois": {
    faqItems: [
      { question: "How much does a concrete patio cost in Illinois?", answer: "In Northern Illinois, concrete patios cost $8–$12 per square foot for a basic broom finish, $12–$20 for stamped concrete, and $10–$16 for colored or stained concrete. A typical 300 sq ft patio runs $2,400–$6,000 depending on the finish and site complexity." },
      { question: "What is the cheapest type of concrete patio?", answer: "A standard broom-finish concrete patio is the most affordable at $8–$12 per square foot. This includes excavation, sub-base preparation, 4-inch thick concrete, and a basic broom texture for slip resistance. While not as decorative as stamped concrete, broom finish is durable and functional." },
      { question: "How much does a stamped concrete patio cost?", answer: "Stamped concrete patios in Northern Illinois cost $12–$20 per square foot, depending on pattern complexity, number of colors, and border details. A 300 sq ft stamped patio typically runs $3,600–$6,000. Popular patterns like Ashlar slate and random stone fall in the middle of this range." },
      { question: "Is a concrete patio cheaper than pavers?", answer: "Yes, concrete is generally 20–40% cheaper than pavers for the same area. A paver patio costs $15–$30 per square foot installed, compared to $8–$20 for concrete. Stamped concrete can replicate the look of pavers at a lower cost, though pavers are easier to repair individually if damage occurs." },
      { question: "How long does a concrete patio last in Illinois?", answer: "A properly installed concrete patio lasts 25–30 years in Northern Illinois with basic maintenance. Key factors include using 4,000+ PSI air-entrained concrete, installing 4 inches of compacted gravel sub-base, and proper control joint placement. Sealing every 2–3 years extends lifespan further." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Planning a new patio? Understanding <strong>how much a concrete patio costs in Illinois</strong> helps you budget accurately and avoid surprises. Prices vary significantly based on the finish type, patio size, site conditions, and the contractor you hire.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we've built patios of every style across McHenry and Lake County. Here's a detailed cost breakdown based on real 2026 pricing in Northern Illinois.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Concrete Patio Cost by Finish Type</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Finish Type</th>
                <th className="pb-3 text-slate-900 font-bold">Cost per Sq Ft</th>
                <th className="pb-3 text-slate-900 font-bold">300 Sq Ft Patio</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Broom finish (standard)</td><td className="py-3">$8–$12</td><td className="py-3">$2,400–$3,600</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Colored/stained concrete</td><td className="py-3">$10–$16</td><td className="py-3">$3,000–$4,800</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Exposed aggregate</td><td className="py-3">$10–$16</td><td className="py-3">$3,000–$4,800</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Stamped concrete</td><td className="py-3">$12–$20</td><td className="py-3">$3,600–$6,000</td></tr>
              <tr><td className="py-3">Multi-pattern stamped w/ borders</td><td className="py-3">$18–$25</td><td className="py-3">$5,400–$7,500</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Cost by Patio Size</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Patio Size</th>
                <th className="pb-3 text-slate-900 font-bold">Broom Finish</th>
                <th className="pb-3 text-slate-900 font-bold">Stamped</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Small (100–200 sq ft)</td><td className="py-3">$1,200–$2,400</td><td className="py-3">$1,800–$4,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Medium (200–400 sq ft)</td><td className="py-3">$2,000–$4,800</td><td className="py-3">$3,000–$8,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Large (400–600 sq ft)</td><td className="py-3">$3,600–$7,200</td><td className="py-3">$5,500–$12,000</td></tr>
              <tr><td className="py-3">Extra large (600+ sq ft)</td><td className="py-3">$5,000+</td><td className="py-3">$8,000+</td></tr>
            </tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-2 gap-4 my-8">
          <div className="rounded-xl overflow-hidden shadow-md">
            <img src={blogStampedPatio} alt="Stamped concrete patio with decorative stone pattern and sealer by RCC Masonry" className="w-full h-64 object-cover" loading="lazy" decoding="async" />
            <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">Stamped concrete patio with stone pattern finish</p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-md">
            <img src={blogPatio1} alt="Broom finish concrete patio with stamped border installed in Lake County IL" className="w-full h-64 object-cover" loading="lazy" decoding="async" />
            <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">Broom finish patio with decorative stamped border</p>
          </div>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What's Included in the Cost</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          A professional patio installation from <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">a qualified contractor</Link> should include:
        </p>
        <ul className="list-disc pl-6 mb-6 space-y-2 text-slate-600">
          <li>Excavation and site grading with proper drainage slope</li>
          <li>4 inches of compacted CA-6 gravel sub-base</li>
          <li>4 inches of 4,000 PSI air-entrained concrete</li>
          <li>#4 Grade 60 rebar set on chairs in the lower third of the slab</li>
          <li>Control joints at proper intervals</li>
          <li>Selected finish (broom, stamped, exposed aggregate, etc.)</li>
          <li>Cleanup and debris removal</li>
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Factors That Increase Patio Cost</h2>
        <ul className="space-y-3 mb-6">
          {[
            "Demolition of existing patio or slab adds $2–$4 per square foot",
            "Multi-level or stepped patios require additional forming and engineering",
            "Poor drainage requiring grading corrections or French drain installation",
            "Limited access for concrete trucks (pump truck adds $500–$1,500)",
            "Integrated features like fire pit pads, seating walls, or built-in planters",
            "Complex stamped patterns with multiple colors and custom borders"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="rounded-xl overflow-hidden shadow-md my-8">
          <img src={blogPatio2} alt="Finished concrete patio slab with broom finish by RCC Masonry in Northern Illinois" className="w-full h-72 object-cover" loading="lazy" decoding="async" />
          <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">Finished concrete patio — clean broom finish ready for outdoor living</p>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Concrete Patio vs Other Options</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Compared to pavers ($15–$30/sq ft), natural stone ($20–$40/sq ft), and composite decking ($25–$50/sq ft), concrete is the most cost-effective patio material. <Link href="/stamped-concrete" className="text-primary font-semibold hover:underline">Stamped concrete</Link> can replicate the appearance of stone or brick at a fraction of the cost, making it the most popular choice among our customers.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get Your Free Patio Estimate</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Every patio project is different, and the best way to get accurate pricing is a free on-site estimate. <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> serves all of <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County</Link>. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> to schedule yours.
        </p>
      </>
    ),
  },
  "permit-for-concrete-work-illinois": {
    faqItems: [
      { question: "Do I need a permit for a concrete driveway in Illinois?", answer: "In most McHenry and Lake County municipalities, yes — a building permit is required for concrete driveway installation or replacement. Permit requirements vary by city, but generally any concrete flatwork project that exceeds a certain square footage (often 200 sq ft) or involves changes to drainage patterns requires a permit." },
      { question: "What happens if I pour concrete without a permit?", answer: "Pouring concrete without a required permit can result in stop-work orders, fines ($100–$500+ per violation), and being required to remove the completed work. During home sales, unpermitted work discovered during inspections can delay or derail transactions. It's always better to get the permit upfront." },
      { question: "How much does a concrete permit cost in Illinois?", answer: "Permit fees in McHenry and Lake County typically range from $50 to $300 depending on the municipality and project scope. Some cities calculate fees as a percentage of the project value. The permit fee is a small cost compared to the potential fines and legal complications of unpermitted work." },
      { question: "Does my contractor handle the permit process?", answer: "Reputable contractors handle the entire permit process for you — from application and plan submission to scheduling required inspections. At RCC Masonry & Concrete, we include permit management in our project scope so homeowners don't have to navigate municipal offices." },
      { question: "Do I need a permit for a concrete patio?", answer: "It depends on your municipality. Many towns require permits for patios over a certain size, especially if they're attached to the house or affect drainage. Covered patios or patios with electrical work always require permits. Check with your local building department or ask your contractor to verify requirements." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Before starting any concrete project, one of the first questions homeowners ask is: <strong>do I need a permit?</strong> The answer varies by municipality, but in most McHenry and Lake County towns, the answer is <strong>yes</strong> — for most significant concrete work.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we handle permits for our <Link href="/concrete-services" className="text-primary font-semibold hover:underline">concrete services</Link> customers regularly. Here's what you need to know about concrete permits in Illinois.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">When Is a Permit Required?</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          While specific requirements vary by municipality, here are the general rules across McHenry and Lake County:
        </p>
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
            <h4 className="font-bold text-slate-900 mb-3">Usually Requires a Permit</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>• New driveway installation or full replacement</li>
              <li>• <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">Patio</Link> construction over 200 sq ft (varies by town)</li>
              <li>• Sidewalk replacement along public right-of-way</li>
              <li>• Garage slab or foundation work</li>
              <li>• Retaining walls over 4 feet tall</li>
              <li>• Any work affecting public drainage</li>
              <li>• Commercial concrete projects</li>
            </ul>
          </div>
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-3">Usually Does NOT Require a Permit</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>• Small patio pads under 200 sq ft (varies by town)</li>
              <li>• Concrete repair or resurfacing of existing surfaces</li>
              <li>• Stepping stone paths</li>
              <li>• Small garden retaining walls under 4 feet</li>
              <li>• Patching and crack repair</li>
              <li>• Sealing and cosmetic coating</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Permit Process in McHenry & Lake County</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Here's what the typical permit process looks like:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Submit an application to your local building department with project details, property survey or plat, and a site plan showing the proposed work",
            "Pay the permit fee (typically $50–$300 depending on project scope)",
            "Wait for approval (usually 3–10 business days for standard residential projects)",
            "Display the permit on-site during construction",
            "Schedule required inspections (usually sub-base and final)",
            "Receive final approval after passing all inspections"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="font-bold text-primary mr-1">{i + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What Happens Without a Permit</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Skipping a required permit might seem like a way to save time and money, but the consequences can be significant. Municipalities can issue stop-work orders mid-project, fine you $100–$500 or more per violation, and in worst cases, require you to tear out completed work. Beyond enforcement, unpermitted concrete work creates problems when selling your home — inspectors flag it, buyers negotiate lower prices, and title companies may require remediation.
        </p>

        <div className="rounded-xl overflow-hidden shadow-md my-8">
          <img src={blogAsphalt4} alt="Asphalt driveway compaction with plate compactor by RCC crew in Northern Illinois" className="w-full h-72 object-cover" loading="lazy" decoding="async" />
          <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">Professional driveway installation — permitted work ensures code compliance</p>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why Permits Matter Beyond Compliance</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Permits aren't just bureaucratic hurdles — they serve a practical purpose. The inspection process ensures your contractor is building to code: proper concrete thickness, adequate sub-base, correct drainage slope, appropriate setbacks from property lines, and no interference with utility easements. These requirements exist because substandard concrete work causes drainage problems, trip hazards, and premature failure.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How RCC Handles Permits</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          At RCC Masonry & Concrete, we manage the entire permit process for every project that requires one. We prepare the application, submit plans, pay fees (included in our quote), and schedule all inspections. Our customers don't have to visit the building department or navigate permit requirements — we handle it all. Contact us at <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for a free estimate on your <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">concrete project</Link>.
        </p>
      </>
    ),
  },
  "what-causes-cracks-in-concrete": {
    faqItems: [
      { question: "Why does concrete crack?", answer: "Concrete cracks for four main reasons: shrinkage during curing (the most common), settlement from unstable sub-base, freeze-thaw cycling that forces water to expand inside the concrete, and overloading from weight that exceeds the slab's design capacity. Most cracks are preventable with proper installation techniques." },
      { question: "Are cracks in concrete normal?", answer: "Hairline cracks (less than 1/16 inch) are relatively common and typically cosmetic. They're caused by normal shrinkage during curing. However, cracks wider than ¼ inch, cracks that grow over time, or cracks with one side higher than the other indicate structural issues that need professional assessment." },
      { question: "How do you prevent cracks in a concrete driveway?", answer: "Prevention starts with proper installation: 4 inches of compacted gravel sub-base, 4,000+ PSI air-entrained concrete, #4 Grade 60 rebar on chairs in the lower third of the slab, control joints every 8–10 feet, and proper curing for at least 7 days. In Illinois, air entrainment is essential to resist freeze-thaw cracking." },
      { question: "Can cracked concrete be repaired?", answer: "Yes, most concrete cracks can be repaired. Hairline cracks are sealed with flexible concrete caulk. Wider cracks may need epoxy injection or routing and sealing. However, if cracking is caused by sub-base failure or significant settlement, the underlying cause must be addressed — otherwise repairs are temporary." },
      { question: "Do control joints prevent concrete from cracking?", answer: "Control joints don't prevent cracking — they control where cracks occur. Concrete naturally cracks as it cures and shrinks. Control joints create intentional weak points so cracks form along straight, neat lines rather than randomly across the surface. Properly spaced joints (every 8–10 feet) keep most cracking hidden in the joints." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          <strong>Cracks in concrete</strong> are one of the most common concerns for homeowners. Whether it's a driveway, patio, sidewalk, or garage floor, seeing cracks appear can be alarming. But understanding <em>why</em> concrete cracks — and how to prevent it — puts you in control.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we've seen every type of concrete failure across McHenry and Lake County. Here's what causes cracks and how proper installation prevents them.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">1. Shrinkage Cracks</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          The most common type. As concrete cures, water evaporates and the material shrinks slightly. If the concrete can't shrink freely (because it's bonded to the sub-base or restrained by forms), internal stress builds up and cracks form. This is completely normal and expected — which is exactly why control joints exist. Control joints are intentional grooves cut into the surface that create weak points where shrinkage cracks form in a controlled, straight line instead of randomly across your slab.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Prevention:</strong> Proper control joint spacing (no more than 8–10 feet apart, and panels should be roughly square), adequate curing (keeping the surface moist for 7 days), and avoiding excessive water in the concrete mix.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">2. Settlement Cracks</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Settlement cracks occur when the ground beneath the concrete shifts, sinks, or compacts unevenly. This is common when the sub-base wasn't properly compacted before pouring, when concrete is placed over fill dirt that wasn't given time to settle, or when tree roots grow and later decompose, leaving voids. You'll recognize settlement cracks because one side of the crack is typically higher than the other.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Prevention:</strong> Thorough sub-base preparation is the key. This means excavating to proper depth, using 4 inches of compacted CA-6 crushed limestone, and machine-compacting the sub-base before pouring. Fill dirt should be compacted in 4-inch lifts with a plate compactor.
        </p>

        <div className="rounded-xl overflow-hidden shadow-md my-8">
          <img src={blogDriveway1} alt="Properly installed concrete driveway with control joints preventing cracks in Illinois" className="w-full h-72 object-cover" loading="lazy" decoding="async" />
          <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">Properly spaced control joints guide where cracks form, keeping the surface clean</p>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">3. Freeze-Thaw Damage</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          This is especially relevant in Northern Illinois, where we experience 60–80+ freeze-thaw cycles per winter. Water enters the concrete through surface pores, small cracks, or poorly sealed joints. When temperatures drop, that water freezes and expands by about 9%, creating internal pressure that breaks apart the concrete from within. The surface symptom is usually scaling (flaking) or D-cracking (closely spaced cracks running parallel to joints).
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Prevention:</strong> Air-entrained concrete is essential in Illinois. Tiny air bubbles (6–8% air content) are mixed into the concrete, giving the expanding water room to move without damaging the concrete matrix. Additionally, penetrating sealers applied every 2–3 years reduce water absorption significantly.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">4. Overloading</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete has a weight-bearing limit based on its thickness, reinforcement, and sub-base. A standard 4-inch residential driveway supports regular passenger vehicles. But parking heavy equipment, dumpsters, or concrete trucks on a residential slab can exceed its capacity, causing cracking. This is common during home renovation projects when heavy trucks are driven over driveways not designed for that weight.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Prevention:</strong> Match concrete thickness and reinforcement to the expected load. Standard residential driveways should be 4 inches thick. If you park RVs, boats, or work trucks, 5–6 inches with rebar reinforcement is recommended. <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">Commercial and heavy-use applications</Link> need 6–8 inches with engineered reinforcement.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">5. Rapid Drying and Improper Curing</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Concrete that dries too quickly — from hot weather, direct sun, or wind — develops surface cracks called crazing or map cracking. These fine, shallow cracks look like a spider web across the surface. While mostly cosmetic, they allow water to penetrate, which leads to bigger problems during freeze-thaw cycles. Proper curing means keeping the surface moist for at least 7 days using curing compound, wet burlap, or plastic sheeting.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">When to Call a Professional</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Hairline cracks under 1/16 inch are usually cosmetic and can be sealed with flexible concrete caulk. But contact a <Link href="/concrete-repair" className="text-primary font-semibold hover:underline">concrete repair professional</Link> if you notice cracks wider than ¼ inch, cracks that are growing or spreading, sections that have settled unevenly, or widespread surface scaling. Early repair prevents small problems from becoming expensive replacements.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Need help with concrete cracks? Call <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> at <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for a free assessment throughout McHenry and Lake County.
        </p>
      </>
    ),
  },
  "brick-vs-stone-veneer-illinois": {
    faqItems: [
      { question: "Is brick or stone veneer better for Illinois homes?", answer: "Both perform well in Illinois when properly installed. Real brick offers proven durability (100+ year lifespan) and excellent freeze-thaw resistance. Natural stone veneer provides a premium aesthetic with similar durability. Manufactured stone veneer costs less and installs faster but has a shorter lifespan (25–50 years). The best choice depends on your budget, aesthetic preference, and long-term plans." },
      { question: "How much does brick veneer cost compared to stone?", answer: "Real brick veneer costs $10–$20 per square foot installed. Natural stone veneer runs $20–$40 per square foot. Manufactured stone veneer falls between at $12–$25 per square foot. These prices include materials and professional installation in Northern Illinois." },
      { question: "Does stone veneer add more value than brick?", answer: "Both add significant curb appeal and resale value. In the Midwest, brick is traditional and universally appealing to buyers. Stone veneer (especially natural stone) is perceived as a premium upgrade and can add 5–8% to home value. The ROI for both materials is typically 70–90% of the installation cost at resale." },
      { question: "How long does manufactured stone veneer last?", answer: "Quality manufactured stone veneer lasts 25–50 years when properly installed with adequate moisture barriers and flashing. The actual lifespan depends on the manufacturer, installation quality, and exposure to weather. Real brick and natural stone significantly outlast manufactured products, often lasting 75–100+ years." },
      { question: "Can you put stone veneer over existing brick?", answer: "Yes, stone veneer can be installed over existing brick, but it requires proper preparation. The brick surface must be clean and in good structural condition. A moisture barrier and metal lath are applied over the brick before the stone is installed. This is a popular upgrade that transforms a home's appearance without removing the existing brick." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Upgrading your home's exterior with <strong>brick or stone veneer</strong> is one of the highest-impact improvements you can make. But with three main options — real brick, natural stone, and manufactured stone veneer — choosing the right one for your Illinois home requires comparing cost, durability, aesthetics, and maintenance.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we install all three types across McHenry and Lake County. Here's our honest comparison to help you decide.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Cost Comparison</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Material</th>
                <th className="pb-3 text-slate-900 font-bold">Cost/Sq Ft</th>
                <th className="pb-3 text-slate-900 font-bold">Lifespan</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Real brick veneer</td><td className="py-3">$10–$20</td><td className="py-3">75–100+ years</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Natural stone veneer</td><td className="py-3">$20–$40</td><td className="py-3">75–100+ years</td></tr>
              <tr><td className="py-3">Manufactured stone veneer</td><td className="py-3">$12–$25</td><td className="py-3">25–50 years</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Real Brick Veneer</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          <Link href="/brick-veneer" className="text-primary font-semibold hover:underline">Real brick veneer</Link> is the traditional choice for Illinois homes and remains the most popular exterior cladding in the Midwest. Modern brick veneer is a single wythe (layer) of brick applied over a structural wall with an air gap and moisture barrier behind it. Brick offers exceptional freeze-thaw resistance, virtually zero maintenance beyond occasional mortar joint inspection, and a timeless appearance that never goes out of style. The main considerations are higher labor cost (brick laying is a skilled trade) and limited color/texture options compared to stone.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Natural Stone Veneer</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          <Link href="/natural-stone" className="text-primary font-semibold hover:underline">Natural stone veneer</Link> uses real stone — limestone, fieldstone, bluestone, or slate — cut thin enough (1–2 inches) to apply as a veneer over a structural wall. The result is stunning, with genuine stone texture and color variation that manufactured products can't fully replicate. Natural stone is extremely durable and handles Illinois weather well. The trade-offs are higher cost and more complex installation that requires experienced masons.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Manufactured Stone Veneer</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          <Link href="/manufactured-stone" className="text-primary font-semibold hover:underline">Manufactured stone veneer</Link> (also called cultured stone or faux stone) is made from Portland cement, aggregates, and iron oxide pigments cast in molds taken from real stone. Quality manufactured stone looks remarkably authentic and comes in dozens of styles, colors, and textures. It's significantly lighter than real stone, which means it can be installed on almost any wall without structural modifications. The downsides are a shorter lifespan and the potential for color fading over time.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Which Is Best for Illinois Weather?</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          All three options perform well in Illinois when properly installed. The critical factors for any exterior veneer in our climate are: proper moisture barrier installation behind the veneer, adequate flashing at all transitions (windows, doors, roofline), weep holes for moisture drainage, and correct mortar type for the material. Failures in Illinois are almost always caused by installation mistakes, not material deficiencies.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get Expert Advice</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Not sure which option is right for your home? <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> provides free consultations and estimates for all veneer types. We'll assess your home's structure, discuss your aesthetic goals, and recommend the best material for your budget. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">contact us online</a>.
        </p>
      </>
    ),
  },
  "tuckpointing-vs-repointing-difference": {
    faqItems: [
      { question: "What is the difference between tuckpointing and repointing?", answer: "Technically, repointing is the process of removing old mortar and replacing it with new mortar. Tuckpointing is a specific decorative technique that uses two contrasting mortar colors to create the illusion of fine, precise joints. In modern American usage, especially in the Midwest, both terms are used interchangeably to mean mortar joint restoration." },
      { question: "Is tuckpointing more expensive than repointing?", answer: "In practice, the cost is the same because contractors in our region use the terms interchangeably. Standard mortar joint restoration costs $8–$15 per square foot in Northern Illinois. True decorative tuckpointing with two-color mortar work is rare today and would cost more due to the additional labor and materials required." },
      { question: "Do I need tuckpointing or repointing?", answer: "If your mortar joints are crumbling, recessed, cracked, or missing, you need mortar restoration — which your contractor may call either tuckpointing or repointing. The important thing is the quality of the work: proper mortar removal depth, correct mortar type for your bricks, and professional joint finishing." },
      { question: "How often does repointing need to be done?", answer: "Quality repointing (or tuckpointing) lasts 25–30 years with proper materials and technique. However, walls exposed to heavy weather (north-facing, near ground splash, or near gutters) may need attention sooner. Annual visual inspections help catch deterioration early before it becomes widespread." },
      { question: "Can I repoint my own brick?", answer: "Minor mortar patching on small, accessible areas is possible for experienced DIYers. But proper repointing requires diamond-blade grinders for mortar removal, correct mortar type selection, and professional joint finishing tools. Improper grinding damages brick faces permanently, and wrong mortar types accelerate deterioration. For any significant area, professional work is recommended." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          If you've been researching masonry repair, you've probably seen both <strong>"tuckpointing"</strong> and <strong>"repointing"</strong> used to describe what seems like the same service. Are they the same thing? Technically, no — but in practice, it's complicated. Here's what you actually need to know.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">The Technical Difference</h2>
        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Repointing</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Repointing</strong> is the straightforward process of removing deteriorated mortar from brick joints and replacing it with fresh mortar. The old mortar is ground or chiseled out to a depth of at least ¾ inch, and new mortar is packed into the joint and tooled to the proper profile. The new mortar matches (or is close to) the existing mortar color.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Tuckpointing</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          <strong>Tuckpointing</strong>, in its original British definition, is a specific decorative technique. The mason fills the joints with mortar that matches the brick color, creating a flat, uniform appearance. Then, a thin line of contrasting mortar (usually white or light-colored) is pressed into the center of each joint, creating the illusion of perfectly fine, precise joints. This was popular in 18th and 19th century English brickwork to make rough, irregular bricks appear more refined.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How the Terms Are Used Today</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          In modern American usage — particularly in the Midwest — <strong>"tuckpointing" and "repointing" mean the same thing</strong>. When a contractor in Northern Illinois offers "tuckpointing," they're referring to standard mortar joint restoration (technically, repointing). True decorative tuckpointing with two-color mortar is extremely rare today and is mainly limited to historic preservation projects.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          So when you hire a <Link href="/tuckpointing" className="text-primary font-semibold hover:underline">tuckpointing contractor</Link> in McHenry or Lake County, you're getting mortar replacement — regardless of which term is used. Don't worry about the terminology; focus on the quality of the work.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">When Do You Need This Service?</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Whether you call it tuckpointing or repointing, you need mortar restoration when:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Mortar is crumbling, cracking, or falling out of joints",
            "Joints are recessed more than ¼ inch behind the brick face",
            "You can scrape mortar out with a key or fingernail",
            "White powdery deposits (efflorescence) appear on brick surfaces",
            "Water stains or dampness appear on interior walls near exterior masonry",
            "Bricks are loose or shifting in the wall"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Cost Comparison</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Since tuckpointing and repointing refer to the same service in our region, the cost is identical: <strong>$8–$15 per square foot</strong> in Northern Illinois. Pricing depends on wall height, mortar condition, accessibility, and mortar color matching requirements. True decorative tuckpointing with two-tone mortar — if you specifically want the historic technique — runs 30–50% more due to additional labor and materials.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">What Matters More Than Terminology</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Instead of debating tuckpointing vs repointing, focus on these quality indicators when hiring a <Link href="/masonry-repair" className="text-primary font-semibold hover:underline">masonry contractor</Link>:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Mortar removal depth — at least ¾ inch, not just surface scraping",
            "Correct mortar type — compatible with your brick age and hardness",
            "Proper joint profile — concave joints shed water best",
            "Color matching — new mortar should blend with existing work",
            "Cleanup — professional grinding and finishing with no mortar smears on brick faces"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="font-bold text-primary mr-1">{i + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Free Mortar Assessment</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> provides free assessments and estimates for tuckpointing (or repointing — we answer to both!) throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County</Link>. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> to schedule yours.
        </p>
      </>
    ),
  },
  "chimney-inspection-repair-schedule": {
    faqItems: [
      { question: "How often should a chimney be inspected?", answer: "The National Fire Protection Association (NFPA) recommends annual chimney inspections for all chimneys, regardless of use. In Northern Illinois, this is especially important because freeze-thaw cycles cause rapid deterioration. Schedule inspections in early fall before heating season or in spring to catch winter damage." },
      { question: "How much does a chimney inspection cost?", answer: "A Level 1 chimney inspection (visual examination) costs $100–$300 in Northern Illinois. A Level 2 inspection (includes video scanning of the flue interior) runs $200–$500. Level 3 inspections involving partial demolition for access are $500–$2,000+. Annual Level 1 inspections are sufficient for most homeowners." },
      { question: "What are common chimney problems in Illinois?", answer: "The most common issues are deteriorated mortar joints from freeze-thaw cycling, cracked chimney crowns allowing water infiltration, damaged or missing chimney caps, deteriorated flue liners, failed flashing at the roof junction, and spalling bricks. All of these are accelerated by Northern Illinois' harsh winter conditions." },
      { question: "How often does a chimney need repair?", answer: "Most chimneys need some level of repair every 10–15 years. Mortar joints typically need tuckpointing every 20–25 years, chimney crowns may need resurfacing every 15–20 years, and caps and flashing need replacement every 10–20 years. Annual inspections catch these needs before they become emergencies." },
      { question: "Can I skip chimney inspections if I don't use my fireplace?", answer: "No. Even unused chimneys deteriorate from weather exposure, and problems like cracked crowns, failed flashing, and mortar deterioration cause water damage to your home regardless of fireplace use. Animals may also nest in unused chimneys, creating blockages. Annual inspections are recommended regardless of usage." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Your chimney is the most vulnerable masonry element on your home — exposed on all sides above the roofline to wind, rain, snow, and extreme temperature swings. <strong>How often should it be inspected and repaired?</strong> The short answer: inspected annually, with repairs as needed based on what the inspection reveals.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we perform <Link href="/chimney-repair" className="text-primary font-semibold hover:underline">chimney inspections and repairs</Link> across McHenry and Lake County year-round. Here's the schedule every Illinois homeowner should follow.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Recommended Inspection Schedule</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Inspection Type</th>
                <th className="pb-3 text-slate-900 font-bold">Frequency</th>
                <th className="pb-3 text-slate-900 font-bold">What's Included</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Level 1 — visual</td><td className="py-3">Annually</td><td className="py-3">Exterior condition, crown, cap, visible flue, flashing</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Level 2 — detailed</td><td className="py-3">Every 5 years or when buying/selling</td><td className="py-3">Video scan of flue interior, attic examination, detailed report</td></tr>
              <tr><td className="py-3">Level 3 — invasive</td><td className="py-3">When damage is suspected</td><td className="py-3">Partial removal of chimney components for hidden damage assessment</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Best Times for Chimney Inspection</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          In Illinois, there are two ideal inspection windows:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Early fall (September–October): Before heating season begins, ensure your chimney is safe for use. This gives time to complete any needed repairs before cold weather.",
            "Early spring (March–April): After winter's worst punishment, assess freeze-thaw damage while weather is mild enough for repairs. This prevents damaged chimneys from deteriorating further through spring rains."
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="font-bold text-primary mr-1">{i + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Common Chimney Problems in Illinois</h2>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Deteriorated Mortar Joints</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Freeze-thaw cycles attack chimney mortar joints aggressively. Because chimneys are fully exposed above the roofline, they experience more severe temperature swings than walls. Mortar deterioration allows water to penetrate the chimney structure, accelerating damage from the inside out. Chimney tuckpointing is typically needed every 15–25 years.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Cracked Chimney Crown</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          The chimney crown (the cement cap on top) seals the chimney top around the flue. Cracks in the crown — even small ones — channel water directly into the chimney interior. In Illinois, a small crown crack in fall becomes a major structural problem by spring as freeze-thaw cycles widen it. Crown repair or replacement costs $300–$1,500 and prevents thousands in water damage.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Failed Flashing</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Flashing is the metal-and-sealant junction where your chimney meets the roof. When flashing fails, water enters the gap and damages the roof deck, ceiling joists, and interior finishes. Flashing should be inspected annually and replaced every 15–25 years or whenever signs of leaking appear.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Spalling Bricks</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Water that enters through failed mortar, crown cracks, or missing caps freezes inside the bricks themselves, causing the outer face to pop off (spalling). Severely spalled bricks must be replaced individually. If more than 25% of chimney bricks are spalled, a partial or full rebuild above the roofline is typically recommended.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Signs Your Chimney Needs Repair Now</h2>
        <ul className="space-y-3 mb-6">
          {[
            "Visible cracks in the chimney crown or cap",
            "White staining (efflorescence) on chimney bricks",
            "Mortar crumbling or missing from joints",
            "Brick faces flaking or popping off (spalling)",
            "Water stains on ceiling or walls near the chimney",
            "Chimney leaning or tilting (emergency — call immediately)",
            "Rust stains around the firebox or damper",
            "Pieces of brick or mortar falling onto the roof"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Schedule Your Chimney Inspection</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Don't wait for visible damage to have your chimney checked. <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> provides chimney inspections and repair estimates throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County</Link>. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> to schedule your inspection today.
        </p>
      </>
    ),
  },
  "pour-concrete-cold-weather-illinois": {
    faqItems: [
      { question: "Can you pour concrete in cold weather?", answer: "Yes, but with significant precautions. Concrete can be poured when air temperatures are as low as 25°F if protective measures are used. The concrete mix must be heated, the ground must not be frozen, and the fresh concrete must be protected from freezing for at least the first 48 hours. Below 25°F, most contractors won't pour." },
      { question: "What temperature is too cold to pour concrete?", answer: "The American Concrete Institute defines 'cold weather' as any period when the average daily air temperature falls below 40°F for three consecutive days. Below 25°F, pouring concrete is generally not advisable even with protection. The ground temperature is equally important — concrete should never be poured on frozen ground." },
      { question: "What happens if concrete freezes before it cures?", answer: "If concrete freezes within the first 24 hours before reaching 500 PSI strength, it can lose up to 50% of its potential strength permanently. The water in the mix expands as it freezes, disrupting the cement hydration process and creating a weak, porous structure. This damage is irreversible — the concrete will need to be removed and replaced." },
      { question: "When is the best time to pour concrete in Illinois?", answer: "Late spring through early fall (May through October) provides the most reliable pouring conditions. Ideal temperatures are between 50°F and 85°F. September and October are often excellent months — moderate temperatures and stable weather produce excellent curing conditions. Avoid pouring when overnight temperatures are forecast below 35°F." },
      { question: "Does cold weather concrete cost more?", answer: "Yes. Cold weather precautions add $1–$3 per square foot to the project cost. This covers hot water in the mix, heated materials, insulating blankets, ground thawing (if needed), and additional labor for cold-weather procedures. Many homeowners choose to wait for warmer weather rather than pay the premium." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Illinois homeowners often ask: <strong>can you pour concrete in cold weather?</strong> Maybe you need a driveway before winter, or a project timeline doesn't allow waiting for spring. The answer is <strong>yes — but with significant precautions</strong> that affect cost, scheduling, and long-term durability.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we've poured concrete in every condition Northern Illinois throws at us. As experienced <Link href="/concrete-services" className="text-primary font-semibold hover:underline">concrete service providers</Link>, here's what you need to know about cold weather concrete work.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Temperature Requirements</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Temperature Range</th>
                <th className="pb-3 text-slate-900 font-bold">Pouring Feasibility</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Above 50°F</td><td className="py-3">Ideal — standard procedures work perfectly</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">40°F – 50°F</td><td className="py-3">Good — minor cold weather precautions needed</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">25°F – 40°F</td><td className="py-3">Possible — full cold weather protection required</td></tr>
              <tr><td className="py-3">Below 25°F</td><td className="py-3">Not recommended — risk outweighs benefit</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Risks of Cold Weather Concrete</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          Cold temperatures create several problems for concrete:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Freezing before curing: If concrete freezes within the first 24–48 hours, it loses up to 50% of its strength permanently. The water inside expands, disrupting the chemical bonding process.",
            "Slow strength gain: Concrete cures through a chemical reaction (hydration) that slows dramatically below 50°F. At 40°F, curing takes roughly twice as long. At 25°F, it nearly stops.",
            "Thermal cracking: Large temperature differences between the concrete surface and interior cause thermal stress cracks, especially when warm concrete is placed on cold ground.",
            "Frozen sub-base: Pouring on frozen ground is one of the worst mistakes in concrete work. When the ground thaws later, it settles unevenly, causing the slab to crack and sink."
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">How Contractors Protect Cold Weather Pours</h2>
        <p className="text-slate-600 leading-relaxed mb-4">
          When cold weather pouring is necessary, professional contractors use these protective measures:
        </p>
        <ul className="space-y-3 mb-6">
          {[
            "Hot water in the concrete mix — the batch plant heats mix water to deliver concrete at 60–65°F",
            "Accelerating admixtures — calcium chloride or non-chloride accelerators speed up curing",
            "Higher cement content — more cement generates more hydration heat",
            "Ground thawing — heaters or insulating blankets warm the sub-base before pouring",
            "Insulating blankets — concrete blankets are placed immediately after finishing to trap hydration heat",
            "Heated enclosures — for critical projects, temporary enclosures with heaters maintain above-40°F conditions",
            "Extended curing period — cold weather pours need protection for 3–7 days minimum instead of the standard 24–48 hours"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="font-bold text-primary mr-1">{i + 1}.</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Best Time of Year to Pour Concrete in Illinois</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          For the best results and lowest cost, schedule your <Link href="/driveways-patios" className="text-primary font-semibold hover:underline">concrete project</Link> between <strong>May and October</strong>. This window provides reliable temperatures above 50°F during the day and above 40°F overnight — ideal curing conditions. September and October are particularly good months: moderate temperatures, lower humidity, and stable weather produce excellent concrete.
        </p>

        <div className="rounded-xl overflow-hidden shadow-md my-8">
          <img src={blogDriveway4} alt="RCC Masonry crew finishing a large concrete driveway pour in McHenry County IL" className="w-full h-72 object-cover" loading="lazy" decoding="async" />
          <p className="text-sm text-slate-500 text-center py-2 bg-slate-50">RCC crew finishing a concrete driveway pour in ideal weather conditions</p>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Should You Wait or Pour Now?</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Unless your timeline is urgent, <strong>waiting for warmer weather is usually the smarter choice</strong>. You'll save $1–$3 per square foot in cold weather premiums, eliminate the risk of freeze damage, and get a stronger, more durable result. If you do need to pour in cold weather, hire a contractor experienced with cold weather procedures — this is not the time for a budget-driven decision.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          Have questions about timing your concrete project? Call <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> at <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> for expert advice and a free estimate.
        </p>
      </>
    ),
  },
  "foundation-repair-cost-illinois": {
    faqItems: [
      { question: "How much does foundation repair cost in Illinois?", answer: "Foundation repair costs range widely: crack injection runs $500–$1,500 per crack, carbon fiber wall reinforcement costs $3,000–$8,000, steel piering for settling foundations runs $8,000–$15,000+, and wall stabilization with I-beams costs $4,000–$12,000. The total depends on the severity and type of damage, accessibility, and repair method required." },
      { question: "What is the cheapest foundation repair method?", answer: "Epoxy or polyurethane crack injection is the least expensive method at $500–$1,500 per crack. This is appropriate for non-structural hairline cracks that are leaking water. However, structural cracks, bowing walls, or settling foundations require more extensive (and expensive) repair methods. Using the cheapest method when a more comprehensive repair is needed wastes money." },
      { question: "Does homeowner's insurance cover foundation repair?", answer: "Generally, no. Most homeowner's insurance policies exclude foundation damage caused by settling, shifting soil, poor drainage, or normal wear. However, if foundation damage results from a covered event like a burst pipe, some policies may cover it. Check your specific policy and document any sudden damage immediately." },
      { question: "How do I know if my foundation needs repair?", answer: "Warning signs include horizontal or stair-step cracks in foundation walls, doors and windows that stick or won't close properly, uneven or sloping floors, gaps between walls and ceiling or floor, visible cracks in drywall (especially around door frames), and water seeping through foundation cracks. Any of these warrant a professional assessment." },
      { question: "When should I act on foundation problems?", answer: "Immediately. Foundation problems never improve on their own — they always get worse over time. A $500 crack injection today can prevent a $10,000+ structural repair in a few years. Seasonal freeze-thaw cycling in Illinois accelerates foundation deterioration, so every winter that passes without repair makes the damage worse." }
    ],
    content: () => (
      <>
        <p className="text-lg text-slate-700 leading-relaxed mb-6">
          Discovering foundation problems is stressful, and the first question most homeowners ask is: <strong>how much will this cost to fix?</strong> The answer varies significantly based on the type and severity of damage. Here's a detailed cost breakdown for common foundation repairs in Illinois.
        </p>
        <p className="text-slate-600 leading-relaxed mb-6">
          At <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link>, we've repaired foundations across McHenry and Lake County for years. Here's what Illinois homeowners should expect to pay in 2026.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Foundation Repair Costs by Type</h2>
        <div className="bg-slate-50 rounded-xl p-6 mb-6 border border-slate-200">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-300">
                <th className="pb-3 text-slate-900 font-bold">Repair Type</th>
                <th className="pb-3 text-slate-900 font-bold">Cost Range</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              <tr className="border-b border-slate-200"><td className="py-3">Crack injection (epoxy/polyurethane)</td><td className="py-3">$500–$1,500 per crack</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Carbon fiber wall reinforcement</td><td className="py-3">$3,000–$8,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Wall anchors or tiebacks</td><td className="py-3">$3,500–$9,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">I-beam wall stabilization</td><td className="py-3">$4,000–$12,000</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Steel push piering</td><td className="py-3">$8,000–$15,000+</td></tr>
              <tr className="border-b border-slate-200"><td className="py-3">Helical pier installation</td><td className="py-3">$8,000–$15,000+</td></tr>
              <tr><td className="py-3">Full wall reconstruction</td><td className="py-3">$15,000–$30,000+</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Understanding Each Repair Type</h2>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Crack Injection ($500–$1,500)</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          The most affordable <Link href="/foundation-repair" className="text-primary font-semibold hover:underline">foundation repair</Link>. Epoxy or polyurethane is injected into foundation cracks to seal them against water and prevent further widening. This works well for non-structural cracks (typically vertical or diagonal hairline cracks) caused by normal concrete curing shrinkage. It's not appropriate for structural cracks caused by settling or lateral soil pressure.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Carbon Fiber Reinforcement ($3,000–$8,000)</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Carbon fiber strips are bonded to the interior surface of foundation walls to prevent further bowing or cracking. This is effective for walls that have minor inward bowing (less than 2 inches) and stabilizes them permanently without major excavation. It's one of the least invasive structural repair methods.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Wall Stabilization — I-Beams ($4,000–$12,000)</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          Steel I-beams are installed vertically against bowing basement walls, anchored to the floor slab and floor joists above. They prevent further inward movement and are appropriate for walls with moderate bowing (2–4 inches). This method is common in Northern Illinois where clay soils expand and contract seasonally, pushing against foundation walls.
        </p>

        <h3 className="text-xl font-bold font-heading text-slate-800 mt-6 mb-3">Steel or Helical Piering ($8,000–$15,000+)</h3>
        <p className="text-slate-600 leading-relaxed mb-6">
          When a foundation is actively settling (sinking), piers driven deep into stable soil below the frost line transfer the building's weight to solid ground. Push piers use the building's weight to drive steel tubes down. Helical piers are screwed into the ground with a hydraulic motor. Both methods can actually lift a settling foundation back toward its original position. This is the most effective solution for settling but also the most expensive.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Factors That Affect Cost</h2>
        <ul className="space-y-3 mb-6">
          {[
            "Severity of damage — a single crack is far less expensive than a bowing wall or settled corner",
            "Accessibility — interior repairs are less expensive than methods requiring exterior excavation",
            "Foundation type — poured concrete, block, or stone foundations each require different approaches",
            "Soil conditions — expansive clay soils (common in Northern Illinois) increase lateral pressure and repair complexity",
            "Drainage remediation — if poor drainage caused the problem, correcting it is essential and adds to cost",
            "Number of affected walls or areas — isolated damage costs less than multiple walls needing repair"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-600">
              <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Why Delaying Foundation Repair Costs More</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Foundation problems are progressive — they never stabilize or improve on their own. A crack that could be injected for $500 today may require $5,000 in wall reinforcement next year if left alone. In Northern Illinois, freeze-thaw cycling accelerates every type of foundation damage. Water enters cracks, freezes, expands, and widens the damage with every cycle. The single best way to save money on foundation repair is to act quickly.
        </p>

        <h2 className="text-2xl font-black font-heading text-slate-900 mt-10 mb-4">Get a Free Foundation Assessment</h2>
        <p className="text-slate-600 leading-relaxed mb-6">
          Not sure how serious your foundation issue is? <Link href="/" className="text-primary font-semibold hover:underline">RCC Masonry & Concrete</Link> provides free foundation assessments throughout <Link href="/service-area" className="text-primary font-semibold hover:underline">McHenry and Lake County</Link>. We'll evaluate the damage, explain your repair options, and provide a transparent written estimate. No pressure, no obligation. Call <a href="tel:224-441-5284" className="text-primary font-semibold hover:underline">(224) 441-5284</a> or contact your trusted <Link href="/foundation-repair-contractor" className="text-primary font-semibold hover:underline">foundation repair contractor</Link>.
        </p>
      </>
    ),
  },
};
