import "server-only";

import { revalidatePath, revalidateTag } from "next/cache";
import { CMS_TAGS } from "@/lib/cms";

export function revalidateCmsAll(extraPaths: string[] = []): void {
  revalidateTag(CMS_TAGS.all, "max");
  revalidateTag(CMS_TAGS.site, "max");
  revalidateTag(CMS_TAGS.practiceAreas, "max");
  revalidateTag(CMS_TAGS.insights, "max");
  revalidateTag(CMS_TAGS.team, "max");

  const corePaths = [
    "/",
    "/about",
    "/team",
    "/practice-areas",
    "/insights",
    "/contact",
    "/disclaimer",
    "/privacy-policy",
    "/sitemap.xml",
    ...extraPaths,
  ];

  for (const p of corePaths) {
    revalidatePath(p);
  }
}
