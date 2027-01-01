"use client";

import { useState, type ChangeEvent } from "react";
import {
  UploadCloud,
  Trash2,
  Copy,
  Check,
  Save,
  AlertTriangle,
  CheckCircle2,
  Image as ImageIcon,
} from "lucide-react";
import type { CmsMediaRecord, MediaSlots } from "@/lib/cms-types";
import type { BlobConfigStatus } from "@/lib/blob";
import { uploadAdminMediaFile } from "@/lib/client-upload";
import { isValidAssetUrl } from "@/lib/validation";
import { AdminCard, Field } from "@/components/admin/AdminHelpers";

interface MediaManagerProps {
  initialMedia: MediaSlots;
  initialBlobs: CmsMediaRecord[];
  blobStatus: BlobConfigStatus;
  saving: boolean;
  onSaveMediaSlots: (media: MediaSlots) => Promise<void>;
  onErrorNotice?: (msg: string) => void;
}

const SLOT_LABELS: Array<{
  key: keyof MediaSlots;
  label: string;
  description: string;
}> = [
  {
    key: "logoOriginalUrl",
    label: "Official Logo (Dark Background)",
    description: "Shown in Hero & Footer on Deep Navy backgrounds.",
  },
  {
    key: "logoTransparentUrl",
    label: "Official Logo (Light / Transparent)",
    description: "Used on light surfaces when needed.",
  },
  {
    key: "monogramUrl",
    label: "Monogram Asset",
    description: "Simplified N monogram reference.",
  },
  {
    key: "founderPortraitUrl",
    label: "Founder Portrait",
    description: "Used on Homepage, About Us, and Team Profile.",
  },
  {
    key: "heroImageUrl",
    label: "Hero Background Image",
    description: "Architectural backdrop on Homepage Hero.",
  },
  {
    key: "aboutImageUrl",
    label: "About & Intro Image",
    description: "Displayed on Homepage Ethos and About Us.",
  },
  {
    key: "insightsImageUrl",
    label: "Insights Library Image",
    description: "Displayed in the Legal Insights section.",
  },
];

