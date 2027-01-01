"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  Inbox,
  Globe,
  Image as ImageIcon,
  UserCheck,
  Users,
  Briefcase,
  BookOpen,
  Shield,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Menu,
  X,
} from "lucide-react";
import type { SiteContentDocument } from "@/lib/cms-types";
import {
  ADMIN_SECTIONS,
  getAdminSectionMeta,
  type AdminSectionId,
} from "@/lib/admin-routes";

const SECTION_ICONS: Record<AdminSectionId, typeof LayoutDashboard> = {
  overview: LayoutDashboard,
  enquiries: Inbox,
  site: Globe,
  media: ImageIcon,
  "about-founder": UserCheck,
  team: Users,
  "practice-areas": Briefcase,
  insights: BookOpen,
  "legal-security": Shield,
};

interface AdminShellContextValue {
  adminUser: { email: string; name: string };
  site: SiteContentDocument;
  saving: boolean;
  showNotice: (msg: string) => void;
  showError: (msg: string) => void;
  saveSitePatch: (
    patch: Partial<SiteContentDocument>,
    successMsg: string
  ) => Promise<void>;
}

const AdminShellContext = createContext<AdminShellContextValue | null>(null);

export function useAdminShell(): AdminShellContextValue {
  const ctx = useContext(AdminShellContext);
  if (!ctx) {
    throw new Error("useAdminShell must be used inside AdminShell.");
  }
  return ctx;
}

interface AdminShellProps {
  adminUser: { email: string; name: string };
  initialSite: SiteContentDocument;
  fallbackMonogramUrl?: string | null;
  children: ReactNode;
}

