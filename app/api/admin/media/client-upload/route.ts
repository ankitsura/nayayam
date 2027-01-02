import { NextResponse } from "next/server";
import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { getAdminSession } from "@/lib/auth";
import { parseJsonBody } from "@/lib/api-validation";
import { getBlobConfigStatus, upsertMediaRecord } from "@/lib/blob";
import {
  ALLOWED_MEDIA_CONTENT_TYPES,
  MAX_MEDIA_UPLOAD_BYTES,
  isAllowedMediaPathname,
} from "@/lib/media-config";

interface UploadClientMetadata {
  label?: string;
  alt?: string;
  size?: number;
}

function parseClientMetadata(raw?: string | null): UploadClientMetadata {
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

export async function POST(request: Request) {
  const parsed = await parseJsonBody<HandleUploadBody>(request);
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
    if (!status.hasReadWriteToken) {
      return NextResponse.json(
        {
          error:
            status.configError ||
            "A matching BLOB_READ_WRITE_TOKEN is required for client token uploads.",
        },
        { status: 400 }
      );
    }

    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (!isAllowedMediaPathname(pathname)) {
          throw new Error("Invalid media upload destination path.");
        }
        return {
          allowedContentTypes: [...ALLOWED_MEDIA_CONTENT_TYPES],
          maximumSizeInBytes: MAX_MEDIA_UPLOAD_BYTES,
          addRandomSuffix: true,
          tokenPayload: clientPayload ?? undefined,
        };
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        const meta = parseClientMetadata(tokenPayload);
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

    return NextResponse.json(jsonResponse);
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Client media upload authorization failed.",
      },
      { status: 400 }
    );
  }
}
