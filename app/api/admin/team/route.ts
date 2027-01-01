import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureCmsSeeded, getAllTeamMembersDirect } from "@/lib/cms";
import { revalidateCmsAll } from "@/lib/cms-revalidate";
import { getDb } from "@/lib/mongodb";
import {
  isMongoDuplicateKeyError,
  parseJsonBody,
} from "@/lib/api-validation";
import {
  dedupeStrings,
  getNextOrderIndex,
  isValidAssetUrl,
  isValidSlug,
  normalizeOrderIndex,
  slugify,
} from "@/lib/validation";
import type { CmsTeamMember } from "@/lib/cms-types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await getAllTeamMembersDirect();
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to load team members.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = await parseJsonBody<Partial<CmsTeamMember>>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    await ensureCmsSeeded();
    const name = body.name?.trim() || "";
    const title = body.title?.trim() || "";
    const intro = body.intro?.trim() || "";
    const rawSlug = body.slug?.trim();
    const slug = rawSlug ? slugify(rawSlug) : slugify(name);
    const photoUrl = body.photoUrl?.trim() || "";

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
    if (!isValidSlug(slug)) {
      return NextResponse.json(
        {
          error:
            "URL slug must contain lowercase letters, numbers, and hyphens only.",
        },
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

    const db = await getDb();
    const coll = db.collection<CmsTeamMember>("cms_team");
    const slugConflict = await coll.findOne({ slug });
    if (slugConflict) {
      return NextResponse.json(
        { error: `A team member with slug "${slug}" already exists.` },
        { status: 409 }
      );
    }

    const rawIndex = body.index?.trim() || "";
    let index: string;
    if (rawIndex) {
      const normalized = normalizeOrderIndex(rawIndex);
      if (!normalized) {
        return NextResponse.json(
          {
            error:
              "Order index must be a positive whole number between 1 and 9999 (e.g. 01, 02).",
          },
          { status: 400 }
        );
      }
      index = normalized;

      const existingMembers = await coll
        .find({}, { projection: { slug: 1, index: 1, name: 1, _id: 0 } })
        .toArray();
      const indexConflict = existingMembers.find(
        (m) => normalizeOrderIndex(m.index) === index || m.index.trim() === index
      );
      if (indexConflict) {
        return NextResponse.json(
          {
            error: `Order index "${index}" is already assigned to "${indexConflict.name}". Please choose a different index.`,
          },
          { status: 409 }
        );
      }
    } else {
      const existingIndices = await coll
        .find({}, { projection: { index: 1, _id: 0 } })
        .toArray();
      index = getNextOrderIndex(existingIndices);
    }

    const item: CmsTeamMember = {
      slug,
      index,
      name,
      title,
      photoUrl,
      practiceAreas: Array.isArray(body.practiceAreas)
        ? dedupeStrings(
            body.practiceAreas.filter((p): p is string => typeof p === "string")
          )
        : [],
      intro,
      updatedAt: new Date().toISOString(),
    };

    await coll.insertOne({ ...item });
    revalidateCmsAll();

    return NextResponse.json({ ok: true, item }, { status: 201 });
  } catch (err) {
    if (isMongoDuplicateKeyError(err)) {
      return NextResponse.json(
        {
          error:
            "A team member with this URL slug or order index already exists.",
        },
        { status: 409 }
      );
    }
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to add team member.",
      },
      { status: 500 }
    );
  }
}
