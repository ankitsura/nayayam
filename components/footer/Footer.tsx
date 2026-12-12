import type { ReactNode } from "react";
import Link from "next/link";
import { FIRM } from "@/data/firm";
import { PRACTICE_AREAS } from "@/data/practice-areas";

interface FooterProps {
  logo: ReactNode;
}

export function Footer({ logo }: FooterProps) {
  return (
    <footer className="bg-navy text-ivory border-t border-gold/30">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              {logo}
            </Link>
            <p className="text-sm leading-relaxed text-ivory/75 max-w-sm">
              {FIRM.heroSupportingText}
            </p>
            <div className="pt-2 border-t border-gold/20 inline-block">
              <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                {FIRM.founderDesignation}
              </p>
              <p className="mt-1 font-mono text-xs text-ivory/70">
                Enrolment No. {FIRM.enrolmentNumber}
              </p>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/80">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              {FIRM.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Practice Areas */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              Practice Areas
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/80">
              {PRACTICE_AREAS.slice(0, 6).map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/practice-areas/${area.slug}`}
                    className="hover:text-gold transition-colors"
                  >
                    {area.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/practice-areas"
                  className="text-xs uppercase tracking-[0.16em] text-gold hover:underline"
                >
                  All 9 Practice Areas →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Chambers & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              Chambers &amp; Contact
            </h3>
            <address className="not-italic text-sm leading-relaxed text-ivory/80 space-y-1">
              <p className="font-medium text-ivory">{FIRM.name}</p>
              <p>{FIRM.officeAddress.line1}</p>
              <p>{FIRM.officeAddress.line2}</p>
              <p>{FIRM.officeAddress.country}</p>
            </address>
            <div className="space-y-2 pt-2 text-sm">
              <p>
                <span className="text-ivory/55 text-xs uppercase tracking-wider block">
                  Telephone
                </span>
                <a
                  href={FIRM.contact.phoneHref}
                  className="text-ivory hover:text-gold transition-colors"
                >
                  {FIRM.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="text-ivory/55 text-xs uppercase tracking-wider block">
                  Email
                </span>
                <a
                  href={FIRM.contact.emailHref}
                  className="text-ivory hover:text-gold transition-colors break-all"
                >
                  {FIRM.contact.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Compliance & Legal Bar */}
        <div className="mt-14 border-t border-ivory/15 pt-8 space-y-5">
          <p className="text-xs leading-relaxed text-ivory/60 max-w-5xl">
            <strong className="font-medium text-ivory/80">
              Bar Council of India Notice:
            </strong>{" "}
            {FIRM.bciComplianceNotice}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-ivory/65">
            <p>
              © 2026 {FIRM.name} ({FIRM.tagline}). Sole Office: Chandigarh,
              India.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              {FIRM.legalLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-gold transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
