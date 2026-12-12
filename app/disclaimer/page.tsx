import Link from "next/link";
import { FIRM } from "@/data/firm";
import { FOUNDER } from "@/data/founder";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";

export const metadata = buildPageMetadata({
  title: "Legal Disclaimer | Nayayam",
  description:
    "Bar Council of India Rule 36 compliance notice and legal disclaimer governing the informational website of Nayayam.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <>
      <PageBanner
        eyebrow="Regulatory & Ethical Disclosure"
        title="Legal Disclaimer"
        description="Informational notice in accordance with the Advocates Act, 1961 and Bar Council of India Rules."
        breadcrumbs={[{ label: "Legal Disclaimer" }]}
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="border border-navy/15 bg-white p-8 sm:p-12 space-y-8 text-base leading-[1.85] text-charcoal/90">
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-navy">
                1. Non-Solicitation &amp; Bar Council of India Compliance
              </h2>
              <p>
                The rules of the Bar Council of India (including Rule 36 of
                Chapter II, Part VI of the Bar Council of India Rules) prohibit
                advocates from advertising or soliciting work directly or
                indirectly. This website ({FIRM.website}) is maintained solely
                for the purpose of disseminating factual information about{" "}
                {FIRM.name}, its founder Advocate {FOUNDER.name} (Enrolment No.{" "}
                {FOUNDER.enrolmentNumber}), its areas of legal practice, and
                academic/legal research publications.
              </p>
              <p>
                Nothing contained on this website is intended as an
                advertisement, personal communication, solicitation, invitation
                or inducement of any kind to solicit legal work or establish an
                advocate-client relationship.
              </p>
            </section>

            <section className="space-y-3 border-t border-navy/10 pt-7">
              <h2 className="font-serif text-2xl text-navy">
                2. No Legal Advice &amp; No Advocate-Client Relationship
              </h2>
              <p>
                The content on this website—including practice-area descriptions
                and articles published under{" "}
                <em>Nayayam Legal Insights</em>—is provided solely for general
                informational and educational purposes. It does not constitute
                legal advice, legal opinion or professional representation, and
                must not be relied upon as a substitute for specific legal
                counsel based on verified facts and applicable law.
              </p>
              <p>
                Accessing this website, reading its contents, or sending a
                correspondence inquiry via email or the informational contact
                page does not create an advocate-client relationship between the
                user and {FIRM.brandCase} or Advocate {FOUNDER.name}.
              </p>
            </section>

            <section className="space-y-3 border-t border-navy/10 pt-7">
              <h2 className="font-serif text-2xl text-navy">
                3. Office Location &amp; Jurisdictional Representation
              </h2>
              <p>
                {FIRM.brandCase} maintains its sole physical office at{" "}
                {FIRM.officeAddress.full}. References to the Supreme Court of
                India, the Punjab and Haryana High Court, the Delhi High Court,
                or other High Courts across India indicate judicial forums
                where matters may be undertaken directly or through appropriate
                professional arrangements, subject to applicable court rules
                and jurisdiction. Such references do not signify physical branch
                offices in other cities or states.
              </p>
            </section>

            <section className="space-y-3 border-t border-navy/10 pt-7">
              <h2 className="font-serif text-2xl text-navy">
                4. Demonstration Research Templates
              </h2>
              <p>
                Any entries within <em>Nayayam Legal Insights</em> explicitly
                marked as sample demonstration templates are structural
                placeholders only and do not represent verified case summaries
                or legal propositions.
              </p>
            </section>

            <section className="space-y-3 border-t border-navy/10 pt-7">
              <h2 className="font-serif text-2xl text-navy">
                5. Confidentiality Caution
              </h2>
              <p>
                Users are requested not to transmit confidential, privileged or
                time-sensitive case materials unsolicited through electronic
                communication channels prior to formal engagement.
              </p>
            </section>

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
