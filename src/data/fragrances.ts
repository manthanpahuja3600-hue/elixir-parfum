export type FragranceId = "noir" | "eclat" | "oud-royale" | "velvet";

export interface FragranceSpec {
  id: FragranceId;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  story: string;
  family: string;
  concentration: string;
  longevity: string;
  prices: {
    "50ml": number;
    "100ml": number;
  };
  liquidColor: string;
  glassTint: string;
  capColor: string;
  accentColor: string;
  labelTone: "dark" | "ivory";
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  intensity: number; // 1-100
  year: string;
  perfumer: string;
  image: string;
}

export const FRAGRANCES: FragranceSpec[] = [
  {
    id: "noir",
    name: "NOIR",
    subtitle: "Extrait de Parfum",
    tagline: "Deep, mysterious and intense.",
    description:
      "Smoked black cardamom collides with velvety leather and aged agarwood. Composed for midnight arrivals that linger until dawn.",
    story:
      "Born in the quiet hours of Grasse, NOIR distills shadow into liquid. Every maceration rests ninety days in dark amphorae before hand-bottling.",
    family: "Woody Oriental",
    concentration: "32% Pure Essence",
    longevity: "14+ Hours",
    prices: { "50ml": 285, "100ml": 395 },
    liquidColor: "#3d2210",
    glassTint: "#1a1816",
    capColor: "#b8965c",
    accentColor: "#c9a96e",
    labelTone: "dark",
    notes: {
      top: ["Calabrian Bergamot", "Black Cardamom", "Pink Pepper"],
      heart: ["Damask Rose", "Smoked Iris", "Black Tea"],
      base: ["Aged Oud Wood", "Labdanum Amber", "Suede Leather"],
    },
    intensity: 94,
    year: "2026",
    perfumer: "Laurent Delacroix",
    image: "/img/craft-glass.png",
  },
  {
    id: "eclat",
    name: "ÉCLAT",
    subtitle: "Extrait de Parfum",
    tagline: "Fresh, elegant and sophisticated.",
    description:
      "First-light Calabrian bergamot opens over crystalline neroli and white musk. Effortless luminosity rendered in heavyweight glass.",
    story:
      "ÉCLAT captures the exact refraction of morning light through cut crystal. Crisp citrus oils are cold-pressed within six hours of harvest.",
    family: "Citrus Floral",
    concentration: "26% Pure Essence",
    longevity: "10+ Hours",
    prices: { "50ml": 265, "100ml": 365 },
    liquidColor: "#e6cfa0",
    glassTint: "#f2efe9",
    capColor: "#d5d8de",
    accentColor: "#d8dee6",
    labelTone: "ivory",
    notes: {
      top: ["Calabrian Bergamot", "Yuzu Zest", "White Aldehydes"],
      heart: ["Orange Blossom", "Damask Rose", "Jasmine Grandiflorum"],
      base: ["Creamy Sandalwood", "White Musk", "Golden Amber"],
    },
    intensity: 68,
    year: "2026",
    perfumer: "Camille Beauregard",
    image: "/img/story-atelier.png",
  },
  {
    id: "oud-royale",
    name: "OUD ROYALE",
    subtitle: "Extrait de Parfum",
    tagline: "Rich, warm and powerful.",
    description:
      "Rare Laotian oud woven with molten ambergris, saffron threads, and roasted tonka. An architectural statement of presence.",
    story:
      "Only 1,200 numbered flacons are poured annually from our rarest heartwood reserve. Warm, resinous, and unmistakably sovereign.",
    family: "Amber Oud",
    concentration: "35% Pure Essence",
    longevity: "16+ Hours",
    prices: { "50ml": 340, "100ml": 480 },
    liquidColor: "#7a4412",
    glassTint: "#241910",
    capColor: "#d4b274",
    accentColor: "#d4b274",
    labelTone: "dark",
    notes: {
      top: ["Saffron Threads", "Bitter Almond", "Bergamot"],
      heart: ["Centifolia Rose", "Incense Tears", "Cashmere Wood"],
      base: ["Royal Oud Wood", "Fossilized Amber", "Madagascar Vanilla"],
    },
    intensity: 98,
    year: "2026",
    perfumer: "Laurent Delacroix",
    image: "/img/craft-ingredients.png",
  },
  {
    id: "velvet",
    name: "VELVET",
    subtitle: "Extrait de Parfum",
    tagline: "Soft, sensual and timeless.",
    description:
      "Bourbon vanilla orchid melts into Mysore sandalwood and brushed suede amber. Intimate, hypnotic, and impossibly smooth.",
    story:
      "VELVET was designed to behave like warm cashmere against skin—softening over hours while never losing its sculptural trail.",
    family: "Oriental Gourmand",
    concentration: "30% Pure Essence",
    longevity: "12+ Hours",
    prices: { "50ml": 275, "100ml": 380 },
    liquidColor: "#b87a46",
    glassTint: "#2a1e18",
    capColor: "#c9a96e",
    accentColor: "#c9a96e",
    labelTone: "ivory",
    notes: {
      top: ["Velvet Pear", "Bergamot Mist", "Pink Saffron"],
      heart: ["Turkish Rose", "Orris Butter", "Heliotrope"],
      base: ["Madagascar Vanilla", "Mysore Sandalwood", "Warm Amber"],
    },
    intensity: 82,
    year: "2026",
    perfumer: "Camille Beauregard",
    image: "/img/craft-ingredients.png",
  },
];

