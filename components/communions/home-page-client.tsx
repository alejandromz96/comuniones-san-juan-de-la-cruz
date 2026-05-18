"use client";

import { Pencil, Plus, Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import {
  createCommunionAction,
  deleteCommunionAction,
  updateCommunionAction,
} from "@/app/communion-actions";
import { CommunionFormDialog, type CommunionFormValues } from "@/components/communions/communion-form-dialog";
import { EditModeAccessDialog } from "@/components/communions/edit-mode-access-dialog";
import {
  globalEditModeScope,
  setStoredEditMode,
  useStoredEditMode,
} from "@/components/communions/edit-mode";
import { FeedbackProvider, useFeedback } from "@/components/ui/feedback-context";
import { LoadingOverlay } from "@/components/ui/loading-overlay";
import { formatCommunionTime, groupCommunionsByDate, type Communion } from "@/lib/communions";

type HomePageClientProps = {
  initialCommunions: Communion[];
};

type FormMode =
  | { type: "create" }
  | { type: "edit"; slug: string }
  | null;

function hasDuplicateSlug(items: Communion[], slug: string, originalSlug?: string) {
  return items.some((item) => item.slug === slug && item.slug !== originalSlug);
}

export function HomePageClient({ initialCommunions }: HomePageClientProps) {
  return (
    <FeedbackProvider>
      <HomePageContent initialCommunions={initialCommunions} />
    </FeedbackProvider>
  );
}

function HomePageContent({ initialCommunions }: HomePageClientProps) {
  const currentYear = new Date().getFullYear();
  const [communions, setCommunions] = useState(initialCommunions);
  const groupedCommunions = useMemo(() => groupCommunionsByDate(communions), [communions]);
  const isEditMode = useStoredEditMode(globalEditModeScope);
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);
  const [formMode, setFormMode] = useState<FormMode>(null);
  const [isPending, startTransition] = useTransition();
  const { pushErrorToast, pushSuccessToast } = useFeedback();

  function toggleEditMode() {
    if (isEditMode) {
      setStoredEditMode(globalEditModeScope, false);
      return;
    }

    setIsAccessModalOpen(true);
  }

  function closeFormModal() {
    setFormMode(null);
  }

  function handleAccessConfirm() {
    setStoredEditMode(globalEditModeScope, true);
    setIsAccessModalOpen(false);
  }

  function handleSaveCommunion(values: CommunionFormValues) {
    if (!values.slug || !values.date || !values.hour) {
      return;
    }

    if (formMode?.type === "edit") {
      if (hasDuplicateSlug(communions, values.slug, formMode.slug)) {
        pushErrorToast("Ya existe otra comunion con ese identificador.");
        return;
      }

      startTransition(async () => {
        try {
          const result = await updateCommunionAction(formMode.slug, values);
          setCommunions(result.communions);
          closeFormModal();
          pushSuccessToast("Comunion actualizada correctamente.");
        } catch {
          pushErrorToast("No se pudo actualizar la comunion.");
        }
      });
      return;
    }

    if (hasDuplicateSlug(communions, values.slug)) {
      pushErrorToast("Ya existe otra comunion con ese identificador.");
      return;
    }

    startTransition(async () => {
      try {
        const nextCommunions = await createCommunionAction(values);
        setCommunions(nextCommunions);
        closeFormModal();
        pushSuccessToast("Comunion creada correctamente.");
      } catch {
        pushErrorToast("No se pudo crear la comunion.");
      }
    });
  }

  function handleDeleteCommunion(slug: string) {
    startTransition(async () => {
      try {
        const nextCommunions = await deleteCommunionAction(slug);
        setCommunions(nextCommunions);
        pushSuccessToast("Comunion eliminada correctamente.");
      } catch {
        pushErrorToast("No se pudo eliminar la comunion.");
      }
    });
  }

  const editingCommunion =
    formMode?.type === "edit"
      ? communions.find((communion) => communion.slug === formMode.slug) ?? undefined
      : undefined;

  return (
    <main className="relative min-h-screen bg-slate-50 px-5 py-8 text-slate-900">
      <LoadingOverlay isVisible={isPending} label="Procesando..." />

      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-8">
        <header className="relative flex w-full flex-col items-center gap-4 text-center">
          <div className="absolute right-0 top-0 flex items-center gap-2">
            {isEditMode ? (
              <button
                type="button"
                onClick={() => setFormMode({ type: "create" })}
                aria-label="Añadir comunión"
                disabled={isPending}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Plus aria-hidden="true" size={18} strokeWidth={2.25} />
              </button>
            ) : null}

            <button
              type="button"
              onClick={toggleEditMode}
              disabled={isPending}
              aria-label={isEditMode ? "Salir del modo edición" : "Entrar en modo edición"}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60 ${
                isEditMode
                  ? "border-slate-500 bg-slate-800 text-white hover:bg-slate-700"
                  : "border-slate-200 bg-white text-slate-800 hover:bg-slate-100"
              }`}
            >
              {isEditMode ? (
                <X aria-hidden="true" size={18} strokeWidth={2.25} />
              ) : (
                <Pencil aria-hidden="true" size={18} strokeWidth={2.25} />
              )}
            </button>
          </div>

          <Image
            src="/communion-logo.svg"
            alt="Comuniones San Juan de la Cruz"
            width={132}
            height={132}
            priority
            className="rounded-full shadow-sm"
          />

          <h1 className="max-w-xs text-balance text-3xl font-semibold leading-tight">
            {`Comuniones San Juan de la Cruz ${currentYear}`}
          </h1>
        </header>

        <section className="flex w-full flex-col gap-5" aria-label="Comuniones disponibles">
          {communions.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center shadow-sm">
              <p className="text-sm leading-6 text-slate-600">
                {isEditMode
                  ? "No hay comuniones todavía. Usa el botón + para crear la primera."
                  : "No hay comuniones disponibles por ahora."}
              </p>
            </div>
          ) : null}

          {Object.entries(groupedCommunions).map(([dateTitle, dateCommunions]) => (
            <div key={dateTitle} className="flex flex-col gap-3">
              <h2 className="px-1 text-lg font-semibold text-slate-700">{dateTitle}</h2>

              <div className="flex flex-col gap-3">
                {dateCommunions.map((communion) => (
                  <div
                    key={communion.slug}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 shadow-sm"
                  >
                    <Link
                      href={`/comunion/${communion.slug}`}
                      className="flex min-h-12 flex-1 items-center justify-center rounded-lg px-4 py-3 text-lg font-semibold text-slate-900 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                    >
                      {formatCommunionTime(communion.hour)}
                    </Link>

                    {isEditMode ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setFormMode({ type: "edit", slug: communion.slug })}
                          disabled={isPending}
                          aria-label={`Editar ${communion.slug}`}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <Pencil aria-hidden="true" size={16} strokeWidth={2.25} />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteCommunion(communion.slug)}
                          disabled={isPending}
                          aria-label={`Eliminar ${communion.slug}`}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-red-200 bg-white text-red-700 transition hover:bg-red-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-300 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <Trash2 aria-hidden="true" size={16} strokeWidth={2.25} />
                        </button>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>

      {isAccessModalOpen ? (
        <EditModeAccessDialog
          title="Modo edición"
          description="Introduce la contraseña para gestionar las comuniones."
          onClose={() => setIsAccessModalOpen(false)}
          onConfirm={handleAccessConfirm}
        />
      ) : null}

      {formMode ? (
        <CommunionFormDialog
          key={formMode.type === "edit" ? `edit-${formMode.slug}` : "create-communion"}
          title={formMode.type === "edit" ? "Editar comunión" : "Nueva comunión"}
          submitLabel={formMode.type === "edit" ? "Guardar cambios" : "Crear comunión"}
          initialValues={editingCommunion}
          isSubmitting={isPending}
          onClose={closeFormModal}
          onSubmit={handleSaveCommunion}
        />
      ) : null}
    </main>
  );
}
