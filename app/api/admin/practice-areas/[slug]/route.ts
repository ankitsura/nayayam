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
  isValidSlug,
  normalizeOrderIndex,
} from "@/lib/validation";
import type { CmsPracticeArea } from "@/lib/cms-types";

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = await parseJsonBody<Partial<CmsPracticeArea>>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    await ensureCmsSeeded();
    const { slug } = await context.params;

    const db = await getDb();
    const coll = db.collection<CmsPracticeArea>("cms_practice_areas");
    const existing = await coll.findOne({ slug });

    if (!existing) {
      return NextResponse.json(
        { error: "Practice area not found." },
        { status: 404 }
      );
    }

    const title =
      body.title !== undefined ? body.title.trim() : existing.title.trim();
    const nextSlug =
      body.slug !== undefined ? body.slug.trim().toLowerCase() : existing.slug;
    const rawIndex =
      body.index !== undefined ? body.index.trim() : existing.index.trim();

    if (title.length < 2 || title.length > 120) {
      return NextResponse.json(
        { error: "Practice area title must be between 2 and 120 characters." },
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

    const normalizedIndex = normalizeOrderIndex(rawIndex);
    if (!normalizedIndex) {
      return NextResponse.json(
        {
          error:
            "Display order index must be a positive whole number between 1 and 9999 (e.g. 01, 02).",
        },
        { status: 400 }
      );
    }

    const others = await coll
      .find(
        { slug: { $ne: slug } },
        { projection: { slug: 1, index: 1, title: 1, _id: 0 } }
      )
      .toArray();

    const indexConflict = others.find(
      (a) =>
        normalizeOrderIndex(a.index) === normalizedIndex ||
        a.index.trim() === normalizedIndex
    );
    if (indexConflict) {
      return NextResponse.json(
        {
          error: `Display order index "${normalizedIndex}" is already assigned to "${indexConflict.title}". Please choose a different index.`,
        },
        { status: 409 }
      );
    }

    const shortTitle =
      body.shortTitle !== undefined
        ? body.shortTitle.trim() || title
        : existing.shortTitle;

    const updated: CmsPracticeArea = {
      slug: nextSlug,
      index: normalizedIndex,
      title,
      shortTitle: shortTitle.slice(0, 120),
      tagline:
        body.tagline !== undefined ? body.tagline.trim() : existing.tagline,
      summary:
        body.summary !== undefined ? body.summary.trim() : existing.summary,
      overview:
        body.overview !== undefined
          ? cleanStringArray(body.overview)
          : existing.overview,
      scopeItems:
        body.scopeItems !== undefined
          ? cleanStringArray(body.scopeItems)
          : existing.scopeItems,
      proceduralApproach:
        body.proceduralApproach !== undefined
          ? cleanStringArray(body.proceduralApproach)
          : existing.proceduralApproach,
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

    revalidateCmsAll([
      `/practice-areas/${slug}`,
      `/practice-areas/${updated.slug}`,
    ]);

    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    if (isMongoDuplicateKeyError(err)) {
      return NextResponse.json(
        {
          error:
            "A practice area with this URL slug or display order index already exists.",
        },
        { status: 409 }
      );
    }
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to update practice area.",
      },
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
      .collection<CmsPracticeArea>("cms_practice_areas")
      .deleteOne({ slug });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: "Practice area not found." },
        { status: 404 }
      );
    }

    revalidateCmsAll([`/practice-areas/${slug}`]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to delete practice area.",
      },
      { status: 500 }
    );
  }
}
