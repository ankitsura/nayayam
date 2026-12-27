import { Suspense } from "react";
import { io } from "next/cache";
import { requireAdminSession } from "@/lib/auth";
import {
  getAllInsightsDirect,
  getAllPracticeAreasDirect,
  getSiteContentDirect,
} from "@/lib/cms";
import { listMediaBlobs } from "@/lib/blob";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

async function AdminDashboardLoader() {
  await io();
  const session = await requireAdminSession();

  const [site, practiceAreas, insights, mediaResult] = await Promise.all([
    getSiteContentDirect(),
    getAllPracticeAreasDirect(),
    getAllInsightsDirect(),
    listMediaBlobs(),
  ]);

  return (
    <AdminDashboardClient
      adminUser={{ email: session.email, name: session.name }}
      initialSite={site}
      initialPracticeAreas={practiceAreas}
      initialInsights={insights}
      initialMediaBlobs={mediaResult.items}
      blobStatus={mediaResult.status}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-navy flex items-center justify-center text-xs uppercase tracking-[0.22em] text-gold">
          Loading Chambers CMS...
        </div>
      }
    >
      <AdminDashboardLoader />
    </Suspense>
  );
}
