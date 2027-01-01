import { Loader2 } from "lucide-react";

/**
 * Skeleton displayed strictly inside the main content pane during
 * admin sub-route transitions so the sidebar and top header stay mounted.
 */
export function AdminContentSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className="space-y-6 animate-pulse"
    >
      <div className="flex items-center gap-2.5 border border-navy/12 bg-white px-5 py-3 text-xs uppercase tracking-[0.18em] text-gold-accessible">
        <Loader2 className="h-4 w-4 animate-spin shrink-0" />
        <span>Loading Section Content...</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="h-28 border border-navy/12 bg-white" />
        <div className="h-28 border border-navy/12 bg-white" />
        <div className="h-28 border border-navy/12 bg-white" />
      </div>

      <div className="border border-navy/12 bg-white p-6 space-y-4">
        <div className="h-5 w-48 bg-navy/10" />
        <div className="h-10 w-full bg-navy/8" />
        <div className="h-10 w-full bg-navy/8" />
        <div className="h-28 w-full bg-navy/8" />
      </div>
    </div>
  );
}
