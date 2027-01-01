import Link from "next/link";
import { getSiteContent } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";

export async function generateMetadata() {
  const { firm } = await getSiteContent();
  const brandLabel = firm.brandCase || firm.name;

  return buildPageMetadata({
    title: `Disclaimer | ${brandLabel}`,
    description: `Bar Council of India compliance disclaimer governing the informational website of ${brandLabel}.`,
    path: "/disclaimer",
    firm,
  });
}

export default async function DisclaimerPage() {
  const { firm, legalPages } = await getSiteContent();

  return (
    <>
      <PageBanner
        eyebrow="Regulatory & Ethical Disclosure"
        title="Disclaimer"
        description="Informational notice in accordance with the rules of the Bar Council of India."
        breadcrumbs={[{ label: "Disclaimer" }]}
      />

      <section className="bg-ivory py-10 lg:py-14">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="border border-navy/15 bg-white p-6 sm:p-9 space-y-6 text-base leading-[1.85] text-charcoal/90">
            <section className="space-y-4">
              <h2 className="font-serif text-2xl text-navy">
                1. Bar Council of India Disclaimer &amp; Intellectual Property
              </h2>
              {firm.disclaimerParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </section>

            {legalPages.disclaimerSections.map((sec, idx) => (
              <section key={idx} className="space-y-3 border-t border-navy/10 pt-7">
                <h2 className="font-serif text-2xl text-navy">{sec.title}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </section>
            ))}

            <div className="border-t border-navy/10 pt-6 flex flex-wrap gap-6 text-xs uppercase tracking-[0.16em] text-navy">
              <Link href="/privacy-policy" className="hover:text-gold-accessible">
                Read Privacy Policy →
              </Link>
              <Link href="/contact" className="hover:text-gold-accessible">
                Contact Information →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
