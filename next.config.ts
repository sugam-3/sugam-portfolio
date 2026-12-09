import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  // This block connects Tailwind CSS to your stylesheets. Keep it.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;