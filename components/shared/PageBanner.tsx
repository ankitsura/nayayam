import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageBannerProps) {
  return (
    <section className="bg-navy text-ivory border-b border-gold/30 py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-ivory/60"
          >
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            {breadcrumbs.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3 text-gold/60" />
                {item.href ? (
                  <Link
                    href={item.href}
                    className="hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-gold">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="inline-flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-medium leading-[1.1] text-ivory max-w-4xl">
          {title}
        </h1>

        {description && (
          <p className="mt-5 max-w-3xl text-base sm:text-lg leading-[1.75] text-ivory/80 font-light">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
