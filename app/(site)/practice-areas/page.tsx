import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllPracticeAreas, getSiteContent } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { Reveal } from "@/components/shared/Reveal";

export async function generateMetadata() {
  const [site, practiceAreas] = await Promise.all([
    getSiteContent(),
    getAllPracticeAreas(),
  ]);
  const { firm } = site;
  const brandLabel = firm.brandCase || firm.name;
  const listSummary = practiceAreas.map((area) => area.title).join(", ");

  return buildPageMetadata({
    title: `Areas of Practice | ${brandLabel}`,
    description: listSummary
      ? `Overview of ${brandLabel}'s areas of legal practice across ${listSummary}.`
      : `Overview of ${brandLabel}'s areas of legal practice.`,
    path: "/practice-areas",
    firm,
  });
}

export default async function PracticeAreasPage() {
  const [site, practiceAreas] = await Promise.all([
    getSiteContent(),
    getAllPracticeAreas(),
  ]);
  const { firm } = site;
  const brandLabel = firm.brandCase || firm.name;

  return (
    <>
      <PageBanner
        eyebrow="Areas of Practice"
        title="Litigation, Corporate Advisory & Statutory Law"
        description={`${brandLabel} undertakes litigation, corporate compliance, legal drafting, research and advisory matters across the following areas of Indian law.`}
        breadcrumbs={[{ label: "Practice Areas" }]}
      />

      <section className="bg-ivory py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {practiceAreas.length === 0 ? (
            <div className="border border-navy/15 bg-white p-8 text-center space-y-2">
              <p className="font-serif text-2xl text-navy">
                Areas of Practice Directory Updating
              </p>
              <p className="text-sm text-muted max-w-xl mx-auto">
                Practice area profiles are managed via Chambers CMS and will
                appear here once configured.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {practiceAreas.map((area, idx) => (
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
          )}

          <div className="mt-10 border border-navy/15 bg-ivory-deep/70 p-6 sm:p-8 text-xs sm:text-sm leading-relaxed text-muted">
            <strong className="font-medium text-navy">
              Informational Note:
            </strong>{" "}
            Listing of practice domains reflects the areas of law in which{" "}
            {brandLabel} undertakes litigation, research and advisory work subject
            to engagement terms. It does not constitute an advertisement,
            guarantee of outcome or claim of universal specialisation.
          </div>
        </div>
      </section>
    </>
  );
}
