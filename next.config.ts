import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev badge covers the first screen's bottom row
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
