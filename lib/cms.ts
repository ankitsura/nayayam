import "server-only";

import { cacheLife, cacheTag, io } from "next/cache";
import { getDb } from "@/lib/mongodb";
import { compareOrderIndex } from "@/lib/validation";
import type {
  SiteContentDocument,
  CmsPracticeArea,
  CmsInsightArticle,
  CmsTeamMember,
} from "@/lib/cms-types";

export const CMS_TAGS = {
  all: "cms-content",
  site: "cms-site",
  practiceAreas: "cms-practice-areas",
  insights: "cms-insights",
  team: "cms-team",
} as const;

export function getEmptySiteContent(): SiteContentDocument {
  return {
    firm: {
      name: "",
      brandCase: "",
      tagline: "",
      website: "",
      headquarters: "",
      officeAddress: {
        line1: "",
        line2: "",
        country: "",
        full: "",
      },
      contact: {
        email: "",
        phoneDisplay: "",
        phoneHref: "",
        emailHref: "",
      },
      founderName: "",
      founderDesignation: "",
      heroSupportingText: "",
      heroAdditionalLine: "",
      introHeading: "",
      introBody: "",
      navigation: [],
      legalLinks: [],
      disclaimerParagraphs: [],
      bciComplianceNotice: "",
    },
    about: {
      lead: [],
      sections: [],
    },
    founder: {
      name: "",
      designation: "",
      roleTitle: "",
      location: "",
      shortBio: [],
      qualifications: [],
      journeyTimeline: [],
    },
    media: {
      logoOriginalUrl: "",
      logoTransparentUrl: "",
      monogramUrl: "",
      founderPortraitUrl: "",
      heroImageUrl: "",
      aboutImageUrl: "",
      insightsImageUrl: "",
    },
    legalPages: {
      disclaimerSections: [],
      privacySections: [],
    },
    updatedAt: "",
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
    { $setOnInsert: { _id: "main", ...getEmptySiteContent() } },
    { upsert: true }
  );

  const practiceColl = db.collection<CmsPracticeArea>("cms_practice_areas");
  await practiceColl.createIndex({ slug: 1 }, { unique: true }).catch(() => {});
  await practiceColl.createIndex({ index: 1 }, { unique: true }).catch(() => {});

  const insightsColl = db.collection<CmsInsightArticle>("cms_insights");
  await insightsColl.createIndex({ slug: 1 }, { unique: true }).catch(() => {});

  const teamColl = db.collection<CmsTeamMember>("cms_team");
  await teamColl.createIndex({ slug: 1 }, { unique: true }).catch(() => {});
  await teamColl.createIndex({ index: 1 }, { unique: true }).catch(() => {});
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

function mergeSiteDefaults(
  raw: Partial<SiteContentDocument> | null
): SiteContentDocument {
  const empty = getEmptySiteContent();
  if (!raw) return empty;
  return {
    firm: {
      ...empty.firm,
      ...raw.firm,
      officeAddress: {
        ...empty.firm.officeAddress,
        ...raw.firm?.officeAddress,
      },
      contact: {
        ...empty.firm.contact,
        ...raw.firm?.contact,
      },
      navigation: raw.firm?.navigation ?? empty.firm.navigation,
      legalLinks: raw.firm?.legalLinks ?? empty.firm.legalLinks,
      disclaimerParagraphs:
        raw.firm?.disclaimerParagraphs ?? empty.firm.disclaimerParagraphs,
    },
    about: {
      lead: raw.about?.lead ?? empty.about.lead,
      sections: raw.about?.sections ?? empty.about.sections,
    },
    founder: {
      ...empty.founder,
      ...raw.founder,
      shortBio: raw.founder?.shortBio ?? empty.founder.shortBio,
      qualifications:
        raw.founder?.qualifications ?? empty.founder.qualifications,
      journeyTimeline:
        raw.founder?.journeyTimeline ?? empty.founder.journeyTimeline,
    },
    media: {
      ...empty.media,
      ...raw.media,
    },
    legalPages: {
      disclaimerSections:
        raw.legalPages?.disclaimerSections ??
        empty.legalPages.disclaimerSections,
      privacySections:
        raw.legalPages?.privacySections ?? empty.legalPages.privacySections,
    },
    updatedAt: raw.updatedAt ?? empty.updatedAt,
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
 * any MongoDB failure throws out of the `"use cache"` boundary so empty defaults
 * are returned only for the current request.
 */
export async function getSiteContent(): Promise<SiteContentDocument> {
  try {
    return await fetchCachedSiteContent();
  } catch {
    return getEmptySiteContent();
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
    .toArray();
  return dedupeBySlug(docs).sort((a, b) =>
    compareOrderIndex(a, b, a.title, b.title)
  );
}

export async function getAllPracticeAreas(): Promise<CmsPracticeArea[]> {
  try {
    return await fetchCachedPracticeAreas();
  } catch {
    return [];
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
    return null;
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
  return dedupeBySlug(docs);
}

export async function getAllInsights(): Promise<CmsInsightArticle[]> {
  try {
    return await fetchCachedInsights();
  } catch {
    return [];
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
    return null;
  }
}

async function fetchCachedTeamMembers(): Promise<CmsTeamMember[]> {
  "use cache";
  cacheTag(CMS_TAGS.all, CMS_TAGS.team);
  cacheLife("hours");

  await ensureCmsSeeded();
  const db = await getDb();
  const docs = await db
    .collection<CmsTeamMember>("cms_team")
    .find({}, { projection: { _id: 0 } })
    .toArray();
  return dedupeBySlug(docs).sort((a, b) =>
    compareOrderIndex(a, b, a.name, b.name)
  );
}

export async function getAllTeamMembers(): Promise<CmsTeamMember[]> {
  try {
    return await fetchCachedTeamMembers();
  } catch {
    return [];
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
    .toArray();
  return dedupeBySlug(docs).sort((a, b) =>
    compareOrderIndex(a, b, a.title, b.title)
  );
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

export async function getAllTeamMembersDirect(): Promise<CmsTeamMember[]> {
  await io();
  await ensureCmsSeeded();
  const db = await getDb();
  const docs = await db
    .collection<CmsTeamMember>("cms_team")
    .find({}, { projection: { _id: 0 } })
    .toArray();
  return dedupeBySlug(docs).sort((a, b) =>
    compareOrderIndex(a, b, a.name, b.name)
  );
}
