import type { MetadataRoute } from "next";
import { FIRM } from "@/data/firm";
import { PRACTICE_AREAS } from "@/data/practice-areas";
import { INSIGHTS } from "@/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = FIRM.website;
  const lastModified = new Date("2026-12-12");

  const staticRoutes = [
    "/",
    "/about",
    "/founder",
    "/practice-areas",
    "/jurisdictions",
    "/insights",
    "/contact",
    "/disclaimer",
    "/privacy-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const practiceRoutes = PRACTICE_AREAS.map((area) => ({
    url: `${baseUrl}/practice-areas/${area.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const insightRoutes = INSIGHTS.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: new Date(article.publicationDate),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...practiceRoutes, ...insightRoutes];
}
