"use client";

import { useSyncExternalStore } from "react";
import type { Communion } from "@/lib/communions";

const communionsStorageKey = "communion-items";
const communionsChangedEvent = "communion-items-changed";
let lastStoredValue: string | null = null;
let lastSnapshot: Communion[] | null = null;

function normalizeCommunion(item: Communion): Communion {
  return {
    slug: item.slug.trim(),
    date: item.date.trim(),
    hour: item.hour.trim(),
  };
}

function subscribeToCommunionChanges(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(communionsChangedEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(communionsChangedEvent, callback);
  };
}

function notifyCommunionChanges() {
  window.dispatchEvent(new Event(communionsChangedEvent));
}

export function readStoredCommunions(initialCommunions: Communion[]) {
  const storedValue = window.localStorage.getItem(communionsStorageKey);

  if (!storedValue) {
    lastStoredValue = null;
    lastSnapshot = initialCommunions;
    return initialCommunions;
  }

  if (storedValue === lastStoredValue && lastSnapshot) {
    return lastSnapshot;
  }

  try {
    const parsed = JSON.parse(storedValue) as Communion[];

    if (!Array.isArray(parsed)) {
      return initialCommunions;
    }

    lastStoredValue = storedValue;
    lastSnapshot = parsed
      .filter(
        (item) =>
          item &&
          typeof item.slug === "string" &&
          typeof item.date === "string" &&
          typeof item.hour === "string",
      )
      .map(normalizeCommunion);

    return lastSnapshot;
  } catch {
    lastStoredValue = null;
    lastSnapshot = initialCommunions;
    return initialCommunions;
  }
}

export function writeStoredCommunions(items: Communion[]) {
  window.localStorage.setItem(communionsStorageKey, JSON.stringify(items.map(normalizeCommunion)));
  notifyCommunionChanges();
}

export function useStoredCommunions(initialCommunions: Communion[]) {
  return useSyncExternalStore(
    subscribeToCommunionChanges,
    () => readStoredCommunions(initialCommunions),
    () => initialCommunions,
  );
}
