"use client";

import { useState } from "react";
import { Plus, Save, Trash2, ExternalLink } from "lucide-react";
import type { CmsPracticeArea } from "@/lib/cms-types";
import {
  compareOrderIndex,
  findDuplicateOrderIndex,
  getNextOrderIndex,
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

interface PracticeAreasEditorProps {
  initialItems: CmsPracticeArea[];
  onRefreshNotice: (msg: string) => void;
  onErrorNotice: (msg: string) => void;
}

const EMPTY_AREA: CmsPracticeArea = {
  slug: "",
  index: "",
  title: "",
  shortTitle: "",
  tagline: "",
  summary: "",
  overview: [""],
  scopeItems: [""],
  proceduralApproach: [""],
  relatedSlugs: [],
};

export function PracticeAreasEditor({
  initialItems,
  onRefreshNotice,
  onErrorNotice,
}: PracticeAreasEditorProps) {
  const [items, setItems] = useState<CmsPracticeArea[]>(initialItems);
  const [selectedSlug, setSelectedSlug] = useState<string | "NEW">(
    initialItems[0]?.slug ?? "NEW"
  );
  const [draft, setDraft] = useState<CmsPracticeArea>(
    initialItems[0] ?? { ...EMPTY_AREA, index: "01" }
  );
  const [busy, setBusy] = useState(false);

  const selectItem = (item: CmsPracticeArea) => {
    setSelectedSlug(item.slug);
    setDraft(item);
  };

  const startNew = () => {
    setSelectedSlug("NEW");
    setDraft({
      ...EMPTY_AREA,
      index: getNextOrderIndex(items),
    });
  };

  const duplicateIndexOwner = findDuplicateOrderIndex(
    items,
    draft.index,
    selectedSlug === "NEW" ? undefined : selectedSlug
  );

  const handleSave = async () => {
    onErrorNotice("");

    const trimmedTitle = draft.title.trim();
    const trimmedIndex = draft.index.trim();
    const trimmedSlug = draft.slug.trim();

    if (trimmedTitle.length < 2 || trimmedTitle.length > 120) {
      onErrorNotice("Practice area title must be between 2 and 120 characters.");
      return;
    }

    const candidateSlug = trimmedSlug
      ? selectedSlug === "NEW"
        ? slugify(trimmedSlug)
        : trimmedSlug.toLowerCase()
      : slugify(trimmedTitle);
    if (!isValidSlug(candidateSlug)) {
      onErrorNotice(
        "URL slug must contain lowercase letters, numbers, and hyphens only."
      );
      return;
    }

    if (trimmedIndex) {
      const normalized = normalizeOrderIndex(trimmedIndex);
      if (!normalized) {
        onErrorNotice(
          "Display order index must be a positive whole number between 1 and 9999 (e.g. 01, 02)."
        );
        return;
      }
      if (duplicateIndexOwner) {
        onErrorNotice(
          `Display order index "${normalized}" is already assigned to "${duplicateIndexOwner.title}". Please choose a different index.`
        );
        return;
      }
    } else if (selectedSlug !== "NEW") {
      onErrorNotice("Display order index is required.");
      return;
    }

    setBusy(true);
    try {
      const isNew = selectedSlug === "NEW";
      const url = isNew
        ? "/api/admin/practice-areas"
        : `/api/admin/practice-areas/${encodeURIComponent(selectedSlug)}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = (await res.json()) as {
        item?: CmsPracticeArea;
        error?: string;
      };
      if (!res.ok || !data.item) {
        onErrorNotice(data.error || "Failed to save practice area.");
        setBusy(false);
        return;
      }

      if (isNew) {
        setItems((prev) =>
          [...prev, data.item!].sort((a, b) =>
            compareOrderIndex(a, b, a.title, b.title)
          )
        );
      } else {
        setItems((prev) =>
          prev
            .map((p) => (p.slug === selectedSlug ? data.item! : p))
            .sort((a, b) => compareOrderIndex(a, b, a.title, b.title))
        );
      }
      setSelectedSlug(data.item.slug);
      setDraft(data.item);
      onRefreshNotice(`Saved practice area "${data.item.title}".`);
    } catch {
      onErrorNotice("Network error while saving practice area.");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (selectedSlug === "NEW") return;
    if (
      !window.confirm(
        `Delete practice area "${draft.title}"? This will remove /practice-areas/${selectedSlug} from the public site.`
      )
    ) {
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(
        `/api/admin/practice-areas/${encodeURIComponent(selectedSlug)}`,
        { method: "DELETE" }
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onErrorNotice(data.error || "Failed to delete practice area.");
        setBusy(false);
        return;
      }
      const remaining = items.filter((p) => p.slug !== selectedSlug);
      setItems(remaining);
      if (remaining[0]) {
        selectItem(remaining[0]);
      } else {
        startNew();
      }
      onRefreshNotice("Deleted practice area.");
    } catch {
      onErrorNotice("Network error while deleting practice area.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* List Sidebar */}
      <div className="lg:col-span-4 border border-navy/15 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-navy/10 pb-3">
          <h3 className="font-serif text-xl text-navy">
            Practice Areas ({items.length})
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

        <div className="space-y-1.5 max-h-[260px] lg:max-h-[540px] overflow-y-auto pr-1">
          {items.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => selectItem(item)}
              className={`w-full text-left px-3 py-2.5 border text-sm transition-colors cursor-pointer ${
                selectedSlug === item.slug
                  ? "border-gold bg-navy text-ivory"
                  : "border-navy/10 bg-ivory/40 text-navy hover:border-gold"
              }`}
            >
              <span
                className={`font-mono text-[10px] mr-2 ${
                  selectedSlug === item.slug
                    ? "text-gold"
                    : "text-gold-accessible"
                }`}
              >
                {item.index}
              </span>
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Editor Panel */}
      <div className="lg:col-span-8">
        <AdminCard
          title={
            selectedSlug === "NEW"
              ? "Create New Practice Area"
              : `Edit: ${draft.title}`
          }
          subtitle={
            selectedSlug === "NEW"
              ? "Define title, slug and detailed scope."
              : `/practice-areas/${draft.slug}`
          }
          action={
            <div className="flex flex-wrap gap-2">
              {selectedSlug !== "NEW" && (
                <>
                  <a
                    href={`/practice-areas/${selectedSlug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-navy/25 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-navy"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Preview</span>
                  </a>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleDelete}
                    className="inline-flex items-center gap-1.5 border border-red-800/30 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </>
              )}
              <button
                type="button"
                disabled={busy}
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 bg-navy px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-ivory hover:bg-navy-elevated cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{busy ? "Saving..." : "Save"}</span>
              </button>
            </div>
          }
        >
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Field
                label="Display Order Index *"
                value={draft.index}
                onChange={(index) => setDraft({ ...draft, index })}
                placeholder="01"
                hint={
                  duplicateIndexOwner
                    ? `Duplicate index: already assigned to ${duplicateIndexOwner.title}.`
                    : "Unique positive number (e.g. 01, 02)."
                }
              />
              <Field
                label="Title *"
                value={draft.title}
                onChange={(title) => setDraft({ ...draft, title })}
              />
              <Field
                label="Short Title"
                value={draft.shortTitle}
                onChange={(shortTitle) => setDraft({ ...draft, shortTitle })}
              />
            </div>

            <Field
              label="URL Slug"
              value={draft.slug}
              onChange={(slug) => setDraft({ ...draft, slug })}
              placeholder="auto-generated-from-title-if-blank"
              hint="Lowercase letters, numbers and hyphens only."
            />

            <Field
              label="Tagline"
              value={draft.tagline}
              onChange={(tagline) => setDraft({ ...draft, tagline })}
            />

            <TextAreaField
              label="Card Summary"
              value={draft.summary}
              onChange={(summary) => setDraft({ ...draft, summary })}
              rows={2}
            />

            <StringListEditor
              label="Overview Paragraphs"
              items={draft.overview}
              onChange={(overview) => setDraft({ ...draft, overview })}
              addLabel="Add Paragraph"
              multiline
            />

            <StringListEditor
              label="Scope of Matters Undertaken"
              items={draft.scopeItems}
              onChange={(scopeItems) => setDraft({ ...draft, scopeItems })}
              addLabel="Add Scope Item"
            />

            <StringListEditor
              label="Analytical & Procedural Approach"
              items={draft.proceduralApproach}
              onChange={(proceduralApproach) =>
                setDraft({ ...draft, proceduralApproach })
              }
              addLabel="Add Approach Step"
              multiline
            />

            <StringListEditor
              label="Related Practice Area Slugs"
              items={draft.relatedSlugs}
              onChange={(relatedSlugs) => setDraft({ ...draft, relatedSlugs })}
              addLabel="Add Related Slug"
            />
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
