import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ADMIN_ROBOTS_METADATA } from "@/lib/admin-routes";

export const metadata: Metadata = {
  title: "Admin Dashboard | Nayayam",
  description: "Content and media administration console for Nayayam.",
  robots: ADMIN_ROBOTS_METADATA,
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-ivory text-charcoal">{children}</div>;
}
