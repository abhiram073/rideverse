import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 95, 100],
    unoptimized: false,
  },
};

export default nextConfig;
