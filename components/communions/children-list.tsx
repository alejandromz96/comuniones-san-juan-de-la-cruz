"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import type { CommunionChild, CommunionSeat } from "@/lib/communion-detail";
import { getSeatLabel } from "@/components/communions/overview-helpers";

type ChildrenListProps = {
  communionChildren: CommunionChild[];
  extraSeatSide: "left" | "right";
  isBusy?: boolean;
  isEditMode: boolean;
  onCreateChild: () => void;
  onDeleteChild: (childId: string) => void;
  onEditChild: (childId: string) => void;
  onSelectChild: (childId: string) => void;
  seats: CommunionSeat[];
  selectedChildId: string | null;
};

export function ChildrenList({
  communionChildren,
  extraSeatSide,
  isBusy = false,
  isEditMode,
  onCreateChild,
  onDeleteChild,
  onEditChild,
  onSelectChild,
  seats,
  selectedChildId,
}: ChildrenListProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Ninos</h2>

        {isEditMode ? (
          <button
            type="button"
            onClick={onCreateChild}
            disabled={isBusy}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
            aria-label="Anadir nino"
          >
            <Plus aria-hidden="true" size={18} strokeWidth={2.25} />
          </button>
        ) : null}
      </div>

      {communionChildren.length === 0 ? (
        <p className="mt-4 text-sm leading-6 text-slate-600">
          {isEditMode ? "Todavia no hay ninos. Usa el boton + para anadir el primero." : "No hay ninos asignados todavia."}
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(126px,1fr))] items-start gap-2">
          {communionChildren.map((child) => {
            const hasSeat = Boolean(child.seatId);
            const isSelected = selectedChildId === child.id;

            return (
              <div
                key={child.id}
                className={`rounded-lg border transition ${
                  isSelected
                    ? "border-slate-800 bg-slate-100"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <button
                  type="button"
                  disabled={!hasSeat}
                  onClick={() => onSelectChild(child.id)}
                  className="min-h-16 w-full rounded-t-lg px-2.5 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="block whitespace-normal break-words text-sm font-semibold leading-5 text-slate-900">
                    {child.name}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-slate-500">
                    {getSeatLabel(child.seatId, seats, communionChildren.length, extraSeatSide)}
                  </span>
                </button>

                {isEditMode ? (
                  <div className="flex items-center justify-end gap-1 border-t border-slate-100 px-2 py-2">
                    <button
                      type="button"
                      onClick={() => onEditChild(child.id)}
                      disabled={isBusy}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
                      aria-label={`Editar ${child.name}`}
                    >
                      <Pencil aria-hidden="true" size={15} strokeWidth={2.25} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteChild(child.id)}
                      disabled={isBusy}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-red-200 bg-white text-red-700 transition hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300 disabled:cursor-not-allowed disabled:opacity-60"
                      aria-label={`Eliminar ${child.name}`}
                    >
                      <Trash2 aria-hidden="true" size={15} strokeWidth={2.25} />
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
