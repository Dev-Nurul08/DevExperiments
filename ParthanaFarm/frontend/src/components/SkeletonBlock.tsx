/**
 * Principle #13 (Skeleton Screens):
 * Pure solid-color architectural skeleton placeholders (no gradients, zero layout shift)
 * for live map embeds and reference tracker lookups.
 */
export function SkeletonMapGrid({ label = "Loading interactive map..." }: { label?: string }) {
  return (
    <div
      className="w-full h-full bg-parchment p-5 sm:p-7 flex flex-col justify-between border border-hairline"
      role="status"
      aria-label={label}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-2 w-2/3">
          <div className="skeleton-solid h-3.5 w-32" />
          <div className="skeleton-solid h-6 w-56 max-w-full" />
        </div>
        <div className="skeleton-solid h-9 w-24 shrink-0" />
      </div>

      <div className="grid grid-cols-3 gap-3 my-4 flex-1">
        <div className="skeleton-solid col-span-2 h-full min-h-[120px]" />
        <div className="space-y-3">
          <div className="skeleton-solid h-1/2 min-h-[54px]" />
          <div className="skeleton-solid h-1/2 min-h-[54px]" />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 pt-2 border-t border-hairline">
        <div className="skeleton-solid h-3.5 w-44" />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">{label}</span>
      </div>
    </div>
  );
}

export function SkeletonTrackerCard() {
  return (
    <div className="mt-5 p-5 bg-paper border border-hairline space-y-3" role="status" aria-label="Looking up reference">
      <div className="flex items-center justify-between">
        <div className="skeleton-solid h-4 w-36" />
        <div className="skeleton-solid h-6 w-20" />
      </div>
      <div className="skeleton-solid h-5 w-3/4" />
      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="skeleton-solid h-4 w-full" />
        <div className="skeleton-solid h-4 w-full" />
      </div>
    </div>
  );
}
