import type {
  CommunionBench,
  CommunionBenchSeatAssignment,
  CommunionSeat,
  ExtraSeatSide,
} from "@/lib/communion-detail";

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
  return benches.map((bench, index) => ({
    benchId: bench.id,
    seatId: seats[index]?.id ?? null,
  }));
}

export function normalizeBenchSeatAssignments(
  benches: CommunionBench[],
  seats: CommunionSeat[],
  assignments?: CommunionBenchSeatAssignment[],
) {
  const defaultAssignments = getDefaultBenchSeatAssignments(benches, seats);
  const benchIds = new Set(benches.map((bench) => bench.id));
  const seatIds = new Set(seats.map((seat) => seat.id));
  const sanitizedAssignments =
    assignments?.filter((assignment) => benchIds.has(assignment.benchId)) ?? [];
  const assignmentByBenchId = new Map(
    sanitizedAssignments.map((assignment) => [
      assignment.benchId,
      {
        benchId: assignment.benchId,
        seatId: assignment.seatId && seatIds.has(assignment.seatId) ? assignment.seatId : null,
      },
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
