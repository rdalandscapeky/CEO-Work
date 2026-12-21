import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...["/privacy", "/terms"].map((path) => ({
      url: `${siteConfig.siteUrl}${path}`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
