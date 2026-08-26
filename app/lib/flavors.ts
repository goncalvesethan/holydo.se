export const RANGES = [
  "Energy",
  "Hydration",
  "Iced Tea",
  "Milkshake",
  "Syrup",
] as const;

export type Range = (typeof RANGES)[number];

export const ACCENTS = {
  yellow: "var(--holy-yellow)",
  pink: "var(--holy-pink)",
  purple: "var(--holy-purple)",
  blue: "var(--holy-blue)",
  green: "var(--holy-green)",
  sand: "var(--holy-sand)",
} as const;

export type Accent = keyof typeof ACCENTS;

export const ACCENT_KEYS = Object.keys(ACCENTS) as Accent[];

export type CatalogFlavor = {
  id: string;
  name: string;
  range: Range;
  accent: Accent;
};

export type Flavor = CatalogFlavor & {
  /** Doses restantes. 0 = le parfum est ignoré par le tirage. */
  servings: number;
};

export const FLAVORS_KEY = "holy.flavors.v2";
export const PICK_KEY = "holy.pick.v2";

export type DailyPick = {
  /** Local date, YYYY-MM-DD. */
  date: string;
  flavorId: string;
};

/**
 * Catalogue HOLY réel (source : catalogue produits de fr.holy.com).
 * Le stock ne peut contenir que des parfums de cette liste.
 */
