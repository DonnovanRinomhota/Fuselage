import type { MetadataRoute } from "next";
import { sectors, supplyPages } from "@/lib/site";
import { siteUrl } from "@/lib/seo";

// The 11 indexable pages from the SEO pack. lastModified is the build time, so it updates on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const lastModified = new Date();
  const paths = ["", "/procurement", ...supplyPages.map((p) => p.path), ...sectors.map((s) => `/sectors/${s.slug}`), "/about", "/contact"];
  return paths.map((p) => ({ url: `${base}${p}`, lastModified, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.8 }));
}
