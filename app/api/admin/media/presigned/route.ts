import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { issueSignedToken } from "@vercel/blob";
import {
  handleUploadPresigned,
  type HandleUploadPresignedBody,
} from "@vercel/blob/client";
import { getAdminSession } from "@/lib/auth";
import { getBlobConfigStatus } from "@/lib/blob";
import { getDb } from "@/lib/mongodb";
import type { CmsMediaRecord } from "@/lib/cms-types";

/**
 * Handles Vercel Blob presigned client uploads and verifies completion
 * callbacks via BLOB_WEBHOOK_PUBLIC_KEY.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as HandleUploadPresignedBody;

    if (body.type !== "blob.upload-completed") {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const status = getBlobConfigStatus();
    if (!status.hasWebhookPublicKey) {
      return NextResponse.json(
        { error: "BLOB_WEBHOOK_PUBLIC_KEY is not configured." },
        { status: 500 }
      );
    }

    const response = await handleUploadPresigned({
      body,
      request,
      webhookPublicKey: process.env.BLOB_WEBHOOK_PUBLIC_KEY,
      getSignedToken: async (pathname, clientPayload) => {
        const token = await issueSignedToken({
          operations: ["put"],
          pathname,
          storeId: status.storeId ?? undefined,
          allowedContentTypes: [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/avif",
            "image/svg+xml",
            "application/pdf",
          ],
          maximumSizeInBytes: 10 * 1024 * 1024,
        });

        return {
          token,
          urlOptions: {
            addRandomSuffix: true,
            tokenPayload: clientPayload ?? pathname,
          },
        };
      },
      onUploadCompleted: async ({ blob }) => {
        const db = await getDb();
        const record: CmsMediaRecord = {
          id: crypto.randomUUID(),
          url: blob.url,
          pathname: blob.pathname,
          contentType: blob.contentType,
          size: 0,
          label: blob.pathname.split("/").pop() ?? blob.pathname,
          alt: "",
          uploadedAt: new Date().toISOString(),
        };
        await db
          .collection<CmsMediaRecord>("cms_media")
          .updateOne({ url: record.url }, { $set: record }, { upsert: true });
      },
    });

    return NextResponse.json(response);
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Presigned media upload handling failed.",
      },
      { status: 400 }
    );
  }
}
