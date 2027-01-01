import type { Metadata } from "next";
import { createAdminMetadata } from "@/lib/admin-routes";
import { AdminPageFrame } from "@/components/admin/AdminPageFrame";

export const metadata: Metadata = createAdminMetadata("insights");

export default function AdminInsightsPage() {
  return <AdminPageFrame section="insights" />;
}
