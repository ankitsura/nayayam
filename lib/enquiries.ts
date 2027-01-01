import "server-only";

import crypto from "node:crypto";
import { io } from "next/cache";
import { getDb } from "@/lib/mongodb";
import type { CmsEnquiry, EnquiryStatus } from "@/lib/cms-types";

const COLLECTION = "cms_enquiries";

function generateReferenceCode(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `NY-${datePart}-${suffix}`;
}

export interface CreateEnquiryInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  acknowledged: boolean;
}

export async function createEnquiryRecord(
  input: CreateEnquiryInput
): Promise<CmsEnquiry> {
  const db = await getDb();
  const coll = db.collection<CmsEnquiry>(COLLECTION);
  const now = new Date().toISOString();

  const record: CmsEnquiry = {
    id: crypto.randomUUID(),
    referenceCode: generateReferenceCode(),
    name: input.name,
    email: input.email,
    phone: input.phone,
    subject: input.subject,
    message: input.message,
    acknowledged: input.acknowledged,
    status: "new",
    adminEmailSent: false,
    confirmationEmailSent: false,
    createdAt: now,
    updatedAt: now,
  };

  await coll.insertOne({ ...record });
  return record;
}

export async function updateEnquiryEmailDelivery(
  id: string,
  delivery: {
    adminEmailSent: boolean;
    confirmationEmailSent: boolean;
    emailError?: string;
  }
): Promise<void> {
  const db = await getDb();
  await db.collection<CmsEnquiry>(COLLECTION).updateOne(
    { id },
    {
      $set: {
        adminEmailSent: delivery.adminEmailSent,
        confirmationEmailSent: delivery.confirmationEmailSent,
        ...(delivery.emailError ? { emailError: delivery.emailError } : {}),
        updatedAt: new Date().toISOString(),
      },
    }
  );
}

export async function getAllEnquiriesDirect(limit = 200): Promise<CmsEnquiry[]> {
  await io();
  const db = await getDb();
  return db
    .collection<CmsEnquiry>(COLLECTION)
    .find({}, { projection: { _id: 0 } })
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();
}

export async function getEnquiriesSummaryDirect(): Promise<{
  total: number;
  newCount: number;
}> {
  await io();
  const db = await getDb();
  const coll = db.collection<CmsEnquiry>(COLLECTION);
  const [total, newCount] = await Promise.all([
    coll.countDocuments(),
    coll.countDocuments({ status: "new" }),
  ]);
  return { total, newCount };
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<CmsEnquiry | null> {
  const db = await getDb();
  const res = await db.collection<CmsEnquiry>(COLLECTION).findOneAndUpdate(
    { id },
    {
      $set: {
        status,
        updatedAt: new Date().toISOString(),
      },
    },
    { returnDocument: "after", projection: { _id: 0 } }
  );
  return res ?? null;
}

export async function deleteEnquiryById(id: string): Promise<boolean> {
  const db = await getDb();
  const res = await db.collection<CmsEnquiry>(COLLECTION).deleteOne({ id });
  return res.deletedCount > 0;
}
