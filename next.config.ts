import type { NextConfig } from "next";

// Most pages are prerendered. /plan and the /api routes run on Vercel so the 52 week plan updates live.
const nextConfig: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
