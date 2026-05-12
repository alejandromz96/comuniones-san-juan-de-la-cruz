import type { CommunionBench } from "@/lib/communion-detail";
import { formatMapNumber } from "@/components/communions/overview-helpers";

type BenchBlockProps = {
  assignedSeatNumber?: number | null;
  bench: CommunionBench;
  isEditMode?: boolean;
  isSelected: boolean;
  onClick?: () => void;
  orientation: "horizontal" | "vertical";
};

export function BenchBlock({
  assignedSeatNumber,
  bench,
  isEditMode = false,
  isSelected,
  onClick,
  orientation,
}: BenchBlockProps) {
  const label = assignedSeatNumber ? formatMapNumber(assignedSeatNumber) : "-";
  const content = (
    <>
      {label}
    </>
  );

  const className = `relative flex items-center justify-center rounded-sm border-2 text-[0.7rem] font-semibold leading-none tabular-nums transition ${
    orientation === "vertical" ? "h-16 w-7" : "h-7 w-24"
  } ${
    isSelected
      ? "border-slate-900 bg-slate-800 text-white ring-2 ring-slate-200"
      : assignedSeatNumber
        ? "border-slate-300 bg-white text-slate-800"
        : "border-slate-200 bg-slate-50 text-slate-400"
  } ${
    isEditMode ? "cursor-pointer hover:border-slate-500 hover:bg-slate-50" : ""
  }`;

  if (isEditMode && onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={className}
        aria-label={`Editar banco ${bench.number}`}
        title={
          assignedSeatNumber
            ? `Banco asociado a silla ${assignedSeatNumber}`
            : `Banco sin silla asociada`
        }
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={className}
      aria-label={assignedSeatNumber ? `Banco ${assignedSeatNumber}` : "Banco sin silla asociada"}
    >
      {content}
    </div>
  );
}
