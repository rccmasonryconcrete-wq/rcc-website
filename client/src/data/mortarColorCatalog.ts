export interface MortarColor {
  code: string;
  name: string;
  hex: string;
  category: string;
}

export const mortarColorCategories = [
  "Neutrals & Whites",
  "Buffs & Tans",
  "Browns",
  "Reds & Roses",
  "Grays & Slates",
];

export const mortarColorCatalog: MortarColor[] = [
  { code: "SM100", name: "Gray", hex: "#A8AEB4", category: "Neutrals & Whites" },
  { code: "SM200", name: "White", hex: "#D8D8D8", category: "Neutrals & Whites" },
  { code: "SM250", name: "Antique White", hex: "#E0D8CC", category: "Neutrals & Whites" },
  { code: "SM270", name: "Tanglewood", hex: "#9A9A88", category: "Neutrals & Whites" },
  { code: "SM290", name: "Nantucket", hex: "#8A8A78", category: "Buffs & Tans" },
  { code: "SM300", name: "Light Buff", hex: "#C4BAA8", category: "Buffs & Tans" },
  { code: "SM330", name: "Burleywood", hex: "#B8AFA0", category: "Buffs & Tans" },
  { code: "SM350", name: "Suede", hex: "#A09880", category: "Buffs & Tans" },
  { code: "SM400", name: "Medium Buff", hex: "#B0A890", category: "Buffs & Tans" },
  { code: "SM500", name: "Dark Buff", hex: "#9A9070", category: "Buffs & Tans" },
  { code: "SM550", name: "Medium Brown", hex: "#908868", category: "Browns" },
  { code: "SM570", name: "Tumbleweed", hex: "#6C6C5C", category: "Browns" },
  { code: "SM600", name: "Dark Brown", hex: "#706860", category: "Browns" },
  { code: "SM610", name: "Amber", hex: "#B89878", category: "Browns" },
  { code: "SM620", name: "Tangerine", hex: "#C8AAA0", category: "Reds & Roses" },
  { code: "SM650", name: "Dusty Rose", hex: "#C0AEB0", category: "Reds & Roses" },
  { code: "SM660", name: "Salmon", hex: "#9898A8", category: "Reds & Roses" },
  { code: "SM670", name: "Burgundy", hex: "#B898A0", category: "Reds & Roses" },
  { code: "SM680", name: "Rosewood", hex: "#B88878", category: "Reds & Roses" },
  { code: "SM690", name: "Firestone", hex: "#A87080", category: "Reds & Roses" },
  { code: "SM700", name: "Red", hex: "#A06878", category: "Reds & Roses" },
  { code: "SM730", name: "Briarwood", hex: "#B0B8BC", category: "Grays & Slates" },
  { code: "SM750", name: "Silverstone", hex: "#A0A8B0", category: "Grays & Slates" },
  { code: "SM770", name: "Sable", hex: "#687080", category: "Grays & Slates" },
];