export function MediaManager({
  initialMedia,
  initialBlobs,
  blobStatus,
  saving,
  onSaveMediaSlots,
  onErrorNotice,
}: MediaManagerProps) {
  const [media, setMedia] = useState<MediaSlots>(initialMedia);

  const handleSaveSlots = () => {
    onErrorNotice?.("");
    for (const slot of SLOT_LABELS) {
      const val = (media[slot.key] || "").trim();
      if (val && !isValidAssetUrl(val)) {
        onErrorNotice?.(
          `Invalid URL in "${slot.label}". Use a relative /path or http(s) URL.`
        );
        return;
      }
    }
    onSaveMediaSlots(media);
  };
  const [blobs, setBlobs] = useState<CmsMediaRecord[]>(initialBlobs);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [labelInput, setLabelInput] = useState("");
  const [assignSlot, setAssignSlot] = useState<"" | keyof MediaSlots>("");

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploadNotice(null);
    setUploading(true);
    setUploadProgress(0);

    try {
      const item = await uploadAdminMediaFile(file, {
        folder: "nayayam",
        label: labelInput.trim() || file.name,
        alt: labelInput.trim() || file.name,
        blobStatus,
        existingBlobs: blobs,
        onProgress: setUploadProgress,
      });

      setBlobs((prev) => [item, ...prev]);
      if (assignSlot) {
        const updated = { ...media, [assignSlot]: item.url };
        setMedia(updated);
        await onSaveMediaSlots(updated);
        setUploadNotice(
          `Uploaded "${item.label}" to Vercel Blob and assigned to slot.`
        );
      } else {
        setUploadNotice(`Uploaded "${item.label}" to Vercel Blob.`);
      }
      setLabelInput("");
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : "Upload failed. Please try again."
      );
    } finally {
      e.target.value = "";
      setUploadProgress(null);
      setUploading(false);
    }
  };

  const handleDelete = async (url: string) => {
    setUploadError(null);
    try {
      const res = await fetch("/api/admin/media", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setUploadError(data.error || "Failed to delete media.");
        return;
      }
      setBlobs((prev) => prev.filter((item) => item.url !== url));
    } catch {
      setUploadError("Failed to delete media.");
    }
  };

  const handleCopy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-8">
      {/* Vercel Blob Connection Status */}
      <div className="border border-navy/15 bg-white p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {blobStatus.canUploadServerSide ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-amber-700" />
            )}
            <h2 className="font-serif text-xl text-navy">
              Vercel Blob Media Storage
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            <span className="border border-navy/15 bg-ivory px-2.5 py-1">
              BLOB_STORE_ID: {blobStatus.storeId ? "Configured" : "Missing"}
            </span>
            <span className="border border-navy/15 bg-ivory px-2.5 py-1">
              BLOB_WEBHOOK_PUBLIC_KEY:{" "}
              {blobStatus.hasWebhookPublicKey ? "Configured" : "Missing"}
            </span>
            <span className="border border-navy/15 bg-ivory px-2.5 py-1">
              Upload Auth:{" "}
              {blobStatus.hasReadWriteToken
                ? "BLOB_READ_WRITE_TOKEN"
                : blobStatus.hasOidcToken
                  ? "Vercel OIDC"
                  : "Needs BLOB_READ_WRITE_TOKEN locally"}
            </span>
          </div>
        </div>

        {!blobStatus.canUploadServerSide ? (
          <p className="text-xs leading-relaxed text-amber-900 bg-amber-50 border border-amber-800/25 p-3.5">
            Your environment defines <code>BLOB_STORE_ID</code> and{" "}
            <code>BLOB_WEBHOOK_PUBLIC_KEY</code>. On Vercel deployments with
            OIDC enabled, uploads authenticate automatically; for local
            development, add <code>BLOB_READ_WRITE_TOKEN</code> from your Vercel
            Blob Store settings into <code>.env</code> so server uploads and
            store listing can authenticate.
          </p>
        ) : (
          <p className="text-xs leading-relaxed text-charcoal/80 bg-ivory/70 border border-navy/10 p-3">
            Connected to Vercel Blob. Both <strong>public</strong> and{" "}
            <strong>private</strong> Vercel Blob stores are supported
            automatically (private blobs are served securely through{" "}
            <code>/media/...</code>).
          </p>
        )}
      </div>

      {/* Upload Box */}
      <AdminCard
        title="Upload Media to Vercel Blob"
        subtitle="Upload official logos, founder portrait, or editorial architectural photos (JPEG, PNG, WEBP, AVIF, SVG, PDF up to 25 MB)."
      >
        {uploadError && (
          <div className="border border-red-800/30 bg-red-50 px-4 py-3 text-xs text-red-900">
            {uploadError}
          </div>
        )}
        {uploadNotice && (
          <div className="border border-emerald-800/30 bg-emerald-50 px-4 py-3 text-xs text-emerald-900">
            {uploadNotice}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Label / Alt Text (Optional)"
            value={labelInput}
            onChange={setLabelInput}
            placeholder="e.g. Official Logo or Founder Portrait"
          />
          <div>
            <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-1.5">
              Auto-Assign to Website Slot (Optional)
            </label>
            <select
              value={assignSlot}
              onChange={(e) =>
                setAssignSlot(e.target.value as "" | keyof MediaSlots)
              }
              className="w-full border border-navy/20 bg-ivory/35 px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none"
            >
              <option value="">Store in Media Library Only</option>
              {SLOT_LABELS.map((slot) => (
                <option key={slot.key} value={slot.key}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label className="flex flex-col items-center justify-center border-2 border-dashed border-navy/25 bg-ivory/40 hover:border-gold hover:bg-ivory/70 transition-colors p-8 cursor-pointer text-center">
          <UploadCloud className="h-8 w-8 text-gold-accessible mb-2" />
          <span className="text-sm font-medium text-navy">
            {uploading
              ? uploadProgress !== null
                ? `Uploading to Vercel Blob (${uploadProgress}%)...`
                : "Uploading to Vercel Blob..."
              : "Click to choose an image file to upload"}
          </span>
          <span className="mt-1 text-xs text-muted">
            Supports WEBP, PNG, JPG, AVIF, SVG, PDF (Max 25 MB · Direct Blob upload)
          </span>
          <input
            type="file"
            accept="image/*,application/pdf"
            disabled={uploading}
            onChange={handleFileUpload}
            className="hidden"
          />
        </label>
      </AdminCard>

      {/* Active Website Media Slots */}
      <AdminCard
        title="Assigned Website Image Slots"
        subtitle="Paste any Vercel Blob URL (or local /images/... path) and save to update images across the live website."
        action={
          <button
            type="button"
            disabled={saving}
            onClick={handleSaveSlots}
            className="inline-flex items-center gap-2 bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Slot Assignments"}</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SLOT_LABELS.map((slot) => {
            const url = media[slot.key] || "";
            return (
              <div
                key={slot.key}
                className="border border-navy/12 bg-ivory/25 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-navy">
                      {slot.label}
                    </p>
                    <p className="text-[11px] text-muted mt-0.5">
                      {slot.description}
                    </p>
                  </div>
                  {url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={url}
                      alt={slot.label}
                      className="h-12 w-16 object-cover border border-navy/15 bg-navy shrink-0"
                    />
                  )}
                </div>

                <input
                  type="text"
                  value={url}
                  onChange={(e) =>
                    setMedia({ ...media, [slot.key]: e.target.value })
                  }
                  placeholder="/media/nayayam/... or https://...blob.vercel-storage.com/..."
                  className="w-full border border-navy/20 bg-white px-3 py-2 text-xs font-mono text-navy focus:border-gold focus:outline-none"
                />
              </div>
            );
          })}
        </div>
      </AdminCard>

      {/* Media Gallery */}
      <AdminCard
        title={`Uploaded Blob Gallery (${blobs.length})`}
        subtitle="Click an assignment preset or Copy URL to place any uploaded asset into your pages."
      >
        {blobs.length === 0 ? (
          <div className="border border-dashed border-navy/20 p-10 text-center space-y-2">
            <ImageIcon className="h-7 w-7 text-muted mx-auto" />
            <p className="text-sm text-navy font-medium">
              No Vercel Blob files uploaded yet
            </p>
            <p className="text-xs text-muted">
              Uploaded images will appear here with instant URL copying and
              one-click website slot assignment.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {blobs.map((item) => (
              <div
                key={item.url}
                className="border border-navy/15 bg-ivory/30 flex flex-col justify-between overflow-hidden"
              >
                <div className="aspect-[16/10] bg-navy relative flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.alt || item.label || item.pathname}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="p-4 space-y-3">
                  <div>
                    <p className="text-xs font-medium text-navy truncate">
                      {item.label || item.pathname}
                    </p>
                    <p className="text-[10px] font-mono text-muted truncate">
                      {item.pathname}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <select
                      defaultValue=""
                      onChange={async (e) => {
                        const slotKey = e.target.value as keyof MediaSlots;
                        if (!slotKey) return;
                        const updated = { ...media, [slotKey]: item.url };
                        setMedia(updated);
                        await onSaveMediaSlots(updated);
                        e.target.value = "";
                      }}
                      className="flex-1 border border-navy/20 bg-white px-2 py-1.5 text-[11px] text-navy"
                    >
                      <option value="">Assign to slot...</option>
                      {SLOT_LABELS.map((slot) => (
                        <option key={slot.key} value={slot.key}>
                          {slot.label}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.url)}
                      className="border border-navy/20 bg-white p-1.5 text-navy hover:border-navy cursor-pointer"
                      title="Copy Blob URL"
                    >
                      {copiedUrl === item.url ? (
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.url)}
                      className="border border-red-800/20 bg-white p-1.5 text-red-700 hover:bg-red-50 cursor-pointer"
                      title="Delete from Vercel Blob"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </AdminCard>
    </div>
  );
}
