import type { CommunionBench } from "@/lib/communion-detail";
import { getBenchesByZone } from "@/components/communions/overview-helpers";
import { BenchBlock } from "@/components/communions/communion-map/bench-block";

type CentralBenchesProps = {
  assignedSeatNumbersByBenchId: Map<string, number | null>;
  benches: CommunionBench[];
  isEditMode: boolean;
  onBenchClick: (benchId: string) => void;
  selectedBenchId: string | null;
};

export function CentralBenches({
  assignedSeatNumbersByBenchId,
  benches,
  isEditMode,
  onBenchClick,
  selectedBenchId,
}: CentralBenchesProps) {
  const leftBenches = getBenchesByZone(benches, "central-left").slice(0, 3);
  const rightBenches = getBenchesByZone(benches, "central-right").slice(0, 3);

  return (
    <div className="grid w-full max-w-80 grid-cols-[1fr_1rem_1fr] items-start gap-y-2">
      <div className="flex flex-col items-end gap-2">
        {leftBenches.map((bench) => (
          <BenchBlock
            key={bench.id}
            assignedSeatNumber={assignedSeatNumbersByBenchId.get(bench.id) ?? null}
            bench={bench}
            isEditMode={isEditMode}
            orientation="horizontal"
            isSelected={selectedBenchId === bench.id}
            onClick={() => onBenchClick(bench.id)}
          />
        ))}
      </div>

      <div aria-hidden="true" className="mx-auto h-full w-2 rounded-full bg-slate-100" />

      <div className="flex flex-col items-start gap-2">
        {rightBenches.map((bench) => (
          <BenchBlock
            key={bench.id}
            assignedSeatNumber={assignedSeatNumbersByBenchId.get(bench.id) ?? null}
            bench={bench}
            isEditMode={isEditMode}
            orientation="horizontal"
            isSelected={selectedBenchId === bench.id}
            onClick={() => onBenchClick(bench.id)}
          />
        ))}
      </div>
    </div>
  );
}
