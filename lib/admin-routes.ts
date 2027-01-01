import type { Metadata } from "next";

export type AdminSectionId =
  | "overview"
  | "enquiries"
  | "site"
  | "media"
  | "about-founder"
  | "team"
  | "practice-areas"
  | "insights"
  | "legal-security";

export interface AdminSectionMeta {
  id: AdminSectionId;
  href: string;
  label: string;
  title: string;
  description: string;
}

export const ADMIN_SECTIONS: readonly AdminSectionMeta[] = [
  {
    id: "overview",
    href: "/admin",
    label: "Overview",
    title: "Admin Overview | Nayayam",
    description: "Chambers CMS overview and quick content shortcuts.",
  },
  {
    id: "enquiries",
    href: "/admin/enquiries",
    label: "Enquiries",
    title: "Enquiries | Admin | Nayayam",
    description: "Review contact inquiries and email delivery notifications.",
  },
  {
    id: "site",
    href: "/admin/site",
    label: "Site & Brand Identity",
    title: "Site & Brand Identity | Admin | Nayayam",
    description: "Manage firm name, tagline, contact details, navigation and hero copy.",
  },
  {
    id: "media",
    href: "/admin/media",
    label: "Media & Vercel Blob",
    title: "Media & Vercel Blob | Admin | Nayayam",
    description: "Upload and assign official logos, portrait and architectural imagery.",
  },
  {
    id: "about-founder",
    href: "/admin/about-founder",
    label: "About Us & Founder",
    title: "About Us & Founder | Admin | Nayayam",
    description: "Manage About Us pillars and Founder profile information.",
  },
  {
    id: "team",
    href: "/admin/team",
    label: "Team",
    title: "Team | Admin | Nayayam",
    description: "Manage team profiles, portraits, practice areas and intros.",
  },
  {
    id: "practice-areas",
    href: "/admin/practice-areas",
    label: "Practice Areas",
    title: "Practice Areas | Admin | Nayayam",
    description: "Create, edit and reorder Areas of Practice entries.",
  },
  {
    id: "insights",
    href: "/admin/insights",
    label: "Legal Insights",
    title: "Legal Insights | Admin | Nayayam",
    description: "Publish and manage Nayayam Legal Insights research articles.",
  },
  {
    id: "legal-security",
    href: "/admin/legal-security",
    label: "Legal Pages & Security",
    title: "Legal Pages & Security | Admin | Nayayam",
    description: "Manage Disclaimer, Privacy Policy and administrator credentials.",
  },
] as const;

export const ADMIN_ROBOTS_METADATA: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
  nocache: true,
  noarchive: true,
  nosnippet: true,
  noimageindex: true,
  googleBot: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    "max-snippet": -1,
    "max-image-preview": "none",
    "max-video-preview": -1,
  },
};

export function getAdminSectionMeta(section: AdminSectionId): AdminSectionMeta {
  return (
    ADMIN_SECTIONS.find((item) => item.id === section) ?? ADMIN_SECTIONS[0]
  );
}

export function createAdminMetadata(section: AdminSectionId): Metadata {
  const meta = getAdminSectionMeta(section);
  return {
    title: meta.title,
    description: meta.description,
    robots: ADMIN_ROBOTS_METADATA,
  };
}
