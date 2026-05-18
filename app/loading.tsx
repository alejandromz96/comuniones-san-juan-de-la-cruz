import { SectionSkeleton } from "@/components/ui/section-skeleton";

export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-8 text-slate-900">
      <div className="mx-auto flex w-full max-w-md flex-col gap-5">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="h-28 w-28 animate-pulse rounded-full bg-slate-200 shadow-sm" />
          <div className="h-8 w-64 animate-pulse rounded-full bg-slate-200" />
        </div>

        <SectionSkeleton lines={2} />
        <SectionSkeleton lines={2} />
      </div>
    </main>
  );
}
