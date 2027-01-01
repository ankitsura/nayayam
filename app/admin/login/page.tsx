import type { Metadata } from "next";
import { Suspense } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSession, hasAnyAdminUser } from "@/lib/auth";
import { getSiteContentDirect } from "@/lib/cms";
import { resolveOfficialAsset } from "@/lib/assets";
import { ADMIN_ROBOTS_METADATA } from "@/lib/admin-routes";
import { AdminLoginClient } from "@/components/admin/AdminLoginClient";

export const metadata: Metadata = {
  title: "Admin Sign In | Nayayam",
  description: "Private administrator sign in for Nayayam Chambers CMS.",
  robots: ADMIN_ROBOTS_METADATA,
};

async function AdminLoginGate() {
  await io();
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  let hasAdmin = false;
  let dbError: string | null = null;
  try {
    hasAdmin = await hasAnyAdminUser();
  } catch (err) {
    dbError =
      err instanceof Error
        ? err.message
        : "Unable to connect to MongoDB. Verify MONGO_URI in .env.";
  }

  if (dbError) {
    return (
      <div className="min-h-screen bg-navy text-ivory flex items-center justify-center p-6">
        <div className="max-w-md border border-red-400/40 bg-navy-elevated p-8 space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">
            Database Connection Error
          </p>
          <h1 className="font-serif text-2xl">MongoDB Unavailable</h1>
          <p className="text-sm text-ivory/80 leading-relaxed">{dbError}</p>
        </div>
      </div>
    );
  }

  const site = await getSiteContentDirect().catch(() => null);
  const logoFromCms =
    site?.media.monogramUrl?.trim() || site?.media.logoOriginalUrl?.trim() || null;

  return (
    <AdminLoginClient
      hasAdmin={hasAdmin}
      logoUrl={
        logoFromCms ??
        resolveOfficialAsset("monogram") ??
        resolveOfficialAsset("logoOriginal")
      }
      firmName={site?.firm.name || ""}
      tagline={site?.firm.tagline || ""}
      founderName={site?.founder.name || ""}
      contactEmail={site?.firm.contact.email || ""}
    />
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-navy flex items-center justify-center text-xs uppercase tracking-[0.22em] text-gold">
          Verifying Chambers Session...
        </div>
      }
    >
      <AdminLoginGate />
    </Suspense>
  );
}
