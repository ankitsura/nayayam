"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import type { NavItem } from "@/data/firm";
import { cn } from "@/lib/utils";

interface PracticeNavEntry {
  slug: string;
  index: string;
  title: string;
}

interface SiteHeaderProps {
  logo: ReactNode;
  firmName: string;
  tagline: string;
  headquarters: string;
  officeFull: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  navigation: NavItem[];
  practiceAreas: PracticeNavEntry[];
}

export function SiteHeader({
  logo,
  firmName,
  tagline,
  headquarters,
  officeFull,
  phoneDisplay,
  phoneHref,
  email,
  emailHref,
  navigation,
  practiceAreas,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [practiceOpenPath, setPracticeOpenPath] = useState<string | null>(null);

  const mobileOpen = mobileMenuPath === pathname;
  const practiceOpen = practiceOpenPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors duration-300 border-b",
        scrolled
          ? "bg-navy/95 backdrop-blur-md border-gold/25 shadow-sm"
          : "bg-navy border-gold/15"
      )}
    >
      {/* Top thin institutional strip */}
      <div className="hidden lg:block border-b border-ivory/10 bg-[#0B1525] text-[11px] text-ivory/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 lg:px-10">
          <div className="flex items-center gap-6 tracking-wide">
            <span>{headquarters}</span>
            <span className="text-gold/50">•</span>
            <span>{tagline}</span>
          </div>
          <div className="flex items-center gap-6">
            <a href={phoneHref} className="hover:text-gold transition-colors">
              {phoneDisplay}
            </a>
            <span className="text-gold/50">|</span>
            <a href={emailHref} className="hover:text-gold transition-colors">
              {email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-6 lg:px-10">
        <Link
          href="/"
          aria-label={`${firmName} Home`}
          className="focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
        >
          {logo}
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            if (item.href === "/practice-areas") {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setPracticeOpenPath(pathname)}
                  onMouseLeave={() => setPracticeOpenPath(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1.5 py-2 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors",
                      isActive
                        ? "text-gold"
                        : "text-ivory/85 hover:text-gold"
                    )}
                    aria-expanded={practiceOpen}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        practiceOpen && "rotate-180"
                      )}
                    />
                  </Link>

                  {/* Mega-dropdown */}
                  {practiceOpen && (
                    <div className="absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-2">
                      <div className="border border-gold/30 bg-navy p-6 shadow-2xl">
                        <div className="mb-4 flex items-center justify-between border-b border-gold/20 pb-3">
                          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                            Areas of Practice
                          </span>
                          <Link
                            href="/practice-areas"
                            className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-ivory/80 hover:text-gold transition-colors"
                          >
                            <span>View All</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                          {practiceAreas.map((area) => (
                            <Link
                              key={area.slug}
                              href={`/practice-areas/${area.slug}`}
                              className={cn(
                                "group flex items-baseline gap-2.5 py-1.5 text-sm transition-colors",
                                pathname === `/practice-areas/${area.slug}`
                                  ? "text-gold"
                                  : "text-ivory/80 hover:text-gold"
                              )}
                            >
                              <span className="font-mono text-[10px] text-gold/70">
                                {area.index}
                              </span>
                              <span className="leading-snug">{area.title}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-2 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors",
                  isActive ? "text-gold" : "text-ivory/85 hover:text-gold"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-px bg-gold"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() =>
            setMobileMenuPath((prev) => (prev === pathname ? null : pathname))
          }
          className="lg:hidden inline-flex items-center justify-center border border-gold/30 p-2 text-ivory hover:border-gold hover:text-gold transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[69px] bottom-0 z-50 overflow-y-auto bg-navy border-t border-gold/20 px-6 py-8">
          <nav aria-label="Mobile Navigation" className="space-y-1">
            {navigation.map((item) => {
              const isActive =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`);
              return (
                <div key={item.href} className="border-b border-ivory/10">
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between py-4 text-sm font-medium uppercase tracking-[0.16em]",
                      isActive ? "text-gold" : "text-ivory/90"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-gold/70" />
                  </Link>
                  {item.href === "/practice-areas" && (
                    <div className="pb-4 pl-3 space-y-2">
                      {practiceAreas.map((area) => (
                        <Link
                          key={area.slug}
                          href={`/practice-areas/${area.slug}`}
                          className="block py-1 text-xs text-ivory/70 hover:text-gold"
                        >
                          {area.index}. {area.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="mt-8 border border-gold/25 bg-navy-elevated p-5 space-y-3 text-xs text-ivory/80">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
              Chambers Address
            </p>
            <p>{officeFull}</p>
            <div className="pt-2 space-y-1.5 border-t border-ivory/10">
              <a href={phoneHref} className="block text-ivory hover:text-gold">
                {phoneDisplay}
              </a>
              <a
                href={emailHref}
                className="block text-ivory hover:text-gold break-all"
              >
                {email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
