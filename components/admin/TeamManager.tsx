"use client";

import { useState, type ChangeEvent } from "react";
import {
  Plus,
  Save,
  Trash2,
  ExternalLink,
  UploadCloud,
  Loader2,
  X,
} from "lucide-react";
import type {
  CmsMediaRecord,
  CmsPracticeArea,
  CmsTeamMember,
} from "@/lib/cms-types";
import type { BlobConfigStatus } from "@/lib/blob";
import { uploadAdminMediaFile } from "@/lib/client-upload";
import {
  compareOrderIndex,
  findDuplicateOrderIndex,
  getNextOrderIndex,
  isValidAssetUrl,
  isValidSlug,
  normalizeOrderIndex,
  slugify,
} from "@/lib/validation";
import {
  AdminCard,
  Field,
  TextAreaField,
  StringListEditor,
} from "@/components/admin/AdminHelpers";

interface TeamManagerProps {
  initialItems: CmsTeamMember[];
  practiceAreas: CmsPracticeArea[];
  mediaBlobs: CmsMediaRecord[];
  blobStatus: BlobConfigStatus;
  onRefreshNotice: (msg: string) => void;
  onErrorNotice: (msg: string) => void;
}

const EMPTY_MEMBER: CmsTeamMember = {
  slug: "",
  index: "",
  name: "",
  title: "",
  photoUrl: "",
  practiceAreas: [],
  intro: "",
};

