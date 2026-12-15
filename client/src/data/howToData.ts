export interface HowToStep {
  name: string;
  text: string;
}

export interface HowToServiceData {
  howToName: string;
  howToSteps: HowToStep[];
}

export const tuckpointingHowTo: HowToServiceData = {
  howToName: "How Professional Tuckpointing Works",
  howToSteps: [
    { name: "Inspection & Assessment", text: "A mason inspects the mortar joints to assess depth of deterioration, identifies any damaged bricks, and determines the correct mortar type and color match for the building." },
    { name: "Mortar Removal", text: "Deteriorated mortar is carefully ground out to a depth of at least ¾ inch using specialized grinders, without damaging surrounding brick faces." },
    { name: "Joint Preparation & Cleaning", text: "Joints are cleaned of debris and dust, then dampened to ensure proper mortar adhesion." },
    { name: "New Mortar Application", text: "Fresh mortar is packed into joints in layers using a pointing trowel, matching the original color, composition, and joint profile." },
    { name: "Tooling & Curing", text: "Joints are tooled to a consistent profile and kept moist for 24–48 hours to ensure full-strength curing. Final cleanup and inspection." },
  ],
};

export const chimneyRepairHowTo: HowToServiceData = {
  howToName: "How Professional Chimney Repair Works",
  howToSteps: [
    { name: "Chimney Inspection", text: "A thorough inspection of the chimney structure, crown, cap, flue liner, and mortar joints identifies all areas requiring repair." },
    { name: "Scaffolding & Safety Setup", text: "Safe access is established with scaffolding or roof brackets to reach the chimney safely." },
    { name: "Structural Repairs", text: "Damaged bricks are replaced, mortar joints are repointed, and the chimney crown is rebuilt or sealed as needed." },
    { name: "Waterproofing & Cap Installation", text: "A breathable waterproofing sealer is applied and a stainless steel chimney cap is installed to prevent future water and animal intrusion." },
  ],
};

export const concreteRepairHowTo: HowToServiceData = {
  howToName: "How Professional Concrete Repair Works",
  howToSteps: [
    { name: "Damage Assessment", text: "The concrete surface is inspected to determine the type and extent of damage — cracks, settling, spalling, or structural failure." },
    { name: "Surface Preparation", text: "Damaged areas are cleaned, loose material is removed, and cracks are routed to proper width for effective repair material bonding." },
    { name: "Repair Application", text: "Cracks are injected with epoxy or polyurethane, settled slabs are lifted via mudjacking or polyfoam, and surface damage is resurfaced with polymer-modified overlay." },
    { name: "Finishing & Sealing", text: "Repaired surfaces are finished to match surrounding concrete, then sealed with a penetrating sealer for long-term protection." },
  ],
};

export const drivewaysPatiosHowTo: HowToServiceData = {
  howToName: "How Concrete Driveway & Patio Installation Works",
  howToSteps: [
    { name: "Site Excavation & Grading", text: "The area is excavated to proper depth, removing topsoil and organic material. The subgrade is graded for proper drainage slope." },
    { name: "Sub-Base Preparation", text: "A 4–6 inch compacted granular sub-base is installed and machine-compacted for stable, uniform support." },
    { name: "Forming & Reinforcement", text: "Steel or wood forms are set to precise grade. Rebar or wire mesh reinforcement is placed on chairs for proper positioning within the slab." },
    { name: "Concrete Pouring & Finishing", text: "4,000+ PSI air-entrained concrete is poured, screeded level, then finished with the chosen texture — broom, stamped, or exposed aggregate." },
    { name: "Control Joints, Curing & Sealing", text: "Control joints are cut within 24 hours. The slab is wet-cured for 7 days, then sealed with a penetrating sealer for freeze-thaw protection." },
  ],
};

