import type { NextConfig } from "next";

const isGhPages = process.env.GITHUB_ACTIONS === "true";
const basePath = isGhPages ? "/merchie" : "";

const nextConfig: NextConfig = {
  ...(isGhPages ? { output: "export" as const } : {}),
  trailingSlash: true,
  basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
