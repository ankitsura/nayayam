export const MAX_MEDIA_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB

export const ALLOWED_MEDIA_CONTENT_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
  "application/pdf",
] as const;

const ALLOWED_MEDIA_SET: ReadonlySet<string> = new Set(
  ALLOWED_MEDIA_CONTENT_TYPES
);

const EXTENSION_MIME_MAP: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

export function inferMediaContentType(
  fileName: string,
  rawType?: string
): string | null {
  const normalized = rawType?.trim().toLowerCase() || "";
  if (normalized && ALLOWED_MEDIA_SET.has(normalized)) {
    return normalized === "image/jpg" ? "image/jpeg" : normalized;
  }

  const lowerName = fileName.trim().toLowerCase();
  const dotIdx = lowerName.lastIndexOf(".");
  if (dotIdx >= 0) {
    const ext = lowerName.slice(dotIdx);
    const inferred = EXTENSION_MIME_MAP[ext];
    if (inferred) return inferred;
  }

  return null;
}

export function buildSafeBlobPathname(
  folder: string,
  fileName: string,
  timestamp = Date.now()
): string {
  const safeFolder =
    (folder || "nayayam")
      .replace(/[^a-zA-Z0-9-_]/g, "")
      .slice(0, 40) || "nayayam";
  const cleanName =
    fileName
      .replace(/[^a-zA-Z0-9._-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "") || "upload";
  return `${safeFolder}/${timestamp}-${cleanName}`;
}

export function isAllowedMediaPathname(pathname: string): boolean {
  const trimmed = pathname.trim();
  if (!trimmed || trimmed.length > 240 || trimmed.includes("..")) {
    return false;
  }
  return /^(nayayam|nayayam-team|nayayam-media)\/[a-zA-Z0-9._-]+$/.test(trimmed);
}
