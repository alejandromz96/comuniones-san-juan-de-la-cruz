"use client";

import { FormEvent, useMemo, useState } from "react";
import { Download, FileText } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { formatCommunionHeaderDate, type Communion } from "@/lib/communions";

type ParticipationImportDialogProps = {
  availableCommunions: Communion[];
  isLoadingOptions?: boolean;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (sourceSlug: string) => void;
};

export function ParticipationImportDialog({
  availableCommunions,
  isLoadingOptions = false,
  isSubmitting = false,
  onClose,
  onSubmit,
}: ParticipationImportDialogProps) {
  const [sourceSlug, setSourceSlug] = useState(availableCommunions[0]?.slug ?? "");
  const selectedSlug = sourceSlug || availableCommunions[0]?.slug || "";

  const selectedCommunion = useMemo(
    () => availableCommunions.find((communion) => communion.slug === selectedSlug),
    [availableCommunions, selectedSlug],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedSlug) {
      return;
    }

    onSubmit(selectedSlug);
  }

  return (
    <Modal
      title="Importar actividades"
      description="Reemplaza las actividades actuales con el nombre, grupo y texto de otra comunion. La persona asignada y el nino asociado se dejaran vacios."
      maxWidthClassName="max-w-lg"
      onClose={onClose}
    >
      {isLoadingOptions ? (
        <div className="flex min-h-40 items-center justify-center">
          <LoadingSpinner label="Cargando comuniones..." />
        </div>
      ) : availableCommunions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          No hay otras comuniones disponibles para importar actividades.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="participation-import-source" className="text-sm font-medium text-slate-700">
              Comunion de origen
            </label>
            <select
              id="participation-import-source"
              value={selectedSlug}
              onChange={(event) => setSourceSlug(event.target.value)}
              className="field-control mt-2 min-h-12 w-full px-3 py-2"
              disabled={isSubmitting}
            >
              {availableCommunions.map((communion) => (
                <option key={communion.slug} value={communion.slug}>
                  {`${formatCommunionHeaderDate(communion)} (${communion.slug})`}
                </option>
              ))}
            </select>
          </div>

          {selectedCommunion ? (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-white p-2 text-slate-700 shadow-sm">
                  <FileText aria-hidden="true" size={18} />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900">{formatCommunionHeaderDate(selectedCommunion)}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Al importar, se borraran las actividades actuales y se sustituiran por las de esta comunion.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          <button
            type="submit"
            disabled={!selectedSlug || isSubmitting}
            className="mt-1 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <LoadingSpinner label="Importando..." size={16} />
            ) : (
              <>
                <Download aria-hidden="true" size={16} />
                Importar actividades
              </>
            )}
          </button>
        </form>
      )}
    </Modal>
  );
}
