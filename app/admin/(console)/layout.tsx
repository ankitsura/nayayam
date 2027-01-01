import { Suspense, type ReactNode } from "react";
import { io } from "next/cache";
import { requireAdminSession } from "@/lib/auth";
import { getSiteContentDirect } from "@/lib/cms";
import { resolveOfficialAsset } from "@/lib/assets";
import { AdminShell } from "@/components/admin/AdminShell";

async function AdminConsoleShellLoader({ children }: { children: ReactNode }) {
  await io();
  const [session, site] = await Promise.all([
    requireAdminSession(),
    getSiteContentDirect(),
  ]);

  return (
    <AdminShell
      adminUser={{ email: session.email, name: session.name }}
      initialSite={site}
      fallbackMonogramUrl={
        resolveOfficialAsset("monogram") ?? resolveOfficialAsset("logoOriginal")
      }
    >
      {children}
    </AdminShell>
  );
}

export default function AdminConsoleLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-navy flex items-center justify-center text-xs uppercase tracking-[0.22em] text-gold">
          Loading Chambers CMS...
        </div>
      }
    >
      <AdminConsoleShellLoader>{children}</AdminConsoleShellLoader>
    </Suspense>
  );
}
