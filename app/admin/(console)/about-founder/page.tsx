import type { Metadata } from "next";
import { createAdminMetadata } from "@/lib/admin-routes";
import { AdminPageFrame } from "@/components/admin/AdminPageFrame";

export const metadata: Metadata = createAdminMetadata("about-founder");

export default function AdminAboutFounderPage() {
  return <AdminPageFrame section="about-founder" />;
}
