"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, ShieldAlert } from "lucide-react";
import { FIRM } from "@/data/firm";

interface ContactInquiryFormProps {
  contactEmail?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  website?: string;
}

export function ContactInquiryForm({
  contactEmail = FIRM.contact.email,
  phoneDisplay = FIRM.contact.phoneDisplay,
  phoneHref = FIRM.contact.phoneHref,
  website = FIRM.website,
}: ContactInquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Informational Inquiry");
  const [message, setMessage] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete your name, email address and brief message.");
      return;
    }

    if (!acknowledged) {
      setError(
        "Please acknowledge the informational and non-confidentiality notice before proceeding."
      );
      return;
    }

    const mailSubject = encodeURIComponent(
      `[Nayayam Website Correspondence] ${subject} — ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTelephone: ${phone.trim() || "Not provided"}\nSubject: ${subject}\n\nMessage:\n${message.trim()}\n\n---\nNote: Submitted via informational contact page at ${website}.`
    );

    const href = `mailto:${contactEmail}?subject=${mailSubject}&body=${mailBody}`;
    setPreparedMailto(href);
  };

  if (preparedMailto) {
    return (
      <div className="border border-navy/15 bg-white p-8 space-y-5">
        <div className="flex items-center gap-3 text-navy">
          <CheckCircle2 className="h-6 w-6 text-gold-accessible shrink-0" />
          <h3 className="font-serif text-2xl">
            Correspondence Prepared for Dispatch
          </h3>
        </div>
        <p className="text-sm leading-relaxed text-charcoal/85">
          Your informational inquiry has been formatted for direct email
          transmission to{" "}
          <span className="font-medium text-navy">{contactEmail}</span>. Click
          below to open your email application, or reach chambers directly by
          telephone at{" "}
          <a
            href={phoneHref}
            className="text-navy underline underline-offset-4"
          >
            {phoneDisplay}
          </a>
          .
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href={preparedMailto}
            className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors"
          >
            <Mail className="h-4 w-4" />
            <span>Open Email Client to Send</span>
          </a>
          <button
            type="button"
            onClick={() => setPreparedMailto(null)}
            className="inline-flex items-center border border-navy/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-navy hover:border-navy transition-colors cursor-pointer"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-navy/15 bg-white p-7 sm:p-10 space-y-6"
      noValidate
    >
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-accessible">
          Informational Correspondence
        </p>
        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl text-navy">
          Send a General Inquiry
        </h2>
      </div>

      <div className="flex items-start gap-3 border border-navy/15 bg-ivory/70 p-4 text-xs leading-relaxed text-charcoal/80">
        <ShieldAlert className="h-4 w-4 text-gold-accessible shrink-0 mt-0.5" />
        <p>
          Please do not transmit confidential case records, privileged facts or
          sensitive personal documents through this web form. Submitting an
          inquiry does not establish an advocate-client relationship.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="border border-red-800/30 bg-red-50 px-4 py-3 text-xs text-red-900"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-2"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-navy/20 bg-ivory/30 px-4 py-3 text-sm text-navy focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-2"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full border border-navy/20 bg-ivory/30 px-4 py-3 text-sm text-navy focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-2"
          >
            Telephone (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="w-full border border-navy/20 bg-ivory/30 px-4 py-3 text-sm text-navy focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-2"
          >
            Nature of Correspondence
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border border-navy/20 bg-ivory/30 px-4 py-3 text-sm text-navy focus:border-gold focus:outline-none"
          >
            <option value="General Informational Inquiry">
              General Informational Inquiry
            </option>
            <option value="Chamber Appointment Request">
              Chamber Appointment Request
            </option>
            <option value="Legal Research / Insights Correspondence">
              Legal Research / Insights Correspondence
            </option>
            <option value="Corporate & Legal Advisory Inquiry">
              Corporate &amp; Legal Advisory Inquiry
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-2"
        >
          Brief Summary (Non-Confidential) *
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Provide a brief, non-confidential summary of your inquiry or preferred time to speak..."
          className="w-full border border-navy/20 bg-ivory/30 px-4 py-3 text-sm text-navy focus:border-gold focus:outline-none"
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="contact-ack"
          type="checkbox"
          checked={acknowledged}
          onChange={(e) => setAcknowledged(e.target.checked)}
          className="mt-1 h-4 w-4 accent-navy cursor-pointer"
        />
        <label
          htmlFor="contact-ack"
          className="text-xs leading-relaxed text-muted cursor-pointer"
        >
          I acknowledge that this communication is purely informational, that no
          confidential documents are attached, and that I have reviewed the{" "}
          <Link
            href="/disclaimer"
            className="text-navy underline underline-offset-4"
          >
            Legal Disclaimer
          </Link>{" "}
          and{" "}
          <Link
            href="/privacy-policy"
            className="text-navy underline underline-offset-4"
          >
            Privacy Policy
          </Link>
          .
        </label>
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-navy px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors cursor-pointer"
      >
        <span>Prepare Correspondence</span>
      </button>
    </form>
  );
}
