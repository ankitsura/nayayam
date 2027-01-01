import "server-only";

import nodemailer from "nodemailer";
import type { CmsEnquiry } from "@/lib/cms-types";

export interface SmtpConfigStatus {
  configured: boolean;
  host: string | null;
  port: number;
  secure: boolean;
  hasUser: boolean;
  hasPass: boolean;
  fromEmail: string | null;
  notificationEmail: string | null;
}

interface SmtpResolvedConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  notificationEmail: string;
}

function parseSmtpPort(raw: string | undefined): number {
  const parsed = Number.parseInt(raw?.trim() || "587", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 587;
}

function parseSmtpSecure(raw: string | undefined, port: number): boolean {
  const normalized = raw?.trim().toLowerCase();
  if (normalized === "true" || normalized === "1") return true;
  if (normalized === "false" || normalized === "0") return false;
  return port === 465;
}

export function getSmtpConfigStatus(
  fallbackNotificationEmail?: string
): SmtpConfigStatus {
  const host = process.env.SMTP_HOST?.trim() || null;
  const port = parseSmtpPort(process.env.SMTP_PORT);
  const secure = parseSmtpSecure(process.env.SMTP_SECURE, port);
  const user = process.env.SMTP_USER?.trim() || null;
  const pass = process.env.SMTP_PASS?.trim() || null;
  const fromEmail = process.env.SMTP_FROM?.trim() || user;
  const notificationEmail =
    process.env.ADMIN_NOTIFICATION_EMAIL?.trim() ||
    fallbackNotificationEmail?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    user;

  return {
    configured: Boolean(host && user && pass),
    host,
    port,
    secure,
    hasUser: Boolean(user),
    hasPass: Boolean(pass),
    fromEmail,
    notificationEmail,
  };
}

function resolveSmtpConfig(
  fallbackNotificationEmail?: string
): SmtpResolvedConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!host || !user || !pass) {
    return null;
  }

  const port = parseSmtpPort(process.env.SMTP_PORT);
  const secure = parseSmtpSecure(process.env.SMTP_SECURE, port);
  const from = process.env.SMTP_FROM?.trim() || `NAYAYAM Chambers <${user}>`;
  const notificationEmail =
    process.env.ADMIN_NOTIFICATION_EMAIL?.trim() ||
    fallbackNotificationEmail?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    user;

  return { host, port, secure, user, pass, from, notificationEmail };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatIstDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export interface EmailDispatchResult {
  adminEmailSent: boolean;
  confirmationEmailSent: boolean;
  emailError?: string;
}

export interface FirmMailContext {
  firmName: string;
  tagline: string;
  contactEmail: string;
  phoneDisplay: string;
  officeAddress: string;
  website: string;
}

