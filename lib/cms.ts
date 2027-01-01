import "server-only";

import { cacheLife, cacheTag, io } from "next/cache";
import { FIRM, ABOUT_CONTENT } from "@/data/firm";
import { FOUNDER } from "@/data/founder";
import { PRACTICE_AREAS } from "@/data/practice-areas";
import { INSIGHTS } from "@/data/insights";
import { getDb } from "@/lib/mongodb";
import type {
  SiteContentDocument,
  CmsPracticeArea,
  CmsInsightArticle,
} from "@/lib/cms-types";

export const CMS_TAGS = {
  all: "cms-content",
  site: "cms-site",
  practiceAreas: "cms-practice-areas",
  insights: "cms-insights",
} as const;

export function getDefaultSiteContent(): SiteContentDocument {
  return {
    firm: {
      name: FIRM.name,
      brandCase: FIRM.brandCase,
      tagline: FIRM.tagline,
      website: FIRM.website,
      headquarters: FIRM.headquarters,
      officeAddress: { ...FIRM.officeAddress },
      contact: { ...FIRM.contact },
      founderName: FIRM.founderName,
      founderDesignation: FIRM.founderDesignation,
      heroSupportingText: FIRM.heroSupportingText,
      heroAdditionalLine: FIRM.heroAdditionalLine,
      introHeading: FIRM.introHeading,
      introBody: FIRM.introBody,
      navigation: [...FIRM.navigation],
      legalLinks: [...FIRM.legalLinks],
      disclaimerParagraphs: [...FIRM.disclaimerParagraphs],
      bciComplianceNotice: FIRM.bciComplianceNotice,
    },
    about: {
      lead: [...ABOUT_CONTENT.lead],
      sections: ABOUT_CONTENT.sections.map((s) => ({
        index: s.index,
        id: s.id,
        title: s.title,
        subtitle: s.subtitle,
        paragraphs: [...s.paragraphs],
      })),
    },
    founder: {
      name: FOUNDER.name,
      designation: FOUNDER.designation,
      roleTitle: FOUNDER.roleTitle,
      location: FOUNDER.location,
      shortBio: [...FOUNDER.shortBio],
      qualifications: FOUNDER.qualifications.map((q) => ({ ...q })),
      journeyTimeline: FOUNDER.journeyTimeline.map((j) => ({ ...j })),
    },
    media: {
      logoOriginalUrl: "",
      logoTransparentUrl: "",
      monogramUrl: "",
      founderPortraitUrl: "",
      heroImageUrl: "/images/architecture/hero-judicial-colonnade.webp",
      aboutImageUrl: "/images/architecture/chandigarh-civic-geometry.webp",
      insightsImageUrl: "/images/architecture/legal-research-library.webp",
    },
    legalPages: {
      disclaimerSections: [
        {
          title: "2. No Legal Advice & No Advocate-Client Relationship",
          paragraphs: [
            "The material on this website—including practice-area descriptions and entries published under Nayayam Legal Insights—does not constitute legal advice, legal opinion or professional representation, and must not be relied upon as a substitute for specific legal counsel based on verified facts and applicable law.",
            "Accessing this website, reading its contents, or sending a correspondence inquiry via email or the informational contact page does not create an advocate-client relationship between the user and Nayayam or its Advocates.",
          ],
        },
        {
          title: "3. Office Location",
          paragraphs: [
            "Nayayam maintains its office at 545, Sukhna Enclave, Chandigarh – 160103, India.",
          ],
        },
        {
          title: "4. Demonstration Research Templates",
          paragraphs: [
            "Any entries within Nayayam Legal Insights explicitly marked as sample demonstration templates are structural placeholders only and do not represent verified case summaries or legal propositions.",
          ],
        },
        {
          title: "5. Confidentiality Caution",
          paragraphs: [
            "Users are requested not to transmit confidential, privileged or time-sensitive case materials unsolicited through electronic communication channels prior to formal engagement.",
          ],
        },
      ],
      privacySections: [
        {
          title: "1. Purpose & Scope",
          paragraphs: [
            "Nayayam respects the privacy of visitors accessing https://nayayam.in. This Privacy Policy explains how limited information shared voluntarily by visitors is handled.",
          ],
        },
        {
          title: "2. Information Voluntarily Provided",
          paragraphs: [
            "When you initiate correspondence by email (info@nayayam.in), telephone (+91 8396990225) or through the informational contact page, you may choose to provide your name, email address, telephone number and a brief non-confidential message. Such details are used solely to respond to your correspondence.",
            "Please avoid submitting sensitive personal data, identity documents or confidential legal briefs through unsecured web forms.",
          ],
        },
        {
          title: "3. Session Storage & Technical Logs",
          paragraphs: [
            "This website uses minimal browser session storage solely to remember whether you have acknowledged the Bar Council of India informational notice during your browsing session. Standard server access logs (such as IP address, browser user-agent and timestamp) may be processed automatically by hosting infrastructure for security and operational reliability.",
          ],
        },
        {
          title: "4. Third-Party Map Embeds",
          paragraphs: [
            "The Contact page embeds a location map for 545, Sukhna Enclave, Chandigarh – 160103, India. Interacting with the embedded map may be subject to the map provider's own privacy terms.",
          ],
        },
        {
          title: "5. No Commercial Sale or Marketing Distribution",
          paragraphs: [
            "Nayayam does not sell, rent or trade visitor contact information to third parties, nor does it use website visitor information for commercial marketing.",
          ],
        },
        {
          title: "6. Contact Regarding Privacy Inquiries",
          paragraphs: [
            "Questions concerning this Privacy Policy or requests to delete voluntarily submitted correspondence may be directed to info@nayayam.in or in writing to 545, Sukhna Enclave, Chandigarh – 160103, India.",
          ],
        },
      ],
    },
    updatedAt: "2026-12-27T00:00:00.000Z",
  };
}

