import "server-only";

import crypto from "node:crypto";
import { io } from "next/cache";
import { put, list, del, type PutBlobResult } from "@vercel/blob";
import { getDb } from "@/lib/mongodb";
import {
  buildSafeBlobPathname,
  inferMediaContentType,
} from "@/lib/media-config";
import type { CmsMediaRecord } from "@/lib/cms-types";

export interface BlobConfigStatus {
  storeId: string | null;
  rwTokenStoreId: string | null;
  rwTokenMismatch: boolean;
  hasWebhookPublicKey: boolean;
  webhookPublicKeyMalformed: boolean;
  hasReadWriteToken: boolean;
  hasOidcToken: boolean;
  canUploadServerSide: boolean;
  configError: string | null;
}

function normalizeStoreId(storeId: string): string {
  return storeId.startsWith("store_")
    ? storeId.slice("store_".length)
    : storeId;
}

function parseStoreIdFromRwToken(token: string): string | null {
  const parts = token.split("_");
  return parts[3]?.trim() || null;
}

/**
 * Validates and normalizes BLOB_WEBHOOK_PUBLIC_KEY (including quoted `\n`
 * single-line PEM values). Returns null if unset or truncated/malformed
 * (e.g., an unquoted multiline PEM where dotenv only captures line 1).
 */
export function getNormalizedWebhookPublicKey(): string | null {
  const raw = process.env.BLOB_WEBHOOK_PUBLIC_KEY?.trim();
  if (!raw) return null;

  const normalized = raw.replace(/\\n/g, "\n").trim();
  const hasFullPem = /-----BEGIN PUBLIC KEY-----[^-]+-----END PUBLIC KEY-----/.test(
    normalized
  );
  if (!hasFullPem) {
    return null;
  }

  try {
    crypto.createPublicKey(normalized);
    return normalized;
  } catch {
    return null;
  }
}

export function getBlobConfigStatus(): BlobConfigStatus {
  const storeId = process.env.BLOB_STORE_ID?.trim() || null;
  const rawRwToken = process.env.BLOB_READ_WRITE_TOKEN?.trim() || "";
  const rwTokenStoreId = rawRwToken
    ? parseStoreIdFromRwToken(rawRwToken)
    : null;
  const rwTokenMismatch = Boolean(
    storeId &&
      rwTokenStoreId &&
      normalizeStoreId(storeId) !== normalizeStoreId(rwTokenStoreId)
  );
  const rawWebhookPublicKey = process.env.BLOB_WEBHOOK_PUBLIC_KEY?.trim() || "";
  const normalizedWebhookPublicKey = getNormalizedWebhookPublicKey();
  const hasWebhookPublicKey = Boolean(normalizedWebhookPublicKey);
  const webhookPublicKeyMalformed = Boolean(
    rawWebhookPublicKey && !normalizedWebhookPublicKey
  );
  const hasReadWriteToken = Boolean(rawRwToken) && !rwTokenMismatch;
  const hasOidcToken = Boolean(
    process.env.VERCEL_OIDC_TOKEN?.trim() ||
      process.env.VERCEL_OIDC_TOKEN_FILE?.trim() ||
      (process.env.VERCEL === "1" && Boolean(storeId))
  );

  const canUploadServerSide =
    hasReadWriteToken || (hasOidcToken && Boolean(storeId));

  let configError: string | null = null;
  if (rwTokenMismatch && !hasOidcToken) {
    configError = `BLOB_READ_WRITE_TOKEN belongs to store "${rwTokenStoreId}", which does not match BLOB_STORE_ID ("${storeId}"). Remove the stale BLOB_READ_WRITE_TOKEN from .env and run "npx vercel link && npx vercel env pull" (or update BLOB_READ_WRITE_TOKEN to match ${storeId}).`;
  } else if (!canUploadServerSide) {
    configError = storeId
      ? 'Blob store authentication not found locally. BLOB_STORE_ID alone is not an auth credential—run "npx vercel login && npx vercel link && npx vercel env pull" to fetch VERCEL_OIDC_TOKEN into .env.local (or set a matching BLOB_READ_WRITE_TOKEN).'
      : 'Vercel Blob is not configured. Run "npx vercel link && npx vercel env pull" or configure BLOB_STORE_ID / BLOB_READ_WRITE_TOKEN.';
  }

  return {
    storeId,
    rwTokenStoreId,
    rwTokenMismatch,
    hasWebhookPublicKey,
    webhookPublicKeyMalformed,
    hasReadWriteToken,
    hasOidcToken,
    canUploadServerSide,
    configError,
  };
}

export function assertValidBlobAuth(status = getBlobConfigStatus()): void {
  if (status.configError && !status.canUploadServerSide) {
    throw new Error(status.configError);
  }
}

export function isPrivateBlobUrl(url: string): boolean {
  return url.includes(".private.blob.");
}

export function toPublicDisplayUrl(rawUrl: string, pathname: string): string {
  if (isPrivateBlobUrl(rawUrl)) {
    const cleanPathname = pathname.replace(/^\/+/, "");
    return `/media/${cleanPathname}`;
  }
  return rawUrl;
}

export interface UpsertMediaRecordInput {
  rawUrl: string;
  pathname: string;
  contentType?: string;
  size?: number;
  label?: string;
  alt?: string;
}

