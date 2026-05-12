import { deleteChildAction, updateChildAction } from "@/app/actions";

type ChildListProps = {
  massId: string;
  benchesCount: number;
  seatsPerBench: number;
  communionChildren: Array<{
    id: string;
    fullName: string;
    benchNumber: number | null;
    seatNumber: number | null;
  }>;
};

export function ChildList({
  massId,
  benchesCount,
  seatsPerBench,
  communionChildren,
}: ChildListProps) {
  const benchOptions = Array.from({ length: benchesCount }, (_, index) => index + 1);
  const seatOptions = Array.from({ length: seatsPerBench }, (_, index) => index + 1);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-4 space-y-1">
        <h2 className="text-xl font-semibold">Niños</h2>
        <p className="text-sm text-slate-600">
          Actualiza el nombre y la posición de cada niño desde aquí.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {communionChildren.length === 0 ? (
          <p className="text-sm text-slate-600">Todavía no hay niños en esta misa.</p>
        ) : (
          communionChildren.map((child) => (
            <form
              key={child.id}
              action={updateChildAction}
              className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:grid-cols-[1.4fr_0.8fr_0.8fr_auto]"
            >
              <input type="hidden" name="childId" value={child.id} />
              <input type="hidden" name="massId" value={massId} />

              <div className="flex flex-col gap-1">
                <label className="text-sm">Nombre</label>
                <input
                  name="fullName"
                  defaultValue={child.fullName}
                  className="field-control min-h-11 px-3 py-2"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm">Banco</label>
                <select
                  name="benchNumber"
                  defaultValue={child.benchNumber ?? ""}
                  className="field-control min-h-11 px-3 py-2"
                >
                  <option value="">Sin asignar</option>
                  {benchOptions.map((option) => (
                    <option key={option} value={option}>
                      Banco {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm">Silla</label>
                <select
                  name="seatNumber"
                  defaultValue={child.seatNumber ?? ""}
                  className="field-control min-h-11 px-3 py-2"
                >
                  <option value="">Sin asignar</option>
                  {seatOptions.map((option) => (
                    <option key={option} value={option}>
                      Silla {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2 lg:justify-end">
                <button type="submit" className="action-button min-h-11 px-4 py-2 text-left">
                  Guardar
                </button>

                <button
                  formAction={deleteChildAction}
                  className="secondary-button min-h-11 px-4 py-2 text-left"
                >
                  Eliminar
                </button>
              </div>
            </form>
          ))
        )}
      </div>
    </section>
  );
}