declare global {
  var __nayayamSeedPromise: Promise<void> | undefined;
}

function dedupeBySlug<T extends { slug: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  const unique: T[] = [];
  for (const item of items) {
    if (!seen.has(item.slug)) {
      seen.add(item.slug);
      unique.push(item);
    }
  }
  return unique;
}

async function runCmsSeed(): Promise<void> {
  const db = await getDb();

  const siteColl = db.collection<SiteContentDocument & { _id: string }>(
    "cms_site"
  );
  await siteColl.updateOne(
    { _id: "main" },
    { $setOnInsert: { _id: "main", ...getDefaultSiteContent() } },
    { upsert: true }
  );

  const practiceColl = db.collection<CmsPracticeArea>("cms_practice_areas");
  await practiceColl.createIndex({ slug: 1 }, { unique: true }).catch(() => {});
  const practiceCount = await practiceColl.countDocuments();
  if (practiceCount === 0) {
    const now = new Date().toISOString();
    await practiceColl.bulkWrite(
      PRACTICE_AREAS.map((area) => ({
        updateOne: {
          filter: { slug: area.slug },
          update: { $setOnInsert: { ...area, updatedAt: now } },
          upsert: true,
        },
      })),
      { ordered: false }
    );
  }

  const insightsColl = db.collection<CmsInsightArticle>("cms_insights");
  await insightsColl.createIndex({ slug: 1 }, { unique: true }).catch(() => {});
  const insightsCount = await insightsColl.countDocuments();
  if (insightsCount === 0) {
    const now = new Date().toISOString();
    await insightsColl.bulkWrite(
      INSIGHTS.map((article) => ({
        updateOne: {
          filter: { slug: article.slug },
          update: { $setOnInsert: { ...article, updatedAt: now } },
          upsert: true,
        },
      })),
      { ordered: false }
    );
  }
}

