"use client";

import { FormEvent, useEffect, useId, useMemo, useState } from "react";
import type { CommunionChild, CommunionSeat, ExtraSeatSide } from "@/lib/communion-detail";
import { Modal } from "@/components/ui/modal";
import { getSeatNumberFromSeatId } from "@/components/communions/overview-helpers";
import { communionChildFormSchema } from "@/validation/communion-children";

type ChildFormDialogProps = {
  children: CommunionChild[];
  extraSeatSide: ExtraSeatSide;
  seats: CommunionSeat[];
  initialChild?: CommunionChild;
  onClose: () => void;
  onSubmit: (values: { name: string; seatNumber: number | null }) => void;
  title: string;
};

type ChildFormState = {
  name: string;
  seatNumber: string;
};

export function ChildFormDialog({
  children,
  extraSeatSide,
  seats,
  initialChild,
  onClose,
  onSubmit,
  title,
}: ChildFormDialogProps) {
  const nameId = useId();
  const seatId = useId();
  const seatLimit = initialChild ? children.length : children.length + 1;
  const [values, setValues] = useState<ChildFormState>({
    name: initialChild?.name ?? "",
    seatNumber: String(getSeatNumberFromSeatId(initialChild?.seatId ?? null, seats, seatLimit, extraSeatSide) ?? ""),
  });
  const [errors, setErrors] = useState<{ name?: string; seatNumber?: string }>({});

  const availableSeats = Array.from({ length: Math.max(seatLimit, 1) }, (_, index) => index + 1);
  const occupiedBySeat = useMemo(
    () =>
      new Map(
        children
          .filter((child) => child.seatId)
          .map((child) => {
            const seatNumber = getSeatNumberFromSeatId(child.seatId, seats, seatLimit, extraSeatSide) ?? 0;
            return [seatNumber, child] as const;
          }),
      ),
    [children, extraSeatSide, seatLimit, seats],
  );

  const selectedSeatNumber = values.seatNumber ? Number(values.seatNumber) : null;
  const occupiedChild =
    selectedSeatNumber !== null ? occupiedBySeat.get(selectedSeatNumber) : undefined;
  const seatConflict =
    occupiedChild && occupiedChild.id !== initialChild?.id
      ? initialChild?.seatId
        ? `Ese asiento ya está ocupado por ${occupiedChild.name}. Se intercambiarán los asientos.`
        : `Ese asiento ya está ocupado por ${occupiedChild.name}. Al guardar, ese niño se quedará sin asiento.`
      : "";

  useEffect(() => {
    setValues({
      name: initialChild?.name ?? "",
      seatNumber: String(getSeatNumberFromSeatId(initialChild?.seatId ?? null, seats, seatLimit, extraSeatSide) ?? ""),
    });
    setErrors({});
  }, [extraSeatSide, initialChild, seatLimit, seats]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validated = communionChildFormSchema.safeParse(values);

    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        seatNumber: fieldErrors.seatNumber?.[0],
      });
      return;
    }

    if (validated.data.seatNumber !== null && validated.data.seatNumber > seatLimit) {
      setErrors({
        seatNumber: `El asiento debe estar entre 1 y ${seatLimit}.`,
      });
      return;
    }

    setErrors({});
    onSubmit(validated.data);
  }

  return (
    <Modal
      title={title}
      description="Indica el nombre y el asiento. Los asientos ocupados se marcan en el selector."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor={nameId} className="text-sm font-medium text-slate-700">
            Nombre
          </label>
          <input
            id={nameId}
            value={values.name}
            onChange={(event) => {
              setErrors((current) => ({ ...current, name: undefined }));
              setValues((current) => ({ ...current, name: event.target.value }));
            }}
            autoFocus
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
          />
          {errors.name ? <p className="mt-2 text-sm font-medium text-red-700">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor={seatId} className="text-sm font-medium text-slate-700">
            Asiento
          </label>
          <select
            id={seatId}
            value={values.seatNumber}
            onChange={(event) => {
              setErrors((current) => ({ ...current, seatNumber: undefined }));
              setValues((current) => ({ ...current, seatNumber: event.target.value }));
            }}
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
          >
            <option value="">Sin asiento</option>
            {availableSeats.map((seatNumber) => {
              const occupiedChildForSeat = occupiedBySeat.get(seatNumber);
              const isOwnSeat = occupiedChildForSeat?.id === initialChild?.id;

              return (
                <option key={seatNumber} value={seatNumber}>
                  {`Asiento ${seatNumber.toString().padStart(2, "0")} ${
                    occupiedChildForSeat && !isOwnSeat ? `- ocupado por ${occupiedChildForSeat.name}` : "- libre"
                  }`}
                </option>
              );
            })}
          </select>
          {seatConflict ? <p className="mt-2 text-sm font-medium text-amber-700">{seatConflict}</p> : null}
          {errors.seatNumber ? (
            <p className="mt-2 text-sm font-medium text-red-700">{errors.seatNumber}</p>
          ) : null}
        </div>

        <button
          type="submit"
          className="mt-1 flex min-h-12 w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          Guardar
        </button>
      </form>
    </Modal>
  );
}
