import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ABOUT_CONTENT, FIRM } from "@/data/firm";
import { FOUNDER } from "@/data/founder";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { FounderPortrait } from "@/components/shared/OfficialAssetFrame";
import { Reveal } from "@/components/shared/Reveal";

export const metadata = buildPageMetadata({
  title: "About Nayayam | Legal Practice in Chandigarh",
  description:
    "About Nayayam, an independent Chandigarh-based legal practice founded by Advocate Saksham Kaushik, engaged in litigation, legal research and advisory work.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="About the Practice"
        title="Nayayam — Law • Justice • Solutions"
        description="An independent Chandigarh-based legal practice engaged in litigation, legal research and advisory work before the Punjab and Haryana High Court and the Supreme Court of India."
        breadcrumbs={[{ label: "About" }]}
      />

      {/* Opening Statement */}
      <section className="bg-ivory py-20 lg:py-28 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-accessible">
                  Institutional Overview
                </span>
              </div>
              <div className="space-y-5 font-serif text-2xl sm:text-[1.65rem] leading-[1.5] text-navy">
                {ABOUT_CONTENT.lead.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-navy/15">
                <Image
                  src="/images/architecture/chandigarh-civic-geometry.jpg"
                  alt="Chandigarh institutional civic architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.15em] text-muted">
                Headquartered at {FIRM.officeAddress.full}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Six Core Pillars */}
      <section className="bg-ivory-deep/50 py-20 lg:py-28 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ABOUT_CONTENT.sections.map((section, idx) => (
              <Reveal
                key={section.id}
                delay={idx * 0.04}
                className="border border-navy/15 bg-white p-8 sm:p-10"
              >
                <div className="flex items-center justify-between border-b border-navy/10 pb-4">
                  <span className="font-mono text-xs text-gold-accessible">
                    {section.index}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
                    {section.title}
                  </span>
                </div>
                <h2 className="mt-5 font-serif text-2xl sm:text-3xl text-navy">
                  {section.title}
                </h2>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-gold-accessible">
                  {section.subtitle}
                </p>
                <div className="mt-5 space-y-4 text-sm sm:text-base leading-[1.8] text-charcoal/85">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Reference Strip */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="border border-navy/15 bg-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 max-w-xs">
              <FounderPortrait />
            </div>
            <div className="lg:col-span-8 space-y-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-accessible">
                Practice Leadership
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy">
                {FOUNDER.name}
              </h2>
              <p className="text-xs uppercase tracking-[0.16em] text-muted">
                {FOUNDER.roleTitle} • Enrolment No. {FOUNDER.enrolmentNumber}
              </p>
              <p className="text-base leading-[1.8] text-charcoal/85">
                {FOUNDER.shortBio[0]} {FOUNDER.shortBio[2]}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/founder"
                  className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors"
                >
                  <span>Founder Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/jurisdictions"
                  className="inline-flex items-center gap-2 border border-navy/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:border-navy transition-colors"
                >
                  <span>Courts &amp; Jurisdictions</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
