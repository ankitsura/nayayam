import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  deleteMediaBlob,
  listMediaBlobs,
  uploadMediaToBlob,
} from "@/lib/blob";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
  "application/pdf",
]);

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await listMediaBlobs();
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to list media." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = formData.get("folder")?.toString();
    const label = formData.get("label")?.toString();
    const alt = formData.get("alt")?.toString();

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No file provided in form field 'file'." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File size must be between 1 byte and 10 MB." },
        { status: 400 }
      );
    }

    if (file.type && !ALLOWED_IMAGE_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          error: `Unsupported file type "${file.type}". Upload JPEG, PNG, WEBP, AVIF, SVG or PDF.`,
        },
        { status: 400 }
      );
    }

    const record = await uploadMediaToBlob(file, { folder, label, alt });
    return NextResponse.json({ ok: true, item: record }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to upload media." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { url?: string };
    const url = body.url?.trim();
    if (!url) {
      return NextResponse.json(
        { error: "Blob URL is required." },
        { status: 400 }
      );
    }

    await deleteMediaBlob(url);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete media." },
      { status: 500 }
    );
  }
}
