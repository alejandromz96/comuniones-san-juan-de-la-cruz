"use client";

import { useActionState } from "react";
import { createChildAction, type ActionState } from "@/app/actions";

const initialState: ActionState = {};

type ChildCreateFormProps = {
  massId: string;
};

export function ChildCreateForm({ massId }: ChildCreateFormProps) {
  const [state, formAction, isPending] = useActionState(createChildAction, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6">
      <input type="hidden" name="massId" value={massId} />

      <div className="space-y-1">
        <h2 className="text-xl font-semibold">Añadir niño</h2>
        <p className="text-sm text-slate-600">El reparto podrá hacerse más tarde o ahora mismo.</p>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="fullName" className="text-sm">
          Nombre
        </label>
        <input id="fullName" name="fullName" className="field-control min-h-11 px-3 py-2" />
        {state.errors?.fullName?.map((error) => (
          <p key={error} className="text-sm text-red-600">
            {error}
          </p>
        ))}
      </div>

      {state.message ? <p className="text-sm text-green-700">{state.message}</p> : null}

      <button type="submit" disabled={isPending} className="action-button min-h-11 px-4 py-2 text-left disabled:opacity-60">
        {isPending ? "Añadiendo..." : "Añadir niño"}
      </button>
    </form>
  );
}
