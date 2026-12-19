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
    const isProd = process.env.NODE_ENV === "production";
    /* 'unsafe-inline' scripts are needed by the theme script and Next's inline
       bootstrap on statically generated pages (nonces would force every page to
       render per request, which costs speed). Everything else is locked to 'self'. */
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      "upgrade-insecure-requests",
    ].join("; ");

    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          /* Production only: dev needs eval + websockets for hot reload, and HSTS on localhost is a nuisance */
          ...(isProd
            ? [
                { key: "Content-Security-Policy", value: csp },
                { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
              ]
            : []),
        ],
      },
      {
        /* Never cache the admin panel anywhere (browser, CDN) */
        source: "/admin",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
