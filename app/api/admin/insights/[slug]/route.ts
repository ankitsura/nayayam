import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureCmsSeeded } from "@/lib/cms";
import { revalidateCmsAll } from "@/lib/cms-revalidate";
import { getDb } from "@/lib/mongodb";
import type { CmsInsightArticle } from "@/lib/cms-types";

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
    const body = (await request.json()) as Partial<CmsInsightArticle>;

    const db = await getDb();
    const coll = db.collection<CmsInsightArticle>("cms_insights");
    const existing = await coll.findOne({ slug });

    if (!existing) {
      return NextResponse.json(
        { error: "Insight article not found." },
        { status: 404 }
      );
    }

    const updated: CmsInsightArticle = {
      ...existing,
      ...body,
      slug: body.slug?.trim() || existing.slug,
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

    revalidateCmsAll([`/insights/${slug}`, `/insights/${updated.slug}`]);
    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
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
