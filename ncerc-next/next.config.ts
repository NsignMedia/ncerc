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
    ],
  },

  // Files that moved from /public to S3: old paths now redirect to CloudFront
  async redirects() {
    return ["images", "documents"].map((dir) => ({
      source: `/${dir}/:path*`,
      destination: `${ASSET_URL}/${dir}/:path*`,
      permanent: false, // change to true later, once everything is confirmed working
    }));
  },
};

export default nextConfig;