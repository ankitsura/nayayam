"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { FIRM } from "@/data/firm";

const STORAGE_KEY = "nayayam_bci_notice_acknowledged";
const EVENT_NAME = "nayayam-bci-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT_NAME, callback);
  };
}

function getSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return true;
  }
}

function getServerSnapshot(): boolean {
  return true;
}

interface BciDisclaimerModalProps {
  paragraphs?: string[];
}

export function BciDisclaimerModal({
  paragraphs = [...FIRM.disclaimerParagraphs],
}: BciDisclaimerModalProps) {
  const acknowledged = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const handleAcknowledge = () => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "true");
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // Ignore storage errors
    }
  };

  if (acknowledged) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080F1B]/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bci-disclaimer-title"
    >
      <div className="w-full max-w-2xl border border-gold/40 bg-ivory text-charcoal shadow-2xl p-6 sm:p-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-gold" aria-hidden="true" />
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold-accessible">
            Disclaimer
          </span>
        </div>

        <h2
          id="bci-disclaimer-title"
          className="font-serif text-2xl sm:text-3xl text-navy font-medium"
        >
          Bar Council of India Notice
        </h2>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-charcoal/85">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-navy/15 pt-6">
          <Link
            href="/disclaimer"
            onClick={handleAcknowledge}
            className="text-xs uppercase tracking-[0.16em] text-navy hover:text-gold-accessible underline underline-offset-4"
          >
            Read Full Disclaimer
          </Link>

          <button
            type="button"
            onClick={handleAcknowledge}
            className="inline-flex items-center justify-center bg-navy px-7 py-3 text-xs font-medium uppercase tracking-[0.18em] text-ivory hover:bg-navy-elevated transition-colors cursor-pointer"
          >
            I Agree &amp; Proceed
          </button>
        </div>
      </div>
    </div>
  );
}
