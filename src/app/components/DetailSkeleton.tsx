// app/components/DetailSkeleton.tsx
const Bar = ({ className }: { className: string }) => (
  <div className={`animate-pulse rounded-md bg-gray-200/80 ${className}`} />
);

const DetailSkeleton = () => (
  <div role="status" aria-label="লোড হচ্ছে">
    {/* Breadcrumb */}
    <div className="flex items-center gap-3">
      <Bar className="h-4 w-10" />
      <Bar className="h-4 w-4 rounded-full" />
      <Bar className="h-4 w-12" />
      <Bar className="h-4 w-4 rounded-full" />
      <Bar className="h-4 w-28" />
    </div>

    {/* Hero card */}
    <div className="mt-6 flex flex-col gap-6 rounded-3xl border border-gray-200 bg-green-50/40 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-5">
        <Bar className="h-20 w-20 shrink-0 rounded-2xl" />
        <div className="space-y-3">
          <Bar className="h-8 w-48" />
          <Bar className="h-3 w-32" />
          <Bar className="h-3 w-56" />
        </div>
      </div>
      <Bar className="h-36 w-full rounded-2xl sm:w-52" />
    </div>

    {/* Summary + table card */}
    <div className="mt-6 rounded-3xl border border-gray-200 bg-green-50/40 p-5">
      <Bar className="h-6 w-40" />

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-gray-200 bg-white/60 px-5 py-4"
          >
            <Bar className="h-3 w-20" />
            <Bar className="mt-3 h-7 w-28" />
            <Bar className="mt-3 h-3 w-32" />
          </div>
        ))}
      </div>

      <Bar className="mt-8 h-6 w-56" />

      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white/60">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-4 border-t border-gray-200 px-4 py-3.5 first:border-t-0"
          >
            <Bar className="h-4 w-1/4" />
            <Bar className="h-4 w-1/6" />
            <Bar className="hidden h-4 w-16 sm:block" />
            <Bar className="hidden h-4 w-16 sm:block" />
            <Bar className="h-4 w-20" />
          </div>
        ))}
      </div>
    </div>

    <span className="sr-only">লোড হচ্ছে...</span>
  </div>
);

export default DetailSkeleton;
