type ChildSeat = {
  id: string;
  fullName: string;
  benchNumber: number | null;
  seatNumber: number | null;
};

type AltarMapProps = {
  benchesCount: number;
  seatsPerBench: number;
  childSeats: ChildSeat[];
};

function getChildLabel(child: ChildSeat | undefined) {
  if (!child) {
    return "Libre";
  }

  return child.fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function AltarMap({ benchesCount, seatsPerBench, childSeats }: AltarMapProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-4 space-y-1">
        <h2 className="text-xl font-semibold">Mapa simple</h2>
        <p className="text-sm text-slate-600">
          Vista preliminar de bancos y sillas frente al altar.
        </p>
      </div>

      <div className="mb-6 rounded-xl bg-blue-50 px-4 py-3 text-center text-sm font-medium text-blue-900">
        Altar
      </div>

      <div className="flex flex-col gap-4">
        {Array.from({ length: benchesCount }, (_, benchIndex) => {
          const benchNumber = benchIndex + 1;

          return (
            <div key={benchNumber} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 text-sm font-medium text-slate-700">Banco {benchNumber}</div>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: seatsPerBench }, (_, seatIndex) => {
                  const seatNumber = seatIndex + 1;
                  const assignedChild = childSeats.find(
                    (child) =>
                      child.benchNumber === benchNumber && child.seatNumber === seatNumber,
                  );

                  return (
                    <div
                      key={`${benchNumber}-${seatNumber}`}
                      className={`rounded-lg border px-3 py-3 text-center text-sm ${
                        assignedChild
                          ? "border-blue-200 bg-blue-50 text-blue-900"
                          : "border-slate-200 bg-white text-slate-500"
                      }`}
                    >
                      <div className="text-xs uppercase tracking-wide">Silla {seatNumber}</div>
                      <div className="mt-1 font-semibold">{getChildLabel(assignedChild)}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
