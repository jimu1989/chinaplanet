import type { MetadataRoute } from "next";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/account", "/team", "/api/", "/login", "/register", "/reset-password", "/track"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