function buildAdminNotificationHtml(
  enquiry: CmsEnquiry,
  firm: FirmMailContext
): string {
  const submittedIst = formatIstDateTime(enquiry.createdAt);
  const rows: Array<[string, string]> = [
    ["Reference Code", enquiry.referenceCode],
    ["Submitted (IST)", submittedIst],
    ["Full Name", enquiry.name],
    ["Email Address", enquiry.email],
    ["Telephone", enquiry.phone || "Not provided"],
    ["Subject", enquiry.subject],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e1d8;color:#5F646B;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;width:170px;">${escapeHtml(label)}</td>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e1d8;color:#101D32;font-size:14px;font-weight:500;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join("");

  return `
    <div style="background:#F7F5F0;padding:28px 16px;font-family:Georgia,'Times New Roman',serif;color:#20252B;">
      <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #d9d3c6;">
        <div style="background:#101D32;padding:22px 26px;border-bottom:2px solid #B99A62;">
          <p style="margin:0;font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:#B99A62;">
            ${escapeHtml(firm.firmName)} • ${escapeHtml(firm.tagline)}
          </p>
          <h1 style="margin:8px 0 0;font-size:22px;font-weight:500;color:#F7F5F0;">
            New Chambers Inquiry Received
          </h1>
        </div>
        <div style="padding:24px 26px;font-family:Arial,sans-serif;">
          <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
            ${rowsHtml}
          </table>
          <div style="border:1px solid #e5e1d8;background:#F7F5F0;padding:16px;">
            <p style="margin:0 0 8px;font-size:11px;text-transform:uppercase;letter-spacing:0.14em;color:#8E713D;font-weight:600;">
              Inquiry Summary (Non-Confidential)
            </p>
            <p style="margin:0;font-size:14px;line-height:1.65;color:#20252B;white-space:pre-wrap;">${escapeHtml(enquiry.message)}</p>
          </div>
          <p style="margin:20px 0 0;font-size:12px;color:#5F646B;line-height:1.5;">
            You can reply directly to this email to respond to ${escapeHtml(enquiry.name)}, or manage all enquiries under <strong>${escapeHtml(firm.website)}/admin/enquiries</strong>.
          </p>
        </div>
      </div>
    </div>
  `;
}

function buildEnquirerConfirmationHtml(
  enquiry: CmsEnquiry,
  firm: FirmMailContext
): string {
  const submittedIst = formatIstDateTime(enquiry.createdAt);

  return `
    <div style="background:#F7F5F0;padding:28px 16px;font-family:Georgia,'Times New Roman',serif;color:#20252B;">
      <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #d9d3c6;">
        <div style="background:#101D32;padding:24px 26px;border-bottom:2px solid #B99A62;">
          <p style="margin:0;font-family:Arial,sans-serif;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:#B99A62;">
            ${escapeHtml(firm.firmName)} • ${escapeHtml(firm.tagline)}
          </p>
          <h1 style="margin:8px 0 0;font-size:22px;font-weight:500;color:#F7F5F0;">
            Correspondence Acknowledgment
          </h1>
        </div>
        <div style="padding:26px;font-family:Arial,sans-serif;font-size:14px;line-height:1.7;color:#20252B;">
          <p style="margin:0 0 14px;">Dear ${escapeHtml(enquiry.name)},</p>
          <p style="margin:0 0 14px;">
            Thank you for contacting <strong>${escapeHtml(firm.firmName)}</strong>. This is an automated acknowledgment confirming receipt of your informational inquiry submitted through ${escapeHtml(firm.website)}.
          </p>
          <div style="border:1px solid #e5e1d8;background:#F7F5F0;padding:16px;margin:18px 0;">
            <p style="margin:0 0 6px;font-size:12px;color:#5F646B;"><strong>Reference Code:</strong> ${escapeHtml(enquiry.referenceCode)}</p>
            <p style="margin:0 0 6px;font-size:12px;color:#5F646B;"><strong>Submitted:</strong> ${escapeHtml(submittedIst)} IST</p>
            <p style="margin:0;font-size:12px;color:#5F646B;"><strong>Subject:</strong> ${escapeHtml(enquiry.subject)}</p>
          </div>
          <p style="margin:0 0 14px;">
            For urgent correspondence, you may also reach Chambers at
            <a href="mailto:${escapeHtml(firm.contactEmail)}" style="color:#101D32;">${escapeHtml(firm.contactEmail)}</a>
            or telephone <strong>${escapeHtml(firm.phoneDisplay)}</strong>.
          </p>
          <div style="border-top:1px solid #e5e1d8;margin-top:22px;padding-top:14px;font-size:12px;color:#5F646B;line-height:1.6;">
            <strong style="color:#101D32;">Informational &amp; Bar Council Notice:</strong>
            This automated acknowledgment confirms receipt of correspondence only. It does not constitute legal advice, legal opinion or solicitation, and submitting an inquiry does not establish an advocate-client relationship.
            <br/><br/>
            ${escapeHtml(firm.firmName)} · ${escapeHtml(firm.officeAddress)}
          </div>
        </div>
      </div>
    </div>
  `;
}

/**
 * Dispatches notification email to the firm administrator and confirmation
 * acknowledgment to the enquirer using Nodemailer SMTP credentials.
 */
export async function sendEnquiryEmails(
  enquiry: CmsEnquiry,
  firm: FirmMailContext
): Promise<EmailDispatchResult> {
  const smtp = resolveSmtpConfig(firm.contactEmail);
  if (!smtp) {
    return {
      adminEmailSent: false,
      confirmationEmailSent: false,
      emailError:
        "SMTP credentials (SMTP_HOST, SMTP_USER, SMTP_PASS) are not configured in .env.",
    };
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });

  const adminText = [
    `New Website Inquiry (${enquiry.referenceCode})`,
    `Submitted (IST): ${formatIstDateTime(enquiry.createdAt)}`,
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Telephone: ${enquiry.phone || "Not provided"}`,
    `Subject: ${enquiry.subject}`,
    "",
    "Message:",
    enquiry.message,
  ].join("\n");

  const confirmationText = [
    `Dear ${enquiry.name},`,
    "",
    `Thank you for contacting ${firm.firmName}. This message confirms receipt of your informational inquiry submitted through ${firm.website}.`,
    "",
    `Reference Code: ${enquiry.referenceCode}`,
    `Subject: ${enquiry.subject}`,
    `Submitted (IST): ${formatIstDateTime(enquiry.createdAt)}`,
    "",
    `Chambers Contact: ${firm.contactEmail} | ${firm.phoneDisplay}`,
    `Office: ${firm.officeAddress}`,
    "",
    "Note: This automated acknowledgment is informational only and does not constitute legal advice or establish an advocate-client relationship.",
  ].join("\n");

  const [adminResult, confirmResult] = await Promise.allSettled([
    transporter.sendMail({
      from: smtp.from,
      to: smtp.notificationEmail,
      replyTo: enquiry.email,
      subject: `[NAYAYAM Enquiry · ${enquiry.referenceCode}] ${enquiry.subject} — ${enquiry.name}`,
      text: adminText,
      html: buildAdminNotificationHtml(enquiry, firm),
    }),
    transporter.sendMail({
      from: smtp.from,
      to: enquiry.email,
      replyTo: smtp.notificationEmail,
      subject: `Correspondence Acknowledgment (${enquiry.referenceCode}) — ${firm.firmName}`,
      text: confirmationText,
      html: buildEnquirerConfirmationHtml(enquiry, firm),
    }),
  ]);

  const errors: string[] = [];
  if (adminResult.status === "rejected") {
    errors.push(
      `Admin notification failed: ${
        adminResult.reason instanceof Error
          ? adminResult.reason.message
          : String(adminResult.reason)
      }`
    );
  }
  if (confirmResult.status === "rejected") {
    errors.push(
      `User confirmation failed: ${
        confirmResult.reason instanceof Error
          ? confirmResult.reason.message
          : String(confirmResult.reason)
      }`
    );
  }

  return {
    adminEmailSent: adminResult.status === "fulfilled",
    confirmationEmailSent: confirmResult.status === "fulfilled",
    emailError: errors.length > 0 ? errors.join(" | ") : undefined,
  };
}
