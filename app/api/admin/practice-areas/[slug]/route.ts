import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureCmsSeeded } from "@/lib/cms";
import { revalidateCmsAll } from "@/lib/cms-revalidate";
import { getDb } from "@/lib/mongodb";
import type { CmsPracticeArea } from "@/lib/cms-types";

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureCmsSeeded();
    const { slug } = await context.params;
    const body = (await request.json()) as Partial<CmsPracticeArea>;

    const db = await getDb();
    const coll = db.collection<CmsPracticeArea>("cms_practice_areas");
    const existing = await coll.findOne({ slug });

    if (!existing) {
      return NextResponse.json(
        { error: "Practice area not found." },
        { status: 404 }
      );
    }

    const updated: CmsPracticeArea = {
      slug: body.slug?.trim() || existing.slug,
      index: body.index?.trim() || existing.index,
      title: body.title?.trim() || existing.title,
      shortTitle: body.shortTitle?.trim() || existing.shortTitle,
      tagline: body.tagline ?? existing.tagline,
      summary: body.summary ?? existing.summary,
      overview: body.overview ?? existing.overview,
      scopeItems: body.scopeItems ?? existing.scopeItems,
      proceduralApproach:
        body.proceduralApproach ?? existing.proceduralApproach,
      relatedSlugs: body.relatedSlugs ?? existing.relatedSlugs,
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
      await coll.insertOne(updated);
    } else {
      await coll.updateOne({ slug }, { $set: updated });
    }

    revalidateCmsAll([
      `/practice-areas/${slug}`,
      `/practice-areas/${updated.slug}`,
    ]);

    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update practice area." },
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
      { error: err instanceof Error ? err.message : "Failed to delete practice area." },
      { status: 500 }
    );
  }
}
