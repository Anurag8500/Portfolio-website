import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Serve the OG/Twitter card image with explicit content-type
        // and a short cache so crawlers (Twitter, LinkedIn, etc.) always
        // get a fresh response and never hit a stale 404 cache.
        source: "/og-preview.png",
        headers: [
          { key: "Content-Type", value: "image/png" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
