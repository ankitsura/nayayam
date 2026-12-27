import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteContentDirect } from "@/lib/cms";
import { revalidateCmsAll } from "@/lib/cms-revalidate";
import { getDb } from "@/lib/mongodb";
import type { SiteContentDocument } from "@/lib/cms-types";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const site = await getSiteContentDirect();
    return NextResponse.json(site);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load site data." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await request.json()) as Partial<SiteContentDocument>;
    const current = await getSiteContentDirect();

    const nextDoc: SiteContentDocument = {
      firm: payload.firm
        ? {
            ...current.firm,
            ...payload.firm,
            officeAddress: {
              ...current.firm.officeAddress,
              ...payload.firm.officeAddress,
            },
            contact: {
              ...current.firm.contact,
              ...payload.firm.contact,
            },
          }
        : current.firm,
      about: payload.about
        ? {
            lead: payload.about.lead ?? current.about.lead,
            sections: payload.about.sections ?? current.about.sections,
          }
        : current.about,
      founder: payload.founder
        ? {
            ...current.founder,
            ...payload.founder,
          }
        : current.founder,
      media: payload.media
        ? {
            ...current.media,
            ...payload.media,
          }
        : current.media,
      legalPages: payload.legalPages
        ? {
            disclaimerSections:
              payload.legalPages.disclaimerSections ??
              current.legalPages.disclaimerSections,
            privacySections:
              payload.legalPages.privacySections ??
              current.legalPages.privacySections,
          }
        : current.legalPages,
      updatedAt: new Date().toISOString(),
    };

    // Keep derived hrefs synced automatically when phone or email changes
    if (nextDoc.firm.contact.email) {
      nextDoc.firm.contact.emailHref = `mailto:${nextDoc.firm.contact.email.trim()}`;
    }
    if (nextDoc.firm.contact.phoneDisplay) {
      const cleanedTel = nextDoc.firm.contact.phoneDisplay.replace(/[^\d+]/g, "");
      nextDoc.firm.contact.phoneHref = `tel:${cleanedTel}`;
    }

    const db = await getDb();
    await db
      .collection<SiteContentDocument & { _id: string }>("cms_site")
      .updateOne(
        { _id: "main" },
        { $set: { _id: "main", ...nextDoc } },
        { upsert: true }
      );

    revalidateCmsAll();

    return NextResponse.json({ ok: true, site: nextDoc });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save site data." },
      { status: 500 }
    );
  }
}
