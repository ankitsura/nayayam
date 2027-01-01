import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import {
  getAllPracticeAreas,
  getCmsPracticeAreaBySlug,
  getSiteContent,
} from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";

export async function generateStaticParams() {
  const areas = await getAllPracticeAreas();
  if (areas.length === 0) {
    return [{ slug: "__placeholder__" }];
  }
  return areas.map((area) => ({
    slug: area.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/practice-areas/[slug]">
) {
  "use cache";
  const { slug } = await props.params;
  const [area, site] = await Promise.all([
    getCmsPracticeAreaBySlug(slug),
    getSiteContent(),
  ]);
  const { firm } = site;
  const brandLabel = firm.brandCase || firm.name;
  if (!area) {
    return buildPageMetadata({
      title: `Practice Area Not Found | ${brandLabel}`,
      description: "The requested practice area page could not be located.",
      path: `/practice-areas/${slug}`,
      noIndex: true,
      firm,
    });
  }

  return buildPageMetadata({
    title: `${area.title} | ${brandLabel}`,
    description: firm.headquarters
      ? `${area.summary} Legal practice in ${firm.headquarters}.`
      : area.summary,
    path: `/practice-areas/${area.slug}`,
    firm,
  });
}

function PracticeAreaSkeleton() {
  return (
    <>
      <section className="bg-navy text-ivory border-b border-gold/30 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-4 animate-pulse">
          <div className="h-3 w-48 bg-ivory/15" />
          <div className="h-3 w-36 bg-gold/30" />
          <div className="h-12 w-3/4 max-w-2xl bg-ivory/15" />
          <div className="h-5 w-2/3 max-w-xl bg-ivory/10" />
        </div>
      </section>

      <section className="bg-ivory py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12 animate-pulse">
            <div className="lg:col-span-8 space-y-8">
              <div className="h-8 w-44 bg-navy/10" />
              <div className="space-y-3">
                <div className="h-4 w-full bg-navy/10" />
                <div className="h-4 w-11/12 bg-navy/10" />
                <div className="h-4 w-4/5 bg-navy/10" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-6">
                <div className="h-16 bg-white border border-navy/10" />
                <div className="h-16 bg-white border border-navy/10" />
                <div className="h-16 bg-white border border-navy/10" />
                <div className="h-16 bg-white border border-navy/10" />
              </div>
            </div>
            <div className="lg:col-span-4 space-y-6">
              <div className="h-48 bg-white border border-navy/10" />
              <div className="h-48 bg-white border border-navy/10" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

async function PracticeAreaContent({
  params,
}: Pick<PageProps<"/practice-areas/[slug]">, "params">) {
  const { slug } = await params;
  if (slug === "__placeholder__") {
    notFound();
  }
  const [area, allAreas, site] = await Promise.all([
    getCmsPracticeAreaBySlug(slug),
    getAllPracticeAreas(),
    getSiteContent(),
  ]);

  if (!area) {
    notFound();
  }

  const { firm } = site;
  const brandLabel = firm.brandCase || firm.name;

  const bySlug = new Map(allAreas.map((a) => [a.slug, a]));
  const relatedAreas = area.relatedSlugs
    .map((relSlug) => bySlug.get(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <PageBanner
        eyebrow={`Area of Practice • ${area.index}`}
        title={area.title}
        description={area.tagline}
        breadcrumbs={[
          { label: "Practice Areas", href: "/practice-areas" },
          { label: area.shortTitle },
        ]}
      />

      <section className="bg-ivory py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl text-navy">Overview</h2>
                <div className="space-y-4 text-base sm:text-[1.0625rem] leading-[1.85] text-charcoal/90">
                  {area.overview.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="border-t border-navy/12 pt-7">
                <h2 className="font-serif text-3xl text-navy mb-6">
                  Scope of Matters Undertaken
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {area.scopeItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 border border-navy/12 bg-white p-4"
                    >
                      <CheckCircle2 className="h-4 w-4 text-gold-accessible shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed text-charcoal/90">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-navy/12 pt-10">
                <h2 className="font-serif text-3xl text-navy mb-6">
                  Analytical &amp; Procedural Approach
                </h2>
                <div className="space-y-4">
                  {area.proceduralApproach.map((step, idx) => (
                    <div
                      key={step}
                      className="flex items-start gap-4 border border-navy/12 bg-white p-5"
                    >
                      <span className="font-mono text-xs text-gold-accessible pt-0.5">
                        0{idx + 1}
                      </span>
                      <p className="text-sm sm:text-base leading-relaxed text-charcoal/90">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/practice-areas"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:text-gold-accessible transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Return to All Practice Areas</span>
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              {relatedAreas.length > 0 && (
                <div className="border border-navy/15 bg-white p-7">
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-4">
                    Related Practice Areas
                  </p>
                  <div className="space-y-3">
                    {relatedAreas.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/practice-areas/${rel.slug}`}
                        className="group flex items-center justify-between border-b border-navy/10 pb-3 last:border-b-0 last:pb-0 text-sm text-navy hover:text-gold-accessible transition-colors"
                      >
                        <span>{rel.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-navy/40 group-hover:text-gold-accessible" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-navy text-ivory p-7 border border-gold/30 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                  Chambers Correspondence
                </p>
                <h3 className="font-serif text-2xl text-ivory">
                  Contact {brandLabel}
                </h3>
                <p className="text-xs leading-relaxed text-ivory/75">
                  For factual inquiries or chamber appointments relating to this
                  area of law, reach out via our official contact page.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-gold px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-gold hover:bg-gold hover:text-navy transition-colors"
                >
                  <span>Contact Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export default function PracticeAreaDetailPage(
  props: PageProps<"/practice-areas/[slug]">
) {
  return (
    <div className="bg-ivory">
      <Suspense fallback={<PracticeAreaSkeleton />}>
        <PracticeAreaContent params={props.params} />
      </Suspense>

      <div className="border-t border-navy/10 bg-ivory-deep/60 py-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-muted">
          <span>
            Practice areas are described solely for informational clarity under
            Bar Council of India Rules.
          </span>
          <Link
            href="/practice-areas"
            className="uppercase tracking-[0.16em] text-navy hover:text-gold-accessible shrink-0"
          >
            All Practice Areas →
          </Link>
        </div>
      </div>
    </div>
  );
}
