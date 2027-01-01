import { NextResponse } from "next/server";
import { getSiteContent } from "@/lib/cms";
import { parseJsonBody } from "@/lib/api-validation";
import {
  createEnquiryRecord,
  updateEnquiryEmailDelivery,
} from "@/lib/enquiries";
import { sendEnquiryEmails } from "@/lib/mail";
import {
  hasControlChars,
  isValidEmail,
  isValidPhone,
} from "@/lib/validation";

interface ContactRequestPayload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  acknowledged?: boolean;
}

export async function POST(request: Request) {
  const parsed = await parseJsonBody<ContactRequestPayload>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const phone = body.phone?.trim() || "";
    const subject = body.subject?.trim() || "General Informational Inquiry";
    const message = body.message?.trim() || "";
    const acknowledged = body.acknowledged === true;

    if (!name || name.length < 2 || name.length > 120 || hasControlChars(name)) {
      return NextResponse.json(
        { error: "Please provide a valid full name (2 to 120 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (phone && !isValidPhone(phone)) {
      return NextResponse.json(
        { error: "Please provide a valid telephone number (6 to 16 digits)." },
        { status: 400 }
      );
    }

    if (!subject || subject.length > 160 || hasControlChars(subject)) {
      return NextResponse.json(
        { error: "Please select or provide a valid inquiry subject." },
        { status: 400 }
      );
    }

    if (!message || message.length < 5 || message.length > 5000) {
      return NextResponse.json(
        {
          error:
            "Please provide a brief inquiry summary between 5 and 5000 characters.",
        },
        { status: 400 }
      );
    }

    if (!acknowledged) {
      return NextResponse.json(
        {
          error:
            "Please acknowledge the informational and non-confidentiality notice before submitting.",
        },
        { status: 400 }
      );
    }

    const [enquiry, site] = await Promise.all([
      createEnquiryRecord({
        name,
        email,
        phone,
        subject,
        message,
        acknowledged,
      }),
      getSiteContent(),
    ]);

    const delivery = await sendEnquiryEmails(enquiry, {
      firmName: site.firm.name,
      tagline: site.firm.tagline,
      contactEmail: site.firm.contact.email,
      phoneDisplay: site.firm.contact.phoneDisplay,
      officeAddress: site.firm.officeAddress.full,
      website: site.firm.website,
    });

    await updateEnquiryEmailDelivery(enquiry.id, delivery).catch(() => {
      // Non-fatal: inquiry is already safely persisted in MongoDB.
    });

    return NextResponse.json(
      {
        ok: true,
        enquiry: {
          id: enquiry.id,
          referenceCode: enquiry.referenceCode,
          createdAt: enquiry.createdAt,
        },
        emailDelivery: {
          adminEmailSent: delivery.adminEmailSent,
          confirmationEmailSent: delivery.confirmationEmailSent,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unable to record your inquiry right now.",
      },
      { status: 500 }
    );
  }
}
