import type { NextConfig } from "next";

// Fully static site (hosted on Cloudflare Pages). The host does not resize
// pictures, so keep files in public/ small: webp, at most 1600 px wide.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
