export const LOCALES = ["en", "fr"] as const;

export type Locale = (typeof LOCALES)[number];

/** L'anglais est la langue par défaut de l'application. */
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_KEY = "holy.locale.v1";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && LOCALES.includes(value as Locale);
}

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  fr: "FR",
};

export type Messages = {
  // En-tête
  tagline: string;
  stockButton: (count: number) => string;
  switchLanguage: string;
  marquee: string;
  // Tirage
  drawing: string;
  pickOfTheDay: string;
  noDrawYet: string;
  idlePrompt: string;
  servingsLeft: (count: number) => string;
  draw: string;
  drawAgain: string;
  drank: string;
  emptyStockTitle: string;
  emptyStock: string;
  reloadStarter: string;
  myStock: string;
  footer: string;
  // Modale
  manageAria: string;
  modalTitle: string;
  close: string;
  addFlavour: string;
  loadStarter: string;
  editTitle: string;
  addTitle: string;
  flavourLabel: string;
  servingsLabel: string;
  save: string;
  add: string;
  cancel: string;
  edit: string;
  remove: string;
  confirm: string;
  noFlavourSaved: string;
  catalogueComplete: string;
  // Recherche du catalogue
  searchPlaceholder: string;
  searchAria: string;
  allRanges: string;
  optionsAria: string;
  noMatch: string;
  resultCount: (shown: number, total: number) => string;
  // Champ de doses
  removeServing: (flavour: string) => string;
  addServing: (flavour: string) => string;
  servingsOf: (flavour: string) => string;
};

const en: Messages = {
  tagline: "flavour of the day",
  stockButton: (count) => `My stock (${count})`,
  switchLanguage: "Passer en français",
  marquee: "Softdrink Revolution ★ Zero sugar ★",

  drawing: "Drawing…",
  pickOfTheDay: "Your flavour of the day",
  noDrawYet: "No draw today",
  idlePrompt: "Hit the button",
  servingsLeft: (count) => `${count} serving${count > 1 ? "s" : ""} left`,
  draw: "Draw",
  drawAgain: "Draw again",
  drank: "Drank it −1",
  emptyStockTitle: "Nothing left to drink",
  emptyStock:
    "No serving left in your stock. Add flavours from “My stock”, or reload the starter stock.",
  reloadStarter: "Reload the starter stock",
  myStock: "My stock",
  footer:
    "Stock kept locally on this device. Personal project, not affiliated with HOLY.",

  manageAria: "Manage my flavours",
  modalTitle: "My flavours",
  close: "Close",
  addFlavour: "Add a flavour",
  loadStarter: "Load the starter stock",
  editTitle: "Edit flavour",
  addTitle: "Add a HOLY flavour",
  flavourLabel: "Flavour",
  servingsLabel: "Servings",
  save: "Save",
  add: "Add",
  cancel: "Cancel",
  edit: "Edit",
  remove: "Delete",
  confirm: "Confirm",
  noFlavourSaved: "No flavour saved.",
  catalogueComplete: "The whole HOLY catalogue is already in your stock.",

  searchPlaceholder: "Search a flavour…",
  searchAria: "Search a flavour",
  allRanges: "All",
  optionsAria: "Catalogue flavours",
  noMatch: "No flavour matches.",
  resultCount: (shown, total) =>
    `${shown} flavour${shown > 1 ? "s" : ""} out of ${total} available`,

  removeServing: (flavour) => `Remove a serving of ${flavour}`,
  addServing: (flavour) => `Add a serving of ${flavour}`,
  servingsOf: (flavour) => `Servings of ${flavour}`,
};

const fr: Messages = {
  tagline: "parfum du jour",
  stockButton: (count) => `Mes stocks (${count})`,
  switchLanguage: "Switch to English",
  marquee: "Softdrink Revolution ★ Zéro sucre ★",

  drawing: "Tirage en cours…",
  pickOfTheDay: "Ton parfum du jour",
  noDrawYet: "Aucun tirage aujourd'hui",
  idlePrompt: "Appuie sur le bouton",
  servingsLeft: (count) =>
    `${count} dose${count > 1 ? "s" : ""} restante${count > 1 ? "s" : ""}`,
  draw: "Tirer au sort",
  drawAgain: "Retirer au sort",
  drank: "Je l'ai bu −1",
  emptyStockTitle: "Plus rien à boire",
  emptyStock:
    "Aucune dose restante dans ton stock. Ajoute des parfums depuis « Mes stocks », ou recharge le stock de départ.",
  reloadStarter: "Recharger le stock de départ",
  myStock: "Mon stock",
  footer:
    "Stocks gardés en local sur cet appareil. Projet perso, non affilié à HOLY.",

  manageAria: "Gérer mes parfums",
  modalTitle: "Mes parfums",
  close: "Fermer",
  addFlavour: "Ajouter un parfum",
  loadStarter: "Charger le stock de départ",
  editTitle: "Modifier le parfum",
  addTitle: "Ajouter un parfum HOLY",
  flavourLabel: "Parfum",
  servingsLabel: "Doses",
  save: "Enregistrer",
  add: "Ajouter",
  cancel: "Annuler",
  edit: "Éditer",
  remove: "Suppr.",
  confirm: "Confirmer",
  noFlavourSaved: "Aucun parfum enregistré.",
  catalogueComplete: "Tout le catalogue HOLY est déjà dans ton stock.",

  searchPlaceholder: "Rechercher un parfum…",
  searchAria: "Rechercher un parfum",
  allRanges: "Toutes",
  optionsAria: "Parfums du catalogue",
  noMatch: "Aucun parfum ne correspond.",
  resultCount: (shown, total) =>
    `${shown} parfum${shown > 1 ? "s" : ""} sur ${total} disponible${total > 1 ? "s" : ""}`,

  removeServing: (flavour) => `Retirer une dose de ${flavour}`,
  addServing: (flavour) => `Ajouter une dose de ${flavour}`,
  servingsOf: (flavour) => `Doses de ${flavour}`,
};

export const MESSAGES: Record<Locale, Messages> = { en, fr };
