/**
 * Skeleton (loading placeholder) screens.
 *
 * Grey blocks that pulse while data loads, shaped like the real page so the
 * user sees "something is coming" instead of a blank screen. Uses Tailwind's
 * built-in `animate-pulse`, so no config changes are needed.
 */

// One grey block. Give it a size/shape with className, e.g. "h-4 w-24".
export function Skeleton({ className = '', style }) {
  return <div className={`animate-pulse rounded-md bg-slate-200/70 ${className}`} style={style} aria-hidden="true" />
}

// Wrapper: tells screen readers the page is loading.
function SkeletonShell({ label, children, className = '' }) {
  return (
    <div role="status" aria-busy="true" aria-live="polite" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  )
}

// A list row: title + subtitle on the left, badge + number on the right.
function RowSkeleton() {
  return (
    <div className="px-6 py-4 flex items-center justify-between gap-3">
      <div className="min-w-0 flex-1 space-y-2">
        <Skeleton className="h-3.5 w-32" />
        <Skeleton className="h-3 w-48 max-w-full" />
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-4 w-8" />
      </div>
    </div>
  )
}

// Rows only (used inside the Priority List panel, keeps its header visible).
export function PriorityRowsSkeleton({ count = 7 }) {
  return (
    <SkeletonShell label="Loading priorities">
      <ul className="divide-y divide-slate-100">
        {Array.from({ length: count }).map((_, i) => (
          <li key={i} className="px-6 py-4 flex items-center gap-3">
            <Skeleton className="h-4 w-4 shrink-0" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-3.5 w-36" />
              <Skeleton className="h-3 w-52 max-w-full" />
            </div>
            <Skeleton className="h-6 w-16 rounded-full hidden sm:block" />
            <Skeleton className="h-6 w-20 rounded-full hidden sm:block" />
            <Skeleton className="h-8 w-10" />
            <Skeleton className="h-9 w-28 hidden md:block" />
          </li>
        ))}
      </ul>
    </SkeletonShell>
  )
}

export function DashboardSkeleton() {
  return (
    <SkeletonShell label="Loading city overview" className="space-y-6">
      {/* 6 stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="panel p-5">
            <div className="flex items-center gap-2.5 mb-3">
              <Skeleton className="h-8 w-8 rounded-full shrink-0" />
              <Skeleton className="h-3 w-16" />
            </div>
            <Skeleton className="h-7 w-14" />
          </div>
        ))}
      </div>

      {/* 2 chart panels */}
      <div className="grid lg:grid-cols-2 gap-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <section key={i} className="panel p-5">
            <Skeleton className="h-4 w-40 mb-4" />
            <div className="space-y-4 pt-2">
              {[80, 60, 45, 30, 20].map((w, j) => (
                <div key={j} className="flex items-center gap-3">
                  <Skeleton className="h-3 w-24 shrink-0" />
                  <Skeleton className="h-5" style={{ width: `${w}%` }} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* 2 list panels */}
      <div className="grid lg:grid-cols-2 gap-6">
        {Array.from({ length: 2 }).map((_, i) => (
          <section key={i} className="panel">
            <div className="px-6 py-5 border-b border-slate-100">
              <Skeleton className="h-4 w-44" />
            </div>
            <div className="divide-y divide-slate-100">
              {Array.from({ length: 5 }).map((_, j) => (
                <RowSkeleton key={j} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </SkeletonShell>
  )
}

export function MapSkeleton() {
  return (
    <SkeletonShell label="Loading map data" className="grid lg:grid-cols-[280px_1fr] gap-6 items-start">
      {/* Filters panel */}
      <div className="panel p-5 space-y-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i}>
            <Skeleton className="h-3 w-20 mb-3" />
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: 4 }).map((_, j) => (
                <Skeleton key={j} className="h-7 w-16 rounded-full" />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Map area */}
      <div className="h-[560px] panel overflow-hidden">
        <Skeleton className="h-full w-full rounded-none" />
      </div>
    </SkeletonShell>
  )
}
