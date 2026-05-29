import type { NextConfig } from "next";

// Set by the GitHub Pages workflow to the repo name (e.g. "/Portfolio").
// Empty locally so dev + root-hosted builds work unchanged.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
