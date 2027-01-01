import type { MetadataRoute } from "next";
import { getSiteContent } from "@/lib/cms";
import { resolveSiteBaseOrigin } from "@/lib/seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { firm } = await getSiteContent();
  const baseOrigin = resolveSiteBaseOrigin(firm.website);

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api", "/api/"],
      },
    ],
    sitemap: `${baseOrigin}/sitemap.xml`,
    host: baseOrigin,
  };
}
