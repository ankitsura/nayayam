"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2, Save, KeyRound } from "lucide-react";
import type { SiteContentDocument, LegalPageSection } from "@/lib/cms-types";
import { AdminCard, Field, StringListEditor } from "@/components/admin/AdminHelpers";

interface LegalSecurityEditorProps {
  site: SiteContentDocument;
  adminName: string;
  adminEmail: string;
  saving: boolean;
  onSaveLegalPages: (
    legalPages: SiteContentDocument["legalPages"]
  ) => Promise<void>;
  onNotify: (msg: string) => void;
  onError: (msg: string) => void;
}

export function LegalSecurityEditor({
  site,
  adminName,
  adminEmail,
  saving,
  onSaveLegalPages,
  onNotify,
  onError,
}: LegalSecurityEditorProps) {
  const [legalPages, setLegalPages] = useState<SiteContentDocument["legalPages"]>(
    site.legalPages
  );

  const [name, setName] = useState(adminName);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwSaving, setPwSaving] = useState(false);

  const updateSections = (
    key: "disclaimerSections" | "privacySections",
    next: LegalPageSection[]
  ) => {
    setLegalPages({ ...legalPages, [key]: next });
  };

  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    onError("");

    const trimmedName = name.trim();
    if (trimmedName.length < 2 || trimmedName.length > 100) {
      onError("Administrator name must be between 2 and 100 characters.");
      return;
    }
    if (newPassword) {
      if (!currentPassword) {
        onError("Please enter your current password to set a new password.");
        return;
      }
      if (newPassword.length < 8 || newPassword.length > 128) {
        onError("New password must be between 8 and 128 characters long.");
        return;
      }
    }

    setPwSaving(true);
    try {
      const res = await fetch("/api/admin/auth/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          currentPassword,
          newPassword: newPassword || undefined,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onError(data.error || "Failed to update administrator credentials.");
        setPwSaving(false);
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      onNotify("Administrator account security settings updated.");
    } catch {
      onError("Network error while updating administrator settings.");
    } finally {
      setPwSaving(false);
    }
  };

  const handleSaveLegal = () => {
    onError("");
    if (
      legalPages.disclaimerSections.some((s) => !s.title.trim()) ||
      legalPages.privacySections.some((s) => !s.title.trim())
    ) {
      onError("Every Disclaimer and Privacy Policy section requires a heading.");
      return;
    }
    onSaveLegalPages(legalPages);
  };

  return (
    <div className="space-y-8">
      {/* Administrator Password & Account */}
      <AdminCard
        title="Administrator Account & Security"
        subtitle={`Signed in as ${adminEmail}. Update your display name or rotate your login password.`}
      >
        <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-xl">
          <Field label="Administrator Name" value={name} onChange={setName} />
          <Field
            label="Current Password (Required to change password)"
            type="password"
            value={currentPassword}
            onChange={setCurrentPassword}
          />
          <Field
            label="New Password (Min. 8 characters)"
            type="password"
            value={newPassword}
            onChange={setNewPassword}
          />
          <button
            type="submit"
            disabled={pwSaving}
            className="inline-flex items-center gap-2 bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated disabled:opacity-50 cursor-pointer"
          >
            <KeyRound className="h-3.5 w-3.5" />
            <span>{pwSaving ? "Updating..." : "Update Credentials"}</span>
          </button>
        </form>
      </AdminCard>

      {/* Legal Disclaimer Additional Sections */}
      <AdminCard
        title="Legal Disclaimer Page Sections (/disclaimer)"
        subtitle="Section 1 (the primary BCI disclaimer) is managed in Site & Brand Identity; edit sections 2+ below."
        action={
          <button
            type="button"
            disabled={saving}
            onClick={handleSaveLegal}
            className="inline-flex items-center gap-2 bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Legal Pages"}</span>
          </button>
        }
      >
        <div className="space-y-4">
          <button
            type="button"
            onClick={() =>
              updateSections("disclaimerSections", [
                ...legalPages.disclaimerSections,
                { title: "New Disclaimer Section", paragraphs: [""] },
              ])
            }
            className="inline-flex items-center gap-1 border border-navy/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-navy cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Disclaimer Section</span>
          </button>

          {legalPages.disclaimerSections.map((sec, idx) => (
            <div
              key={idx}
              className="border border-navy/15 bg-ivory/30 p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-navy">
                  Disclaimer Section {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateSections(
                      "disclaimerSections",
                      legalPages.disclaimerSections.filter((_, i) => i !== idx)
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>
              <Field
                label="Heading"
                value={sec.title}
                onChange={(title) => {
                  const copy = [...legalPages.disclaimerSections];
                  copy[idx] = { ...sec, title };
                  updateSections("disclaimerSections", copy);
                }}
              />
              <StringListEditor
                label="Paragraphs"
                items={sec.paragraphs}
                onChange={(paragraphs) => {
                  const copy = [...legalPages.disclaimerSections];
                  copy[idx] = { ...sec, paragraphs };
                  updateSections("disclaimerSections", copy);
                }}
                addLabel="Add Paragraph"
                multiline
              />
            </div>
          ))}
        </div>
      </AdminCard>

      {/* Privacy Policy Sections */}
      <AdminCard
        title="Privacy Policy Page Sections (/privacy-policy)"
        subtitle="Manage all sections rendered on the Privacy Policy page."
        action={
          <button
            type="button"
            disabled={saving}
            onClick={handleSaveLegal}
            className="inline-flex items-center gap-2 bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Legal Pages"}</span>
          </button>
        }
      >
        <div className="space-y-4">
          <button
            type="button"
            onClick={() =>
              updateSections("privacySections", [
                ...legalPages.privacySections,
                { title: "New Privacy Section", paragraphs: [""] },
              ])
            }
            className="inline-flex items-center gap-1 border border-navy/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-navy cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Privacy Section</span>
          </button>

          {legalPages.privacySections.map((sec, idx) => (
            <div
              key={idx}
              className="border border-navy/15 bg-ivory/30 p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-navy">
                  Privacy Section {idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateSections(
                      "privacySections",
                      legalPages.privacySections.filter((_, i) => i !== idx)
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>
              <Field
                label="Heading"
                value={sec.title}
                onChange={(title) => {
                  const copy = [...legalPages.privacySections];
                  copy[idx] = { ...sec, title };
                  updateSections("privacySections", copy);
                }}
              />
              <StringListEditor
                label="Paragraphs"
                items={sec.paragraphs}
                onChange={(paragraphs) => {
                  const copy = [...legalPages.privacySections];
                  copy[idx] = { ...sec, paragraphs };
                  updateSections("privacySections", copy);
                }}
                addLabel="Add Paragraph"
                multiline
              />
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}
