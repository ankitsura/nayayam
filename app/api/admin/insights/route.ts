import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllInsightsDirect, getSiteContentDirect } from "@/lib/cms";
import { revalidateCmsAll } from "@/lib/cms-revalidate";
import { getDb } from "@/lib/mongodb";
import {
  isMongoDuplicateKeyError,
  parseJsonBody,
} from "@/lib/api-validation";
import {
  cleanStringArray,
  dedupeStrings,
  isValidIsoDate,
  isValidSlug,
  slugify,
} from "@/lib/validation";
import { INSIGHT_CATEGORIES, type InsightCategory } from "@/data/insights";
import type { CmsInsightArticle } from "@/lib/cms-types";

const ALLOWED_CATEGORIES: ReadonlySet<string> = new Set(INSIGHT_CATEGORIES);

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await getAllInsightsDirect();
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch insights." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = await parseJsonBody<Partial<CmsInsightArticle>>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    const title = body.title?.trim() || "";
    const rawSlug = body.slug?.trim();
    const slug = rawSlug ? slugify(rawSlug) : slugify(title);
    const category = (body.category || "Legal Commentary") as string;
    const publicationDate =
      body.publicationDate?.trim() || new Date().toISOString().slice(0, 10);

    if (title.length < 3 || title.length > 220) {
      return NextResponse.json(
        { error: "Article title must be between 3 and 220 characters." },
        { status: 400 }
      );
    }
    if (!isValidSlug(slug)) {
      return NextResponse.json(
        {
          error:
            "URL slug must contain lowercase letters, numbers, and hyphens only.",
        },
        { status: 400 }
      );
    }
    if (!ALLOWED_CATEGORIES.has(category)) {
      return NextResponse.json(
        { error: "Please select a valid Legal Insights category." },
        { status: 400 }
      );
    }
    if (!isValidIsoDate(publicationDate)) {
      return NextResponse.json(
        { error: "Publication date must be a valid calendar date (YYYY-MM-DD)." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const coll = db.collection<CmsInsightArticle>("cms_insights");
    const existing = await coll.findOne({ slug });
    if (existing) {
      return NextResponse.json(
        { error: `An insight article with slug "${slug}" already exists.` },
        { status: 409 }
      );
    }

    const site =
      !body.author?.trim() || !body.authorDesignation?.trim()
        ? await getSiteContentDirect()
        : null;

    const item: CmsInsightArticle = {
      slug,
      isSampleTemplate: Boolean(body.isSampleTemplate),
      sampleLabel:
        body.sampleLabel?.trim() ||
        "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
      title,
      subtitle: body.subtitle?.trim() || "",
      author: body.author?.trim() || site?.founder.name || "",
      authorDesignation:
        body.authorDesignation?.trim() || site?.founder.roleTitle || "",
      publicationDate,
      readingTime: body.readingTime?.trim() || "5 min read",
      category: category as InsightCategory,
      practiceAreaSlug: body.practiceAreaSlug?.trim() || "",
      relevantStatute: body.relevantStatute?.trim() || "",
      caseName: body.caseName?.trim() || "",
      citation: body.citation?.trim() || "",
      court: body.court?.trim() || "",
      facts: cleanStringArray(body.facts),
      issues: cleanStringArray(body.issues),
      arguments: cleanStringArray(body.arguments),
      judicialReasoning: cleanStringArray(body.judicialReasoning),
      decision: body.decision?.trim() || "",
      legalSignificance: cleanStringArray(body.legalSignificance),
      relatedJudgments: cleanStringArray(body.relatedJudgments),
      referencesAndSources: cleanStringArray(body.referencesAndSources),
      relatedSlugs: dedupeStrings(cleanStringArray(body.relatedSlugs)).filter(
        (rel) => isValidSlug(rel) && rel !== slug
      ),
      updatedAt: new Date().toISOString(),
    };

    await coll.insertOne({ ...item });
    revalidateCmsAll([`/insights/${slug}`]);

    return NextResponse.json({ ok: true, item }, { status: 201 });
  } catch (err) {
    if (isMongoDuplicateKeyError(err)) {
      return NextResponse.json(
        { error: `An insight article with slug "${slugify(body.slug || body.title || "")}" already exists.` },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create insight." },
      { status: 500 }
    );
  }
}
