"use client";

import { ArrowLeft, Pencil, RefreshCw, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EditModeAccessDialog } from "@/components/communions/edit-mode-access-dialog";
import {
  globalEditModeScope,
  setStoredEditMode,
  useStoredEditMode,
} from "@/components/communions/edit-mode";

type CommunionHeaderProps = {
  dateLabel: string;
  slug: string;
};

export function CommunionHeader({ dateLabel }: CommunionHeaderProps) {
  const router = useRouter();
  const isEditMode = useStoredEditMode(globalEditModeScope);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function closeModal() {
    setIsModalOpen(false);
  }

  function handleEditButtonClick() {
    if (isEditMode) {
      setStoredEditMode(globalEditModeScope, false);
      return;
    }

    setIsModalOpen(true);
  }

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-slate-50/95 px-4 py-3 text-slate-900 shadow-sm backdrop-blur">
        <div className="mx-auto grid w-full max-w-md grid-cols-[1fr_auto_1fr] items-center gap-2">
          <Link
            href="/"
            aria-label="Volver"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
          >
            <ArrowLeft aria-hidden="true" size={22} strokeWidth={2.25} />
          </Link>

          <p className="min-w-0 text-center text-sm font-semibold text-slate-800">{dateLabel}</p>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => router.refresh()}
              aria-label="Refrescar"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
            >
              <RefreshCw aria-hidden="true" size={18} strokeWidth={2.25} />
            </button>

            <button
              type="button"
              onClick={handleEditButtonClick}
              aria-label={isEditMode ? "Salir del modo edición" : "Entrar en modo edición"}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 ${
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
        </div>
      </header>

      {isModalOpen ? (
        <EditModeAccessDialog
          title="Modo edición"
          description="Introduce la contraseña para modificar esta comunión."
          onClose={closeModal}
          onConfirm={() => {
            setStoredEditMode(globalEditModeScope, true);
            closeModal();
          }}
        />
      ) : null}
    </>
  );
}
