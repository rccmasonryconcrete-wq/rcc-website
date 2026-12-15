export interface StampedPattern {
  name: string;
  code: string;
  category: "Slate" | "Cobblestone" | "Flagstone" | "Wood Plank" | "Brick" | "Stone";
  description: string;
}

export const stampedPatternCategories = [
  "Slate",
  "Cobblestone",
  "Flagstone",
  "Wood Plank",
  "Brick",
  "Stone",
] as const;

export const stampedPatternCatalog: StampedPattern[] = [
  { name: "Majestic Ashlar", code: "8506", category: "Slate", description: "Bold, large-scale ashlar cut stone with dramatic depth and shadow lines." },
  { name: "Ashlar Slate", code: "8500", category: "Slate", description: "Classic, sophisticated cut-stone appearance with clean geometric lines." },
  { name: "Chiseled Slate Texture", code: "8530", category: "Slate", description: "Rough-hewn chiseled texture replicating hand-split slate surfaces." },
  { name: "18\" x 18\" Slate", code: "8512", category: "Slate", description: "Clean, uniform 18-inch square slate tiles for a modern, structured look." },
  { name: "3' x 3' Slate", code: "8508", category: "Slate", description: "Large-format 3-foot slate tiles creating a grand, expansive appearance." },
  { name: "Oxford Slate Texture", code: "8515", category: "Slate", description: "Refined slate texture with subtle surface variation and elegant patterning." },
  { name: "Cottage Slate", code: "8509", category: "Slate", description: "Charming, irregular slate pattern with a European cottage aesthetic." },
  { name: "Cobblestone", code: "8502", category: "Cobblestone", description: "Traditional old-world cobblestone pattern for driveways and walkways." },
  { name: "Verona Cobblestone", code: "8514", category: "Cobblestone", description: "Italian-inspired cobblestone with rounded edges and Old World charm." },
  { name: "Dublin Cobble", code: "8526", category: "Cobblestone", description: "Irish-style cobblestone with rich texture and timeless character." },
  { name: "Mayan Cobblestone", code: "8504", category: "Cobblestone", description: "Ancient Mesoamerican-inspired cobblestone with bold, rugged texture." },
  { name: "Appalachian Flagstone", code: "8519", category: "Flagstone", description: "Natural Appalachian flagstone with organic, irregular shapes and warm tones." },
  { name: "Colorado Flag", code: "8521", category: "Flagstone", description: "Western-inspired flagstone with broad, natural stone shapes." },
  { name: "Fox Valley Flagstone", code: "8525", category: "Flagstone", description: "Local favorite — natural flagstone pattern named for the Fox Valley region." },
  { name: "Fieldstone", code: "8503", category: "Stone", description: "Rustic, natural fieldstone with irregular shapes and organic character." },
  { name: "English Rivenstone", code: "8518", category: "Stone", description: "Elegant English-style riven stone with refined surface texture." },
  { name: "Garden Path", code: "8531", category: "Stone", description: "Casual, organic stepping-stone pattern perfect for garden walkways." },
  { name: "Heavy Stone Texture", code: "8510", category: "Stone", description: "Deep, bold stone texture with dramatic relief and substantial character." },
  { name: "Large Stone Fan", code: "8501", category: "Stone", description: "Sweeping fan-shaped stone pattern creating an elegant radial design." },
  { name: "Orchard Stone", code: "8505", category: "Stone", description: "Natural orchard-style stone with warm, inviting rustic character." },
  { name: "Tetra Stone", code: "8522", category: "Stone", description: "Geometric four-sided stone pattern with clean, modern lines." },
  { name: "18\" x 36\" Bluestone", code: "8527", category: "Stone", description: "Rectangular bluestone tiles with a natural blue-gray tone and clean layout." },
  { name: "York Bluestone", code: "8523", category: "Stone", description: "Classic York-style bluestone with subtle surface variation and rich color." },
  { name: "Bluestone Texture", code: "8516", category: "Stone", description: "Authentic bluestone surface texture capturing natural cleft and color." },
  { name: "12\" Wood Plank", code: "8513", category: "Wood Plank", description: "Wide 12-inch wood plank boards with realistic grain and texture." },
  { name: "6\" Wood Plank", code: "8524", category: "Wood Plank", description: "Narrow 6-inch wood plank pattern with detailed wood-grain texture." },
  { name: "Gilpin's Falls Bridge Plank", code: "8517", category: "Wood Plank", description: "Rustic bridge-plank pattern inspired by historic covered bridges." },
  { name: "Old Chicago Running Bond", code: "8507", category: "Brick", description: "Classic Chicago-style running bond brick with vintage urban character." },
  { name: "Brick Herringbone", code: "8528", category: "Brick", description: "Elegant herringbone brick pattern at a fraction of the cost of real brick." },
  { name: "Pennsylvania Avenue Brick Running Bond", code: "8529", category: "Brick", description: "Stately running bond brick inspired by Pennsylvania Avenue's historic pavers." },
  { name: "Pennsylvania Avenue Herringbone Brick", code: "8511", category: "Brick", description: "Distinguished herringbone brick pattern with a refined, historic character." },
];
