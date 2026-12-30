/**
 * Town notes for the pages served from the Northfield office (2450 Waukegan Rd).
 * Each town gets ONE page, /service-area/<town>. Write only what is true of the town.
 * Don't claim a past job in a town here: real jobs belong on the Projects pages.
 */
export type TownNotes = {
  facts: string[]; // used in the page's questions and answers
  intro: string[];
  cta: { headline: string; body: string; buttonLabel: string };
};

export const northShoreTowns: Record<string, TownNotes> = {
  "Northfield": {
    facts: [
      "Northfield (ZIP 60093) is where our North Shore office is, at 2450 Waukegan Rd.",
      "The Middle Fork of the North Branch of the Chicago River runs through the village, so homes on lower ground deal with damp soil against the foundation.",
      "Clay under most of the village swells when wet and shrinks when dry, which tips stoops and lifts sidewalk panels.",
    ],
    intro: [
      "Northfield (ZIP 60093) is home base for our North Shore work. Our office is at 2450 Waukegan Rd, so an estimate here is a short trip, and so is coming back to check on a pour or answer a question once the job is under way.",
      "The village sits between the Skokie Lagoons and the Middle Fork of the North Branch, and water is behind a lot of the repairs homes here need. Look for white powder on basement walls, steps that have tipped toward the house, and mortar that stays dark days after a rain. Before we patch anything, we look at where the water comes from. New mortar over a wet wall fails again.",
      "Many Northfield houses are brick, with chimneys and front steps that take the worst of the winter. We repoint brick, rebuild chimneys, replace rusted steel over windows and garage doors, and pour driveways, walks, patios and stoops. For yards that slope toward the river, we install retaining walls and are certified by Allan Block and Versa-Lok.",
    ],
    cta: { headline: "Your Masonry and Concrete Contractor in Northfield", body: "Our North Shore office is right on Waukegan Road. Tell us what is cracked, leaning or crumbling, and we will come look at it and give you a written price.", buttonLabel: "Call Our Northfield Office" },
  },
  "Park Ridge": {
    facts: [
      "Park Ridge (ZIP 60068) was once called Brickton, after the brickyards that dug clay here in the 1800s.",
      "The same clay that made the brick is still in the ground, and it moves with every wet spring and dry summer.",
      "Many blocks near Uptown have brick homes from the 1920s through the 1950s, old enough that the original mortar is wearing out.",
    ],
    intro: [
      "Park Ridge (ZIP 60068) was a brick town before it was a suburb. In the 1800s it went by Brickton, because of the yards that dug clay here and shipped brick to Chicago. Brick is still what you see on most blocks, from the Tudors and Georgians near Uptown to the ranches and Cape Cods built after the war.",
      "Older homes here were often laid with softer mortar than what is sold in bags today. If a crew packs those joints with a hard modern mix, the brick takes the stress and its face starts to pop off. We check how hard the existing mortar is, then match the strength, the color and the shape of the joint, so the repair protects the wall and does not show as a patch.",
      "Clay soil also explains many of the tilted stoops and lifted walks around town. When we replace concrete in Park Ridge we dig out the soft material, compact a stone base and pitch the slab so water runs away from the house. Large parkway trees matter too: we plan joints around roots instead of pouring over the problem.",
    ],
    cta: { headline: "Brick Repair for the Town Once Called Brickton", body: "Old mortar, a leaning chimney or steps pulling away from the house: show us, and we will tell you what needs doing now and what can wait.", buttonLabel: "Get a Free Park Ridge Estimate" },
  },
  "Glencoe": {
    facts: [
      "Glencoe (ZIP 60022) sits on the lakefront, and the Chicago Botanic Garden is on its west side.",
      "Ravines cut through the east side of the village, and the soil on their edges slowly slides downhill.",
      "Many homes are from the early 1900s, including a group designed by Frank Lloyd Wright in the Ravine Bluffs neighborhood.",
    ],
    intro: [
      "Glencoe (ZIP 60022) has two things that decide how masonry work gets done here: ravines and old houses. East of Green Bay Road, ravines run down toward Lake Michigan, and the ground along their edges is always creeping. Steps, patios and garden walls near a ravine need footings and drainage planned for that slope.",
      "The village also has a large share of homes from the early 1900s, including Frank Lloyd Wright houses in Ravine Bluffs. On a house that age, the mortar should be softer than the brick. We test a joint first, blend mortar to match, and tool it the way the original mason did. If the house has landmark status, ask the village what review it needs before work starts; we can supply the material details and photos it asks for.",
      "Wind off the lake drives rain into chimneys and parapets, so those usually fail first. If you see brick faces flaking near the top of the chimney or stains on the ceiling around the fireplace, have it looked at before winter.",
    ],
    cta: { headline: "Masonry for Glencoe's Older Homes and Ravine Lots", body: "Chimneys facing the lake, walls on a ravine edge, brick that needs the right mortar. We will look at it with you and put the plan in writing.", buttonLabel: "Get a Free Glencoe Estimate" },
  },
  "Kenilworth": {
    facts: [
      "Kenilworth (ZIP 60043) was founded by Joseph Sears in 1889 as a planned village on the lake.",
      "Most homes were built before World War II, and architect George W. Maher designed many of them.",
      "The village is small and close to the lake, so nearly every chimney and garden wall gets wind-driven rain and hard freezes.",
    ],
    intro: [
      "Kenilworth (ZIP 60043) was laid out in 1889 by Joseph Sears, and most of its homes went up before World War II. George W. Maher designed many of them. When a house has brick, stone and stucco that old, the goal of a repair is that nobody can tell where it was done.",
      "That comes down to small decisions: how coarse the sand is, how much lime is in the mortar, whether the joint is flush or struck, and where replacement brick comes from. We make a sample area first and let it dry, because mortar changes color as it cures. You approve the match before we do the rest of the wall.",
      "Limestone steps, garden walls and brick piers need care here too. A pier that leans has usually been pushed by frost under a shallow footing, so we rebuild it on a footing below the frost line instead of standing the old one back up.",
    ],
    cta: { headline: "Careful Repair for Kenilworth's Early Homes", body: "We start with a sample you can see and approve. Ask us to look at your brick, stone or limestone and tell you what it needs.", buttonLabel: "Get a Free Kenilworth Estimate" },
  },
  "Lincolnwood": {
    facts: [
      "Lincolnwood (ZIP 60712) borders Chicago and Skokie and was called Tessville until 1936.",
      "Much of its housing is solid brick from the 1940s through the 1960s, so original window steel and mortar are reaching the end of their life.",
      "The land is flat and the soil is clay, so rainwater sits next to foundations and under slabs instead of draining away.",
    ],
    intro: [
      "Lincolnwood (ZIP 60712) sits right against the Chicago city line, and its houses look it: solid brick ranches, Georgians and split-levels, most of them built from the 1940s through the 1960s. Lincolnwood Towers has larger homes with more stone and detail work.",
      "At that age, the steel lintels over windows and garage doors are often the first real problem. The steel rusts, swells and pushes up the brick above it, which shows up as a crack running in steps from the corner of the window. Caulking the crack hides it for a while. The lasting fix is to take out a few courses of brick, replace the steel, add flashing and lay the brick back.",
      "Lots here are flat and the soil is clay, so drainage decides how long concrete lasts. We set the pitch on driveways, walks and stoops before we pour so water goes to the street or the yard, not the basement. For businesses on Touhy, Lincoln and Devon we also do sidewalks, dumpster pads, ramps and bollards.",
    ],
    cta: { headline: "Lintels, Brick and Concrete in Lincolnwood", body: "A stair-step crack over the garage door is worth a look before it spreads. We will check the steel, the brick and the drainage and give you a price.", buttonLabel: "Get a Free Lincolnwood Estimate" },
  },
  "Morton Grove": {
    facts: [
      "Morton Grove (ZIP 60053) grew fastest in the 1950s and 1960s, so many of its homes are brick ranches and split-levels of about the same age.",
      "The North Branch of the Chicago River and its forest preserves run through the village, and lots near them stay wet longer after rain.",
      "Houses built in the same years tend to need the same repairs together: mortar joints, window steel, chimney tops and front steps.",
    ],
    intro: [
      "Morton Grove (ZIP 60053) filled in fast during the 1950s and 1960s, and whole blocks were built within a few years of each other. If your neighbor just had the chimney rebuilt or the front steps replaced, yours were probably poured or laid at about the same time.",
      "On brick ranches and split-levels from those years, we suggest checking four spots: the chimney above the roofline, the steel over the garage door, the brick sills under the windows, and the joint where the front stoop meets the house. All four let in water, and all four cost less to repair before the brick around them comes loose.",
      "The North Branch and the forest preserves run through the middle of the village. Near them the ground stays wet longer, so basement wall cracks and settled slabs deserve attention early. We inject foundation cracks, repair walls and replace concrete that has dropped, with a new compacted base under it.",
    ],
    cta: { headline: "Brick Ranch and Split-Level Repairs in Morton Grove", body: "Have us check the chimney, lintels, sills and stoop in one visit. You get a list of what is urgent and what is not.", buttonLabel: "Get a Free Morton Grove Estimate" },
  },
  "Niles": {
    facts: [
      "Niles (ZIP 60714) is known for its half-size copy of the Leaning Tower of Pisa on Touhy Avenue.",
      "Most of its neighborhoods were built after World War II, with brick homes on flat lots.",
      "Milwaukee Avenue, Golf Road and Touhy Avenue carry heavy traffic and a lot of road salt, which is hard on commercial concrete.",
    ],
    intro: [
      "Niles (ZIP 60714) has the Leaning Tower on Touhy Avenue, and that is the only thing in town that is supposed to lean. If your chimney, porch column or retaining wall is tipping, something under it has moved or washed out, and it will not stop by itself.",
      "Most homes here are post-war brick on flat lots. Flat is convenient until water has nowhere to go. We see it as standing water on driveways, garage floors that scale every winter and stoops that hold ice. When we replace a slab, we correct the pitch and the base, and we use air-entrained concrete made for freezing weather.",
      "Shops, offices and apartment buildings along Milwaukee, Golf, Oakton and Touhy need different work: sidewalk panels that have become trip hazards, curbs broken by plows, dumpster pads, loading areas and bollards in front of glass. We can schedule that around your hours and keep an entrance open.",
    ],
    cta: { headline: "Straight Chimneys and Solid Slabs in Niles", body: "Home or business, we will find out why it moved before we rebuild it. Call for a free visit and a written price.", buttonLabel: "Get a Free Niles Estimate" },
  },
  "Des Plaines": {
    facts: [
      "Des Plaines (ZIPs 60016 and 60018) takes its name from the river that runs through it, and the river has flooded many times.",
      "In low areas near the river, wet soil pushes on basement walls and washes out the base under slabs.",
      "The city mixes older homes near downtown, post-war brick neighborhoods, and industrial buildings near O'Hare.",
    ],
    intro: [
      "In Des Plaines (ZIPs 60016 and 60018), start with the river. It has flooded many times, and even homes that stay dry inside can end up with soaked soil against the foundation. That is what bows a block wall or opens a long horizontal crack in the basement.",
      "A crack that runs straight up and down is often from shrinkage and can usually be injected. A horizontal crack, or a wall that is leaning in, means the soil is pushing and the wall needs support. We will tell you which one you have. If it needs an engineer, we will say so before you spend money on a patch.",
      "Above ground, the brick homes here need the usual work for their age: repointing, lintels, chimneys and steps. South toward O'Hare there are warehouses, hotels and truck lots, where we handle thicker, reinforced concrete such as dock aprons, truck pads and warehouse floor repairs.",
    ],
    cta: { headline: "Foundation, Brick and Concrete Work in Des Plaines", body: "Send us a photo of the crack or call us to look at it. We will explain what is causing it in plain words and what it costs to fix.", buttonLabel: "Get a Free Des Plaines Estimate" },
  },
  "Mount Prospect": {
    facts: [
      "Mount Prospect (ZIP 60056) grew up around its train station, and most of its neighborhoods were built in the 1950s and 1960s.",
      "Weller Creek runs through the village and lots near it can stay wet after heavy rain.",
      "Clay soil and big shade trees are the main reasons sidewalks and driveways here lift and settle.",
    ],
    intro: [
      "Mount Prospect (ZIP 60056) started around the train station, then spread out in the 1950s and 1960s with brick and frame homes on tree-lined streets. The trees are a big part of why people like it here. They are also a big part of why driveways and front walks move.",
      "Roots lift one panel, clay lets the next one sink, and soon there is a lip that catches a toe or a snow shovel. If only one or two sections have moved, we can cut them out and replace those alone. If the whole driveway is cracked into pieces, the base has failed and it is cheaper in the long run to do it over. We will tell you honestly which one you are looking at.",
      "On the houses, check the brick around the chimney and under the windows. Mortar that you can scrape out with a key is ready to be repointed. We grind the joints to the right depth and match the color, so the wall does not end up striped.",
    ],
    cta: { headline: "Driveways, Walks and Brick in Mount Prospect", body: "One bad panel or the whole driveway: we will look at the base and tell you which fix makes sense for your money.", buttonLabel: "Get a Free Mount Prospect Estimate" },
  },
  "Prospect Heights": {
    facts: [
      "Prospect Heights (ZIP 60070) is known for larger lots and a more open feel than the towns around it.",
      "Longer driveways mean more joints, more base preparation and more places for water to get under the slab.",
      "McDonald Creek runs through town, and low yards near it stay soft after rain.",
    ],
    intro: [
      "Prospect Heights (ZIP 60070) has bigger lots than most towns this close to the city, and that changes the job. A driveway may be twice as long as one in Mount Prospect, so small mistakes in the base or the slope repeat all the way down.",
      "For a long driveway we plan the control joints first, spaced to the thickness of the slab, and add reinforcement where cars turn or trucks park. We also look at where the water goes along the whole length. A shallow swale beside the slab can do more for it than an extra inch of concrete.",
      "Many of the homes are from the 1950s through the 1970s, with brick or stone on the front and a chimney on an outside wall. That chimney gets weather on three or four sides, so it wears out before the rest of the house. We repair and rebuild chimneys, reset loose stone and repoint brick, and we build retaining walls for yards that drop toward the creek.",
    ],
    cta: { headline: "Long Driveways Done Right in Prospect Heights", body: "Base, slope and joints decide whether a long driveway lasts. Let us walk yours and price it properly.", buttonLabel: "Get a Free Prospect Heights Estimate" },
  },
  "Wheeling": {
    facts: [
      "Wheeling (ZIP 60090) sits along the Des Plaines River, and Buffalo Creek runs through it too.",
      "The village has many townhome and condo communities from the 1960s, 1970s and 1980s, where steps, balconies and brick age all at once.",
      "Industrial buildings around the airport and Wolf Road need concrete that can take trucks.",
    ],
    intro: [
      "Wheeling (ZIP 60090) has more townhome and condo communities than most of its neighbors, many of them from the 1960s through the 1980s. For an association, the hard part is not one bad step. It is forty of them, all the same age, with a budget that covers ten this year.",
      "We can walk the property with your board or manager, mark each location, and sort the list into safety items, items that are letting water in, and items that can wait. You get prices by building, so the work can be split over two or three seasons. Common items are entry steps, sidewalk trip hazards, brick repointing, lintels and patio slabs.",
      "Wheeling also has a large industrial side around Chicago Executive Airport, plus the restaurants on Milwaukee Avenue. For those we do dock aprons, truck pads, dumpster enclosures, curbs, ramps and bollards. We work in sections so trucks and customers can still get in.",
    ],
    cta: { headline: "Wheeling Associations, Businesses and Homes", body: "Managing a townhome property or a building here? Ask us for a walk-through and a priced list you can take to your board.", buttonLabel: "Get a Free Wheeling Estimate" },
  },
  "Arlington Heights": {
    facts: [
      "Arlington Heights (ZIPs 60004 and 60005) is one of the largest suburbs in the northwest part of Cook County.",
      "It has early 1900s homes near downtown and large neighborhoods of brick ranches, split-levels and colonials built after World War II.",
      "Heavy clay soil and hard winters are the main reasons driveways, stoops and garage floors here crack and settle.",
    ],
    intro: [
      "Arlington Heights (ZIPs 60004 and 60005) is a big village with two kinds of houses. Near downtown and the train there are older homes, some from the early 1900s, with softer brick and stone foundations. Around them are miles of ranches, split-levels and colonials from the 1950s, 60s and 70s.",
      "The older ones need the right mortar. Hard modern mix in an old wall traps water and breaks the brick. The post-war homes usually need concrete first: a front stoop that has pulled away from the house, a garage floor that has dropped at the door, or a driveway that is on its second round of patching.",
      "Stoops are worth a closer look. Many were poured on loose soil next to the foundation, and when that soil settled the stoop went with it. We take the old one out, set the new one on proper support, tie it in where it should be tied in, and slope it so rain and melting snow run off the front.",
    ],
    cta: { headline: "Stoops, Driveways and Brick in Arlington Heights", body: "From an old brick house near downtown to a split-level that needs new steps, we will look at it and give you a clear written price.", buttonLabel: "Get a Free Arlington Heights Estimate" },
  },
  "Highland Park": {
    facts: [
      "Highland Park (ZIP 60035) runs along Lake Michigan and has deep ravines on its east side.",
      "Ravine and bluff lots move slowly downhill, which cracks patios, tips garden walls and pulls steps away from the house.",
      "The city has many early 1900s homes, along with well-known mid-century houses, so repairs have to suit the style of the building.",
    ],
    intro: [
      "Highland Park (ZIP 60035) has some of the hardest ground on the North Shore to build on. The ravines on the east side are steep, and the soil at the top keeps creeping toward the bottom. A patio or wall that looks fine from the house can be losing its footing on the ravine side.",
      "We build retaining walls, steps and patios with that in mind: footings at the right depth, stone and drain pipe behind the wall, and an outlet so water does not dump over the edge. Taller walls and work near a ravine or bluff usually need an engineer and city approval. We will tell you at the estimate if yours does. We are certified Allan Block and Versa-Lok installers.",
      "The houses range from early 1900s brick and stone to mid-century designs with long, low brick walls and wide chimneys. Matching matters on both. We bring samples of brick and mortar, and we do a test patch before touching the front of the house.",
    ],
    cta: { headline: "Retaining Walls and Brick Repair in Highland Park", body: "If a wall, patio or step on your lot has started to move, get it looked at early. We will tell you what is holding it up and what is not.", buttonLabel: "Get a Free Highland Park Estimate" },
  },
  "Highwood": {
    facts: [
      "Highwood (ZIP 60040) is a small city next to Fort Sheridan with a long Italian-American history.",
      "Its older homes and storefronts sit close together, so repairs often have to be done in tight spaces.",
      "Chimneys and side walls that face narrow gaps between buildings are easy to miss until water gets inside.",
    ],
    intro: [
      "Highwood (ZIP 60040) is small and built close together. It grew up next to Fort Sheridan, and many Italian families settled here. The older homes and storefronts still have plenty of brick and concrete worth keeping.",
      "Tight lots make the work different. There may be three feet between houses, no room for a truck and a neighbor's window right beside the wall. We plan how material gets in, protect what is next door, and use small equipment or hand work where a machine will not fit.",
      "Look at the walls you never see. The side facing the gap between buildings often has the worst mortar, because it stays damp and nobody walks past it. On storefronts, check the steel over the display windows and the parapet at the roof. Loose brick up there is a danger to people on the sidewalk.",
    ],
    cta: { headline: "Tight Lots and Old Brick in Highwood", body: "Hard to reach is fine. We will work out the access, protect the neighbors and give you one price for the whole job.", buttonLabel: "Get a Free Highwood Estimate" },
  },
  "Deerfield": {
    facts: [
      "Deerfield (ZIP 60015) is mostly made up of homes from the 1950s and later, along with newer houses built on older lots.",
      "The West Fork of the North Branch of the Chicago River runs through the village, and low lots near it drain slowly.",
      "Office buildings and shops along Lake Cook Road, Waukegan Road and Deerfield Road need sidewalks, curbs and ramps kept safe.",
    ],
    intro: [
      "In Deerfield (ZIP 60015) you can see a 1950s brick ranch next to a house that was finished a few years ago. They need different things. The ranch has original mortar, steel and concrete that have done their time. The new house may have thin stone or brick veneer that was put up without enough flashing or drainage behind it.",
      "Veneer problems are easy to misread. Stains below a window, white streaks, or stone that sounds hollow when tapped can mean water is trapped behind the wall. We open a small area to see what is going on before we quote a repair, because replacing a few loose stones does not help if the wall behind them is wet.",
      "We also do the everyday work: driveways, patios, front walks, stoops, chimneys and tuckpointing. For offices and stores along Lake Cook, Waukegan and Deerfield Roads we handle sidewalk replacement, curbs, ramps and dumpster pads. Deerfield is a short drive up Waukegan Road from our Northfield office.",
    ],
    cta: { headline: "Old Brick or New Stone, Deerfield Homes Need Dry Walls", body: "Stains, white streaks or loose stone are signs worth checking. We will find where the water gets in and price the right fix.", buttonLabel: "Get a Free Deerfield Estimate" },
  },
  "Bannockburn": {
    facts: [
      "Bannockburn (ZIP 60015) is a small village of large, wooded home lots between Deerfield and Lake Forest.",
      "Long drives, entry piers, walls and terraces mean there is often more masonry in the yard than on the house.",
      "Shade and leaf cover keep walls and walks damp, so moss, frost damage and loose caps are common on outdoor masonry.",
    ],
    intro: [
      "Bannockburn (ZIP 60015) is small, wooded and quiet, with large lots and long drives. On a property like that, much of the masonry is outside: entry piers, garden walls, terraces, steps and the edges of the driveway.",
      "Outdoor masonry gets weather on every side, and in the shade it rarely dries out. The usual order of trouble is a cracked cap, water down the middle of the pier or wall, frost in the winter, then loose brick or stone. Resetting or replacing a cap early is a small job. Rebuilding the pier is not.",
      "For long drives we can replace the bad stretches, rebuild the apron at the road or pour a new drive with the base and joints planned for delivery and landscape trucks. If you want something that suits the house better than plain gray, ask to see stamped, colored and exposed aggregate finishes.",
    ],
    cta: { headline: "Piers, Walls and Drives in Bannockburn", body: "Walk the property with us and we will note every cap, joint and slab that needs work, with a price for each.", buttonLabel: "Get a Free Bannockburn Estimate" },
  },
  "Lake Forest": {
    facts: [
      "Lake Forest (ZIP 60045) is known for its large historic homes and for Market Square, built in 1916.",
      "East of Sheridan Road the land drops through ravines and bluffs to Lake Michigan, and that ground needs drainage and proper footings.",
      "The city reviews many exterior changes to older buildings, so materials should be chosen and shown before work begins.",
    ],
    intro: [
      "Lake Forest (ZIP 60045) sets a high bar. Market Square, designed by Howard Van Doren Shaw and built in 1916, sits across from the train station, and streets near the lake are lined with large brick, stone and stucco homes from the same period and earlier.",
      "On houses like these the work is mostly about restraint. We replace only the brick or stone that is truly gone, repoint with mortar that is softer than the wall, and keep the original joint style. The city reviews many exterior changes, especially in the historic districts, so we can put together mortar samples, material information and photos for you to submit before work starts.",
      "The grounds need care as well. Garden walls, terraces, long drives and steps near the ravines move with frost and with the slope. We rebuild them on proper footings with drainage behind, and reuse the original stone wherever it is sound.",
    ],
    cta: { headline: "Brick, Stone and Limestone Repair in Lake Forest", body: "We will look over the house and the grounds, show you samples, and write up exactly what we plan to touch and what we will leave alone.", buttonLabel: "Get a Free Lake Forest Estimate" },
  },
  "Lake Bluff": {
    facts: [
      "Lake Bluff (ZIP 60044) sits on bluffs above Lake Michigan, just north of Lake Forest.",
      "Homes near the lake get strong wind, blowing rain and quick swings between freezing and thawing.",
      "The village center has older homes, some of which began as summer cottages in the late 1800s and early 1900s.",
    ],
    intro: [
      "Lake Bluff (ZIP 60044) began as a summer camp meeting town in the 1870s, and some of the houses near the village center started out as cottages. Many have been added on to several times, so one house can have three kinds of foundation and two kinds of chimney.",
      "Where an addition meets the old house is the place to look for cracks, because the two parts settle at different speeds. We repair the masonry, but we also check whether the movement is old and finished or still going. That decides if you need a simple repair or support under the foundation.",
      "Wind off the lake is the other issue. Chimneys and east-facing walls take blowing rain and then freeze, sometimes several times a week in late winter. Good mortar joints, a sound chimney crown with an overhang, and flashing that is tucked in properly keep that water out.",
    ],
    cta: { headline: "Chimneys, Foundations and Steps in Lake Bluff", body: "Old cottage or newer home, if you see cracks where an addition meets the house, have us take a look.", buttonLabel: "Get a Free Lake Bluff Estimate" },
  },
  "Lincolnshire": {
    facts: [
      "Lincolnshire (ZIP 60069) sits along the Des Plaines River, with wooded neighborhoods on both sides of Milwaukee Avenue.",
      "Low areas near the river have flooded, and wet soil there puts pressure on foundations and slabs.",
      "Office campuses and hotels along Milwaukee Avenue need sidewalks, curbs and loading areas kept in good shape.",
    ],
    intro: [
      "Lincolnshire (ZIP 60069) is split between quiet wooded neighborhoods near the Des Plaines River and a busy strip of offices, hotels and restaurants on Milwaukee Avenue. We work on both.",
      "For homeowners, trees and water are the main concerns. Shaded patios and walks grow moss and stay slick, and slabs near the river settle when the ground under them gets soaked. When we replace a patio we look at sun, drainage and slope first. Sometimes moving a downspout solves half of the problem.",
      "For offices and hotels, the work is about safety and timing. Raised sidewalk panels, broken curbs and crumbling ramps are the kind of thing people trip on. We can walk the site with your facilities person, mark each spot, price them one by one, and do the work early, late or in stages so guests and staff can still get around.",
    ],
    cta: { headline: "Homes and Office Properties in Lincolnshire", body: "Send us your list of trip hazards or your patio idea. We will come out, measure and give you clear pricing.", buttonLabel: "Get a Free Lincolnshire Estimate" },
  },
  "Riverwoods": {
    facts: [
      "Riverwoods (ZIP 60015) was built into the woods along the Des Plaines River, and many lots are still full of large oaks.",
      "It is known for mid-century homes designed to blend into the trees, with natural brick, stone and wide fireplaces.",
      "Tree roots, shade and damp soil decide how patios, walks and drives hold up here.",
    ],
    intro: [
      "Riverwoods (ZIP 60015) was planned around its trees. Many homes were set into the woods with as little clearing as possible, and some of the best known are mid-century houses by architect Edward Humrich, with natural brick, low roofs and big fireplaces.",
      "Concrete and trees can get along if you plan for it. We keep digging and heavy equipment away from the main roots, route walks around large oaks, and use shorter sections so one lifted panel can be replaced later without tearing up the rest. If a root has already broken a slab, we will talk through whether to move the path rather than cut the root. The village protects its trees, so check the rules before any work near them.",
      "Inside and out, the brick on these houses is part of the design. Wide mortar joints, raked joints and long brick shapes all have to be matched. For fireplaces and chimneys we check the crown, flashing and liner opening, since a shaded chimney stays wet for a long time.",
    ],
    cta: { headline: "Masonry and Concrete Among the Trees in Riverwoods", body: "We will plan around your oaks and match your original brick. Call to set up a visit.", buttonLabel: "Get a Free Riverwoods Estimate" },
  },
};
