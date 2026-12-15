import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const base = siteUrl();
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/portal", "/api/"] },
      // Answer-engine crawlers: allowed so AI assistants can read and cite the site (SEO pack section 1).
      { userAgent: ["OAI-SearchBot", "PerplexityBot"], allow: "/", disallow: ["/portal", "/api/"] },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
