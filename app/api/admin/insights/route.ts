import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllInsightsDirect } from "@/lib/cms";
import { revalidateCmsAll } from "@/lib/cms-revalidate";
import { getDb } from "@/lib/mongodb";
import type { CmsInsightArticle } from "@/lib/cms-types";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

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

  try {
    const body = (await request.json()) as Partial<CmsInsightArticle>;
    const title = body.title?.trim() || "";
    const slug = slugify(body.slug?.trim() || title);

    if (!title || !slug) {
      return NextResponse.json(
        { error: "Title and valid URL slug are required." },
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

    const item: CmsInsightArticle = {
      slug,
      isSampleTemplate: Boolean(body.isSampleTemplate),
      sampleLabel:
        body.sampleLabel?.trim() ||
        "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
      title,
      subtitle: body.subtitle?.trim() || "",
      author: body.author?.trim() || "Saksham Kaushik",
      authorDesignation:
        body.authorDesignation?.trim() || "Advocate | Founder, Nayayam",
      publicationDate:
        body.publicationDate?.trim() || new Date().toISOString().slice(0, 10),
      readingTime: body.readingTime?.trim() || "5 min read",
      category: body.category || "Legal Commentary",
      practiceAreaSlug: body.practiceAreaSlug?.trim() || "litigation",
      relevantStatute: body.relevantStatute?.trim() || "",
      caseName: body.caseName?.trim() || "",
      citation: body.citation?.trim() || "",
      court: body.court?.trim() || "",
      facts: Array.isArray(body.facts) ? body.facts : [],
      issues: Array.isArray(body.issues) ? body.issues : [],
      arguments: Array.isArray(body.arguments) ? body.arguments : [],
      judicialReasoning: Array.isArray(body.judicialReasoning)
        ? body.judicialReasoning
        : [],
      decision: body.decision?.trim() || "",
      legalSignificance: Array.isArray(body.legalSignificance)
        ? body.legalSignificance
        : [],
      relatedJudgments: Array.isArray(body.relatedJudgments)
        ? body.relatedJudgments
        : [],
      referencesAndSources: Array.isArray(body.referencesAndSources)
        ? body.referencesAndSources
        : [],
      relatedSlugs: Array.isArray(body.relatedSlugs) ? body.relatedSlugs : [],
      updatedAt: new Date().toISOString(),
    };

    await coll.insertOne(item);
    revalidateCmsAll([`/insights/${slug}`]);

    return NextResponse.json({ ok: true, item }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create insight." },
      { status: 500 }
    );
  }
}
