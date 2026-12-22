import type { NextConfig } from "next";

// A static export: `next build` writes plain files to `out/`, so any web host can serve the site.
// Cache Components and Partial Prefetching are not supported with static export yet.
// BASE_PATH is only set by the GitHub Pages preview, which serves the site from a sub-folder.
const nextConfig: NextConfig = {
  basePath: process.env.BASE_PATH || undefined,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