export interface IngredientNote {
  id: string;
  name: string;
  tier: "Top Note" | "Heart Note" | "Base Note";
  origin: string;
  facet: string;
  description: string;
  color: string;
  emissive: string;
  shape: "sphere" | "petal" | "pod" | "wood" | "torus" | "crystal";
  position: [number, number, number];
}

export const INGREDIENT_NOTES: IngredientNote[] = [
  {
    id: "bergamot",
    name: "Bergamot",
    tier: "Top Note",
    origin: "Reggio Calabria, Italy",
    facet: "Luminous & Crisp",
    description:
      "Cold-pressed from green-gold peel at dawn to preserve sparkling citrus oil with a refined floral bite.",
    color: "#c8b44c",
    emissive: "#524312",
    shape: "sphere",
    position: [-2.6, 0.9, 0.4],
  },
  {
    id: "rose",
    name: "Rose",
    tier: "Heart Note",
    origin: "Grasse, France",
    facet: "Velvety & Honeyed",
    description:
      "Hand-picked Centifolia petals harvested before sunrise. Over 300 blossoms yield a single drop of absolute.",
    color: "#8f3241",
    emissive: "#3b0c15",
    shape: "petal",
    position: [-1.1, 1.35, -0.5],
  },
  {
    id: "vanilla",
    name: "Vanilla",
    tier: "Base Note",
    origin: "Sava Region, Madagascar",
    facet: "Dark & Balsamic",
    description:
      "Sun-cured Bourbon vanilla pods steeped slowly to reveal smoky, woody facets far beyond simple sweetness.",
    color: "#4a2c1c",
    emissive: "#2b160c",
    shape: "pod",
    position: [1.0, 1.15, 0.2],
  },
  {
    id: "oud",
    name: "Oud Wood",
    tier: "Base Note",
    origin: "Champasak, Laos",
    facet: "Resinous & Sacred",
    description:
      "Decades-old agarwood heartwood distilled in copper alembics for deep leather, smoke, and velvet warmth.",
    color: "#362015",
    emissive: "#1f1007",
    shape: "wood",
    position: [2.5, 0.55, -0.3],
  },
  {
    id: "sandalwood",
    name: "Sandalwood",
    tier: "Base Note",
    origin: "Mysore Heritage Reserve",
    facet: "Creamy & Meditative",
    description:
      "Silky, lactonic heartwood oil that anchors every composition with quiet longevity and skin-like softness.",
    color: "#b08456",
    emissive: "#422c16",
    shape: "torus",
    position: [-1.5, -0.85, 0.5],
  },
  {
    id: "amber",
    name: "Amber",
    tier: "Base Note",
    origin: "Andalusia Labdanum",
    facet: "Molten & Radiant",
    description:
      "A golden accord of fossilized resin, benzoin tears, and cistus labdanum that radiates warmth for hours.",
    color: "#d49a3a",
    emissive: "#69410a",
    shape: "crystal",
    position: [1.3, -0.95, 0.6],
  },
];

export interface Hotspot {
  id: string;
  title: string;
  detail: string;
  position: [number, number, number];
}

export const BOTTLE_HOTSPOTS: Hotspot[] = [
  {
    id: "cap",
    title: "Weighted Magnetic Cap",
    detail: "CNC-milled solid brass finished in brushed champagne gold with a calibrated 1.4kg magnetic seal.",
    position: [0, 1.55, 0.42],
  },
  {
    id: "collar",
    title: "Micro-Atomizer Collar",
    detail: "Precision-machined mist nozzle engineered to disperse an ultra-fine 12-micron olfactory cloud.",
    position: [0.24, 1.02, 0.25],
  },
  {
    id: "glass",
    title: "Architectural Crystal",
    detail: "Heavyweight optical-grade flacon with razor-sharp beveled shoulders and a 14mm weighted base.",
    position: [-0.72, 0.15, 0.45],
  },
  {
    id: "essence",
    title: "90-Day Macerated Extrait",
    detail: "32% pure fragrance oil concentration cold-filtered in Grasse for exceptional depth and sillage.",
    position: [0.55, -0.58, 0.46],
  },
];
