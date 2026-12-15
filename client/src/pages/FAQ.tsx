import { Phone, ChevronDown, HardHat, Layers, Lightbulb } from "lucide-react";
import { QUOTE_FORM_URL } from "@/lib/quoteForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import TrustBar from "@/components/TrustBar";
import FinancingBanner from "@/components/FinancingBanner";

import logoImage from "@assets/rcc-logo_1772650162043.webp";

const concreteFaqItems = [
  {
    question: "How long does a concrete driveway last in Northern Illinois?",
    answer: "A properly installed concrete driveway in Northern Illinois typically lasts 25-30 years. The key factors are the concrete mix (we use 4,000+ PSI with 6% air entrainment for freeze-thaw resistance), proper base preparation with compacted gravel, adequate thickness (minimum 4 inches for residential), and control joint placement. Without these, driveways in our climate often fail within 5-10 years."
  },
  {
    question: "What PSI concrete do you use for driveways and patios?",
    answer: "We use a minimum of 4,000 PSI concrete for all residential flatwork — driveways, patios, sidewalks, and garage floors. For commercial applications like parking lots and loading docks, we use 4,500-5,000 PSI. Higher PSI means greater compressive strength and better resistance to the heavy loads and freeze-thaw cycles common in McHenry and Lake County."
  },
  {
    question: "Why does concrete crack, and can it be prevented?",
    answer: "Concrete cracks primarily due to shrinkage as it cures, freeze-thaw cycles, soil movement, and heavy loads. While no concrete is 100% crack-proof, we minimize cracking through proper control joint placement (every 8-10 feet), adequate base preparation, fiber and wire mesh reinforcement, correct water-to-cement ratio, and proper curing. Control joints give the concrete a controlled place to crack rather than randomly across your slab."
  },
  {
    question: "How thick should a concrete driveway be?",
    answer: "Residential driveways should be a minimum of 4 inches thick. For driveways that will support heavier vehicles like RVs, boats, or trucks, we recommend 5-6 inches. Commercial driveways and parking areas typically require 5-6 inches with heavier reinforcement. The base layer beneath is equally important — we install 4-6 inches of compacted gravel for proper drainage and support."
  },
  {
    question: "How soon can I drive on new concrete?",
    answer: "We recommend waiting at least 7 days before driving a passenger vehicle on new concrete, and 14 days for heavier vehicles. Concrete reaches approximately 70% of its design strength at 7 days and full strength at 28 days. Walking on new concrete is safe after 24-48 hours. We'll provide specific timing based on weather conditions at the time of your pour."
  },
  {
    question: "What is stamped concrete, and how does it compare to pavers?",
    answer: "Stamped concrete is poured concrete that's textured and colored to resemble brick, stone, slate, or other materials. Compared to pavers, stamped concrete is typically 25-30% less expensive, has no weeds growing between joints, doesn't shift or settle unevenly, and requires less maintenance. Pavers have the advantage of easier individual repair. Both are excellent choices — the best option depends on your aesthetic preference and budget."
  },
  {
    question: "How much does a concrete driveway cost in McHenry County?",
    answer: "A standard concrete driveway in McHenry and Lake County costs $8-$14 per square foot for plain concrete. Stamped or decorative concrete runs $12-$20 per square foot. A typical two-car driveway (600-800 sq ft) costs $5,000-$11,000 depending on size, thickness, and finish. We provide free on-site estimates with exact pricing."
  },
  {
    question: "Do you pour concrete in cold weather?",
    answer: "We can pour concrete when temperatures are above 40°F and rising, but cold weather requires special precautions — hot water in the mix, insulated blankets over fresh concrete, and extended curing time. We avoid pouring when temperatures are expected to drop below freezing within 24 hours. Our season typically runs April through November, though mild winters allow earlier starts and later finishes."
  },
  {
    question: "What is air-entrained concrete, and why does it matter?",
    answer: "Air-entrained concrete contains billions of microscopic air bubbles (typically 5-7% air content) that give water room to expand when it freezes inside the concrete. Without air entrainment, freezing water creates internal pressure that causes surface scaling and spalling. In Northern Illinois with 80+ freeze-thaw cycles per year, air entrainment is absolutely essential — we never pour exterior concrete without it."
  },
  {
    question: "How do you prepare the ground before pouring concrete?",
    answer: "Proper base preparation is critical. We excavate to the required depth, remove organic material and soft soil, install 4-6 inches of compacted Class 5 gravel, compact it with a plate compactor to achieve proper density, verify grade for drainage, and install forms at the correct elevation. Poor base preparation is the #1 cause of concrete failure — we never skip this step."
  },
  {
    question: "Should I seal my concrete driveway?",
    answer: "Yes. We recommend sealing exterior concrete 30 days after pouring and resealing every 2-3 years. A penetrating silane/siloxane sealer protects against water absorption, road salt damage, and freeze-thaw deterioration. It also helps prevent staining from oil and other fluids. Sealing is one of the most cost-effective ways to extend the life of your concrete."
  },
  {
    question: "What causes concrete to scale and flake on the surface?",
    answer: "Surface scaling is usually caused by inadequate air entrainment, applying deicing salts to concrete less than one year old, finishing the surface while bleed water is still present, or insufficient curing. In Northern Illinois, the most common cause is using non-air-entrained concrete for exterior applications. We use properly air-entrained mixes and educate customers on first-year salt restrictions."
  },
  {
    question: "Can cracked concrete be repaired, or does it need replacement?",
    answer: "It depends on the type and severity. Hairline shrinkage cracks can be sealed to prevent water infiltration. Wider cracks (over 1/4 inch) may indicate structural issues and often need section replacement. Settled or heaved slabs can sometimes be mudjacked or foam-lifted. Extensively deteriorated concrete with scaling, spalling, or multiple structural cracks typically needs full replacement. We assess honestly and recommend the most cost-effective solution."
  },
  {
    question: "What is the difference between concrete and cement?",
    answer: "Cement is an ingredient in concrete — it's the powder (Portland cement) that acts as the binding agent. Concrete is the finished product: a mixture of cement, water, sand (fine aggregate), and gravel (coarse aggregate). When people say 'cement driveway,' they actually mean 'concrete driveway.' The cement typically makes up only 10-15% of the concrete mix by volume."
  },
  {
    question: "How do you ensure proper drainage on a concrete patio or driveway?",
    answer: "We grade all flatwork with a minimum 1/4-inch per foot slope away from structures. For patios adjacent to homes, this means water flows away from the foundation. For driveways, we ensure water drains to the street or designated drainage areas. We also consider the overall property grading and can install channel drains where needed to prevent water pooling."
  },
  {
    question: "What reinforcement do you use in concrete?",
    answer: "We use a combination of fiber mesh reinforcement (polypropylene fibers mixed into the concrete) and welded wire mesh (WWF) for residential flatwork. For heavier applications like commercial slabs and loading docks, we use rebar on specified centers. Reinforcement doesn't prevent cracking — it holds cracks tight so they don't widen and keeps the slab sections together if movement occurs."
  },
  {
    question: "How long does it take to pour a concrete driveway?",
    answer: "A typical residential driveway takes 1-2 days for preparation (excavation, gravel base, forming) and 1 day for the concrete pour. The total project is usually 2-3 days of on-site work. After pouring, concrete needs 7 days before vehicle traffic. The timeline can extend in challenging weather or for complex designs like stamped concrete, which requires additional finishing time."
  },
  {
    question: "Can you pour concrete over existing concrete?",
    answer: "In some cases, yes — but it's not always the best approach. An overlay (typically 2-4 inches) can work if the existing slab is structurally sound, level, and well-bonded to its base. If the existing concrete is cracked, settled, or deteriorated, the overlay will reflect those problems. We typically recommend removal and replacement for the best long-term result, but we'll assess your specific situation honestly."
  },
  {
    question: "What is exposed aggregate concrete?",
    answer: "Exposed aggregate is a decorative concrete finish where the surface cement paste is washed away to reveal the natural stone aggregate beneath. It creates a textured, slip-resistant surface with a natural stone appearance. It's popular for patios, pool decks, and walkways. We can use various aggregate colors and sizes to achieve different looks, from subtle earth tones to dramatic contrasts."
  },
  {
    question: "How do expansion joints work in concrete?",
    answer: "Expansion joints (also called isolation joints) are placed where concrete meets other structures — walls, garage floors, existing slabs, or utility penetrations. They're filled with compressible material that allows the concrete to expand and contract with temperature changes without cracking or damaging adjacent structures. Control joints (saw cuts) serve a different purpose — they create weakened planes where the concrete can crack in straight, controlled lines."
  },
  {
    question: "Is concrete better than asphalt for driveways?",
    answer: "In Northern Illinois, concrete typically outlasts asphalt by 10-15 years. Concrete handles freeze-thaw cycles better, doesn't soften in extreme heat, holds up better under heavy vehicles, and requires less maintenance. Asphalt costs less upfront (about 30-40% less) but needs sealing every 2-3 years and has a shorter lifespan. Over a 30-year period, concrete is usually the better investment."
  },
  {
    question: "What happens if it rains right after concrete is poured?",
    answer: "Light rain on concrete that has already been finished and started to set (1-2 hours after finishing) is usually not a problem. However, heavy rain on fresh, unfinished concrete can wash out cement paste, damage the surface finish, and weaken the slab. We monitor weather forecasts carefully and have rain protection plans in place. If conditions are risky, we'll reschedule rather than risk your investment."
  },
  {
    question: "Can you match existing concrete color for a repair or addition?",
    answer: "We do our best to match, but perfect color matching with existing concrete is extremely difficult because concrete changes color as it ages, weathers, and absorbs stains. New concrete is always lighter initially. We can use integral color additives or stains to get closer to the existing shade, but there will typically be some visible difference until the new section weathers over 1-2 years."
  },
  {
    question: "Do you install concrete sidewalks and walkways?",
    answer: "Yes. We pour residential and commercial sidewalks, walkways, and paths in standard broom finish, stamped, or exposed aggregate. Residential sidewalks are typically 4 inches thick on a compacted gravel base. We ensure proper ADA-compliant slopes and cross-slopes for commercial applications. Sidewalk work includes proper forming, drainage grading, and control joint placement."
  },
  {
    question: "Do you offer financing for concrete projects?",
    answer: "Yes — we offer financing options for larger concrete projects to help fit the investment into your budget. Whether it's a new driveway, patio, garage floor, or commercial concrete work, we can discuss flexible payment plans during your free estimate. Contact us to learn about current financing terms and see if your project qualifies."
  }
];

