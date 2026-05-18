"use client";

import { LoaderCircle } from "lucide-react";

type LoadingSpinnerProps = {
  className?: string;
  label?: string;
  size?: number;
};

export function LoadingSpinner({
  className = "",
  label = "Cargando",
  size = 18,
}: LoadingSpinnerProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LoaderCircle aria-hidden="true" size={size} className="animate-spin" />
      <span>{label}</span>
    </span>
  );
}
