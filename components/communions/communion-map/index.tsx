"use client";

import { useMemo } from "react";
import type {
  CommunionBench,
  CommunionBenchSeatAssignment,
  CommunionChild,
  CommunionSeat,
  ExtraSeatSide,
} from "@/lib/communion-detail";
import { AltarStage } from "@/components/communions/communion-map/altar-stage";
import { CentralBenches } from "@/components/communions/communion-map/central-benches";
import { ChildrenSeating } from "@/components/communions/communion-map/children-seating";
import { SideBenches } from "@/components/communions/communion-map/side-benches";
import {
  getBenchIdForSeatId,
  getSeatNumberFromSeatId,
  getVisibleSeatIds,
} from "@/components/communions/overview-helpers";

type CommunionMapProps = {
  benchSeatAssignments: CommunionBenchSeatAssignment[];
  benches: CommunionBench[];
  communionChildren: CommunionChild[];
  extraSeatSide: ExtraSeatSide;
  isEditMode: boolean;
  onBenchClick: (benchId: string) => void;
  onToggleExtraSeatSide: () => void;
  seats: CommunionSeat[];
  selectedChildId: string | null;
};

export function CommunionMap({
  benchSeatAssignments,
  benches,
  communionChildren,
  extraSeatSide,
  isEditMode,
  onBenchClick,
  onToggleExtraSeatSide,
  seats,
  selectedChildId,
}: CommunionMapProps) {
  const selectedChild = communionChildren.find((child) => child.id === selectedChildId);
  const childBySeatId = useMemo(
    () =>
      new Map(
        communionChildren
          .filter((child) => child.seatId)
          .map((child) => [child.seatId, child] as [string, CommunionChild]),
      ),
    [communionChildren],
  );

  const visibleSeatCount = Math.max(communionChildren.length, 1);
  const visibleSeatIds = getVisibleSeatIds(seats, visibleSeatCount, extraSeatSide);
  const displaySeatNumbers = new Map(visibleSeatIds.map((seatId, index) => [seatId, index + 1] as const));
  const assignedSeatNumbersByBenchId = new Map(
    benchSeatAssignments.map((assignment) => [
      assignment.benchId,
      assignment.seatId
        ? getSeatNumberFromSeatId(assignment.seatId, seats, visibleSeatCount, extraSeatSide)
        : null,
    ]),
  );
  const leftSeatCount =
    extraSeatSide === "left" ? Math.ceil(visibleSeatCount / 2) : Math.floor(visibleSeatCount / 2);
  const leftSeats = seats.filter((seat) => seat.side === "left").slice(0, leftSeatCount);
  const rightSeats = seats.filter((seat) => visibleSeatIds.includes(seat.id) && seat.side === "right");
  const selectedBenchId = getBenchIdForSeatId(selectedChild?.seatId ?? null, benchSeatAssignments);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-6 font-sans">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4">
          <div className="flex justify-start">
            <SideBenches
              assignedSeatNumbersByBenchId={assignedSeatNumbersByBenchId}
              benches={benches}
              isEditMode={isEditMode}
              onBenchClick={onBenchClick}
              zone="side-left"
              selectedBenchId={selectedBenchId}
            />
          </div>

          <div className="flex justify-center">
            <AltarStage />
          </div>

          <div className="flex justify-end">
            <SideBenches
              assignedSeatNumbersByBenchId={assignedSeatNumbersByBenchId}
              benches={benches}
              isEditMode={isEditMode}
              onBenchClick={onBenchClick}
              zone="side-right"
              selectedBenchId={selectedBenchId}
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 px-3 py-4">
          <ChildrenSeating
            leftSeats={leftSeats}
            rightSeats={rightSeats}
            childBySeatId={childBySeatId}
            displaySeatNumbers={displaySeatNumbers}
            extraSeatSide={extraSeatSide}
            isEditMode={isEditMode}
            onToggleExtraSeatSide={onToggleExtraSeatSide}
            selectedSeatId={selectedChild?.seatId ?? null}
          />

          <CentralBenches
            assignedSeatNumbersByBenchId={assignedSeatNumbersByBenchId}
            benches={benches}
            isEditMode={isEditMode}
            onBenchClick={onBenchClick}
            selectedBenchId={selectedBenchId}
          />
        </div>
      </div>
    </section>
  );
}
