import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Mail, Phone, Scale, BookOpen, Building2 } from "lucide-react";
import { getAllInsights, getAllPracticeAreas, getSiteContent } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { formatDisplayDate } from "@/lib/utils";
import { BrandLogo, FounderPortrait } from "@/components/shared/OfficialAssetFrame";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/shared/Reveal";

export const metadata = buildPageMetadata({
  title: "Nayayam | Legal Practice in Chandigarh, India",
  description:
    "Nayayam is a Chandigarh-based legal practice founded by Advocate Saksham Kaushik, engaged in litigation, constitutional law, corporate compliance, company law, general corporate, IPR, real estate law, service law, labor law and consumer disputes.",
  path: "/",
});

export default async function HomePage() {
  const [site, practiceAreas, insights] = await Promise.all([
    getSiteContent(),
    getAllPracticeAreas(),
    getAllInsights(),
  ]);

  const { firm, founder, media } = site;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: firm.name,
    url: firm.website,
    description:
      "Chandigarh-based legal practice engaged in litigation, corporate advisory, statutory compliance and legal research.",
    telephone: firm.contact.phoneDisplay,
    email: firm.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: firm.officeAddress.line1,
      addressLocality: firm.headquarters,
      postalCode: "160103",
      addressCountry: "IN",
    },
    founder: {
      "@type": "Person",
      name: founder.name,
      jobTitle: founder.roleTitle,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-navy text-ivory">
        <div className="absolute inset-0">
          <Image
            src={media.heroImageUrl || "/images/architecture/hero-judicial-colonnade.webp"}
            alt="Classical sandstone colonnade at twilight"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/75 to-navy"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-12 sm:py-14 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-center lg:gap-10">
            <div className="sm:col-span-7">
              <div className="inline-flex items-center gap-3 mb-4 sm:mb-5">
                <span className="h-px w-8 sm:w-10 bg-gold" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] sm:tracking-[0.26em] text-gold">
                  {firm.tagline}
                </span>
              </div>

              <h1 className="font-serif text-5xl sm:text-[2.75rem] md:text-5xl lg:text-[4.5rem] font-medium tracking-[0.06em] text-ivory leading-[1.05]">
                {firm.name}
              </h1>

              <p className="mt-5 sm:mt-6 max-w-2xl text-base sm:text-base md:text-lg lg:text-xl leading-[1.7] text-ivory/90 font-light">
                {firm.heroSupportingText}
              </p>

              <p className="mt-4 max-w-2xl border-l-2 border-gold/60 pl-4 text-sm md:text-base leading-relaxed text-ivory/75">
                {firm.heroAdditionalLine}
              </p>

              <div className="mt-7 sm:mt-8 grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-3 sm:gap-3 lg:gap-4">
                <Link
                  href="/practice-areas"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-gold bg-gold px-5 py-3 lg:px-7 lg:py-3.5 text-[11px] lg:text-xs font-medium uppercase tracking-[0.16em] lg:tracking-[0.18em] text-navy hover:bg-ivory hover:border-ivory transition-colors"
                >
                  <span>Areas of Practice</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-ivory/30 px-5 py-3 lg:px-7 lg:py-3.5 text-[11px] lg:text-xs font-medium uppercase tracking-[0.16em] lg:tracking-[0.18em] text-ivory hover:border-gold hover:text-gold transition-colors"
                >
                  <span>About Us</span>
                </Link>
              </div>
            </div>

            <div className="sm:col-span-5 flex justify-center sm:justify-end">
              <div className="relative flex w-full sm:w-auto items-center justify-center border border-gold/25 bg-[#0C172B]/55 backdrop-blur-sm p-6 sm:p-5 md:p-7 lg:p-10">
                <div
                  className="pointer-events-none absolute inset-2.5 md:inset-3 border border-gold/15"
                  aria-hidden="true"
                />
                <BrandLogo
                  variant="hero"
                  theme="dark"
                  logoOriginalUrl={media.logoOriginalUrl}
                  logoTransparentUrl={media.logoTransparentUrl}
                  monogramUrl={media.monogramUrl}
                  firmName={firm.name}
                  tagline={firm.tagline}
                />
              </div>
            </div>
          </div>

          {/* Institutional Metadata Strip */}
          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-gold/25 pt-6 sm:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                Office
              </p>
              <p className="mt-1.5 text-sm text-ivory/85">
                {firm.officeAddress.line1} {firm.officeAddress.line2}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                Area of Practice
              </p>
              <p className="mt-1.5 text-sm text-ivory/85">
                Litigation, Corporate, Constitutional &amp; IPR
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                Founder
              </p>
              <p className="mt-1.5 text-sm text-ivory/85">
                {founder.designation} {founder.name}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION TO NAYAYAM */}
      <section className="bg-ivory py-12 sm:py-14 lg:py-16 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center lg:gap-10">
            <Reveal className="md:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="Institutional Ethos"
                title={firm.introHeading}
                description={firm.introBody}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-navy/12">
                <div className="pt-4">
                  <Scale className="h-4 w-4 text-gold-accessible mb-2.5" />
                  <h3 className="font-serif text-xl text-navy">
                    Reasoned Advocacy
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Disciplined pleadings and submissions rooted in the factual
                    record and statutory framework.
                  </p>
                </div>
                <div className="pt-4">
                  <BookOpen className="h-4 w-4 text-gold-accessible mb-2.5" />
                  <h3 className="font-serif text-xl text-navy">
                    Analytical Research
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Detailed examination of statutory text, judicial precedent
                    and commercial compliance frameworks.
                  </p>
                </div>
              </div>

              <div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:text-gold-accessible transition-colors"
                >
                  <span>Read About Us &amp; Our Ethics</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-navy/15 bg-navy">
                <Image
                  src={media.aboutImageUrl || "/images/architecture/chandigarh-civic-geometry.webp"}
                  alt="Chandigarh monumental concrete and sandstone civic architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted">
                Rooted in Chandigarh — Litigation, Corporate Advisory &amp; Legal
                Research
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="bg-ivory-deep/55 py-12 sm:py-14 lg:py-16 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9">
            <SectionHeader
              eyebrow="Areas of Practice"
              title="Litigation, Corporate Advisory & Statutory Law"
              description={`Nayayam undertakes litigation, corporate compliance, legal drafting, research and advisory matters across ${practiceAreas.length} practice areas.`}
            />
            <Link
              href="/practice-areas"
              className="inline-flex items-center gap-2 self-start md:self-auto border border-navy/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-navy hover:border-navy hover:bg-navy hover:text-ivory transition-colors shrink-0"
            >
              <span>All Practice Areas</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/12 border border-navy/12">
            {practiceAreas.map((area, idx) => (
              <Reveal key={area.slug} delay={idx * 0.03}>
                <Link
                  href={`/practice-areas/${area.slug}`}
                  className="group flex h-full flex-col justify-between bg-ivory p-7 sm:p-8 transition-colors hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-gold-accessible">
                        {area.index}
                      </span>
                      <ArrowRight className="h-4 w-4 text-navy/30 group-hover:text-gold-accessible group-hover:translate-x-0.5 transition-all" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-navy group-hover:text-gold-accessible transition-colors leading-snug">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {area.summary}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-navy/10 text-[11px] font-medium uppercase tracking-[0.16em] text-navy/70 group-hover:text-navy">
                    Examine Scope →
                  </div>
                </Link>
              </Reveal>
            ))}

            <Reveal delay={0.33}>
              <Link
                href="/practice-areas"
                className="group flex h-full flex-col justify-between bg-navy text-ivory p-7 sm:p-8 transition-colors hover:bg-navy-elevated"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-gold">
                    Complete Index
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-ivory leading-snug">
                    Explore All Practice Areas
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/75">
                    Review detailed scope notes across litigation, corporate,
                    statutory and intellectual property practice.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gold/25 text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                  View Practice Directory →
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOUNDER INTRODUCTION */}
      <section className="bg-ivory py-12 sm:py-14 lg:py-16 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center lg:gap-10">
            <Reveal className="md:col-span-5 w-full max-w-sm mx-auto md:max-w-none">
              <FounderPortrait
                priority
                portraitUrl={media.founderPortraitUrl}
                founderName={founder.name}
                founderRole={founder.roleTitle}
                founderDesignation={founder.designation}
                firmName={firm.name}
                location={founder.location}
              />
            </Reveal>

            <Reveal delay={0.1} className="md:col-span-7 space-y-6">
              <SectionHeader eyebrow="Our Founder" title={founder.name} />

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-navy/12 py-3.5 text-xs uppercase tracking-[0.16em] text-navy">
                <span className="font-medium">{founder.roleTitle}</span>
                <span className="text-gold-accessible">•</span>
                <span className="text-muted">{founder.location}</span>
              </div>

              <div className="space-y-4 text-base leading-[1.8] text-charcoal/90">
                {founder.shortBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {founder.qualifications.map((qual) => (
                  <div
                    key={qual.degree}
                    className="border border-navy/15 bg-white p-4"
                  >
                    <p className="text-[10px] uppercase tracking-[0.18em] text-gold-accessible">
                      Academic Qualification
                    </p>
                    <p className="mt-1 font-serif text-lg text-navy font-medium">
                      {qual.degree}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/founder"
                  className="inline-flex items-center gap-2.5 bg-navy px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors"
                >
                  <span>View Complete Founder Profile</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* LEGAL RESEARCH AND INSIGHTS */}
      <section className="bg-ivory-deep/50 py-12 sm:py-14 lg:py-16 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center lg:gap-10 mb-9">
            <div className="md:col-span-7">
              <SectionHeader
                eyebrow="Nayayam Legal Insights"
                title="Legal Developments. Judicial Reasoning. Legislative Analysis."
                description="A structured legal knowledge repository dedicated to statutory analysis, corporate commentary and case-law notes."
              />
            </div>
            <div className="md:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden border border-navy/15">
                <Image
                  src={media.insightsImageUrl || "/images/architecture/legal-research-library.webp"}
                  alt="Legal research library with bound statutory reporters"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.slice(0, 4).map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group border border-navy/15 bg-white p-7 transition-colors hover:border-gold flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-gold-accessible font-medium">
                      {article.category}
                    </span>
                    {article.isSampleTemplate && (
                      <span className="border border-amber-800/30 bg-amber-50 px-2 py-0.5 text-amber-900">
                        Sample Template
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-navy group-hover:text-gold-accessible transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {article.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4 text-xs text-muted">
                  <span>{formatDisplayDate(article.publicationDate)}</span>
                  <span className="uppercase tracking-[0.14em] text-navy group-hover:text-gold-accessible">
                    Read Note →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 border border-navy/30 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:bg-navy hover:text-ivory transition-colors"
            >
              <span>Visit Nayayam Legal Insights</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL CONTACT */}
      <section className="bg-ivory py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="border border-navy/15 bg-white p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <SectionHeader
                  eyebrow="Chambers & Contact"
                  title="Chandigarh Office"
                  description="For professional correspondence, legal research inquiries or chamber appointments, please reach out using the official details below."
                />
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 bg-navy px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors"
                  >
                    <span>Contact &amp; Location Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t lg:border-t-0 lg:border-l border-navy/12 pt-8 lg:pt-0 lg:pl-10">
                <div className="sm:col-span-2 flex items-start gap-3.5">
                  <Building2 className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      Office Address
                    </p>
                    <p className="mt-1 text-base text-navy font-medium">
                      {firm.name}
                    </p>
                    <p className="text-sm text-charcoal/85 leading-relaxed">
                      {firm.officeAddress.line1} {firm.officeAddress.line2}{" "}
                      {firm.officeAddress.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      Telephone
                    </p>
                    <a
                      href={firm.contact.phoneHref}
                      className="mt-1 block text-sm font-medium text-navy hover:text-gold-accessible"
                    >
                      {firm.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-muted">
                      Email
                    </p>
                    <a
                      href={firm.contact.emailHref}
                      className="mt-1 block text-sm font-medium text-navy hover:text-gold-accessible break-all"
                    >
                      {firm.contact.email}
                    </a>
                  </div>
                </div>

                <div className="sm:col-span-2 flex items-start gap-3.5 border-t border-navy/10 pt-5">
                  <MapPin className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                  <p className="text-xs leading-relaxed text-muted">
                    Office in {firm.headquarters}. Informational communication
                    only; does not constitute solicitation or create an
                    advocate-client relationship.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
