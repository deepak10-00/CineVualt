import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/t/p/**",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
    // Suppress upstream image errors in console
    dangerouslyAllowSVG: true,
    unoptimized: false,
  },
  // Suppress dev server warnings
  logging: {
    fetches: {
      fullUrl: false,
    },
  },
};

export default nextConfig;