export const stoneMasonryHowTo: HowToServiceData = {
  howToName: "How Stone Masonry Installation Works",
  howToSteps: [
    { name: "Design Consultation & Material Selection", text: "Stone type, color, and pattern are selected based on the project design. Natural stone, cultured stone, or fieldstone options are reviewed." },
    { name: "Surface Preparation", text: "The substrate is prepared with proper waterproofing membrane, metal lath, and scratch coat to ensure stone adhesion." },
    { name: "Stone Setting", text: "Each stone is individually cut and set with mortar, maintaining consistent joint spacing and structural integrity." },
    { name: "Grouting & Finishing", text: "Mortar joints are filled, tooled to the chosen profile, and the stone is cleaned. A sealer is applied if appropriate for the stone type." },
  ],
};

export const brickVeneerHowTo: HowToServiceData = {
  howToName: "How Brick Veneer Installation Works",
  howToSteps: [
    { name: "Substrate Preparation", text: "The wall surface is fitted with a moisture barrier, metal lath, and weep system to ensure proper drainage behind the veneer." },
    { name: "Layout & Planning", text: "Brick pattern, bond type, and mortar color are confirmed. The layout is planned to minimize cuts and ensure symmetry." },
    { name: "Brick Installation", text: "Bricks are set with mortar from the bottom up, maintaining level courses and consistent joint width. Metal ties anchor veneer to the structure." },
    { name: "Grouting, Tooling & Cleanup", text: "Mortar joints are struck to the specified profile, excess mortar is cleaned, and the finished wall is inspected for quality." },
  ],
};

export const foundationRepairHowTo: HowToServiceData = {
  howToName: "How Foundation Repair Works",
  howToSteps: [
    { name: "Structural Assessment", text: "The foundation is thoroughly inspected for cracks, bowing, settling, and water intrusion. A repair plan is developed based on the type and severity of damage." },
    { name: "Preparation & Access", text: "Interior and exterior access points are prepared. For crack injection, cracks are cleaned and injection ports are installed." },
    { name: "Repair Execution", text: "Cracks are injected with structural epoxy or polyurethane. Bowing walls are reinforced with carbon fiber strips or steel beams. Settling is corrected with underpinning." },
    { name: "Waterproofing & Verification", text: "Repaired areas are waterproofed. Drainage improvements are made if needed. The repair is inspected and documented." },
  ],
};

export const stampedConcreteHowTo: HowToServiceData = {
  howToName: "How Stamped Concrete Installation Works",
  howToSteps: [
    { name: "Excavation & Base Prep", text: "The area is excavated, graded for drainage, and a compacted granular sub-base is installed." },
    { name: "Forming & Reinforcement", text: "Forms are set to precise dimensions and grade. Rebar reinforcement is placed within the slab area." },
    { name: "Pouring & Coloring", text: "Integral color is mixed into the concrete before pouring. The slab is poured, screeded, and bull-floated smooth." },
    { name: "Stamping & Detail Work", text: "Release agent is applied, then pattern stamps are pressed into the surface while concrete is still workable. Edges and detail work are hand-finished." },
    { name: "Sealing & Curing", text: "After curing, the surface is pressure-washed to remove excess release agent, then sealed with a high-gloss or matte acrylic sealer." },
  ],
};

export const garageFloorsHowTo: HowToServiceData = {
  howToName: "How Garage Floor Installation Works",
  howToSteps: [
    { name: "Old Slab Removal", text: "The existing damaged slab is broken up and removed. The sub-base is inspected and re-compacted or replaced as needed." },
    { name: "Sub-Base & Forming", text: "A new compacted granular base is installed. Forms are set for proper slab thickness and slope toward the garage door." },
    { name: "Concrete Pour & Finish", text: "4,000+ PSI concrete is poured, screeded, and finished with a smooth or broom texture. Control joints are cut." },
    { name: "Coating Application (Optional)", text: "After curing, an epoxy or polyurea coating system is applied — including primer, color coat with decorative chips, and clear topcoat." },
  ],
};

