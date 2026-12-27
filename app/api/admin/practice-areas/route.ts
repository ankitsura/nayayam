import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllPracticeAreasDirect } from "@/lib/cms";
import { revalidateCmsAll } from "@/lib/cms-revalidate";
import { getDb } from "@/lib/mongodb";
import type { CmsPracticeArea } from "@/lib/cms-types";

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
    const items = await getAllPracticeAreasDirect();
    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch practice areas." },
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
    const body = (await request.json()) as Partial<CmsPracticeArea>;
    const title = body.title?.trim() || "";
    const slug = slugify(body.slug?.trim() || title);

    if (!title || !slug) {
      return NextResponse.json(
        { error: "Title and valid URL slug are required." },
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

    const count = await coll.countDocuments();
    const item: CmsPracticeArea = {
      slug,
      index: body.index?.trim() || String(count + 1).padStart(2, "0"),
      title,
      shortTitle: body.shortTitle?.trim() || title,
      tagline: body.tagline?.trim() || "",
      summary: body.summary?.trim() || "",
      overview: Array.isArray(body.overview) ? body.overview : [],
      scopeItems: Array.isArray(body.scopeItems) ? body.scopeItems : [],
      proceduralApproach: Array.isArray(body.proceduralApproach)
        ? body.proceduralApproach
        : [],
      relatedSlugs: Array.isArray(body.relatedSlugs) ? body.relatedSlugs : [],
      updatedAt: new Date().toISOString(),
    };

    await coll.insertOne(item);
    revalidateCmsAll([`/practice-areas/${slug}`]);

    return NextResponse.json({ ok: true, item }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create practice area." },
      { status: 500 }
    );
  }
}
