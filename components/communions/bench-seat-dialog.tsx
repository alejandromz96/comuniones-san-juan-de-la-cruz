"use client";

import { FormEvent, useId, useState } from "react";
import { Modal } from "@/components/ui/modal";
import type { CommunionBench } from "@/lib/communion-detail";
import { formatMapNumber } from "@/components/communions/overview-helpers";

type BenchSeatDialogProps = {
  bench: CommunionBench;
  currentSeatNumber: number | null;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (seatNumber: number | null) => Promise<void> | void;
  seatNumbers: number[];
};

export function BenchSeatDialog({
  bench,
  currentSeatNumber,
  isSubmitting = false,
  onClose,
  onSubmit,
  seatNumbers,
}: BenchSeatDialogProps) {
  const selectId = useId();
  const [seatNumber, setSeatNumber] = useState(currentSeatNumber ? String(currentSeatNumber) : "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(seatNumber ? Number(seatNumber) : null);
  }

  return (
    <Modal
      title={`Banco ${formatMapNumber(bench.number)}`}
      description="Elige la silla asociada a este banco. Si esa silla ya pertenece a otro banco, se intercambiaran."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor={selectId} className="text-sm font-medium text-slate-700">
            Silla asociada
          </label>
          <select
            id={selectId}
            value={seatNumber}
            disabled={isSubmitting}
            onChange={(event) => setSeatNumber(event.target.value)}
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
          >
            <option value="">Sin silla asociada</option>
            {seatNumbers.map((value) => (
              <option key={value} value={value}>
                {`Silla ${formatMapNumber(value)}`}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 flex min-h-12 w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Guardar
        </button>
      </form>
    </Modal>
  );
}
