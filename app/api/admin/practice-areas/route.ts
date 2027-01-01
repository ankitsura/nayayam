import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { ensureCmsSeeded, getAllPracticeAreasDirect } from "@/lib/cms";
import { revalidateCmsAll } from "@/lib/cms-revalidate";
import { getDb } from "@/lib/mongodb";
import {
  isMongoDuplicateKeyError,
  parseJsonBody,
} from "@/lib/api-validation";
import {
  cleanStringArray,
  dedupeStrings,
  getNextOrderIndex,
  isValidSlug,
  normalizeOrderIndex,
  slugify,
} from "@/lib/validation";
import type { CmsPracticeArea } from "@/lib/cms-types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await getAllPracticeAreasDirect();
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to fetch practice areas.",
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

  const parsed = await parseJsonBody<Partial<CmsPracticeArea>>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    await ensureCmsSeeded();
    const title = body.title?.trim() || "";
    const shortTitle = body.shortTitle?.trim() || title;
    const rawSlug = body.slug?.trim();
    const slug = rawSlug ? slugify(rawSlug) : slugify(title);

    if (title.length < 2 || title.length > 120) {
      return NextResponse.json(
        { error: "Practice area title must be between 2 and 120 characters." },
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

    const db = await getDb();
    const coll = db.collection<CmsPracticeArea>("cms_practice_areas");
    const existing = await coll.findOne({ slug });
    if (existing) {
      return NextResponse.json(
        { error: `A practice area with slug "${slug}" already exists.` },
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
              "Display order index must be a positive whole number between 1 and 9999 (e.g. 01, 02).",
          },
          { status: 400 }
        );
      }
      index = normalized;

      const allAreas = await coll
        .find({}, { projection: { slug: 1, index: 1, title: 1, _id: 0 } })
        .toArray();
      const indexConflict = allAreas.find(
        (a) =>
          normalizeOrderIndex(a.index) === index || a.index.trim() === index
      );
      if (indexConflict) {
        return NextResponse.json(
          {
            error: `Display order index "${index}" is already assigned to "${indexConflict.title}". Please choose a different index.`,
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

    const item: CmsPracticeArea = {
      slug,
      index,
      title,
      shortTitle: shortTitle.slice(0, 120),
      tagline: body.tagline?.trim() || "",
      summary: body.summary?.trim() || "",
      overview: cleanStringArray(body.overview),
      scopeItems: cleanStringArray(body.scopeItems),
      proceduralApproach: cleanStringArray(body.proceduralApproach),
      relatedSlugs: dedupeStrings(cleanStringArray(body.relatedSlugs)).filter(
        (rel) => isValidSlug(rel) && rel !== slug
      ),
      updatedAt: new Date().toISOString(),
    };

    await coll.insertOne({ ...item });
    revalidateCmsAll([`/practice-areas/${slug}`]);

    return NextResponse.json({ ok: true, item }, { status: 201 });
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
            : "Failed to create practice area.",
      },
      { status: 500 }
    );
  }
}
