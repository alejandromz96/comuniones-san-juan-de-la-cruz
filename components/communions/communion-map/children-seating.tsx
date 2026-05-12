import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ExtraSeatSide } from "@/lib/communion-detail";
import type { CommunionChild, CommunionSeat } from "@/lib/communion-detail";
import { SeatButton } from "@/components/communions/communion-map/seat-button";

type ChildrenSeatingProps = {
  leftSeats: CommunionSeat[];
  rightSeats: CommunionSeat[];
  childBySeatId: Map<string, CommunionChild>;
  displaySeatNumbers: Map<string, number>;
  extraSeatSide: ExtraSeatSide;
  isEditMode: boolean;
  onToggleExtraSeatSide?: () => void;
  selectedSeatId: string | null;
};

export function ChildrenSeating({
  leftSeats,
  rightSeats,
  childBySeatId,
  displaySeatNumbers,
  extraSeatSide,
  isEditMode,
  onToggleExtraSeatSide,
  selectedSeatId,
}: ChildrenSeatingProps) {
  const hasExtraSeat = leftSeats.length !== rightSeats.length;

  return (
    <div className="flex w-full flex-col gap-2 overflow-visible">
      {isEditMode && hasExtraSeat ? (
        <div className="grid w-full grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)] items-center text-[0.65rem] font-medium text-slate-500">
          <div />
          <div className="flex justify-center">
            <button
              type="button"
              onClick={onToggleExtraSeatSide}
              className="flex h-9 w-9 items-center justify-center rounded text-slate-700 transition hover:bg-slate-100"
              aria-label={
                extraSeatSide === "left"
                  ? "Mover la silla extra a la derecha"
                  : "Mover la silla extra a la izquierda"
              }
              title={
                extraSeatSide === "left"
                  ? "Mover la silla extra a la derecha"
                  : "Mover la silla extra a la izquierda"
              }
            >
              {extraSeatSide === "left" ? (
                <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
              ) : (
                <ArrowLeft aria-hidden="true" size={18} strokeWidth={2} />
              )}
            </button>
          </div>
          <div />
        </div>
      ) : null}

      <div className="grid w-full grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)] items-center overflow-visible">
      <div className="flex min-w-0 flex-row justify-end gap-px overflow-visible">
        {leftSeats.map((seat) => (
          <SeatButton
            key={seat.id}
            seat={seat}
            displayNumber={displaySeatNumbers.get(seat.id) ?? seat.number}
            child={childBySeatId.get(seat.id)}
            isSelected={selectedSeatId === seat.id}
          />
        ))}
      </div>

      <div aria-hidden="true" className="mx-auto h-8 w-2 rounded-full bg-slate-100" />

      <div className="flex min-w-0 flex-row justify-start gap-px overflow-visible">
        {rightSeats.map((seat) => (
          <SeatButton
            key={seat.id}
            seat={seat}
            displayNumber={displaySeatNumbers.get(seat.id) ?? seat.number}
            child={childBySeatId.get(seat.id)}
            isSelected={selectedSeatId === seat.id}
          />
        ))}
      </div>
      </div>
    </div>
  );
}
