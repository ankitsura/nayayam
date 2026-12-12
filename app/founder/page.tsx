import Link from "next/link";
import { ArrowRight, GraduationCap, Scale, BookOpen, Landmark } from "lucide-react";
import { FOUNDER } from "@/data/founder";
import { FIRM } from "@/data/firm";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { FounderPortrait } from "@/components/shared/OfficialAssetFrame";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/shared/Reveal";

export const metadata = buildPageMetadata({
  title: "Saksham Kaushik | Advocate & Founder, Nayayam",
  description:
    "Profile of Advocate Saksham Kaushik (Enrolment No. PH-4506/2022), Founder of Nayayam, practising before the Punjab and Haryana High Court and Supreme Court of India.",
  path: "/founder",
});

export default function FounderPage() {
  return (
    <>
      <PageBanner
        eyebrow="Founder Profile"
        title={FOUNDER.name}
        description={`${FOUNDER.roleTitle} • Enrolment No. ${FOUNDER.enrolmentNumber}`}
        breadcrumbs={[{ label: "Our Founder" }]}
      />

      {/* Editorial Split Profile */}
      <section className="bg-ivory py-20 lg:py-28 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left: Portrait & Fact Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <FounderPortrait priority />

              <div className="border border-navy/15 bg-white p-6 space-y-4">
                <div className="border-b border-navy/10 pb-3">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
                    Particulars
                  </p>
                  <p className="mt-1 font-serif text-2xl text-navy">
                    {FOUNDER.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">
                    {FOUNDER.roleTitle}
                  </p>
                </div>

                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                      Bar Enrolment Number
                    </dt>
                    <dd className="mt-0.5 font-mono text-navy font-medium">
                      {FOUNDER.enrolmentNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                      Chambers Location
                    </dt>
                    <dd className="mt-0.5 text-charcoal/85">
                      {FIRM.officeAddress.full}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                      Direct Contact
                    </dt>
                    <dd className="mt-1 space-y-1">
                      <a
                        href={FIRM.contact.phoneHref}
                        className="block text-navy hover:text-gold-accessible"
                      >
                        {FIRM.contact.phoneDisplay}
                      </a>
                      <a
                        href={FIRM.contact.emailHref}
                        className="block text-navy hover:text-gold-accessible break-all"
                      >
                        {FIRM.contact.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right: Biography, Qualifications & Background */}
            <div className="lg:col-span-7 space-y-14">
              {/* Professional Introduction */}
              <div>
                <SectionHeader
                  eyebrow="Professional Introduction"
                  title="Practice Rooted in Research and Reasoned Advocacy"
                />
                <div className="mt-6 space-y-4 text-base sm:text-[1.0625rem] leading-[1.85] text-charcoal/90">
                  {FOUNDER.shortBio.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Academic Qualifications */}
              <div className="border-t border-navy/12 pt-10">
                <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-5">
                  <GraduationCap className="h-4 w-4" />
                  <span>Academic Qualifications</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {FOUNDER.qualifications.map((qual) => (
                    <div
                      key={qual.degree}
                      className="border border-navy/15 bg-white p-6"
                    >
                      <h3 className="font-serif text-xl text-navy font-medium">
                        {qual.degree}
                      </h3>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-gold-accessible">
                        {qual.institution}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {qual.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Court Practice */}
              <div className="border-t border-navy/12 pt-10">
                <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-5">
                  <Landmark className="h-4 w-4" />
                  <span>Judicial Practice &amp; Forums</span>
                </div>
                <ul className="space-y-3 border border-navy/15 bg-white p-6">
                  {FOUNDER.courtPractice.map((court) => (
                    <li
                      key={court}
                      className="flex items-start gap-3 text-sm sm:text-base text-charcoal/90 leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
                      <span>{court}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Professional Background & Delhi High Court Exposure */}
              <div className="border-t border-navy/12 pt-10">
                <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-5">
                  <Scale className="h-4 w-4" />
                  <span>Professional Background &amp; Areas of Exposure</span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-charcoal/85 mb-6">
                  Prior to establishing Nayayam in Chandigarh, Saksham Kaushik
                  gained litigation and drafting experience at the Delhi High
                  Court, including matters involving statutory public authorities,
                  government tenders and original-side civil proceedings. His
                  professional background encompasses:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FOUNDER.backgroundHighlights.map((item) => (
                    <div
                      key={item}
                      className="border border-navy/12 bg-white px-4 py-3 text-sm text-navy"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Research & Jurisprudential Interests */}
              <div className="border-t border-navy/12 pt-10">
                <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-5">
                  <BookOpen className="h-4 w-4" />
                  <span>Litigation &amp; Research Interests</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {FOUNDER.researchInterests.map((topic) => (
                    <span
                      key={topic}
                      className="border border-gold/45 bg-ivory-deep px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-navy"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Journey Timeline (Factual, No Invented Dates) */}
      <section className="bg-navy text-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            tone="dark"
            eyebrow="Professional Progression"
            title="Academic and Practice Milestones"
            description="Key stages shaping Nayayam's research-oriented litigation and advisory practice."
          />

          <div className="mt-14 relative border-l border-gold/35 pl-8 sm:pl-10 space-y-12 max-w-4xl">
            {FOUNDER.journeyTimeline.map((stage, index) => (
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

          <div className="mt-14 pt-8 border-t border-gold/20 flex flex-wrap gap-4">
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
