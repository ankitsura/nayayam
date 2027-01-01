import type { Metadata } from "next";
import { createAdminMetadata } from "@/lib/admin-routes";
import { AdminPageFrame } from "@/components/admin/AdminPageFrame";

export const metadata: Metadata = createAdminMetadata("practice-areas");

export default function AdminPracticeAreasPage() {
  return <AdminPageFrame section="practice-areas" />;
}