export const CATALOG: CatalogFlavor[] = [
  // Energy
  { id: "energy-raspberry-raptor", name: "Raspberry Raptor", range: "Energy", accent: "pink" },
  { id: "energy-kola-koala", name: "Kola Koala", range: "Energy", accent: "sand" },
  { id: "energy-apple-alligator", name: "Apple Alligator", range: "Energy", accent: "green" },
  { id: "energy-wildberry-wolf", name: "Wildberry Wolf", range: "Energy", accent: "purple" },
  { id: "energy-daiquiri-dolphin", name: "Daiquiri Dolphin", range: "Energy", accent: "blue" },
  { id: "energy-capybara-colada", name: "Capybara Colada", range: "Energy", accent: "yellow" },
  { id: "energy-matcha-misaki", name: "Matcha Misaki", range: "Energy", accent: "green" },
  { id: "energy-energy-eel", name: "Energy Eel", range: "Energy", accent: "purple" },
  { id: "energy-burrsday-bunny", name: "BURRsday Bunny", range: "Energy", accent: "blue" },
  { id: "energy-tangerine-tarantula", name: "Tangerine Tarantula", range: "Energy", accent: "yellow" },
  { id: "energy-acai-anaconda", name: "Acai Anaconda", range: "Energy", accent: "purple" },
  { id: "energy-blood-orange-bat", name: "Blood Orange Bat", range: "Energy", accent: "sand" },
  { id: "energy-grapefruit-giraffe", name: "Grapefruit Giraffe", range: "Energy", accent: "pink" },
  { id: "energy-tropical-tiger", name: "Tropical Tiger", range: "Energy", accent: "yellow" },
  { id: "energy-dragon-fruit-dragon", name: "Dragon Fruit Dragon", range: "Energy", accent: "pink" },
  { id: "energy-watermelon-whale", name: "Watermelon Whale", range: "Energy", accent: "pink" },
  { id: "energy-lemon-lizard", name: "Lemon Lizard", range: "Energy", accent: "yellow" },
  { id: "energy-thai-lime-toucan", name: "Thai Lime Toucan", range: "Energy", accent: "green" },
  { id: "energy-kiwi-komodo", name: "Kiwi Komodo", range: "Energy", accent: "green" },
  { id: "energy-peacock-punch", name: "Peacock Punch", range: "Energy", accent: "purple" },
  { id: "energy-cherry-cheetah", name: "Cherry Cheetah", range: "Energy", accent: "pink" },
  { id: "energy-gorilla-s-grape", name: "Gorilla's Grape", range: "Energy", accent: "purple" },
  { id: "energy-peach-panther", name: "Peach Panther", range: "Energy", accent: "sand" },
  { id: "energy-lion-s-lemonade", name: "Lion's Lemonade", range: "Energy", accent: "yellow" },
  { id: "energy-strawberry-shark", name: "Strawberry Shark", range: "Energy", accent: "pink" },
  { id: "energy-pomegranate-piranha", name: "Pomegranate Piranha", range: "Energy", accent: "pink" },
  { id: "energy-cactus-camel", name: "Cactus Camel", range: "Energy", accent: "green" },
  { id: "energy-fruity-frog", name: "Fruity Frog", range: "Energy", accent: "green" },
  { id: "energy-blueberry-bear", name: "Blueberry Bear", range: "Energy", accent: "blue" },
  { id: "energy-citrus-cobra", name: "Citrus Cobra", range: "Energy", accent: "yellow" },
  // Iced Tea
  { id: "tea-citron-x-miel", name: "Citron x Miel", range: "Iced Tea", accent: "yellow" },
  { id: "tea-mangue-x-fruit-de-la-passion", name: "Mangue x Fruit de la passion", range: "Iced Tea", accent: "yellow" },
  { id: "tea-peche", name: "Pêche", range: "Iced Tea", accent: "sand" },
  { id: "tea-framboise-x-vanille", name: "Framboise x Vanille", range: "Iced Tea", accent: "pink" },
  { id: "tea-citron-vert-x-matcha-x-menthe", name: "Citron vert x Matcha x Menthe", range: "Iced Tea", accent: "green" },
  { id: "tea-acai", name: "Açaï", range: "Iced Tea", accent: "purple" },
  { id: "tea-fraise-x-hibiscus", name: "Fraise x Hibiscus", range: "Iced Tea", accent: "pink" },
  { id: "tea-the-vert", name: "Thé vert", range: "Iced Tea", accent: "green" },
  { id: "tea-the-noir", name: "Thé noir", range: "Iced Tea", accent: "sand" },
  { id: "tea-hibiscus", name: "Hibiscus", range: "Iced Tea", accent: "pink" },
  { id: "tea-darjeeling-x-miel", name: "Darjeeling x Miel", range: "Iced Tea", accent: "sand" },
  { id: "tea-melon-canari", name: "Melon canari", range: "Iced Tea", accent: "yellow" },
  { id: "tea-pasteque", name: "Pastèque", range: "Iced Tea", accent: "pink" },
  { id: "tea-raisin-rouge", name: "Raisin rouge", range: "Iced Tea", accent: "purple" },
  { id: "tea-pomme", name: "Pomme", range: "Iced Tea", accent: "green" },
  { id: "tea-mure", name: "Mûre", range: "Iced Tea", accent: "purple" },
  // Hydration
  { id: "hydra-peche-blanche", name: "Pêche blanche", range: "Hydration", accent: "sand" },
  { id: "hydra-cerise-griotte", name: "Cerise griotte", range: "Hydration", accent: "pink" },
  { id: "hydra-fraise-x-kiwi", name: "Fraise x Kiwi", range: "Hydration", accent: "pink" },
  { id: "hydra-pomme-verte", name: "Pomme Verte", range: "Hydration", accent: "green" },
  { id: "hydra-myrtille", name: "Myrtille", range: "Hydration", accent: "blue" },
  { id: "hydra-abricot", name: "Abricot", range: "Hydration", accent: "sand" },
  { id: "hydra-matcha-pomme-verte-kiwi", name: "Matcha, Pomme Verte & Kiwi", range: "Hydration", accent: "green" },
  { id: "hydra-fruit-du-dragon", name: "Fruit du dragon", range: "Hydration", accent: "pink" },
  { id: "hydra-multivitamine", name: "Multivitaminé", range: "Hydration", accent: "yellow" },
  { id: "hydra-orange", name: "Orange", range: "Hydration", accent: "sand" },
  { id: "hydra-fruit-de-la-passion", name: "Fruit de la passion", range: "Hydration", accent: "yellow" },
  { id: "hydra-goyave", name: "Goyave", range: "Hydration", accent: "pink" },
  { id: "hydra-pasteque", name: "Pastèque", range: "Hydration", accent: "pink" },
  { id: "hydra-noix-de-coco", name: "Noix de coco", range: "Hydration", accent: "sand" },
  { id: "hydra-ananas", name: "Ananas", range: "Hydration", accent: "yellow" },
  { id: "hydra-citron", name: "Citron", range: "Hydration", accent: "yellow" },
  { id: "hydra-canneberge", name: "Canneberge", range: "Hydration", accent: "pink" },
  { id: "hydra-poire", name: "Poire", range: "Hydration", accent: "green" },
  { id: "hydra-pamplemousse", name: "Pamplemousse", range: "Hydration", accent: "pink" },
  // Milkshake
  { id: "shake-cafe-glace-caramel", name: "Café Glacé Caramel", range: "Milkshake", accent: "sand" },
  { id: "shake-cafe-glace-latte", name: "Café Glacé Latte", range: "Milkshake", accent: "sand" },
  { id: "shake-cafe-glace-noisette", name: "Café Glacé Noisette", range: "Milkshake", accent: "sand" },
  { id: "shake-matcha-latte", name: "Matcha Latte", range: "Milkshake", accent: "green" },
  { id: "shake-caramel", name: "Caramel", range: "Milkshake", accent: "sand" },
  { id: "shake-fraise", name: "Fraise", range: "Milkshake", accent: "pink" },
  { id: "shake-banane", name: "Banane", range: "Milkshake", accent: "yellow" },
  { id: "shake-noisette", name: "Noisette", range: "Milkshake", accent: "sand" },
  { id: "shake-vanille", name: "Vanille", range: "Milkshake", accent: "yellow" },
  // Syrup
  { id: "syrup-grapefruit", name: "Grapefruit", range: "Syrup", accent: "pink" },
  { id: "syrup-elderflower-lime", name: "Elderflower Lime", range: "Syrup", accent: "green" },
  { id: "syrup-strawberry", name: "Strawberry", range: "Syrup", accent: "pink" },
  { id: "syrup-tangerine-yuzu", name: "Tangerine Yuzu", range: "Syrup", accent: "yellow" },
  { id: "syrup-raspberry", name: "Raspberry", range: "Syrup", accent: "pink" },
  { id: "syrup-pomegranate", name: "Pomegranate", range: "Syrup", accent: "pink" },
  { id: "syrup-mango", name: "Mango", range: "Syrup", accent: "yellow" },
  { id: "syrup-peach", name: "Peach", range: "Syrup", accent: "sand" },
  { id: "syrup-green-apple", name: "Green Apple", range: "Syrup", accent: "green" },
  { id: "syrup-cola-ice-pop", name: "Cola Ice Pop", range: "Syrup", accent: "sand" },
];

