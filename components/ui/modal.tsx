"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";

type ModalProps = {
  children: ReactNode;
  description?: string;
  maxWidthClassName?: string;
  onClose: () => void;
  title: string;
};

export function Modal({
  children,
  description,
  maxWidthClassName = "max-w-sm",
  onClose,
  title,
}: ModalProps) {
  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/35 px-5 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby={description ? "modal-description" : undefined}
    >
      <div
        className={`flex max-h-[calc(100vh-3rem)] w-full ${maxWidthClassName} flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl`}
      >
        <div className="overflow-y-auto p-5">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-title" className="text-xl font-semibold">
              {title}
            </h2>

            {description ? (
              <p id="modal-description" className="mt-1 text-sm leading-6 text-slate-600">
                {description}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>

        {children}
        </div>
      </div>
    </div>
  );
}
