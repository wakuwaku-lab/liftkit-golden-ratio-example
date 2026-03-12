import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  output: "export",
  distDir: "docs/app",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
