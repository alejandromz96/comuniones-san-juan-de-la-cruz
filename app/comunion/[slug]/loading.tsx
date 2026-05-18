import { SectionSkeleton } from "@/components/ui/section-skeleton";

export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="border-b border-slate-200 bg-white px-5 py-5 shadow-sm">
        <div className="mx-auto flex w-full max-w-md flex-col gap-3">
          <div className="h-7 w-40 animate-pulse rounded-full bg-slate-200" />
          <div className="h-5 w-24 animate-pulse rounded-full bg-slate-100" />
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-md flex-col gap-5 px-5 py-5">
        <SectionSkeleton lines={2} />
        <SectionSkeleton lines={2} />
        <SectionSkeleton lines={3} />
      </div>
    </main>
  );
}
