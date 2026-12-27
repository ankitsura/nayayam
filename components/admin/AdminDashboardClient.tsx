"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Globe,
  Image as ImageIcon,
  UserCheck,
  Briefcase,
  BookOpen,
  Shield,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type {
  SiteContentDocument,
  CmsPracticeArea,
  CmsInsightArticle,
  CmsMediaRecord,
  MediaSlots,
} from "@/lib/cms-types";
import type { BlobConfigStatus } from "@/lib/blob";
import { SiteBrandEditor } from "@/components/admin/SiteBrandEditor";
import { MediaManager } from "@/components/admin/MediaManager";
import { AboutFounderEditor } from "@/components/admin/AboutFounderEditor";
import { PracticeAreasEditor } from "@/components/admin/PracticeAreasEditor";
import { InsightsEditor } from "@/components/admin/InsightsEditor";
import { LegalSecurityEditor } from "@/components/admin/LegalSecurityEditor";

type TabId =
  | "overview"
  | "site"
  | "media"
  | "about-founder"
  | "practice-areas"
  | "insights"
  | "legal-security";

interface AdminDashboardClientProps {
  adminUser: { email: string; name: string };
  initialSite: SiteContentDocument;
  initialPracticeAreas: CmsPracticeArea[];
  initialInsights: CmsInsightArticle[];
  initialMediaBlobs: CmsMediaRecord[];
  blobStatus: BlobConfigStatus;
}

const TABS: Array<{ id: TabId; label: string; icon: typeof LayoutDashboard }> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "site", label: "Site & Brand Identity", icon: Globe },
  { id: "media", label: "Media & Vercel Blob", icon: ImageIcon },
  { id: "about-founder", label: "About Us & Founder", icon: UserCheck },
  { id: "practice-areas", label: "Practice Areas", icon: Briefcase },
  { id: "insights", label: "Legal Insights", icon: BookOpen },
  { id: "legal-security", label: "Legal Pages & Security", icon: Shield },
];

