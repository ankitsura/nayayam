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
  dedupeStrings,
  isValidAssetUrl,
  normalizeOrderIndex,
} from "@/lib/validation";
import type { CmsTeamMember } from "@/lib/cms-types";

export async function PUT(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = await parseJsonBody<Partial<CmsTeamMember>>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    await ensureCmsSeeded();
    const { slug } = await context.params;

    const db = await getDb();
    const coll = db.collection<CmsTeamMember>("cms_team");
    const existing = await coll.findOne({ slug });

    if (!existing) {
      return NextResponse.json(
        { error: "Team member not found." },
        { status: 404 }
      );
    }

    if (body.slug !== undefined && body.slug.trim() !== slug) {
      return NextResponse.json(
        { error: "URL slug cannot be modified once created." },
        { status: 400 }
      );
    }

    const name =
      body.name !== undefined ? body.name.trim() : existing.name.trim();
    const title =
      body.title !== undefined ? body.title.trim() : existing.title.trim();
    const intro =
      body.intro !== undefined ? body.intro.trim() : existing.intro.trim();
    const photoUrl =
      body.photoUrl !== undefined
        ? body.photoUrl.trim()
        : existing.photoUrl.trim();
    const rawIndex =
      body.index !== undefined ? body.index.trim() : existing.index.trim();

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Member full name must be between 2 and 120 characters." },
        { status: 400 }
      );
    }
    if (title.length < 2 || title.length > 120) {
      return NextResponse.json(
        { error: "Role / title must be between 2 and 120 characters." },
        { status: 400 }
      );
    }
    if (!intro || intro.length > 2000) {
      return NextResponse.json(
        { error: "Short intro paragraph is required (max 2000 characters)." },
        { status: 400 }
      );
    }
    if (photoUrl && !isValidAssetUrl(photoUrl)) {
      return NextResponse.json(
        {
          error:
            "Portrait Photo URL must be a valid relative path (/...) or http(s) URL.",
        },
        { status: 400 }
      );
    }

    const normalizedIndex = normalizeOrderIndex(rawIndex);
    if (!normalizedIndex) {
      return NextResponse.json(
        {
          error:
            "Order index must be a positive whole number between 1 and 9999 (e.g. 01, 02).",
        },
        { status: 400 }
      );
    }

    const others = await coll
      .find(
        { slug: { $ne: slug } },
        { projection: { slug: 1, index: 1, name: 1, _id: 0 } }
      )
      .toArray();
    const indexConflict = others.find(
      (m) =>
        normalizeOrderIndex(m.index) === normalizedIndex ||
        m.index.trim() === normalizedIndex
    );
    if (indexConflict) {
      return NextResponse.json(
        {
          error: `Order index "${normalizedIndex}" is already assigned to "${indexConflict.name}". Please choose a different index.`,
        },
        { status: 409 }
      );
    }

    const updated: CmsTeamMember = {
      slug,
      index: normalizedIndex,
      name,
      title,
      photoUrl,
      practiceAreas: Array.isArray(body.practiceAreas)
        ? dedupeStrings(
            body.practiceAreas.filter((p): p is string => typeof p === "string")
          )
        : existing.practiceAreas,
      intro,
      updatedAt: new Date().toISOString(),
    };

    await coll.updateOne({ slug }, { $set: updated });
    revalidateCmsAll();

    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    if (isMongoDuplicateKeyError(err)) {
      return NextResponse.json(
        { error: "This order index is already assigned to another team member." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to update team member.",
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
    const coll = db.collection<CmsTeamMember>("cms_team");
    const result = await coll.deleteOne({ slug });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: "Team member not found." },
        { status: 404 }
      );
    }

    revalidateCmsAll();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to delete team member.",
      },
      { status: 500 }
    );
  }
}
