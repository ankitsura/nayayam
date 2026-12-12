import { MapPin, Phone, Mail, Globe, UserCheck, ExternalLink } from "lucide-react";
import { FIRM } from "@/data/firm";
import { FOUNDER } from "@/data/founder";
import { buildPageMetadata } from "@/lib/seo";
import { PageBanner } from "@/components/shared/PageBanner";
import { ContactInquiryForm } from "@/components/contact/ContactInquiryForm";

export const metadata = buildPageMetadata({
  title: "Contact | Nayayam — Chandigarh Chambers",
  description:
    "Contact Nayayam at 545, Sukhna Enclave, Chandigarh – 160103, India. Telephone: +91 8396990225. Email: advocatesakshamkaushik@gmail.com.",
  path: "/contact",
});

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    "545, Sukhna Enclave, Chandigarh 160103, India"
  );

  return (
    <>
      <PageBanner
        eyebrow="Chambers & Correspondence"
        title="Contact Nayayam"
        description="Sole office located in Chandigarh, India. Informational contact details for correspondence and chamber appointments."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-ivory py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Official Particulars */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border border-navy/15 bg-white p-7 sm:p-9 space-y-6">
                <div className="border-b border-navy/10 pb-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold-accessible">
                    Official Particulars
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl text-navy">
                    {FIRM.name}
                  </h2>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-muted">
                    {FIRM.tagline}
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
                        {FIRM.officeAddress.line1}
                        <br />
                        {FIRM.officeAddress.line2}
                        <br />
                        {FIRM.officeAddress.country}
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
                        href={FIRM.contact.phoneHref}
                        className="mt-1 block font-medium text-navy hover:text-gold-accessible"
                      >
                        {FIRM.contact.phoneDisplay}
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
                        href={FIRM.contact.emailHref}
                        className="mt-1 block font-medium text-navy hover:text-gold-accessible break-all"
                      >
                        {FIRM.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <UserCheck className="h-5 w-5 text-gold-accessible shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                        Founder &amp; Enrolment
                      </p>
                      <p className="mt-1 text-navy font-medium">
                        {FOUNDER.name}, {FOUNDER.designation}
                      </p>
                      <p className="font-mono text-xs text-muted">
                        Enrolment No. {FOUNDER.enrolmentNumber}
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
                        href={FIRM.website}
                        className="mt-1 block text-navy hover:text-gold-accessible"
                      >
                        {FIRM.website}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-navy/15 bg-ivory-deep/70 p-6 text-xs leading-relaxed text-muted">
                <strong className="text-navy font-medium">Single Office:</strong>{" "}
                Nayayam operates exclusively from its Chandigarh chambers listed
                above. No branch offices are maintained in other cities.
              </div>
            </div>

            {/* Right Column: Privacy-Conscious Inquiry Form */}
            <div className="lg:col-span-7">
              <ContactInquiryForm />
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
                  {FIRM.officeAddress.full}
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
                title="Location map for Nayayam — 545, Sukhna Enclave, Chandigarh 160103"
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
