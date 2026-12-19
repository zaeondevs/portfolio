import type { MetadataRoute } from "next";

/* Keep crawlers out of the admin panel */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
  };
}
