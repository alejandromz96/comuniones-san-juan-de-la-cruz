"use client";

import { useMemo, useState } from "react";
import { BenchSeatDialog } from "@/components/communions/bench-seat-dialog";
import { ChildFormDialog } from "@/components/communions/child-form-dialog";
import { ChildrenList } from "@/components/communions/children-list";
import { CommunionMap } from "@/components/communions/communion-map";
import { ParticipationFormDialog } from "@/components/communions/participation-form-dialog";
import { ParticipationList } from "@/components/communions/participation-list";
import { globalEditModeScope, useStoredEditMode } from "@/components/communions/edit-mode";
import type { CommunionDetail, ParticipationItem } from "@/lib/communion-detail";
import {
  getBenchSide,
  getDefaultBenchSeatAssignments,
  getSeatIdByNumber,
  getSeatNumberFromSeatId,
  getVisibleSeatIds,
} from "@/components/communions/overview-helpers";

type CommunionOverviewProps = {
  detail: CommunionDetail;
  isSaving?: boolean;
  onUpdateDetail: (detail: CommunionDetail) => Promise<void> | void;
};

type ChildDialogState =
  | { mode: "create" }
  | { mode: "edit"; childId: string }
  | null;

type ParticipationDialogState =
  | { mode: "create" }
  | { mode: "edit"; itemId: string }
  | null;

type BenchDialogState = {
  benchId: string;
} | null;

