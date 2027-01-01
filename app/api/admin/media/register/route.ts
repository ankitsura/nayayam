import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { parseJsonBody } from "@/lib/api-validation";
import { upsertMediaRecord } from "@/lib/blob";
import {
  MAX_MEDIA_UPLOAD_BYTES,
  isAllowedMediaPathname,
} from "@/lib/media-config";
import { isValidHttpUrl } from "@/lib/validation";

interface RegisterBlobBody {
  url?: string;
  pathname?: string;
  contentType?: string;
  size?: number;
  label?: string;
  alt?: string;
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = await parseJsonBody<RegisterBlobBody>(request);
  if (!parsed.ok) return parsed.response;
  const body = parsed.data;

  try {
    const rawUrl = body.url?.trim() || "";
    const pathname = body.pathname?.trim() || "";
    const size = typeof body.size === "number" ? body.size : 0;

    if (!isValidHttpUrl(rawUrl)) {
      return NextResponse.json(
        { error: "Uploaded blob URL is invalid." },
        { status: 400 }
      );
    }

    const hostname = new URL(rawUrl).hostname.toLowerCase();
    if (!hostname.endsWith(".blob.vercel-storage.com")) {
      return NextResponse.json(
        { error: "Uploaded asset must reside on Vercel Blob storage." },
        { status: 400 }
      );
    }

    if (!isAllowedMediaPathname(pathname)) {
      return NextResponse.json(
        { error: "Invalid media blob pathname." },
        { status: 400 }
      );
    }

    if (size < 0 || size > MAX_MEDIA_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "Reported file size exceeds allowed upload limit." },
        { status: 400 }
      );
    }

    const record = await upsertMediaRecord({
      rawUrl,
      pathname,
      contentType: body.contentType,
      size,
      label: body.label,
      alt: body.alt,
    });

    return NextResponse.json({ ok: true, item: record }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to register uploaded media record.",
      },
      { status: 500 }
    );
  }
}