export const poolDecksHowTo: HowToServiceData = {
  howToName: "How Pool Deck Installation Works",
  howToSteps: [
    { name: "Design & Layout", text: "The pool deck layout is planned for drainage, safety, and aesthetics. Finish type — broom, stamped, or cool-deck coating — is selected." },
    { name: "Excavation & Forming", text: "The area is excavated and graded with precise slopes directing water away from the pool and toward drainage points." },
    { name: "Pouring & Finishing", text: "Concrete is poured and finished with the selected slip-resistant texture. Cool-deck coatings reduce surface temperature for barefoot comfort." },
    { name: "Sealing & Curing", text: "The deck is cured for 7 days, then sealed with a UV-resistant, slip-resistant sealer for long-term protection." },
  ],
};

export const masonryCleaningHowTo: HowToServiceData = {
  howToName: "How Professional Masonry Cleaning Works",
  howToSteps: [
    { name: "Surface Assessment", text: "The masonry is assessed to identify stain types — efflorescence, biological growth, paint, or atmospheric soiling — and the appropriate cleaning method." },
    { name: "Pre-Wetting", text: "Masonry is saturated with water to prevent chemical absorption into the brick or stone substrate." },
    { name: "Chemical Application & Dwell", text: "A specialized masonry cleaning solution is applied at low pressure and allowed to dwell for the specified time to break down stains." },
    { name: "Low-Pressure Rinse & Sealing", text: "The surface is rinsed at low pressure (never high-pressure blasting). Once dry, a breathable waterproofing sealer is applied if requested." },
  ],
};

export const lintelRepairHowTo: HowToServiceData = {
  howToName: "How Lintel Repair & Replacement Works",
  howToSteps: [
    { name: "Damage Assessment", text: "The lintel and surrounding masonry are inspected. Cracking patterns, rust, deflection, and structural impact are evaluated." },
    { name: "Temporary Shoring", text: "The masonry above the lintel is temporarily supported with shoring to prevent collapse during the replacement." },
    { name: "Lintel Removal & Replacement", text: "The failed steel lintel is cut out and replaced with a new galvanized or stainless steel lintel properly sized for the opening span." },
    { name: "Masonry Restoration", text: "Brickwork is rebuilt above the new lintel, matching the existing mortar color and brick pattern. Joints are tooled and the area is cleaned." },
  ],
};

export const stairRepairHowTo: HowToServiceData = {
  howToName: "How Masonry Stair Repair Works",
  howToSteps: [
    { name: "Assessment & Planning", text: "The stair structure is evaluated for settling, frost heave damage, cracking, and code compliance. A repair or rebuild plan is developed." },
    { name: "Demolition (If Needed)", text: "Damaged stairs are removed. The foundation area is excavated below the 42-inch frost line for proper footings." },
    { name: "Footing & Rebuild", text: "Concrete footings are poured below frost line. Steel dowels are anchored into the building foundation. New steps are formed and poured or rebuilt with masonry." },
    { name: "Finishing & Capping", text: "Steps receive a slip-resistant broom finish or limestone/bluestone capping. Railings are set if required by code." },
  ],
};

export const masonryFireplacesHowTo: HowToServiceData = {
  howToName: "How Masonry Fireplace Construction Works",
  howToSteps: [
    { name: "Design & Permits", text: "Fireplace design is finalized, materials are selected, and building permits are obtained. Chimney routing and structural support are planned." },
    { name: "Foundation & Firebox", text: "A reinforced concrete foundation is poured to support the fireplace weight. The firebrick firebox is constructed to precise dimensions." },
    { name: "Chimney & Flue Construction", text: "The chimney is built with proper flue liner, fire-rated materials, and code-compliant clearances from combustible framing." },
    { name: "Facing, Mantel & Finishing", text: "The fireplace exterior is faced with brick, stone, or veneer. Mantel and hearth are installed. The chimney cap is placed and the system is tested." },
  ],
};

