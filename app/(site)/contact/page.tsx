import { MapPin, Phone, Mail, Globe, UserCheck, ExternalLink } from "lucide-react";
import { getSiteContent } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { ContactInquiryForm } from "@/components/contact/ContactInquiryForm";

export async function generateMetadata() {
  const { firm } = await getSiteContent();
  const brandLabel = firm.brandCase || firm.name;
  const parts = [
    firm.officeAddress.full ? `Contact ${brandLabel} at ${firm.officeAddress.full}.` : "",
    firm.contact.phoneDisplay ? `Telephone: ${firm.contact.phoneDisplay}.` : "",
    firm.contact.email ? `Email: ${firm.contact.email}.` : "",
  ].filter(Boolean);

  return buildPageMetadata({
    title: [
      "Contact",
      firm.headquarters ? `${brandLabel} — ${firm.headquarters}` : brandLabel,
    ]
      .filter(Boolean)
      .join(" | "),
    description: parts.join(" "),
    path: "/contact",
    firm,
  });
}

export default async function ContactPage() {
  const { firm, founder } = await getSiteContent();
  const mapQuery = encodeURIComponent(firm.officeAddress.full);

  return (
    <>
      <PageBanner
        eyebrow="Chambers & Correspondence"
        title={`Contact ${firm.brandCase}`}
        description={`Office located in ${firm.headquarters}. Informational contact details for correspondence and chamber appointments.`}
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-ivory py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Official Particulars */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-navy/15 bg-white p-7 sm:p-9 space-y-6">
                <div className="border-b border-navy/10 pb-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold-accessible">
                    Official Particulars
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl text-navy">
                    {firm.name}
                  </h2>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted">
                    {firm.tagline}
                  </p>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Office Address
                      </p>
                      <address className="not-italic mt-1 text-charcoal/90 leading-relaxed">
                        {firm.officeAddress.line1}
                        <br />
                        {firm.officeAddress.line2}
                        <br />
                        {firm.officeAddress.country}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Telephone
                      </p>
                      <a
                        href={firm.contact.phoneHref}
                        className="mt-1 block font-medium text-navy hover:text-gold-accessible"
                      >
                        {firm.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Official Email
                      </p>
                      <a
                        href={firm.contact.emailHref}
                        className="mt-1 block font-medium text-navy hover:text-gold-accessible break-all"
                      >
                        {firm.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <UserCheck className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Founder
                      </p>
                      <p className="mt-1 text-navy font-medium">
                        {founder.name}, {founder.designation}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Globe className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Official Website
                      </p>
                      <a
                        href={firm.website}
                        className="mt-1 block text-navy hover:text-gold-accessible"
                      >
                        {firm.website}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-navy/15 bg-ivory-deep/70 p-6 text-xs leading-relaxed text-muted">
                <strong className="text-navy font-medium">Office:</strong>{" "}
                {firm.brandCase} operates from its {firm.headquarters} chambers
                listed above.
              </div>
            </div>

            {/* Right Column: Privacy-Conscious Inquiry Form */}
            <div className="lg:col-span-7">
              <ContactInquiryForm
                contactEmail={firm.contact.email}
                phoneDisplay={firm.contact.phoneDisplay}
                phoneHref={firm.contact.phoneHref}
                website={firm.website}
              />
            </div>
          </div>

          {/* Location Map Section */}
          <div className="border border-navy/15 bg-white p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold-accessible">
                  Location Map
                </p>
                <h2 className="mt-1 font-serif text-2xl text-navy">
                  {firm.officeAddress.full}
                </h2>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-navy/25 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-navy hover:border-navy transition-colors self-start"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden border border-navy/15 bg-ivory-deep">
              <iframe
                title={`Location map for ${firm.name} — ${firm.officeAddress.full}`}
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
