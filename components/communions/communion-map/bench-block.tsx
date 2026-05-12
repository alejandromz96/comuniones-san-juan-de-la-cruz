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
  const content = (
    <>
      {formatMapNumber(bench.number)}
      {isEditMode && assignedSeatNumber ? (
        <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[0.55rem] font-medium text-slate-500">
          S{formatMapNumber(assignedSeatNumber)}
        </span>
      ) : null}
    </>
  );

  const className = `relative flex items-center justify-center rounded-sm border-2 text-[0.7rem] font-semibold leading-none tabular-nums transition ${
    orientation === "vertical" ? "h-16 w-7" : "h-7 w-24"
  } ${
    isSelected
      ? "border-slate-900 bg-slate-800 text-white ring-2 ring-slate-200"
      : "border-slate-300 bg-white text-slate-800"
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
            ? `Banco ${bench.number}, silla ${assignedSeatNumber}`
            : `Banco ${bench.number}, sin silla asociada`
        }
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={className}
      aria-label={`Banco ${bench.number}`}
    >
      {content}
    </div>
  );
}
