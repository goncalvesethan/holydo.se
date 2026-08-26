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

export type Flavor = {
  id: string;
  name: string;
  range: Range;
  accent: Accent;
  /** Servings left in stock. 0 means the flavor is skipped by the draw. */
  servings: number;
};

export const FLAVORS_KEY = "holy.flavors.v1";
export const PICK_KEY = "holy.pick.v1";

export type DailyPick = {
  /** Local date, YYYY-MM-DD. */
  date: string;
  flavorId: string;
};

/** Catalogue HOLY de départ, servi tant que rien n'est stocké. */
export const DEFAULT_FLAVORS: Flavor[] = [
  { id: "raspberry-raptor", name: "Raspberry Raptor", range: "Energy", accent: "pink", servings: 12 },
  { id: "kola-koala", name: "Kola Koala", range: "Energy", accent: "sand", servings: 8 },
  { id: "apple-alligator", name: "Apple Alligator", range: "Energy", accent: "green", servings: 10 },
  { id: "wildberry-wolf", name: "Wildberry Wolf", range: "Energy", accent: "purple", servings: 6 },
  { id: "daiquiri-dolphin", name: "Daiquiri Dolphin", range: "Energy", accent: "blue", servings: 5 },
  { id: "white-peach", name: "White Peach", range: "Hydration", accent: "sand", servings: 9 },
  { id: "sour-cherry", name: "Sour Cherry", range: "Hydration", accent: "pink", servings: 7 },
  { id: "lemon-honey", name: "Lemon Honey", range: "Iced Tea", accent: "yellow", servings: 11 },
  { id: "mango-passionfruit", name: "Mango Passionfruit", range: "Iced Tea", accent: "yellow", servings: 4 },
  { id: "iced-coffee-caramel", name: "Iced Coffee Caramel", range: "Milkshake", accent: "sand", servings: 3 },
];

export function todayKey(date = new Date()): string {
  const offset = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

export function makeId(name: string): string {
  const slug = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "parfum"}-${Math.random().toString(36).slice(2, 7)}`;
}

function isFlavor(value: unknown): value is Flavor {
  if (typeof value !== "object" || value === null) return false;
  const f = value as Record<string, unknown>;
  return (
    typeof f.id === "string" &&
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
    return parsed.filter(isFlavor).map((f) => ({
      ...f,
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

/** Tirage uniforme parmi les parfums en stock, en évitant `excludeId` si possible. */
export function drawFlavor(flavors: Flavor[], excludeId?: string): Flavor | null {
  const pool = inStock(flavors);
  if (pool.length === 0) return null;
  const candidates =
    pool.length > 1 && excludeId ? pool.filter((f) => f.id !== excludeId) : pool;
  const list = candidates.length > 0 ? candidates : pool;
  return list[Math.floor(Math.random() * list.length)];
}
