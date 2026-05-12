"use client";

import { CommunionHeader } from "@/components/communions/communion-header";
import { CommunionOverview } from "@/components/communions/communion-overview";
import { communionDetailsBySlug } from "@/lib/communion-detail";
import type { CommunionDetail } from "@/lib/communion-detail";
import { useStoredCommunionDetail, writeStoredCommunionDetail } from "@/lib/communion-detail-storage";
import { useStoredCommunions } from "@/lib/communion-storage";
import { formatCommunionHeaderDate, type Communion } from "@/lib/communions";

type CommunionPageClientProps = {
  initialCommunion: Communion | null;
  initialCommunions: Communion[];
  initialDetail: CommunionDetail;
  slug: string;
};

export function CommunionPageClient({
  initialCommunion,
  initialCommunions,
  initialDetail,
  slug,
}: CommunionPageClientProps) {
  const communions = useStoredCommunions(initialCommunions);
  const detail = useStoredCommunionDetail(slug, initialDetail, communionDetailsBySlug);
  const communion = communions.find((item) => item.slug === slug) ?? initialCommunion;

  if (!communion) {
    return (
      <main className="min-h-screen bg-slate-50 px-5 py-8 text-slate-900">
        <div className="mx-auto flex w-full max-w-md flex-col gap-4">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h1 className="text-lg font-semibold">Comunión no encontrada</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Esta comunión no existe o ha sido eliminada.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <CommunionHeader slug={communion.slug} dateLabel={formatCommunionHeaderDate(communion)} />

      <div className="mx-auto w-full max-w-md px-5 py-5">
        <CommunionOverview
          detail={detail}
          onUpdateDetail={(nextDetail) =>
            writeStoredCommunionDetail(slug, nextDetail, communionDetailsBySlug)
          }
        />
      </div>
    </main>
  );
}
