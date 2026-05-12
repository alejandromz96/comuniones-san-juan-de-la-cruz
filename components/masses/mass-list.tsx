import Link from "next/link";

type MassListProps = {
  masses: Array<{
    id: string;
    name: string;
    benchesCount: number;
    seatsPerBench: number;
    _count: {
      children: number;
    };
  }>;
};

export function MassList({ masses }: MassListProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-4 space-y-1">
        <h2 className="text-xl font-semibold">Misas creadas</h2>
        <p className="text-sm text-slate-600">Abre una misa para editar niños y asignaciones.</p>
      </div>

      <div className="flex flex-col gap-3">
        {masses.length === 0 ? (
          <p className="text-sm text-slate-600">Todavía no hay misas creadas.</p>
        ) : (
          masses.map((mass) => (
            <Link
              key={mass.id}
              href={`/masses/${mass.id}`}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-300 hover:bg-blue-50"
            >
              <div className="flex flex-col gap-1">
                <p className="font-medium">{mass.name}</p>
                <p className="text-sm text-slate-600">
                  {mass.benchesCount} bancos, {mass.seatsPerBench} sillas por banco, {mass._count.children} niños
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
    </section>
  );
}
