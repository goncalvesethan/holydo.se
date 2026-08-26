import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_DESCRIPTION, SITE_NAME } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

export const OG_ALT = `${SITE_NAME} - draw your HOLY flavour of the day`;

export const OG_CONTENT_TYPE = "image/png";

/**
 * Carte de partage, rendue au build par Satori. Seuls flexbox et un sous-ensemble
 * de CSS sont supportés : pas de grid, pas de classes Tailwind, styles en ligne.
 */
export async function renderOgCard() {
  const logo = await readFile(join(process.cwd(), "public", "holy-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 26,
          padding: 72,
          background: "#f8f4ed",
          border: "16px solid #0e1311",
          color: "#0e1311",
          fontWeight: 800,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" width={340} height={197} />

        <div
          style={{
            display: "flex",
            fontSize: 86,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
          }}
        >
          Flavour of the day
        </div>

        <div
          style={{
            display: "flex",
            maxWidth: 900,
            textAlign: "center",
            fontSize: 32,
            fontWeight: 400,
            lineHeight: 1.35,
            color: "#726f6a",
          }}
        >
          {SITE_DESCRIPTION}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 22,
            padding: "20px 44px",
            borderRadius: 999,
            background: "#ffd007",
            border: "6px solid #0e1311",
            fontSize: 34,
            // Satori ne recentre pas le texte dans la boîte : sans lineHeight
            // explicite, la pastille est trop courte et le mot déborde.
            lineHeight: 1,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {SITE_NAME}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
