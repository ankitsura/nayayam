import Link from "next/link";
import { FIRM } from "@/data/firm";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | Nayayam",
  description:
    "Privacy Policy governing informational browsing and correspondence on the official website of Nayayam.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        eyebrow="Data Stewardship"
        title="Privacy Policy"
        description={`Information handling practices for ${FIRM.website}.`}
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="border border-navy/15 bg-white p-8 sm:p-12 space-y-8 text-base leading-[1.85] text-charcoal/90">
            <section className="space-y-3">
              <h2 className="font-serif text-2xl text-navy">
                1. Purpose &amp; Scope
              </h2>
              <p>
                {FIRM.brandCase} respects the privacy of visitors accessing{" "}
                {FIRM.website}. This Privacy Policy explains how limited
                information shared voluntarily by visitors is handled.
              </p>
            </section>

            <section className="space-y-3 border-t border-navy/10 pt-7">
              <h2 className="font-serif text-2xl text-navy">
                2. Information Voluntarily Provided
              </h2>
              <p>
                When you initiate correspondence by email (
                {FIRM.contact.email}), telephone ({FIRM.contact.phoneDisplay})
                or through the informational contact page, you may choose to
                provide your name, email address, telephone number and a brief
                non-confidential message. Such details are used solely to
                respond to your correspondence.
              </p>
              <p>
                Please avoid submitting sensitive personal data, identity
                documents or confidential legal briefs through unsecured web
                forms.
              </p>
            </section>

            <section className="space-y-3 border-t border-navy/10 pt-7">
              <h2 className="font-serif text-2xl text-navy">
                3. Session Storage &amp; Technical Logs
              </h2>
              <p>
                This website uses minimal browser session storage solely to
                remember whether you have acknowledged the Bar Council of India
                informational notice during your browsing session. Standard
                server access logs (such as IP address, browser user-agent and
                timestamp) may be processed automatically by hosting
                infrastructure for security and operational reliability.
              </p>
            </section>

            <section className="space-y-3 border-t border-navy/10 pt-7">
              <h2 className="font-serif text-2xl text-navy">
                4. Third-Party Map Embeds
              </h2>
              <p>
                The Contact page embeds a location map for {FIRM.officeAddress.full}
                . Interacting with the embedded map may be subject to the map
                provider&apos;s own privacy terms.
              </p>
            </section>

            <section className="space-y-3 border-t border-navy/10 pt-7">
              <h2 className="font-serif text-2xl text-navy">
                5. No Commercial Sale or Marketing Distribution
              </h2>
              <p>
                {FIRM.brandCase} does not sell, rent or trade visitor contact
                information to third parties, nor does it use website visitor
                information for commercial marketing.
              </p>
            </section>

            <section className="space-y-3 border-t border-navy/10 pt-7">
              <h2 className="font-serif text-2xl text-navy">
                6. Contact Regarding Privacy Inquiries
              </h2>
              <p>
                Questions concerning this Privacy Policy or requests to delete
                voluntarily submitted correspondence may be directed to{" "}
                <a
                  href={FIRM.contact.emailHref}
                  className="text-navy underline underline-offset-4"
                >
                  {FIRM.contact.email}
                </a>{" "}
                or in writing to {FIRM.officeAddress.full}.
              </p>
            </section>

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
