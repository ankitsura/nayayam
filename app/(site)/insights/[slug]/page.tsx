import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertCircle, BookOpen } from "lucide-react";
import {
  getAllInsights,
  getCmsInsightBySlug,
  getCmsPracticeAreaBySlug,
  getSiteContent,
} from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { formatDisplayDate } from "@/lib/utils";
import { PageBanner } from "@/components/shared/PageBanner";

export async function generateStaticParams() {
  const articles = await getAllInsights();
  if (articles.length === 0) {
    return [{ slug: "__placeholder__" }];
  }
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata(props: PageProps<"/insights/[slug]">) {
  "use cache";
  const { slug } = await props.params;
  const [article, site] = await Promise.all([
    getCmsInsightBySlug(slug),
    getSiteContent(),
  ]);
  const { firm } = site;
  const brandLabel = firm.brandCase || firm.name;
  if (!article) {
    return buildPageMetadata({
      title: `Article Not Found | ${brandLabel} Legal Insights`,
      description: "The requested legal insight could not be located.",
      path: `/insights/${slug}`,
      noIndex: true,
      firm,
    });
  }

  return buildPageMetadata({
    title: `${article.title} | ${brandLabel} Legal Insights`,
    description: article.subtitle,
    path: `/insights/${article.slug}`,
    firm,
  });
}

function InsightDetailSkeleton() {
  return (
    <>
      <section className="bg-navy text-ivory border-b border-gold/30 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-4 animate-pulse">
          <div className="h-3 w-48 bg-ivory/15" />
          <div className="h-3 w-36 bg-gold/30" />
          <div className="h-12 w-4/5 max-w-3xl bg-ivory/15" />
          <div className="h-5 w-2/3 max-w-xl bg-ivory/10" />
        </div>
      </section>

      <div className="bg-ivory py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-8 animate-pulse">
          <div className="h-36 bg-white border border-navy/10" />
          <div className="grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 h-96 bg-white border border-navy/10" />
            <div className="lg:col-span-4 h-64 bg-white border border-navy/10" />
          </div>
        </div>
      </div>
    </>
  );
}

async function InsightDetailContent({
  params,
}: Pick<PageProps<"/insights/[slug]">, "params">) {
  const { slug } = await params;
  if (slug === "__placeholder__") {
    notFound();
  }
  const [article, allArticles, site] = await Promise.all([
    getCmsInsightBySlug(slug),
    getAllInsights(),
    getSiteContent(),
  ]);

  if (!article) {
    notFound();
  }

  const brandLabel = site.firm.brandCase || site.firm.name;

  const practiceArea = await getCmsPracticeAreaBySlug(article.practiceAreaSlug);
  const bySlug = new Map(allArticles.map((a) => [a.slug, a]));
  const relatedArticles = article.relatedSlugs
    .map((rel) => bySlug.get(rel))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const tocSections = [
    { id: "facts", label: "Facts" },
    { id: "issues", label: "Issues" },
    ...(article.arguments && article.arguments.length > 0
      ? [{ id: "arguments", label: "Arguments" }]
      : []),
    { id: "reasoning", label: "Judicial Reasoning" },
    { id: "decision", label: "Decision" },
    { id: "significance", label: "Legal Significance" },
    { id: "related-judgments", label: "Related Judgments" },
    { id: "references", label: "References & Sources" },
  ];

  return (
    <>
      <PageBanner
        eyebrow={article.category}
        title={article.title}
        description={article.subtitle}
        breadcrumbs={[
          { label: "Insights", href: "/insights" },
          { label: article.category },
        ]}
      />

      <article className="bg-ivory py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {article.isSampleTemplate && (
            <div className="mb-7 flex items-start gap-3.5 border border-amber-800/35 bg-amber-50 p-5 text-sm text-amber-950">
              <AlertCircle className="h-5 w-5 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                  {article.sampleLabel}
                </p>
                <p className="mt-1 leading-relaxed text-amber-900">
                  This page illustrates the structured analytical template used
                  by {brandLabel} Legal Insights. Citations, case names and legal
                  propositions shown here are explicit placeholders and do not
                  represent published legal research.
                </p>
              </div>
            </div>
          )}

          {/* Case & Publication Metadata Grid */}
          <div className="mb-8 border border-navy/15 bg-white p-5 sm:p-7">
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                  Author
                </dt>
                <dd className="mt-1 font-medium text-navy">
                  {article.author}{" "}
                  <span className="block text-xs font-normal text-muted">
                    {article.authorDesignation}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                  Publication Date
                </dt>
                <dd className="mt-1 text-navy">
                  {formatDisplayDate(article.publicationDate)} •{" "}
                  {article.readingTime}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                  Practice-Area Category
                </dt>
                <dd className="mt-1">
                  {practiceArea ? (
                    <Link
                      href={`/practice-areas/${practiceArea.slug}`}
                      className="text-navy underline underline-offset-4 hover:text-gold-accessible"
                    >
                      {practiceArea.title}
                    </Link>
                  ) : (
                    article.category
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                  Case Name
                </dt>
                <dd className="mt-1 text-charcoal/90">{article.caseName}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                  Citation &amp; Court
                </dt>
                <dd className="mt-1 text-charcoal/90">
                  {article.citation}
                  <span className="block text-xs text-muted">
                    {article.court}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">
                  Relevant Statute
                </dt>
                <dd className="mt-1 text-charcoal/90">
                  {article.relevantStatute}
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Table of Contents Sidebar */}
            <aside className="lg:col-span-4 lg:order-2">
              <div className="lg:sticky lg:top-28 space-y-6">
                <div className="border border-navy/15 bg-white p-6">
                  <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-4">
                    <BookOpen className="h-4 w-4" />
                    <span>Table of Contents</span>
                  </div>
                  <nav aria-label="Article Sections" className="space-y-2.5">
                    {tocSections.map((sec, idx) => (
                      <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        className="flex items-center gap-3 text-sm text-navy/80 hover:text-gold-accessible transition-colors"
                      >
                        <span className="font-mono text-[10px] text-gold-accessible">
                          0{idx + 1}
                        </span>
                        <span>{sec.label}</span>
                      </a>
                    ))}
                  </nav>
                </div>

                {relatedArticles.length > 0 && (
                  <div className="border border-navy/15 bg-white p-6">
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-accessible mb-4">
                      Related Notes
                    </p>
                    <div className="space-y-4">
                      {relatedArticles.map((rel) => (
                        <Link
                          key={rel.slug}
                          href={`/insights/${rel.slug}`}
                          className="block border-b border-navy/10 pb-3 last:border-b-0 last:pb-0 group"
                        >
                          <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                            {rel.category}
                          </p>
                          <p className="mt-1 font-serif text-lg text-navy group-hover:text-gold-accessible transition-colors leading-snug">
                            {rel.title}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>

            {/* Main Readable Article Body */}
            <div className="lg:col-span-8 lg:order-1 max-w-[72ch] space-y-10 bg-white border border-navy/15 p-7 sm:p-10 lg:p-12">
              <section id="facts" className="scroll-mt-28 space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-navy border-b border-navy/10 pb-2">
                  Facts
                </h2>
                <div className="space-y-3 text-base leading-[1.85] text-charcoal/90">
                  {article.facts.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>

              <section id="issues" className="scroll-mt-28 space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-navy border-b border-navy/10 pb-2">
                  Issues
                </h2>
                <ul className="space-y-2.5 text-base leading-[1.8] text-charcoal/90 list-disc pl-5">
                  {article.issues.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              {article.arguments && article.arguments.length > 0 && (
                <section id="arguments" className="scroll-mt-28 space-y-3">
                  <h2 className="font-serif text-2xl sm:text-3xl text-navy border-b border-navy/10 pb-2">
                    Arguments
                  </h2>
                  <div className="space-y-3 text-base leading-[1.85] text-charcoal/90">
                    {article.arguments.map((arg, i) => (
                      <p key={i}>{arg}</p>
                    ))}
                  </div>
                </section>
              )}

              <section id="reasoning" className="scroll-mt-28 space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-navy border-b border-navy/10 pb-2">
                  Judicial Reasoning
                </h2>
                <div className="space-y-3 text-base leading-[1.85] text-charcoal/90">
                  {article.judicialReasoning.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>

              <section id="decision" className="scroll-mt-28 space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-navy border-b border-navy/10 pb-2">
                  Decision
                </h2>
                <p className="text-base leading-[1.85] text-charcoal/90 border-l-2 border-gold pl-4 bg-ivory/50 py-3 pr-4">
                  {article.decision}
                </p>
              </section>

              <section id="significance" className="scroll-mt-28 space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-navy border-b border-navy/10 pb-2">
                  Legal Significance
                </h2>
                <ul className="space-y-2.5 text-base leading-[1.8] text-charcoal/90 list-disc pl-5">
                  {article.legalSignificance.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              <section id="related-judgments" className="scroll-mt-28 space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-navy border-b border-navy/10 pb-2">
                  Related Judgments
                </h2>
                <ul className="space-y-2 text-sm sm:text-base leading-[1.8] text-muted list-disc pl-5">
                  {article.relatedJudgments.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              <section id="references" className="scroll-mt-28 space-y-3">
                <h2 className="font-serif text-2xl sm:text-3xl text-navy border-b border-navy/10 pb-2">
                  References and Sources
                </h2>
                <ul className="space-y-2 text-sm sm:text-base leading-[1.8] text-muted list-disc pl-5">
                  {article.referencesAndSources.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              <div className="border-t border-navy/15 pt-6">
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-navy hover:text-gold-accessible"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to {brandLabel} Legal Insights</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

export default function InsightDetailPage(props: PageProps<"/insights/[slug]">) {
  return (
    <div className="bg-ivory">
      <Suspense fallback={<InsightDetailSkeleton />}>
        <InsightDetailContent params={props.params} />
      </Suspense>

      <div className="border-t border-navy/10 bg-ivory-deep/60 py-8">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-muted">
          <span>
            Nayayam Legal Insights — Legal Developments. Judicial Reasoning.
            Legislative Analysis.
          </span>
          <Link
            href="/insights"
            className="uppercase tracking-[0.16em] text-navy hover:text-gold-accessible shrink-0"
          >
            All Insights →
          </Link>
        </div>
      </div>
    </div>
  );
}
