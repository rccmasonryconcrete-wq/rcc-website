export interface BuildStandardCopy {
  intro: string;
  mix: { title: string; body: string };
  reinforcement: { title: string; body: string };
  subBase: { title: string; body: string };
}

export const buildStandardData: Record<string, BuildStandardCopy> = {
  "concrete-services": {
    intro:
      "Every slab we pour in McHenry and Lake County follows the same engineering standard — no shortcuts, no substitutions. Here's exactly what goes into an RCC pour.",
    mix: {
      title: "4,000 PSI Air-Entrained Mix",
      body: "Northern Illinois puts concrete through 25–30 freeze-thaw cycles every year. We pour 4,000 PSI air-entrained concrete as our residential baseline — the microscopic air bubbles give freezing water room to expand without fracturing the slab, and the higher cement content resists surface scaling from de-icing salts.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar on Chairs",
      body: "We set #4 Grade 60 rebar on chairs so it stays in the lower third of the slab — where tensile stress actually concentrates when soil shifts beneath it. Cheap wire mesh is usually 'pulled up' by hand during the pour and ends up at random heights or flat on the sub-base, where it does almost nothing to stop cracks from spreading.",
    },
    subBase: {
      title: "Compacted CA-6 Limestone Sub-Base",
      body: "Concrete is only as good as what's under it. We excavate to proper depth, place 4–6 inches of CA-6 crushed limestone, and compact it in lifts. Where we find heavy clay sub-grade — common across McHenry County — we treat and stabilize it first, because untreated clay swells and shrinks with moisture and is the #1 cause of differential settlement.",
    },
  },
  "driveways-patios": {
    intro:
      "A driveway or patio fails from the bottom up. That's why our build standard covers everything you'll never see once the concrete is finished.",
    mix: {
      title: "4,000 PSI Air-Entrained Concrete",
      body: "Your driveway takes plowing, de-icing salt, and 25–30 freeze-thaw cycles each Northern Illinois winter. Our standard driveway and patio mix is 4,000 PSI with air entrainment — entrained air pockets absorb the expansion of freezing water so the surface doesn't scale, pit, or spall after a few winters.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar, Set on Chairs",
      body: "We place #4 Grade 60 rebar on chairs in the lower third of the slab, where tension develops when a wheel load or shifting soil tries to bend the concrete. Contractors who throw wire mesh on the ground and 'hook it up' mid-pour leave the steel wherever it lands — usually too low or too inconsistent to arrest a crack.",
    },
    subBase: {
      title: "4–6 Inches of Compacted CA-6",
      body: "Before any concrete arrives, we excavate to grade and build a 4–6 inch base of compacted CA-6 crushed limestone. On heavy clay lots — most of McHenry and Lake County — we treat the sub-grade so seasonal moisture swings can't heave or settle the slab unevenly.",
    },
  },
  "stamped-concrete": {
    intro:
      "Decorative concrete has to survive the same winters as plain gray flatwork. Under every stamped surface we install is the same engineered structure.",
    mix: {
      title: "Air-Entrained High-Strength Mix",
      body: "Stamped work starts at our 4,000 PSI air-entrained baseline and steps up to 4,500 PSI where the pattern or exposure calls for it. Air entrainment matters even more on decorative surfaces — Northern Illinois's 25–30 annual freeze-thaw cycles will flake an unprotected stamped finish long before the slab itself fails.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar in the Lower Third",
      body: "A crack through a stamped pattern can't be patched invisibly, so we don't gamble on reinforcement. #4 Grade 60 rebar sits on chairs in the lower third of the slab where tensile forces concentrate — unlike wire mesh, which gets stepped on and pulled up during the pour and rarely ends up where it can actually work.",
    },
    subBase: {
      title: "Engineered CA-6 Base Preparation",
      body: "We excavate to proper depth and compact 4–6 inches of CA-6 crushed limestone before forming. Clay-heavy sub-grades get treated first — differential settlement that would be a hairline crack in plain concrete becomes an obvious, pattern-breaking flaw in stamped work.",
    },
  },
  "garage-floors": {
    intro:
      "A garage slab carries vehicles year-round and drips road salt all winter. Our build standard is designed for exactly that duty cycle.",
    mix: {
      title: "4,000 PSI Air-Entrained Concrete",
      body: "We pour garage floors at 4,000 PSI with air entrainment. Salt-laden slush dripping off your car is one of the harshest exposures concrete faces in Northern Illinois — combined with 25–30 freeze-thaw cycles a year, a standard 3,000 PSI mix will scale and pit within a few seasons.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar on Chairs",
      body: "Point loads from jack stands and vehicle wheels put the bottom of a garage slab in tension. We support #4 Grade 60 rebar on chairs in the lower third of the slab so it resists those forces where they occur. Wire mesh lifted by hand during the pour settles at unpredictable depths and can't be counted on.",
    },
    subBase: {
      title: "Compacted CA-6 Over Treated Sub-Grade",
      body: "Every garage floor sits on 4–6 inches of compacted CA-6 crushed limestone. If excavation exposes heavy clay — the default soil in much of McHenry County — we treat it before placing base rock, because a slab poured over moving clay will crack no matter how good the concrete is.",
    },
  },
  "pool-decks": {
    intro:
      "Pool decks live in the wettest, most freeze-prone environment on your property. Our build standard is engineered for constant water exposure.",
    mix: {
      title: "4,000 PSI Air-Entrained Mix",
      body: "Splash-out and rain keep a pool deck saturated, then Northern Illinois freezes it 25–30 times a year. We pour 4,000 PSI air-entrained concrete so trapped water has room to expand inside the entrained air voids instead of fracturing the surface into scaling and pop-outs.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar, Properly Chaired",
      body: "We chair #4 Grade 60 rebar in the lower third of the deck slab, where tensile stress concentrates as soil moisture shifts around the pool shell. Wire mesh pulled up during a pour ends up wherever a boot last stepped on it — which is why mesh-reinforced decks crack around coping and skimmers.",
    },
    subBase: {
      title: "CA-6 Base With Drainage-Aware Grading",
      body: "Pool excavation backfill settles for years, so sub-base prep matters double here. We compact 4–6 inches of CA-6 crushed limestone over corrected sub-grade, treating heavy clay where we find it, and grade the base to move water away from the pool structure.",
    },
  },
  "concrete-repair": {
    intro:
      "Most of the concrete we replace failed because of what wasn't done the first time. When RCC rebuilds a slab, it goes back in to a full engineering standard.",
    mix: {
      title: "4,000 PSI Air-Entrained Replacement Concrete",
      body: "Replacement sections get 4,000 PSI air-entrained concrete matched to the exposure — not the bargain 3,000 PSI mix that failed in the first place. Air entrainment is non-negotiable in a climate with 25–30 freeze-thaw cycles a year; it's the difference between a repair that lasts 30 years and one that scales in 3.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar Where Mesh Failed",
      body: "When we open up failed slabs, we usually find wire mesh lying flat on the dirt — pulled up during the original pour, then walked back down. We replace it with #4 Grade 60 rebar set on chairs in the lower third of the slab, positioned to actually resist the tension that cracked the old concrete.",
    },
    subBase: {
      title: "Sub-Base Correction, Not Just New Concrete",
      body: "Pouring new concrete over a failed base guarantees a repeat failure. We excavate, correct the sub-grade — treating heavy clay where needed — and rebuild with 4–6 inches of compacted CA-6 crushed limestone so the new slab has uniform support.",
    },
  },
  "concrete-sidewalks": {
    intro:
      "A sidewalk looks simple, but the ones that stay flat and crack-free for decades are built to a standard most contractors skip.",
    mix: {
      title: "4,000 PSI Air-Entrained Mix",
      body: "Municipal salt spray and 25–30 freeze-thaw cycles a year are brutal on walkways. We pour sidewalks at 4,000 PSI with air entrainment so the surface resists scaling and stays safe underfoot instead of pitting into a trip hazard.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar on Chairs",
      body: "Where reinforcement is warranted — driveway crossings, aprons, and panels over questionable soil — we set #4 Grade 60 rebar on chairs in the lower third of the slab. We don't rely on wire mesh: pulled up by hand mid-pour, it lands at random depths and fails to hold cracks tight.",
    },
    subBase: {
      title: "Compacted CA-6 Limestone Base",
      body: "Every walkway gets excavation to proper depth and 4–6 inches of compacted CA-6 crushed limestone. On clay-heavy parkways we treat the sub-grade first — clay movement is why so many area sidewalks heave into trip hazards within a few winters.",
    },
  },
  "concrete-steps": {
    intro:
      "Steps concentrate structural loads and safety liability into a few square feet. Our build standard treats them like the small structures they are.",
    mix: {
      title: "4,000 PSI Air-Entrained Concrete",
      body: "Steps collect water on every tread, then freeze 25–30 times each Northern Illinois winter. We form and pour steps in 4,000 PSI air-entrained concrete so edges and nosings don't scale and crumble the way low-strength, non-air-entrained steps do.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar Throughout",
      body: "We tie #4 Grade 60 rebar into every step pour — chaired in the lower third of landings and slabs where tensile stress concentrates, and tied into the riser structure. Wire mesh has no place in steps; it can't be positioned in formed work and does nothing once it's been pulled out of position.",
    },
    subBase: {
      title: "Compacted CA-6 Foundation",
      body: "Steps settle and pull away from buildings when they're poured on loose backfill. We excavate to undisturbed soil, treat heavy clay where present, and compact 4–6 inches of CA-6 crushed limestone so the structure can't rotate or sink.",
    },
  },
  "sinking-driveway-repair": {
    intro:
      "A sinking driveway is a sub-base problem wearing a concrete disguise. Our rebuild standard fixes the cause, not just the symptom.",
    mix: {
      title: "4,000 PSI Air-Entrained Replacement Slabs",
      body: "When settlement damage requires replacement panels, we pour them in 4,000 PSI air-entrained concrete — built for the 25–30 freeze-thaw cycles a year that accelerate failure in slabs already stressed by movement.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar on Chairs",
      body: "Replacement sections get #4 Grade 60 rebar chaired in the lower third of the slab, where bending stress from any future soil movement will concentrate. The failed slabs we remove almost always contain wire mesh sitting uselessly at the bottom — pulled up during the pour, then trampled flat.",
    },
    subBase: {
      title: "Sub-Base Reconstruction",
      body: "Sinking concrete means the base failed. We excavate the affected area, treat or replace the heavy clay sub-grade that caused the settlement, and rebuild with 4–6 inches of CA-6 crushed limestone compacted in lifts — so the new slab has the uniform support the old one never did.",
    },
  },
  "commercial-concrete": {
    intro:
      "Commercial concrete carries heavier loads and higher liability than residential work — so our commercial build standard starts where our residential spec leaves off.",
    mix: {
      title: "Air-Entrained Mixes From 4,000 PSI Up",
      body: "Our floor is 4,000 PSI air-entrained concrete, engineered for Northern Illinois's 25–30 annual freeze-thaw cycles. Exterior commercial flatwork typically runs 4,500 PSI, and heavy-traffic surfaces like loading docks and industrial slabs step up to 5,000+ PSI with low water-to-cement ratios.",
    },
    reinforcement: {
      title: "Grade 60 Rebar, Chaired to Spec",
      body: "We build reinforcement around Grade 60 rebar — #4 bars for standard flatwork, #5 in heavy-load zones — supported on chairs in the lower third of the slab where tensile stress concentrates. We don't substitute wire mesh for structural reinforcement: mesh pulled up by hand during a pour ends up at random depths and can't reliably transfer loads.",
    },
    subBase: {
      title: "Engineered Sub-Base Preparation",
      body: "Commercial slabs fail from below. We excavate to engineered depth, treat heavy clay sub-grades to prevent differential settlement under vehicle loads, and place 4–6+ inches of CA-6 crushed limestone compacted in lifts to specified density.",
    },
  },
  "commercial-concrete-contractor": {
    intro:
      "When property managers vet a commercial concrete contractor, the right question isn't 'How much per square foot?' — it's 'What's your build standard?' Here's ours.",
    mix: {
      title: "Specified PSI, Air-Entrained, Every Pour",
      body: "Every exterior pour is air-entrained for Northern Illinois's 25–30 annual freeze-thaw cycles. We start at 4,000 PSI and specify upward — 4,500 PSI for parking areas, 5,000+ PSI for docks and industrial floors — and we put the mix design in writing on every bid.",
    },
    reinforcement: {
      title: "Grade 60 Rebar on Chairs, Documented",
      body: "Our bids specify Grade 60 rebar — #4 or #5 by application — set on chairs in the lower third of the slab, where the steel actually resists tensile stress. Low bids that quote 'wire mesh reinforcement' are quoting steel that gets pulled up mid-pour and lands wherever a boot leaves it.",
    },
    subBase: {
      title: "Sub-Base as a Line Item, Not an Afterthought",
      body: "We scope excavation depth, clay sub-grade treatment, and 4–6+ inches of compacted CA-6 crushed limestone into every commercial proposal. Skipped base prep is the most common reason commercial flatwork settles, cracks, and becomes a liability within five years.",
    },
  },
  "parking-lot-concrete": {
    intro:
      "A parking lot is a structural system — pavement, steel, and base working together. Our lot construction standard covers all three layers.",
    mix: {
      title: "4,500–5,000 PSI Air-Entrained Pavement",
      body: "Parking areas start at 4,500 PSI air-entrained concrete and drive lanes step up to 5,000 PSI — all built on the same air-entrained chemistry as our 4,000 PSI residential baseline, because every exposed slab in Northern Illinois faces the same 25–30 freeze-thaw cycles and salt exposure each year.",
    },
    reinforcement: {
      title: "Grade 60 Rebar Grids on Chairs",
      body: "We reinforce lots with #4 and #5 Grade 60 rebar on 12–18 inch centers, chaired in the lower third of the slab where wheel loads generate tension. Wire mesh is not a substitute in pavement — pulled up during placement, it ends up too shallow or too deep to control cracking under traffic.",
    },
    subBase: {
      title: "Compacted CA-6 Over Treated Sub-Grade",
      body: "Lots fail at the sub-grade first. We excavate to engineered depth, treat heavy clay soils to prevent differential settlement under repeated vehicle loads, and compact 4–6+ inches of CA-6 crushed limestone in lifts before a single form is set.",
    },
  },
  "warehouse-concrete-floors": {
    intro:
      "Flatness tolerances get the attention, but a warehouse floor performs only as well as its mix, steel, and base. Our floor standard covers the full section.",
    mix: {
      title: "5,000+ PSI Engineered Floor Mixes",
      body: "Warehouse floors run 5,000+ PSI with low water-to-cement ratios for abrasion resistance under forklift traffic — well above the 4,000 PSI air-entrained baseline we hold for exterior work. Exterior aprons and dock approaches stay air-entrained for Northern Illinois's 25–30 annual freeze-thaw cycles.",
    },
    reinforcement: {
      title: "Grade 60 Rebar Positioned for Point Loads",
      body: "Rack post loads put the slab bottom in tension, so we chair Grade 60 rebar — #4 and #5 by design load — in the lower third of the floor. Mesh pulled up during a 20,000-square-foot pour is a coin flip on position; chaired rebar is a specification.",
    },
    subBase: {
      title: "Density-Tested CA-6 Base",
      body: "Floor flatness starts with base uniformity. We excavate to plan, treat clay sub-grades that would otherwise settle differentially under racking, and compact 4–6+ inches of CA-6 crushed limestone in lifts — because an FF 50 floor on a soft base doesn't stay an FF 50 floor.",
    },
  },
  "loading-dock-concrete": {
    intro:
      "Dock concrete takes the worst abuse on any commercial site. Our dock standard is the heaviest spec we pour.",
    mix: {
      title: "5,000+ PSI Air-Entrained, Low W/C Ratio",
      body: "Dock slabs and aprons get 5,000+ PSI air-entrained concrete with a low water-to-cement ratio — the strength for impact and wheel loads, and the air entrainment for the salt, slush, and 25–30 freeze-thaw cycles a year that hit an exposed dock harder than any other surface.",
    },
    reinforcement: {
      title: "#5 Grade 60 Rebar Both Ways",
      body: "We run #5 Grade 60 rebar on 12-inch centers both directions, chaired in the lower third of the slab, with added steel at dock faces and transition zones. Trailer impact and forklift point loads will find wire mesh's weakness immediately — mesh that was pulled up mid-pour offers no reliable tensile capacity.",
    },
    subBase: {
      title: "Rebuilt, Compacted Sub-Base",
      body: "Most dock failures we repair trace back to sub-base erosion or clay movement. We excavate to engineered depth, treat heavy clay sub-grades, correct drainage that undermines the base, and compact 4–6+ inches of CA-6 crushed limestone before the pour.",
    },
  },
  "industrial-concrete-slabs": {
    intro:
      "Industrial slabs are engineered structures. Our slab standard specifies the mix, the steel, and the ground it all sits on.",
    mix: {
      title: "5,000–6,000+ PSI Engineered Mixes",
      body: "Industrial work runs 5,000–6,000+ PSI depending on equipment loads — a step beyond the 4,000 PSI air-entrained standard we hold everywhere else. Any slab exposed to weather keeps full air entrainment for Northern Illinois's 25–30 annual freeze-thaw cycles.",
    },
    reinforcement: {
      title: "Grade 60 Rebar, Chaired and Engineered",
      body: "Whether it's a conventional grid or supplemental steel in a post-tension design, our rebar is Grade 60 — #4 and #5 bars chaired in the lower third of the slab where machinery point loads create tension. Wire mesh alone can't be positioned reliably in a large pour and doesn't belong under heavy equipment.",
    },
    subBase: {
      title: "Engineered Base and Sub-Grade Treatment",
      body: "Vibration and point loads punish weak bases. We excavate to design depth, treat or replace heavy clay sub-grades to eliminate differential settlement, and compact 4–6+ inches of CA-6 crushed limestone to specified density under every industrial slab.",
    },
  },
  "commercial-sidewalks-curbs": {
    intro:
      "Municipal specs are the minimum. Our sidewalk and curb standard is what keeps commercial walkways flat, safe, and lawsuit-free for decades.",
    mix: {
      title: "4,000–4,500 PSI Air-Entrained Concrete",
      body: "Commercial walkways and curbing get 4,000–4,500 PSI air-entrained concrete. With municipal salt trucks and 25–30 freeze-thaw cycles every Northern Illinois winter, air entrainment is what keeps a broom finish from scaling into a slip-and-trip liability.",
    },
    reinforcement: {
      title: "#4 Grade 60 Rebar Where It Counts",
      body: "Aprons, driveway crossings, and accessible ramps get #4 Grade 60 rebar set on chairs in the lower third of the slab — positioned to resist the tension that vehicle crossings create. We don't quote wire mesh as structural reinforcement; mesh pulled up during a pour can't hold panels together.",
    },
    subBase: {
      title: "Compacted CA-6 Limestone Base",
      body: "Trip hazards start as base failures. We excavate to proper depth, treat heavy clay parkway soils that heave with seasonal moisture, and compact 4–6 inches of CA-6 crushed limestone so panels stay flush at every joint.",
    },
  },
};
