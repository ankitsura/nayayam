"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type {
  CmsPracticeArea,
  CmsInsightArticle,
  CmsMediaRecord,
  CmsTeamMember,
  CmsEnquiry,
  MediaSlots,
} from "@/lib/cms-types";
import type { BlobConfigStatus } from "@/lib/blob";
import type { SmtpConfigStatus } from "@/lib/mail";
import type { AdminSectionId } from "@/lib/admin-routes";
import { useAdminShell } from "@/components/admin/AdminShell";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";
import { TeamManager } from "@/components/admin/TeamManager";
import { SiteBrandEditor } from "@/components/admin/SiteBrandEditor";
import { MediaManager } from "@/components/admin/MediaManager";
import { AboutFounderEditor } from "@/components/admin/AboutFounderEditor";
import { PracticeAreasEditor } from "@/components/admin/PracticeAreasEditor";
import { InsightsEditor } from "@/components/admin/InsightsEditor";
import { LegalSecurityEditor } from "@/components/admin/LegalSecurityEditor";

interface AdminSectionContentProps {
  section: AdminSectionId;
  initialPracticeAreas?: CmsPracticeArea[];
  initialInsights?: CmsInsightArticle[];
  initialMediaBlobs?: CmsMediaRecord[];
  blobStatus: BlobConfigStatus;
  initialTeamMembers?: CmsTeamMember[];
  initialEnquiries?: CmsEnquiry[];
  enquirySummary?: { total: number; newCount: number };
  smtpStatus: SmtpConfigStatus;
}

export function AdminSectionContent({
  section,
  initialPracticeAreas = [],
  initialInsights = [],
  initialMediaBlobs = [],
  blobStatus,
  initialTeamMembers = [],
  initialEnquiries = [],
  enquirySummary = { total: 0, newCount: 0 },
  smtpStatus,
}: AdminSectionContentProps) {
  const router = useRouter();
  const { adminUser, site, saving, saveSitePatch, showNotice, showError } =
    useAdminShell();

  if (section === "overview") {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="border border-navy/15 bg-white p-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
              Contact Enquiries
            </p>
            <p className="mt-2 font-serif text-3xl text-navy">
              {enquirySummary.total}
              {enquirySummary.newCount > 0 && (
                <span className="ml-2 text-xs font-sans uppercase tracking-[0.12em] text-gold-accessible">
                  ({enquirySummary.newCount} new)
                </span>
              )}
            </p>
            <Link
              href="/admin/enquiries"
              className="mt-2 inline-block text-xs uppercase tracking-[0.14em] text-navy underline underline-offset-4"
            >
              Review Enquiries →
            </Link>
          </div>

          <div className="border border-navy/15 bg-white p-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
              Practice Areas
            </p>
            <p className="mt-2 font-serif text-3xl text-navy">
              {initialPracticeAreas.length}
            </p>
            <Link
              href="/admin/practice-areas"
              className="mt-2 inline-block text-xs uppercase tracking-[0.14em] text-navy underline underline-offset-4"
            >
              Manage Practice Areas →
            </Link>
          </div>

          <div className="border border-navy/15 bg-white p-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
              Legal Insights
            </p>
            <p className="mt-2 font-serif text-3xl text-navy">
              {initialInsights.length}
            </p>
            <Link
              href="/admin/insights"
              className="mt-2 inline-block text-xs uppercase tracking-[0.14em] text-navy underline underline-offset-4"
            >
              Manage Insights →
            </Link>
          </div>

          <div className="border border-navy/15 bg-white p-6">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
              Vercel Blob Media
            </p>
            <p className="mt-2 font-serif text-3xl text-navy">
              {initialMediaBlobs.length}
            </p>
            <Link
              href="/admin/media"
              className="mt-2 inline-block text-xs uppercase tracking-[0.14em] text-navy underline underline-offset-4"
            >
              Open Media Manager →
            </Link>
          </div>
        </div>

        <div className="border border-navy/15 bg-white p-8 space-y-4">
          <h3 className="font-serif text-2xl text-navy">
            Quick Content Shortcuts
          </h3>
          <p className="text-sm text-muted max-w-2xl leading-relaxed">
            Every page of NAYAYAM is backed by MongoDB and Next.js on-demand
            cache revalidation. Saving any section updates the live public
            website immediately.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/admin/media"
              className="bg-navy px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-ivory hover:bg-navy-elevated"
            >
              Upload Logo / Portrait to Vercel Blob
            </Link>
            <Link
              href="/admin/site"
              className="border border-navy/25 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-navy hover:border-navy"
            >
              Edit Hero, Email &amp; Disclaimer
            </Link>
            <Link
              href="/admin/insights"
              className="border border-navy/25 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-navy hover:border-navy"
            >
              Publish Legal Insight
            </Link>
            <Link
              href="/admin/team"
              className="border border-navy/25 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-navy hover:border-navy"
            >
              Manage Team ({initialTeamMembers.length})
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (section === "enquiries") {
    return (
      <EnquiriesManager
        initialItems={initialEnquiries}
        smtpStatus={smtpStatus}
        onRefreshNotice={(msg) => {
          showNotice(msg);
          router.refresh();
        }}
        onErrorNotice={showError}
      />
    );
  }

  if (section === "site") {
    return (
      <SiteBrandEditor
        site={site}
        saving={saving}
        onSaveFirm={(firm) =>
          saveSitePatch(
            { firm },
            "Saved brand, contact, navigation and disclaimer settings."
          )
        }
        onErrorNotice={showError}
      />
    );
  }

  if (section === "media") {
    return (
      <MediaManager
        initialMedia={site.media}
        initialBlobs={initialMediaBlobs}
        blobStatus={blobStatus}
        saving={saving}
        onSaveMediaSlots={(media: MediaSlots) =>
          saveSitePatch({ media }, "Saved media slot assignments across website.")
        }
        onErrorNotice={showError}
      />
    );
  }

  if (section === "about-founder") {
    return (
      <AboutFounderEditor
        site={site}
        saving={saving}
        onSaveAboutAndFounder={(payload) =>
          saveSitePatch(
            payload,
            "Saved About Us and Founder Profile updates."
          )
        }
        onErrorNotice={showError}
      />
    );
  }

  if (section === "team") {
    return (
      <TeamManager
        initialItems={initialTeamMembers}
        practiceAreas={initialPracticeAreas}
        mediaBlobs={initialMediaBlobs}
        blobStatus={blobStatus}
        onRefreshNotice={(msg) => {
          showNotice(msg);
          router.refresh();
        }}
        onErrorNotice={showError}
      />
    );
  }

  if (section === "practice-areas") {
    return (
      <PracticeAreasEditor
        initialItems={initialPracticeAreas}
        onRefreshNotice={(msg) => {
          showNotice(msg);
          router.refresh();
        }}
        onErrorNotice={showError}
      />
    );
  }

  if (section === "insights") {
    return (
      <InsightsEditor
        initialItems={initialInsights}
        practiceAreas={initialPracticeAreas}
        defaultAuthor={site.founder.name}
        defaultAuthorDesignation={site.founder.roleTitle}
        onRefreshNotice={(msg) => {
          showNotice(msg);
          router.refresh();
        }}
        onErrorNotice={showError}
      />
    );
  }

  return (
    <LegalSecurityEditor
      site={site}
      adminName={adminUser.name}
      adminEmail={adminUser.email}
      saving={saving}
      onSaveLegalPages={(legalPages) =>
        saveSitePatch(
          { legalPages },
          "Saved Disclaimer and Privacy Policy sections."
        )
      }
      onNotify={showNotice}
      onError={showError}
    />
  );
}
