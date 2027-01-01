import type { Metadata } from "next";
import { createAdminMetadata } from "@/lib/admin-routes";
import { AdminPageFrame } from "@/components/admin/AdminPageFrame";

export const metadata: Metadata = createAdminMetadata("overview");

export default function AdminOverviewPage() {
  return <AdminPageFrame section="overview" />;
}
