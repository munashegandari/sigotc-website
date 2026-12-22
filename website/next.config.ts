import type { NextConfig } from "next";

// A static export: `next build` writes plain files to `out/`, so any web host can serve the site.
// Cache Components and Partial Prefetching are not supported with static export yet.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
