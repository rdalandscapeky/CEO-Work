import type { MetadataRoute } from "next";
import { services, siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...["/services", "/gallery", "/about", "/contact"].map((path) => ({
      url: `${siteConfig.siteUrl}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...services.map(({ slug }) => ({
      url: `${siteConfig.siteUrl}/services/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["/privacy", "/terms"].map((path) => ({
      url: `${siteConfig.siteUrl}${path}`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
