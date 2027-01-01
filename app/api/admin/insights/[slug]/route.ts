import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureCmsSeeded } from "@/lib/cms";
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
} from "@/lib/validation";
import { INSIGHT_CATEGORIES, type InsightCategory } from "@/data/insights";
import type { CmsInsightArticle } from "@/lib/cms-types";

const ALLOWED_CATEGORIES: ReadonlySet<string> = new Set(INSIGHT_CATEGORIES);

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = await parseJsonBody<Partial<CmsInsightArticle>>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    await ensureCmsSeeded();
    const { slug } = await context.params;

    const db = await getDb();
    const coll = db.collection<CmsInsightArticle>("cms_insights");
    const existing = await coll.findOne({ slug });

    if (!existing) {
      return NextResponse.json(
        { error: "Insight article not found." },
        { status: 404 }
      );
    }

    const title =
      body.title !== undefined ? body.title.trim() : existing.title.trim();
    const nextSlug =
      body.slug !== undefined ? body.slug.trim().toLowerCase() : existing.slug;
    const category =
      body.category !== undefined ? String(body.category) : existing.category;
    const publicationDate =
      body.publicationDate !== undefined
        ? body.publicationDate.trim()
        : existing.publicationDate;

    if (title.length < 3 || title.length > 220) {
      return NextResponse.json(
        { error: "Article title must be between 3 and 220 characters." },
        { status: 400 }
      );
    }
    if (!isValidSlug(nextSlug)) {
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
        {
          error:
            "Publication date must be a valid calendar date (YYYY-MM-DD).",
        },
        { status: 400 }
      );
    }

    const updated: CmsInsightArticle = {
      slug: nextSlug,
      isSampleTemplate:
        body.isSampleTemplate !== undefined
          ? Boolean(body.isSampleTemplate)
          : existing.isSampleTemplate,
      sampleLabel:
        body.sampleLabel !== undefined
          ? body.sampleLabel.trim()
          : existing.sampleLabel,
      title,
      subtitle:
        body.subtitle !== undefined ? body.subtitle.trim() : existing.subtitle,
      author: body.author !== undefined ? body.author.trim() : existing.author,
      authorDesignation:
        body.authorDesignation !== undefined
          ? body.authorDesignation.trim()
          : existing.authorDesignation,
      publicationDate,
      readingTime:
        body.readingTime !== undefined
          ? body.readingTime.trim()
          : existing.readingTime,
      category: category as InsightCategory,
      practiceAreaSlug:
        body.practiceAreaSlug !== undefined
          ? body.practiceAreaSlug.trim()
          : existing.practiceAreaSlug,
      relevantStatute:
        body.relevantStatute !== undefined
          ? body.relevantStatute.trim()
          : existing.relevantStatute,
      caseName:
        body.caseName !== undefined ? body.caseName.trim() : existing.caseName,
      citation:
        body.citation !== undefined ? body.citation.trim() : existing.citation,
      court: body.court !== undefined ? body.court.trim() : existing.court,
      facts:
        body.facts !== undefined ? cleanStringArray(body.facts) : existing.facts,
      issues:
        body.issues !== undefined
          ? cleanStringArray(body.issues)
          : existing.issues,
      arguments:
        body.arguments !== undefined
          ? cleanStringArray(body.arguments)
          : existing.arguments,
      judicialReasoning:
        body.judicialReasoning !== undefined
          ? cleanStringArray(body.judicialReasoning)
          : existing.judicialReasoning,
      decision:
        body.decision !== undefined ? body.decision.trim() : existing.decision,
      legalSignificance:
        body.legalSignificance !== undefined
          ? cleanStringArray(body.legalSignificance)
          : existing.legalSignificance,
      relatedJudgments:
        body.relatedJudgments !== undefined
          ? cleanStringArray(body.relatedJudgments)
          : existing.relatedJudgments,
      referencesAndSources:
        body.referencesAndSources !== undefined
          ? cleanStringArray(body.referencesAndSources)
          : existing.referencesAndSources,
      relatedSlugs:
        body.relatedSlugs !== undefined
          ? dedupeStrings(cleanStringArray(body.relatedSlugs)).filter(
              (rel) => isValidSlug(rel) && rel !== nextSlug
            )
          : existing.relatedSlugs.filter((rel) => rel !== nextSlug),
      updatedAt: new Date().toISOString(),
    };

    if (updated.slug !== slug) {
      const collision = await coll.findOne({ slug: updated.slug });
      if (collision) {
        return NextResponse.json(
          { error: `Slug "${updated.slug}" is already in use.` },
          { status: 409 }
        );
      }
      await coll.deleteOne({ slug });
      await coll.insertOne({ ...updated });
    } else {
      await coll.updateOne({ slug }, { $set: updated });
    }

    revalidateCmsAll([`/insights/${slug}`, `/insights/${updated.slug}`]);
    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    if (isMongoDuplicateKeyError(err)) {
      return NextResponse.json(
        { error: "An insight article with this URL slug already exists." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update insight." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureCmsSeeded();
    const { slug } = await context.params;
    const db = await getDb();
    const result = await db
      .collection<CmsInsightArticle>("cms_insights")
      .deleteOne({ slug });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: "Insight article not found." },
        { status: 404 }
      );
    }

    revalidateCmsAll([`/insights/${slug}`]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete insight." },
      { status: 500 }
    );
  }
}
