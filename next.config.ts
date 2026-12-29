import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [new URL(`${process.env.IMAGES_URL}/**`)],
  },
};

export default nextConfig;
