import type { Metadata } from "next";
import { createAdminMetadata } from "@/lib/admin-routes";
import { AdminPageFrame } from "@/components/admin/AdminPageFrame";

export const metadata: Metadata = createAdminMetadata("enquiries");

export default function AdminEnquiriesPage() {
  return <AdminPageFrame section="enquiries" />;
}
