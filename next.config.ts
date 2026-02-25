import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "t2.gstatic.com" },
    ],
  },
}

export default nextConfig;
