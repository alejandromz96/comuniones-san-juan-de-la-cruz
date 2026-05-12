"use client";

import { useSyncExternalStore } from "react";

const editPassword = "la yunta";
const editModeChangedEvent = "communion-edit-mode-changed";
export const globalEditModeScope = "global";

export function getEditModeStorageKey(scope: string) {
  return `communion-edit-mode:${scope}`;
}

export function isValidEditPassword(password: string) {
  return password.trim().toLocaleLowerCase("es-ES") === editPassword;
}

export function notifyEditModeChanged() {
  window.dispatchEvent(new Event(editModeChangedEvent));
}

function subscribeToEditModeChanges(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(editModeChangedEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(editModeChangedEvent, callback);
  };
}

export function useStoredEditMode(scope: string) {
  return useSyncExternalStore(
    subscribeToEditModeChanges,
    () => window.localStorage.getItem(getEditModeStorageKey(scope)) === "true",
    () => false,
  );
}

export function setStoredEditMode(scope: string, value: boolean) {
  if (value) {
    window.localStorage.setItem(getEditModeStorageKey(scope), "true");
  } else {
    window.localStorage.removeItem(getEditModeStorageKey(scope));
  }

  notifyEditModeChanged();
}