const masonryFaqItems = [
  {
    question: "What is tuckpointing, and when does my building need it?",
    answer: "Tuckpointing is the process of removing deteriorated mortar from brick joints and replacing it with fresh mortar. Your building needs tuckpointing when mortar joints are crumbling, recessed more than 1/4 inch, cracked, or missing entirely. In Northern Illinois, mortar joints typically need attention every 25-30 years. Catching deterioration early with spot repairs is far less expensive than waiting until entire walls need repointing."
  },
  {
    question: "How long does tuckpointing last?",
    answer: "Quality tuckpointing repair lasts 25-30 years in Northern Illinois conditions when performed correctly — proper mortar removal depth (minimum 3/4 inch), correct mortar mix for the brick type, and professional joint finishing. Tuckpointing done with shortcuts (shallow mortar removal, wrong mix) may fail within 5-10 years. Walls with severe weather exposure (north-facing, near downspouts) may need attention sooner."
  },
  {
    question: "What causes brick to crack or spall?",
    answer: "Spalling (where the brick face flakes off) is primarily caused by water absorption combined with freeze-thaw cycles. Water enters through the brick face or failed mortar joints, freezes and expands, and breaks off the surface layer. Other causes include using the wrong mortar type (too hard for the brick), sandblasting damage, and salt exposure. Once spalling starts, the damaged brick absorbs even more water, accelerating deterioration."
  },
  {
    question: "Can you match the mortar color on my old brick building?",
    answer: "Yes — mortar color matching is one of our specialties. We custom-blend mortar using different cement types, sand colors, and pigments to match your existing joints. We test samples against your building before starting the full job. Original mortar color can vary due to aging and weathering, so we match the current appearance rather than what it looked like when new."
  },
  {
    question: "What is efflorescence, and is it harmful?",
    answer: "Efflorescence is the white, powdery deposit that appears on brick and stone surfaces. It's caused by water-soluble salts in the masonry migrating to the surface as moisture evaporates. While efflorescence itself is cosmetic, it indicates that moisture is moving through your masonry — which can cause freeze-thaw damage. We treat the root cause (failed mortar joints, missing flashing, drainage issues) rather than just cleaning the surface."
  },
  {
    question: "How much does chimney repair cost?",
    answer: "Chimney repair costs vary widely based on the work needed. Minor tuckpointing runs $800-$2,500. Crown repair costs $300-$800. Flashing repair is $400-$1,200. A full chimney rebuild above the roofline typically costs $3,000-$8,000+. We provide free chimney inspections and detailed estimates. Many chimney problems are visible from the ground — crumbling mortar, leaning, missing cap — but a close-up inspection often reveals additional issues."
  },
  {
    question: "What is a lintel, and why do they fail?",
    answer: "A lintel is the structural support above a window or door opening — usually a steel angle iron in brick buildings. Lintels fail when moisture enters, causing the steel to rust and expand. This expansion pushes the brickwork above, creating the characteristic step-crack pattern above windows. Failed lintels are one of the most common masonry problems on buildings 30+ years old in Northern Illinois. Replacement involves removing brick above the opening, installing a new galvanized or stainless steel lintel, and rebuilding the brickwork."
  },
  {
    question: "Can you repair a bowing or leaning brick wall?",
    answer: "Yes, depending on severity. Walls bowing less than 1 inch can often be stabilized with helical wall ties or carbon fiber reinforcement. Walls bowing 1-3 inches may need steel bracing or wall anchor systems. Severely bowed walls (over 3 inches) typically require partial or complete rebuild. The cause of the bowing (lateral soil pressure, water damage, foundation settlement) must be addressed to prevent recurrence."
  },
  {
    question: "Is it normal for old brick buildings to have cracks?",
    answer: "Small hairline cracks in mortar joints are common and usually cosmetic. However, wider cracks, step-crack patterns, horizontal cracks, or cracks that are getting larger indicate structural issues. Step cracks above windows suggest lintel failure. Horizontal cracks in foundation walls indicate lateral pressure. Diagonal cracks often indicate settlement. Any crack wider than 1/4 inch or showing active movement should be professionally evaluated."
  },
  {
    question: "What type of mortar should be used for tuckpointing?",
    answer: "The mortar type must match the hardness of your brick. Older, softer brick (pre-1920s) requires a softer lime-based mortar (Type O or Type K). Using modern Portland cement mortar (Type N or S) on soft brick will cause the brick to crack and spall because the mortar is harder than the brick. For most residential buildings built after 1950, Type N mortar is appropriate. We always assess the brick hardness before selecting mortar type."
  },
  {
    question: "How do you protect my landscaping during masonry work?",
    answer: "We lay drop cloths and protective tarps over plants, flowerbeds, and hardscaping adjacent to work areas. Scaffolding feet get plywood pads to prevent lawn damage. We clean debris daily and perform a thorough final cleanup including power washing mortar splatter from adjacent surfaces. If any damage occurs despite precautions, we make it right."
  },
  {
    question: "What is the difference between brick veneer and solid brick?",
    answer: "Solid brick (or structural brick) walls are two or more wythes of brick that bear the building's structural load — common in buildings built before 1960. Brick veneer is a single layer of brick applied over a wood or steel-framed wall — it's decorative and weather protection only, not structural. The repair approach differs: solid brick repairs may be structural, while veneer repairs focus on weather-tightness and appearance."
  },
  {
    question: "Can you add brick veneer to an existing building?",
    answer: "Yes. Brick veneer can be added to existing buildings to change the appearance, improve insulation, and reduce maintenance. The process requires adequate foundation support (an existing ledge or new footer), proper ties to the existing wall, a 1-inch air gap with weep holes for moisture drainage, and flashing at transitions. We assess the existing structure to confirm it can support the additional weight."
  },
  {
    question: "How do you repair a damaged stone wall or stone veneer?",
    answer: "Stone wall repair depends on the type of damage. Deteriorated mortar joints get tuckpointed with mortar that matches the original in color and profile. Cracked or broken stones are replaced with matching material — we source from regional quarries and salvage yards. Displaced stones are reset with fresh mortar. For structural stone walls, we ensure repairs maintain the wall's load-bearing integrity."
  },
  {
    question: "What causes mortar to deteriorate faster in some areas?",
    answer: "Mortar deteriorates faster in areas with higher moisture exposure. Common problem spots include: areas below leaking gutters or downspouts, north-facing walls that stay damp longer, parapets and chimney tops exposed to rain from all sides, areas near ground level exposed to splash-back and salt, and walls adjacent to sprinkler systems. Addressing drainage and moisture sources extends mortar life significantly."
  },
  {
    question: "Do you do masonry work on historic buildings?",
    answer: "Yes. Historic masonry requires specialized knowledge — softer lime-based mortars, careful brick matching, and techniques that preserve the building's character. Using the wrong mortar on historic brick causes irreversible damage. We've worked on buildings dating back to the early 1900s across McHenry and Lake County, always using historically appropriate materials and methods."
  },
  {
    question: "How do I know if my foundation needs masonry repair?",
    answer: "Signs include: stair-step cracks in block or brick foundation walls, horizontal cracks (indicating lateral soil pressure), mortar joints that are crumbling or missing, water seeping through joints, and white efflorescence deposits. Block foundations are especially vulnerable because each mortar joint is a potential entry point for water. We assess severity honestly — some foundation issues are cosmetic while others require immediate structural attention."
  },
  {
    question: "What is masonry waterproofing, and do I need it?",
    answer: "Masonry waterproofing involves applying a penetrating sealant (typically silane/siloxane) that blocks water absorption while allowing the masonry to breathe and release moisture vapor. It's recommended for all exterior brick after tuckpointing repair, chimney restoration, and on buildings with recurring efflorescence or moisture problems. Waterproofing extends mortar and brick life significantly in Northern Illinois's wet climate."
  },
  {
    question: "Can crumbling concrete block foundation walls be repaired?",
    answer: "Yes, in most cases. Options include: tuckpointing deteriorated mortar joints, parging (applying a cement coating) over damaged block faces, carbon fiber reinforcement for bowing walls, and partial wall replacement for severely deteriorated sections. The repair method depends on the extent of damage, whether the wall is bowing, and the water situation. We assess all factors before recommending a solution."
  },
  {
    question: "What is parging, and when is it needed?",
    answer: "Parging is a thin coat of cement-based mortar applied over block or stone foundation walls to protect against moisture and improve appearance. It's commonly needed on exposed foundation walls above grade, basement walls showing deterioration, and block walls where individual units are degrading. Parging is not a structural repair — it's a protective and cosmetic coating. For structural issues, deeper repairs are needed first."
  },
  {
    question: "How do you handle masonry around windows and doors?",
    answer: "Window and door openings are the most vulnerable areas in masonry walls because they concentrate stress and have more joints. We pay special attention to lintels (structural support above), sills (sloped to shed water), jambs (sides of the opening), and caulk joints between masonry and frames. When replacing lintels, we rebuild the brickwork above with proper mortar and ensure flashing directs water outward."
  },
  {
    question: "Is sandblasting safe for cleaning brick?",
    answer: "No — sandblasting damages brick by removing the hard outer fire skin, exposing the softer interior to moisture and accelerated deterioration. We use chemical cleaning, low-pressure water washing, or controlled media blasting (with gentler materials at lower pressure) depending on the brick type and the substance being removed. The right cleaning method preserves the brick while effectively removing stains, paint, and biological growth."
  },
  {
    question: "How do you handle drainage issues that affect masonry?",
    answer: "Many masonry problems are actually drainage problems. We identify and address issues like missing or damaged gutters and downspouts directing water onto walls, negative grading that pools water against foundations, missing flashing at roof-to-wall transitions, and inadequate weep holes in veneer walls. Fixing drainage issues before or during masonry repair prevents the same damage from recurring."
  },
  {
    question: "What is a masonry wall tie, and why are they important?",
    answer: "Wall ties are metal connectors that secure brick veneer to the structural wall behind it. In older buildings, ties can corrode and fail, causing the veneer to separate and bulge outward — a serious safety hazard. Signs of failed wall ties include bulging or bowing veneer, cracking at regular intervals, and hollow sounds when tapping the brick. We install new helical or mechanical ties to resecure the veneer to the structure."
  },
  {
    question: "Do you offer financing for masonry projects?",
    answer: "Yes — we offer financing options for larger masonry projects like full brick restoration, commercial tuckpointing, foundation repair, and chimney rebuilds. We understand these can be significant investments, so we provide flexible payment plans to help you get the work done now rather than deferring repairs that will only get more expensive. Ask about financing when you schedule your free estimate."
  }
];

