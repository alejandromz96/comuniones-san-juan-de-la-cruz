export function AltarStage() {
  return (
    <div className="flex h-[14.5rem] w-full max-w-72 flex-col items-center justify-center">
      <div className="flex h-24 w-full max-w-56 flex-col items-center justify-center rounded border-2 border-slate-300 bg-white px-4 py-4 text-center shadow-sm">
        <span className="text-xs font-semibold tracking-[0.08em] text-slate-900">Altar</span>
      </div>

      <div className="mt-0 flex w-full max-w-56 flex-col items-center">
        <div className="h-3 w-full rounded-b-sm border-x border-b border-slate-200 bg-slate-100" />
        <div className="h-3 w-full border-x border-b border-slate-200 bg-slate-100" />
        <div className="h-3 w-full border-x border-b border-slate-200 bg-slate-100" />
        <div className="h-3 w-full rounded-b-sm border-x border-b border-slate-200 bg-slate-100" />
      </div>
    </div>
  );
}