export async function ensureCmsSeeded(): Promise<void> {
  if (!globalThis.__nayayamSeedPromise) {
    globalThis.__nayayamSeedPromise = runCmsSeed().catch((err) => {
      globalThis.__nayayamSeedPromise = undefined;
      throw err;
    });
  }
  return globalThis.__nayayamSeedPromise;
}

const LEGACY_MEDIA_PATH_MAP: Record<string, string> = {
  "/images/architecture/hero-judicial-colonnade.jpg":
    "/images/architecture/hero-judicial-colonnade.webp",
  "/images/architecture/chandigarh-civic-geometry.jpg":
    "/images/architecture/chandigarh-civic-geometry.webp",
  "/images/architecture/legal-research-library.jpg":
    "/images/architecture/legal-research-library.webp",
};

function normalizeMediaUrl(
  rawUrl: string | undefined,
  fallback: string
): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return fallback;
  return LEGACY_MEDIA_PATH_MAP[trimmed] ?? trimmed;
}

function mergeSiteDefaults(
  raw: Partial<SiteContentDocument> | null
): SiteContentDocument {
  const defaults = getDefaultSiteContent();
  if (!raw) return defaults;
  return {
    firm: {
      ...defaults.firm,
      ...raw.firm,
      officeAddress: {
        ...defaults.firm.officeAddress,
        ...raw.firm?.officeAddress,
      },
      contact: {
        ...defaults.firm.contact,
        ...raw.firm?.contact,
      },
      navigation: raw.firm?.navigation ?? defaults.firm.navigation,
      legalLinks: raw.firm?.legalLinks ?? defaults.firm.legalLinks,
      disclaimerParagraphs:
        raw.firm?.disclaimerParagraphs ?? defaults.firm.disclaimerParagraphs,
    },
    about: {
      lead: raw.about?.lead ?? defaults.about.lead,
      sections: raw.about?.sections ?? defaults.about.sections,
    },
    founder: {
      ...defaults.founder,
      ...raw.founder,
      shortBio: raw.founder?.shortBio ?? defaults.founder.shortBio,
      qualifications:
        raw.founder?.qualifications ?? defaults.founder.qualifications,
      journeyTimeline:
        raw.founder?.journeyTimeline ?? defaults.founder.journeyTimeline,
    },
    media: {
      ...defaults.media,
      ...raw.media,
      heroImageUrl: normalizeMediaUrl(
        raw.media?.heroImageUrl,
        defaults.media.heroImageUrl
      ),
      aboutImageUrl: normalizeMediaUrl(
        raw.media?.aboutImageUrl,
        defaults.media.aboutImageUrl
      ),
      insightsImageUrl: normalizeMediaUrl(
        raw.media?.insightsImageUrl,
        defaults.media.insightsImageUrl
      ),
    },
    legalPages: {
      disclaimerSections:
        raw.legalPages?.disclaimerSections ??
        defaults.legalPages.disclaimerSections,
      privacySections:
        raw.legalPages?.privacySections ?? defaults.legalPages.privacySections,
    },
    updatedAt: raw.updatedAt ?? defaults.updatedAt,
  };
}

async function fetchCachedSiteContent(): Promise<SiteContentDocument> {
  "use cache";
  cacheTag(CMS_TAGS.all, CMS_TAGS.site);
  cacheLife("hours");

  await ensureCmsSeeded();
  const db = await getDb();
  const doc = await db
    .collection<SiteContentDocument & { _id: string }>("cms_site")
    .findOne({ _id: "main" }, { projection: { _id: 0 } });
  return mergeSiteDefaults(doc);
}

/**
 * Reads site content from cache without poisoning the cache on transient DB outages:
 * any MongoDB failure throws out of the `"use cache"` boundary so fallback defaults
 * are returned only for the current request.
 */
export async function getSiteContent(): Promise<SiteContentDocument> {
  try {
    return await fetchCachedSiteContent();
  } catch {
    return getDefaultSiteContent();
  }
}

