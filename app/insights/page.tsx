import { INSIGHTS } from "@/data/insights";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { InsightsRepository } from "@/components/insights/InsightsRepository";

export const metadata = buildPageMetadata({
  title: "Nayayam Legal Insights | Legal Research & Analysis",
  description:
    "Nayayam Legal Insights — Legal Developments. Judicial Reasoning. Legislative Analysis. Repository for Supreme Court and High Court judgment analysis and statutory commentary.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageBanner
        eyebrow="Research Repository"
        title="Nayayam Legal Insights"
        description="Legal Developments. Judicial Reasoning. Legislative Analysis."
        breadcrumbs={[{ label: "Insights" }]}
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <InsightsRepository articles={INSIGHTS} />
        </div>
      </section>
    </>
  );
}
