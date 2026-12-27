import "server-only";

import crypto from "node:crypto";
import { io } from "next/cache";
import { put, list, del, type PutBlobResult } from "@vercel/blob";
import { getDb } from "@/lib/mongodb";
import type { CmsMediaRecord } from "@/lib/cms-types";

export interface BlobConfigStatus {
  storeId: string | null;
  hasWebhookPublicKey: boolean;
  hasReadWriteToken: boolean;
  hasOidcToken: boolean;
  canUploadServerSide: boolean;
}

export function getBlobConfigStatus(): BlobConfigStatus {
  const storeId = process.env.BLOB_STORE_ID?.trim() || null;
  const hasWebhookPublicKey = Boolean(
    process.env.BLOB_WEBHOOK_PUBLIC_KEY?.trim()
  );
  const hasReadWriteToken = Boolean(
    process.env.BLOB_READ_WRITE_TOKEN?.trim()
  );
  const hasOidcToken = Boolean(process.env.VERCEL_OIDC_TOKEN?.trim());

  return {
    storeId,
    hasWebhookPublicKey,
    hasReadWriteToken,
    hasOidcToken,
    canUploadServerSide: hasReadWriteToken || (hasOidcToken && Boolean(storeId)),
  };
}

function isPrivateBlobUrl(url: string): boolean {
  return url.includes(".private.blob.");
}

export function toPublicDisplayUrl(rawUrl: string, pathname: string): string {
  if (isPrivateBlobUrl(rawUrl)) {
    const cleanPathname = pathname.replace(/^\/+/, "");
    return `/media/${cleanPathname}`;
  }
  return rawUrl;
}

export async function uploadMediaToBlob(
  file: File,
  options?: { folder?: string; label?: string; alt?: string }
): Promise<CmsMediaRecord> {
  const status = getBlobConfigStatus();
  if (!status.canUploadServerSide) {
    throw new Error(
      "Vercel Blob upload credentials missing: add BLOB_READ_WRITE_TOKEN in .env (or deploy on Vercel with OIDC enabled for BLOB_STORE_ID)."
    );
  }

  const safeFolder = (options?.folder || "nayayam-media")
    .replace(/[^a-zA-Z0-9-_]/g, "")
    .slice(0, 40);
  const cleanName = file.name
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-");
  const pathname = `${safeFolder}/${Date.now()}-${cleanName}`;

  let blobResult: PutBlobResult;
  let resolvedAccess: "public" | "private" = "public";

  try {
    blobResult = await put(pathname, file, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.type || undefined,
      storeId: status.storeId ?? undefined,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "";
    if (msg.toLowerCase().includes("private")) {
      resolvedAccess = "private";
      blobResult = await put(pathname, file, {
        access: "private",
        addRandomSuffix: true,
        contentType: file.type || undefined,
        storeId: status.storeId ?? undefined,
      });
    } else {
      throw err;
    }
  }

  if (isPrivateBlobUrl(blobResult.url)) {
    resolvedAccess = "private";
  }

  const displayUrl =
    resolvedAccess === "private"
      ? toPublicDisplayUrl(blobResult.url, blobResult.pathname)
      : blobResult.url;

  const record: CmsMediaRecord = {
    id: crypto.randomUUID(),
    url: displayUrl,
    rawUrl: blobResult.url,
    access: resolvedAccess,
    pathname: blobResult.pathname,
    contentType: blobResult.contentType,
    size: file.size,
    label: options?.label?.trim() || cleanName,
    alt: options?.alt?.trim() || cleanName,
    uploadedAt: new Date().toISOString(),
  };

  try {
    const db = await getDb();
    await db
      .collection<CmsMediaRecord>("cms_media")
      .updateOne(
        { pathname: record.pathname },
        { $set: record },
        { upsert: true }
      );
  } catch {
    // Non-fatal if DB metadata log fails after blob upload succeeded
  }

  return record;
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
