import type { Metadata } from "next";
import { createAdminMetadata } from "@/lib/admin-routes";
import { AdminPageFrame } from "@/components/admin/AdminPageFrame";

export const metadata: Metadata = createAdminMetadata("legal-security");

export default function AdminLegalSecurityPage() {
  return <AdminPageFrame section="legal-security" />;
}
