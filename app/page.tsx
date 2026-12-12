import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Mail, Phone, Scale, BookOpen, Building2 } from "lucide-react";
import { FIRM } from "@/data/firm";
import { FOUNDER } from "@/data/founder";
import { PRACTICE_AREAS } from "@/data/practice-areas";
import { JURISDICTIONS } from "@/data/jurisdictions";
import { INSIGHTS } from "@/data/insights";
import { buildPageMetadata } from "@/lib/seo";
import { formatDisplayDate } from "@/lib/utils";
import { BrandLogo, FounderPortrait } from "@/components/shared/OfficialAssetFrame";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { IndiaScopeMap } from "@/components/shared/IndiaScopeMap";
import { Reveal } from "@/components/shared/Reveal";

export const metadata = buildPageMetadata({
  title: "Nayayam | Legal Practice in Chandigarh, India",
  description:
    "Nayayam is a Chandigarh-based legal practice founded by Advocate Saksham Kaushik, engaged in litigation, legal research and advisory work before the Supreme Court of India and Punjab and Haryana High Court.",
  path: "/",
});

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: FIRM.name,
    url: FIRM.website,
    description:
      "Chandigarh-based legal practice engaged in litigation, legal research and advisory work before the Supreme Court of India and the Punjab and Haryana High Court.",
    telephone: FIRM.contact.phoneDisplay,
    email: FIRM.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "545, Sukhna Enclave",
      addressLocality: "Chandigarh",
      postalCode: "160103",
      addressCountry: "IN",
    },
    founder: {
      "@type": "Person",
      name: FOUNDER.name,
      jobTitle: FOUNDER.roleTitle,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* SECTION 2: HERO */}
      <section className="relative overflow-hidden bg-navy text-ivory">
        <div className="absolute inset-0">
          <Image
            src="/images/architecture/hero-judicial-colonnade.jpg"
            alt="Classical sandstone judicial colonnade at twilight"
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

        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-10 lg:py-36">
          <div className="max-w-4xl">
            <div className="mb-8">
              <BrandLogo variant="hero" theme="dark" />
            </div>

            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.26em] text-gold">
                {FIRM.tagline}
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-medium tracking-[0.06em] text-ivory leading-[1.05]">
              {FIRM.name}
            </h1>

            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-[1.7] text-ivory/90 font-light">
              {FIRM.heroSupportingText}
            </p>

            <p className="mt-4 max-w-2xl border-l-2 border-gold/60 pl-4 text-sm sm:text-base leading-relaxed text-ivory/75">
              {FIRM.heroAdditionalLine}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/practice-areas"
                className="inline-flex items-center gap-2.5 border border-gold bg-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:bg-ivory hover:border-ivory transition-colors"
              >
                <span>Areas of Practice</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 border border-ivory/30 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:border-gold hover:text-gold transition-colors"
              >
                <span>About Nayayam</span>
              </Link>
            </div>
          </div>

          {/* Institutional Metadata Strip */}
          <div className="mt-16 grid grid-cols-1 gap-6 border-t border-gold/25 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                Headquarters
              </p>
              <p className="mt-1.5 text-sm text-ivory/85">
                545, Sukhna Enclave, Chandigarh – 160103
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                Primary Forums
              </p>
              <p className="mt-1.5 text-sm text-ivory/85">
                Supreme Court of India &amp; Punjab and Haryana High Court
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                Founder &amp; Enrolment
              </p>
              <p className="mt-1.5 text-sm text-ivory/85">
                Advocate {FOUNDER.name} • {FOUNDER.enrolmentNumber}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTRODUCTION TO NAYAYAM */}
      <section className="bg-ivory py-24 lg:py-32 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6 space-y-8">
              <SectionHeader
                eyebrow="Institutional Ethos"
                title={FIRM.introHeading}
                description={FIRM.introBody}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-navy/12">
                <div className="pt-4">
                  <Scale className="h-4 w-4 text-gold-accessible mb-2.5" />
                  <h3 className="font-serif text-xl text-navy">
                    Reasoned Advocacy
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Disciplined pleadings and oral submissions rooted in the
                    factual record and statutory framework.
                  </p>
                </div>
                <div className="pt-4">
                  <BookOpen className="h-4 w-4 text-gold-accessible mb-2.5" />
                  <h3 className="font-serif text-xl text-navy">
                    Analytical Research
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Detailed examination of Supreme Court and High Court
                    precedent, statutory text and legislative intent.
                  </p>
                </div>
              </div>

              <div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:text-gold-accessible transition-colors"
                >
                  <span>Read Our Philosophy &amp; Ethics</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-navy/15 bg-navy">
                <Image
                  src="/images/architecture/chandigarh-civic-geometry.jpg"
                  alt="Chandigarh monumental concrete and sandstone civic architecture"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted">
                Rooted in Chandigarh — Engaged across High Courts &amp; the
                Supreme Court of India
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: PRACTICE AREAS */}
      <section className="bg-ivory-deep/55 py-24 lg:py-32 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionHeader
              eyebrow="Areas of Practice"
              title="Litigation, Statutory Disputes & Legal Advisory"
              description="Subject to the nature of instructions and applicable jurisdiction, Nayayam undertakes matters across nine core practice domains."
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
            {PRACTICE_AREAS.map((area, idx) => (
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
          </div>
        </div>
      </section>

      {/* SECTION 5: JUDICIAL JURISDICTIONS */}
      <section className="bg-navy text-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionHeader
              tone="dark"
              eyebrow="Courts & Jurisdictions"
              title="Chandigarh Roots with National Judicial Scope"
              description="Focused representation before the Punjab and Haryana High Court and the Supreme Court of India, with collaborative reach across other High Courts subject to applicable professional arrangements."
            />
            <Link
              href="/jurisdictions"
              className="inline-flex items-center gap-2 self-start md:self-auto border border-gold/40 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-gold hover:bg-gold hover:text-navy transition-colors shrink-0"
            >
              <span>Explore Jurisdictions</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {JURISDICTIONS.map((item) => (
              <div
                key={item.id}
                className="border border-gold/25 bg-navy-elevated/70 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-gold">
                    <span>{item.index}</span>
                    <span>{item.tier}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-ivory leading-snug">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs text-ivory/60">{item.location}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <IndiaScopeMap />
        </div>
      </section>

      {/* SECTION 6: FOUNDER INTRODUCTION */}
      <section className="bg-ivory py-24 lg:py-32 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <FounderPortrait priority />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
              <SectionHeader
                eyebrow="Our Founder"
                title={FOUNDER.name}
              />

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-navy/12 py-3.5 text-xs uppercase tracking-[0.16em] text-navy">
                <span className="font-medium">{FOUNDER.roleTitle}</span>
                <span className="text-gold-accessible">•</span>
                <span className="font-mono text-muted">
                  Enrolment: {FOUNDER.enrolmentNumber}
                </span>
              </div>

              <div className="space-y-4 text-base leading-[1.8] text-charcoal/90">
                {FOUNDER.shortBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {FOUNDER.qualifications.map((qual) => (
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
                    <p className="text-xs text-muted">{qual.institution}</p>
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

      {/* SECTION 7: LEGAL RESEARCH AND INSIGHTS */}
      <section className="bg-ivory-deep/50 py-24 lg:py-32 border-b border-navy/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center mb-14">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Nayayam Legal Insights"
                title="Legal Developments. Judicial Reasoning. Legislative Analysis."
                description="A structured legal knowledge repository dedicated to case-law notes, statutory interpretation and analytical commentary. Entries currently displayed are clearly labelled demonstration templates pending verified publication."
              />
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden border border-navy/15">
                <Image
                  src="/images/architecture/legal-research-library.jpg"
                  alt="Legal research library with bound statutory reporters"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSIGHTS.slice(0, 4).map((article) => (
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
                    <span className="border border-amber-800/30 bg-amber-50 px-2 py-0.5 text-amber-900">
                      Sample Template
                    </span>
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
                    Inspect Format →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10">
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

      {/* SECTION 8: PROFESSIONAL CONTACT */}
      <section className="bg-ivory py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="border border-navy/15 bg-white p-8 sm:p-12 lg:p-16">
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
                      {FIRM.name}
                    </p>
                    <p className="text-sm text-charcoal/85 leading-relaxed">
                      {FIRM.officeAddress.line1} {FIRM.officeAddress.line2}{" "}
                      {FIRM.officeAddress.country}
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
                      href={FIRM.contact.phoneHref}
                      className="mt-1 block text-sm font-medium text-navy hover:text-gold-accessible"
                    >
                      {FIRM.contact.phoneDisplay}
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
                      href={FIRM.contact.emailHref}
                      className="mt-1 block text-sm font-medium text-navy hover:text-gold-accessible break-all"
                    >
                      {FIRM.contact.email}
                    </a>
                  </div>
                </div>

                <div className="sm:col-span-2 flex items-start gap-3.5 border-t border-navy/10 pt-5">
                  <MapPin className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                  <p className="text-xs leading-relaxed text-muted">
                    Enrolment No. {FOUNDER.enrolmentNumber} • Sole Office in
                    Chandigarh, India. Informational communication only; does not
                    constitute solicitation or create an advocate-client
                    relationship.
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