export async function upsertMediaRecord(
  input: UpsertMediaRecordInput
): Promise<CmsMediaRecord> {
  const access: "public" | "private" = isPrivateBlobUrl(input.rawUrl)
    ? "private"
    : "public";
  const displayUrl = toPublicDisplayUrl(input.rawUrl, input.pathname);
  const fallbackName = input.pathname.split("/").pop() || input.pathname;
  const label = input.label?.trim() || fallbackName;
  const alt = input.alt?.trim() || label;
  const now = new Date().toISOString();

  const db = await getDb();
  const coll = db.collection<CmsMediaRecord>("cms_media");
  const existing = await coll.findOne(
    { pathname: input.pathname },
    { projection: { _id: 0 } }
  );

  const record: CmsMediaRecord = {
    id: existing?.id ?? crypto.randomUUID(),
    url: displayUrl,
    rawUrl: input.rawUrl,
    access,
    pathname: input.pathname,
    contentType:
      input.contentType?.trim() || existing?.contentType || "image/*",
    size:
      typeof input.size === "number" && input.size > 0
        ? input.size
        : existing?.size ?? 0,
    label: input.label?.trim() || existing?.label || fallbackName,
    alt: input.alt?.trim() || existing?.alt || alt,
    uploadedAt: existing?.uploadedAt ?? now,
  };

  try {
    await coll.updateOne(
      { pathname: record.pathname },
      { $set: record },
      { upsert: true }
    );
  } catch {
    // Non-fatal if DB metadata log fails after blob upload succeeded
  }

  return record;
}

export async function uploadMediaToBlob(
  file: File,
  options?: { folder?: string; label?: string; alt?: string }
): Promise<CmsMediaRecord> {
  const status = getBlobConfigStatus();
  assertValidBlobAuth(status);

  const pathname = buildSafeBlobPathname(
    options?.folder || "nayayam-media",
    file.name
  );
  const contentType = inferMediaContentType(file.name, file.type) ?? undefined;

  let blobResult: PutBlobResult;

  try {
    blobResult = await put(pathname, file, {
      access: "public",
      addRandomSuffix: true,
      contentType,
      storeId: status.storeId ?? undefined,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.toLowerCase().includes("private")) {
      blobResult = await put(pathname, file, {
        access: "private",
        addRandomSuffix: true,
        contentType,
        storeId: status.storeId ?? undefined,
      });
    } else {
      throw err;
    }
  }

  return upsertMediaRecord({
    rawUrl: blobResult.url,
    pathname: blobResult.pathname,
    contentType: blobResult.contentType || contentType,
    size: file.size,
    label: options?.label,
    alt: options?.alt,
  });
}

export async function listMediaBlobs(): Promise<{
  items: CmsMediaRecord[];
  blobSynced: boolean;
  status: BlobConfigStatus;
}> {
  await io();
  const status = getBlobConfigStatus();
  const db = await getDb();
  const dbItems = await db
    .collection<CmsMediaRecord>("cms_media")
    .find({}, { projection: { _id: 0 } })
    .sort({ uploadedAt: -1 })
    .toArray();

  if (!status.canUploadServerSide) {
    return {
      items: dbItems,
      blobSynced: false,
      status,
    };
  }

  try {
    const res = await list({
      limit: 200,
      storeId: status.storeId ?? undefined,
    });
    const metaByPathname = new Map(dbItems.map((item) => [item.pathname, item]));
    const metaByUrl = new Map(dbItems.map((item) => [item.url, item]));

    const merged: CmsMediaRecord[] = res.blobs.map((b) => {
      const displayUrl = toPublicDisplayUrl(b.url, b.pathname);
      const existing = metaByPathname.get(b.pathname) ?? metaByUrl.get(b.url);
      return {
        id: existing?.id ?? b.pathname,
        url: displayUrl,
        rawUrl: b.url,
        access: isPrivateBlobUrl(b.url) ? "private" : "public",
        pathname: b.pathname,
        contentType: existing?.contentType ?? "image/*",
        size: b.size,
        label: existing?.label ?? b.pathname.split("/").pop() ?? b.pathname,
        alt: existing?.alt ?? "",
        uploadedAt:
          b.uploadedAt instanceof Date
            ? b.uploadedAt.toISOString()
            : existing?.uploadedAt ?? new Date().toISOString(),
      };
    });

    return {
      items: merged,
      blobSynced: true,
      status,
    };
  } catch {
    return {
      items: dbItems,
      blobSynced: false,
      status,
    };
  }
}

export async function deleteMediaBlob(urlOrPathname: string): Promise<void> {
  const status = getBlobConfigStatus();
  assertValidBlobAuth(status);

  const db = await getDb();
  const coll = db.collection<CmsMediaRecord>("cms_media");

  const stored = await coll.findOne({
    $or: [
      { url: urlOrPathname },
      { rawUrl: urlOrPathname },
      { pathname: urlOrPathname },
    ],
  });

  const targetForBlobApi =
    stored?.rawUrl ||
    stored?.pathname ||
    (urlOrPathname.startsWith("/media/")
      ? urlOrPathname.slice("/media/".length)
      : urlOrPathname);

  if (status.canUploadServerSide && targetForBlobApi) {
    await del(targetForBlobApi, {
      storeId: status.storeId ?? undefined,
    });
  }

  await coll.deleteMany({
    $or: [
      { url: urlOrPathname },
      { rawUrl: urlOrPathname },
      { pathname: targetForBlobApi },
    ],
  });
}
