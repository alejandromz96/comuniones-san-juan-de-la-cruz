import type {
  CommunionBench,
  CommunionBenchSeatAssignment,
  CommunionSeat,
  ExtraSeatSide,
} from "@/lib/communion-detail";

export function getBenchSide(bench: CommunionBench) {
  return bench.zone.endsWith("left") ? "left" : "right";
}

function getLegacyDefaultBenchSeatAssignments(
  benches: CommunionBench[],
  seats: CommunionSeat[],
): CommunionBenchSeatAssignment[] {
  const leftBenches = benches.filter(
    (bench) => bench.zone === "central-left" || bench.zone === "side-left",
  );
  const rightBenches = benches.filter(
    (bench) => bench.zone === "central-right" || bench.zone === "side-right",
  );

  return [
    ...leftBenches.map((bench, index) => ({
      benchId: bench.id,
      seatId: seats.filter((seat) => seat.side === "left")[index]?.id ?? null,
    })),
    ...rightBenches.map((bench, index) => ({
      benchId: bench.id,
      seatId: seats.filter((seat) => seat.side === "right")[index]?.id ?? null,
    })),
  ];
}

export function getVisibleSeatIds(
  seats: CommunionSeat[],
  seatCount: number,
  extraSeatSide: ExtraSeatSide = "left",
) {
  const normalizedSeatCount = Math.max(seatCount, 1);
  const leftSeatCount =
    extraSeatSide === "left" ? Math.ceil(normalizedSeatCount / 2) : Math.floor(normalizedSeatCount / 2);
  const rightSeatCount = normalizedSeatCount - leftSeatCount;
  const leftSeats = seats.filter((seat) => seat.side === "left").slice(0, leftSeatCount);
  const rightSeats = seats.filter((seat) => seat.side === "right").slice(0, rightSeatCount);

  return [...leftSeats, ...rightSeats].map((seat) => seat.id);
}

export function getSeatLabel(
  seatId: string | null,
  seats: CommunionSeat[],
  seatCount = seats.length,
  extraSeatSide: ExtraSeatSide = "left",
) {
  if (!seatId) {
    return "Sin asiento";
  }

  const seatNumber = getSeatNumberFromSeatId(seatId, seats, seatCount, extraSeatSide);
  return seatNumber ? `Asiento ${formatMapNumber(seatNumber)}` : "Sin asiento";
}

export function getBenchesByZone(benches: CommunionBench[], zone: CommunionBench["zone"]) {
  return benches.filter((bench) => bench.zone === zone);
}

export function getSeatNumberFromSeatId(
  seatId: string | null,
  seats: CommunionSeat[],
  seatCount = seats.length,
  extraSeatSide: ExtraSeatSide = "left",
) {
  if (!seatId) {
    return null;
  }

  const visibleSeatIds = getVisibleSeatIds(seats, seatCount, extraSeatSide);
  const seatIndex = visibleSeatIds.indexOf(seatId);
  return seatIndex >= 0 ? seatIndex + 1 : null;
}

export function getSeatIdByNumber(
  seatNumber: number | null,
  seats: CommunionSeat[],
  seatCount = seats.length,
  extraSeatSide: ExtraSeatSide = "left",
) {
  if (seatNumber === null) {
    return null;
  }

  return getVisibleSeatIds(seats, seatCount, extraSeatSide)[seatNumber - 1] ?? null;
}

export function getDefaultBenchSeatAssignments(
  benches: CommunionBench[],
  seats: CommunionSeat[],
): CommunionBenchSeatAssignment[] {
  const leftSeats = seats.filter((seat) => seat.side === "left");
  const rightSeats = seats.filter((seat) => seat.side === "right");
  const centralLeftBenches = benches.filter((bench) => bench.zone === "central-left");
  const centralRightBenches = benches.filter((bench) => bench.zone === "central-right");
  const sideLeftBenches = benches.filter((bench) => bench.zone === "side-left");
  const sideRightBenches = benches.filter((bench) => bench.zone === "side-right");
  const orderedLeftBenches = [
    centralLeftBenches[0],
    sideLeftBenches[1],
    sideLeftBenches[3],
    sideLeftBenches[5],
    centralLeftBenches[1],
    sideLeftBenches[0],
    sideLeftBenches[2],
    sideLeftBenches[4],
    centralLeftBenches[2],
  ].filter(Boolean);
  const orderedRightBenches = [
    centralRightBenches[0],
    sideRightBenches[0],
    sideRightBenches[2],
    sideRightBenches[4],
    centralRightBenches[1],
    sideRightBenches[1],
    sideRightBenches[3],
    sideRightBenches[5],
    centralRightBenches[2],
  ].filter(Boolean);

  return [
    ...orderedLeftBenches.map((bench, index) => ({
      benchId: bench.id,
      seatId: leftSeats[index]?.id ?? null,
    })),
    ...orderedRightBenches.map((bench, index) => ({
      benchId: bench.id,
      seatId: rightSeats[index]?.id ?? null,
    })),
  ];
}

export function normalizeBenchSeatAssignments(
  benches: CommunionBench[],
  seats: CommunionSeat[],
  assignments?: CommunionBenchSeatAssignment[],
) {
  const defaultAssignments = getDefaultBenchSeatAssignments(benches, seats);
  const legacyDefaultAssignments = getLegacyDefaultBenchSeatAssignments(benches, seats);
  const benchIds = new Set(benches.map((bench) => bench.id));
  const seatIds = new Set(seats.map((seat) => seat.id));
  const benchById = new Map(benches.map((bench) => [bench.id, bench]));
  const seatById = new Map(seats.map((seat) => [seat.id, seat]));
  const sanitizedAssignments =
    assignments?.filter((assignment) => benchIds.has(assignment.benchId)) ?? [];
  const isLegacyDefault =
    sanitizedAssignments.length > 0 &&
    sanitizedAssignments.every((assignment) => {
      const legacyAssignment = legacyDefaultAssignments.find(
        (currentAssignment) => currentAssignment.benchId === assignment.benchId,
      );

      return legacyAssignment?.seatId === assignment.seatId;
    });

  if (isLegacyDefault) {
    return defaultAssignments;
  }

  const assignmentByBenchId = new Map(
    sanitizedAssignments.map((assignment) => [
      assignment.benchId,
      (() => {
        const bench = benchById.get(assignment.benchId);
        const seat = assignment.seatId ? seatById.get(assignment.seatId) : null;
        const isSameSide = bench && seat ? getBenchSide(bench) === seat.side : true;

        return {
          benchId: assignment.benchId,
          seatId: assignment.seatId && seatIds.has(assignment.seatId) && isSameSide ? assignment.seatId : null,
        };
      })(),
    ]),
  );

  return defaultAssignments.map(
    (assignment) => assignmentByBenchId.get(assignment.benchId) ?? assignment,
  );
}

export function getBenchIdForSeatId(
  seatId: string | null,
  assignments: CommunionBenchSeatAssignment[],
) {
  if (!seatId) {
    return null;
  }

  return assignments.find((assignment) => assignment.seatId === seatId)?.benchId ?? null;
}

export function formatMapNumber(number: number) {
  return String(number).padStart(2, "0");
}
