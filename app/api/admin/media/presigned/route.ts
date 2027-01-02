import { NextResponse } from "next/server";
import { issueSignedToken, presignUrl } from "@vercel/blob";
import {
  handleUploadPresigned,
  type HandleUploadPresignedBody,
} from "@vercel/blob/client";
import { getAdminSession } from "@/lib/auth";
import { parseJsonBody } from "@/lib/api-validation";
import {
  assertValidBlobAuth,
  getBlobConfigStatus,
  getNormalizedWebhookPublicKey,
  upsertMediaRecord,
} from "@/lib/blob";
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
 * Handles Vercel Blob presigned client uploads via OIDC + BLOB_STORE_ID
 * (or matching BLOB_READ_WRITE_TOKEN). Works both with and without
 * BLOB_WEBHOOK_PUBLIC_KEY when emitting presigned PUT URL payloads.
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
    if (body.type !== "blob.upload-completed") {
      assertValidBlobAuth(status);
    }

    const webhookPublicKey = getNormalizedWebhookPublicKey();
    if (webhookPublicKey) {
      const response = await handleUploadPresigned({
        body,
        request,
        webhookPublicKey,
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
    }

    if (body.type === "blob.upload-completed") {
      return NextResponse.json(
        { error: "BLOB_WEBHOOK_PUBLIC_KEY is not configured for webhooks." },
        { status: 400 }
      );
    }

    if (body.type !== "blob.generate-presigned-url") {
      return NextResponse.json(
        { error: "Unsupported presigned upload event type." },
        { status: 400 }
      );
    }

    const { pathname } = body.payload;
    if (!isAllowedMediaPathname(pathname)) {
      return NextResponse.json(
        { error: "Invalid media upload destination path." },
        { status: 400 }
      );
    }

    const signedToken = await issueSignedToken({
      operations: ["put"],
      pathname,
      storeId: status.storeId ?? undefined,
      allowedContentTypes: [...ALLOWED_MEDIA_CONTENT_TYPES],
      maximumSizeInBytes: MAX_MEDIA_UPLOAD_BYTES,
    });

    const { presignedUrl } = await presignUrl(signedToken, {
      operation: "put",
      pathname,
      access: "public",
      addRandomSuffix: true,
    });

    const urlObj = new URL(presignedUrl);
    const delegationToken =
      urlObj.searchParams.get("vercel-blob-delegation") || "";
    const signature = urlObj.searchParams.get("vercel-blob-signature") || "";
    const params: Record<string, string> = {};
    for (const [key, value] of urlObj.searchParams.entries()) {
      if (
        key !== "pathname" &&
        key !== "vercel-blob-delegation" &&
        key !== "vercel-blob-signature"
      ) {
        params[key] = value;
      }
    }

    return NextResponse.json({
      type: "blob.generate-presigned-url",
      presignedUrlPayload: {
        delegationToken,
        signature,
        params,
      },
    });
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
