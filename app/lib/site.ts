/**
 * Origine publique du site. Surchargeable au build via NEXT_PUBLIC_SITE_URL,
 * les métadonnées Open Graph exigeant des URL absolues.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://holydose.goncalvesethan.fr";

export const SITE_NAME = "HolyDose";

export const SITE_TITLE = "HolyDose — Flavour of the day";

export const SITE_DESCRIPTION =
  "Draw your HOLY flavour of the day from the servings you actually have in stock. " +
  "Everything stays in your browser.";
