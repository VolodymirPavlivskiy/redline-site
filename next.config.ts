import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML export for GitHub Pages (custom domain, so no basePath).
  // With trailingSlash: false, /privacy is written as privacy.html, so the
  // old *.html URLs keep working.
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  // Not supported with output: "export".
  cacheComponents: false,
  partialPrefetching: false,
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
