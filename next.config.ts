import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Forces pure static HTML/CSS/JS export
  images: {
    // The default image optimizer needs a server; static export serves images as-is.
    unoptimized: true,
  },
};

export default nextConfig;
