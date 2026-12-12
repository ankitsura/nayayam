import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { JURISDICTIONS } from "@/data/jurisdictions";
import { FIRM } from "@/data/firm";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { IndiaScopeMap } from "@/components/shared/IndiaScopeMap";
import { Reveal } from "@/components/shared/Reveal";

export const metadata = buildPageMetadata({
  title: "Courts and Jurisdictions | Nayayam",
  description:
    "Courts and judicial forums before which Nayayam practises: Supreme Court of India, Punjab and Haryana High Court in Chandigarh, and other High Courts through professional arrangements.",
  path: "/jurisdictions",
});

export default function JurisdictionsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Judicial Scope"
        title="Courts and Jurisdictions"
        description="Nayayam conducts active practice before the Punjab and Haryana High Court and the Supreme Court of India, and undertakes matters before other High Courts across India subject to applicable professional arrangements and jurisdictional requirements."
        breadcrumbs={[{ label: "Courts & Jurisdictions" }]}
      />

      {/* Judicial Forums Grid */}
      <section className="bg-ivory py-20 lg:py-28 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {JURISDICTIONS.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className="border border-navy/15 bg-white p-8 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-navy/10 pb-4">
                    <span className="font-mono text-xs text-gold-accessible">
                      {item.index}
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-navy/70">
                      {item.tier}
                    </span>
                  </div>

                  <h2 className="mt-5 font-serif text-2xl sm:text-3xl text-navy">
                    {item.name}
                  </h2>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-gold-accessible">
                    {item.location}
                  </p>

                  <p className="mt-5 text-base leading-[1.8] text-charcoal/85">
                    {item.summary}
                  </p>

                  <div className="mt-6 space-y-2.5 text-sm leading-relaxed text-muted">
                    {item.details.map((detail, dIdx) => (
                      <p key={dIdx}>{detail}</p>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-navy/10 pt-5">
                    <h3 className="text-[10px] font-medium uppercase tracking-[0.2em] text-navy mb-3">
                      Illustrative Proceedings
                    </h3>
                    <ul className="space-y-2">
                      {item.mattersHandled.map((matter) => (
                        <li
                          key={matter}
                          className="flex items-start gap-2.5 text-sm text-charcoal/85"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 bg-gold-accessible" />
                          <span>{matter}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {item.disclaimerNote && (
                  <div className="mt-6 flex items-start gap-2.5 border border-navy/15 bg-ivory-deep/70 p-4 text-xs leading-relaxed text-charcoal/80">
                    <Info className="h-4 w-4 text-gold-accessible shrink-0 mt-0.5" />
                    <p>{item.disclaimerNote}</p>
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive India Scope Map */}
      <section className="bg-ivory-deep/55 py-20 lg:py-28 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-10">
          <SectionHeader
            eyebrow="National Judicial Perspective"
            title="Geographical Reach Without Misrepresentation"
            description={`Nayayam operates from its sole physical chambers at ${FIRM.officeAddress.full}. Matters outside Chandigarh are handled through personal appearances before the Supreme Court of India or structured professional collaborations with local counsel before respective High Courts.`}
          />

          <IndiaScopeMap />
        </div>
      </section>

      {/* Architectural Note */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-navy/15 bg-white p-8 sm:p-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-navy/15">
                <Image
                  src="/images/architecture/hero-judicial-colonnade.jpg"
                  alt="Classical Indian judicial sandstone architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold-accessible">
                Jurisdictional Clarity
              </p>
              <h2 className="font-serif text-3xl text-navy">
                Coordinated Appellate &amp; Writ Representation
              </h2>
              <p className="text-base leading-[1.8] text-charcoal/85">
                Whether a matter originates in a district civil court, a
                statutory tribunal, a High Court writ bench or proceeds by way
                of Special Leave Petition before the Supreme Court of India,
                consistent legal research and record continuity remain central to
                responsible representation.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/practice-areas"
                  className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors"
                >
                  <span>Areas of Practice</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-navy/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:border-navy transition-colors"
                >
                  <span>Chambers Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
