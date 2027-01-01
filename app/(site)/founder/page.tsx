import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { getSiteContent } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { FounderPortrait } from "@/components/shared/OfficialAssetFrame";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/shared/Reveal";

export const metadata = buildPageMetadata({
  title: "Saksham Kaushik | Advocate & Founder, Nayayam",
  description:
    "Profile of Advocate Saksham Kaushik, Founder of Nayayam — a Chandigarh-based legal practice focused on litigation, constitutional law, corporate advisory, IPR, service, labor, real estate and consumer law.",
  path: "/founder",
});

export default async function FounderPage() {
  const { firm, founder, media } = await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow="Founder Profile"
        title={founder.name}
        description={founder.roleTitle}
        breadcrumbs={[{ label: "Our Founder" }]}
      />

      <section className="bg-ivory py-12 lg:py-16 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start lg:gap-10">
            {/* Left: Portrait & Fact Card */}
            <div className="md:col-span-5 w-full max-w-sm mx-auto md:max-w-none md:sticky md:top-28 space-y-6">
              <FounderPortrait
                priority
                portraitUrl={media.founderPortraitUrl}
                founderName={founder.name}
                founderRole={founder.roleTitle}
                founderDesignation={founder.designation}
                firmName={firm.name}
                location={founder.location}
              />

              <div className="border border-navy/15 bg-white p-6 space-y-4">
                <div className="border-b border-navy/10 pb-3">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
                    Particulars
                  </p>
                  <p className="mt-1 font-serif text-2xl text-navy">
                    {founder.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">
                    {founder.roleTitle}
                  </p>
                </div>

                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                      Office Address
                    </dt>
                    <dd className="mt-0.5 text-charcoal/85">
                      {firm.officeAddress.full}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                      Direct Contact
                    </dt>
                    <dd className="mt-1 space-y-1">
                      <a
                        href={firm.contact.phoneHref}
                        className="block text-navy hover:text-gold-accessible"
                      >
                        {firm.contact.phoneDisplay}
                      </a>
                      <a
                        href={firm.contact.emailHref}
                        className="block text-navy hover:text-gold-accessible break-all"
                      >
                        {firm.contact.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right: Biography & Qualifications */}
            <div className="md:col-span-7 space-y-9">
              <div>
                <SectionHeader
                  eyebrow="Professional Introduction"
                  title="Practice Rooted in Research and Reasoned Advocacy"
                />
                <div className="mt-5 space-y-4 text-base sm:text-[1.0625rem] leading-[1.85] text-charcoal/90">
                  {founder.shortBio.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="border-t border-navy/12 pt-8">
                <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-5">
                  <GraduationCap className="h-4 w-4" />
                  <span>Academic Qualifications</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {founder.qualifications.map((qual) => (
                    <div
                      key={qual.degree}
                      className="border border-navy/15 bg-white p-6"
                    >
                      <h3 className="font-serif text-xl text-navy font-medium">
                        {qual.degree}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {qual.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Progression */}
      <section className="bg-navy text-ivory py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            tone="dark"
            eyebrow="Professional Progression"
            title="Academic and Practice Milestones"
            description="Key stages shaping Nayayam's research-oriented litigation and advisory practice."
          />

          <div className="mt-10 relative border-l border-gold/35 pl-8 sm:pl-10 space-y-8 max-w-4xl">
            {founder.journeyTimeline.map((stage, index) => (
              <Reveal key={stage.phase} delay={index * 0.05} className="relative">
                <span
                  className="absolute -left-[39px] sm:-left-[47px] top-1.5 h-3 w-3 border border-gold bg-navy"
                  aria-hidden="true"
                />
                <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                  {stage.phase}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-ivory">
                  {stage.title}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ivory/60">
                  {stage.context}
                </p>
                <p className="mt-3 text-sm sm:text-base leading-[1.8] text-ivory/80">
                  {stage.description}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-gold/20 flex flex-wrap gap-4">
            <Link
              href="/practice-areas"
              className="inline-flex items-center gap-2 border border-gold bg-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:bg-ivory hover:border-ivory transition-colors"
            >
              <span>View Areas of Practice</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 border border-ivory/30 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:border-gold hover:text-gold transition-colors"
            >
              <span>Nayayam Legal Insights</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
