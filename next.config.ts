import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático para GitHub Pages: genera HTML/CSS/JS planos en out/
  output: "export",
  // false → genera remesas.html, igual que las URLs del sitio anterior (/remesas.html)
  trailingSlash: false,
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
  },
  // cacheComponents / partialPrefetching activan PPR, que no es compatible con output: "export"
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
