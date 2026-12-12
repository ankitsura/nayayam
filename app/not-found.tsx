import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center space-y-6">
        <div className="inline-flex items-center gap-3">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-accessible">
            404 — Page Not Found
          </span>
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl text-navy">
          The Requested Record Could Not Be Located
        </h1>

        <p className="text-base leading-relaxed text-muted max-w-xl mx-auto">
          The page you attempted to access may have been moved or does not
          exist. You may return to the homepage or navigate directly to one of
          the sections below.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-navy px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors"
          >
            <span>Return to Home</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/practice-areas"
            className="inline-flex items-center border border-navy/25 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:border-navy transition-colors"
          >
            <span>Practice Areas</span>
          </Link>
          <Link
            href="/insights"
            className="inline-flex items-center border border-navy/25 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:border-navy transition-colors"
          >
            <span>Legal Insights</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
