"use client";

import { useState } from "react";
import { Plus, Save, Trash2, ExternalLink } from "lucide-react";
import { INSIGHT_CATEGORIES, type InsightCategory } from "@/data/insights";
import type { CmsInsightArticle, CmsPracticeArea } from "@/lib/cms-types";
import { isValidIsoDate, isValidSlug, slugify } from "@/lib/validation";
import {
  AdminCard,
  Field,
  TextAreaField,
  StringListEditor,
} from "@/components/admin/AdminHelpers";

interface InsightsEditorProps {
  initialItems: CmsInsightArticle[];
  practiceAreas: CmsPracticeArea[];
  defaultAuthor?: string;
  defaultAuthorDesignation?: string;
  onRefreshNotice: (msg: string) => void;
  onErrorNotice: (msg: string) => void;
}

function makeEmptyInsight(
  defaults: {
    author?: string;
    authorDesignation?: string;
    practiceAreaSlug?: string;
    publicationDate?: string;
  } = {}
): CmsInsightArticle {
  return {
    slug: "",
    isSampleTemplate: false,
    sampleLabel: "SAMPLE DEMONSTRATION TEMPLATE — NOT GENUINE LEGAL RESEARCH",
    title: "",
    subtitle: "",
    author: defaults.author || "",
    authorDesignation: defaults.authorDesignation || "",
    publicationDate: defaults.publicationDate || "2026-12-27",
    readingTime: "5 min read",
    category: "Legal Commentary",
    practiceAreaSlug: defaults.practiceAreaSlug || "",
    relevantStatute: "",
    caseName: "",
    citation: "",
    court: "",
    facts: [""],
    issues: [""],
    arguments: [],
    judicialReasoning: [""],
    decision: "",
    legalSignificance: [""],
    relatedJudgments: [],
    referencesAndSources: [""],
    relatedSlugs: [],
  };
}

