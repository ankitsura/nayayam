"use client";

import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import type { SiteContentDocument } from "@/lib/cms-types";
import {
  AdminCard,
  Field,
  TextAreaField,
  StringListEditor,
} from "@/components/admin/AdminHelpers";

interface AboutFounderEditorProps {
  site: SiteContentDocument;
  saving: boolean;
  onSaveAboutAndFounder: (payload: {
    about: SiteContentDocument["about"];
    founder: SiteContentDocument["founder"];
  }) => Promise<void>;
  onErrorNotice?: (msg: string) => void;
}

export function AboutFounderEditor({
  site,
  saving,
  onSaveAboutAndFounder,
  onErrorNotice,
}: AboutFounderEditorProps) {
  const [about, setAbout] = useState<SiteContentDocument["about"]>(site.about);
  const [founder, setFounder] = useState<SiteContentDocument["founder"]>(
    site.founder
  );

  const handleSave = () => {
    onErrorNotice?.("");
    if (about.sections.some((sec) => !sec.title.trim())) {
      onErrorNotice?.("Every About Us section must have a title.");
      return;
    }
    if (
      !founder.name.trim() ||
      !founder.designation.trim() ||
      !founder.roleTitle.trim()
    ) {
      onErrorNotice?.(
        "Founder name, designation, and role title are required."
      );
      return;
    }
    if (founder.qualifications.some((q) => !q.degree.trim())) {
      onErrorNotice?.("Each academic qualification requires a degree title.");
      return;
    }
    if (founder.journeyTimeline.some((j) => !j.title.trim())) {
      onErrorNotice?.("Each progression milestone requires a title.");
      return;
    }
    onSaveAboutAndFounder({ about, founder });
  };

  return (
    <div className="space-y-8">
      <AdminCard
        title="About Us Page Content"
        subtitle="Manage the opening statement and institutional sections on /about."
        action={
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-2 bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save About & Founder"}</span>
          </button>
        }
      >
        <div className="space-y-6">
          <StringListEditor
            label="Opening Statement Paragraphs"
            items={about.lead}
            onChange={(lead) => setAbout({ ...about, lead })}
            addLabel="Add Lead Paragraph"
            multiline
          />

          <div className="border-t border-navy/10 pt-5 space-y-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-navy">
                Institutional Sections
              </p>
              <button
                type="button"
                onClick={() =>
                  setAbout({
                    ...about,
                    sections: [
                      ...about.sections,
                      {
                        index: String(about.sections.length + 1).padStart(
                          2,
                          "0"
                        ),
                        id: `section-${Date.now()}`,
                        title: "New Section",
                        subtitle: "Section Subtitle",
                        paragraphs: [""],
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 border border-navy/20 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-navy cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>Add Section</span>
              </button>
            </div>

            <div className="space-y-5">
              {about.sections.map((sec, idx) => (
                <div
                  key={sec.id || idx}
                  className="border border-navy/15 bg-ivory/30 p-5 space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-navy/10 pb-2">
                    <span className="font-mono text-xs text-gold-accessible">
                      Section {sec.index}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setAbout({
                          ...about,
                          sections: about.sections.filter((_, i) => i !== idx),
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete Section</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Field
                      label="Index"
                      value={sec.index}
                      onChange={(index) => {
                        const copy = [...about.sections];
                        copy[idx] = { ...sec, index };
                        setAbout({ ...about, sections: copy });
                      }}
                    />
                    <Field
                      label="Title"
                      value={sec.title}
                      onChange={(title) => {
                        const copy = [...about.sections];
                        copy[idx] = { ...sec, title };
                        setAbout({ ...about, sections: copy });
                      }}
                    />
                    <Field
                      label="Subtitle"
                      value={sec.subtitle}
                      onChange={(subtitle) => {
                        const copy = [...about.sections];
                        copy[idx] = { ...sec, subtitle };
                        setAbout({ ...about, sections: copy });
                      }}
                    />
                  </div>

                  <StringListEditor
                    label="Paragraphs"
                    items={sec.paragraphs}
                    onChange={(paragraphs) => {
                      const copy = [...about.sections];
                      copy[idx] = { ...sec, paragraphs };
                      setAbout({ ...about, sections: copy });
                    }}
                    addLabel="Add Paragraph"
                    multiline
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </AdminCard>

      <AdminCard
        title="Founder Profile Content"
        subtitle="Manage the Founder's biography, qualifications and milestone timeline shown on Homepage and /team."
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field
              label="Full Name"
              value={founder.name}
              onChange={(name) => setFounder({ ...founder, name })}
            />
            <Field
              label="Designation"
              value={founder.designation}
              onChange={(designation) => setFounder({ ...founder, designation })}
            />
            <Field
              label="Role Title"
              value={founder.roleTitle}
              onChange={(roleTitle) => setFounder({ ...founder, roleTitle })}
            />
            <Field
              label="Location"
              value={founder.location}
              onChange={(location) => setFounder({ ...founder, location })}
            />
          </div>

          <StringListEditor
            label="Founder Biography Paragraphs"
            items={founder.shortBio}
            onChange={(shortBio) => setFounder({ ...founder, shortBio })}
            addLabel="Add Bio Paragraph"
            multiline
          />

          {/* Qualifications */}
          <div className="border-t border-navy/10 pt-5 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-navy">
                Academic Qualifications
              </p>
              <button
                type="button"
                onClick={() =>
                  setFounder({
                    ...founder,
                    qualifications: [
                      ...founder.qualifications,
                      { degree: "", detail: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 border border-navy/20 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-navy cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>Add Qualification</span>
              </button>
            </div>
            <div className="space-y-3">
              {founder.qualifications.map((q, idx) => (
                <div
                  key={idx}
                  className="border border-navy/15 bg-ivory/30 p-4 space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-navy">
                      Qualification {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFounder({
                          ...founder,
                          qualifications: founder.qualifications.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-xs text-red-700 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <Field
                    label="Degree"
                    value={q.degree}
                    onChange={(degree) => {
                      const copy = [...founder.qualifications];
                      copy[idx] = { ...q, degree };
                      setFounder({ ...founder, qualifications: copy });
                    }}
                  />
                  <TextAreaField
                    label="Description"
                    value={q.detail}
                    onChange={(detail) => {
                      const copy = [...founder.qualifications];
                      copy[idx] = { ...q, detail };
                      setFounder({ ...founder, qualifications: copy });
                    }}
                    rows={2}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Journey Timeline */}
          <div className="border-t border-navy/10 pt-5 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-navy">
                Professional Progression Timeline
              </p>
              <button
                type="button"
                onClick={() =>
                  setFounder({
                    ...founder,
                    journeyTimeline: [
                      ...founder.journeyTimeline,
                      { phase: "", title: "", context: "", description: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 border border-navy/20 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-navy cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>Add Milestone</span>
              </button>
            </div>
            <div className="space-y-3">
              {founder.journeyTimeline.map((stage, idx) => (
                <div
                  key={idx}
                  className="border border-navy/15 bg-ivory/30 p-4 space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-navy">
                      Milestone {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFounder({
                          ...founder,
                          journeyTimeline: founder.journeyTimeline.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-xs text-red-700 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <Field
                      label="Phase Eyebrow"
                      value={stage.phase}
                      onChange={(phase) => {
                        const copy = [...founder.journeyTimeline];
                        copy[idx] = { ...stage, phase };
                        setFounder({ ...founder, journeyTimeline: copy });
                      }}
                    />
                    <Field
                      label="Title"
                      value={stage.title}
                      onChange={(title) => {
                        const copy = [...founder.journeyTimeline];
                        copy[idx] = { ...stage, title };
                        setFounder({ ...founder, journeyTimeline: copy });
                      }}
                    />
                    <Field
                      label="Context Subtitle"
                      value={stage.context}
                      onChange={(context) => {
                        const copy = [...founder.journeyTimeline];
                        copy[idx] = { ...stage, context };
                        setFounder({ ...founder, journeyTimeline: copy });
                      }}
                    />
                  </div>
                  <TextAreaField
                    label="Description"
                    value={stage.description}
                    onChange={(description) => {
                      const copy = [...founder.journeyTimeline];
                      copy[idx] = { ...stage, description };
                      setFounder({ ...founder, journeyTimeline: copy });
                    }}
                    rows={3}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated disabled:opacity-50 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? "Saving..." : "Save About & Founder"}</span>
            </button>
          </div>
        </div>
      </AdminCard>
    </div>
  );
}