function createChildId() {
  return `child-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createParticipationId() {
  return `participation-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function reflowChildrenAfterCountChange(
  children: CommunionDetail["children"],
  seats: CommunionDetail["seats"],
  previousCount: number,
  extraSeatSide: CommunionDetail["extraSeatSide"],
  removedSeatId?: string | null,
) {
  const previousSeatIds = getVisibleSeatIds(seats, previousCount, extraSeatSide);
  const nextSeatIds = getVisibleSeatIds(seats, children.length, extraSeatSide);
  const removedSeatIndex = removedSeatId ? previousSeatIds.indexOf(removedSeatId) : -1;

  return children.map((child) => {
    if (!child.seatId) {
      return child;
    }

    const previousIndex = previousSeatIds.indexOf(child.seatId);

    if (previousIndex < 0) {
      return { ...child, seatId: null };
    }

    const nextIndex =
      removedSeatIndex >= 0 && previousIndex > removedSeatIndex ? previousIndex - 1 : previousIndex;

    return {
      ...child,
      seatId: nextSeatIds[nextIndex] ?? null,
    };
  });
}

export function CommunionOverview({ detail, isSaving = false, onUpdateDetail }: CommunionOverviewProps) {
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null);
  const [childDialogState, setChildDialogState] = useState<ChildDialogState>(null);
  const [participationDialogState, setParticipationDialogState] = useState<ParticipationDialogState>(null);
  const [benchDialogState, setBenchDialogState] = useState<BenchDialogState>(null);
  const isEditMode = useStoredEditMode(globalEditModeScope);
  const visibleSeatCount = Math.max(detail.children.length, 1);
  const visibleSeatIds = getVisibleSeatIds(detail.seats, visibleSeatCount, detail.extraSeatSide);
  const visibleSeatNumbers = visibleSeatIds.map((_, index) => index + 1);

  const editingChild =
    childDialogState?.mode === "edit"
      ? detail.children.find((child) => child.id === childDialogState.childId)
      : undefined;
  const editingBench =
    benchDialogState ? detail.benches.find((bench) => bench.id === benchDialogState.benchId) : undefined;
  const editingBenchSeatId =
    detail.benchSeatAssignments.find((assignment) => assignment.benchId === benchDialogState?.benchId)?.seatId ?? null;
  const editingBenchSeatNumber = getSeatNumberFromSeatId(
    editingBenchSeatId,
    detail.seats,
    visibleSeatCount,
    detail.extraSeatSide,
  );
  const selectableBenchSeatNumbers = editingBench
    ? visibleSeatIds
        .filter((seatId) => {
          const seat = detail.seats.find((currentSeat) => currentSeat.id === seatId);
          return seat ? seat.side === getBenchSide(editingBench) : false;
        })
        .map((seatId) =>
          getSeatNumberFromSeatId(seatId, detail.seats, visibleSeatCount, detail.extraSeatSide),
        )
        .filter((seatNumber): seatNumber is number => seatNumber !== null)
    : [];

  const sortedChildren = useMemo(
    () =>
      [...detail.children].sort((leftChild, rightChild) => {
        const leftSeatNumber =
          getSeatNumberFromSeatId(leftChild.seatId, detail.seats, detail.children.length, detail.extraSeatSide) ??
          Number.POSITIVE_INFINITY;
        const rightSeatNumber =
          getSeatNumberFromSeatId(rightChild.seatId, detail.seats, detail.children.length, detail.extraSeatSide) ??
          Number.POSITIVE_INFINITY;

        if (leftSeatNumber !== rightSeatNumber) {
          return leftSeatNumber - rightSeatNumber;
        }

        return leftChild.name.localeCompare(rightChild.name, "es-ES");
      }),
    [detail.children, detail.extraSeatSide, detail.seats],
  );

  const editingParticipationItem =
    participationDialogState?.mode === "edit"
      ? detail.participationItems.find((item) => item.id === participationDialogState.itemId)
      : undefined;

  function closeChildDialog() {
    setChildDialogState(null);
  }

  function handleDeleteChild(childId: string) {
    const deletedChild = detail.children.find((child) => child.id === childId);
    const remainingChildren = detail.children.filter((child) => child.id !== childId);

    onUpdateDetail({
      ...detail,
      children: reflowChildrenAfterCountChange(
        remainingChildren,
        detail.seats,
        detail.children.length,
        detail.extraSeatSide,
        deletedChild?.seatId,
      ),
    });

    if (selectedChildId === childId) {
      setSelectedChildId(null);
    }
  }

  function handleSaveChild(values: { name: string; seatNumber: number | null }) {
    const currentChild = editingChild;
    const currentSeatId = currentChild?.seatId ?? null;
    const nextSeatCount = currentChild ? detail.children.length : detail.children.length + 1;
    const nextSeatId = getSeatIdByNumber(values.seatNumber, detail.seats, nextSeatCount, detail.extraSeatSide);

    let nextChildren = detail.children.map((child) => ({ ...child }));

    if (currentChild) {
      nextChildren = nextChildren.map((child) =>
        child.id === currentChild.id ? { ...child, name: values.name, seatId: nextSeatId } : child,
      );
    } else {
      nextChildren = [
        ...nextChildren,
        {
          id: createChildId(),
          name: values.name,
          seatId: nextSeatId,
          benchId: null,
        },
      ];
    }

    if (nextSeatId) {
      nextChildren = nextChildren.map((child) => {
        if (child.id === currentChild?.id || child.seatId !== nextSeatId) {
          return child;
        }

        return {
          ...child,
          seatId: currentSeatId,
        };
      });
    }

    onUpdateDetail({
      ...detail,
      children: nextChildren,
    });

    closeChildDialog();
  }

  function closeParticipationDialog() {
    setParticipationDialogState(null);
  }

  function closeBenchDialog() {
    setBenchDialogState(null);
  }

  function handleDeleteParticipationItem(itemId: string) {
    onUpdateDetail({
      ...detail,
      participationItems: detail.participationItems.filter((item) => item.id !== itemId),
    });
  }

  function handleSaveParticipationItem(values: Omit<ParticipationItem, "id">) {
    const nextItem: ParticipationItem = editingParticipationItem
      ? { ...editingParticipationItem, ...values }
      : { id: createParticipationId(), ...values };

    onUpdateDetail({
      ...detail,
      participationItems: editingParticipationItem
        ? detail.participationItems.map((item) => (item.id === editingParticipationItem.id ? nextItem : item))
        : [...detail.participationItems, nextItem],
    });

    closeParticipationDialog();
  }

  function handleBenchClick(benchId: string) {
    if (!isEditMode) {
      return;
    }

    setBenchDialogState({ benchId });
  }

  function handleSaveBenchSeat(seatNumber: number | null) {
    if (!benchDialogState) {
      return;
    }

    const nextSeatId = getSeatIdByNumber(seatNumber, detail.seats, visibleSeatCount, detail.extraSeatSide);
    const currentAssignment = detail.benchSeatAssignments.find(
      (assignment) => assignment.benchId === benchDialogState.benchId,
    );
    const currentSeatId = currentAssignment?.seatId ?? null;
    const conflictingAssignment = detail.benchSeatAssignments.find(
      (assignment) => assignment.benchId !== benchDialogState.benchId && assignment.seatId === nextSeatId,
    );

    const nextAssignments = detail.benchSeatAssignments.map((assignment) => {
      if (assignment.benchId === benchDialogState.benchId) {
        return { ...assignment, seatId: nextSeatId };
      }

      if (conflictingAssignment && assignment.benchId === conflictingAssignment.benchId) {
        return { ...assignment, seatId: currentSeatId };
      }

      return assignment;
    });

    onUpdateDetail({
      ...detail,
      benchSeatAssignments: nextAssignments,
    });

    closeBenchDialog();
  }

  function handleToggleExtraSeatSide() {
    if (!isEditMode || detail.children.length % 2 === 0) {
      return;
    }

    onUpdateDetail({
      ...detail,
      extraSeatSide: detail.extraSeatSide === "left" ? "right" : "left",
    });
  }

  function handleRestoreDefaultBenchAssignments() {
    if (!isEditMode) {
      return;
    }

    onUpdateDetail({
      ...detail,
      benchSeatAssignments: getDefaultBenchSeatAssignments(detail.benches, detail.seats),
    });
  }

  return (
    <div className="flex flex-col gap-5">
      {isEditMode ? (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleRestoreDefaultBenchAssignments}
            disabled={isSaving}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Restaurar asignacion por defecto
          </button>
        </div>
      ) : null}

      <CommunionMap
        benchSeatAssignments={detail.benchSeatAssignments}
        seats={detail.seats}
        benches={detail.benches}
        communionChildren={detail.children}
        extraSeatSide={detail.extraSeatSide}
        isEditMode={isEditMode}
        onBenchClick={handleBenchClick}
        onToggleExtraSeatSide={handleToggleExtraSeatSide}
        selectedChildId={selectedChildId}
      />

      <ChildrenList
        communionChildren={sortedChildren}
        extraSeatSide={detail.extraSeatSide}
        seats={detail.seats}
        selectedChildId={selectedChildId}
        onSelectChild={setSelectedChildId}
        isEditMode={isEditMode}
        onCreateChild={() => setChildDialogState({ mode: "create" })}
        onEditChild={(childId) => setChildDialogState({ mode: "edit", childId })}
        onDeleteChild={handleDeleteChild}
      />

      <ParticipationList
        children={detail.children}
        isEditMode={isEditMode}
        items={detail.participationItems}
        onCreateItem={() => setParticipationDialogState({ mode: "create" })}
        onEditItem={(itemId) => setParticipationDialogState({ mode: "edit", itemId })}
        onDeleteItem={handleDeleteParticipationItem}
        selectedChildId={selectedChildId}
      />

      {childDialogState ? (
        <ChildFormDialog
          title={childDialogState.mode === "edit" ? "Editar niño" : "Nuevo niño"}
          initialChild={editingChild}
          children={detail.children}
          extraSeatSide={detail.extraSeatSide}
          seats={detail.seats}
          onClose={closeChildDialog}
          onSubmit={handleSaveChild}
        />
      ) : null}

      {benchDialogState && editingBench ? (
        <BenchSeatDialog
          bench={editingBench}
          currentSeatNumber={editingBenchSeatNumber}
          seatNumbers={selectableBenchSeatNumbers}
          onClose={closeBenchDialog}
          onSubmit={handleSaveBenchSeat}
        />
      ) : null}

      {participationDialogState ? (
        <ParticipationFormDialog
          title={participationDialogState.mode === "edit" ? "Editar actividad" : "Nueva actividad"}
          initialItem={editingParticipationItem}
          children={detail.children}
          onClose={closeParticipationDialog}
          onSubmit={handleSaveParticipationItem}
        />
      ) : null}
    </div>
  );
}
