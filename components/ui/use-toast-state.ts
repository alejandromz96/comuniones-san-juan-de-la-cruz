"use client";

import { useCallback, useState } from "react";
import type { ToastItem } from "@/components/ui/toast-viewport";

function createToastId() {
  return `toast-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useToastState() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const pushToast = useCallback((message: string, tone: ToastItem["tone"]) => {
    setToasts((current) => [...current, { id: createToastId(), message, tone }]);
  }, []);

  return {
    toasts,
    dismissToast,
    pushErrorToast: useCallback((message: string) => pushToast(message, "error"), [pushToast]),
    pushSuccessToast: useCallback((message: string) => pushToast(message, "success"), [pushToast]),
  };
}
