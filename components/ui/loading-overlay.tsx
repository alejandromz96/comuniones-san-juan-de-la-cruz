"use client";

import { LoadingSpinner } from "@/components/ui/loading-spinner";

type LoadingOverlayProps = {
  positionClassName?: string;
  isVisible: boolean;
  label?: string;
};

export function LoadingOverlay({
  isVisible,
  label = "Guardando cambios...",
  positionClassName = "fixed",
}: LoadingOverlayProps) {
  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`${positionClassName} inset-0 z-40 flex items-center justify-center bg-slate-950/35 backdrop-blur-[1px]`}
    >
      <div className="rounded-full bg-slate-950 px-4 py-3 text-sm font-medium text-white shadow-lg">
        <LoadingSpinner label={label} />
      </div>
    </div>
  );
}
