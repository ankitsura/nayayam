import { getAllInsights, getSiteContent } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { InsightsRepository } from "@/components/insights/InsightsRepository";

export async function generateMetadata() {
  const { firm } = await getSiteContent();
  const brandLabel = firm.brandCase || firm.name;

  return buildPageMetadata({
    title: `${brandLabel} Legal Insights | Legal Research & Analysis`,
    description: `${brandLabel} Legal Insights — Legal Developments. Judicial Reasoning. Legislative Analysis. Repository for case-law analysis and statutory commentary.`,
    path: "/insights",
    firm,
  });
}

export default async function InsightsPage() {
  const [articles, site] = await Promise.all([
    getAllInsights(),
    getSiteContent(),
  ]);
  const brandLabel = site.firm.brandCase || site.firm.name;

  return (
    <>
      <PageBanner
        eyebrow="Research Repository"
        title={`${brandLabel} Legal Insights`}
        description="Legal Developments. Judicial Reasoning. Legislative Analysis."
        breadcrumbs={[{ label: "Insights" }]}
      />

      <section className="bg-ivory py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <InsightsRepository articles={articles} />
        </div>
      </section>
    </>
  );
}
