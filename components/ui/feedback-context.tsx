"use client";

import { createContext, useContext } from "react";
import { ToastViewport } from "@/components/ui/toast-viewport";
import { useToastState } from "@/components/ui/use-toast-state";
import type { ReactNode } from "react";

type FeedbackContextValue = {
  dismissToast: (id: string) => void;
  pushErrorToast: (message: string) => void;
  pushSuccessToast: (message: string) => void;
};

const FeedbackContext = createContext<FeedbackContextValue | null>(null);

type FeedbackProviderProps = {
  children: ReactNode;
};

export function FeedbackProvider({ children }: FeedbackProviderProps) {
  const { dismissToast, pushErrorToast, pushSuccessToast, toasts } = useToastState();

  return (
    <FeedbackContext.Provider
      value={{
        dismissToast,
        pushErrorToast,
        pushSuccessToast,
      }}
    >
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const context = useContext(FeedbackContext);

  if (!context) {
    throw new Error("useFeedback debe usarse dentro de un FeedbackProvider.");
  }

  return context;
}
