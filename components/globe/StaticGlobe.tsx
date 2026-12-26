import { globePins } from "@/content/globe";

/** Lightweight globe for devices without WebGL. Pins are real buttons. */
export function StaticGlobe({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <div data-testid="static-globe" className="relative grid h-full w-full place-items-center">
      <div className="relative h-64 w-64 rounded-full bg-[radial-gradient(circle_at_35%_30%,#2a6fc4,#0b2148_55%,#060914_80%)] shadow-[0_0_90px_-10px_#38d9f5] md:h-80 md:w-80">
        <div className="absolute inset-0 rounded-full opacity-40 [background:repeating-linear-gradient(90deg,transparent_0_22px,rgba(94,240,255,.25)_22px_23px)]" />
        {globePins.slice(0, 6).map((p, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <button key={p.id} type="button" onClick={() => onSelect(p.id)}
              className="absolute min-h-[32px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-950/85 px-3 py-1 text-xs font-semibold text-cyan-50 ring-1 ring-cyan-300/40"
              style={{ left: `${50 + Math.cos(a) * 34}%`, top: `${50 + Math.sin(a) * 34}%` }}>
              {p.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
