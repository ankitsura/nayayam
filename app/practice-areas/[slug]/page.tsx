import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Landmark } from "lucide-react";
import {
  PRACTICE_AREAS,
  getPracticeAreaBySlug,
} from "@/data/practice-areas";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";

export function generateStaticParams() {
  return PRACTICE_AREAS.map((area) => ({
    slug: area.slug,
  }));
}

async function getCachedPracticeArea(slug: string) {
  "use cache";
  return getPracticeAreaBySlug(slug) ?? null;
}

export async function generateMetadata(
  props: PageProps<"/practice-areas/[slug]">
) {
  "use cache";
  const { slug } = await props.params;
  const area = await getCachedPracticeArea(slug);
  if (!area) {
    return buildPageMetadata({
      title: "Practice Area Not Found | Nayayam",
      description: "The requested practice area page could not be located.",
      path: `/practice-areas/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: `${area.title} | Nayayam`,
    description: `${area.summary} Legal practice in Chandigarh before the Punjab and Haryana High Court and Supreme Court of India.`,
    path: `/practice-areas/${area.slug}`,
  });
}

function PracticeAreaSkeleton() {
  return (
    <>
      <section className="bg-navy text-ivory border-b border-gold/30 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-5 animate-pulse">
          <div className="h-3 w-48 bg-ivory/15" />
          <div className="h-3 w-36 bg-gold/30" />
          <div className="h-12 w-3/4 max-w-2xl bg-ivory/15" />
          <div className="h-5 w-2/3 max-w-xl bg-ivory/10" />
        </div>
      </section>

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 animate-pulse">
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
  const area = await getCachedPracticeArea(slug);

  if (!area) {
    notFound();
  }

  const relatedAreas = area.relatedSlugs
    .map((relSlug) => getPracticeAreaBySlug(relSlug))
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

      <section className="bg-ivory py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Main Editorial Content */}
            <div className="lg:col-span-8 space-y-12">
              <div className="space-y-5">
                <h2 className="font-serif text-3xl text-navy">Overview</h2>
                <div className="space-y-4 text-base sm:text-[1.0625rem] leading-[1.85] text-charcoal/90">
                  {area.overview.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Scope of Matters */}
              <div className="border-t border-navy/12 pt-10">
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

              {/* Analytical & Procedural Approach */}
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

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Forums */}
              <div className="border border-navy/15 bg-white p-7">
                <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-4">
                  <Landmark className="h-4 w-4" />
                  <span>Relevant Forums</span>
                </div>
                <ul className="space-y-3 text-sm text-charcoal/85">
                  {area.forums.map((forum) => (
                    <li key={forum} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold-accessible" />
                      <span>{forum}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Practice Areas */}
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

              {/* Chambers Correspondence Card */}
              <div className="bg-navy text-ivory p-7 border border-gold/30 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                  Chambers Correspondence
                </p>
                <h3 className="font-serif text-2xl text-ivory">
                  Contact Nayayam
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

      {/* Static shared App Shell footer strip */}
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
