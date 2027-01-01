"use client";

import type { ReactNode } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";

export function AdminCard({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="border border-navy/15 bg-white p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-navy/10 pb-4">
        <div>
          <h2 className="font-serif text-2xl text-navy font-medium">
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-navy/20 bg-ivory/35 px-3.5 py-2.5 text-sm text-navy focus:border-gold focus:outline-none disabled:bg-navy/5 disabled:text-muted disabled:cursor-not-allowed"
      />
      {hint && <p className="mt-1 text-[11px] text-muted">{hint}</p>}
    </div>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy mb-1.5">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border border-navy/20 bg-ivory/35 px-3.5 py-2.5 text-sm text-navy leading-relaxed focus:border-gold focus:outline-none"
      />
    </div>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  addLabel = "Add Item",
  multiline = false,
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  addLabel?: string;
  multiline?: boolean;
}) {
  const moveItem = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    onChange(copy);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-navy">
          {label}
        </label>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1 border border-navy/20 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-navy hover:border-navy cursor-pointer"
        >
          <Plus className="h-3 w-3" />
          <span>{addLabel}</span>
        </button>
      </div>

      {items.length === 0 ? (
        <p className="text-xs text-muted italic border border-dashed border-navy/20 p-3">
          No entries added yet.
        </p>
      ) : (
        <div className="space-y-2">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2">
              {multiline ? (
                <textarea
                  rows={3}
                  value={item}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = e.target.value;
                    onChange(copy);
                  }}
                  className="flex-1 border border-navy/20 bg-ivory/35 px-3 py-2 text-sm text-navy focus:border-gold focus:outline-none"
                />
              ) : (
                <input
                  type="text"
                  value={item}
                  onChange={(e) => {
                    const copy = [...items];
                    copy[idx] = e.target.value;
                    onChange(copy);
                  }}
                  className="flex-1 border border-navy/20 bg-ivory/35 px-3 py-2 text-sm text-navy focus:border-gold focus:outline-none"
                />
              )}
              <div className="flex items-center gap-1 pt-1">
                <button
                  type="button"
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  title="Move up"
                  className="border border-navy/15 p-1.5 text-navy/60 hover:text-navy disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === items.length - 1}
                  title="Move down"
                  className="border border-navy/15 p-1.5 text-navy/60 hover:text-navy disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onChange(items.filter((_, i) => i !== idx))}
                  title="Remove"
                  className="border border-red-800/20 p-1.5 text-red-700 hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
