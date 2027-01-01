"use client";

import { useState } from "react";
import { Plus, Trash2, Save } from "lucide-react";
import type { SiteContentDocument } from "@/lib/cms-types";
import {
  isValidEmail,
  isValidHttpUrl,
  isValidPhone,
  isValidSafeHref,
} from "@/lib/validation";
import {
  AdminCard,
  Field,
  TextAreaField,
  StringListEditor,
} from "@/components/admin/AdminHelpers";

interface SiteBrandEditorProps {
  site: SiteContentDocument;
  saving: boolean;
  onSaveFirm: (firm: SiteContentDocument["firm"]) => Promise<void>;
  onErrorNotice?: (msg: string) => void;
}

export function SiteBrandEditor({
  site,
  saving,
  onSaveFirm,
  onErrorNotice,
}: SiteBrandEditorProps) {
  const [firm, setFirm] = useState<SiteContentDocument["firm"]>(site.firm);

  const handleSave = () => {
    onErrorNotice?.("");
    if (!firm.name.trim() || !firm.brandCase.trim() || !firm.tagline.trim()) {
      onErrorNotice?.("Firm name, prose brand name, and tagline are required.");
      return;
    }
    if (!isValidHttpUrl(firm.website)) {
      onErrorNotice?.("Canonical website URL must be a valid http(s) URL.");
      return;
    }
    if (!isValidEmail(firm.contact.email)) {
      onErrorNotice?.("Official contact email address is invalid.");
      return;
    }
    if (!isValidPhone(firm.contact.phoneDisplay)) {
      onErrorNotice?.(
        "Telephone must contain 6 to 16 digits with valid phone characters."
      );
      return;
    }
    for (const nav of firm.navigation) {
      if (!nav.label.trim() || !isValidSafeHref(nav.href)) {
        onErrorNotice?.(
          `Navigation link "${nav.label || "(empty)"}" requires a label and safe /route or http(s) URL.`
        );
        return;
      }
    }
    onSaveFirm(firm);
  };

  return (
    <div className="space-y-8">
      <AdminCard
        title="Brand Identity & Chambers Contact"
        subtitle="Changes here update the Header, Hero, Footer, Contact page and Disclaimer across the website."
        action={
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-2 bg-navy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Site Settings"}</span>
          </button>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field
            label="Firm Name (Uppercase)"
            value={firm.name}
            onChange={(name) => setFirm({ ...firm, name })}
          />
          <Field
            label="Firm Name (Prose Case)"
            value={firm.brandCase}
            onChange={(brandCase) => setFirm({ ...firm, brandCase })}
          />
          <Field
            label="Official Tagline"
            value={firm.tagline}
            onChange={(tagline) => setFirm({ ...firm, tagline })}
          />
          <Field
            label="Canonical Website URL"
            value={firm.website}
            onChange={(website) => setFirm({ ...firm, website })}
          />
          <Field
            label="Official Email"
            type="email"
            value={firm.contact.email}
            onChange={(email) =>
              setFirm({
                ...firm,
                contact: {
                  ...firm.contact,
                  email,
                  emailHref: `mailto:${email.trim()}`,
                },
              })
            }
          />
          <Field
            label="Telephone"
            value={firm.contact.phoneDisplay}
            onChange={(phoneDisplay) =>
              setFirm({
                ...firm,
                contact: {
                  ...firm.contact,
                  phoneDisplay,
                  phoneHref: `tel:${phoneDisplay.replace(/[^\d+]/g, "")}`,
                },
              })
            }
          />
          <Field
            label="City / Region Label"
            value={firm.headquarters}
            onChange={(headquarters) => setFirm({ ...firm, headquarters })}
          />
          <Field
            label="Founder Designation"
            value={firm.founderDesignation}
            onChange={(founderDesignation) =>
              setFirm({ ...firm, founderDesignation })
            }
          />
        </div>

        <div className="border-t border-navy/10 pt-5 space-y-4">
          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-gold-accessible">
            Office Address
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Field
              label="Address Line 1"
              value={firm.officeAddress.line1}
              onChange={(line1) =>
                setFirm({
                  ...firm,
                  officeAddress: {
                    ...firm.officeAddress,
                    line1,
                    full: `${line1} ${firm.officeAddress.line2} ${firm.officeAddress.country}`,
                  },
                })
              }
            />
            <Field
              label="Address Line 2"
              value={firm.officeAddress.line2}
              onChange={(line2) =>
                setFirm({
                  ...firm,
                  officeAddress: {
                    ...firm.officeAddress,
                    line2,
                    full: `${firm.officeAddress.line1} ${line2} ${firm.officeAddress.country}`,
                  },
                })
              }
            />
            <Field
              label="Country"
              value={firm.officeAddress.country}
              onChange={(country) =>
                setFirm({
                  ...firm,
                  officeAddress: {
                    ...firm.officeAddress,
                    country,
                    full: `${firm.officeAddress.line1} ${firm.officeAddress.line2} ${country}`,
                  },
                })
              }
            />
          </div>
          <Field
            label="Full Single-Line Address"
            value={firm.officeAddress.full}
            onChange={(full) =>
              setFirm({
                ...firm,
                officeAddress: { ...firm.officeAddress, full },
              })
            }
          />
        </div>
      </AdminCard>

      <AdminCard
        title="Homepage Hero & Ethos Copy"
        subtitle="Control the primary homepage banner and institutional introduction section."
      >
        <div className="space-y-4">
          <TextAreaField
            label="Hero Supporting Text"
            value={firm.heroSupportingText}
            onChange={(heroSupportingText) =>
              setFirm({ ...firm, heroSupportingText })
            }
            rows={2}
          />
          <TextAreaField
            label="Hero Secondary Line"
            value={firm.heroAdditionalLine}
            onChange={(heroAdditionalLine) =>
              setFirm({ ...firm, heroAdditionalLine })
            }
            rows={2}
          />
          <Field
            label="Introduction Section Heading"
            value={firm.introHeading}
            onChange={(introHeading) => setFirm({ ...firm, introHeading })}
          />
          <TextAreaField
            label="Introduction Section Body"
            value={firm.introBody}
            onChange={(introBody) => setFirm({ ...firm, introBody })}
            rows={3}
          />
        </div>
      </AdminCard>

      <AdminCard
        title="Navigation Menu & Disclaimer Text"
        subtitle="Customize header navigation links and Bar Council of India disclaimer text."
      >
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-navy">
                Header Navigation Links
              </p>
              <button
                type="button"
                onClick={() =>
                  setFirm({
                    ...firm,
                    navigation: [
                      ...firm.navigation,
                      { label: "New Link", href: "/" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 border border-navy/20 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-navy cursor-pointer"
              >
                <Plus className="h-3 w-3" />
                <span>Add Nav Link</span>
              </button>
            </div>
            <div className="space-y-3">
              {firm.navigation.map((nav, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center border border-navy/10 sm:border-0 p-2.5 sm:p-0 bg-ivory/25 sm:bg-transparent"
                >
                  <input
                    type="text"
                    value={nav.label}
                    onChange={(e) => {
                      const next = [...firm.navigation];
                      next[idx] = { ...nav, label: e.target.value };
                      setFirm({ ...firm, navigation: next });
                    }}
                    placeholder="Label"
                    className="sm:col-span-5 border border-navy/20 bg-ivory/35 px-3 py-2 text-sm text-navy"
                  />
                  <input
                    type="text"
                    value={nav.href}
                    onChange={(e) => {
                      const next = [...firm.navigation];
                      next[idx] = { ...nav, href: e.target.value };
                      setFirm({ ...firm, navigation: next });
                    }}
                    placeholder="/route"
                    className="sm:col-span-6 border border-navy/20 bg-ivory/35 px-3 py-2 text-sm font-mono text-navy"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setFirm({
                        ...firm,
                        navigation: firm.navigation.filter((_, i) => i !== idx),
                      })
                    }
                    className="sm:col-span-1 border border-red-800/20 p-2 text-red-700 hover:bg-red-50 flex justify-center cursor-pointer"
                    title="Remove link"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <StringListEditor
            label="Disclaimer Modal & Page Paragraphs"
            items={firm.disclaimerParagraphs}
            onChange={(disclaimerParagraphs) =>
              setFirm({ ...firm, disclaimerParagraphs })
            }
            addLabel="Add Paragraph"
            multiline
          />

          <TextAreaField
            label="Footer Compliance Notice"
            value={firm.bciComplianceNotice}
            onChange={(bciComplianceNotice) =>
              setFirm({ ...firm, bciComplianceNotice })
            }
            rows={2}
          />

          <div className="pt-2">
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center gap-2 bg-navy px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated disabled:opacity-50 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? "Saving..." : "Save All Site Settings"}</span>
            </button>
          </div>
        </div>
      </AdminCard>
    </div>
  );
}
