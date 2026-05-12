import type { CommunionChild, CommunionSeat } from "@/lib/communion-detail";
import { formatMapNumber } from "@/components/communions/overview-helpers";

type SeatButtonProps = {
  seat: CommunionSeat;
  displayNumber: number;
  child?: CommunionChild;
  isSelected: boolean;
};

export function SeatButton({ seat, displayNumber, child, isSelected }: SeatButtonProps) {
  return (
    <div
      className={`flex h-6 w-fit shrink-0 items-center justify-center rounded-sm border px-0.5 text-[0.65rem] font-semibold leading-none tabular-nums transition ${
        isSelected
          ? "border-slate-900 bg-slate-800 text-white ring-2 ring-slate-200"
          : child
            ? "border-slate-300 bg-slate-50 text-slate-900"
            : "border-slate-200 bg-white text-slate-400"
      }`}
      title={child ? `${displayNumber}. ${child.name}` : `Asiento ${displayNumber}`}
      aria-label={child ? `Asiento ${displayNumber}, ${child.name}` : `Asiento ${displayNumber}`}
    >
      {formatMapNumber(displayNumber)}
    </div>
  );
}
