"use client";

import { useActionState } from "react";
import { updateMassAction, type ActionState } from "@/app/actions";

const initialState: ActionState = {};

type MassSettingsFormProps = {
  mass: {
    id: string;
    name: string;
    benchesCount: number;
    seatsPerBench: number;
  };
};

export function MassSettingsForm({ mass }: MassSettingsFormProps) {
  const [state, formAction, isPending] = useActionState(updateMassAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6">
      <input type="hidden" name="massId" value={mass.id} />

      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Configuración</h2>
        <p className="text-sm text-slate-600">Ajusta el nombre de la misa y el tamaño del reparto.</p>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="text-sm">
          Nombre
        </label>
        <input
          id="name"
          name="name"
          defaultValue={mass.name}
          className="field-control min-h-11 px-3 py-2"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="benchesCount" className="text-sm">
            Bancos
          </label>
          <input
            id="benchesCount"
            name="benchesCount"
            type="number"
            min={1}
            defaultValue={mass.benchesCount}
            className="field-control min-h-11 px-3 py-2"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="seatsPerBench" className="text-sm">
            Sillas por banco
          </label>
          <input
            id="seatsPerBench"
            name="seatsPerBench"
            type="number"
            min={1}
            defaultValue={mass.seatsPerBench}
            className="field-control min-h-11 px-3 py-2"
          />
        </div>
      </div>

      {state.message ? <p className="text-sm text-green-700">{state.message}</p> : null}

      <button type="submit" disabled={isPending} className="action-button min-h-11 px-4 py-2 text-left disabled:opacity-60">
        {isPending ? "Guardando..." : "Guardar configuración"}
      </button>
    </form>
  );
}
