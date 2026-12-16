// app/components/CategorySkeleton.tsx
const Bar = ({ className }: { className: string }) => (
  <div className={`animate-pulse rounded-md bg-gray-200/80 ${className}`} />
);

const CardSkeleton = () => (
  <div className="rounded-2xl border border-gray-200 bg-white p-4">
    <div className="flex items-center gap-3">
      <Bar className="h-12 w-12 shrink-0 rounded-xl" />
      <div className="flex-1 space-y-2">
        <Bar className="h-4 w-2/3" />
        <Bar className="h-3 w-1/3" />
      </div>
    </div>
    <div className="mt-4 flex items-end justify-between">
      <div className="space-y-2">
        <Bar className="h-3 w-16" />
        <Bar className="h-5 w-24" />
      </div>
      <Bar className="h-6 w-16 rounded-full" />
    </div>
  </div>
);

const CategorySkeleton = () => (
  <div role="status" aria-label="লোড হচ্ছে">
    {/* Header card */}
    <div className="flex items-center gap-4 rounded-3xl border border-gray-200 bg-green-50/40 px-6 py-5">
      <Bar className="h-14 w-14 rounded-full" />
      <div className="space-y-2">
        <Bar className="h-6 w-32" />
        <Bar className="h-3 w-48" />
      </div>
    </div>

    {/* Sort bar */}
    <div className="mt-4 flex items-center justify-end gap-3 rounded-3xl border border-gray-200 bg-green-50/40 px-6 py-4">
      <Bar className="h-4 w-12" />
      <Bar className="h-8 w-28 rounded-lg" />
    </div>

    <Bar className="mt-4 h-4 w-40" />

    {/* Grid */}
    <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>

    <span className="sr-only">লোড হচ্ছে...</span>
  </div>
);

export default CategorySkeleton;
