import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRACTICE_AREAS } from "@/data/practice-areas";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { Reveal } from "@/components/shared/Reveal";

export const metadata = buildPageMetadata({
  title: "Areas of Practice | Nayayam",
  description:
    "Overview of Nayayam's areas of legal practice across constitutional and writ litigation, civil litigation, land and property law, public authorities, tenders, commercial, service, criminal and advisory work.",
  path: "/practice-areas",
});

export default function PracticeAreasPage() {
  return (
    <>
      <PageBanner
        eyebrow="Areas of Practice"
        title="Litigation, Statutory Disputes & Legal Research"
        description="Nayayam undertakes litigation, legal drafting, research and advisory matters across the following areas of Indian law, subject to the nature of instructions and applicable jurisdiction."
        breadcrumbs={[{ label: "Practice Areas" }]}
      />

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRACTICE_AREAS.map((area, idx) => (
              <Reveal key={area.slug} delay={idx * 0.03}>
                <Link
                  href={`/practice-areas/${area.slug}`}
                  className="group flex h-full flex-col justify-between border border-navy/15 bg-white p-8 transition-colors hover:border-gold"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-navy/10 pb-4">
                      <span className="font-mono text-xs text-gold-accessible">
                        {area.index}
                      </span>
                      <ArrowRight className="h-4 w-4 text-navy/35 group-hover:text-gold-accessible group-hover:translate-x-0.5 transition-all" />
                    </div>

                    <h2 className="mt-6 font-serif text-2xl font-medium text-navy group-hover:text-gold-accessible transition-colors leading-snug">
                      {area.title}
                    </h2>

                    <p className="mt-2 text-xs uppercase tracking-[0.12em] text-gold-accessible">
                      {area.tagline}
                    </p>

                    <p className="mt-4 text-sm leading-[1.75] text-muted">
                      {area.summary}
                    </p>

                    <ul className="mt-5 space-y-1.5 border-t border-navy/10 pt-4 text-xs text-charcoal/80">
                      {area.scopeItems.slice(0, 4).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 bg-gold-accessible" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-4 border-t border-navy/10 text-[11px] font-medium uppercase tracking-[0.18em] text-navy group-hover:text-gold-accessible">
                    Read Practice Note →
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Informational Note */}
          <div className="mt-14 border border-navy/15 bg-ivory-deep/70 p-6 sm:p-8 text-xs sm:text-sm leading-relaxed text-muted">
            <strong className="font-medium text-navy">
              Informational Note:
            </strong>{" "}
            Listing of practice domains reflects the areas of law in which
            Nayayam undertakes litigation, research and advisory briefs subject
            to engagement terms and court jurisdiction. It does not constitute
            an advertisement, guarantee of outcome or claim of universal
            specialisation.
          </div>
        </div>
      </section>
    </>
  );
}