const expertFaqItems = [
  {
    question: "How do I know if my lintel needs replacement?",
    answer: "Look for three warning signs above your windows and doors: (1) Horizontal or stair-step cracks in the brick starting at the corners of the opening and radiating upward, (2) A visible gap between the brick and the steel angle iron above the window — this means the lintel has dropped, and (3) Rust staining or rust streaks running down from above the window frame. When a steel lintel rusts, it expands up to 10 times its original volume, pushing the bricks above it upward and outward. In McHenry and Lake County buildings over 30 years old, lintel failure is one of the most common structural masonry problems we repair. If you see any of these signs, the lintel should be evaluated immediately — a collapsing lintel can drop an entire section of brick wall above a window."
  },
  {
    question: "Can you pour concrete in 40-degree weather?",
    answer: "Yes, but with specific cold-weather precautions that add cost and complexity. At 40°F, concrete sets and gains strength much more slowly — roughly twice as long as at 70°F. We use hot water in the mix (140-180°F) to raise the initial concrete temperature, add non-chloride accelerators to speed setting time, and cover fresh concrete with insulated curing blankets for a minimum of 72 hours. We never pour when the temperature is below 40°F and falling, or when overnight lows are forecast below 25°F. The concrete must reach a minimum compressive strength of 500 PSI before it's exposed to a freeze cycle, or it will suffer permanent internal damage. Our season in Northern Illinois typically runs April through November, but we'll extend into December for emergency work if conditions allow."
  },
  {
    question: "Why is my concrete driveway flaking and peeling after only 2 years?",
    answer: "Premature surface flaking (called scaling) in Northern Illinois is almost always caused by one of three things: (1) The concrete was not air-entrained — without the microscopic air bubbles that absorb freeze-thaw expansion pressure, the surface breaks apart after just a few winters. (2) The concrete was finished too early — when a finisher works the surface while bleed water is still present, that excess water gets sealed into the surface layer, creating a weak zone that freezes and pops off. (3) De-icing salt was applied in the first winter before the concrete fully cured. Properly specified and installed concrete with 5-7% air entrainment should not scale in our climate. If your 2-year-old driveway is flaking, it was likely poured with the wrong mix or finished incorrectly — and unfortunately, the only lasting fix is a bonded overlay or full section replacement."
  },
  {
    question: "What's the difference between tuckpointing and repointing?",
    answer: "In the masonry trade, tuckpointing and repointing are often used interchangeably, but they have different technical meanings. Repointing is the broader term — it means removing deteriorated mortar from brick joints and replacing it with fresh mortar. Tuckpointing is a specific decorative technique where two colors of mortar are used: a base mortar that matches the brick color fills the joint, and then a thin line of contrasting (usually white) lime putty is pressed into the center to create the illusion of very fine, precise joints. In everyday conversation in McHenry and Lake County, most people say 'tuckpointing' when they mean repointing — and that's fine. What matters is the quality of the work: grinding out old mortar to a minimum ¾-inch depth, using the correct mortar type for your brick era, and tooling the joints properly to shed water."
  },
  {
    question: "How do I know if my chimney needs a rebuild vs. just repair?",
    answer: "A chimney needs a full rebuild when the structural integrity is compromised — meaning the bricks themselves are failing, not just the mortar between them. Repair (tuckpointing + crown/cap work) is appropriate when the bricks are still solid and only the mortar joints are deteriorated. You need a rebuild when: (1) More than 30% of the brick faces are spalled (flaking off), exposing the soft core, (2) The chimney is visibly leaning or separating from the house, (3) Bricks are crumbling or can be pulled out by hand, or (4) The interior flue tiles are cracked or collapsed. Most chimney repairs in Lake County involve tuckpointing the upper courses, installing a new crown, and adding a stainless steel cap — that's typically $1,500-$3,500. A full rebuild above the roofline runs $4,000-$10,000+ depending on height and complexity."
  },
  {
    question: "Why do I see white powder on my brick walls?",
    answer: "That white, chalky deposit is called efflorescence — it's water-soluble mineral salts (primarily calcium carbonate) being carried to the brick surface by moisture moving through the wall. Efflorescence itself is harmless and can be cleaned with a mild acid wash or stiff brush. However, it's a warning sign: it means water is actively migrating through your masonry. The source could be deteriorated mortar joints letting rain in, missing or failed flashing directing water into the wall, rising damp from inadequate foundation drainage, or blocked weep holes in veneer walls. Cleaning the efflorescence without fixing the moisture source is treating the symptom, not the disease. We identify and repair the water entry point first, then clean the deposits. In Northern Illinois, persistent efflorescence that's ignored leads to freeze-thaw spalling of the brick face within 3-5 winters."
  },
  {
    question: "Is it worth repairing a cracked foundation, or should I sell the house?",
    answer: "In nearly all cases, repair is significantly cheaper than the hit you'd take selling a house with a disclosed foundation problem. Buyers in McHenry and Lake County routinely discount offers by $20,000-$50,000+ for unresolved foundation issues — far more than most repairs actually cost. A typical crack injection runs $500-$1,500. Carbon fiber reinforcement for a bowing wall costs $4,000-$8,000. Even comprehensive waterproofing with drain tile rarely exceeds $15,000. After a professional repair with documentation, the issue is resolved — and the repair itself can be presented as a selling point. The only scenario where we'd suggest selling before repair is if the foundation has catastrophic failure (complete wall collapse or severe structural compromise) requiring $50,000+ reconstruction."
  },
  {
    question: "How do I stop water from leaking into my basement through the block walls?",
    answer: "Block foundation walls leak because each mortar joint is a potential water entry point, and the hollow cores of the blocks can channel water downward once it penetrates. The fix depends on severity. For minor seepage at a few joints, we tuckpoint the deteriorated mortar joints with Type S high-strength mortar and apply a waterproof parging coat. For moderate leaking during heavy rain, interior crack injection and a drainage system (interior perimeter drain tile connected to a sump pump) is typically the most cost-effective solution. For severe, chronic water intrusion, exterior waterproofing is the gold standard — we excavate to the footing, repair any damaged mortar joints, apply a rubber membrane waterproofing system, install new exterior drain tile, and backfill with washed gravel. We always address the surface drainage first (gutters, grading, downspout extensions) because 60-70% of basement water problems are actually surface water problems."
  },
  {
    question: "Should I use salt or sand on my new concrete driveway in winter?",
    answer: "For the first winter after a concrete pour, use sand only — no salt of any kind. New concrete hasn't reached its maximum freeze-thaw resistance yet, and de-icing salt creates an aggressive salt scaling environment that can permanently damage the surface. After the first winter, you can use calcium chloride or magnesium chloride-based de-icers sparingly. Never use rock salt (sodium chloride) or ammonium-based products — they're significantly more damaging to concrete surfaces. The safest long-term approach is to apply sand or kitty litter for traction and let the sun do the melting. If you must use chemical de-icers after the first year, apply them lightly and rinse the surface when spring arrives. A properly sealed concrete driveway with 5-7% air entrainment handles de-icing salts far better than unsealed surfaces."
  },
  {
    question: "What causes stair-step cracks in brick walls, and are they serious?",
    answer: "Stair-step cracks follow the mortar joints in a diagonal pattern and are caused by differential settlement — one part of the foundation sinking more than another. In McHenry and Lake County, this is usually caused by our expansive clay soils swelling when wet and shrinking when dry, creating uneven support beneath the foundation. The seriousness depends on the crack width and whether it's still moving. Hairline stair-step cracks (less than 1/16 inch) that haven't changed in years are typically cosmetic — we monitor them and tuckpoint when needed. Cracks wider than ¼ inch, cracks that are widening over time, or cracks accompanied by wall bulging indicate active settlement that requires structural repair (helical piers, underpinning, or soil stabilization) before the masonry is repaired. We install crack monitors during our initial inspection to measure movement over 2-4 weeks before recommending a repair approach."
  }
];