export const concreteStepsHowTo: HowToServiceData = {
  howToName: "How Concrete Step Construction Works",
  howToSteps: [
    { name: "Measurement & Code Compliance", text: "Rise and run are calculated to meet IRC standards: max 7¾ inch riser height, minimum 10 inch tread depth, uniform within ⅜ inch." },
    { name: "Excavation & Footings", text: "Soil is excavated below the 42-inch frost line. Reinforced concrete footings are poured and steel dowels are anchored into the foundation wall." },
    { name: "Forming & Pouring", text: "Step forms are built to precise dimensions. Rebar reinforcement is placed. 4,000+ PSI concrete is poured and vibrated for consolidation." },
    { name: "Finishing & Curing", text: "Treads receive a broom finish with bullnose edges for slip resistance. Steps cure for 7 days before light use and 28 days for full strength." },
  ],
};

export const concreteSidewalksHowTo: HowToServiceData = {
  howToName: "How Concrete Sidewalk Installation Works",
  howToSteps: [
    { name: "Layout & Excavation", text: "The sidewalk path is laid out, excavated to proper depth, and the subgrade is compacted. Root barriers are installed near trees if needed." },
    { name: "Sub-Base & Forming", text: "A compacted granular sub-base is installed. Wood or steel forms are set to grade with proper slope for drainage." },
    { name: "Concrete Pour & Finish", text: "Air-entrained concrete is poured, screeded level, and finished with a broom texture for slip resistance. Edges are hand-tooled." },
    { name: "Joint Cutting & Curing", text: "Control joints are cut at proper intervals. The sidewalk cures for 24–48 hours before light foot traffic and 7 days before normal use." },
  ],
};

export const retainingWallsHowTo: HowToServiceData = {
  howToName: "How Retaining Wall Construction Works",
  howToSteps: [
    { name: "Site Assessment & Engineering", text: "Soil conditions, slope grade, and drainage patterns are evaluated. Walls over 4 feet typically require engineered plans." },
    { name: "Excavation & Base Course", text: "A trench is excavated below the frost line. A compacted gravel base is installed level for the first course of block or stone." },
    { name: "Wall Construction & Drainage", text: "Wall materials are set course by course with proper batter (lean-back). Drainage aggregate and perforated pipe are installed behind the wall." },
    { name: "Backfill & Cap Installation", text: "The wall is backfilled in lifts with compacted drainage stone. Cap stones are adhesive-set. Filter fabric prevents soil migration into drainage aggregate." },
  ],
};

export const limestoneInstallationHowTo: HowToServiceData = {
  howToName: "How Limestone Installation Works",
  howToSteps: [
    { name: "Measurement & Fabrication", text: "Precise measurements are taken for each limestone piece. Stone is cut, shaped, and finished at the fabrication facility to exact specifications." },
    { name: "Surface Preparation", text: "The substrate is prepared with proper support structure and waterproofing. Old materials are removed if this is a replacement." },
    { name: "Stone Setting", text: "Limestone pieces are set with mortar or mechanical anchors, ensuring level placement, proper joint spacing, and structural security." },
    { name: "Grouting & Sealing", text: "Joints are grouted with color-matched mortar. The limestone is sealed with a breathable stone sealer to protect against moisture and staining." },
  ],
};

export const underpinningHowTo: HowToServiceData = {
  howToName: "How Foundation Underpinning Works",
  howToSteps: [
    { name: "Structural Assessment & Soil Investigation", text: "We inspect the foundation, document settlement and cracking, and evaluate soil conditions to determine how deep stable, load-bearing strata sit beneath the footing." },
    { name: "Engineered Design & Sequencing Plan", text: "A structural engineer specifies the underpinning method (mass concrete, beam-and-base, or piered) and a bay-by-bay sequence so no more than a small section of foundation is ever unsupported at once." },
    { name: "Controlled Excavation in Bays", text: "We excavate beneath the existing footing in short, alternating sections, shoring as needed, exposing the underside of the foundation without undermining the structure." },
    { name: "Install New Support & Transfer Load", text: "Each bay is filled with mass concrete, tied into a reinforced beam, or supported on driven steel or helical piers. The building's weight is then transferred onto the new, deeper support." },
    { name: "Dry-Pack, Backfill & Verify", text: "The gap between new support and existing footing is dry-packed for full bearing contact. Excavations are backfilled, levels are checked, and the completed work is documented." },
  ],
};