export const CATALOG_BY_ID = new Map(CATALOG.map((f) => [f.id, f]));

/** Stock de démarrage : quelques parfums du catalogue avec des doses. */
const STARTER_STOCK: Record<string, number> = {
  "energy-raspberry-raptor": 12,
  "energy-kola-koala": 8,
  "energy-apple-alligator": 10,
  "energy-wildberry-wolf": 6,
  "energy-daiquiri-dolphin": 5,
  "hydra-peche-blanche": 9,
  "hydra-cerise-griotte": 7,
  "tea-citron-x-miel": 11,
  "tea-mangue-x-fruit-de-la-passion": 4,
  "shake-cafe-glace-caramel": 3,
};

export const DEFAULT_FLAVORS: Flavor[] = Object.entries(STARTER_STOCK).map(
  ([id, servings]) => {
    const entry = CATALOG_BY_ID.get(id);
    if (!entry) throw new Error(`Parfum inconnu au catalogue : ${id}`);
    return { ...entry, servings };
  },
);

export function todayKey(date = new Date()): string {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

function isFlavor(value: unknown): value is Flavor {
  if (typeof value !== "object" || value === null) return false;
  const f = value as Record<string, unknown>;
  return (
    typeof f.id === "string" &&
    CATALOG_BY_ID.has(f.id) &&
    typeof f.name === "string" &&
    typeof f.servings === "number" &&
    RANGES.includes(f.range as Range) &&
    ACCENT_KEYS.includes(f.accent as Accent)
  );
}

export function loadFlavors(): Flavor[] {
  try {
    const raw = localStorage.getItem(FLAVORS_KEY);
    if (!raw) return DEFAULT_FLAVORS;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_FLAVORS;
    // Nom, gamme et couleur viennent toujours du catalogue : seul le nombre de
    // doses est propre à l'utilisateur.
    return parsed.filter(isFlavor).map((f) => ({
      ...(CATALOG_BY_ID.get(f.id) as CatalogFlavor),
      servings: Math.max(0, Math.round(f.servings)),
    }));
  } catch {
    return DEFAULT_FLAVORS;
  }
}

export function saveFlavors(flavors: Flavor[]): void {
  try {
    localStorage.setItem(FLAVORS_KEY, JSON.stringify(flavors));
  } catch {
    /* quota plein ou storage bloqué : on garde l'état en mémoire */
  }
}

export function loadPick(): DailyPick | null {
  try {
    const raw = localStorage.getItem(PICK_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const p = parsed as Record<string, unknown>;
    if (typeof p.date !== "string" || typeof p.flavorId !== "string") return null;
    return { date: p.date, flavorId: p.flavorId };
  } catch {
    return null;
  }
}

export function savePick(pick: DailyPick | null): void {
  try {
    if (pick) localStorage.setItem(PICK_KEY, JSON.stringify(pick));
    else localStorage.removeItem(PICK_KEY);
  } catch {
    /* ignore */
  }
}

export function inStock(flavors: Flavor[]): Flavor[] {
  return flavors.filter((f) => f.servings > 0);
}

/** Parfums du catalogue absents du stock, pour le formulaire d'ajout. */
export function missingFromStock(flavors: Flavor[]): CatalogFlavor[] {
  const owned = new Set(flavors.map((f) => f.id));
  return CATALOG.filter((f) => !owned.has(f.id));
}

/** Tirage uniforme parmi les parfums en stock, en évitant `excludeId` si possible. */
export function drawFlavor(flavors: Flavor[], excludeId?: string): Flavor | null {
  const pool = inStock(flavors);
  if (pool.length === 0) return null;
  const candidates =
    pool.length > 1 && excludeId ? pool.filter((f) => f.id !== excludeId) : pool;
  const list = candidates.length > 0 ? candidates : pool;
  return list[Math.floor(Math.random() * list.length)];
}
