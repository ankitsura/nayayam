"use client";

import { upload, uploadPresigned } from "@vercel/blob/client";
import type { PutBlobResult } from "@vercel/blob";
import type { BlobConfigStatus } from "@/lib/blob";
import type { CmsMediaRecord } from "@/lib/cms-types";
import {
  MAX_MEDIA_UPLOAD_BYTES,
  buildSafeBlobPathname,
  inferMediaContentType,
} from "@/lib/media-config";

export interface ClientMediaUploadOptions {
  folder: string;
  label?: string;
  alt?: string;
  blobStatus: BlobConfigStatus;
  existingBlobs?: ReadonlyArray<Pick<CmsMediaRecord, "access" | "url">>;
  onProgress?: (percentage: number) => void;
}

function resolveInitialAccess(
  existingBlobs?: ReadonlyArray<Pick<CmsMediaRecord, "access" | "url">>
): "private" | "public" {
  if (
    existingBlobs?.some(
      (b) => b.access === "private" || b.url.startsWith("/media/")
    )
  ) {
    return "private";
  }
  if (existingBlobs?.some((b) => b.access === "public")) {
    return "public";
  }
  return "private";
}

function isAccessMismatchMessage(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("private") &&
    (lower.includes("public") || lower.includes("store"))
  );
}

/**
 * Uploads media directly from the browser to Vercel Blob so files above
 * Vercel's 4.5 MB Serverless Function payload limit (up to 25 MB) upload
 * cleanly without hitting FUNCTION_PAYLOAD_TOO_LARGE, then registers the
 * canonical record in MongoDB.
 */
export async function uploadAdminMediaFile(
  file: File,
  options: ClientMediaUploadOptions
): Promise<CmsMediaRecord> {
  if (file.size === 0 || file.size > MAX_MEDIA_UPLOAD_BYTES) {
    throw new Error("File size must be between 1 byte and 25 MB.");
  }

  const contentType = inferMediaContentType(file.name, file.type);
  if (!contentType) {
    throw new Error(
      `Unsupported or missing file type "${file.type || "unknown"}". Upload JPEG, PNG, WEBP, AVIF, SVG or PDF.`
    );
  }

  const { blobStatus } = options;
  if (
    !blobStatus.hasReadWriteToken &&
    !(blobStatus.hasWebhookPublicKey && blobStatus.hasOidcToken)
  ) {
    throw new Error(
      "Vercel Blob upload credentials missing: configure BLOB_READ_WRITE_TOKEN (or Vercel OIDC + BLOB_WEBHOOK_PUBLIC_KEY)."
    );
  }

  const label = options.label?.trim() || file.name;
  const alt = options.alt?.trim() || label;
  const pathname = buildSafeBlobPathname(options.folder, file.name);
  const clientPayload = JSON.stringify({
    label,
    alt,
    size: file.size,
  });

  const performUpload = async (
    access: "private" | "public"
  ): Promise<PutBlobResult> => {
    if (blobStatus.hasReadWriteToken) {
      return upload(pathname, file, {
        access,
        contentType,
        handleUploadUrl: "/api/admin/media/client-upload",
        multipart: file.size > 15 * 1024 * 1024,
        clientPayload,
        onUploadProgress: options.onProgress
          ? ({ percentage }) => options.onProgress?.(Math.round(percentage))
          : undefined,
      });
    }

    return uploadPresigned(pathname, file, {
      access,
      contentType,
      handleUploadUrl: "/api/admin/media/presigned",
      clientPayload,
      onUploadProgress: options.onProgress
        ? ({ percentage }) => options.onProgress?.(Math.round(percentage))
        : undefined,
    });
  };

  const firstAccess = resolveInitialAccess(options.existingBlobs);
  let blobResult: PutBlobResult;

  try {
    blobResult = await performUpload(firstAccess);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (isAccessMismatchMessage(msg)) {
      const alternateAccess = firstAccess === "private" ? "public" : "private";
      blobResult = await performUpload(alternateAccess);
    } else {
      throw err;
    }
  }

  const registerRes = await fetch("/api/admin/media/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      url: blobResult.url,
      pathname: blobResult.pathname,
      contentType: blobResult.contentType || contentType,
      size: file.size,
      label,
      alt,
    }),
  });

  const regData = (await registerRes.json()) as {
    item?: CmsMediaRecord;
    error?: string;
  };

  if (!registerRes.ok || !regData.item) {
    throw new Error(
      regData.error || "File uploaded to Blob, but failed to save metadata."
    );
  }

  return regData.item;
}
