import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getSiteContent } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { FounderPortrait } from "@/components/shared/OfficialAssetFrame";
import { Reveal } from "@/components/shared/Reveal";

export async function generateMetadata() {
  const { firm, founder } = await getSiteContent();
  const location = firm.headquarters;
  const brandLabel = firm.brandCase || firm.name;
  const description = [
    brandLabel && location
      ? `${brandLabel} is a legal practice in ${location}`
      : brandLabel,
    founder.name
      ? `founded by ${founder.designation || "Advocate"} ${founder.name}`
      : "",
    firm.heroSupportingText,
  ]
    .filter(Boolean)
    .join(" — ");

  return buildPageMetadata({
    title: [brandLabel, location ? `Legal Practice in ${location}` : ""]
      .filter(Boolean)
      .join(" | "),
    description,
    path: "/",
    firm,
  });
}

export default async function AboutPage() {
  const { firm, about, founder, media } = await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow="About Us"
        title="About Us"
        description={firm.heroSupportingText}
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Opening Statement */}
      <section className="bg-ivory py-12 lg:py-16 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center lg:gap-10">
            <div className="md:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-accessible">
                  Institutional Overview
                </span>
              </div>
              <div className="space-y-5 font-serif text-2xl sm:text-[1.65rem] leading-[1.5] text-navy">
                {about.lead.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-navy/15 bg-navy">
                {media.aboutImageUrl && (
                  <Image
                    src={media.aboutImageUrl}
                    alt={`${firm.headquarters} institutional civic architecture`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                )}
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.15em] text-muted">
                Office at {firm.officeAddress.full}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-ivory-deep/50 py-12 lg:py-16 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {about.sections.map((section, idx) => (
              <Reveal
                key={section.id}
                delay={idx * 0.04}
                className="border border-navy/15 bg-white p-6 sm:p-8"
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
      <section className="bg-ivory py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="border border-navy/15 bg-white p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 w-full max-w-xs mx-auto md:max-w-none">
              <FounderPortrait
                portraitUrl={media.founderPortraitUrl}
                founderName={founder.name}
                founderRole={founder.roleTitle}
                founderDesignation={founder.designation}
                firmName={firm.name}
                location={founder.location}
              />
            </div>
            <div className="md:col-span-8 space-y-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-accessible">
                Practice Leadership
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-navy">
                {founder.name}
              </h2>
              <p className="text-xs uppercase tracking-[0.16em] text-muted">
                {founder.roleTitle} • {founder.location}
              </p>
              <p className="text-base leading-[1.8] text-charcoal/85">
                {founder.shortBio[0]} {founder.shortBio[2] ?? ""}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors"
                >
                  <span>Founder &amp; Legal Team</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/practice-areas"
                  className="inline-flex items-center gap-2 border border-navy/25 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:border-navy transition-colors"
                >
                  <span>Practice Areas</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
