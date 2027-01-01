"use client";

import { useMemo, useState } from "react";
import {
  Mail,
  Phone,
  Search,
  Trash2,
  CheckCircle2,
  Archive,
  Clock,
  AlertTriangle,
} from "lucide-react";
import type { CmsEnquiry, EnquiryStatus } from "@/lib/cms-types";
import type { SmtpConfigStatus } from "@/lib/mail";
import { AdminCard } from "@/components/admin/AdminHelpers";

interface EnquiriesManagerProps {
  initialItems: CmsEnquiry[];
  smtpStatus: SmtpConfigStatus;
  onRefreshNotice: (msg: string) => void;
  onErrorNotice: (msg: string) => void;
}

type FilterStatus = "all" | EnquiryStatus;

const STATUS_BADGE_CLASSES: Record<EnquiryStatus, string> = {
  new: "border-gold/50 bg-gold/15 text-navy",
  reviewed: "border-emerald-700/30 bg-emerald-50 text-emerald-900",
  archived: "border-navy/20 bg-ivory-deep text-muted",
};

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function EnquiriesManager({
  initialItems,
  smtpStatus,
  onRefreshNotice,
  onErrorNotice,
}: EnquiriesManagerProps) {
  const [items, setItems] = useState<CmsEnquiry[]>(initialItems);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const counts = useMemo(() => {
    let newCount = 0;
    let reviewedCount = 0;
    let archivedCount = 0;
    for (const item of items) {
      if (item.status === "new") newCount++;
      else if (item.status === "reviewed") reviewedCount++;
      else archivedCount++;
    }
    return {
      all: items.length,
      new: newCount,
      reviewed: reviewedCount,
      archived: archivedCount,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "all" && item.status !== filter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.referenceCode.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q)
      );
    });
  }, [items, filter, query]);

  const updateStatus = async (id: string, status: EnquiryStatus) => {
    setBusyId(id);
    onErrorNotice("");
    try {
      const res = await fetch(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json()) as { item?: CmsEnquiry; error?: string };
      if (!res.ok || !data.item) {
        onErrorNotice(data.error || "Failed to update enquiry status.");
        return;
      }
      setItems((prev) =>
        prev.map((entry) => (entry.id === id ? data.item! : entry))
      );
      onRefreshNotice(`Marked enquiry ${data.item.referenceCode} as ${status}.`);
    } catch {
      onErrorNotice("Network error while updating enquiry status.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (item: CmsEnquiry) => {
    if (
      !window.confirm(
        `Delete enquiry ${item.referenceCode} from ${item.name}? This cannot be undone.`
      )
    ) {
      return;
    }

    setBusyId(item.id);
    onErrorNotice("");
    try {
      const res = await fetch(
        `/api/admin/enquiries/${encodeURIComponent(item.id)}`,
        { method: "DELETE" }
      );
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        onErrorNotice(data.error || "Failed to delete enquiry.");
        return;
      }
      setItems((prev) => prev.filter((entry) => entry.id !== item.id));
      onRefreshNotice(`Deleted enquiry ${item.referenceCode}.`);
    } catch {
      onErrorNotice("Network error while deleting enquiry.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* SMTP Mail Status Strip */}
      <div
        className={`border p-5 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
          smtpStatus.configured
            ? "border-emerald-800/25 bg-emerald-50/70 text-emerald-950"
            : "border-amber-800/30 bg-amber-50 text-amber-950"
        }`}
      >
        <div className="flex items-start gap-3">
          {smtpStatus.configured ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <p className="font-medium uppercase tracking-[0.14em]">
              {smtpStatus.configured
                ? `Nodemailer SMTP Active (${smtpStatus.host}:${smtpStatus.port})`
                : "Nodemailer SMTP Not Configured Yet"}
            </p>
            <p className="text-muted">
              {smtpStatus.configured
                ? `Notifications route to ${smtpStatus.notificationEmail || "firm contact email"}; automated confirmations send from ${smtpStatus.fromEmail}.`
                : "Website inquiries are still saved to MongoDB, but automatic emails require SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS in .env."}
            </p>
          </div>
        </div>
      </div>

      <AdminCard
        title="Website Correspondence & Enquiries"
        subtitle="Informational inquiries submitted through the public Contact page, persisted in MongoDB."
      >
        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: `All (${counts.all})` },
                { id: "new", label: `New (${counts.new})` },
                { id: "reviewed", label: `Reviewed (${counts.reviewed})` },
                { id: "archived", label: `Archived (${counts.archived})` },
              ] as Array<{ id: FilterStatus; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`border px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  filter === tab.id
                    ? "border-navy bg-navy text-ivory"
                    : "border-navy/20 bg-ivory/40 text-navy hover:border-navy"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="h-4 w-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, ref..."
              className="w-full border border-navy/20 bg-ivory/30 pl-9 pr-3.5 py-2 text-xs text-navy focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="border border-dashed border-navy/20 p-10 text-center space-y-2">
            <p className="font-serif text-xl text-navy">No Enquiries Found</p>
            <p className="text-xs text-muted">
              {items.length === 0
                ? "Submitted inquiries from the public Contact page will appear here."
                : "Try adjusting the status filter or search query."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map((item) => {
              const isBusy = busyId === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-navy/15 bg-ivory/25 p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-navy/10 pb-3.5">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs text-gold-accessible font-medium">
                          {item.referenceCode}
                        </span>
                        <span
                          className={`border px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] ${
                            STATUS_BADGE_CLASSES[item.status]
                          }`}
                        >
                          {item.status}
                        </span>
                        <span className="text-[11px] text-muted inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{formatDateTime(item.createdAt)}</span>
                        </span>
                      </div>
                      <h3 className="font-serif text-xl text-navy">
                        {item.name} —{" "}
                        <span className="text-base font-normal text-charcoal/85">
                          {item.subject}
                        </span>
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {item.status !== "reviewed" && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => updateStatus(item.id, "reviewed")}
                          className="border border-navy/25 bg-white px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-navy hover:border-navy disabled:opacity-50 cursor-pointer"
                        >
                          Mark Reviewed
                        </button>
                      )}
                      {item.status !== "archived" && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => updateStatus(item.id, "archived")}
                          className="inline-flex items-center gap-1 border border-navy/20 bg-white px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-muted hover:text-navy hover:border-navy disabled:opacity-50 cursor-pointer"
                        >
                          <Archive className="h-3 w-3" />
                          <span>Archive</span>
                        </button>
                      )}
                      {item.status !== "new" && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => updateStatus(item.id, "new")}
                          className="border border-navy/20 bg-white px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-muted hover:text-navy hover:border-navy disabled:opacity-50 cursor-pointer"
                        >
                          Reopen
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleDelete(item)}
                        aria-label={`Delete enquiry ${item.referenceCode}`}
                        className="inline-flex items-center gap-1 border border-red-800/25 bg-white px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-red-800 hover:bg-red-50 disabled:opacity-50 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-navy">
                    <a
                      href={`mailto:${item.email}?subject=${encodeURIComponent(
                        `Re: ${item.subject} (${item.referenceCode})`
                      )}`}
                      className="inline-flex items-center gap-1.5 hover:text-gold-accessible break-all"
                    >
                      <Mail className="h-3.5 w-3.5 text-gold-accessible shrink-0" />
                      <span>{item.email}</span>
                    </a>
                    {item.phone && (
                      <a
                        href={`tel:${item.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 hover:text-gold-accessible"
                      >
                        <Phone className="h-3.5 w-3.5 text-gold-accessible shrink-0" />
                        <span>{item.phone}</span>
                      </a>
                    )}
                  </div>

                  <div className="border border-navy/10 bg-white p-4 text-sm leading-relaxed text-charcoal whitespace-pre-wrap">
                    {item.message}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted">
                    <span
                      className={
                        item.adminEmailSent
                          ? "text-emerald-800"
                          : "text-amber-800"
                      }
                    >
                      Admin Email:{" "}
                      {item.adminEmailSent ? "Sent" : "Not Sent"}
                    </span>
                    <span>•</span>
                    <span
                      className={
                        item.confirmationEmailSent
                          ? "text-emerald-800"
                          : "text-amber-800"
                      }
                    >
                      Confirmation Email:{" "}
                      {item.confirmationEmailSent ? "Sent" : "Not Sent"}
                    </span>
                    {item.emailError && (
                      <span className="text-red-800 break-all">
                        ({item.emailError})
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </AdminCard>
    </div>
  );
}