export function InsightsEditor({
  initialItems,
  practiceAreas,
  defaultAuthor = "",
  defaultAuthorDesignation = "",
  onRefreshNotice,
  onErrorNotice,
}: InsightsEditorProps) {
  const defaultPracticeSlug = practiceAreas[0]?.slug ?? "";
  const [items, setItems] = useState<CmsInsightArticle[]>(initialItems);
  const [selectedSlug, setSelectedSlug] = useState<string | "NEW">(
    initialItems[0]?.slug ?? "NEW"
  );
  const [draft, setDraft] = useState<CmsInsightArticle>(
    initialItems[0] ??
      makeEmptyInsight({
        author: defaultAuthor,
        authorDesignation: defaultAuthorDesignation,
        practiceAreaSlug: defaultPracticeSlug,
      })
  );
  const [busy, setBusy] = useState(false);

  const selectItem = (item: CmsInsightArticle) => {
    setSelectedSlug(item.slug);
    setDraft(item);
  };

  const startNew = () => {
    setSelectedSlug("NEW");
    setDraft(
      makeEmptyInsight({
        author: defaultAuthor,
        authorDesignation: defaultAuthorDesignation,
        practiceAreaSlug: defaultPracticeSlug,
        publicationDate: new Date().toISOString().slice(0, 10),
      })
    );
  };

  const handleSave = async () => {
    onErrorNotice("");

    const trimmedTitle = draft.title.trim();
    const trimmedSlug = draft.slug.trim();
    const pubDate = draft.publicationDate.trim();

    if (trimmedTitle.length < 3 || trimmedTitle.length > 220) {
      onErrorNotice("Article title must be between 3 and 220 characters.");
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
    if (!isValidIsoDate(pubDate)) {
      onErrorNotice(
        "Publication date must be a valid calendar date (YYYY-MM-DD)."
      );
      return;
    }

    setBusy(true);
    try {
      const isNew = selectedSlug === "NEW";
      const url = isNew
        ? "/api/admin/insights"
        : `/api/admin/insights/${encodeURIComponent(selectedSlug)}`;
      const res = await fetch(url, {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = (await res.json()) as {
        item?: CmsInsightArticle;
        error?: string;
      };
      if (!res.ok || !data.item) {
        onErrorNotice(data.error || "Failed to save insight.");
        setBusy(false);
        return;
      }

      if (isNew) {
        setItems((prev) => [data.item!, ...prev]);
      } else {
        setItems((prev) =>
          prev.map((p) => (p.slug === selectedSlug ? data.item! : p))
        );
      }
      setSelectedSlug(data.item.slug);
      setDraft(data.item);
      onRefreshNotice(`Saved insight "${data.item.title}".`);
    } catch {
      onErrorNotice("Network error while saving insight.");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (selectedSlug === "NEW") return;
    if (
      !window.confirm(
        `Delete insight article "${draft.title}"? This removes /insights/${selectedSlug} from the website.`
      )
    ) {
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(
        `/api/admin/insights/${encodeURIComponent(selectedSlug)}`,
        { method: "DELETE" }
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onErrorNotice(data.error || "Failed to delete insight.");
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
      onRefreshNotice("Deleted insight article.");
    } catch {
      onErrorNotice("Network error while deleting insight.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Sidebar List */}
      <div className="lg:col-span-4 border border-navy/15 bg-white p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-navy/10 pb-3">
          <h3 className="font-serif text-xl text-navy">
            Insights ({items.length})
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

        <div className="space-y-2 max-h-[260px] lg:max-h-[560px] overflow-y-auto pr-1">
          {items.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => selectItem(item)}
              className={`w-full text-left p-3 border text-sm transition-colors cursor-pointer ${
                selectedSlug === item.slug
                  ? "border-gold bg-navy text-ivory"
                  : "border-navy/10 bg-ivory/40 text-navy hover:border-gold"
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em]">
                <span
                  className={
                    selectedSlug === item.slug
                      ? "text-gold"
                      : "text-gold-accessible"
                  }
                >
                  {item.category}
                </span>
                {item.isSampleTemplate && (
                  <span className="bg-amber-100 text-amber-900 px-1.5 py-0.5 text-[9px]">
                    Sample
                  </span>
                )}
              </div>
              <p className="mt-1 font-medium leading-snug line-clamp-2">
                {item.title}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Article Editor */}
      <div className="lg:col-span-8">
        <AdminCard
          title={
            selectedSlug === "NEW"
              ? "Publish New Legal Insight"
              : "Edit Legal Insight"
          }
          subtitle={
            selectedSlug === "NEW"
              ? "Author structured judgment notes or legislative commentary."
              : `/insights/${draft.slug}`
          }
          action={
            <div className="flex flex-wrap gap-2">
              {selectedSlug !== "NEW" && (
                <>
                  <a
                    href={`/insights/${selectedSlug}`}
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
                <span>{busy ? "Saving..." : "Save Article"}</span>
              </button>
            </div>
          }
        >
          <div className="space-y-5">
            <label className="flex items-center gap-3 border border-navy/15 bg-ivory/40 px-4 py-3 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={draft.isSampleTemplate}
                onChange={(e) =>
                  setDraft({ ...draft, isSampleTemplate: e.target.checked })
                }
                className="h-4 w-4 accent-navy"
              />
              <span className="text-navy font-medium">
                Mark as Sample Demonstration Template (uncheck for genuine
                published articles)
              </span>
            </label>

            <Field
              label="Article Title *"
              value={draft.title}
              onChange={(title) => setDraft({ ...draft, title })}
            />

            <Field
              label="URL Slug"
              value={draft.slug}
              onChange={(slug) => setDraft({ ...draft, slug })}
              placeholder="auto-generated-from-title-if-blank"
            />

            <TextAreaField
              label="Subtitle / Abstract"
              value={draft.subtitle}
              onChange={(subtitle) => setDraft({ ...draft, subtitle })}
              rows={2}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-1.5">
                  Category
                </label>
                <select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      category: e.target.value as InsightCategory,
                    })
                  }
                  className="w-full border border-navy/20 bg-ivory/35 px-3.5 py-2.5 text-sm text-navy"
                >
                  {INSIGHT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-1.5">
                  Related Practice Area
                </label>
                <select
                  value={draft.practiceAreaSlug}
                  onChange={(e) =>
                    setDraft({ ...draft, practiceAreaSlug: e.target.value })
                  }
                  className="w-full border border-navy/20 bg-ivory/35 px-3.5 py-2.5 text-sm text-navy"
                >
                  {practiceAreas.map((area) => (
                    <option key={area.slug} value={area.slug}>
                      {area.title}
                    </option>
                  ))}
                </select>
              </div>

              <Field
                label="Author"
                value={draft.author}
                onChange={(author) => setDraft({ ...draft, author })}
              />
              <Field
                label="Author Designation"
                value={draft.authorDesignation}
                onChange={(authorDesignation) =>
                  setDraft({ ...draft, authorDesignation })
                }
              />
              <Field
                label="Publication Date (YYYY-MM-DD)"
                type="date"
                value={draft.publicationDate}
                onChange={(publicationDate) =>
                  setDraft({ ...draft, publicationDate })
                }
              />
              <Field
                label="Reading Time"
                value={draft.readingTime}
                onChange={(readingTime) => setDraft({ ...draft, readingTime })}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-navy/10 pt-5">
              <Field
                label="Case Name"
                value={draft.caseName}
                onChange={(caseName) => setDraft({ ...draft, caseName })}
              />
              <Field
                label="Citation"
                value={draft.citation}
                onChange={(citation) => setDraft({ ...draft, citation })}
              />
              <Field
                label="Court / Forum"
                value={draft.court}
                onChange={(court) => setDraft({ ...draft, court })}
              />
              <Field
                label="Relevant Statute"
                value={draft.relevantStatute}
                onChange={(relevantStatute) =>
                  setDraft({ ...draft, relevantStatute })
                }
              />
            </div>

            <StringListEditor
              label="Facts"
              items={draft.facts}
              onChange={(facts) => setDraft({ ...draft, facts })}
              addLabel="Add Paragraph"
              multiline
            />
            <StringListEditor
              label="Issues"
              items={draft.issues}
              onChange={(issues) => setDraft({ ...draft, issues })}
              addLabel="Add Issue"
              multiline
            />
            <StringListEditor
              label="Arguments (Optional)"
              items={draft.arguments ?? []}
              onChange={(args) => setDraft({ ...draft, arguments: args })}
              addLabel="Add Argument"
              multiline
            />
            <StringListEditor
              label="Judicial Reasoning"
              items={draft.judicialReasoning}
              onChange={(judicialReasoning) =>
                setDraft({ ...draft, judicialReasoning })
              }
              addLabel="Add Reasoning Paragraph"
              multiline
            />
            <TextAreaField
              label="Decision / Operative Conclusion"
              value={draft.decision}
              onChange={(decision) => setDraft({ ...draft, decision })}
              rows={3}
            />
            <StringListEditor
              label="Legal Significance"
              items={draft.legalSignificance}
              onChange={(legalSignificance) =>
                setDraft({ ...draft, legalSignificance })
              }
              addLabel="Add Point"
              multiline
            />
            <StringListEditor
              label="Related Judgments"
              items={draft.relatedJudgments}
              onChange={(relatedJudgments) =>
                setDraft({ ...draft, relatedJudgments })
              }
              addLabel="Add Judgment"
            />
            <StringListEditor
              label="References & Sources"
              items={draft.referencesAndSources}
              onChange={(referencesAndSources) =>
                setDraft({ ...draft, referencesAndSources })
              }
              addLabel="Add Reference"
            />
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
