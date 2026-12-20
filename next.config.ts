import type { NextConfig } from "next";

// basePath = repository name on GitHub Pages (e.g. "/perfume-store-demo").
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH automatically from the repo,
// so renaming the repository needs no code change.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
