import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sortie autonome : `.next/standalone` embarque son propre serveur et les
  // seules dépendances utilisées, ce qui donne une image Docker minimale.
  output: "standalone",
};

export default nextConfig;
