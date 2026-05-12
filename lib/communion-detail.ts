export type SeatId = string;
export type ExtraSeatSide = "left" | "right";

export type CommunionChild = {
  id: string;
  name: string;
  seatId: SeatId | null;
  benchId: string | null;
};

export type CommunionSeat = {
  id: SeatId;
  number: number;
  side: "left" | "right";
};

export type CommunionBench = {
  id: string;
  number: number;
  zone: "central-left" | "central-right" | "side-left" | "side-right";
};

export type CommunionBenchSeatAssignment = {
  benchId: string;
  seatId: SeatId | null;
};

export type ParticipationItem = {
  id: string;
  group: string;
  title: string;
  assignedPerson: string;
  relatedChildId: string | null;
  content: string;
};

export type CommunionDetail = {
  seats: CommunionSeat[];
  benches: CommunionBench[];
  children: CommunionChild[];
  participationItems: ParticipationItem[];
  benchSeatAssignments: CommunionBenchSeatAssignment[];
  extraSeatSide: ExtraSeatSide;
};

const seats: CommunionSeat[] = [
  ...Array.from({ length: 8 }, (_, index) => ({
    id: `seat-left-${index + 1}`,
    number: index + 1,
    side: "left" as const,
  })),
  ...Array.from({ length: 8 }, (_, index) => ({
    id: `seat-right-${index + 1}`,
    number: index + 9,
    side: "right" as const,
  })),
];

const benches: CommunionBench[] = [
  { id: "bench-central-left-1", number: 1, zone: "central-left" },
  { id: "bench-central-left-2", number: 2, zone: "central-left" },
  { id: "bench-central-left-3", number: 3, zone: "central-left" },
  { id: "bench-central-right-1", number: 4, zone: "central-right" },
  { id: "bench-central-right-2", number: 5, zone: "central-right" },
  { id: "bench-central-right-3", number: 6, zone: "central-right" },
  { id: "bench-side-left-1", number: 7, zone: "side-left" },
  { id: "bench-side-left-2", number: 8, zone: "side-left" },
  { id: "bench-side-left-3", number: 9, zone: "side-left" },
  { id: "bench-side-left-4", number: 10, zone: "side-left" },
  { id: "bench-side-left-5", number: 11, zone: "side-left" },
  { id: "bench-side-left-6", number: 12, zone: "side-left" },
  { id: "bench-side-right-1", number: 13, zone: "side-right" },
  { id: "bench-side-right-2", number: 14, zone: "side-right" },
  { id: "bench-side-right-3", number: 15, zone: "side-right" },
  { id: "bench-side-right-4", number: 16, zone: "side-right" },
  { id: "bench-side-right-5", number: 17, zone: "side-right" },
  { id: "bench-side-right-6", number: 18, zone: "side-right" },
];

export const emptyCommunionDetail: CommunionDetail = {
  seats,
  benches,
  children: [],
  participationItems: [],
  benchSeatAssignments: benches.map((bench, index) => ({
    benchId: bench.id,
    seatId: seats[index]?.id ?? null,
  })),
  extraSeatSide: "left",
};

export const communionDetailsBySlug: Record<string, CommunionDetail> = {};

export function getCommunionDetail(slug: string) {
  return communionDetailsBySlug[slug] ?? emptyCommunionDetail;
}