export function AdminDashboardClient({
  adminUser,
  initialSite,
  initialPracticeAreas,
  initialInsights,
  initialMediaBlobs,
  blobStatus,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [site, setSite] = useState<SiteContentDocument>(initialSite);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setError(null);
    setNotice(msg);
  };

  const showError = (msg: string) => {
    setNotice(null);
    setError(msg || null);
  };

  const saveSitePatch = async (
    patch: Partial<SiteContentDocument>,
    successMsg: string
  ) => {
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/site", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as {
        site?: SiteContentDocument;
        error?: string;
      };
      if (!res.ok || !data.site) {
        setError(data.error || "Failed to save changes.");
        setSaving(false);
        return;
      }
      setSite(data.site);
      setNotice(successMsg);
      router.refresh();
    } catch {
      setError("Network error while saving changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-ivory">
      {/* Sidebar */}
      <aside className="lg:w-72 lg:sticky lg:top-0 lg:h-screen bg-navy text-ivory border-b lg:border-b-0 lg:border-r border-gold/25 flex flex-col justify-between shrink-0">
        <div className="flex flex-col min-h-0 flex-1">
          <div className="shrink-0 p-6 border-b border-gold/20">
            <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
              {site.firm.tagline}
            </p>
            <h1 className="mt-1 font-serif text-2xl tracking-[0.12em] text-ivory">
              {site.firm.name} CMS
            </h1>
            <p className="mt-1 text-xs text-ivory/65 truncate">
              {adminUser.name} ({adminUser.email})
            </p>
          </div>

          <nav
            aria-label="Admin Sections"
            className="p-3 space-y-1 lg:flex-1 lg:overflow-y-auto"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setNotice(null);
                    setError(null);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.14em] transition-colors text-left cursor-pointer ${
                    isActive
                      ? "bg-gold text-navy font-medium"
                      : "text-ivory/80 hover:bg-navy-elevated hover:text-gold"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="shrink-0 p-4 border-t border-gold/20 space-y-2 bg-navy">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-between border border-gold/35 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-gold hover:bg-gold hover:text-navy transition-colors"
          >
            <span>View Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-between border border-ivory/20 px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-ivory/80 hover:border-red-400 hover:text-red-300 transition-colors cursor-pointer"
          >
            <span>Sign Out</span>
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <header className="bg-white border-b border-navy/12 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
              Dynamic Content Management
            </p>
            <h2 className="font-serif text-2xl text-navy">
              {TABS.find((t) => t.id === activeTab)?.label}
            </h2>
          </div>
          <div className="text-xs text-muted font-mono">
            Last Saved: {site.updatedAt.slice(0, 10)}
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-6xl space-y-6">
          {notice && (
            <div className="flex items-center gap-3 border border-emerald-800/30 bg-emerald-50 px-5 py-3.5 text-sm text-emerald-950">
              <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-3 border border-red-800/30 bg-red-50 px-5 py-3.5 text-sm text-red-950">
              <AlertCircle className="h-4 w-4 text-red-700 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="border border-navy/15 bg-white p-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
                    Database
                  </p>
                  <p className="mt-2 font-serif text-2xl text-navy">
                    MongoDB Connected
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Live CMS collections active
                  </p>
                </div>

                <div className="border border-navy/15 bg-white p-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
                    Practice Areas
                  </p>
                  <p className="mt-2 font-serif text-3xl text-navy">
                    {initialPracticeAreas.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("practice-areas")}
                    className="mt-2 text-xs uppercase tracking-[0.14em] text-navy underline underline-offset-4 cursor-pointer"
                  >
                    Manage Practice Areas →
                  </button>
                </div>

                <div className="border border-navy/15 bg-white p-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
                    Legal Insights
                  </p>
                  <p className="mt-2 font-serif text-3xl text-navy">
                    {initialInsights.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("insights")}
                    className="mt-2 text-xs uppercase tracking-[0.14em] text-navy underline underline-offset-4 cursor-pointer"
                  >
                    Manage Insights →
                  </button>
                </div>

                <div className="border border-navy/15 bg-white p-6">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
                    Vercel Blob Media
                  </p>
                  <p className="mt-2 font-serif text-3xl text-navy">
                    {initialMediaBlobs.length}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("media")}
                    className="mt-2 text-xs uppercase tracking-[0.14em] text-navy underline underline-offset-4 cursor-pointer"
                  >
                    Open Media Manager →
                  </button>
                </div>
              </div>

              <div className="border border-navy/15 bg-white p-8 space-y-4">
                <h3 className="font-serif text-2xl text-navy">
                  Quick Content Shortcuts
                </h3>
                <p className="text-sm text-muted max-w-2xl leading-relaxed">
                  Every page of NAYAYAM is backed by MongoDB and Next.js
                  on-demand cache revalidation. Saving any section updates the
                  live public website immediately.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab("media")}
                    className="bg-navy px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-ivory hover:bg-navy-elevated cursor-pointer"
                  >
                    Upload Logo / Portrait to Vercel Blob
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("site")}
                    className="border border-navy/25 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-navy hover:border-navy cursor-pointer"
                  >
                    Edit Hero, Email &amp; Disclaimer
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("insights")}
                    className="border border-navy/25 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-navy hover:border-navy cursor-pointer"
                  >
                    Publish Legal Insight
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "site" && (
            <SiteBrandEditor
              site={site}
              saving={saving}
              onSaveFirm={(firm) =>
                saveSitePatch(
                  { firm },
                  "Saved brand, contact, navigation and disclaimer settings."
                )
              }
            />
          )}

          {activeTab === "media" && (
            <MediaManager
              initialMedia={site.media}
              initialBlobs={initialMediaBlobs}
              blobStatus={blobStatus}
              saving={saving}
              onSaveMediaSlots={(media: MediaSlots) =>
                saveSitePatch(
                  { media },
                  "Saved media slot assignments across website."
                )
              }
            />
          )}

          {activeTab === "about-founder" && (
            <AboutFounderEditor
              site={site}
              saving={saving}
              onSaveAboutAndFounder={(payload) =>
                saveSitePatch(
                  payload,
                  "Saved About Us and Founder Profile updates."
                )
              }
            />
          )}

          {activeTab === "practice-areas" && (
            <PracticeAreasEditor
              initialItems={initialPracticeAreas}
              onRefreshNotice={(msg) => {
                showNotice(msg);
                router.refresh();
              }}
              onErrorNotice={showError}
            />
          )}

          {activeTab === "insights" && (
            <InsightsEditor
              initialItems={initialInsights}
              practiceAreas={initialPracticeAreas}
              onRefreshNotice={(msg) => {
                showNotice(msg);
                router.refresh();
              }}
              onErrorNotice={showError}
            />
          )}

          {activeTab === "legal-security" && (
            <LegalSecurityEditor
              site={site}
              adminName={adminUser.name}
              adminEmail={adminUser.email}
              saving={saving}
              onSaveLegalPages={(legalPages) =>
                saveSitePatch({ legalPages }, "Saved Disclaimer and Privacy Policy sections.")
              }
              onNotify={showNotice}
              onError={showError}
            />
          )}
        </div>
      </div>
    </div>
  );
}