async function fetchCachedPracticeAreas(): Promise<CmsPracticeArea[]> {
  "use cache";
  cacheTag(CMS_TAGS.all, CMS_TAGS.practiceAreas);
  cacheLife("hours");

  await ensureCmsSeeded();
  const db = await getDb();
  const docs = await db
    .collection<CmsPracticeArea>("cms_practice_areas")
    .find({}, { projection: { _id: 0 } })
    .sort({ index: 1, title: 1 })
    .toArray();
  return docs.length > 0 ? dedupeBySlug(docs) : PRACTICE_AREAS;
}

export async function getAllPracticeAreas(): Promise<CmsPracticeArea[]> {
  try {
    return await fetchCachedPracticeAreas();
  } catch {
    return PRACTICE_AREAS;
  }
}

async function fetchCachedPracticeAreaBySlug(
  slug: string
): Promise<CmsPracticeArea | null> {
  "use cache";
  cacheTag(CMS_TAGS.all, CMS_TAGS.practiceAreas, `practice:${slug}`);
  cacheLife("hours");

  const areas = await fetchCachedPracticeAreas();
  return areas.find((a) => a.slug === slug) ?? null;
}

export async function getCmsPracticeAreaBySlug(
  slug: string
): Promise<CmsPracticeArea | null> {
  try {
    return await fetchCachedPracticeAreaBySlug(slug);
  } catch {
    return PRACTICE_AREAS.find((a) => a.slug === slug) ?? null;
  }
}

async function fetchCachedInsights(): Promise<CmsInsightArticle[]> {
  "use cache";
  cacheTag(CMS_TAGS.all, CMS_TAGS.insights);
  cacheLife("hours");

  await ensureCmsSeeded();
  const db = await getDb();
  const docs = await db
    .collection<CmsInsightArticle>("cms_insights")
    .find({}, { projection: { _id: 0 } })
    .sort({ publicationDate: -1 })
    .toArray();
  return docs.length > 0 ? dedupeBySlug(docs) : INSIGHTS;
}

export async function getAllInsights(): Promise<CmsInsightArticle[]> {
  try {
    return await fetchCachedInsights();
  } catch {
    return INSIGHTS;
  }
}

async function fetchCachedInsightBySlug(
  slug: string
): Promise<CmsInsightArticle | null> {
  "use cache";
  cacheTag(CMS_TAGS.all, CMS_TAGS.insights, `insight:${slug}`);
  cacheLife("hours");

  const items = await fetchCachedInsights();
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getCmsInsightBySlug(
  slug: string
): Promise<CmsInsightArticle | null> {
  try {
    return await fetchCachedInsightBySlug(slug);
  } catch {
    return INSIGHTS.find((item) => item.slug === slug) ?? null;
  }
}

/**
 * Uncached direct readers for the Admin CMS dashboard so admins always edit
 * live MongoDB records without stale cache interference.
 */
export async function getSiteContentDirect(): Promise<SiteContentDocument> {
  await io();
  await ensureCmsSeeded();
  const db = await getDb();
  const doc = await db
    .collection<SiteContentDocument & { _id: string }>("cms_site")
    .findOne({ _id: "main" }, { projection: { _id: 0 } });
  return mergeSiteDefaults(doc);
}

export async function getAllPracticeAreasDirect(): Promise<CmsPracticeArea[]> {
  await io();
  await ensureCmsSeeded();
  const db = await getDb();
  const docs = await db
    .collection<CmsPracticeArea>("cms_practice_areas")
    .find({}, { projection: { _id: 0 } })
    .sort({ index: 1, title: 1 })
    .toArray();
  return dedupeBySlug(docs);
}

export async function getAllInsightsDirect(): Promise<CmsInsightArticle[]> {
  await io();
  await ensureCmsSeeded();
  const db = await getDb();
  const docs = await db
    .collection<CmsInsightArticle>("cms_insights")
    .find({}, { projection: { _id: 0 } })
    .sort({ publicationDate: -1 })
    .toArray();
  return dedupeBySlug(docs);
}
