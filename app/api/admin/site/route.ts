import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteContentDirect } from "@/lib/cms";
import { revalidateCmsAll } from "@/lib/cms-revalidate";
import { getDb } from "@/lib/mongodb";
import { parseJsonBody } from "@/lib/api-validation";
import {
  cleanStringArray,
  hasControlChars,
  isValidAssetUrl,
  isValidEmail,
  isValidHttpUrl,
  isValidPhone,
  isValidSafeHref,
} from "@/lib/validation";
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

  const parsed = await parseJsonBody<Partial<SiteContentDocument>>(request);
  if (!parsed.ok) return parsed.response;
  const payload = parsed.data;

  try {
    const current = await getSiteContentDirect();

    if (
      !payload.firm &&
      !payload.about &&
      !payload.founder &&
      !payload.media &&
      !payload.legalPages
    ) {
      return NextResponse.json(
        { error: "No recognized site content fields supplied." },
        { status: 400 }
      );
    }

    let nextFirm = current.firm;
    if (payload.firm) {
      const f = payload.firm;
      const name = (f.name ?? current.firm.name).trim();
      const brandCase = (f.brandCase ?? current.firm.brandCase).trim();
      const tagline = (f.tagline ?? current.firm.tagline).trim();
      const website = (f.website ?? current.firm.website).trim();
      const email = (f.contact?.email ?? current.firm.contact.email).trim();
      const phoneDisplay = (
        f.contact?.phoneDisplay ?? current.firm.contact.phoneDisplay
      ).trim();

      if (!name || !brandCase || !tagline) {
        return NextResponse.json(
          { error: "Firm name, prose brand name, and tagline are required." },
          { status: 400 }
        );
      }
      if (!isValidHttpUrl(website)) {
        return NextResponse.json(
          { error: "Canonical website URL must be a valid http(s) URL." },
          { status: 400 }
        );
      }
      if (!isValidEmail(email)) {
        return NextResponse.json(
          { error: "Official contact email address is invalid." },
          { status: 400 }
        );
      }
      if (!isValidPhone(phoneDisplay)) {
        return NextResponse.json(
          {
            error:
              "Telephone must contain 6 to 16 digits with valid phone characters.",
          },
          { status: 400 }
        );
      }

      const navigation = Array.isArray(f.navigation)
        ? f.navigation.map((item) => ({
            label: typeof item?.label === "string" ? item.label.trim() : "",
            href: typeof item?.href === "string" ? item.href.trim() : "",
          }))
        : current.firm.navigation;

      for (const nav of navigation) {
        if (!nav.label || !isValidSafeHref(nav.href)) {
          return NextResponse.json(
            {
              error: `Navigation link "${nav.label || "(empty)"}" requires a label and a safe /route or http(s) URL.`,
            },
            { status: 400 }
          );
        }
      }

      const legalLinks = Array.isArray(f.legalLinks)
        ? f.legalLinks.map((item) => ({
            label: typeof item?.label === "string" ? item.label.trim() : "",
            href: typeof item?.href === "string" ? item.href.trim() : "",
          }))
        : current.firm.legalLinks;

      for (const link of legalLinks) {
        if (!link.label || !isValidSafeHref(link.href)) {
          return NextResponse.json(
            { error: "All footer legal links require a label and safe URL." },
            { status: 400 }
          );
        }
      }

      const line1 = (
        f.officeAddress?.line1 ?? current.firm.officeAddress.line1
      ).trim();
      const line2 = (
        f.officeAddress?.line2 ?? current.firm.officeAddress.line2
      ).trim();
      const country = (
        f.officeAddress?.country ?? current.firm.officeAddress.country
      ).trim();
      const full = (
        f.officeAddress?.full ??
        [line1, line2, country].filter(Boolean).join(" ")
      ).trim();

      const cleanedTel = phoneDisplay.replace(/[^\d+]/g, "");
      nextFirm = {
        name,
        brandCase,
        tagline,
        website,
        headquarters: (f.headquarters ?? current.firm.headquarters).trim(),
        officeAddress: { line1, line2, country, full },
        contact: {
          email,
          phoneDisplay,
          emailHref: `mailto:${email}`,
          phoneHref: `tel:${cleanedTel}`,
        },
        founderName: (f.founderName ?? current.firm.founderName).trim(),
        founderDesignation: (
          f.founderDesignation ?? current.firm.founderDesignation
        ).trim(),
        heroSupportingText: (
          f.heroSupportingText ?? current.firm.heroSupportingText
        ).trim(),
        heroAdditionalLine: (
          f.heroAdditionalLine ?? current.firm.heroAdditionalLine
        ).trim(),
        introHeading: (f.introHeading ?? current.firm.introHeading).trim(),
        introBody: (f.introBody ?? current.firm.introBody).trim(),
        navigation,
        legalLinks,
        disclaimerParagraphs:
          f.disclaimerParagraphs !== undefined
            ? cleanStringArray(f.disclaimerParagraphs)
            : current.firm.disclaimerParagraphs,
        bciComplianceNotice: (
          f.bciComplianceNotice ?? current.firm.bciComplianceNotice
        ).trim(),
      };
    }

    let nextAbout = current.about;
    if (payload.about) {
      const a = payload.about;
      const sections = Array.isArray(a.sections)
        ? a.sections.map((sec, idx) => ({
            index:
              typeof sec?.index === "string" && sec.index.trim()
                ? sec.index.trim()
                : String(idx + 1).padStart(2, "0"),
            id:
              typeof sec?.id === "string" && sec.id.trim()
                ? sec.id.trim()
                : `section-${idx + 1}`,
            title: typeof sec?.title === "string" ? sec.title.trim() : "",
            subtitle:
              typeof sec?.subtitle === "string" ? sec.subtitle.trim() : "",
            paragraphs: cleanStringArray(sec?.paragraphs),
          }))
        : current.about.sections;

      if (sections.some((sec) => !sec.title)) {
        return NextResponse.json(
          { error: "Every About Us section must have a title." },
          { status: 400 }
        );
      }

      nextAbout = {
        lead:
          a.lead !== undefined ? cleanStringArray(a.lead) : current.about.lead,
        sections,
      };
    }

    let nextFounder = current.founder;
    if (payload.founder) {
      const fr = payload.founder;
      const name = (fr.name ?? current.founder.name).trim();
      const designation = (
        fr.designation ?? current.founder.designation
      ).trim();
      const roleTitle = (fr.roleTitle ?? current.founder.roleTitle).trim();
      if (!name || !designation || !roleTitle) {
        return NextResponse.json(
          {
            error:
              "Founder name, designation, and role title cannot be empty.",
          },
          { status: 400 }
        );
      }

      const qualifications = Array.isArray(fr.qualifications)
        ? fr.qualifications
            .map((q) => ({
              degree: typeof q?.degree === "string" ? q.degree.trim() : "",
              detail: typeof q?.detail === "string" ? q.detail.trim() : "",
            }))
            .filter((q) => q.degree || q.detail)
        : current.founder.qualifications;

      if (qualifications.some((q) => !q.degree)) {
        return NextResponse.json(
          { error: "Each academic qualification requires a degree title." },
          { status: 400 }
        );
      }

      const journeyTimeline = Array.isArray(fr.journeyTimeline)
        ? fr.journeyTimeline
            .map((j) => ({
              phase: typeof j?.phase === "string" ? j.phase.trim() : "",
              title: typeof j?.title === "string" ? j.title.trim() : "",
              context: typeof j?.context === "string" ? j.context.trim() : "",
              description:
                typeof j?.description === "string" ? j.description.trim() : "",
            }))
            .filter((j) => j.phase || j.title || j.context || j.description)
        : current.founder.journeyTimeline;

      if (journeyTimeline.some((j) => !j.title)) {
        return NextResponse.json(
          { error: "Each progression milestone requires a title." },
          { status: 400 }
        );
      }

      nextFounder = {
        name,
        designation,
        roleTitle,
        location: (fr.location ?? current.founder.location).trim(),
        shortBio:
          fr.shortBio !== undefined
            ? cleanStringArray(fr.shortBio)
            : current.founder.shortBio,
        qualifications,
        journeyTimeline,
      };
    }

    let nextMedia = current.media;
    if (payload.media) {
      const m = payload.media;
      const mergedMedia = {
        logoOriginalUrl: (
          m.logoOriginalUrl ?? current.media.logoOriginalUrl
        ).trim(),
        logoTransparentUrl: (
          m.logoTransparentUrl ?? current.media.logoTransparentUrl
        ).trim(),
        monogramUrl: (m.monogramUrl ?? current.media.monogramUrl).trim(),
        founderPortraitUrl: (
          m.founderPortraitUrl ?? current.media.founderPortraitUrl
        ).trim(),
        heroImageUrl: (m.heroImageUrl ?? current.media.heroImageUrl).trim(),
        aboutImageUrl: (m.aboutImageUrl ?? current.media.aboutImageUrl).trim(),
        insightsImageUrl: (
          m.insightsImageUrl ?? current.media.insightsImageUrl
        ).trim(),
      };

      for (const [slotKey, url] of Object.entries(mergedMedia)) {
        if (url && !isValidAssetUrl(url)) {
          return NextResponse.json(
            {
              error: `Invalid URL in media slot "${slotKey}". Use a relative /path or http(s) URL.`,
            },
            { status: 400 }
          );
        }
      }
      nextMedia = mergedMedia;
    }

    let nextLegalPages = current.legalPages;
    if (payload.legalPages) {
      const lp = payload.legalPages;
      const normalizeLegalSections = (
        input: unknown,
        fallback: SiteContentDocument["legalPages"]["disclaimerSections"]
      ) => {
        if (!Array.isArray(input)) return fallback;
        return input.map((sec) => ({
          title: typeof sec?.title === "string" ? sec.title.trim() : "",
          paragraphs: cleanStringArray(sec?.paragraphs),
        }));
      };

      const disclaimerSections = normalizeLegalSections(
        lp.disclaimerSections,
        current.legalPages.disclaimerSections
      );
      const privacySections = normalizeLegalSections(
        lp.privacySections,
        current.legalPages.privacySections
      );

      if (
        disclaimerSections.some((s) => !s.title || hasControlChars(s.title)) ||
        privacySections.some((s) => !s.title || hasControlChars(s.title))
      ) {
        return NextResponse.json(
          {
            error:
              "Every Disclaimer and Privacy Policy section must have a valid title.",
          },
          { status: 400 }
        );
      }

      nextLegalPages = { disclaimerSections, privacySections };
    }

    const nextDoc: SiteContentDocument = {
      firm: nextFirm,
      about: nextAbout,
      founder: nextFounder,
      media: nextMedia,
      legalPages: nextLegalPages,
      updatedAt: new Date().toISOString(),
    };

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
