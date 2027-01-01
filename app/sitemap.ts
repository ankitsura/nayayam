import type { MetadataRoute } from "next";
import { getAllInsights, getAllPracticeAreas, getSiteContent } from "@/lib/cms";
import { resolveSiteBaseOrigin } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, practiceAreas, insights] = await Promise.all([
    getSiteContent(),
    getAllPracticeAreas(),
    getAllInsights(),
  ]);

  const baseUrl = resolveSiteBaseOrigin(site.firm.website);
  const parsedUpdated = site.updatedAt ? new Date(site.updatedAt) : null;
  const lastModified =
    parsedUpdated && !Number.isNaN(parsedUpdated.getTime())
      ? parsedUpdated
      : new Date("2027-01-01");

  const staticRoutes = [
    "/",
    "/about",
    "/team",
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

  const insightRoutes = insights.map((article) => {
    const parsedDate = article.publicationDate
      ? new Date(article.publicationDate)
      : null;
    return {
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified:
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate
          : lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  return [...staticRoutes, ...practiceRoutes, ...insightRoutes];
}
