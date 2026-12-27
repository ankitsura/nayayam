import type { MetadataRoute } from "next";
import { getAllInsights, getAllPracticeAreas, getSiteContent } from "@/lib/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, practiceAreas, insights] = await Promise.all([
    getSiteContent(),
    getAllPracticeAreas(),
    getAllInsights(),
  ]);

  const baseUrl = site.firm.website;
  const lastModified = new Date("2026-12-27");

  const staticRoutes = [
    "/",
    "/about",
    "/founder",
    "/practice-areas",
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

  const practiceRoutes = practiceAreas.map((area) => ({
    url: `${baseUrl}/practice-areas/${area.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const insightRoutes = insights.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: new Date(article.publicationDate),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...practiceRoutes, ...insightRoutes];
}
