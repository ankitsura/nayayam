import { NextResponse } from "next/server";
import { issueSignedToken } from "@vercel/blob";
import {
  handleUploadPresigned,
  type HandleUploadPresignedBody,
} from "@vercel/blob/client";
import { getAdminSession } from "@/lib/auth";
import { parseJsonBody } from "@/lib/api-validation";
import { getBlobConfigStatus, upsertMediaRecord } from "@/lib/blob";
import {
  ALLOWED_MEDIA_CONTENT_TYPES,
  MAX_MEDIA_UPLOAD_BYTES,
  isAllowedMediaPathname,
} from "@/lib/media-config";

function parseMetadataPayload(raw?: string | null): {
  label?: string;
  alt?: string;
  size?: number;
} {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const obj = parsed as Record<string, unknown>;
    return {
      label: typeof obj.label === "string" ? obj.label : undefined,
      alt: typeof obj.alt === "string" ? obj.alt : undefined,
      size: typeof obj.size === "number" ? obj.size : undefined,
    };
  } catch {
    return {};
  }
}

/**
 * Handles Vercel Blob presigned client uploads and verifies completion
 * callbacks via BLOB_WEBHOOK_PUBLIC_KEY.
 */
export async function POST(request: Request) {
  const parsed = await parseJsonBody<HandleUploadPresignedBody>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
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
        if (!isAllowedMediaPathname(pathname)) {
          throw new Error("Invalid media upload destination path.");
        }

        const token = await issueSignedToken({
          operations: ["put"],
          pathname,
          storeId: status.storeId ?? undefined,
          allowedContentTypes: [...ALLOWED_MEDIA_CONTENT_TYPES],
          maximumSizeInBytes: MAX_MEDIA_UPLOAD_BYTES,
        });

        return {
          token,
          urlOptions: {
            addRandomSuffix: true,
            tokenPayload: clientPayload ?? pathname,
          },
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        const meta = parseMetadataPayload(tokenPayload);
        await upsertMediaRecord({
          rawUrl: blob.url,
          pathname: blob.pathname,
          contentType: blob.contentType,
          size: meta.size,
          label: meta.label,
          alt: meta.alt,
        });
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