const allFaqItems = [
  ...concreteFaqItems.map(item => ({ ...item, category: "concrete" as const })),
  ...masonryFaqItems.map(item => ({ ...item, category: "masonry" as const })),
  ...expertFaqItems.map(item => ({ ...item, category: "expert" as const })),
];

export default function FAQ() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"all" | "expert" | "concrete" | "masonry">("all");

  const _filteredFaqs = activeTab === "all" ? allFaqItems : allFaqItems.filter(f => f.category === activeTab);

  return (
    <div className="min-h-screen bg-concrete-pattern font-sans text-foreground">
      <SEO
        title="Masonry & Concrete FAQ in McHenry, IL"
        description="Masonry & concrete FAQ for McHenry & Lake County, IL. 50+ answers on driveways, tuckpointing, brick repair & foundations from RCC. Call (224) 441-5284 for help."
        canonical="/faq"
        faqItems={allFaqItems}
      />

      <section className="relative pt-20 pb-32 md:pt-28 md:pb-36 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-primary/30"></div>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-20">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-bold mb-6 tracking-wide shadow-lg">
              <HardHat className="h-4 w-4" />
              Expert Answers
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 drop-shadow-lg">
              Frequently Asked <span className="text-primary">Questions</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-200 mb-4 max-w-2xl mx-auto font-medium drop-shadow">
              62 expert answers to the most common questions about concrete and masonry services in Northern Illinois — written by the team at RCC Masonry & Concrete.
            </p>
          </div>
        </div>
      </section>

      <TrustBar variant="light" />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {[
              { key: "all" as const, label: "All Questions (62)" },
              { key: "expert" as const, label: "Expert Q&A (10)" },
              { key: "concrete" as const, label: "Concrete (26)" },
              { key: "masonry" as const, label: "Masonry (26)" },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => { setActiveTab(tab.key); setExpandedFaq(null); }}
                className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all ${activeTab === tab.key ? "bg-primary text-white shadow-md" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                data-testid={`btn-faq-tab-${tab.key}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(activeTab === "all" || activeTab === "expert") && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-primary/10 p-2.5 rounded-full">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900">Expert Q&A</h2>
                  <p className="text-sm text-slate-500 mt-1">Hard-hitting questions answered by our 15+ year masonry & concrete team</p>
                </div>
              </div>
              <div className="space-y-3">
                {expertFaqItems.map((item, i) => {
                  const globalIndex = 200 + i;
                  return (
                    <div key={globalIndex} className="border border-primary/20 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-primary/[0.02]">
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === globalIndex ? null : globalIndex)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-primary/5 transition-colors"
                        data-testid={`btn-faq-toggle-${globalIndex}`}
                      >
                        <h3 className="font-bold text-slate-900 pr-4">{item.question}</h3>
                        <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform ${expandedFaq === globalIndex ? "rotate-180" : ""}`} />
                      </button>
                      {expandedFaq === globalIndex && (
                        <div className="px-6 py-4 bg-slate-50 border-t border-primary/10">
                          <p className="text-slate-700 leading-relaxed">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab !== "masonry" && activeTab !== "expert" && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-primary/10 p-2.5 rounded-full">
                  <Layers className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900">Concrete Questions</h2>
              </div>
              <div className="space-y-3">
                {concreteFaqItems.map((item, i) => {
                  const globalIndex = i;
                  return (
                    <div key={globalIndex} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === globalIndex ? null : globalIndex)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
                        data-testid={`btn-faq-toggle-${globalIndex}`}
                      >
                        <h3 className="font-bold text-slate-900 pr-4">{item.question}</h3>
                        <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform ${expandedFaq === globalIndex ? "rotate-180" : ""}`} />
                      </button>
                      {expandedFaq === globalIndex && (
                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                          <p className="text-slate-700 leading-relaxed">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab !== "concrete" && activeTab !== "expert" && (
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-8">
                <div className="bg-primary/10 p-2.5 rounded-full">
                  <HardHat className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-slate-900">Masonry Questions</h2>
              </div>
              <div className="space-y-3">
                {masonryFaqItems.map((item, i) => {
                  const globalIndex = 100 + i;
                  return (
                    <div key={globalIndex} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <button
                        onClick={() => setExpandedFaq(expandedFaq === globalIndex ? null : globalIndex)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between bg-white hover:bg-slate-50 transition-colors"
                        data-testid={`btn-faq-toggle-${globalIndex}`}
                      >
                        <h3 className="font-bold text-slate-900 pr-4">{item.question}</h3>
                        <ChevronDown className={`h-5 w-5 text-primary shrink-0 transition-transform ${expandedFaq === globalIndex ? "rotate-180" : ""}`} />
                      </button>
                      {expandedFaq === globalIndex && (
                        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                          <p className="text-slate-700 leading-relaxed">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-12 p-8 bg-primary/10 border border-primary/20 rounded-xl text-center">
            <h3 className="text-xl font-bold text-foreground mb-3">Don't See Your Question?</h3>
            <p className="text-slate-600 mb-6">Call us directly — we're happy to answer any questions about your concrete or masonry project.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8 h-12" asChild>
                <a href="tel:224-441-5284" data-testid="btn-faq-call">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (224) 441-5284
                </a>
              </Button>
              <Button variant="outline" className="font-bold px-8 h-12" asChild>
                <a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" data-testid="btn-faq-contact">
                  Get a Free Estimate
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FinancingBanner variant="compact" />

      <section className="py-16 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-2xl font-black text-slate-900 mb-8 font-heading text-center">Explore Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Masonry Services</h3>
              <ul className="space-y-2">
                <li><Link href="/masonry-services" className="text-slate-600 hover:text-primary transition-colors">All Masonry Services</Link></li>
                <li><Link href="/tuckpointing" className="text-slate-600 hover:text-primary transition-colors">Tuckpointing</Link></li>
                <li><Link href="/chimney-repair" className="text-slate-600 hover:text-primary transition-colors">Chimney Repair</Link></li>
                <li><Link href="/brick-building-repair" className="text-slate-600 hover:text-primary transition-colors">Brick Building Repair</Link></li>
                <li><Link href="/foundation-repair" className="text-slate-600 hover:text-primary transition-colors">Foundation Repair</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Concrete Services</h3>
              <ul className="space-y-2">
                <li><Link href="/concrete-services" className="text-slate-600 hover:text-primary transition-colors">All Concrete Services</Link></li>
                <li><Link href="/driveways-patios" className="text-slate-600 hover:text-primary transition-colors">Driveways & Patios</Link></li>
                <li><Link href="/stamped-concrete" className="text-slate-600 hover:text-primary transition-colors">Stamped Concrete</Link></li>
                <li><Link href="/garage-floors" className="text-slate-600 hover:text-primary transition-colors">Garage Floors</Link></li>
                <li><Link href="/concrete-repair" className="text-slate-600 hover:text-primary transition-colors">Concrete Repair</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-primary mb-3 text-sm uppercase tracking-wider">Get Started</h3>
              <ul className="space-y-2">
                <li><a href={QUOTE_FORM_URL} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-primary transition-colors">Get a Free Estimate</a></li>
                <li><Link href="/" className="text-slate-600 hover:text-primary transition-colors">RCC Masonry & Concrete Home</Link></li>
                <li><Link href="/testimonials" className="text-slate-600 hover:text-primary transition-colors">Read Customer Reviews</Link></li>
                <li><Link href="/projects" className="text-slate-600 hover:text-primary transition-colors">View Our Project Portfolio</Link></li>
                <li><Link href="/blog" className="text-slate-600 hover:text-primary transition-colors">Read Our Blog</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
