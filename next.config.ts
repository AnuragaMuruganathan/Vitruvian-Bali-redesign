import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // One format, one quality and a short size list keep the optimised-image cache small on Vercel.
  images: {
    qualities: [75],
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [96, 256, 384],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return [
      { source: "/be-an-instructor", destination: "/stott-pilates-training", permanent: true },
      { source: "/junior-class", destination: "/private-class#junior", permanent: true },
      { source: "/senior-class", destination: "/private-class#senior", permanent: true },
      { source: "/specialist-class", destination: "/private-class#specialist", permanent: true },
      { source: "/pre-post-natal", destination: "/private-class#pre-post-natal", permanent: true },
      { source: "/customer-panel", destination: "/#contact", permanent: false },
      { source: "/home", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