export function TeamManager({
  initialItems,
  practiceAreas,
  mediaBlobs,
  blobStatus,
  onRefreshNotice,
  onErrorNotice,
}: TeamManagerProps) {
  const [items, setItems] = useState<CmsTeamMember[]>(initialItems);
  const [blobs, setBlobs] = useState<CmsMediaRecord[]>(mediaBlobs);
  const [selectedSlug, setSelectedSlug] = useState<string | "NEW">(
    initialItems[0]?.slug ?? "NEW"
  );
  const [draft, setDraft] = useState<CmsTeamMember>(
    initialItems[0] ?? { ...EMPTY_MEMBER, index: "01" }
  );
  const [busy, setBusy] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadStatusMsg, setUploadStatusMsg] = useState<string | null>(null);

  const selectItem = (item: CmsTeamMember) => {
    setSelectedSlug(item.slug);
    setDraft(item);
    setUploadStatusMsg(null);
  };

  const startNew = () => {
    setSelectedSlug("NEW");
    setDraft({
      ...EMPTY_MEMBER,
      index: getNextOrderIndex(items),
    });
    setUploadStatusMsg(null);
  };

  const handlePhotoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    onErrorNotice("");
    setUploadStatusMsg(null);
    setUploadingPhoto(true);
    setUploadProgress(0);

    try {
      const item = await uploadAdminMediaFile(file, {
        folder: "nayayam-team",
        label: draft.name.trim() || file.name,
        alt: draft.name.trim() || file.name,
        blobStatus,
        existingBlobs: blobs,
        onProgress: setUploadProgress,
      });

      setBlobs((prev) => [item, ...prev]);
      setDraft((prev) => ({ ...prev, photoUrl: item.url }));
      setUploadStatusMsg(
        "Photo uploaded to Vercel Blob. Click Save Member to publish changes."
      );
    } catch (err) {
      onErrorNotice(
        err instanceof Error ? err.message : "Failed to upload portrait image."
      );
    } finally {
      e.target.value = "";
      setUploadProgress(null);
      setUploadingPhoto(false);
    }
  };

  const toggleSuggestedArea = (areaTitle: string) => {
    const exists = draft.practiceAreas.some(
      (p) => p.toLowerCase() === areaTitle.toLowerCase()
    );
    const next = exists
      ? draft.practiceAreas.filter(
          (p) => p.toLowerCase() !== areaTitle.toLowerCase()
        )
      : [...draft.practiceAreas, areaTitle];
    setDraft({ ...draft, practiceAreas: next });
  };

  const duplicateIndexOwner = findDuplicateOrderIndex(
    items,
    draft.index,
    selectedSlug === "NEW" ? undefined : selectedSlug
  );

  const handleSave = async () => {
    onErrorNotice("");

    const trimmedName = draft.name.trim();
    const trimmedTitle = draft.title.trim();
    const trimmedIntro = draft.intro.trim();
    const trimmedPhotoUrl = draft.photoUrl.trim();
    const trimmedIndex = draft.index.trim();

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      onErrorNotice("Member full name must be between 2 and 120 characters.");
      return;
    }
    if (trimmedTitle.length < 2 || trimmedTitle.length > 120) {
      onErrorNotice("Role / title must be between 2 and 120 characters.");
      return;
    }
    if (!trimmedIntro) {
      onErrorNotice("Short intro paragraph is required.");
      return;
    }
    if (trimmedPhotoUrl && !isValidAssetUrl(trimmedPhotoUrl)) {
      onErrorNotice(
        "Portrait Photo URL must be a valid relative path (/...) or http(s) URL."
      );
      return;
    }

    if (trimmedIndex) {
      const normalized = normalizeOrderIndex(trimmedIndex);
      if (!normalized) {
        onErrorNotice(
          "Order index must be a positive whole number between 1 and 9999 (e.g. 01, 02)."
        );
        return;
      }
      if (duplicateIndexOwner) {
        onErrorNotice(
          `Order index "${normalized}" is already assigned to "${duplicateIndexOwner.name}". Please choose a different index.`
        );
        return;
      }
    } else if (selectedSlug !== "NEW") {
      onErrorNotice("Order index is required.");
      return;
    }

    if (selectedSlug === "NEW") {
      const candidateSlug = draft.slug.trim()
        ? slugify(draft.slug)
        : slugify(trimmedName);
      if (!isValidSlug(candidateSlug)) {
        onErrorNotice(
          "URL slug must contain lowercase letters, numbers, and hyphens only."
        );
        return;
      }
      if (items.some((m) => m.slug === candidateSlug)) {
        onErrorNotice(
          `A team member with slug "${candidateSlug}" already exists.`
        );
        return;
      }
    }

    setBusy(true);
    try {
      const isNew = selectedSlug === "NEW";
      const url = isNew
        ? "/api/admin/team"
        : `/api/admin/team/${encodeURIComponent(selectedSlug)}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = (await res.json()) as {
        item?: CmsTeamMember;
        error?: string;
      };
      if (!res.ok || !data.item) {
        onErrorNotice(data.error || "Failed to save team member.");
        setBusy(false);
        return;
      }

      if (isNew) {
        setItems((prev) =>
          [...prev, data.item!].sort((a, b) =>
            compareOrderIndex(a, b, a.name, b.name)
          )
        );
      } else {
        setItems((prev) =>
          prev
            .map((m) => (m.slug === selectedSlug ? data.item! : m))
            .sort((a, b) => compareOrderIndex(a, b, a.name, b.name))
        );
      }
      setSelectedSlug(data.item.slug);
      setDraft(data.item);
      setUploadStatusMsg(null);
      onRefreshNotice(`Saved team profile for "${data.item.name}".`);
    } catch {
      onErrorNotice("Network error while saving team member.");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (selectedSlug === "NEW") return;
    if (
      !window.confirm(
        `Remove team profile "${draft.name}"? This immediately removes it from /team and the homepage.`
      )
    ) {
      return;
    }

    setBusy(true);
    onErrorNotice("");
    try {
      const res = await fetch(
        `/api/admin/team/${encodeURIComponent(selectedSlug)}`,
        { method: "DELETE" }
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onErrorNotice(data.error || "Failed to delete team member.");
        setBusy(false);
        return;
      }

      const next = items.filter((m) => m.slug !== selectedSlug);
      setItems(next);
      if (next[0]) {
        setSelectedSlug(next[0].slug);
        setDraft(next[0]);
      } else {
        startNew();
      }
      onRefreshNotice(`Removed team profile "${draft.name}".`);
    } catch {
      onErrorNotice("Network error while deleting team member.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left List */}
      <div className="lg:col-span-4 border border-navy/15 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-navy/10 pb-3">
          <h3 className="font-serif text-xl text-navy">
            Team Members ({items.length})
          </h3>
          <button
            type="button"
            onClick={startNew}
            className="inline-flex items-center gap-1 bg-navy px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-ivory hover:bg-navy-elevated cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New</span>
          </button>
        </div>

        <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1">
          {items.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => selectItem(item)}
              className={`w-full text-left px-3.5 py-2.5 border transition-colors cursor-pointer ${
                selectedSlug === item.slug
                  ? "border-gold bg-navy text-ivory"
                  : "border-navy/12 bg-ivory/40 text-navy hover:border-navy/40"
              }`}
            >
              <span
                className={`text-[10px] font-mono mr-2 ${
                  selectedSlug === item.slug
                    ? "text-gold"
                    : "text-gold-accessible"
                }`}
              >
                {item.index}
              </span>
              <span className="text-sm font-medium">{item.name}</span>
              <span
                className={`block text-[11px] truncate ${
                  selectedSlug === item.slug ? "text-ivory/70" : "text-muted"
                }`}
              >
                {item.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right Editor */}
      <div className="lg:col-span-8">
        <AdminCard
          title={
            selectedSlug === "NEW"
              ? "Add Team Member"
              : `Edit: ${draft.name || selectedSlug}`
          }
          subtitle="Manage member name, portrait photo, title, practice areas, and short intro shown on /team."
          action={
            <div className="flex flex-wrap gap-2">
              <a
                href="/team"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-navy/25 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-navy"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>View /team</span>
              </a>
              {selectedSlug !== "NEW" && (
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={busy}
                  className="inline-flex items-center gap-1.5 border border-red-800/30 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-red-800 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleSave}
                disabled={busy}
                className="inline-flex items-center gap-1.5 bg-navy px-5 py-2 text-xs uppercase tracking-[0.16em] text-ivory hover:bg-navy-elevated cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{busy ? "Saving..." : "Save Member"}</span>
              </button>
            </div>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
            <Field
              label="Order Index *"
              value={draft.index}
              onChange={(v) => setDraft({ ...draft, index: v })}
              placeholder="01"
              hint={
                duplicateIndexOwner
                  ? `Duplicate index: already used by ${duplicateIndexOwner.name}.`
                  : "Unique positive number (e.g. 01, 02)."
              }
            />
            <div className="sm:col-span-3">
              <Field
                label="Full Name *"
                value={draft.name}
                onChange={(v) => setDraft({ ...draft, name: v })}
                placeholder="Advocate Name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field
              label="Title / Role *"
              value={draft.title}
              onChange={(v) => setDraft({ ...draft, title: v })}
              placeholder="e.g. Associate Advocate"
            />
            <Field
              label="URL Slug"
              value={draft.slug}
              disabled={selectedSlug !== "NEW"}
              onChange={(v) => setDraft({ ...draft, slug: v })}
              placeholder="auto-generated-from-name"
              hint={
                selectedSlug === "NEW"
                  ? "Optional — auto-generated from name if blank."
                  : "Slug locked once created."
              }
            />
          </div>

          {/* Direct Portrait Upload + Preview + URL/Library Picker */}
          <div className="border border-navy/15 bg-ivory/35 p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-gold/40 bg-navy flex items-center justify-center text-gold font-serif text-lg">
                {draft.photoUrl?.trim() ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={draft.photoUrl.trim()}
                    alt={draft.name || "Team portrait preview"}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <span>
                    {(draft.name.trim() || "NY")
                      .split(/\s+/)
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-2.5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-navy">
                  Portrait Photograph
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <label
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
                      blobStatus.canUploadServerSide && !uploadingPhoto
                        ? "bg-navy text-ivory hover:bg-navy-elevated cursor-pointer"
                        : "bg-navy/35 text-ivory/80 cursor-not-allowed"
                    }`}
                  >
                    {uploadingPhoto ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <UploadCloud className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {uploadingPhoto
                        ? uploadProgress !== null
                          ? `Uploading (${uploadProgress}%)...`
                          : "Uploading..."
                        : "Upload Portrait Image"}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      disabled={uploadingPhoto || !blobStatus.canUploadServerSide}
                      onChange={handlePhotoUpload}
                      className="sr-only"
                    />
                  </label>

                  {draft.photoUrl?.trim() && (
                    <button
                      type="button"
                      onClick={() => {
                        setDraft({ ...draft, photoUrl: "" });
                        setUploadStatusMsg(null);
                      }}
                      className="inline-flex items-center gap-1 border border-navy/25 bg-white px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-red-800 hover:text-red-800 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Clear Photo</span>
                    </button>
                  )}
                </div>

                {!blobStatus.canUploadServerSide && (
                  <p className="text-[11px] text-amber-800">
                    {blobStatus.configError ||
                      'Direct upload requires Vercel OIDC ("npx vercel link && npx vercel env pull") or a matching BLOB_READ_WRITE_TOKEN (you can still paste a URL below).'}
                  </p>
                )}

                {uploadStatusMsg && (
                  <p className="text-[11px] text-emerald-800 font-medium">
                    {uploadStatusMsg}
                  </p>
                )}
              </div>
            </div>

            <Field
              label="Portrait Photo URL"
              value={draft.photoUrl}
              onChange={(v) => setDraft({ ...draft, photoUrl: v })}
              placeholder="/media/... or https://... or /images/..."
            />

            {blobs.length > 0 && (
              <div>
                <label className="block text-[10px] uppercase tracking-[0.16em] text-muted mb-1">
                  Or Select Existing Uploaded Image
                </label>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      setDraft({ ...draft, photoUrl: e.target.value });
                    }
                  }}
                  className="w-full border border-navy/20 bg-white px-3 py-2 text-xs text-navy focus:border-gold focus:outline-none"
                >
                  <option value="">Choose an uploaded image...</option>
                  {blobs.map((blob) => (
                    <option key={blob.url} value={blob.url}>
                      {blob.label || blob.pathname} ({blob.url})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <TextAreaField
            label="Short Intro Paragraph *"
            rows={4}
            value={draft.intro}
            onChange={(v) => setDraft({ ...draft, intro: v })}
            placeholder="Concise introduction describing legal background and focus areas (shown on /team, omitted from compact homepage cards)."
          />

          {practiceAreas.length > 0 && (
            <div className="space-y-2 border-t border-navy/10 pt-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-navy">
                Quick-Toggle Firm Practice Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {practiceAreas.map((area) => {
                  const selected = draft.practiceAreas.some(
                    (p) => p.toLowerCase() === area.title.toLowerCase()
                  );
                  return (
                    <button
                      key={area.slug}
                      type="button"
                      onClick={() => toggleSuggestedArea(area.title)}
                      className={`border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                        selected
                          ? "border-navy bg-navy text-ivory"
                          : "border-navy/20 bg-ivory/40 text-navy hover:border-navy"
                      }`}
                    >
                      {area.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <StringListEditor
            label="Selected / Custom Practice Areas"
            items={draft.practiceAreas}
            onChange={(next) => setDraft({ ...draft, practiceAreas: next })}
            addLabel="Add Practice Area"
          />
        </AdminCard>
      </div>
    </div>
  );
}
