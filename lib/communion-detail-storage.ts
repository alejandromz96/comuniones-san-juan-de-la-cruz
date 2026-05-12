"use client";

import { useSyncExternalStore } from "react";
import { emptyCommunionDetail } from "@/lib/communion-detail";
import type { CommunionChild, CommunionDetail } from "@/lib/communion-detail";
import { normalizeBenchSeatAssignments } from "@/components/communions/overview-helpers";

const detailStorageKey = "communion-detail-items";
const detailChangedEvent = "communion-detail-items-changed";
let lastStoredValue: string | null = null;
let lastSnapshot: Record<string, CommunionDetail> | null = null;

function subscribeToDetailChanges(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(detailChangedEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(detailChangedEvent, callback);
  };
}

function notifyDetailChanges() {
  window.dispatchEvent(new Event(detailChangedEvent));
}

function normalizeChildren(children: CommunionChild[]) {
  return children.map((child) => ({
    id: child.id,
    name: child.name.trim(),
    seatId: child.seatId,
    benchId: child.benchId,
  }));
}

function normalizeDetail(detail: CommunionDetail): CommunionDetail {
  return {
    ...detail,
    seats: emptyCommunionDetail.seats,
    benches: emptyCommunionDetail.benches,
    children: normalizeChildren(detail.children),
    participationItems: Array.isArray(detail.participationItems)
      ? detail.participationItems.map((item) => ({
          id: item.id,
          group: item.group.trim(),
          title: item.title.trim(),
          assignedPerson: item.assignedPerson.trim(),
          relatedChildId: item.relatedChildId,
          content: item.content,
        }))
      : [],
    benchSeatAssignments: normalizeBenchSeatAssignments(
      emptyCommunionDetail.benches,
      emptyCommunionDetail.seats,
      detail.benchSeatAssignments,
    ),
    extraSeatSide: detail.extraSeatSide === "right" ? "right" : "left",
  };
}

function readStoredDetailMap(initialDetailBySlug: Record<string, CommunionDetail>) {
  const storedValue = window.localStorage.getItem(detailStorageKey);

  if (!storedValue) {
    lastStoredValue = null;
    lastSnapshot = initialDetailBySlug;
    return initialDetailBySlug;
  }

  if (storedValue === lastStoredValue && lastSnapshot) {
    return lastSnapshot;
  }

  try {
    const parsed = JSON.parse(storedValue) as Record<string, CommunionDetail>;

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return initialDetailBySlug;
    }

    lastStoredValue = storedValue;
    lastSnapshot = Object.fromEntries(
      Object.entries(parsed).map(([slug, detail]) => [slug, normalizeDetail(detail)]),
    );

    return lastSnapshot;
  } catch {
    lastStoredValue = null;
    lastSnapshot = initialDetailBySlug;
    return initialDetailBySlug;
  }
}

export function readStoredCommunionDetail(
  slug: string,
  initialDetail: CommunionDetail,
  initialDetailBySlug: Record<string, CommunionDetail>,
) {
  const detailMap = readStoredDetailMap(initialDetailBySlug);
  return detailMap[slug] ?? initialDetail;
}

export function writeStoredCommunionDetail(
  slug: string,
  detail: CommunionDetail,
  initialDetailBySlug: Record<string, CommunionDetail>,
) {
  const currentMap = readStoredDetailMap(initialDetailBySlug);
  const nextMap = {
    ...currentMap,
    [slug]: normalizeDetail(detail),
  };

  window.localStorage.setItem(detailStorageKey, JSON.stringify(nextMap));
  lastStoredValue = JSON.stringify(nextMap);
  lastSnapshot = nextMap;
  notifyDetailChanges();
}

export function useStoredCommunionDetail(
  slug: string,
  initialDetail: CommunionDetail,
  initialDetailBySlug: Record<string, CommunionDetail>,
) {
  return useSyncExternalStore(
    subscribeToDetailChanges,
    () => readStoredCommunionDetail(slug, initialDetail, initialDetailBySlug),
    () => initialDetail,
  );
}
