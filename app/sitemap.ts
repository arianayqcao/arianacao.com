import type { MetadataRoute } from "next";
import { portfolioPages, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(portfolioPages).map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
