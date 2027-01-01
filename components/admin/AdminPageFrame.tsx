import { Suspense } from "react";
import { io } from "next/cache";
import { requireAdminSession } from "@/lib/auth";
import {
  getAllInsightsDirect,
  getAllPracticeAreasDirect,
  getAllTeamMembersDirect,
  getSiteContentDirect,
} from "@/lib/cms";
import { getBlobConfigStatus, listMediaBlobs } from "@/lib/blob";
import {
  getAllEnquiriesDirect,
  getEnquiriesSummaryDirect,
} from "@/lib/enquiries";
import { getSmtpConfigStatus } from "@/lib/mail";
import { AdminSectionContent } from "@/components/admin/AdminSectionContent";
import { AdminContentSkeleton } from "@/components/admin/AdminContentSkeleton";
import type { AdminSectionId } from "@/lib/admin-routes";

async function AdminSectionLoader({ section }: { section: AdminSectionId }) {
  await io();
  await requireAdminSession();

  const needsPracticeAreas =
    section === "overview" ||
    section === "practice-areas" ||
    section === "insights" ||
    section === "team";
  const needsInsights = section === "overview" || section === "insights";
  const needsMedia =
    section === "overview" || section === "media" || section === "team";
  const needsTeam = section === "overview" || section === "team";
  const needsEnquiries = section === "enquiries";
  const needsEnquirySummary = section === "overview";

  const [
    practiceAreas,
    insights,
    mediaResult,
    teamMembers,
    enquiries,
    enquirySummary,
    site,
  ] = await Promise.all([
    needsPracticeAreas ? getAllPracticeAreasDirect() : Promise.resolve([]),
    needsInsights ? getAllInsightsDirect() : Promise.resolve([]),
    needsMedia
      ? listMediaBlobs()
      : Promise.resolve({ status: getBlobConfigStatus(), items: [] }),
    needsTeam ? getAllTeamMembersDirect() : Promise.resolve([]),
    needsEnquiries ? getAllEnquiriesDirect() : Promise.resolve([]),
    needsEnquirySummary
      ? getEnquiriesSummaryDirect()
      : Promise.resolve({ total: 0, newCount: 0 }),
    needsEnquiries ? getSiteContentDirect() : Promise.resolve(null),
  ]);

  const smtpStatus = getSmtpConfigStatus(site?.firm.contact.email);

  return (
    <AdminSectionContent
      section={section}
      initialPracticeAreas={practiceAreas}
      initialInsights={insights}
      initialMediaBlobs={mediaResult.items}
      blobStatus={mediaResult.status}
      initialTeamMembers={teamMembers}
      initialEnquiries={enquiries}
      enquirySummary={enquirySummary}
      smtpStatus={smtpStatus}
    />
  );
}

/**
 * Auth + Suspense boundary for individual /admin/* section panes so only
 * the changing content region streams/renders a loader inside AdminShell.
 */
export function AdminPageFrame({ section }: { section: AdminSectionId }) {
  return (
    <Suspense fallback={<AdminContentSkeleton />}>
      <AdminSectionLoader section={section} />
    </Suspense>
  );
}
