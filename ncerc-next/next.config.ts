
import type { NextConfig } from "next";

const ASSET_URL = (
  process.env.NEXT_PUBLIC_ASSET_URL || "https://dyjws44yo4y63.cloudfront.net"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "dyjws44yo4y63.cloudfront.net" },
      { protocol: "https", hostname: "ngi-group-bucket.s3.ap-southeast-2.amazonaws.com" },
    ],
  },

  experimental: {
    // Reduce parallel build processes to avoid EMFILE errors.
    cpus: 1,
    staticGenerationMaxConcurrency: 1,
    staticGenerationMinPagesPerWorker: 25,
  },

  async redirects() {
    return [
      { source: "/index", destination: "/", permanent: true },
      ...["images", "documents"].map((dir) => ({
        source: `/${dir}/:path*`,
        destination: `${ASSET_URL}/${dir}/:path*`,
        permanent: false,
      })),
    ];
  },
  async rewrites() {
    return [
      {
        source: "/backend-api/:path*",
        destination: "https://ncerc-backend-ic2r.onrender.com/api/:path*",
      },
    ];
  },
};

export default nextConfig;
