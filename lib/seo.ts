import type { Metadata } from "next";

export interface SeoFirmContext {
  name?: string;
  brandCase?: string;
  tagline?: string;
  website?: string;
}

export function resolveSiteBaseOrigin(rawWebsite?: string): string {
  const candidate =
    rawWebsite?.trim() || process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (candidate) {
    try {
      return new URL(candidate).origin;
    } catch {
      // Fallback below when URL is invalid
    }
  }
  return "https://nayayam.in";
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
  firm,
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
  firm?: SeoFirmContext;
}): Metadata {
  const baseOrigin = resolveSiteBaseOrigin(firm?.website);
  const canonicalUrl = new URL(path, baseOrigin).toString();
  const brandLabel = firm?.brandCase?.trim() || firm?.name?.trim() || "";
  const fullTitle =
    brandLabel && !title.toLowerCase().includes(brandLabel.toLowerCase())
      ? `${title} | ${brandLabel}`
      : title;
  const siteName =
    firm?.name && firm?.tagline
      ? `${firm.name} — ${firm.tagline}`
      : firm?.name || brandLabel || undefined;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      ...(siteName ? { siteName } : {}),
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
