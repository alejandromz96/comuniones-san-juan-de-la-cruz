"use client";

import { CheckCircle2, CircleAlert, X } from "lucide-react";
import { useEffect } from "react";

export type ToastItem = {
  id: string;
  message: string;
  tone: "success" | "error";
};

type ToastViewportProps = {
  onDismiss: (id: string) => void;
  toasts: ToastItem[];
};

export function ToastViewport({ onDismiss, toasts }: ToastViewportProps) {
  useEffect(() => {
    if (toasts.length === 0) {
      return;
    }

    const timers = toasts.map((toast) =>
      window.setTimeout(() => {
        onDismiss(toast.id);
      }, 3600),
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [onDismiss, toasts]);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-3 px-4">
      {toasts.map((toast) => {
        const isSuccess = toast.tone === "success";

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg ${
              isSuccess
                ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                : "border-red-200 bg-red-50 text-red-950"
            }`}
            role="status"
            aria-live="polite"
          >
            {isSuccess ? (
              <CheckCircle2 aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
            ) : (
              <CircleAlert aria-hidden="true" size={18} className="mt-0.5 shrink-0" />
            )}

            <p className="min-w-0 flex-1 text-sm font-medium leading-6">{toast.message}</p>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="rounded-full p-1 transition hover:bg-white/70"
              aria-label="Cerrar aviso"
            >
              <X aria-hidden="true" size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
