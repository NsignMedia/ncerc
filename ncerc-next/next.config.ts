import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "export",

  images: {

    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      { protocol: "https", hostname: "dyjws44yo4y63.cloudfront.net" },
    ],
  },
};

export default nextConfig;