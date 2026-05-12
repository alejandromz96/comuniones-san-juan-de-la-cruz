"use client";

import { useActionState } from "react";
import { createMassAction, type ActionState } from "@/app/actions";

const initialState: ActionState = {};

export function CreateMassForm() {
  const [state, formAction, isPending] = useActionState(createMassAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6">
      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Nueva misa</h2>
        <p className="text-sm text-slate-600">
          Crea una misa y define el número inicial de bancos y sillas.
        </p>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="text-sm">
          Nombre de la misa
        </label>
        <input id="name" name="name" className="field-control min-h-11 px-3 py-2" />
        {state.errors?.name?.map((error) => (
          <p key={error} className="text-sm text-red-600">
            {error}
          </p>
        ))}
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
            defaultValue={6}
            min={1}
            className="field-control min-h-11 px-3 py-2"
          />
          {state.errors?.benchesCount?.map((error) => (
            <p key={error} className="text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="seatsPerBench" className="text-sm">
            Sillas por banco
          </label>
          <input
            id="seatsPerBench"
            name="seatsPerBench"
            type="number"
            defaultValue={4}
            min={1}
            className="field-control min-h-11 px-3 py-2"
          />
          {state.errors?.seatsPerBench?.map((error) => (
            <p key={error} className="text-sm text-red-600">
              {error}
            </p>
          ))}
        </div>
      </div>

      <button type="submit" disabled={isPending} className="action-button min-h-11 px-4 py-2 text-left disabled:opacity-60">
        {isPending ? "Creando..." : "Crear misa"}
      </button>
    </form>
  );
}
