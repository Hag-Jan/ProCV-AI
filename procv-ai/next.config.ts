import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    // Temporarily ignore ESLint errors during builds while scaffolding
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