export function AdminShell({
  adminUser,
  initialSite,
  fallbackMonogramUrl,
  children,
}: AdminShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [site, setSite] = useState<SiteContentDocument>(initialSite);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    path: string;
    kind: "notice" | "error";
    message: string;
  } | null>(null);

  const activeFeedback = feedback?.path === pathname ? feedback : null;
  const notice = activeFeedback?.kind === "notice" ? activeFeedback.message : null;
  const error = activeFeedback?.kind === "error" ? activeFeedback.message : null;

  const activeSection: AdminSectionId =
    ADMIN_SECTIONS.find((tab) => tab.href === pathname)?.id ?? "overview";
  const activeTabLabel = getAdminSectionMeta(activeSection).label;

  useEffect(() => {
    if (!mobileNavOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileNavOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileNavOpen]);

  const showNotice = (msg: string) => {
    setFeedback({ path: pathname, kind: "notice", message: msg });
  };

  const showError = (msg: string) => {
    setFeedback(
      msg ? { path: pathname, kind: "error", message: msg } : null
    );
  };

  const saveSitePatch = async (
    patch: Partial<SiteContentDocument>,
    successMsg: string
  ) => {
    setSaving(true);
    setFeedback(null);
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
        setFeedback({
          path: pathname,
          kind: "error",
          message: data.error || "Failed to save changes.",
        });
        setSaving(false);
        return;
      }
      setSite(data.site);
      setFeedback({ path: pathname, kind: "notice", message: successMsg });
      router.refresh();
    } catch {
      setFeedback({
        path: pathname,
        kind: "error",
        message: "Network error while saving changes.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const sidebarLogoSrc =
    site.media.monogramUrl?.trim() ||
    fallbackMonogramUrl ||
    site.media.logoOriginalUrl?.trim() ||
    null;

  const lastSavedDate = site.updatedAt.slice(0, 10);

  return (
    <AdminShellContext.Provider
      value={{
        adminUser,
        site,
        saving,
        showNotice,
        showError,
        saveSitePatch,
      }}
    >
      <div className="min-h-screen flex flex-col lg:flex-row bg-ivory">
        {/* Mobile Sticky Top Header */}
        <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between bg-navy text-ivory border-b border-gold/25 px-4 py-3">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open admin navigation"
            aria-expanded={mobileNavOpen}
            className="inline-flex items-center gap-2.5 border border-gold/35 px-3 py-2 text-xs uppercase tracking-[0.14em] text-gold hover:bg-navy-elevated cursor-pointer shrink-0"
          >
            <Menu className="h-4 w-4" />
            <span>Menu</span>
          </button>

          <div className="flex items-center justify-center gap-2.5 min-w-0 px-2">
            {sidebarLogoSrc && (
              <div className="relative h-7 w-6 shrink-0">
                <Image
                  src={sidebarLogoSrc}
                  alt={`${site.firm.name} Logo`}
                  fill
                  sizes="24px"
                  className="object-contain"
                />
              </div>
            )}
            <div className="text-left min-w-0">
              <p className="text-[9px] uppercase tracking-[0.2em] text-gold truncate">
                {site.firm.name} • {lastSavedDate}
              </p>
              <p className="font-serif text-base text-ivory truncate">
                {activeTabLabel}
              </p>
            </div>
          </div>

          <Link
            href="/"
            target="_blank"
            aria-label="View Live Site"
            className="inline-flex items-center justify-center border border-ivory/20 p-2 text-ivory/80 hover:border-gold hover:text-gold shrink-0"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Drawer Backdrop */}
        {mobileNavOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[1px] lg:hidden"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Responsive Sidebar (Slide-over drawer on mobile, sticky 100vh on desktop) */}
        <aside
          aria-label="Admin Sidebar"
          className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-navy text-ivory border-r border-gold/25 flex flex-col justify-between shrink-0 transition-transform duration-200 ease-out lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:max-w-none lg:translate-x-0 ${
            mobileNavOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex flex-col min-h-0 flex-1">
            <div className="shrink-0 p-5 sm:p-6 border-b border-gold/20 flex items-start justify-between gap-3">
              <div className="min-w-0 flex items-start gap-3">
                {sidebarLogoSrc && (
                  <div className="relative h-11 w-9 shrink-0 mt-0.5">
                    <Image
                      src={sidebarLogoSrc}
                      alt={`${site.firm.name} Logo`}
                      fill
                      sizes="36px"
                      className="object-contain"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-gold">
                    {site.firm.tagline}
                  </p>
                  <h1 className="mt-1 font-serif text-lg sm:text-xl tracking-[0.1em] text-ivory">
                    {site.firm.name} CMS
                  </h1>
                  <p className="mt-1 text-xs text-ivory/65 truncate">
                    {adminUser.name} ({adminUser.email})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Close admin navigation"
                className="lg:hidden border border-gold/30 p-1.5 text-ivory/80 hover:text-gold cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav
              aria-label="Admin Sections"
              className="p-3 space-y-1 flex-1 overflow-y-auto"
            >
              {ADMIN_SECTIONS.map((tab) => {
                const Icon = SECTION_ICONS[tab.id];
                const isActive = activeSection === tab.id;
                return (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    onClick={() => {
                      setMobileNavOpen(false);
                      setFeedback(null);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-xs uppercase tracking-[0.14em] transition-colors text-left ${
                      isActive
                        ? "bg-gold text-navy font-medium"
                        : "text-ivory/80 hover:bg-navy-elevated hover:text-gold"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{tab.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="shrink-0 p-4 border-t border-gold/20 space-y-2 bg-navy">
            <Link
              href="/"
              target="_blank"
              onClick={() => setMobileNavOpen(false)}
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
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Desktop Sticky Header */}
          <header className="hidden lg:flex sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-navy/12 px-6 py-4 flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
                Dynamic Content Management
              </p>
              <h2 className="font-serif text-2xl text-navy">
                {activeTabLabel}
              </h2>
            </div>
            <div className="text-xs text-muted font-mono">
              Last Saved: {lastSavedDate}
            </div>
          </header>

          <div className="p-4 sm:p-6 lg:p-10 max-w-6xl w-full space-y-6">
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

            {children}
          </div>
        </div>
      </div>
    </AdminShellContext.Provider>
  );
}
