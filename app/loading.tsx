export default function Loading() {
  return (
    <div className="bg-ivory min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center space-y-3">
        <div className="mx-auto h-8 w-8 border border-gold border-t-navy animate-spin" />
        <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
          Loading Nayayam
        </p>
      </div>
    </div>
  );
}
