import Link from "next/link";
import { notFound } from "next/navigation";
import { AltarMap } from "@/components/masses/altar-map";
import { ChildCreateForm } from "@/components/masses/child-create-form";
import { ChildList } from "@/components/masses/child-list";
import { MassSettingsForm } from "@/components/masses/mass-settings-form";
import { getMassById } from "@/lib/mass-service";

type MassPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function MassPage({ params }: MassPageProps) {
  const { id } = await params;
  const mass = await getMassById(id);

  if (!mass) {
    notFound();
  }

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <Link href="/" className="text-sm text-slate-500 hover:text-slate-800">
              Volver al listado
            </Link>
            <h1 className="text-4xl font-semibold tracking-tight">{mass.name}</h1>
            <p className="text-sm text-slate-600">
              {mass.children.length} niños, {mass.benchesCount} bancos, {mass.seatsPerBench} sillas por banco
            </p>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-6">
            <MassSettingsForm mass={mass} />
            <ChildCreateForm massId={mass.id} />
          </div>

          <AltarMap
            benchesCount={mass.benchesCount}
            seatsPerBench={mass.seatsPerBench}
            childSeats={mass.children}
          />
        </div>

        <ChildList
          massId={mass.id}
          benchesCount={mass.benchesCount}
          seatsPerBench={mass.seatsPerBench}
          communionChildren={mass.children}
        />
      </div>
    </main>
  );
}
