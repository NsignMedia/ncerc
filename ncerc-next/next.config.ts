import type { NextConfig } from "next";

const ASSET_URL = (
  process.env.NEXT_PUBLIC_ASSET_URL || "https://dyjws44yo4y63.cloudfront.net"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),

  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "dyjws44yo4y63.cloudfront.net" },
    ],
  },

  // experimental: {
  //   cpus: 1,
  //   staticGenerationMaxConcurrency: 1,
  //   staticGenerationMinPagesPerWorker: 25,
  // },

  async redirects() {
    return ["images", "documents"].map((dir) => ({
      source: `/${dir}/:path*`,
      destination: `${ASSET_URL}/${dir}/:path*`,
      permanent: false,
    }));
  },
};

export default nextConfig;