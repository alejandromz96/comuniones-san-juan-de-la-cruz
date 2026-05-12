import type { CommunionBench } from "@/lib/communion-detail";
import { getBenchesByZone } from "@/components/communions/overview-helpers";
import { BenchBlock } from "@/components/communions/communion-map/bench-block";

type SideBenchesProps = {
  assignedSeatNumbersByBenchId: Map<string, number | null>;
  benches: CommunionBench[];
  isEditMode: boolean;
  onBenchClick: (benchId: string) => void;
  zone: CommunionBench["zone"];
  selectedBenchId: string | null;
};

export function SideBenches({
  assignedSeatNumbersByBenchId,
  benches,
  isEditMode,
  onBenchClick,
  zone,
  selectedBenchId,
}: SideBenchesProps) {
  const zoneBenches = getBenchesByZone(benches, zone);

  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-3">
      {zoneBenches.map((bench) => (
        <BenchBlock
          key={bench.id}
          assignedSeatNumber={assignedSeatNumbersByBenchId.get(bench.id) ?? null}
          bench={bench}
          isEditMode={isEditMode}
          orientation="vertical"
          isSelected={selectedBenchId === bench.id}
          onClick={() => onBenchClick(bench.id)}
        />
      ))}
    </div>
  );
}
