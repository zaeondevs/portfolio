import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Strict mode for catching React issues early */
  reactStrictMode: true,

  /* Dev only: let the dev server answer pages opened via 127.0.0.1 or this PC's
     network IP (e.g. testing on a phone). Without this, Next.js blocks its dev
     scripts for those addresses and the page loads with no interactivity. */
  allowedDevOrigins: ["127.0.0.1", "192.168.29.170"],

  /* Optimise images if you add any later */
  images: {
    formats: ["image/avif", "image/webp"],
  },

  /* Security headers */
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
