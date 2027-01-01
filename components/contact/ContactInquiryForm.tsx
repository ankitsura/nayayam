"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, ShieldAlert, Loader2 } from "lucide-react";
import { isValidEmail, isValidPhone } from "@/lib/validation";

interface ContactInquiryFormProps {
  contactEmail?: string;
  phoneDisplay?: string;
  phoneHref?: string;
  website?: string;
}

interface SubmissionReceipt {
  referenceCode: string;
  submittedEmail: string;
  confirmationEmailSent: boolean;
}

export function ContactInquiryForm({
  contactEmail = "",
  phoneDisplay = "",
  phoneHref = "",
  website = "",
}: ContactInquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Informational Inquiry");
  const [message, setMessage] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || trimmedName.length < 2 || trimmedName.length > 120) {
      setError("Please provide a valid full name (2 to 120 characters).");
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setError("Please provide a valid email address.");
      return;
    }

    if (trimmedPhone && !isValidPhone(trimmedPhone)) {
      setError(
        "Please provide a valid telephone number (6 to 16 digits) or leave it blank."
      );
      return;
    }

    if (trimmedMessage.length < 5 || trimmedMessage.length > 5000) {
      setError(
        "Please provide a brief inquiry summary between 5 and 5000 characters."
      );
      return;
    }

    if (!acknowledged) {
      setError(
        "Please acknowledge the informational and non-confidentiality notice before proceeding."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          subject,
          message: trimmedMessage,
          acknowledged,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        enquiry?: { referenceCode: string };
        emailDelivery?: { confirmationEmailSent?: boolean };
      };

      if (!res.ok || !data.ok || !data.enquiry) {
        setError(
          data.error ||
            "Unable to submit your correspondence right now. Please try again or reach us directly via email."
        );
        return;
      }

      setReceipt({
        referenceCode: data.enquiry.referenceCode,
        submittedEmail: trimmedEmail,
        confirmationEmailSent: Boolean(data.emailDelivery?.confirmationEmailSent),
      });
      setName("");
      setEmail("");
      setPhone("");
      setSubject("General Informational Inquiry");
      setMessage("");
      setAcknowledged(false);
    } catch {
      setError(
        "Network error while submitting correspondence. You may reach chambers directly by email or telephone."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="border border-navy/15 bg-white p-8 space-y-5">
        <div className="flex items-center gap-3 text-navy">
          <CheckCircle2 className="h-6 w-6 text-gold-accessible shrink-0" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold-accessible">
              Reference: {receipt.referenceCode}
            </p>
            <h3 className="font-serif text-2xl">
              Correspondence Recorded Successfully
            </h3>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-charcoal/85">
          {receipt.confirmationEmailSent ? (
            <>
              Your informational inquiry has been logged in Chambers records and
              an acknowledgment email has been sent to{" "}
              <span className="font-medium text-navy">
                {receipt.submittedEmail}
              </span>
              .
            </>
          ) : (
            <>
              Your informational inquiry has been recorded in Chambers records
              under reference{" "}
              <span className="font-mono font-medium text-navy">
                {receipt.referenceCode}
              </span>
              .
            </>
          )}{" "}
          {(contactEmail || (phoneDisplay && phoneHref)) && (
            <>
              For urgent correspondence, you may also{" "}
              {contactEmail && (
                <>
                  write directly to{" "}
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-navy underline underline-offset-4"
                  >
                    {contactEmail}
                  </a>
                </>
              )}
              {contactEmail && phoneDisplay && phoneHref ? " or " : null}
              {phoneDisplay && phoneHref && (
                <>
                  call{" "}
                  <a
                    href={phoneHref}
                    className="text-navy underline underline-offset-4"
                  >
                    {phoneDisplay}
                  </a>
                </>
              )}
              .
            </>
          )}
        </p>

        <p className="text-xs leading-relaxed text-muted border-t border-navy/10 pt-4">
          {website ? `Submitted via ${website}. ` : ""}Please note that recording
          an inquiry is for informational correspondence only and does not
          establish an advocate-client relationship.
        </p>

        <div className="flex flex-wrap gap-4 pt-1">
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="inline-flex items-center bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-ivory hover:bg-navy-elevated transition-colors cursor-pointer"
          >
            Submit Another Inquiry
          </button>
          {contactEmail && (
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 border border-navy/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-navy hover:border-navy transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>Email Directly</span>
            </a>
          )}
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

      <div className="space-y-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 bg-navy px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors disabled:opacity-60 cursor-pointer"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>
            {submitting ? "Submitting Correspondence..." : "Submit Inquiry"}
          </span>
        </button>

        {error && (
          <div
            role="alert"
            className="border border-red-800/30 bg-red-50 px-4 py-3 text-xs text-red-900"
          >
            {error}
          </div>
        )}
      </div>
    </form>
  );
}
