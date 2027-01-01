import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import {
  getAllPracticeAreas,
  getAllTeamMembers,
  getSiteContent,
} from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import {
  FounderPortrait,
  TeamMemberPortrait,
} from "@/components/shared/OfficialAssetFrame";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/shared/Reveal";

export async function generateMetadata() {
  const { firm, founder } = await getSiteContent();
  const brandLabel = firm.brandCase || firm.name;
  const founderLabel = founder.name
    ? `${founder.designation ? `${founder.designation} ` : ""}${founder.name}, Founder of ${brandLabel}, `
    : "";

  return buildPageMetadata({
    title: `Team & Founder | ${brandLabel}`,
    description: `Meet ${founderLabel}alongside the legal team engaged across litigation, constitutional law, corporate advisory and statutory research.`,
    path: "/team",
    firm,
  });
}

export default async function TeamPage() {
  const [site, teamMembers, practiceAreas] = await Promise.all([
    getSiteContent(),
    getAllTeamMembers(),
    getAllPracticeAreas(),
  ]);

  const { firm, founder, media } = site;
  const practiceByTitle = new Map(
    practiceAreas.map((area) => [area.title.trim().toLowerCase(), area.slug])
  );

  return (
    <>
      <PageBanner
        eyebrow="Leadership & Practice Team"
        title="Our Team"
        description={
          founder.name
            ? `Led by Founder ${founder.designation ? `${founder.designation} ` : ""}${founder.name}, anchored in disciplined research, statutory analysis and reasoned representation.`
            : "Anchored in disciplined research, statutory analysis and reasoned representation."
        }
        breadcrumbs={[{ label: "Team" }]}
      />

      {/* FOUNDER AT TOP OF TEAM PAGE */}
      <section className="bg-ivory py-12 lg:py-16 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start lg:gap-10">
            <div className="md:col-span-5 w-full max-w-sm mx-auto md:max-w-none space-y-6">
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

            <div className="md:col-span-7 space-y-8">
              <div>
                <SectionHeader
                  eyebrow="Founder Profile"
                  title={founder.name}
                  description={`${founder.roleTitle} • ${founder.location}`}
                />
                <div className="mt-5 space-y-4 text-base sm:text-[1.0625rem] leading-[1.85] text-charcoal/90">
                  {founder.shortBio.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="border-t border-navy/12 pt-6">
                <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-4">
                  <GraduationCap className="h-4 w-4" />
                  <span>Academic Qualifications</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {founder.qualifications.map((qual) => (
                    <div
                      key={qual.degree}
                      className="border border-navy/15 bg-white p-5"
                    >
                      <h3 className="font-serif text-xl text-navy font-medium">
                        {qual.degree}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {qual.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {founder.journeyTimeline.length > 0 && (
            <div className="bg-navy text-ivory border border-gold/25 p-6 sm:p-10">
              <SectionHeader
                tone="dark"
                eyebrow="Professional Progression"
                title="Academic and Practice Milestones"
              />
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {founder.journeyTimeline.map((stage) => (
                  <div
                    key={stage.phase}
                    className="border-t border-gold/30 pt-4 space-y-2"
                  >
                    <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                      {stage.phase}
                    </span>
                    <h3 className="font-serif text-xl text-ivory">
                      {stage.title}
                    </h3>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-ivory/60">
                      {stage.context}
                    </p>
                    <p className="text-sm leading-relaxed text-ivory/80">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* TEAM DIRECTORY */}
      <section id="legal-team" className="bg-ivory-deep/45 py-12 lg:py-16 scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-8">
          <SectionHeader
            eyebrow="Practice Associates & Researchers"
            title="Legal Team"
            description="Team members supporting litigation, corporate governance, statutory compliance and research across Nayayam."
          />

          {teamMembers.length === 0 ? (
            <div className="border border-navy/15 bg-white p-8 text-center space-y-2">
              <p className="font-serif text-2xl text-navy">
                Additional Team Profiles Coming Soon
              </p>
              <p className="text-sm text-muted max-w-xl mx-auto">
                Team profiles are managed via Chambers CMS and will display here
                once added.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {teamMembers.map((member, idx) => (
                <div
                  key={member.slug}
                  id={member.slug}
                  className="scroll-mt-24"
                >
                  <Reveal
                    delay={idx * 0.03}
                    className="border border-navy/15 bg-white p-6 sm:p-8"
                  >
                  <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:items-start lg:gap-9">
                    <div className="md:col-span-4 lg:col-span-3 w-full max-w-xs mx-auto md:max-w-none">
                      <TeamMemberPortrait
                        name={member.name}
                        title={member.title}
                        photoUrl={member.photoUrl}
                        firmName={firm.name}
                        location={firm.headquarters}
                      />
                    </div>

                    <div className="md:col-span-8 lg:col-span-9 space-y-4">
                      <div className="border-b border-navy/10 pb-3.5">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-xs text-gold-accessible">
                            {member.index}
                          </span>
                          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-accessible">
                            {member.title}
                          </span>
                        </div>
                        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl text-navy font-medium">
                          {member.name}
                        </h2>
                      </div>

                      <p className="text-base leading-[1.8] text-charcoal/90">
                        {member.intro}
                      </p>

                      {member.practiceAreas.length > 0 && (
                        <div className="pt-1 space-y-2">
                          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted">
                            Practice Areas
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {member.practiceAreas.map((areaName) => {
                              const matchedSlug = practiceByTitle.get(
                                areaName.trim().toLowerCase()
                              );
                              if (matchedSlug) {
                                return (
                                  <Link
                                    key={areaName}
                                    href={`/practice-areas/${matchedSlug}`}
                                    className="border border-navy/20 bg-ivory/60 px-3 py-1.5 text-xs text-navy hover:border-gold hover:text-gold-accessible transition-colors"
                                  >
                                    {areaName}
                                  </Link>
                                );
                              }
                              return (
                                <span
                                  key={areaName}
                                  className="border border-navy/15 bg-ivory/40 px-3 py-1.5 text-xs text-charcoal/85"
                                >
                                  {areaName}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  </Reveal>
                </div>
              ))}
            </div>
          )}

          <div className="border border-navy/15 bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs sm:text-sm leading-relaxed text-muted max-w-2xl">
              Information on this page is provided strictly for informational
              awareness regarding {firm.brandCase} and its team, in adherence to
              Bar Council of India rules.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-navy/25 bg-white px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-navy hover:border-navy hover:bg-navy hover:text-ivory transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Chambers Contact</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
