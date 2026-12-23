import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev badge covers the first screen's bottom row
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  // Storybook is built into public/storybook. Next.js does not serve a folder's
  // index.html, so /storybook and /storybook/ lead to the file itself.
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
