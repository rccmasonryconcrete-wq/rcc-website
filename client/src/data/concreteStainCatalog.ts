export interface ConcreteStain {
  name: string;
  code: string;
  category: "Tan & Beige" | "Brown & Earth" | "Gray & Slate" | "Red & Clay" | "Green & Sage";
  description: string;
}

export const concreteStainCategories = [
  "Tan & Beige",
  "Brown & Earth",
  "Gray & Slate",
  "Red & Clay",
  "Green & Sage",
] as const;

export const concreteStainCatalog: ConcreteStain[] = [
  { name: "Sonoran Tan", code: "U10", category: "Tan & Beige", description: "Warm desert tan inspired by the Sonoran landscape — ideal for natural, sun-kissed concrete surfaces." },
  { name: "Autumn Oak", code: "U11", category: "Tan & Beige", description: "Rich golden-brown reminiscent of autumn oak leaves — adds warmth to patios and walkways." },
  { name: "Lanon Stone", code: "U26", category: "Tan & Beige", description: "Soft, warm stone tone with subtle gold undertones — perfect for classic stonework aesthetics." },
  { name: "Sandstone", code: "U21", category: "Tan & Beige", description: "Bright, golden sandstone finish with a sun-warmed glow — great for Mediterranean-style concrete." },
  { name: "Sunset Beige", code: "U12", category: "Tan & Beige", description: "Versatile neutral beige with a hint of warmth — complements virtually any home exterior." },
  { name: "Coral Buff", code: "U15", category: "Tan & Beige", description: "Soft pinkish-buff with warm coral undertones — a subtle, elegant neutral for refined projects." },
  { name: "Harvest Wheat", code: "U16", category: "Tan & Beige", description: "Deep golden wheat tone that evokes sun-ripened grain — adds rich warmth to any surface." },
  { name: "Santa Fe Buff", code: "U25", category: "Tan & Beige", description: "Earthy Southwest-inspired buff with warm, inviting terra-cotta undertones." },
  { name: "Smoke", code: "U20", category: "Gray & Slate", description: "Light, neutral smoke gray — a sophisticated, modern option for contemporary concrete finishes." },
  { name: "Millstone", code: "U13", category: "Gray & Slate", description: "Classic medium gray evoking traditional millstones — versatile and timeless." },
  { name: "Gull Gray", code: "U18", category: "Gray & Slate", description: "Cool blue-gray inspired by coastal gull feathers — adds a refined, modern touch." },
  { name: "Salt Marsh Gray", code: "U22", category: "Gray & Slate", description: "Muted gray-green reminiscent of coastal salt marshes — understated and natural." },
  { name: "Shadow Slate", code: "U35", category: "Gray & Slate", description: "Deep, dramatic slate gray with rich shadow tones — bold and architectural." },
  { name: "Pewter", code: "U14", category: "Gray & Slate", description: "Warm medium gray with subtle brown undertones — a popular, balanced neutral." },
  { name: "Soapstone", code: "U29", category: "Gray & Slate", description: "Warm, earthy gray-brown inspired by natural soapstone — smooth and sophisticated." },
  { name: "Charcoal", code: "U28", category: "Gray & Slate", description: "Deep, rich charcoal for a bold, modern statement — dramatic and eye-catching." },
  { name: "Deep Charcoal", code: "U49", category: "Gray & Slate", description: "The darkest option — near-black charcoal for maximum contrast and contemporary impact." },
  { name: "Weathered Terra Cotta", code: "U31", category: "Red & Clay", description: "Warm, aged terra-cotta with a naturally weathered patina — classic Italian villa style." },
  { name: "Georgia Clay", code: "U24", category: "Red & Clay", description: "Rich, deep red-brown inspired by Georgia's famous red clay soil — warm and distinctive." },
  { name: "Sienna", code: "U37", category: "Brown & Earth", description: "Deep, warm sienna brown with burnt-orange depth — inspired by Tuscan earth tones." },
  { name: "Mocha Brown", code: "U27", category: "Brown & Earth", description: "Rich coffee-brown with velvety depth — a popular choice for elegant, warm concrete." },
  { name: "Hampshire Red", code: "U33", category: "Red & Clay", description: "Deep, sophisticated red with burgundy undertones — bold and stately." },
  { name: "Brick Red", code: "U34", category: "Red & Clay", description: "Classic brick-red tone for achieving a traditional masonry look on concrete surfaces." },
  { name: "Clary Sage", code: "U51", category: "Green & Sage", description: "Soft, muted sage green with earthy undertones — unique and nature-inspired." },
];
