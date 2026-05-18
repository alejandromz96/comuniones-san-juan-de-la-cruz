type SectionSkeletonProps = {
  lines?: number;
};

export function SectionSkeleton({ lines = 3 }: SectionSkeletonProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="h-6 w-32 animate-pulse rounded-full bg-slate-200" />
      <div className="mt-4 space-y-3">
        {Array.from({ length: lines }, (_, index) => (
          <div key={index} className="space-y-2">
            <div className="h-4 w-24 animate-pulse rounded-full bg-slate-200" />
            <div className="h-14 animate-pulse rounded-2xl bg-slate-100" />
          </div>
        ))}
      </div>
    </section>
  );
}
