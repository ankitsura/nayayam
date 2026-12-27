import Link from "next/link";
import { getSiteContent } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Nayayam",
  description:
    "Privacy Policy governing informational browsing and correspondence on the official website of Nayayam.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage() {
  const { firm, legalPages } = await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow="Data Stewardship"
        title="Privacy Policy"
        description={`Information handling practices for ${firm.website}.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="border border-navy/15 bg-white p-8 sm:p-12 space-y-8 text-base leading-[1.85] text-charcoal/90">
            {legalPages.privacySections.map((sec, idx) => (
              <section
                key={idx}
                className={
                  idx > 0 ? "space-y-3 border-t border-navy/10 pt-7" : "space-y-3"
                }
              >
                <h2 className="font-serif text-2xl text-navy">{sec.title}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </section>
            ))}

            <div className="border-t border-navy/10 pt-6 flex flex-wrap gap-6 text-xs uppercase tracking-[0.16em] text-navy">
              <Link href="/disclaimer" className="hover:text-gold-accessible">
                Read Legal Disclaimer →
              </Link>
              <Link href="/" className="hover:text-gold-accessible">
                Return Home →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
